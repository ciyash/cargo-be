import { createHash } from 'node:crypto';
import { phoneNumber } from '../utils/phone.js';
import { calculateBooking, money } from './booking-calculation.js';
import { applyDeliveryFields } from './delivery-workflow.js';
import { reverseStatementBooking } from './voucher-workflow.js';
import Branch from '../models/branch.model.js';
import { Booking, Delivery } from '../models/booking.model.js';
import { ApiError, escapeRegex } from '../utils/api-error.js';
import { isManager } from "../middleware/workspace.auth.js";
import { nextSequence } from './sequence.js';
import { transaction, changeQuota } from './quota.js';
import { courierConnection } from './couriers.js';
import { requireBranchWallet, requireDelhiveryWallet } from './booking-wallet.js';
import { billingStatus, requireActiveSubscription } from './billing.js';
import { bookingBranchCondition, canBookFromBranch } from './booking-branch-access.js';
import { delhiveryCoverage, delhiveryQuotes, delhiveryPayload, fetchDelhiveryWaybill, placeDelhiveryOrder, delhiveryTracking, delhiveryTrackingState, cancelDelhiveryOrder, ensureDelhiveryEnvironment, requireDelhiveryShipmentDetails, requireDelhiveryPickupWarehouse } from './delhivery.js';

const DELHIVERY_BOOKING_FEE = 10;

