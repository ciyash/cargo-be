import Branch from '../models/branch.model.js';
import { companyAdmin, normalizeRole } from './roles.js';
import { escapeRegex } from '../utils/api-error.js';

export async function cityBookingBranches(companyId, assigned) {
  if (!assigned?.city) return [];
  const exact = value => new RegExp('^' + escapeRegex(value.trim()) + '$', 'i');
  const legacyCity = {
    city: exact(assigned.city),
    ...(assigned.state ? { state: exact(assigned.state) } : {}),
    ...(assigned.country ? { country: exact(assigned.country) } : {}),
  };
  const cityScope = assigned.cityId
    ? { $or: [{ cityId: assigned.cityId }, { ...legacyCity, cityId: null }] }
    : legacyCity;
  return Branch.find({ companyId, ...cityScope })
    .select('name city branchUniqueId branchType').sort({ branchType: 1, name: 1, _id: 1 }).lean();
}

export function canBookFromBranch(user, branchCode) {
  if (!branchCode) return false;
  return companyAdmin(user) || user.branchId === branchCode ||
    (normalizeRole(user.role) === 'admin' && user.bookingBranchCodes?.includes(branchCode) === true);
}

export function bookingBranchCondition(user) {
  if (normalizeRole(user.role) === 'admin' && user.bookingBranchCodes?.length) {
    return { $in: user.bookingBranchCodes };
  }
  return user.branchId || '__unassigned__';
}
