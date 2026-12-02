import express from 'express';
import { domesticPhoneFields } from '../utils/phone.js';
import mongoose from 'mongoose';
import { timingSafeEqual } from 'node:crypto';
import Company from '../models/company.model.js';
import Branch from '../models/branch.model.js';
import Staff from '../models/admin.auth.model.js';
import Payment from '../models/payment.model.js';
import { Booking } from '../models/booking.model.js';
import { QuotaEvent, CourierConnection } from '../models/logistics.model.js';
import { workspaceAuth, requireManager, isManager } from "../middleware/workspace.auth.js";
import { bookingSchema, coverageSchema, expenseDateQuerySchema, expenseSchema, ratesSchema, validateWorkspaceInput } from '../middleware/workspace-validation.js';
import branchController from '../controllers/branch.controller.js';
import staffController from '../controllers/admin.auth.controller.js';
import { ApiError } from '../utils/api-error.js';
import { reportDayStart, reportDayEnd } from '../utils/report-input.js';
import { companyDailyAccounts } from '../services/branch-balance.js';
import expenseController from '../controllers/expensive.controller.js';
import { billingStatus } from '../services/billing.js';
import { providerCatalog, courierConnection } from '../services/couriers.js';
import { shippingCoverage, shippingOptions, createShipment, shipmentScope, cancelShipment, reconcileExternal, syncTracking, ownOperation } from '../services/shipping.js';
import { normalizeRole, roleLabel, permissionsFor, hasPermission, hasAnyPermission, WORK_PERMISSIONS, ROLE_LABELS } from '../services/roles.js';
import { updateStaffAccess } from '../services/staff-access.js';
import { City } from '../models/multi.model.js';
import { connectDelhivery, saveDelhiveryShipmentDetails, requestDelhiveryPickup, delhiveryPackingSlip } from '../services/delhivery.js';
import { canBookFromBranch } from '../services/booking-branch-access.js';
import { delhiveryLabel } from '../services/delhivery-label.js';
const router=express.Router();
router.use('/staff',domesticPhoneFields);
const handle=fn=>(req,res,next)=>Promise.resolve(fn(req,res)).catch(next);
const cleanBooking=b=>{const json=b.toObject?b.toObject():b;for(const d of json.international?.documents||[])delete d.data;return json;};
export const carrierWebhook=handle(async(req,res)=>{
  const secret=process.env.CARRIER_WEBHOOK_SECRET,provided=req.get('x-api-key');
  if(!secret||secret.length<32)throw new ApiError(503,'Carrier webhook is not configured');
  if(typeof provided!=='string'||Buffer.byteLength(provided)!==Buffer.byteLength(secret)||!timingSafeEqual(Buffer.from(provided),Buffer.from(secret)))throw new ApiError(401,'Invalid webhook token');
  const companyId=req.params.companyId,awb=req.body.awb;
  if(!mongoose.isValidObjectId(companyId)||typeof awb!=='string'||awb.length>100)throw new ApiError(400,'Invalid webhook identifiers');
  const b=await Booking.findOne({companyId,'provider.key':'delhivery','provider.awb':awb}).select('_id');
  if(b)await syncTracking({companyId,role:'company'},b._id);
  res.status(200).json({received:true});
});
router.use(workspaceAuth);
router.use((req,res,next)=>{res.set('Cache-Control','no-store');next();});
router.get('/company-accounts/daily', requireManager, validateWorkspaceInput(expenseDateQuerySchema, 'query'), handle(async (req, res) => {
  const range = { $gte: reportDayStart(req.query.date), $lte: reportDayEnd(req.query.date) };
  res.json(await companyDailyAccounts(new mongoose.Types.ObjectId(String(req.user.companyId)), range));
}));
router.post('/company-accounts/expenses', requireManager, validateWorkspaceInput(expenseSchema), handle(async (req, res) => {
  req.body.expenseDate = reportDayStart(req.body.expenseDate);
  return expenseController.createExpense(req, res);
}));
const validateRecordIds = (req, res, next) => {
  if (!mongoose.isObjectIdOrHexString(req.params.id)) return next(new ApiError(400, 'Invalid record ID'));
  if (req.params.documentId && !mongoose.isObjectIdOrHexString(req.params.documentId)) {
    return next(new ApiError(400, 'Invalid document ID'));
  }
  next();
};
const permit = (...permissions) => (req, res, next) => {
  if (!hasAnyPermission(req.user, ...permissions)) {
    return next(new ApiError(403, 'Your account does not have permission for this action'));
  }
  next();
};
const shipmentRead = permit(...WORK_PERMISSIONS);
const operationPermission = (req, res, next) => {
  const permission = ['unload', 'deliver'].includes(req.body?.action) ? 'delivery' : 'loading';
  return permit(permission)(req, res, next);
};
router.get('/context',handle(async(req,res)=>{
  const [branches,status,connections,cities]=await Promise.all([Branch.find({companyId:req.user.companyId}).lean(),billingStatus(req.user.companyId),CourierConnection.find({companyId:req.user.companyId}).lean(),City.find({companyId:req.user.companyId}).sort({cityName:1}).lean()]);
  res.json({company:{_id:req.company._id,name:req.company.name,logoText:req.company.logoText,operatingCategories:req.company.operatingCategories||'both'},user:{role:normalizeRole(req.user.role),roleLabel:roleLabel(req.user.role),permissions:permissionsFor(req.user),name:req.user.name,branchId:req.user.branchId,branchObjectId:req.user.branchObjectId},bookingBranchCodes:req.user.bookingBranchCodes||[],canManage:isManager(req.user),canManageTeam:hasPermission(req.user,'team'),canPay:isManager(req.user),roles:Object.entries(ROLE_LABELS).filter(([key])=>isManager(req.user)||key==='staff').map(([value,label])=>({value,label})),quota:status,cities,branches:branches.map(b=>{if(!isManager(req.user)&&b.branchUniqueId!==req.user.branchId)delete b.franchiseQuota;return b;}),services:providerCatalog().map(p=>({...p,connection:connections.find(c=>c.providerKey===p.key)||null}))});
}));
router.patch('/company',requireManager,handle(async(req,res)=>{const updates={};if(req.body.operatingCategories!==undefined){if(!['domestic','international','both'].includes(req.body.operatingCategories))throw new ApiError(400,'Invalid company categories');updates.operatingCategories=req.body.operatingCategories;}if(req.body.name!==undefined){if(typeof req.body.name!=='string'||!req.body.name.trim()||req.body.name.length>150)throw new ApiError(400,'Company name required');updates.name=req.body.name.trim();}res.json(await Company.findOneAndUpdate({_id:req.user.companyId},{$set:updates},{new:true,runValidators:true}).select('name logoText operatingCategories'));}));
router.post('/branches',requireManager,branchController.createBranch);
router.patch('/branches/:id', requireManager, validateRecordIds, branchController.updateBranch);
router.get('/pickup-branches', permit('bookings', 'loading'), (req, res) => {
  const branches = req.user.bookingBranches || [];
  const defaultBranch = branches.find(branch => branch.branchType === 'main') ||
    branches.find(branch => branch.branchUniqueId === req.user.branchId);
  res.json({ branches, defaultBranchCode: defaultBranch?.branchUniqueId ?? null });
});
router.get('/courier-wallet-alerts', requireManager, handle(async (req, res) => {
  const branches = await Branch.find({
    companyId: req.user.companyId,
    'courierWalletAlert.attemptedAt': { $exists: true },
  }).select('name +courierWalletAlert').sort({ 'courierWalletAlert.attemptedAt': -1 }).lean();
  res.json(branches.map(branch => ({ branchName: branch.name, ...branch.courierWalletAlert })));
}));
router.get('/branch-wallets', requireManager, handle(async (req, res) => {
  const branches = await Branch.find({ companyId: req.user.companyId })
    .select('_id +walletBalancePaise').lean();
  res.json(branches.map(branch => ({
    branchId: branch._id,
    balancePaise: branch.walletBalancePaise ?? 0,
  })));
}));
router.get('/branch-wallet', handle(async (req, res) => {
  const branchCode = req.query.branch;
  if (branchCode !== undefined && (typeof branchCode !== 'string' || !branchCode.trim() || branchCode.length > 150)) {
    throw new ApiError(400, 'Invalid branch code');
  }
  const scope = { companyId: req.user.companyId };
  if (branchCode !== undefined) {
    if (!canBookFromBranch(req.user, branchCode)) {
      throw new ApiError(403, 'This branch wallet is outside your booking access');
    }
    scope.branchUniqueId = branchCode;
  }
  if ((!isManager(req.user) && req.user.role !== 'admin') || branchCode === undefined) {
    if (!req.user.branchObjectId) return res.json({ balancePaise: null });
    scope._id = req.user.branchObjectId;
  }
  const branch = await Branch.findOne(scope).select('_id name +walletBalancePaise').lean();
  if (!branch) throw new ApiError(404, 'Branch not found');
  res.json({ balancePaise: branch.walletBalancePaise ?? 0, ...(branchCode !== undefined && branch.name ? { branchName: branch.name } : {}) });
}));
function walletPaise(amount) {
  if (typeof amount !== 'string' || !/^\d{1,14}(?:\.\d{1,2})?$/.test(amount)) {
    throw new ApiError(400, 'Enter a non-negative rupee amount with up to two decimal places');
  }
  const [rupees, fraction = ''] = amount.split('.');
  const paise = Number(rupees + fraction.padEnd(2, '0'));
  if (!Number.isSafeInteger(paise)) throw new ApiError(400, 'Amount exceeds the supported range');
  return paise;
}
router.post('/branches/:id/wallet/credits', requireManager, validateRecordIds, handle(async (req, res) => {
  const creditPaise = walletPaise(req.body?.amount);
  if (creditPaise === 0) {
    throw new ApiError(400, 'Enter a positive amount within the supported range');
  }
  const scope = { _id: req.params.id, companyId: req.user.companyId };
  const branch = await Branch.findOneAndUpdate({
    ...scope,
    $or: [
      { walletBalancePaise: { $exists: false } },
      { walletBalancePaise: { $lte: Number.MAX_SAFE_INTEGER - creditPaise } },
    ],
  }, { $inc: { walletBalancePaise: creditPaise } }, { new: true })
    .select('_id +walletBalancePaise').lean();
  if (!branch) {
    if (!await Branch.exists(scope)) throw new ApiError(404, 'Branch not found');
    throw new ApiError(409, 'This credit exceeds the supported wallet balance');
  }
  res.status(201).json({ branchId: branch._id, balancePaise: branch.walletBalancePaise });
}));
router.patch('/branches/:id/wallet', requireManager, validateRecordIds, handle(async (req, res) => {
  const balancePaise = walletPaise(req.body?.amount);
  const expected = req.body?.expectedBalancePaise;
  if (!Number.isSafeInteger(expected) || expected < 0) throw new ApiError(400, 'Invalid current balance');
  const scope = { _id: req.params.id, companyId: req.user.companyId };
  const currentBalance = expected === 0
    ? { $or: [{ walletBalancePaise: 0 }, { walletBalancePaise: { $exists: false } }] }
    : { walletBalancePaise: expected };
  const branch = await Branch.findOneAndUpdate({ ...scope, ...currentBalance },
    { $set: { walletBalancePaise: balancePaise } }, { new: true })
    .select('_id +walletBalancePaise').lean();
  if (!branch) {
    if (!await Branch.exists(scope)) throw new ApiError(404, 'Branch not found');
    throw new ApiError(409, 'Wallet balance has changed. Review the latest balance and edit again.');
  }
  res.json({ branchId: branch._id, balancePaise: branch.walletBalancePaise });
}));
router.post('/branches/:branchId/allowance', requireManager, (req, res) => {
  res.status(410).json({ message: 'Booking access is now managed by the company subscription.' });
});
router.get('/allocations',permit('reports', 'team'),handle(async(req,res)=>res.json(await QuotaEvent.find({companyId:req.user.companyId,kind:'allocate',...(!isManager(req.user)?{branchId:req.user.branchObjectId||null}:{})}).sort({createdAt:-1}).limit(200).lean())));
router.get('/staff',permit('team'),handle(async(req,res)=>{const rows=await Staff.find({companyId:req.user.companyId,...(!isManager(req.user)?{branchId:req.user.branchObjectId,role:'staff'}:{})}).select('-password -otp -otpExpires -otpAttempts').populate('branchId','name branchUniqueId').limit(500).lean();res.json(rows.map(row=>({...row,role:normalizeRole(row.role),roleLabel:roleLabel(row.role),permissions:permissionsFor(row)})));}));
router.post('/staff',permit('team'),staffController.signup);
router.patch('/staff/:id/access',permit('team'),validateRecordIds,handle(async(req,res)=>res.json(await updateStaffAccess(req.user,req.params.id,req.body))));
router.post('/services/:key/connect',requireManager,handle(async(req,res)=>{if(req.params.key!=='delhivery')throw new ApiError(422,'Only Delhivery is available for new connections');res.json(await connectDelhivery(req.user.companyId,req.body));}));
router.patch('/services/delhivery/shipment-details', requireManager, handle(async (req, res) => {
  res.json(await saveDelhiveryShipmentDetails(req.user.companyId, req.body));
}));
router.patch('/branches/:id/courier',requireManager,validateRecordIds,handle(async(req,res)=>{
  const name=req.body.delhiveryPickupLocation;
  if(typeof name!=='string'||!name.trim()||name.trim().length>150)throw new ApiError(400,'Enter the exact registered Delhivery warehouse name');
  const branch=await Branch.findOneAndUpdate({_id:req.params.id,companyId:req.user.companyId},{$set:{delhiveryPickupLocation:name.trim()}},{new:true,runValidators:true}).select('name city pincode delhiveryPickupLocation');
  if(!branch)throw new ApiError(404,'Branch not found');res.json(branch);
}));
router.post('/services/:key/disconnect',requireManager,handle(async(req,res)=>{await CourierConnection.updateOne({companyId:req.user.companyId,providerKey:req.params.key},{$set:{connected:false},$unset:{token:1,credentials:1}});res.json({connected:false});}));
router.post('/coverage', permit('bookings'), validateWorkspaceInput(coverageSchema), handle(async (req, res) => {
  res.json(await shippingCoverage(req.company, req.user, req.body));
}));
router.post('/options', permit('bookings'), validateWorkspaceInput(ratesSchema), handle(async (req, res) => {
  const { route, quotes, message } = await shippingOptions(req.company, req.user, req.body);
  res.json({
    route: {
      own: route.own,
      reason: route.reason,
      origin: { name: route.origin.name },
      destination: route.destination ? { name: route.destination.name } : null,
    },
    quotes: quotes.map(({ carrierAmount, ...quote }) => quote),
    message,
  });
}));
router.post('/bookings',permit('bookings'),validateWorkspaceInput(bookingSchema),handle(async(req,res)=>{const b=await createShipment(req.company,req.user,req.body,req.get('Idempotency-Key'));res.status(b.confirmationStatus==='pending'?202:201).json(cleanBooking(b));}));
router.get('/bookings',shipmentRead,handle(async(req,res)=>{
  const page=Number(req.query.page||1),limit=Number(req.query.limit||25);
  if(!Number.isSafeInteger(page)||page<1||page>1000000||!Number.isSafeInteger(limit)||limit<1||limit>100)throw new ApiError(400,'Invalid page or limit');
  const filter=shipmentScope(req.user);
  if(req.query.category){if(!['domestic','international'].includes(req.query.category))throw new ApiError(400,'Invalid category');filter.category=req.query.category;}
  if(req.query.fulfilment){if(!['own','external'].includes(req.query.fulfilment))throw new ApiError(400,'Invalid fulfilment');filter.fulfilment=req.query.fulfilment;}
  if(req.query.provider){if(req.query.provider!=='delhivery')throw new ApiError(400,'Invalid courier filter');filter['provider.key']='delhivery';}
  if(req.query.status!==undefined){const status=Number(req.query.status);if(!Number.isInteger(status)||status<0||status>5)throw new ApiError(400,'Invalid status');filter.bookingStatus=status;}
  if(req.query.branch){if(!isManager(req.user))throw new ApiError(403,'Company access required');filter.pickUpBranch=String(req.query.branch);}
  if(req.query.from||req.query.to){const start=req.query.from?reportDayStart(req.query.from):null,end=req.query.to?reportDayEnd(req.query.to):null;if(start&&end&&start>end)throw new ApiError(400,'Invalid date range');filter.bookingDate={...(start?{$gte:start}:{}),...(end?{$lte:end}:{})};}
  if(req.query.search){const search=String(req.query.search).slice(0,100),escaped=search.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');filter.$and=[{$or:[{lrNumber:{$regex:escaped,$options:'i'}},{'provider.awb':search},{senderName:{$regex:escaped,$options:'i'}},{receiverName:{$regex:escaped,$options:'i'}},...(Number.isSafeInteger(+search)?[{grnNo:+search}]:[])]}];}
  const cast=Booking.find(filter).cast(Booking);
  const [rows,summary]=await Promise.all([Booking.find(filter).select('-international.documents.data').sort({bookingDate:-1,_id:-1}).skip((page-1)*limit).limit(limit).lean(),Booking.aggregate([{$match:cast},{$group:{_id:null,total:{$sum:1},freight:{$sum:{$cond:[{$and:[{$eq:[{$ifNull:['$confirmationStatus','confirmed']},'confirmed']},{$ne:['$bookingStatus',5]}]},'$grandTotal',0]}},delivered:{$sum:{$cond:[{$eq:['$bookingStatus',4]},1,0]}},pending:{$sum:{$cond:[{$eq:['$confirmationStatus','pending']},1,0]}}}}])]);
  const totals=summary[0]||{total:0,freight:0,delivered:0,pending:0};res.json({rows,totals,pagination:{page,limit,total:totals.total,pages:Math.ceil(totals.total/limit)}});
}));
router.get('/bookings/:id',shipmentRead,validateRecordIds,handle(async(req,res)=>{const b=await Booking.findOne({_id:req.params.id,...shipmentScope(req.user)}).select('-international.documents.data');if(!b)throw new ApiError(404,'Shipment not found');res.json(b);}));
router.post('/bookings/:id/reconcile',permit('bookings'),validateRecordIds,handle(async(req,res)=>res.json(cleanBooking(await reconcileExternal(req.user,req.params.id)))));
router.post('/bookings/:id/tracking',shipmentRead,validateRecordIds,handle(async(req,res)=>res.json(cleanBooking(await syncTracking(req.user,req.params.id)))));
router.post('/bookings/:id/cancel',permit('bookings'),validateRecordIds,handle(async(req,res)=>res.json(cleanBooking(await cancelShipment(req.user,{_id:req.params.id})))));
router.post('/bookings/:id/operation',operationPermission,validateRecordIds,handle(async(req,res)=>res.json(cleanBooking(await ownOperation(req.user,req.params.id,req.body)))));
router.post('/bookings/:id/label',permit('bookings', 'loading'),validateRecordIds,handle(async(req,res)=>{
  const b=await Booking.findOne({_id:req.params.id,...shipmentScope(req.user)});
  if(!b?.provider?.shipmentId||b.confirmationStatus!=='confirmed'||b.bookingStatus===5)throw new ApiError(409,'Active confirmed courier reference required');
  const c=await courierConnection(req.user.companyId,b.provider.key);
  if(b.provider.key==='delhivery'){const slip=await delhiveryPackingSlip(c,b);return res.json({html:delhiveryLabel(b,c,slip)});}
  throw new ApiError(422,'Only Delhivery labels are supported');
}));
router.post('/bookings/:id/pickup',permit('bookings', 'loading'),validateRecordIds,handle(async(req,res)=>{
  const b=await Booking.findOne({_id:req.params.id,...shipmentScope(req.user)});
  if(!b||b.bookingStatus!==0||b.confirmationStatus!=='confirmed'||b.provider?.cancelPending||!b.provider?.awb)throw new ApiError(409,'Active confirmed AWB required');
  if(!isManager(req.user)&&b.pickUpBranch!==req.user.branchId)throw new ApiError(403,'Only the pickup branch may schedule collection');
  const c=await courierConnection(req.user.companyId,b.provider.key);
  if(b.provider.key!=='delhivery')throw new ApiError(422,'Only Delhivery pickups are supported');
  const lock=await Booking.updateOne({_id:b._id,companyId:req.user.companyId,bookingStatus:0,confirmationStatus:'confirmed','provider.pickedUp':{$ne:true},'provider.cancelPending':{$ne:true},'provider.pickupRequestedAt':null},{$set:{'provider.pickupRequestedAt':new Date()}});
  if(lock.matchedCount!==1)throw new ApiError(409,'Pickup is already requested or pending. Check Delhivery before scheduling again.');
  try{const result=await requestDelhiveryPickup(c,b,req.body);const pickupId=result.pickup_id;if(!pickupId)throw new ApiError(502,'Pickup response is pending; check Delhivery One before retrying');await Booking.updateOne({_id:b._id,companyId:req.user.companyId},{$set:{'provider.pickupRequestId':String(pickupId)}});res.json({pickupId});}
  catch(error){if(error.definitive||error.status===400||error.status===409)await Booking.updateOne({_id:b._id,companyId:req.user.companyId},{$unset:{'provider.pickupRequestedAt':1}});throw error;}
}));
router.get('/bookings/:id/documents/:documentId',shipmentRead,validateRecordIds,handle(async(req,res)=>{const b=await Booking.findOne({_id:req.params.id,...shipmentScope(req.user)}).select('+international.documents.data');const d=b?.international?.documents?.id(req.params.documentId);if(!d)throw new ApiError(404,'Document not found');res.set('Content-Disposition',`attachment; filename="${d.name.replace(/[^a-zA-Z0-9_.-]/g,'_')}"`);res.type(d.mime).send(Buffer.from(d.data,'base64'));}));
router.get('/quota-ledger',permit('reports', 'team'),handle(async(req,res)=>res.json(await QuotaEvent.find({companyId:req.user.companyId,...(!isManager(req.user)?{branchId:req.user.branchObjectId||null}:{})}).sort({createdAt:-1,_id:-1}).limit(200).lean())));
router.get('/payments',requireManager,handle(async(req,res)=>res.json(await Payment.find({companyId:req.user.companyId}).select('purpose bookings providerKey amount status orderId paidAt createdAt').sort({createdAt:-1}).limit(100).lean())));
export default router;