export function shipmentScope(user){const branch=bookingBranchCondition(user);return {companyId:user.companyId,...(!isManager(user)?{$or:[{pickUpBranch:branch},{dropBranch:branch},{unloadingBranch:branch}]}:{})};}
export function requiredText(value,label,max=200){if(typeof value!=='string'||!value.trim()||value.length>max)throw new ApiError(400,`Provide a valid ${label}`);return value.trim();}
export function amount(value,label){return money(value,label);}
function normalizeRoute(body){
  const data={category:body.category||'domestic',originId:requiredText(body.originId,'origin branch',30),destinationCountry:requiredText(body.destinationCountry,'destination country',80),destinationPostalCode:requiredText(body.destinationPostalCode,'postal code',20),toCity:requiredText(body.toCity,'destination city',100)};
  if (!/^[a-f\d]{24}$/i.test(data.originId)) throw new ApiError(400, 'Provide a valid origin branch ID');
  if(!['domestic','international'].includes(data.category))throw new ApiError(400,'Invalid shipment category');
  return data;
}
export function normalizeShipment(body){
  const data=normalizeRoute(body);
  if(!Array.isArray(body.packages)||!body.packages.length||body.packages.length>50)throw new ApiError(400,'Provide 1–50 packages');
  data.packages=body.packages.map(p=>{const quantity=Number(p.quantity),weight=Number(p.weight);if(!Number.isSafeInteger(quantity)||quantity<1||quantity>1000||!Number.isFinite(weight)||weight<=0||weight>1000)throw new ApiError(400,'Packages need positive quantities and weights');const dimensions={};for(const k of ['length','width','height']){const n=Number(p[k]);if(!Number.isFinite(n)||n<=0||n>1000)throw new ApiError(400,'Provide positive package dimensions');dimensions[k]=n;}const unitPrice=amount(p.unitPrice,'package freight');return {quantity,weight,...dimensions,packageType:requiredText(p.packageType,'package type',80),contains:requiredText(p.contains,'contents',150),unitPrice,totalPrice:Math.round(quantity*unitPrice*100)/100};});
  for(const k of ['senderName','receiverName','senderAddress','receiverAddress'])data[k]=requiredText(body[k],k,500);
  for(const k of ['senderMobile','receiverMobile'])data[k]=phoneNumber(body[k],k,data.category==='international');
  data.receiverState=requiredText(body.receiverState,'receiver state / region',100);data.receiverEmail=String(body.receiverEmail||'').trim();
  data.bookingType=body.bookingType||'paid';if(!['paid','toPay','credit','FOC'].includes(data.bookingType))throw new ApiError(400,'Invalid freight type');
  data.agent=data.bookingType==='credit'?requiredText(body.agent,'credit party',150):'';
  data.valueOfGoods=amount(body.valueOfGoods,'goods value');
  for(const k of ['serviceCharges','hamaliCharges','doorDeliveryCharges','doorPickupCharges','parcelGstAmount'])data[k]=amount(body[k]??0,k);
  Object.assign(data,calculateBooking(data));
  data.remarks=String(body.remarks||'').slice(0,1000);
  for(const field of ['hsCode','shippingInvoice','goodsEwaybill'])data[field]=String(body[field]||'').trim().slice(0,100);
  if(data.category==='international'){
    const source=body.international||{};if(!/^\d{6,10}$/.test(source.hsCode||''))throw new ApiError(400,'Provide an international HS code');
    if(!Array.isArray(source.documents)||source.documents.length<1||source.documents.length>3)throw new ApiError(400,'Attach international invoice/identity documents (up to 3)');
    const documents=source.documents.map(d=>{const name=requiredText(d.name,'document filename',120),buffer=Buffer.from(String(d.data||''),'base64');const pdf=buffer.subarray(0,5).toString()==='%PDF-',png=buffer.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10])),jpg=buffer[0]===255&&buffer[1]===216&&buffer[2]===255;if(!buffer.length||buffer.length>3*1024*1024||!pdf&&!png&&!jpg)throw new ApiError(400,'Documents must be PDF, PNG or JPEG up to 3 MB');return {name,mime:pdf?'application/pdf':png?'image/png':'image/jpeg',data:buffer.toString('base64')};});
    if(!['Sender','Recipient'].includes(source.duties))throw new ApiError(400,'Choose duties responsibility');
    data.international={purpose:requiredText(source.purpose,'shipment purpose'),invoice:requiredText(source.invoice,'invoice reference'),hsCode:source.hsCode,duties:source.duties,currency:source.currency||'INR',documents};
  }
  return data;
}
export async function shipmentRoute(company,user,input){
  const origin=await Branch.findOne({_id:input.originId,companyId:user.companyId}).lean();
  if(!origin)throw new ApiError(404,'Origin branch not found');
  if(!canBookFromBranch(user, origin.branchUniqueId))throw new ApiError(403,'Choose a pickup branch within your booking access');
  if(company.operatingCategories&&company.operatingCategories!=='both'&&company.operatingCategories!==input.category)throw new ApiError(403,'Shipment category not enabled by the company');
  const originCountry=origin.country||'India';
  if(input.category==='domestic'&&(originCountry.toLowerCase()!=='india'||input.destinationCountry.toLowerCase()!=='india'))throw new ApiError(400,'Domestic shipments must be within India');
  if (input.category === 'domestic' && origin.city?.trim().toLowerCase() === input.toCity.trim().toLowerCase()) {
    return { origin, destination: null, own: false, reason: 'Same-city shipments use Delhivery.' };
  }
  if(input.category==='international'&&originCountry.toLowerCase()===input.destinationCountry.toLowerCase())throw new ApiError(400,'International shipments need different origin and destination countries');
  const destinationCity = input.toCity.trim().toLowerCase();
  const escapedCity = escapeRegex(destinationCity);
  const branches = await Branch.find({
    companyId: user.companyId,
    country: input.destinationCountry,
    city: { $regex: `^\\s*${escapedCity}\\s*$`, $options: 'i' },
  }).lean();
  const postal=input.destinationPostalCode.replace(/\s/g,'').toUpperCase();
  const destination = branches.find(branch => {
    if (String(branch._id) === String(origin._id) || branch.city?.trim().toLowerCase() !== destinationCity) return false;
    return branch.servicePostalCodes?.length
      ? branch.servicePostalCodes.some(code => code.replace(/\s/g, '').toUpperCase() === postal)
      : String(branch.pincode) === postal;
  });
  return {origin,destination:destination||null,own:!!destination,reason:destination?'Both ends are served by the company network.':'No complete own-network route; choose an enabled courier.'};
}
async function routeCourier(user, input){
  if(input.category==='international')return {message:'No own international route is available. The connected Delhivery adapter currently supports domestic India only.'};
  const connection=await courierConnection(user.companyId,'delhivery').catch(error=>{if(error.status===403)return null;throw error;});
  return connection ? {connection} : {message:'Company Admin must connect Delhivery and enable the company service in Courier Services.'};
}
export async function shippingCoverage(company,user,body){
  const input = normalizeRoute(body);
  const route = await shipmentRoute(company,user,input);
  if (route.own) return { available:true, providerKey:'own', message:route.reason };
  const {connection,message} = await routeCourier(user,input);
  if (!connection) return { available:false, message };
  const {pickupAvailable, deliveryAvailable} = await delhiveryCoverage(connection,input,route.origin);
  const unavailable = [
    !pickupAvailable && `Pickup is unavailable for PIN ${route.origin.pincode}.`,
    !deliveryAvailable && `Prepaid delivery is unavailable for PIN ${input.destinationPostalCode}.`,
  ].filter(Boolean);
  return { available:pickupAvailable&&deliveryAvailable, providerKey:'delhivery', pickupAvailable, deliveryAvailable,
    message:unavailable.join(' ') || 'Delhivery pickup and prepaid delivery are available for these PINs. Enter parcel details to get rates.' };
}
export async function shippingOptions(company,user,body){
  const input=normalizeShipment(body),route=await shipmentRoute(company,user,input);
  if(route.own)return {route,quotes:[{providerKey:'own',name:company.name,amount:input.grandTotal,currency:'INR'}],input};
  const {connection,message} = await routeCourier(user,input);
  if(!connection)return {route,quotes:[],input,message};
  const quotes = (await delhiveryQuotes(connection, input, route.origin)).map(quote => ({
    ...quote,
    carrierAmount: quote.amount,
    amount: money(quote.amount + DELHIVERY_BOOKING_FEE, 'Delhivery booking total'),
  }));
  return { route, quotes, input };
}
function replayShipment(existing, user, hash) {
  if (!canBookFromBranch(user, existing.pickUpBranch)) {
    throw new ApiError(403, 'This booking belongs to another origin branch');
  }
  if (existing.requestHash !== hash) throw new ApiError(409, 'Request key already belongs to different booking details');
  return existing;
}
export async function createShipment(company,user,body,key){
  if(typeof key!=='string'||!/^[-\w]{8,100}$/.test(key))throw new ApiError(400,'A valid Idempotency-Key is required');
  const hash=createHash('sha256').update(JSON.stringify(body)).digest('hex');
  const requestFilter = { companyId: user.companyId, requestKey: key };
  const existing = await Booking.findOne(requestFilter);
  if (existing) return replayShipment(existing, user, hash);
  requireActiveSubscription(company);
  const {route,quotes,input}=await shippingOptions(company,user,body);
  const selected=quotes.find(q=>q.providerKey===body.providerKey&&(q.providerKey==='own'||q.courierId===String(body.courierId)));
  if(!selected)throw new ApiError(409,'Selected service is unavailable; check coverage and rates again');
  if(body.expectedAmount!=null&&(!Number.isFinite(Number(body.expectedAmount))||Math.abs(Number(body.expectedAmount)-selected.amount)>.01))throw new ApiError(409,'Quote changed. Review the updated rate before booking');
  if(!route.own&&input.bookingType!=='paid')throw new ApiError(400,'External bookings currently support prepaid freight only');
  const connection=route.own?null:await courierConnection(user.companyId,'delhivery');
  if (!route.own) {
    requireDelhiveryPickupWarehouse(route.origin);
    requireDelhiveryShipmentDetails(connection);
    await requireBranchWallet(user.companyId, route.origin._id, selected.amount);
    await requireDelhiveryWallet(user, route.origin._id, selected.carrierAmount);
  }
  const last=await Booking.findOne({companyId:user.companyId}).sort({grnNo:-1}).select('grnNo').lean();
  const grnNo=await nextSequence(`grn:${user.companyId}`,last?.grnNo||999);
  const data={...input,companyId:user.companyId,requestKey:key,requestHash:hash,grnNo,lrNumber:`${company.name.slice(0,2).toUpperCase()}/${grnNo}`,adminUniqueId:user.subadminUniqueId||0,bookedBy:user.id||undefined,bookedByCompany:user.accountType==='company'||user.role==='company'?user.companyId:undefined,bookbranchid:route.origin._id,pickUpBranch:route.origin.branchUniqueId,pickUpBranchname:route.origin.name,dropBranch:route.destination?.branchUniqueId||'EXTERNAL',dropBranchname:route.destination?.name||selected.name,fromCity:route.origin.city,location:route.origin.location,pickupCountry:route.origin.country,pickupPostalCode:String(route.origin.pincode),totalPackages:input.packages.length,totalQuantity:input.packages.reduce((n,p)=>n+p.quantity,0),totalCharge:input.packages.reduce((n,p)=>n+p.totalPrice,0),grandTotal:route.own?input.grandTotal:selected.amount,fulfilment:route.own?'own':'external',confirmationStatus:route.own?'confirmed':'pending',shipmentStage:route.own?'Booked':'Confirmation pending',bookingStatus:0,provider:route.own?undefined:{key:selected.providerKey,courierId:selected.courierId,courierName:selected.name},trackingEvents:[{at:new Date(),status:route.own?'Booked':'Confirmation pending',description:'Created by '+(user.name||company.name)}]};
  if(!route.own){
    delhiveryPayload(connection,{...data,provider:{...data.provider,awb:'preflight'}},route.origin);
    Object.assign(data.provider,{awb:await fetchDelhiveryWaybill(connection),environment:connection.environment,pickupLocation:route.origin.delhiveryPickupLocation,quotedAmount:selected.carrierAmount,quoteIsEstimate:true,quotedWeightGrams:selected.weightGrams,quotedAt:new Date(),submissionState:'ready'});
  }
  let booking;
  try {
    booking = await transaction(async session => {
      if (route.own) await requireBranchWallet(user.companyId, route.origin._id, input.grandTotal, session);
      const record = new Booking(data);
      await changeQuota(record, route.own ? 'consume' : 'reserve', session, user.id || 'company', { unlimited: true });
      await record.save({ session });
      return record;
    });
  } catch (error) {
    if (error.code !== 11000 && error.status !== 402 && error.status !== 403) throw error;
    const winner = await Booking.findOne(requestFilter);
    if (!winner) throw error;
    return replayShipment(winner, user, hash);
  }
  if(route.own)return booking;
  return submitExternal(user, booking, connection, route.origin);
}
async function submitExternal(user, booking, connection, origin) {
  ensureDelhiveryEnvironment(connection, booking);
  delhiveryPayload(connection, booking, origin);
  const scope = { _id: booking._id, ...shipmentScope(user) };
  const claimed = await Booking.findOneAndUpdate(
    { ...scope, confirmationStatus: 'pending', 'provider.submissionState': 'ready' },
    { $set: { 'provider.submissionState': 'started' } },
    { new: true },
  );
  if (!claimed) return Booking.findOne(scope);

  // Once claimed, the carrier may have accepted the request even if no response was saved.
  let result;
  try {
    result = await placeDelhiveryOrder(connection, claimed, origin);
  } catch (error) {
    if (error.definitive) await settleExternal(user, claimed._id, null, true);
    await Booking.updateOne(scope, { $set: { 'provider.error': error.message } });
    return Booking.findOne(scope);
  }
  return settleExternal(user, claimed._id, result);
}
export async function settleExternal(user,id,provider,failed=false){return transaction(async session=>{const b=await Booking.findOne({_id:id,...shipmentScope(user)}).session(session);if(!b)throw new ApiError(404,'Shipment not found');if(b.confirmationStatus!=='pending'||b.provider?.cancelPending)return b;await changeQuota(b,failed?'release':'consume',session,user.id||'company');if(provider)Object.assign(b.provider,provider);b.confirmationStatus=failed?'failed':'confirmed';b.shipmentStage=failed?'Booking failed':'Booked';await b.save({session,validateModifiedOnly:true});return b;});}
export async function reconcileExternal(user,id){
  const b=await Booking.findOne({_id:id,...shipmentScope(user)});
  if(!b||b.fulfilment!=='external')throw new ApiError(404,'External shipment not found');
  const connection=await courierConnection(user.companyId,b.provider.key);
  if (b.confirmationStatus === 'pending' && b.provider.submissionState === 'ready') {
    if (!canBookFromBranch(user, b.pickUpBranch)) throw new ApiError(403, 'Only the booking branch can submit this shipment');
    if (!(await billingStatus(user.companyId)).canBook) throw new ApiError(402, 'Company subscription expired. Please contact your company admin to renew.');
    await requireBranchWallet(user.companyId, b.bookbranchid, b.grandTotal);
    await requireDelhiveryWallet(user, b.bookbranchid, b.provider.quotedAmount ?? b.grandTotal);
    return submitExternal(user, b, connection, {
      pincode: b.pickupPostalCode, delhiveryPickupLocation: b.provider.pickupLocation,
    });
  }
  return syncDelhiveryTracking(user,b,connection);
}
export async function syncTracking(user,id) {
  const booking = await Booking.findOne({ _id: id, ...shipmentScope(user) });
  if (booking?.fulfilment !== 'external') throw new ApiError(404, 'External shipment not found');
  const connection = await courierConnection(user.companyId, booking.provider.key);
  return syncDelhiveryTracking(user, booking, connection);
}
export async function cancelShipment(user,identifier){
  let b=await Booking.findOne({...identifier,...shipmentScope(user)});if(!b)throw new ApiError(404,'Shipment not found');if(b.bookingStatus===5)return b;
  if(!isManager(user)&&b.pickUpBranch!==user.branchId)throw new ApiError(403,'Only the booking branch can cancel this shipment');
  if(b.fulfilment==='external'){
    if(b.provider?.key!=='delhivery')throw new ApiError(422,'Only Delhivery is supported for external shipments');
    if (b.confirmationStatus === 'pending' && b.provider.submissionState === 'ready') {
      const cancelled = await cancelUnsubmitted(user, b._id);
      if (cancelled) return cancelled;
      b = await Booking.findOne({ _id: b._id, ...shipmentScope(user) });
      if (!b) throw new ApiError(404, 'Shipment not found');
      if (b.bookingStatus === 5) return b;
    }
    return cancelDelhiveryShipment(user,b);
  }
  return transaction(async session=>{
    const current=await Booking.findOne({_id:b._id,...shipmentScope(user)}).session(session);
    if(!current)throw new ApiError(404,'Shipment not found');
    if(current.bookingStatus===5)return current;
    if(current.bookingStatus!==0||current.loadingDate||current.provider?.pickedUp)throw new ApiError(409,'Loading / pickup started. Cancellation is locked');
    await reverseStatementBooking(current,session);
    await changeQuota(current,current.quotaStatus==='held'?'release':'restore',session,user.id||'company');
    Object.assign(current,{bookingStatus:5,refundAmount:current.bookingType==='paid'?current.grandTotal:0,cancelDate:new Date(),cancelByUser:user.name||'Company',cancelBranch:current.pickUpBranch,cancelCity:current.fromCity,confirmationStatus:'cancelled',shipmentStage:'Cancelled'});
    if(current.provider)current.provider.cancelPending=false;
    await current.save({session,validateModifiedOnly:true});
    return current;
  });
}
async function cancelUnsubmitted(user, id) {
  return transaction(async session => {
    const booking = await Booking.findOne({
      _id: id, ...shipmentScope(user),
      confirmationStatus: 'pending', 'provider.submissionState': 'ready',
    }).session(session);
    if (!booking) return null;
    await changeQuota(booking, 'release', session, user.id || 'company');
    Object.assign(booking, {
      bookingStatus: 5, confirmationStatus: 'cancelled', shipmentStage: 'Cancelled',
      cancelDate: new Date(), refundAmount: 0, cancelBranch: booking.pickUpBranch,
      cancelCity: booking.fromCity, cancelByUser: user.name || 'Company',
    });
    await booking.save({ session, validateModifiedOnly: true });
    return booking;
  });
}
export async function syncDelhiveryTracking(user,booking,connection){
  if(booking.confirmationStatus==='failed'||booking.bookingStatus===5)return booking;
  const shipment=await delhiveryTracking(connection,booking);
  if(!shipment)throw new ApiError(409,'Delhivery has not confirmed this AWB yet. Keep this booking and check again; do not create a duplicate.');
  return transaction(async session=>{
    const b=await Booking.findOne({_id:booking._id,...shipmentScope(user)}).session(session);
    if(!b)throw new ApiError(404,'Shipment not found');
    if(b.bookingStatus===5)return b;
    const state=delhiveryTrackingState(shipment,{cancellationRequested:!!b.provider.cancelPending});
    const picked=!!b.provider.pickedUp||state.picked;
    if(state.cancelled&&!picked){
      await changeQuota(b,b.quotaStatus==='held'?'release':'restore',session,user.id||'company');
      Object.assign(b,{bookingStatus:5,confirmationStatus:'cancelled',shipmentStage:'Cancelled',cancelDate:new Date(),refundAmount:b.bookingType==='paid'?b.grandTotal:0,cancelBranch:b.pickUpBranch,cancelCity:b.fromCity,cancelByUser:user.name||'Delhivery'});b.provider.cancelPending=false;
    }else{
      if(b.confirmationStatus==='pending'){await changeQuota(b,'consume',session,user.id||'company');b.confirmationStatus='confirmed';b.provider.orderId=`${b.companyId}-${b.grnNo}`;b.provider.shipmentId=b.provider.awb;}
      if(b.bookingStatus!==4){b.shipmentStage=state.status;if(state.delivered){b.bookingStatus=4;b.deliveryDate=new Date();}else if(picked)b.bookingStatus=1;}
    }
    Object.assign(b.provider,{pickedUp:picked,status:state.status,lastSyncedAt:new Date(),error:''});
    if(state.events.length)b.trackingEvents=state.events;
    await b.save({session,validateModifiedOnly:true});return b;
  });
}
async function cancelDelhiveryShipment(user,booking){
  const connection=await courierConnection(user.companyId,'delhivery');
  // Fetch current carrier scans before attempting cancellation, even if the UI is stale.
  const b=await syncDelhiveryTracking(user,booking,connection);
  if(b.bookingStatus===5)return b;
  if(b.provider.pickedUp||b.bookingStatus!==0||b.confirmationStatus!=='confirmed')throw new ApiError(409,'Delhivery pickup/movement has started or confirmation is pending; cancellation is locked');
  if(!b.provider.cancelPending){
    const lock = await Booking.updateOne(
      { _id: b._id, companyId: user.companyId, bookingStatus: 0, confirmationStatus: 'confirmed',
        'provider.pickedUp': { $ne: true }, 'provider.cancelPending': { $ne: true },
        $or: [{ 'provider.pickupRequestedAt': null }, { 'provider.pickupRequestId': { $type: 'string' } }] },
      { $set: { 'provider.cancelPending': true } },
    );
    if(lock.matchedCount!==1)throw new ApiError(409,'Shipment changed; refresh before cancelling');
    try{await cancelDelhiveryOrder(connection,b);}catch(error){if(error.definitive)await Booking.updateOne({_id:b._id,companyId:user.companyId},{$set:{'provider.cancelPending':false}});throw error;}
  }
  const current=await Booking.findOne({_id:b._id,...shipmentScope(user)});
  return syncDelhiveryTracking(user,current,connection);
}
export async function ownOperation(user,id,input){return transaction(async session=>{const b=await Booking.findOne({_id:id,...shipmentScope(user)}).session(session);if(!b||b.fulfilment!=='own')throw new ApiError(404,'Own shipment not found');if(b.confirmationStatus!=='confirmed'||b.bookingStatus===5)throw new ApiError(409,'Shipment is not active');const action=input.action;
  const origin=['load','dispatch'].includes(action);if(!isManager(user)&&(origin?b.pickUpBranch:b.dropBranch)!==user.branchId)throw new ApiError(403,'This operation belongs to another branch');
  if(action==='load'){if(b.bookingStatus!==0)throw new ApiError(409,'Only booked parcels can load');b.vehicalNumber=requiredText(input.vehicle,'vehicle');b.driverName=requiredText(input.driver,'driver');b.bookingStatus=1;b.loadingDate=new Date();b.shipmentStage='Loaded';}
  else if(action==='dispatch'){if(b.bookingStatus!==1||b.shipmentStage==='In transit')throw new ApiError(409,'Load the parcel before dispatch');b.shipmentStage='In transit';}
  else if(action==='unload'){if(b.bookingStatus!==1)throw new ApiError(409,'Only loaded/dispatched parcels can unload');b.bookingStatus=2;b.unloadingDate=new Date();b.unloadingBranch=b.dropBranch;b.shipmentStage='Unloaded';}
  else if (action === 'deliver') {
    if (b.bookingStatus !== 2) throw new ApiError(409, 'Unload before delivery');
    const received = amount(input.amount, 'delivery collection');
    if (b.bookingType === 'toPay' && Math.abs(received - b.grandTotal) > .01) throw new ApiError(400, 'Collect the full To Pay freight before delivery');
    if (b.bookingType !== 'toPay' && received !== 0) throw new ApiError(400, 'Only To Pay freight can be collected at delivery');
    const changes = {
      deliveryDate: new Date(), deliveryBranch: b.dropBranch, deliveryBranchName: b.dropBranchname,
      deliveryCity: b.toCity, deliveryEmployee: user.name || 'Company', toPayDeliveredAmount: received,
    };
    await Delivery.create([{
      ...changes, companyId: b.companyId, bookingId: b._id, grnNo: b.grnNo, bookingType: b.bookingType,
      receiverName: requiredText(input.receiver, 'receiver'),
      receiverMobile: phoneNumber(input.phone, 'Receiver phone', b.category === 'international'),
    }], { session });
    applyDeliveryFields(b, changes);
    b.shipmentStage = 'Delivered';
  }
  else throw new ApiError(400,'Unknown operation');
  b.trackingEvents.push({at:new Date(),status:b.shipmentStage,description:user.name||'Company operation'});await b.save({session,validateModifiedOnly:true});return b;
});}
