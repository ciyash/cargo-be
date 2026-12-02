import Joi from 'joi';

const text = max => Joi.string().trim().max(max);
const objectId = text(24).pattern(/^[a-f\d]{24}$/i);
const amount = Joi.number().min(0).max(100000000);
const dimension = Joi.number().greater(0).max(1000);
const domesticPhone = Joi.alternatives().try(
  Joi.string().pattern(/^\d{10}$/),
  Joi.number().strict().integer().min(1000000000).max(9999999999),
).messages({ 'alternatives.match': '{{#label}} must contain exactly 10 digits' });
const internationalPhone = Joi.alternatives().try(
  Joi.string().pattern(/^\+?\d{7,15}$/),
  Joi.number().strict().integer().min(1000000).max(999999999999999),
).messages({ 'alternatives.match': '{{#label}} must contain 7–15 digits' });
const phone = Joi.when('category', {
  is: Joi.valid('international').required(),
  then: internationalPhone.required(),
  otherwise: domesticPhone.required(),
});
const reportDate = Joi.string().pattern(/^(?:\d{4}-\d{2}-\d{2}|\d{2}-\d{2}-\d{4})$/);

const route = {
  category: Joi.string().valid('domestic', 'international'),
  originId: objectId.required(),
  destinationCountry: text(80).required(),
  destinationPostalCode: Joi.when('category', {
    is: Joi.valid('international').required(),
    then: text(20).required(),
    otherwise: text(6).pattern(/^\d{6}$/).required(),
  }),
  toCity: text(100).required(),
};

const parcel = Joi.object({
  packageType: text(80).required(),
  contains: text(150).required(),
  quantity: Joi.number().integer().min(1).max(1000).required(),
  weight: dimension.required(),
  length: dimension.required(),
  width: dimension.required(),
  height: dimension.required(),
  unitPrice: amount.required(),
}).unknown(true);

const declaration = Joi.object({
  purpose: text(200).required(),
  invoice: text(200).required(),
  hsCode: text(10).pattern(/^\d{6,10}$/).required(),
  duties: Joi.string().valid('Sender', 'Recipient').required(),
  currency: text(10),
  documents: Joi.array().items(Joi.object({
    name: text(120).required(),
    mime: text(100),
    data: Joi.string().max(4 * 1024 * 1024).required(),
  }).unknown(true)).min(1).max(3).required(),
}).unknown(true);

const shipment = Joi.object({
  ...route,
  packages: Joi.array().items(parcel).min(1).max(50).required(),
  senderName: text(500).required(),
  senderAddress: text(500).required(),
  senderMobile: phone,
  receiverName: text(500).required(),
  receiverAddress: text(500).required(),
  receiverState: text(100).required(),
  receiverMobile: phone,
  receiverEmail: Joi.string().trim().email({ tlds: false }).max(254).allow('', null),
  bookingType: Joi.string().valid('paid', 'toPay', 'credit', 'FOC'),
  agent: Joi.when('bookingType', { is: Joi.valid('credit').required(), then: text(150).required(), otherwise: text(150).allow('', null) }),
  valueOfGoods: amount.required(),
  serviceCharges: amount.allow(null),
  hamaliCharges: amount.allow(null),
  doorDeliveryCharges: amount.allow(null),
  doorPickupCharges: amount.allow(null),
  parcelGstAmount: amount.allow(null),
  remarks: text(1000).allow('', null),
  international: Joi.when('category', { is: Joi.valid('international').required(), then: declaration.required(), otherwise: Joi.any().optional() }),
}).unknown(true);

export const coverageSchema = Joi.object(route).unknown(true).required();
export const ratesSchema = shipment.required();
export const bookingSchema = shipment.keys({
  providerKey: Joi.string().valid('own', 'delhivery').required(),
  courierId: Joi.when('providerKey', {
    is: 'delhivery',
    then: Joi.string().valid('S', 'E').required(),
    otherwise: Joi.optional(),
  }),
  expectedAmount: amount.allow(null),
}).required();

export const expenseDateQuerySchema = Joi.object({ date: reportDate.required() }).required();
export const expenseSchema = Joi.object({
  branchId: objectId.required(),
  expenseDate: reportDate.required(),
  expenseType: text(100).required(),
  amount: amount.min(0.01).required(),
  paidThrough: text(100).required(),
  invoice: text(120).required(),
  notes: text(500).required(),
}).required();

export function validateWorkspaceInput(schema, source = 'body') {
  return (req, res, next) => {
    // Keep the original booking payload for the existing idempotency hash and service normalization.
    const { error } = schema.validate(req[source], { abortEarly: false });
    if (!error) return next();

    const errors = error.details.map(detail => ({
      field: detail.path.join('.') || source,
      message: detail.message,
    }));
    return res.status(400).json({ message: errors[0].message, errors });
  };
}
