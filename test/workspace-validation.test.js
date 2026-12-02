import test from 'node:test';
import assert from 'node:assert/strict';
import {
  bookingSchema, coverageSchema, expenseSchema, ratesSchema, validateWorkspaceInput,
} from '../src/middleware/workspace-validation.js';

const route = {
  originId: '507f1f77bcf86cd799439011',
  destinationCountry: 'India',
  destinationPostalCode: '500035',
  toCity: 'Hyderabad',
};

const shipment = {
  ...route,
  senderName: 'Sender', senderAddress: 'Pickup address', senderMobile: '9999999999',
  receiverName: 'Receiver', receiverAddress: 'Delivery address', receiverMobile: '8888888888',
  receiverState: 'Telangana', receiverEmail: '', valueOfGoods: 100,
  packages: [{ packageType: 'Box', contains: 'Books', quantity: 1, weight: 1, length: 10, width: 10, height: 10, unitPrice: 50 }],
};

test('workspace input middleware rejects invalid PINs and ObjectIds with field errors', () => {
  const response = {
    status(code) { this.code = code; return this; },
    json(body) { this.body = body; },
  };
  validateWorkspaceInput(coverageSchema)(
    { body: { ...route, originId: 'wrong', destinationPostalCode: 'ABC123' } },
    response,
    () => assert.fail('Invalid input reached the handler'),
  );
  assert.equal(response.code, 400);
  assert.deepEqual(response.body.errors.map(error => error.field), ['originId', 'destinationPostalCode']);
  assert.ifError(coverageSchema.validate(route).error);
  assert.ifError(coverageSchema.validate({ ...route, category: 'international', destinationPostalCode: 'SW1A 1AA' }).error);
});

test('workspace rates and booking accept the existing form payload and reject incorrect parcel or courier selections', () => {
  assert.ifError(ratesSchema.validate(shipment).error);
  assert.ifError(bookingSchema.validate({ ...shipment, providerKey: 'own' }).error);
  assert.ifError(bookingSchema.validate({ ...shipment, providerKey: 'delhivery', courierId: 'S' }).error);
  assert.ok(bookingSchema.validate({ ...shipment, providerKey: 'delhivery' }).error);
  assert.ok(ratesSchema.validate({ ...shipment, packages: [null] }).error);
  assert.ok(ratesSchema.validate({ ...shipment, bookingType: 'credit' }).error);
});

test('company accounts expense input requires a positive amount and rejects caller-supplied company IDs', () => {
  const expense = {
    branchId: route.originId, expenseDate: '2026-12-01', expenseType: 'Fuel',
    amount: 50, paidThrough: 'Cash', invoice: 'REF-1', notes: 'Fuel for local pickup',
  };
  assert.ifError(expenseSchema.validate(expense).error);
  assert.ok(expenseSchema.validate({ ...expense, amount: -50 }).error);
  assert.ok(expenseSchema.validate({ ...expense, companyId: route.originId }).error);
});
