import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { randomBytes } from 'node:crypto';
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { createServer } from 'node:net';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';
import { MongoClient, ObjectId } from 'mongodb';

const mongod = process.argv[2] || 'mongod';
const temp = await mkdtemp(join(tmpdir(), 'cargo-tenant-test-'));
const children = [];

function start(command, args, options = {}) {
  const child = spawn(command, args, { windowsHide: true, stdio: 'ignore', ...options });
  const processState = { child, closed: new Promise(resolve => child.once('close', resolve)) };
  child.on('error', error => { processState.error = error; });
  children.push(processState);
  return processState;
}

async function stop({ child, closed }) {
  if (child.exitCode === null && child.signalCode === null) child.kill();
  await closed;
}

async function availablePort() {
  const socket = createServer();
  await new Promise((resolve, reject) => socket.once('error', reject).listen(0, '127.0.0.1', resolve));
  const { port } = socket.address();
  await new Promise((resolve, reject) => socket.close(error => error ? reject(error) : resolve()));
  return port;
}

async function waitFor(check, description, processState) {
  const deadline = Date.now() + 25000;
  while (Date.now() < deadline) {
    if (processState?.error) throw processState.error;
    if (processState && processState.child.exitCode !== null) throw new Error(`${description} exited early`);
    if (await check()) return;
    await delay(250);
  }
  throw new Error(`Timed out waiting for ${description}`);
}

async function request(url, path, { body, token, key, status = 200 } = {}) {
  const headers = {};
  if (body) headers['Content-Type'] = 'application/json';
  if (token) headers.Authorization = `Bearer ${token}`;
  if (key) headers['Idempotency-Key'] = key;
  const response = await fetch(url + path, {
    method: body ? 'POST' : 'GET', headers, body: body && JSON.stringify(body),
    signal: AbortSignal.timeout(4000),
  });
  const data = await response.json();
  assert.equal(response.status, status, `${path}: ${data.message || data.error || response.status}`);
  return data;
}

async function startMongo(label) {
  const mongoPort = await availablePort();
  const dbPath = join(temp, label);
  const logPath = join(temp, `${label}.log`);
  await mkdir(dbPath);
  const db = start(mongod, ['--bind_ip', '127.0.0.1', '--port', String(mongoPort),
    '--dbpath', dbPath, '--replSet', label, '--logpath', logPath]);
  const baseUri = `mongodb://127.0.0.1:${mongoPort}`;
  const client = new MongoClient(`${baseUri}/admin?directConnection=true`, { serverSelectionTimeoutMS: 1500 });
  let connectionError;
  try {
    await waitFor(() => client.db().command({ hello: 1 }).catch(error => {
      connectionError = error;
      return false;
    }), `MongoDB ${label}`, db);
    await client.db().command({ replSetInitiate: { _id: label, members: [{ _id: 0, host: `127.0.0.1:${mongoPort}` }] } });
    await waitFor(async () => (await client.db().command({ hello: 1 })).isWritablePrimary, `primary ${label}`, db);
  } catch (error) {
    const log = await readFile(logPath, 'utf8').catch(() => '');
    if (log) console.error(log.trim().split('\n').slice(-8).join('\n'));
    if (connectionError) console.error(connectionError.message);
    throw error;
  } finally {
    await client.close();
  }
  return { db, uri: `${baseUri}/cargo?replicaSet=${label}` };
}

async function startBackend(uri, settings = {}) {
  const port = await availablePort();
  const server = start(process.execPath, ['src/server.js'], {
    env: {
      ...process.env, DOTENV_CONFIG_PATH: join(temp, 'no-existing-env'), NODE_ENV: 'test',
      PORT: String(port), MONGO_URI: uri, TENANT_COMPANY_ID: undefined,
      TENANT_MANAGED_SIGNUP: undefined, COMPANY_ONBOARDING_FILE: undefined,
      JWT_SECRET: randomBytes(32).toString('hex'),
      COMPANY_SECRET: randomBytes(32).toString('hex'),
      ...settings,
    },
  });
  const url = `http://127.0.0.1:${port}`;
  await waitFor(() => fetch(url + '/health', { signal: AbortSignal.timeout(1000) })
    .then(response => response.ok).catch(() => false), 'backend', server);
  return url;
}

