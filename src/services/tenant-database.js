import { ObjectId } from 'mongodb';
import Company from '../models/company.model.js';

export async function bindTenantDatabase(db, tenantCompanyId) {
  const companies = db.collection(Company.collection.name);
  const foreignCompany = await companies.findOne(
    { _id: { $ne: new ObjectId(tenantCompanyId) } },
    { projection: { _id: 1 } },
  );
  if (foreignCompany) throw new Error('Tenant database contains a different company');

  // MongoDB enforces the singleton key even when two processes start together.
  const bindings = db.collection('crm_tenant_binding');
  let binding;
  try {
    binding = await bindings.findOneAndUpdate(
      { _id: 'company' },
      { $setOnInsert: { companyId: tenantCompanyId } },
      { upsert: true, returnDocument: 'after' },
    );
  } catch (error) {
    if (error.code !== 11000) throw error;
    binding = await bindings.findOne({ _id: 'company' });
  }
  if (binding?.companyId !== tenantCompanyId) {
    throw new Error('Tenant database is already bound to a different company');
  }
}
