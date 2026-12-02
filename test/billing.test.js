import { test } from 'node:test';
import assert from 'node:assert/strict';
import { entitlement, nextSubscriptionExpiry } from "../src/services/billing.js";
import Company from '../src/models/company.model.js';
import Payment from '../src/models/payment.model.js';
import { activatePayment } from '../src/services/razorpay.js';

test('the unlimited trial ends exactly 15 days after registration', () => {
  const company = { createdAt: '2026-11-01T00:00:00Z', bookingQuota: { purchased: 0 } };
  assert.equal(entitlement(company, new Date('2026-11-15T23:59:59Z')).status, 'trial');
  assert.equal(entitlement(company, new Date('2026-11-16T00:00:00Z')).canBook, false);
});

test('paid access ignores booking counts and renewal preserves paid and trial days', () => {
  const now = new Date('2026-11-10T00:00:00Z');
  const company = { createdAt: '2026-11-01T00:00:00Z', billing: { paidUntil: '2026-12-01T00:00:00Z' } };
  assert.equal(entitlement(company, now).canBook, true);
  assert.equal(entitlement({ ...company, isBlocked: true }, now).canBook, false);
  assert.equal(nextSubscriptionExpiry(company, now).toISOString(), '2026-12-31T00:00:00.000Z');
  assert.equal(nextSubscriptionExpiry({ createdAt: company.createdAt }, now).toISOString(), '2026-12-16T00:00:00.000Z');
});

test('a captured subscription extends access once when Razorpay retries', async t => {
  const company = { _id: 'company', billing: { paidUntil: new Date('2099-01-01T00:00:00Z') } };
  const order = { companyId: company._id, orderId: 'order_monthly', amount: 100, currency: 'INR', purpose: 'subscription', status: 'created', save: async function () { return this; } };
  t.mock.method(Payment, 'startSession', async () => ({ withTransaction: fn => fn(), endSession: async () => {} }));
  t.mock.method(Payment, 'findOne', () => ({ session: async () => order }));
  t.mock.method(Company, 'findById', () => ({ session: async () => company }));
  const update = t.mock.method(Company, 'updateOne', async () => ({ matchedCount: 1 }));
  const payment = { id: 'pay_monthly', order_id: order.orderId, amount: 100, currency: 'INR', status: 'captured' };
  await activatePayment(order.orderId, payment);
  await activatePayment(order.orderId, payment);
  assert.equal(update.mock.callCount(), 1);
  assert.equal(update.mock.calls[0].arguments[1].$set['billing.paidUntil'].toISOString(), '2099-01-31T00:00:00.000Z');
  assert.equal(order.status, 'paid');
});