async function startTenant(label) {
  const { db, uri } = await startMongo(label);
  const companyId = new ObjectId().toHexString();
  const url = await startBackend(uri, { TENANT_COMPANY_ID: companyId, TENANT_MANAGED_SIGNUP: 'true' });
  const credentials = { email: `${label}@example.test`, password: 'isolation-test-password' };
  return { db, uri, url, companyId, credentials, name: `Cargo ${label}` };
}

async function addBranch(tenant, city, state, pincode) {
  await request(tenant.url, '/multi-router/cities', {
    token: tenant.token, body: { cityName: city, state, country: 'India' }, status: 201,
  });
  const result = await request(tenant.url, '/workspace/branches', {
    token: tenant.token, status: 201,
    body: { name: city, branchType: 'normal', city, state, country: 'India', pincode, address: 'Test road', location: 'Main', phone: '9999999999' },
  });
  return result.branch?._id || result.data?._id || result._id;
}

try {
  const a = await startTenant('tenantA');
  const b = await startTenant('tenantB');
  const coordinator = await startMongo('signup');
  const file = join(temp, 'deployments.json');
  await writeFile(file, JSON.stringify([a, b].map(({ companyId, uri, url }) => ({
    companyId, uri, apiUrl: url, workspaceUrl: url,
  }))));
  const signup = await startBackend(coordinator.uri, { COMPANY_ONBOARDING_FILE: file });

  for (const tenant of [a, b]) {
    const body = { ...tenant.credentials, name: tenant.name };
    const created = await request(signup, '/company/register', { body, status: 201 });
    assert.equal(created.company._id, tenant.companyId);
    assert.equal(created.apiUrl, tenant.url);
    assert.equal(created.workspaceUrl, tenant.url);
    assert.equal(created.company.password, undefined);
    const replay = await request(signup, '/company/register', { body });
    assert.equal(replay.company._id, tenant.companyId);
    const { token } = await request(tenant.url, '/company/login', { body: tenant.credentials });
    tenant.token = token;
  }
  await request(b.url, '/company/register', {
    body: { email: 'second@example.test', password: 'isolation-test-password', name: 'Second company' }, status: 403,
  });
  await request(signup, '/company/register', {
    body: { ...a.credentials, name: a.name, password: 'incorrect-password' }, status: 409,
  });
  await request(b.url, '/workspace/bookings', { token: a.token, status: 401 });
  const originId = await addBranch(b, 'Hyderabad', 'Telangana', '500001');
  await addBranch(b, 'Delhi', 'Delhi', '110001');
  assert.ok(originId, 'Origin branch ID is required');

  await stop(a.db);
  await waitFor(() => fetch(a.url + '/health', { signal: AbortSignal.timeout(1000) })
    .then(response => response.status === 503).catch(() => false), 'Company A outage');
  await request(a.url, '/company/login', { body: a.credentials, status: 503 });
  const { token } = await request(b.url, '/company/login', { body: b.credentials });
  const booking = await request(b.url, '/workspace/bookings', {
    token, key: 'tenant-isolation-booking', status: 201,
    body: {
      originId, destinationCountry: 'India', destinationPostalCode: '110001', toCity: 'Delhi',
      senderName: 'Test Sender', receiverName: 'Test Receiver', senderAddress: 'Test road',
      receiverAddress: 'Test avenue', senderMobile: '9999999999', receiverMobile: '8888888888',
      receiverState: 'Delhi', providerKey: 'own', valueOfGoods: 100,
      packages: [{ quantity: 1, weight: 1, length: 10, width: 10, height: 10, unitPrice: 50, packageType: 'Box', contains: 'Books' }],
    },
  });
  assert.equal(booking.companyId, b.companyId);
  const report = await request(b.url, '/workspace/bookings', { token });
  assert.equal(report.totals.total, 1);
  assert.equal(report.rows[0]._id, booking._id);
  console.log('Shared signup registered A and B in separate databases and assigned different URLs.');
  console.log('Company A returned 503 after its MongoDB stopped. Company B logged in, booked a shipment, and read its report.');
} finally {
  await Promise.all(children.map(stop));
  await rm(temp, { recursive: true, force: true, maxRetries: 4 });
}
