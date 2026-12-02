import { readFile } from 'node:fs/promises';
import mongoose from 'mongoose';
import Company from '../models/company.model.js';
import { ApiError } from '../utils/api-error.js';
import { createRegisteredCompany } from './welcome-bookings.js';

function deploymentUrl(input) {
  const url = new URL(input);
  const local = ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
  if (url.username || url.password || url.search || url.hash || url.pathname !== '/' ||
      (url.protocol !== 'https:' && !(local && url.protocol === 'http:' && process.env.NODE_ENV !== 'production'))) {
    throw new Error('Company deployment URLs must be HTTPS origins');
  }
  return url.origin;
}

async function connectDeployment({ uri, companyId }) {
  const connection = mongoose.createConnection(uri, {
    autoCreate: false, autoIndex: false, bufferCommands: false, maxPoolSize: 2, serverSelectionTimeoutMS: 2500,
  });
  try {
    await connection.asPromise();
    const binding = await connection.db.collection('crm_tenant_binding').findOne({ _id: 'company' });
    if (binding?.companyId !== companyId) throw new Error('Company database binding does not match');
    return connection;
  } catch (error) {
    await connection.destroy();
    throw error;
  }
}

export async function loadCompanyOnboarding(db, file) {
  const records = JSON.parse(await readFile(file, 'utf8'));
  if (!Array.isArray(records) || !records.length) throw new Error('Configure at least one company deployment');
  const deployments = records.map(({ companyId, uri, apiUrl, workspaceUrl }) => {
    if (!/^[a-f0-9]{24}$/.test(companyId || '') || !/^mongodb(?:\+srv)?:\/\//.test(uri || '')) {
      throw new Error('Each company deployment needs a company ID and MongoDB URI');
    }
    return { companyId, uri, apiUrl: deploymentUrl(apiUrl), workspaceUrl: deploymentUrl(workspaceUrl) };
  });
  for (const field of ['companyId', 'apiUrl', 'workspaceUrl', 'uri']) {
    if (new Set(deployments.map(entry => entry[field])).size !== deployments.length) {
      throw new Error(`Duplicate company deployment ${field}`);
    }
  }
  const assignments = db.collection('crm_onboarding_assignments');
  await assignments.createIndex({ email: 1 }, { unique: true });
  return createCompanyOnboarding(assignments, deployments);
}

export function createCompanyOnboarding(assignments, deployments, connect = connectDeployment) {
  async function allocate(email) {
    const existing = await assignments.findOne({ email });
    if (existing) return existing._id;
    const rows = await assignments.find({}, { projection: { _id: 1 } }).toArray();
    const used = new Set(rows.map(row => row._id));
    for (const deployment of deployments) {
      if (used.has(deployment.companyId)) continue;
      let connection;
      try {
        connection = await connect(deployment);
      } catch {
        continue;
      }
      try {
        await assignments.insertOne({ _id: deployment.companyId, email, createdAt: new Date() });
        return deployment.companyId;
      } catch (error) {
        if (error.code !== 11000) throw error;
        const winner = await assignments.findOne({ email });
        if (winner) return winner._id;
      } finally {
        await connection.destroy();
      }
    }
    throw new ApiError(503, 'Company signup is temporarily full. Try again later.');
  }

  return async function onboard(company, checkPassword) {
    const companyId = await allocate(company.email);
    const deployment = deployments.find(entry => entry.companyId === companyId);
    let connection;
    try {
      if (!deployment) throw new Error('Deployment missing');
      connection = await connect(deployment);
    } catch {
      throw new ApiError(503, 'Company database is temporarily unavailable. Retry with the same email.');
    }
    try {
      const model = connection.model(Company.modelName, Company.schema, Company.collection.name);
      let existing = await model.findById(companyId);
      let created = false;
      if (!existing) {
        try {
          existing = await createRegisteredCompany({ ...company, _id: companyId }, connection);
          created = true;
        } catch (error) {
          if (error.code !== 11000) throw error;
          existing = await model.findById(companyId);
        }
      }
      if (!created && (!existing || existing.email !== company.email || !await checkPassword(existing.password))) {
        throw new ApiError(409, 'Company already exists');
      }
      return { company: existing, apiUrl: deployment.apiUrl, workspaceUrl: deployment.workspaceUrl, created };
    } catch (error) {
      if (error instanceof ApiError) throw error;
      throw new ApiError(503, 'Company registration could not finish. Retry with the same email.');
    } finally {
      await connection.destroy();
    }
  };
}
