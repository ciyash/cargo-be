import Company from '../models/company.model.js';
import { Booking } from '../models/booking.model.js';
import { ApiError } from '../utils/api-error.js';
import { transaction, changeQuota } from './quota.js';
import { requireBranchWallet } from './booking-wallet.js';
export const PRICE_PAISE=Number(process.env.BOOKING_PACK_PRICE_PAISE||500000);
const DAY_MS = 24 * 60 * 60 * 1000;
export const TRIAL_DAYS = 15;
export const MONTHLY_DAYS = 30;
export function monthlyPlan() {
  const amount = Number(process.env.MONTHLY_SUBSCRIPTION_PRICE_PAISE);
  return { amount: Number.isSafeInteger(amount) && amount >= 100 ? amount : null, currency: 'INR', days: MONTHLY_DAYS };
}
export function entitlement(company, now = new Date()) {
  const createdAt = company.createdAt ? new Date(company.createdAt).getTime() : 0;
  const trialEndsAt = new Date((Number.isFinite(createdAt) ? createdAt : 0) + TRIAL_DAYS * DAY_MS);
  const paidUntil = company.billing?.paidUntil ? new Date(company.billing.paidUntil) : null;
  const paid = paidUntil > now;
  const trial = trialEndsAt > now;
  const blocked = !!company.isBlocked;
  return {
    status: blocked ? 'blocked' : paid ? 'active' : trial ? 'trial' : 'expired',
    canBook: !blocked && (paid || trial),
    trialEndsAt, paidUntil, validUntil: paid && paidUntil > trialEndsAt ? paidUntil : trialEndsAt,
    trialDays: TRIAL_DAYS, unlimited: true, plan: monthlyPlan(), blocked,
  };
}
export function nextSubscriptionExpiry(company, now = new Date()) {
  const { validUntil } = entitlement(company, now);
  return new Date(Math.max(now.getTime(), validUntil.getTime()) + MONTHLY_DAYS * DAY_MS);
}
export function requireActiveSubscription(company) {
  const access = entitlement(company);
  if (access.blocked) throw new ApiError(403, 'Company access is unavailable');
  if (!access.canBook) throw new ApiError(402, 'Company subscription expired. Please contact your company admin to renew.');
}
export async function billingStatus(companyId) {
  const company = await Company.findById(companyId).select('createdAt billing.paidUntil isBlocked').lean();
  if (!company) throw new ApiError(404, 'Company not found');
  return entitlement(company);
}
export async function saveBillableBooking(booking,user={}) {
  const data=booking.toObject();
  return transaction(async session=>{
    const company=await Company.findById(data.companyId).select('operatingCategories isBlocked createdAt billing.paidUntil').session(session).lean();
    if(!company||company.isBlocked)throw new ApiError(403,'Company unavailable');
    const category=data.category||'domestic';
    if(company.operatingCategories&&company.operatingCategories!=='both'&&company.operatingCategories!==category)throw new ApiError(403,'Shipment category is not enabled by the company');
    await requireBranchWallet(data.companyId, data.bookbranchid, data.grandTotal, session);
    requireActiveSubscription(company);
    const saved = new Booking(data);
    await changeQuota(saved, 'consume', session, user.id || user.role || '', { unlimited: true });
    await saved.save({session});
    return saved;
  });
}
