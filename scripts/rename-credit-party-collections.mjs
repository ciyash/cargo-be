import 'dotenv/config';
import mongoose from 'mongoose';

const collectionNames = [
  ['cfmasters', 'creditparties'],
  ['cfextracharges', 'creditpartycharges'],
];
const apply = process.argv.includes('--apply');
const rollback = process.argv.includes('--rollback');

async function collectionSummary(collection) {
  return {
    records: await collection.countDocuments(),
    indexes: (await collection.indexes()).map(index => index.name).sort(),
  };
}

try {
  await mongoose.connect(process.env.MONGO_URI, {
    autoCreate: false,
    autoIndex: false,
    serverSelectionTimeoutMS: 10000,
  });
  const db = mongoose.connection.db;
  const names = new Set((await db.listCollections({}, { nameOnly: true }).toArray()).map(row => row.name));
  const plan = collectionNames.map(pair => {
    const [source, target] = rollback ? [...pair].reverse() : pair;
    if (names.has(source) && names.has(target)) {
      throw new Error(`Both ${source} and ${target} exist. Resolve the conflict before renaming.`);
    }
    return { source, target, status: names.has(source) ? 'ready' : names.has(target) ? 'already renamed' : 'absent' };
  });

  for (const { source, target, status } of plan) {
    if (status !== 'ready') {
      console.log({ source, target, status });
      continue;
    }
    const before = await collectionSummary(db.collection(source));
    if (apply) {
      await db.collection(source).rename(target, { dropTarget: false });
      const after = await collectionSummary(db.collection(target));
      if (JSON.stringify(before) !== JSON.stringify(after)) {
        throw new Error(`Verification differs after renaming ${source} to ${target}.`);
      }
    }
    console.log({ source, target, status: apply ? 'renamed' : 'ready', ...before });
  }
} catch (error) {
  console.error('Credit party collection migration failed:', String(error.message).replace(/mongodb(?:\+srv)?:\/\/\S+/gi, '[redacted connection]'));
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
