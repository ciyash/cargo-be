import Branch from '../models/branch.model.js';
import { ApiError } from '../utils/api-error.js';

export async function requireBranchWallet(companyId, branchId, freight, session) {
  const requiredPaise = Math.round(freight * 100);
  if (!Number.isSafeInteger(requiredPaise) || requiredPaise < 0) {
    throw new ApiError(400, 'Invalid booking amount');
  }
  if (requiredPaise === 0) return;
  const scope = { _id: branchId, companyId };
  const query = Branch.findOne(scope).select('_id +walletBalancePaise');
  if (session) query.session(session);
  const branch = await query.lean();
  if (!branch) throw new ApiError(404, 'Pickup branch not found');
  const balancePaise = branch.walletBalancePaise ?? 0;
  if (!Number.isSafeInteger(balancePaise) || balancePaise < requiredPaise) {
    throw new ApiError(402, 'Insufficient branch wallet balance. Please contact your company admin to top up this branch wallet.');
  }
}

export async function requireDelhiveryWallet(user, branchId, freight) {
  // Shipment-token access alone does not provide a verified wallet balance.
  await Branch.updateOne({ _id: branchId, companyId: user.companyId }, {
    $set: {
      courierWalletAlert: {
        attemptedAt: new Date(),
        attemptedBy: user.name || 'Branch user',
        requiredPaise: Math.round(freight * 100),
      },
    },
  });
  throw new ApiError(503, 'Delhivery wallet balance could not be verified. Please contact your company admin.');
}
