import { saveBillableBooking, billingStatus } from '../services/billing.js';
import { cancelShipment, shipmentScope } from '../services/shipping.js';
import { canBookFromBranch } from '../services/booking-branch-access.js';
import { calculateBooking, bookingEdits } from '../services/booking-calculation.js';
import { reportDayStart, reportDayEnd } from '../utils/report-input.js';
import { legacyDataFilter } from '../services/legacy-data-scope.js';
import { sendReport, sendEmptyReport, queryReportPage, sendReportPage, getReportPagination, queryGroupedReportPage, paginationMetadata } from "../utils/report-pagination.js";
import { deliverBooking } from "../services/delivery-workflow.js";
import { sendError } from "../utils/api-error.js";
import { escapeRegex } from "../utils/api-error.js";
import { nextSequence } from "../services/sequence.js";
import { User, Booking, Delivery } from "../models/booking.model.js";
import CreditParty from "../models/credit-party.model.js";
import Company from "../models/company.model.js";
import ParcelLoading from "../models/parcel.loading.model.js";
import ParcelUnloading from "../models/parcel.unloading.model.js";
import { bookingBranchCondition } from "../services/booking-branch-access.js";
import { companyAdmin } from "../services/roles.js";
import Branch from "../models/branch.model.js";
import moment from "moment";
import mongoose from "mongoose";

const generateGrnNumber = async (companyId) => {
  const query = companyId ? { companyId } : {}; // Company-wise GRN
  const lastBooking = await Booking.findOne(query)
    .sort({ grnNo: -1 }) // Sort by grnNo for reliability
    .select("grnNo");

  const lastGrn = lastBooking?.grnNo;
  return nextSequence(`grn:${companyId}`, typeof lastGrn === "number" ? lastGrn : 999);
};

// Helper to extract 2-letter initialsss (smart fallback)
const extractInitials = (name) => {
  if (!name) return "XX";

  const trimmedName = name.trim();
  const words = trimmedName.split(/\s+/);

  if (words.length >= 2) {
    return (words[0][0] + words[1][0]).toUpperCase();
  }

  const capitalLetters = trimmedName.match(/[A-Z]/g);
  if (capitalLetters?.length >= 2) {
    return (capitalLetters[0] + capitalLetters[1]).toUpperCase();
  }

  return trimmedName.substring(0, 2).toUpperCase();
};

// Helper to get current financial year range (Apr 1 – Mar 31)
const getFinancialYearRange = () => {
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth(); // 0 = Jan, 3 = Apr

  const startYear = month >= 3 ? year : year - 1;
  const endYear = startYear + 1;

  return {
    start: new Date(`${startYear}-04-01T00:00:00.000Z`),
    end: new Date(`${endYear}-03-31T23:59:59.999Z`),
  };
};

// Main LR generator
const generateLrNumber = async (fromCity, location, companyId, companyName, grnNumber) => {
  try {
    if (!companyId || !companyName) {
      throw new Error("Missing companyId or companyName in generateLrNumber");
    }

    // Extract smart initials
    const cityCode = extractInitials(fromCity); // e.g., Hyderabad → HY
    const locationCode = extractInitials(location); // e.g., Ameerpet → AM
    const companyCode = extractInitials(companyName); // e.g., Sree Kaleswari → SK

    // console.log("Company Code:", companyCode);
    // console.log("City Code:", cityCode);
    // console.log("Location Code:", locationCode);

    const lrPrefix = `${companyCode}${cityCode}${locationCode}`;

    // Get current financial year range
    const { start, end } = getFinancialYearRange();

    // Find last LR in this pattern and FY
    const lastBooking = await Booking.findOne({
      companyId,
      lrNumber: { $regex: `^${lrPrefix}/\\d{4}/\\d{4}$` },
      createdAt: { $gte: start, $lte: end },
    }).sort({ createdAt: -1 });

    // Sequence logic
    let sequenceNumber = 1;
    if (lastBooking) {
      const lastSequence = parseInt(lastBooking.lrNumber.split("/")[1], 10);
      if (!isNaN(lastSequence)) {
        sequenceNumber = lastSequence + 1;
      }
    }

    sequenceNumber = await nextSequence(`lr:${companyId}:${lrPrefix}:${start.getUTCFullYear()}`, sequenceNumber - 1);
    const formattedSequence = String(sequenceNumber).padStart(4, "0");

    // GRN number fetch (you must already have this function defined)
    const formattedGrn = String(grnNumber).padStart(4, "0");

    // Final LR Number
    const lrNumber = `${lrPrefix}/${formattedSequence}/${formattedGrn}`;
    return lrNumber;
  } catch (error) {
    console.error("LR Generation Error:", error.message);
    throw new Error("Failed to generate LR number");
  }
};

const generateEWayBillNo = async () => {
  try {
    const today = moment().format("DDMMYYYY"); // Today's date in "06032025" format

    // Find the last booking for today
    const lastBooking = await Booking.findOne({
      eWayBillNo: new RegExp(`^EWB\\d{2}${today}$`), // Match today's eWayBillNo
    }).sort({ createdAt: -1 });

    let sequenceNumber = 1; // Start with 01 if no previous booking today

    if (lastBooking) {
      const lastEWayBillNo = lastBooking.eWayBillNo;
      const lastSequence = parseInt(lastEWayBillNo.substring(3, 5), 10); // Extract "01" from "EWB0106032025"
      sequenceNumber = lastSequence + 1;
    }

    // Format sequence (01, 02, 03...)
    const formattedSequence = String(await nextSequence(`eway:${today}`, sequenceNumber - 1)).padStart(2, "0");

    return `EWB${formattedSequence}${today}`;
  } catch (error) {
    throw new Error("Failed to generate eWayBillNo");
  }
};

const generateReceiptNumber = async () => {
  const lastBooking = await Booking.findOne().sort({ receiptNo: -1 }).lean();
  return nextSequence("receipt", lastBooking?.receiptNo || 0); // If no booking exists, start from 1
};

const sanitizeInput = (input) => {
  if (typeof input === "string") {
    return input.trim().replace(/[<>&'"]/g, "");
  }
  return input;
};

const createBooking = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized: User data missing",
      });
    }

    const access = await billingStatus(req.user.companyId);
    if (access.blocked) return res.status(403).json({ message: 'Company is blocked' });
    if (!access.canBook) return res.status(402).json({ code: 'SUBSCRIPTION_EXPIRED', message: 'Company subscription expired. Please contact your company admin to renew.' });

    const calculated = calculateBooking(req.body);
    // --- Input sanitization ---
    const {
      fromCity,
      toCity,
      pickUpBranch,
      dropBranch,
      totalPrice,
      dispatchType,
      bookingType,
      agent,
      packages,
      senderName,
      senderMobile,
      senderAddress,
      senderGst,
      actualWeight,
      receiverName,
      grandTotal,
      receiverMobile,
      receiverAddress,
      receiverGst,
      parcelGstAmount,
      vehicleNumber,
      serviceCharges,
      hamaliCharges,
      doorDeliveryCharges,
      doorPickupCharges,
      valueOfGoods,
      items,
    } = Object.fromEntries(
      Object.entries({ ...req.body, ...calculated }).map(([key, value]) => [
        key,
        sanitizeInput(value),
      ])
    );

    if (
      !fromCity ||
      !toCity ||
      !pickUpBranch ||
      !dropBranch ||
      !bookingType ||
      grandTotal === undefined ||
      grandTotal === null
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Missing required   fromCity  toCity  pickUpBranch   dropBranch,bookingType grandTotal fields",
      });
    }

    if (!senderName || !senderMobile || !receiverName || !receiverMobile) {
      return res.status(400).json({
        success: false,
        message: "Sender and receiver details are required",
      });
    }

    if (bookingType === "credit" && (!agent || agent.trim() === "")) {
      return res.status(400).json({
        success: false,
        message: "Agent is required when booking type is 'credit'",
      });
    }

    // const bookingStatus = 0; // move this up here

    let toPayDeliveredAmount = 0;
    if (bookingType === "paid") {
      toPayDeliveredAmount = grandTotal;
    }

    const [pickUpBranchdata, dropBranchdata] = await Promise.all([
      Branch.findOne({ branchUniqueId: pickUpBranch, companyId: req.user.companyId }).lean(),
      Branch.findOne({ branchUniqueId: dropBranch, companyId: req.user.companyId }).lean(),
    ]);

    if (!pickUpBranchdata || !dropBranchdata) {
      return res.status(404).json({ message: "Invalid branch provided" });
    }
    if(!canBookFromBranch(req.user, pickUpBranch)) return res.status(403).json({message:'Choose a pickup branch within your booking access'});
    if([pickUpBranchdata,dropBranchdata].some(branch=>branch.country&&branch.country.trim().toLowerCase()!=='india'))return res.status(422).json({message:'Use the international shipment form with destination and declaration details for this route'});
    if (String(pickUpBranchdata.city || fromCity).trim().toLowerCase() === String(dropBranchdata.city || toCity).trim().toLowerCase()) {
      return res.status(400).json({ message: 'From City and To City must be different.' });
    }

    const pickUpBranchname = pickUpBranchdata.name;
    const dropBranchname = dropBranchdata.name;
    const pickUpBranchId = pickUpBranchdata._id;

    const companyId = req.user.companyId;
    const companyName = req.user.companyName;
    const location = pickUpBranchdata.location || pickUpBranchdata.name;
    const bookedBy = req.user.id;
    const bookingStatus = 0;
    const adminUniqueId = req.user.subadminUniqueId || 0;

    const [grnNo, eWayBillNo, generatedReceiptNo] = await Promise.all([
      generateGrnNumber(companyId), generateEWayBillNo(), generateReceiptNumber(),
    ]);
    const lrNumber = await generateLrNumber(pickUpBranchdata.city||fromCity, location, companyId, companyName, grnNo);

    if (!Array.isArray(packages) || !packages.length || packages.length > 1000 || packages.some(pkg => !pkg || typeof pkg !== 'object' || !Number.isFinite(Number(pkg.quantity)) || Number(pkg.quantity) <= 0 || !Number.isFinite(Number(pkg.unitPrice)) || Number(pkg.unitPrice) < 0 || !Number.isFinite(Number(pkg.totalPrice)) || Number(pkg.totalPrice) < 0)) {
      return res.status(400).json({ message: 'Provide valid packages with positive quantities and non-negative prices' });
    }
    if (!Number.isFinite(Number(grandTotal)) || Number(grandTotal) < 0) return res.status(400).json({ message: 'grandTotal must be non-negative' });
    const totalQuantity = packages.reduce(
      (sum, pkg) => sum + Number(pkg.quantity || 0),
      0
    );

    const totalCharge = packages.reduce((sum, pkg) => {
      const price = Number(pkg.totalPrice) || 0;
      return sum + price;
    }, 0);

    const totalPackages = packages.length;

    const booking = new Booking({
      grnNo,
      lrNumber,
      companyId,
      totalCharge,
      location,
      adminUniqueId,
      bookingTime: Date.now(),
      fromCity:pickUpBranchdata.city||fromCity,
      toCity:dropBranchdata.city||toCity,
      agent:bookingType==='credit'?agent:'',
      pickUpBranch,
      dropBranch,
      dispatchType,
      bookingType,
      packages,
      totalQuantity,
      totalPackages,
      senderName,
      senderMobile,
      senderAddress,
      senderGst,
      receiverName,
      receiverMobile,
      receiverAddress,
      receiverGst,
      parcelGstAmount,
      receiptNo: generatedReceiptNo,
      totalPrice,
      grandTotal,
      serviceCharges,
      hamaliCharges,
      doorDeliveryCharges,
      doorPickupCharges,
      valueOfGoods,
      bookingStatus,
      bookedBy,
      bookedByCompany: req.user.accountType==='company' ? companyId : undefined,
      items,
      eWayBillNo,
      vehicalNumber: vehicleNumber,
      bookingDate: new Date(),
      bookbranchid: pickUpBranchId,
      pickUpBranchname,
      dropBranchname,
      toPayDeliveredAmount,
    });

    const savedBooking = await saveBillableBooking(booking,req.user);

    // Save users
    if (savedBooking) {
      try {
        // Save sender
        const senderExists = await User.findOne({
          phone: senderMobile,
          companyId,
        });

        if (!senderExists) {
          await User.create({
            name: senderName,
            phone: senderMobile,
            address: senderAddress,
            gst: senderGst,
            companyId,
          });
        }

        // Save receiver only if it's a different number
        if (receiverMobile !== senderMobile) {
          const receiverExists = await User.findOne({
            phone: receiverMobile,
            companyId,
          });

          if (!receiverExists) {
            await User.create({
              name: receiverName,
              phone: receiverMobile,
              address: receiverAddress,
              gst: receiverGst,
              companyId,
            });
          }
        }
      } catch (err) {
        console.error("User save error:", err.message);
      }
    }

    return res.status(201).json({
      success: true,
      message: "Booking created successfully",
      data: savedBooking,
    });
  } catch (error) {
    return sendError(res, error);
  }
};

const getAllBookings = async (req, res) => {
  try {
    const companyId = req.user.companyId;
    if (!companyId) {
      return res.status(401).json({ message: "Unauthorized company access" });
    }

    const bookings = await Booking.find(shipmentScope(req.user));

    if (!bookings.length) {
      return res.status(404).json({ message: "No bookings found" });
    }

    return res.status(200).json({ success: true, data: bookings });
  } catch (err) {
    console.error("Error fetching bookings:", err.message);
    return res
      .status(500)
      .json({ message: "Server Error", error: err.message });
  }
};
function todayBookingRange() {
  const date = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Kolkata' }).format(new Date());
  return { $gte: reportDayStart(date), $lte: reportDayEnd(date) };
}

const getAllBookingsPages = async (req, res) => {
  try {
    const user = req.user;

    if (!user) {
      return res
        .status(401)
        .json({ success: false, message: "Unauthorized: User data missing" });
    }

    const { companyId, role, branchId, branchCity } = user;

    if (!companyId) {
      return res
        .status(401)
        .json({ success: false, message: "Unauthorized: Company ID missing" });
    }

    // 🕒 Set time range for today
    const filter = {
      companyId,
      bookingDate: todayBookingRange(),
    };

    // 🔍 Dynamic filter based on role
    if (role === "staff") {
      if (!branchId) {
        return res
          .status(400)
          .json({ success: false, message: "Branch ID missing for employee" });
      }
      filter.pickUpBranch = branchId;
    } else if (role === "admin") {
      if (!branchCity) {
        return res.status(400).json({
          success: false,
          message: "Branch city missing for subadmin",
        });
      }
      filter.fromCity = branchCity;
    }

    const page = Math.max(1, parseInt(req.query.page, 10) || 1);
    const limit = Math.min(500, Math.max(1, parseInt(req.query.limit, 10) || 10));
    const skip = (page - 1) * limit;

    const totalBookings = await Booking.countDocuments(filter);
    const totalPages = Math.ceil(totalBookings / limit);

    const bookings = await Booking.find(filter)
      .populate("bookedBy", "name username role")
      .skip(skip)
      .limit(limit)
      .sort({ bookingDate: -1, _id: -1 });

    const nextPage = page < totalPages ? page + 1 : null;
    const prevPage = page > 1 ? page - 1 : null;

    res.status(200).json({
      success: true,
      page,
      limit,
      totalPages,
      totalBookings,
      nextPage,
      prevPage,
      bookings,
    });
  } catch (error) {
    console.error("Error in getAllBookingsPages:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// const getAllBookingsPages = async (req, res) => {
//   try {
//     const user = req.user;

//     if (!user) {
//       return res.status(401).json({ success: false, message: "Unauthorized: User data missing" });
//     }

//     const { companyId, role, branchId, branchCity } = user;

//     if (!companyId) {
//       return res.status(401).json({ success: false, message: "Unauthorized: Company ID missing" });
//     }

//     // 🔍 Dynamic filter based on role
//     let filter = { companyId };

//     if (role === "employee") {
//       if (!branchId) {
//         return res.status(400).json({ success: false, message: "Branch ID missing for employee" });
//       }
//       filter.pickUpBranch = branchId;
//     } else if (role === "subadmin") {
//       if (!branchCity) {
//         return res.status(400).json({ success: false, message: "Branch city missing for subadmin" });
//       }
//       filter.fromCity = branchCity;
//     }
//     // Admin sees all bookings — no extra filtering

//     // 🔢 Pagination logic
//     const page = parseInt(req.query.page) || 1;
//     const limit = parseInt(req.query.limit) || 10;
//     const skip = (page - 1) * limit;

//     // 📊 Count and query
//     const totalBookings = await Booking.countDocuments(filter);
//     const totalPages = Math.ceil(totalBookings / limit);

//     const bookings = await Booking.find(filter)
//       .populate("bookedBy")
//       .skip(skip)
//       .limit(limit)
//       .sort({ createdAt: -1 });

//     if (bookings.length === 0) {
//       return res.status(200).json({
//         success: true,
//         message: "No bookings found",
//         page,
//         limit,
//         totalPages,
//         totalBookings,
//         bookings: [],
//       });
//     }

//     // ⏭️ Pagination metadata
//     const nextPage = page < totalPages ? page + 1 : null;
//     const prevPage = page > 1 ? page - 1 : null;

//     res.status(200).json({
//       success: true,
//       page,
//       limit,
//       totalPages,
//       totalBookings,
//       nextPage,
//       prevPage,
//       bookings,
//     });
//   } catch (error) {
//     console.error("Error in getAllBookingsPages:", error);
//     res.status(500).json({ success: false, message: error.message });
//   }
// };

const getBookingByGrnNo = async (req, res) => {
  try {
    const companyId = req.user?.companyId;

    if (!companyId) {
      return res
        .status(401)
        .json({ success: false, message: "Unauthorized company access" });
    }

    let { grnNo } = req.params;

    if (!grnNo) {
      return res
        .status(400)
        .json({ success: false, message: "GRN number is required" });
    }

    // Ensure grnNo is a number if stored as a number in DB
    grnNo = isNaN(grnNo) ? grnNo : Number(grnNo);

    const booking = await Booking.findOne({ grnNo, ...shipmentScope(req.user) }).populate(
      "bookedBy",
      "name"
    );

    if (!booking) {
      return res
        .status(404)
        .json({ success: false, message: "Booking not found" });
    }

    res.status(200).json({ success: true, booking });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const getBookingadminUniqueId = async (req, res) => {
  try {
    const companyId = req.user?.companyId;
    if (!companyId) {
      return res
        .status(401)
        .json({ success: false, message: "Unauthorized: Company ID missing" });
    }
    const { adminUniqueId } = req.params;
    const booking = await Booking.find({ adminUniqueId, ...shipmentScope(req.user) }).populate(
      "bookedBy",
      "name email role  username phone branchName branchId "
    );
    if (!booking) {
      return res.status(404).json({ message: "No adminUniqueId bookings !" });
    }
    res.status(200).json(booking);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getBookinglrNumber = async (req, res) => {
  try {
    const companyId = req.user?.companyId;
    if (!companyId) {
      return res
        .status(401)
        .json({ success: false, message: "Unauthorized: Company ID missing" });
    }
    const { lrNumber } = req.body;

    const booking = await Booking.findOne({ lrNumber, ...shipmentScope(req.user) });

    if (!booking) {
      return res
        .status(404)
        .json({ message: "No bookings found for this lrNumber!" });
    }

    res.status(200).json(booking);
  } catch (error) {
    console.error("Error fetching booking:", error);
    res.status(500).json({ error: error.message });
  }
};

const deleteBookings = async (req,res) => res.status(409).json({message:'Cancel an eligible booking instead of deleting its quota/accounting history'});

const updateBookings = async (req, res) => {
  try {
    const companyId = req.user?.companyId;
    if (!companyId) {
      return res
        .status(401)
        .json({ success: false, message: "Unauthorized: Company ID missing" });
    }

    const { id } = req.params;
    const update = bookingEdits(req.body);

    // ❌ Prevent updates to immutable/sensitive fields
    delete update._id;
    delete update.grnNo;
    delete update.lrNumber;

    // 🔍 If pickUpBranch is updated, update pickUpBranchname too
    if (update.pickUpBranch) {
      const branch = await Branch.findOne({
        branchUniqueId: update.pickUpBranch, companyId,
      });
      if (!branch) {
        return res.status(404).json({ message: "Invalid pickUpBranch ID" });
      }
      update.pickUpBranchname = branch.name;
    }

    // 🔍 If dropBranch is updated, update dropBranchname too
    if (update.dropBranch) {
      const branch = await Branch.findOne({
        branchUniqueId: update.dropBranch, companyId,
      });
      if (!branch) {
        return res.status(404).json({ message: "Invalid dropBranch ID" });
      }
      update.dropBranchname = branch.name;
    }

    const booking = await Booking.findOneAndUpdate(
      { _id: id, companyId, ...(!['company_admin','superadmin','company'].includes(req.user.role) ? {pickUpBranch:req.user.branchId||'__unassigned__'} : {}), bookingStatus:0, loadingDate:null, fulfilment:{$ne:'external'}, confirmationStatus:'confirmed' },
      update,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!booking) {
      return res.status(404).json({ message: "Booking not found!" });
    }

    res.status(200).json({ message: "Successfully updated booking", booking });
  } catch (error) {
    console.error("Update Booking Error:", error.message);
    return sendError(res,error);
  }
};

const updateGRNBookings = async (req, res) => {
  try {
    const companyId = req.user?.companyId;
    if (!companyId) {
      return res
        .status(401)
        .json({ success: false, message: "Unauthorized: Company ID missing" });
    }
    const { grnNo } = req.params;
    const update = bookingEdits(req.body);

    const booking = await Booking.findOneAndUpdate(
      { grnNo, companyId, ...(!['company_admin','superadmin','company'].includes(req.user.role) ? {pickUpBranch:req.user.branchId||'__unassigned__'} : {}), bookingStatus:0, loadingDate:null, fulfilment:{$ne:'external'}, confirmationStatus:'confirmed' },
      update,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!booking) {
      return res.status(404).json({ message: "Booking not found!" });
    }

    res.status(200).json({ message: "Successfully updated booking", booking });
  } catch (error) {
    return sendError(res,error);
  }
};

const updateAllGrnNumbers = async (req, res) => {
  try {
    const companyId = req.user?.companyId;
    if (!companyId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized: Company ID missing",
      });
    }

    const { grnNumbers, updateFields } = req.body;

    if (!grnNumbers || !Array.isArray(grnNumbers) || grnNumbers.length === 0) {
      return res.status(400).json({
        message: "Invalid or missing grnNumbers array",
      });
    }

    if (
      !updateFields ||
      typeof updateFields !== "object" ||
      Object.keys(updateFields).length === 0
    ) {
      return res.status(400).json({
        message: "Invalid or missing updateFields object",
      });
    }

    // Append updated timestamp
    const safeUpdates = bookingEdits(updateFields);
    safeUpdates.updatedAt = new Date();

    // Query filter including company scope
    const query = {
      grnNo: { $in: grnNumbers },
      companyId,
      ...(!['company_admin','superadmin','company'].includes(req.user.role) ? {pickUpBranch:req.user.branchId||'__unassigned__'} : {}),
      bookingStatus:0, confirmationStatus:'confirmed',
    };

    const beforeUpdate = await Booking.find(query);

    const updateResult = await Booking.updateMany(query, {
      $set: safeUpdates,
    });

    const afterUpdate = await Booking.find(query);

    return res.status(200).json({
      success: true,
      message: `Successfully updated ${updateResult.modifiedCount} records`,
      beforeUpdate,
      afterUpdate,
    });
  } catch (error) {
    console.error("Error updating GRN numbers:", error);
    return sendError(res,error);
  }
};

const getBookingsfromCityTotoCity = async (req, res) => {
  try {
    const companyId = req.user?.companyId;
    if (!companyId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized: Company ID missing",
      });
    }

    const { fromCity, toCity } = req.params;

    if (!fromCity || !toCity) {
      return res.status(400).json({
        success: false,
        message: "Required fields 'fromCity' and 'toCity' are missing!",
      });
    }

    const bookings = await Booking.find({
      fromCity,
      toCity,
      companyId,
    }).sort({ createdAt: -1 });

    if (bookings.length === 0) {
      return res.status(404).json({
        success: false,
        message: "No bookings found for the given cities.",
      });
    }

    return res.status(200).json({ success: true, bookings });
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

const getBookingsByAnyField = async (req, res) => {
  try {
    const companyId = req.user?.companyId;
    if (!companyId) {
      return res
        .status(401)
        .json({ success: false, message: "Unauthorized: Company ID missing" });
    }
    const { mobile, searchCustomer, grnNo, lrNumber } = req.body;

    let orConditions = [];

    // Add mobile condition (number match on sender or receiver mobile)
    if (mobile) {
      const mobileNumber = Number(mobile);
      if (!isNaN(mobileNumber)) {
        orConditions.push(
          { senderMobile: mobileNumber },
          { receiverMobile: mobileNumber }
        );
      }
    }

    // Add customer name condition (regex match on sender or receiver name)
    if (searchCustomer) {
      const nameRegex = new RegExp(escapeRegex(searchCustomer), "i");
      orConditions.push({ senderName: nameRegex }, { receiverName: nameRegex });
    }

    // Add grnNo condition (exact match)
    if (grnNo && !isNaN(Number(grnNo))) {
      orConditions.push({ grnNo: Number(grnNo) });
    }

    // Add lrNumber condition (exact or regex match)
    if (lrNumber) {
      const lrRegex = new RegExp(escapeRegex(lrNumber), "i");
      orConditions.push({ lrNumber: lrRegex });
    }

    if (!orConditions.length) {
      return res.status(400).json({
        success: false,
        message: "At least one valid search field is required",
      });
    }

    const bookings = await Booking.find({ $and: [{ $or: orConditions }, shipmentScope(req.user)] });

    res.status(200).json(bookings);
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

//by sudheer

// const toDayBookings = async (req, res) => {
//   try {
//     const { companyId, branchId } = req.user || {};

//     if (!req.user) {
//       return res
//         .status(401)
//         .json({ success: false, message: "Unauthorized: User data missing" });
//     }

//     if (!companyId) {
//       return res
//         .status(401)
//         .json({ success: false, message: "Unauthorized: Company ID missing" });
//     }

//     if (!branchId) {
//       return res
//         .status(400)
//         .json({ success: false, message: "Branch ID is missing in the token" });
//     }

//     const startOfDay = new Date();
//     startOfDay.setUTCHours(0, 0, 0, 0);

//     const endOfDay = new Date();
//     endOfDay.setUTCHours(23, 59, 59, 999);

//     const bookings = await Booking.find({
//       companyId,
//       pickUpBranch: branchId,
//       bookingDate: { $gte: startOfDay, $lte: endOfDay }, // fixed
//     });

//     if (bookings.length === 0) {
//       return res
//         .status(404)
//         .json({ success: false, message: "No bookings found for today" });
//     }

//     return res.status(200).json({ success: true, bookings });
//   } catch (error) {
//     console.error("Error in getBookingBydate:", error);
//     return res.status(500).json({ success: false, message: error.message });
//   }
// };

const toDayBookings = async (req, res) => {
  try {
    const { companyId, branchId, role, branchCity } = req.user || {};

    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized: User data missing",
      });
    }

    if (!companyId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized: Company ID missing",
      });
    }

    const filter = {
      companyId,
      bookingDate: todayBookingRange(),
    };

    // 👷 Employee: filter by branch
    if (role === "staff") {
      if (!branchId) {
        return res.status(400).json({
          success: false,
          message: "Branch ID missing for employee",
        });
      }
      filter.pickUpBranch = branchId;
    }

    // 👨‍💼 Subadmin: filter by city (fromCity === branchCity)
    else if (role === "admin") {
      if (!branchCity) {
        return res.status(400).json({
          success: false,
          message: "Branch city is missing for subadmin",
        });
      }
      filter.fromCity = branchCity;
    }

    // 👑 Admin: sees all bookings (no extra filter)

    const bookings = await Booking.find(filter);

    if (bookings.length === 0) {
      return res.status(404).json({
        success: false,
        message: "No bookings found for today",
      });
    }

    return res.status(200).json({ success: true, bookings });
  } catch (error) {
    console.error("Error in toDayBookings:", error);
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getUsersBySearch = async (req, res) => {
  try {
    const companyId = req.user?.companyId;
    if (!companyId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized: Company ID missing",
      });
    }

    const query = req.query?.query?.trim();
    if (!query) {
      return res.status(400).json({
        success: false,
        message: "Search query is required!",
      });
    }

    const searchRegex = new RegExp(escapeRegex(query), "i");

    // Step 1: Search Users belonging to the same company
    const users = await User.find({
      companyId, // Ensure company restriction
      $or: [
        { name: searchRegex },
        { phone: searchRegex },
        { address: searchRegex },
        { gst: searchRegex },
      ],
    }).limit(20); // Optional limit

    if (users.length > 0) {
      const responseData = users.map((user) => ({
        type: "user",
        name: user.name,
        phone: user.phone,
        address: user.address,
        gst: user.gst,
      }));

      return res.status(200).json({
        success: true,
        source: "User",
        count: responseData.length,
        results: responseData,
      });
    }

    // Step 2: If no users found, search in CFMaster (also filter by companyId if applicable)
    const companies = await CreditParty.find({
      companyId, // Remove this line if CFMaster is global and not company-specific
      $or: [
        { name: searchRegex },
        { phone: searchRegex },
        { address: searchRegex },
        { gst: searchRegex },
      ],
    }).limit(20);

    if (companies.length > 0) {
      const responseData = companies.map((company) => ({
        type: "company",
        name: company.name,
        phone: company.phone,
        address: company.address,
        gst: company.gst,
      }));

      return res.status(200).json({
        success: true,
        source: "CFMaster",
        count: responseData.length,
        results: responseData,
      });
    }

    return res.status(404).json({
      success: false,
      message: "No matching users or companies found!",
    });
  } catch (error) {
    console.error("Search error:", error);
    return res.status(500).json({
      success: false,
      message: "Something went wrong: " + error.message,
    });
  }
};

const getAllUsers = async (req, res) => {
  try {
    const companyId = req.user?.companyId;
    if (!companyId) {
      return res
        .status(401)
        .json({ success: false, message: "Unauthorized: Company ID missing" });
    }
    const users = await User.find({ companyId });
    if (users.length === 0) {
      return res
        .status(404)
        .json({ success: false, message: "No Users found" });
    }
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const deleteUserByPhone = async (req, res) => {
  try {
    const { phone } = req.params;

    if (!phone) {
      return res.status(400).json({
        success: false,
        message: "Phone number is required",
      });
    }

    const deletedUser = await User.findOneAndDelete({ phone });

    if (!deletedUser) {
      return res.status(404).json({
        success: false,
        message: "User not found with this phone number",
      });
    }

    return res.status(200).json({
      success: true,
      message: "User deleted successfully",
      data: deletedUser,
    });
  } catch (error) {
    console.error("Error deleting user:", error.message);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

const getUserByMobile = async (req, res) => {
  try {
    const companyId = req.user?.companyId;
    if (!companyId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized: Company ID missing",
      });
    }

    const { senderMobile } = req.params;

    if (!senderMobile) {
      return res.status(400).json({
        success: false,
        message: "Sender mobile number is required",
      });
    }

    const users = await Booking.find({ senderMobile, companyId });

    if (!users || users.length === 0) {
      return res.status(404).json({
        success: false,
        message: "No bookings found for this mobile number",
      });
    }

    res.status(200).json({
      success: true,
      count: users.length,
      bookings: users,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getCreditBookings = async (req, res) => {
  try {
    const companyId = req.user?.companyId;
    if (!companyId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized: Company ID missing",
      });
    }

    const creditBookings = await Booking.find({
      bookingType: "credit",
      companyId,
    })
      .select("senderName senderMobile senderGst grandTotal bookingDate")
      .sort({ bookingDate: -1 }); // newest first

    if (!creditBookings.length) {
      return res.status(404).json({
        success: false,
        message: "No credit bookings found for this company",
      });
    }

    res.status(200).json({
      success: true,
      count: creditBookings.length,
      data: creditBookings,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

const deliveryBooking = async (req, res) => {
  try {
    const booking = await deliverBooking(req.body, req.user);
    return res.status(200).json({ success: true, message: 'Booking received successfully', booking });
  } catch (error) { return sendError(res, error); }
};
const getAllDeliveries = async (req, res) => {
  try {
    const companyId = req.user?.companyId;
    if (!companyId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized: Company ID missing",
      });
    }

    const deliveries = await Delivery.find({ companyId });
    return res.status(200).json({
      success: true,
      count: deliveries.length,
      data: deliveries,
    });
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
};

const updateDelivery = async (req, res) => {
  try {
    const { id } = req.params; // from route like /delivery/:deliveryId
    const safeUpdates = bookingEdits(req.body);

    if (!id) {
      return res.status(400).json({ message: "Delivery ID is required" });
    }

    const updatedDelivery = await Delivery.findOneAndUpdate(
      { _id: id, companyId: req.user.companyId },
      { $set: safeUpdates },
      { new: true } // return updated document
    );

    if (!updatedDelivery) {
      return res.status(404).json({ message: "Delivery not found" });
    }

    return res.status(200).json({
      success: true,
      message: "Delivery updated successfully",
      data: updatedDelivery,
    });
  } catch (error) {
    console.error("Error updating delivery:", error);
    return sendError(res,error);
  }
};

const cancelBooking = async (req,res) => {
  try {
    const booking=await cancelShipment(req.user,{grnNo:Number(req.params.grnNo)});
    return res.status(200).json({success:true,message:booking.provider?.cancelPending?'Waiting for provider cancellation confirmation':'Booking cancelled',booking});
  } catch(error) { return sendError(res,error); }
};

const parcelBookingReports = async (req, res) => {
  let databasePagination;
  const report = payload => sendReportPage(res, payload, databasePagination);
  try {
    const companyId = req.user?.companyId;
    if (!companyId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized: Company ID missing",
      });
    }

    let { fromDate, toDate, fromCity, toCity, bookingStatus, bookingType } =
      req.body;

    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized: User data missing",
      });
    }

    if (!fromDate || !toDate) {
      return res.status(400).json({
        success: false,
        message: "Both fromDate and toDate are required.",
      });
    }

    const userRole = req.user.role;
    const userBranchId = req.user.branchId;

    const fromDateTime = reportDayStart(fromDate);
    const toDateTime = reportDayEnd(toDate);

    let query = {
      bookingDate: { $gte: fromDateTime, $lte: toDateTime },
      companyId,
    };

    const { branch, dropBranch } = req.body;
    if ((branch != null && typeof branch !== 'string') || (dropBranch != null && typeof dropBranch !== 'string')) {
      return res.status(400).json({ success: false, message: 'Select valid report branches' });
    }
    if (userRole === "staff") {
      query.pickUpBranch = userBranchId;
    } else if (branch) {
      if (!canBookFromBranch(req.user, branch)) {
        return res.status(403).json({ success: false, message: 'Pickup branch is outside your report access' });
      }
      query.pickUpBranch = branch;
    }
    if (dropBranch) query.dropBranch = dropBranch;

    if (fromCity) query.fromCity = fromCity;
    if (toCity) query.toCity = toCity;

    if (
      bookingStatus !== undefined &&
      bookingStatus !== null &&
      bookingStatus !== ""
    ) {
      query.bookingStatus = Number(bookingStatus);
    }

    const bookingTypes = bookingType
      ? Array.isArray(bookingType)
        ? bookingType
        : [bookingType]
      : ["paid", "credit", "toPay", "FOC", "CLR"];

    const page = await queryGroupedReportPage(Booking, query, bookingTypes, req, {
      select: 'grnNo bookingType bookingStatus bookedBy bookingDate pickUpBranchname dropBranchname senderName receiverName packages totalPackages totalQuantity grandTotal hamaliCharges valueOfGoods eWayBillNo',
      direction: -1,
      populate: { path: 'bookedBy', select: 'name' },
    });
    databasePagination = page.pagination;
    const result = page.data;
    const finalGrandTotal = Object.values(result).reduce((sum, row) => sum + row.allGrandTotal, 0);
    const finalTotalPackages = Object.values(result).reduce((sum, row) => sum + row.allTotalPackages, 0);
    const finalTotalQuantity = Object.values(result).reduce((sum, row) => sum + row.allTotalQuantity, 0);
    return report({
      success: true,
      data: result,
    });
  } catch (error) {
    console.error("Error in parcelBookingReports:", error);
    return res.status(500).json({
      success: false,
      message: "Error fetching bookings",
      error: error.message,
    });
  }
};

// const parcelBookingReports = async (req, res) => {
//   try {
//     const companyId = req.user?.companyId;
//     if (!companyId) {
//       return res.status(401).json({ success: false, message: "Unauthorized: Company ID missing" });
//     }

//     let { fromDate, toDate, fromCity, toCity, bookingStatus, bookingType } = req.body;

//     if (!fromDate || !toDate) {
//       return res.status(400).json({
//         success: false,
//         message: "Both fromDate and toDate are required.",
//       });
//     }

//     const userRole = req.user.role;
//     const userBranchId = req.user.branchId;
//     const fromDateTime = new Date(`${fromDate}T00:00:00.000Z`);
//     const toDateTime = new Date(`${toDate}T23:59:59.999Z`);

//     const bookingTypes = bookingType
//       ? Array.isArray(bookingType) ? bookingType : [bookingType]
//       : ["paid", "credit", "toPay", "FOC", "CLR"];

//     let result = {};
//     const commonFilter = { companyId };

//     if (userRole === "employee") {
//       commonFilter.pickUpBranch = userBranchId;
//     } else if (req.body.branch) {
//       commonFilter.pickUpBranch = req.body.branch;
//     }

//     if (fromCity) commonFilter.fromCity = fromCity;
//     if (toCity) commonFilter.toCity = toCity;

//     const handleBookingQuery = async (extraFilter = {}, dateField = "bookingDate") => {
//       return await Booking.find({
//         ...commonFilter,
//         [dateField]: { $gte: fromDateTime, $lte: toDateTime },
//         ...extraFilter,
//         bookingType: { $in: bookingTypes },
//       })
//         .sort({ [dateField]: -1 , _id: 1 })
//         .select(
//           "grnNo bookingStatus bookedBy bookingDate pickUpBranchname dropBranchname senderName receiverName packages.weight packages.actulWeight totalQuantity grandTotal hamaliCharge valueOfGoods eWayBillNo bookingType"
//         )
//         .populate({
//           path: "bookedBy",
//           select: "name",
//         });
//     };

//     const getBookingFromModel = async (Model, dateField) => {
//       const modelDocs = await Model.find({
//         ...commonFilter,
//         [dateField]: { $gte: fromDateTime, $lte: toDateTime },
//       }).lean();

//       // Ensure grnNos are cast to Number
//       const grnNos = modelDocs
//         .map(doc => Number(doc.grnNo))
//         .filter(n => !isNaN(n));

//       if (!grnNos.length) return [];
//       return await handleBookingQuery({ grnNo: { $in: grnNos } });
//     };

//     let bookings = [];

//     switch (Number(bookingStatus)) {
//       case 0: // Booked
//         bookings = await handleBookingQuery({ bookingStatus: 0 });
//         break;

//       case 1: // Loading
//         bookings = await getBookingFromModel(ParcelLoading, "loadingDate");
//         break;

//       case 2: // Unloading
//         bookings = await getBookingFromModel(ParcelUnloading, "unloadingDate");
//         break;

//       case 3: // Missing
//         bookings = await handleBookingQuery({ missingDate: { $ne: null } });
//         break;

//       case 4: { // Delivered
//         const deliveries = await Delivery.find({
//           companyId,
//           deliveryDate: { $gte: fromDateTime, $lte: toDateTime },
//         }).lean();

//         const grnNos = deliveries
//           .map(d => Number(d.grnNo))
//           .filter(n => !isNaN(n));

//         bookings = grnNos.length
//           ? await handleBookingQuery({ grnNo: { $in: grnNos } })
//           : [];
//         break;
//       }

//       case 5: // Cancelled
//         bookings = await handleBookingQuery({ cancelDate: { $ne: null } }, "cancelDate");
//         break;

//       default:
//         return res.status(400).json({
//           success: false,
//           message: "Invalid bookingStatus provided",
//         });
//     }

//     if (!bookings || bookings.length === 0) {
//       return sendEmptyReport(req, res, {
//         success: false,
//         message: "No bookings found for the given criteria.",
//       });
//     }

//     // Group by bookingType
//     const grouped = {};
//     bookingTypes.forEach((type) => {
//       grouped[type] = {
//         bookings: [],
//         allGrandTotal: 0,
//         allTotalQuantity: 0,
//       };
//     });

//     bookings.forEach((b) => {
//       const type = b.bookingType;
//       if (!grouped[type]) return;
//       grouped[type].bookings.push(b);
//       grouped[type].allGrandTotal += b.grandTotal || 0;
//       grouped[type].allTotalQuantity += b.totalQuantity || 0;
//     });

//     result = grouped;

//     return report({
//       success: true,
//       data: result,
//     });

//   } catch (error) {
//     console.error("Error in parcelBookingReports:", error);
//     return res.status(500).json({
//       success: false,
//       message: "Error fetching bookings",
//       error: error.message,
//     });
//   }
// };

const allParcelBookingReport = async (req, res) => {
  const report = payload => sendReport(req, res, payload, 'allParcelBookingReport');
  try {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized: User data missing.",
      });
    }

    const companyId = req.user?.companyId;

    if (!companyId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized: Company ID missing.",
      });
    }

    const {
      startDate,
      endDate,
      fromCity,
      toCity,
      pickUpBranch,
      dropBranch,
      bookingStatus,
      vehicalNumber, // keep spelling consistent with your DB
    } = req.body;

    if (!startDate || !endDate) {
      return res.status(400).json({
        success: false,
        message: "Both startDate and endDate are required.",
      });
    }

    if (reportDayStart(startDate) > reportDayEnd(endDate)) {
      return res.status(400).json({
        success: false,
        message: "startDate should be before or equal to endDate.",
      });
    }

    const query = {
      companyId,
      bookingDate: {
        $gte: reportDayStart(startDate),
        $lte: reportDayEnd(endDate),
      },
    };

    // Optional filters
    if (fromCity) query.fromCity = { $regex: new RegExp(escapeRegex(fromCity), "i") };
    if (toCity) query.toCity = { $regex: new RegExp(escapeRegex(toCity), "i") };
    if (pickUpBranch)
      query.pickUpBranch = { $regex: new RegExp(escapeRegex(pickUpBranch), "i") };
    if (dropBranch) query.dropBranch = { $regex: new RegExp(escapeRegex(dropBranch), "i") };
    if (vehicalNumber)
      query.vehicalNumber = { $regex: new RegExp(escapeRegex(vehicalNumber), "i") };

    if (
      bookingStatus !== undefined &&
      bookingStatus !== null &&
      bookingStatus !== ""
    ) {
      query.bookingStatus = Number(bookingStatus);
    }

    const bookings = await Booking.find(query).sort({ _id: 1 }).select(
      "grnNo bookingDate bookingStatus fromCity toCity bookingType pickUpBranchname dropBranchname senderName receiverName totalQuantity grandTotal hamaliCharges vehicalNumber"
    );

    if (bookings.length === 0) {
      return sendEmptyReport(req, res, {
        success: false,
        message: "No bookings found matching the criteria.",
      });
    }

    // Grouping bookings by vehicle number
    const vehicleGrouped = {};

    bookings.forEach((booking) => {
      const vNo = booking.vehicalNumber || "Unknown";

      if (!vehicleGrouped[vNo]) {
        vehicleGrouped[vNo] = {
          vehicalNumber: vNo,
          bookings: [],
          totalQuantity: 0,
          totalGrandTotal: 0,
          totalHamaliCharge: 0,
        };
      }

      vehicleGrouped[vNo].bookings.push(booking);
      vehicleGrouped[vNo].totalQuantity += Number(booking.totalQuantity || 0);
      vehicleGrouped[vNo].totalGrandTotal += Number(booking.grandTotal || 0);
      vehicleGrouped[vNo].totalHamaliCharge += Number(
        booking.hamaliCharges || 0
      );
    });

    const groupedResult = Object.values(vehicleGrouped).sort((a, b) => a.vehicalNumber.localeCompare(b.vehicalNumber));

    report({
      success: true,
      message: "Bookings grouped by vehicle number.",
      data: groupedResult,
    });
  } catch (error) {
    console.error("Error fetching bookings:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error.",
      error: error.message,
    });
  }
};

const parcelReportSerialNo = async (req, res) => {
  let databasePagination;
  const report = payload => sendReportPage(res, payload, databasePagination);
  try {
    const companyId = req.user?.companyId;
    if (!companyId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized: Company ID missing",
      });
    }

    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized: User data missing",
      });
    }

    const { fromDate, toDate, fromCity, toCity } = req.body;

    let query = { companyId };

    if (req.user.role === "staff") {
      query.pickUpBranch = req.user.branchId;
    }

    if (fromDate && toDate) {
      query.bookingDate = {
        $gte: reportDayStart(fromDate),
        $lte: reportDayEnd(toDate),
      };
    }

    if (fromCity) query.fromCity = { $regex: new RegExp(escapeRegex(fromCity), "i") };
    if (toCity) query.toCity = { $regex: new RegExp(escapeRegex(toCity), "i") };

    const bookingTypes = ["paid", "credit", "toPay", "FOC", "CLR"];

    const page = await queryGroupedReportPage(Booking, query, bookingTypes, req, {
      select: 'grnNo bookingType bookingStatus bookedBy bookingDate pickUpBranchname dropBranchname senderName receiverName packages totalPackages totalQuantity grandTotal hamaliCharges valueOfGoods eWayBillNo',
      direction: 1,
      
    });
    databasePagination = page.pagination;
    const result = page.data;
    const finalGrandTotal = Object.values(result).reduce((sum, row) => sum + row.allGrandTotal, 0);
    const finalTotalPackages = Object.values(result).reduce((sum, row) => sum + row.allTotalPackages, 0);
    const finalTotalQuantity = Object.values(result).reduce((sum, row) => sum + row.allTotalQuantity, 0);
    return report({
      success: true,
      data: result,
      finalSummary: {
        finalGrandTotal,
        finalTotalPackages,
        finalTotalQuantity,
      },
    });
  } catch (error) {
    console.error("Error fetching bookings:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error.",
      error: error.message,
    });
  }
};

const parcelCancelReport = async (req, res) => {
  let databasePagination;
  const report = payload => sendReportPage(res, payload, databasePagination);
  try {
    const companyId = req.user?.companyId;
    if (!companyId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized: Company ID missing",
      });
    }

    const { fromDate, toDate, fromCity, toCity, bookingType } = req.body;

    // Build base query
    const query = {
      companyId,
      bookingStatus: 5, // Cancelled
    };

    // Apply cancelDate filter
    let start, end;
    if (fromDate && toDate) {
      start = reportDayStart(fromDate);
      end = reportDayEnd(toDate);
    } else {
      // Default: last 30 days
      end = new Date();
      start = new Date();
      start.setDate(end.getDate() - 30);
    }

    if (isNaN(start.getTime()) || isNaN(end.getTime())) {
      return res.status(400).json({
        success: false,
        message: "Invalid date format.",
      });
    }

    start.setHours(0, 0, 0, 0);
    end.setHours(23, 59, 59, 999);
    query.cancelDate = { $gte: start, $lte: end };

    // Optional filters
    if (fromCity) {
      query.fromCity = { $regex: new RegExp(escapeRegex(fromCity), "i") };
    }
    if (toCity) {
      query.toCity = { $regex: new RegExp(escapeRegex(toCity), "i") };
    }
    if (bookingType) {
      query.bookingType = { $regex: new RegExp(escapeRegex(bookingType), "i") };
    }

    // Debug query

    // Fetch bookings
    const page = await queryReportPage(Booking.find(query)
      .select(
        "bookingDate cancelDate fromCity toCity grnNo senderName receiverName totalQuantity grandTotal refundCharge refundAmount cancelByUser"
      )
      .sort({ bookingDate: 1 , _id: 1 })
      .lean(), req, {"allGrandTotal":"$grandTotal","allTotalQuantity":"$totalQuantity"});
    const bookings = page.rows;
    databasePagination = page.pagination;

    if (!page.totals.totalRecords) {
      return report({
        success: true,
        message: "No cancelled bookings found for the given criteria.",
        data: [],
        count: 0,
        allTotalQuantity: 0,
        allGrandTotal: 0,
      });
    }

    // Aggregate totals
    const allTotalQuantity = page.totals.allTotalQuantity;
    const allGrandTotal = page.totals.allGrandTotal;

    const formattedData = bookings.map((b) => {
      return {
        bookingDate: b.bookingDate,
        cancelDate: b.cancelDate,
        fromCity: b.fromCity,
        toCity: b.toCity,
        grnNo: b.grnNo,
        senderName: b.senderName,
        receiverName: b.receiverName,
        totalQuantity: b.totalQuantity || 0,
        grandTotal: b.grandTotal || 0,
        cancelCharge: b.refundCharge || 0,
        refundAmount: b.refundAmount || 0,
        cancelBy: b.cancelByUser || "",
      };
    });

    return report({
      success: true,
      message: "Cancelled bookings fetched successfully.",
      data: formattedData,
      count: page.totals.totalRecords,
      allTotalQuantity,
      allGrandTotal,
    });
  } catch (error) {
    console.error("Error in parcelCancelReport:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error while fetching cancelled bookings.",
      error: error.message,
    });
  }
};

const parcelBookingSummaryReport = async (req, res) => {
  let databasePagination;
  const report = payload => sendReportPage(res, payload, databasePagination);
  try {
    const companyId = req.user?.companyId;
    if (!companyId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized: Company ID missing",
      });
    }

    const { fromDate, toDate, fromCity, toCity, pickUpBranch, dropBranch } =
      req.body;

    let query = { companyId };

    // Date range filter
    if (fromDate && toDate) {
      query.bookingDate = {
        $gte: reportDayStart(fromDate),
        $lte: reportDayEnd(toDate),
      };
    }

    // City filters
    if (fromCity) query.fromCity = { $regex: new RegExp(`^${escapeRegex(fromCity)}$`, "i") };
    if (toCity) query.toCity = { $regex: new RegExp(`^${escapeRegex(toCity)}$`, "i") };

    // Optional branch filters
    if (pickUpBranch)
      query.pickUpBranch = { $regex: new RegExp(`^${escapeRegex(pickUpBranch)}$`, "i") };

    if (dropBranch)
      query.dropBranch = { $regex: new RegExp(`^${escapeRegex(dropBranch)}$`, "i") };

    const page = await queryReportPage(Booking.find(query).sort({ _id: 1 }).select(
      "bookingDate grnNo fromCity toCity hamaliCharges totalBookings pickUpBranch pickUpBranchname dropBranch totalPackages totalQuantity grandTotal"
    ), req, {"totalPackages":"$totalPackages","totalQuantity":"$totalQuantity","totalAmount":"$grandTotal","totalHamaliCharges":"$hamaliCharges"});
    const bookings = page.rows;
    databasePagination = page.pagination;

    if (page.totals.totalRecords === 0) {
      return report({
        success: true,
        message: "No customer bookings found.",
        data: [],
      });
    }

    // Summarize
    const totalBookings = page.totals.totalRecords;
    const { totalPackages, totalQuantity, totalAmount, totalHamaliCharges } = page.totals;

    report({
      success: true,
      message: "Parcel booking summary report generated.",
      summary: {
        totalBookings,
        totalPackages,
        totalQuantity,
        totalAmount,
        totalHamaliCharges,
      },
      data: bookings,
    });
  } catch (error) {
    console.error("Error fetching parcel booking summary report:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

// const parcelBookingSummaryReport = async (req, res) => {
//   try {
//     const companyId = req.user?.companyId;
//     if (!companyId) {
//       return res.status(401).json({
//         success: false,
//         message: "Unauthorized: Company ID missing",
//       });
//     }

//     const {
//       fromDate,
//       toDate,
//       fromCity,
//       toCity,
//       pickUpBranch,
//       dropBranch,
//     } = req.body;

//     const userRole = req.user?.role;
//     const userBranchId = req.user?.branchId;

//     let query = { companyId }; // Include company filter

//     // Date range
//     if (fromDate && toDate) {
//       query.bookingDate = {
//         $gte: new Date(fromDate + "T00:00:00.000Z"),
//         $lte: new Date(toDate + "T23:59:59.999Z"),
//       };
//     }

//     // City filters (exact match, case-insensitive)
//     if (fromCity) query.fromCity = { $regex: new RegExp(`^${escapeRegex(fromCity)}$`, "i") };
//     if (toCity) query.toCity = { $regex: new RegExp(`^${escapeRegex(toCity)}$`, "i") };

//     // Branch filters
//     // if (userRole === "employee") {
//     //   query.pickUpBranch = userBranchId;
//     // } else {
//     //   if (pickUpBranch)
//     //     query.pickUpBranch = { $regex: new RegExp(`^${escapeRegex(pickUpBranch)}$`, "i") };
//     // }

//     if (dropBranch)
//       query.dropBranch = { $regex: new RegExp(`^${escapeRegex(dropBranch)}$`, "i") };

//     const bookings = await Booking.find(query).select(
//       "bookingDate grnNo fromCity toCity hamaliCharges totalBookings pickUpBranch pickUpBranchname dropBranch totalPackages totalQuantity grandTotal"
//     );

//     if (page.totals.totalRecords === 0) {
//       return report({
//         success: true,
//         message: "No customer bookings found.",
//         data: [],
//       });
//     }

//     // Summarize
//     let totalBookings = bookings.length;
//     let totalPackages = 0;
//     let totalQuantity = 0;
//     let totalAmount = 0;

//     bookings.forEach((b) => {
//       totalPackages += b.totalPackages || 0;
//       totalQuantity += b.totalQuantity || 0;
//       totalAmount += b.grandTotal || 0;
//     });

//     report({
//       success: true,
//       message: "Parcel booking summary report generated.",
//       summary: {
//         totalBookings,
//         totalPackages,
//         totalQuantity,
//         totalAmount,
//       },
//       data: bookings,
//     });
//   } catch (error) {
//     console.error("Error fetching parcel booking summary report:", error);
//     res.status(500).json({
//       success: false,
//       message: "Internal server error",
//       error: error.message,
//     });
//   }
// };

// const parcelBookingMobileNumber = async (req, res) => {
//   try {
//     const companyId = req.user?.companyId;
//     if (!companyId) {
//       return res
//         .status(401)
//         .json({ success: false, message: "Unauthorized: Company ID missing" });
//     }

//     const {
//       fromDate,
//       toDate,
//       mobile,
//       bookingType,
//       bookingStatus,
//       reportType,
//     } = req.body;

//     if (!req.user) {
//       return res.status(401).json({
//         success: false,
//         message: "Unauthorized: User data missing",
//       });
//     }

//     const query = [{ companyId }];

//     // Restrict employee to their branch
//     if (req.user.role === "employee") {
//       query.push({ pickUpBranch: req.user.branchId });
//     }

//     // Date range
//     if (fromDate && toDate) {
//       query.push({
//         bookingDate: {
//           $gte: new Date(`${fromDate}T00:00:00.000Z`),
//           $lte: new Date(`${toDate}T23:59:59.999Z`),
//         },
//       });
//     }

//     // Normalize and filter by mobile based on reportType
//     const normalizedType = reportType?.trim().toLowerCase();
//     if (mobile && normalizedType) {
//       if (normalizedType === "sender") {
//         query.push({ senderMobile: mobile });
//       } else if (normalizedType === "receiver") {
//         query.push({ receiverMobile: mobile });
//       } else if (normalizedType === "all") {
//         query.push({
//           $or: [{ senderMobile: mobile }, { receiverMobile: mobile }],
//         });
//       }
//     }

//     // Optional filters
//     if (bookingType) query.push({ bookingType });
//     if (bookingStatus !== undefined) query.push({ bookingStatus });

//     const finalQuery = query.length ? { $and: query } : {};

//     const bookings = await Booking.find(finalQuery)
//       .sort({ bookingDate: 1 , _id: 1 })
//       .select(
//         "grnNo lrNumber bookingDate pickUpBranchname fromCity toCity senderName senderMobile receiverName receiverMobile deliveryDate bookingType totalQuantity grandTotal"
//       );

//     if (!page.totals.totalRecords) {
//       return report({
//         success: true,
//         message: "No customer bookings found.",
//         data: [],
//         count: 0,
//         allGrandTotal: 0,
//         allTotalQuantity: 0,
//       });
//     }

//     const allGrandTotal = bookings.reduce(
//       (sum, b) => sum + (b.grandTotal || 0),
//       0
//     );
//     const allTotalQuantity = bookings.reduce(
//       (sum, b) => sum + (b.totalQuantity || 0),
//       0
//     );

//     report({
//       success: true,
//       message: "Bookings filtered by mobile fetched successfully.",
//       data: bookings,
//       count: page.totals.totalRecords,
//       allGrandTotal,
//       allTotalQuantity,
//     });
//   } catch (error) {
//     console.error("Error fetching parcel booking by mobile:", error);
//     res.status(500).json({
//       success: false,
//       message: "Internal server error",
//       error: error.message,
//     });
//   }
// };

const parcelBookingMobileNumber = async (req, res) => {
  let databasePagination;
  const report = payload => sendReportPage(res, payload, databasePagination);
  try {
    const companyId = req.user?.companyId;
    if (!companyId) {
      return res
        .status(401)
        .json({ success: false, message: "Unauthorized: Company ID missing" });
    }

    const {
      fromDate,
      toDate,
      mobile,
      bookingType,
      bookingStatus,
      reportType,
      fromCity,
      pickUpBranch,
    } = req.body;

    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized: User data missing",
      });
    }

    const query = [{ companyId }];

    // Date range
    if (fromDate && toDate) {
      query.push({
        bookingDate: {
          $gte: reportDayStart(fromDate),
          $lte: reportDayEnd(toDate),
        },
      });
    }

    // Optional filters
    if (fromCity) {
      query.push({ fromCity: { $regex: new RegExp(escapeRegex(fromCity), "i") } });
    }

    if (pickUpBranch) {
      query.push({ pickUpBranch: { $regex: new RegExp(escapeRegex(pickUpBranch), "i") } });
    }

    if (bookingType) {
      query.push({ bookingType });
    }

    if (
      bookingStatus !== undefined &&
      bookingStatus !== null &&
      bookingStatus !== ""
    ) {
      query.push({ bookingStatus: Number(bookingStatus) });
    }

    // Mobile filtering based on reportType
    const normalizedType = reportType?.trim().toLowerCase();
    if (mobile && normalizedType) {
      if (normalizedType === "sender") {
        query.push({ senderMobile: mobile });
      } else if (normalizedType === "receiver") {
        query.push({ receiverMobile: mobile });
      } else if (normalizedType === "all") {
        query.push({
          $or: [{ senderMobile: mobile }, { receiverMobile: mobile }],
        });
      }
    }

    const finalQuery = query.length ? { $and: query } : {};

    const page = await queryReportPage(Booking.find(finalQuery)
      .sort({ bookingDate: 1 , _id: 1 })
      .select(
        "grnNo lrNumber bookingDate pickUpBranchname fromCity toCity senderName senderMobile receiverName receiverMobile deliveryDate bookingType totalQuantity grandTotal"
      ), req, {"allGrandTotal":"$grandTotal","allTotalQuantity":"$totalQuantity"});
    const bookings = page.rows;
    databasePagination = page.pagination;

    if (!page.totals.totalRecords) {
      return report({
        success: true,
        message: "No customer bookings found.",
        data: [],
        count: 0,
        allGrandTotal: 0,
        allTotalQuantity: 0,
      });
    }

    const allGrandTotal = page.totals.allGrandTotal;
    const allTotalQuantity = page.totals.allTotalQuantity;

    report({
      success: true,
      message: "Bookings filtered by mobile fetched successfully.",
      data: bookings,
      count: page.totals.totalRecords,
      allGrandTotal,
      allTotalQuantity,
    });
  } catch (error) {
    console.error("Error fetching parcel booking by mobile:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

const regularCustomerBooking = async (req, res) => {
  let databasePagination;
  const report = payload => sendReportPage(res, payload, databasePagination);
  try {
    const companyId = req.user?.companyId;
    if (!companyId) {
      return res
        .status(401)
        .json({ success: false, message: "Unauthorized: Company ID missing" });
    }

    const {
      fromDate,
      toDate,
      fromCity,
      toCity,
      pickUpBranch,
      dropBranch,
      name,
    } = req.body;

    const query = {
      companyId, // Ensure data isolation
    };

    // Date filter
    if (fromDate && toDate) {
      query.bookingDate = {
        $gte: reportDayStart(fromDate),
        $lte: reportDayEnd(toDate),
      };
    }

    // City and branch filters
    if (fromCity) query.fromCity = fromCity;
    if (toCity) query.toCity = toCity;
    if (pickUpBranch) query.pickUpBranch = pickUpBranch;
    if (dropBranch) query.dropBranch = dropBranch;

    // Name filter
    if (name) {
      query.$or = [
        { senderName: { $regex: new RegExp(escapeRegex(name), "i") } },
        { receiverName: { $regex: new RegExp(escapeRegex(name), "i") } },
      ];
    }

    const page = await queryReportPage(Booking.find(query)
      .sort({ bookingDate: 1 , _id: 1 })
      .select(
        "fromCity pickUpBranchname toCity dropBranchname bookingDate senderName receiverName senderMobile grandTotal totalQuantity"
      ), req, {"allGrandTotal":"$grandTotal","allTotalQuantity":"$totalQuantity"});
    const bookings = page.rows;
    databasePagination = page.pagination;

    if (!page.totals.totalRecords) {
      return report({
        success: true,
        message: "No customer bookings found.",
        data: [],
        count: 0,
        allGrandTotal: 0,
        allTotalQuantity: 0,
      });
    }

    const allGrandTotal = page.totals.allGrandTotal;
    const allTotalQuantity = page.totals.allTotalQuantity;

    report({
      success: true,
      message: "Regular customer bookings fetched successfully.",
      data: bookings,
      count: page.totals.totalRecords,
      allGrandTotal,
      allTotalQuantity,
    });
  } catch (error) {
    console.error("Error in regularCustomerBooking:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

const branchWiseCollectionReport = async (req, res) => {
  const report = payload => sendReport(req, res, payload, 'branchWiseCollectionReport');
  try {
    const companyId = req.user?.companyId;
    if (!companyId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized: Company ID missing",
      });
    }

    const { fromDate, toDate, fromCity, pickUpBranch, bookedBy } = req.body;

    if (!fromDate || !toDate) {
      return res
        .status(400)
        .json({ error: "fromDate and toDate are required" });
    }

    const start = reportDayStart(fromDate);
    const end = reportDayEnd(toDate);
    if (isNaN(start) || isNaN(end)) {
      return res.status(400).json({ error: "Invalid date format" });
    }

    const filter = {
      bookingDate: { $gte: start, $lte: end },
      companyId: new mongoose.Types.ObjectId(companyId),
    };
    if (fromCity) filter.fromCity = fromCity;
    if (req.user.role === "staff") filter.pickUpBranch = bookingBranchCondition(req.user);
    else if (pickUpBranch) filter.pickUpBranch = pickUpBranch;
    if (bookedBy) filter.bookedBy = new mongoose.Types.ObjectId(bookedBy);

    const reportData = await Booking.aggregate([
      { $match: filter },
      {
        $addFields: {
          isCancelled: { $eq: ["$bookingStatus", 5] },
          normalGrand: {
            $cond: [{ $eq: ["$bookingStatus", 5] }, 0, "$grandTotal"],
          },
          cancelGrand: {
            $cond: [{ $eq: ["$bookingStatus", 5] }, "$grandTotal", 0],
          },
        },
      },
      {
        $group: {
          _id: {
            branchName: "$pickUpBranchname",
            bookingType: "$bookingType",
          },
          bookingCount: { $sum: 1 },
          normalGrand: { $sum: "$normalGrand" },
          cancelGrand: { $sum: "$cancelGrand" },
          totalQty: { $sum: "$totalQuantity" },
        },
      },
      {
        $group: {
          _id: "$_id.branchName",
          byType: {
            $push: {
              bookingType: "$_id.bookingType",
              bookingCount: "$bookingCount",
              grandTotal: "$normalGrand",
              cancelAmount: "$cancelGrand",
              totalQuantity: "$totalQty",
            },
          },
          branchGrandTotal: { $sum: "$normalGrand" },
          branchCancelAmount: { $sum: "$cancelGrand" },
          branchTotalQty: { $sum: "$totalQty" },
        },
      },
      {
        $project: {
          _id: 0,
          branchName: "$_id",
          bookingTypes: "$byType",
          branchGrandTotal: 1,
          branchCancelAmount: 1,
          branchTotalQty: 1,
        },
      },
      { $sort: { branchName: 1 } },
    ]);

    if (!reportData.length) {
      return sendEmptyReport(req, res, { message: "No bookings found." });
    }

    const totals = reportData.reduce(
      (acc, b) => {
        acc.finalGrandTotal += b.branchGrandTotal;
        acc.finalCancelAmount += b.branchCancelAmount;
        acc.finalTotalQty += b.branchTotalQty;
        return acc;
      },
      { finalGrandTotal: 0, finalCancelAmount: 0, finalTotalQty: 0 }
    );

    report({
      branches: reportData,
      totals,
    });
  } catch (err) {
    console.error("Error generating report:", err);
    res.status(500).json({ error: err.message });
  }
};

//.....................................................................................

//for summary for details report working

const collectionforSummaryReport = async (req, res) => {
  const report = payload => sendReport(req, res, payload, 'collectionforSummaryReport');
  try {
    const companyId = req.user?.companyId;
    if (!companyId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized: Company ID missing",
      });
    }

    const { fromDate, toDate, fromCity, pickUpBranch, bookedBy } = req.body;

    if (!fromDate || !toDate) {
      return res
        .status(400)
        .json({ error: "fromDate and toDate are required" });
    }

    const start = reportDayStart(fromDate);
    const end = reportDayEnd(toDate);

    if (isNaN(start) || isNaN(end)) {
      return res.status(400).json({ error: "Invalid date format" });
    }

    const filter = {
      bookingDate: { $gte: start, $lte: end },
      companyId: new mongoose.Types.ObjectId(companyId),
    };
    if (fromCity) filter.fromCity = fromCity;
    if (pickUpBranch) filter.pickUpBranch = pickUpBranch;
    if (bookedBy) filter.bookedBy = new mongoose.Types.ObjectId(bookedBy);

    const reportData = await Booking.aggregate([
      { $match: filter },
      {
        $group: {
          _id: "$pickUpBranchname",
          totalAmount: {
            $sum: {
              $add: [
                { $cond: [{ $ne: ["$bookingStatus", 5] }, "$grandTotal", 0] },
                { $cond: [{ $eq: ["$bookingStatus", 5] }, "$grandTotal", 0] },
              ],
            },
          },
          cancelAmount: {
            $sum: { $cond: [{ $eq: ["$bookingStatus", 5] }, "$grandTotal", 0] },
          },
          totalQuantity: {
            $sum: {
              $add: [
                {
                  $cond: [{ $ne: ["$bookingStatus", 5] }, "$totalQuantity", 0],
                },
                {
                  $cond: [{ $eq: ["$bookingStatus", 5] }, "$totalQuantity", 0],
                },
              ],
            },
          },
          cancelQuantity: {
            $sum: {
              $cond: [{ $eq: ["$bookingStatus", 5] }, "$totalQuantity", 0],
            },
          },
          netAmount: {
            $sum: { $cond: [{ $ne: ["$bookingStatus", 5] }, "$grandTotal", 0] },
          },
          netQuantity: {
            $sum: {
              $cond: [{ $ne: ["$bookingStatus", 5] }, "$totalQuantity", 0],
            },
          },
        },
      },
      {
        $project: {
          _id: 0,
          branchName: "$_id",
          totalAmount: 1,
          totalQuantity: 1,
          cancelAmount: 1,
          cancelQuantity: 1,
          netAmount: 1,
          netQuantity: 1,
          netTotal: "$netAmount",
        },
      },
      { $sort: { branchName: 1 } },
    ]);

    if (!reportData.length) {
      return sendEmptyReport(req, res, { message: "No bookings found." });
    }

    // Calculate final summary
    const summary = reportData.reduce(
      (acc, curr) => {
        acc.finalTotalAmount += curr.totalAmount;
        acc.finalTotalQuantity += curr.totalQuantity;
        acc.finalCancelAmount += curr.cancelAmount;
        acc.finalCancelQuantity += curr.cancelQuantity;
        acc.finalNetTotal += curr.netTotal;
        return acc;
      },
      {
        finalTotalAmount: 0,
        finalTotalQuantity: 0,
        finalCancelAmount: 0,
        finalCancelQuantity: 0,
        finalNetTotal: 0,
      }
    );

    // Final Response
    report({
      branches: reportData,
      ...summary,
    });
  } catch (err) {
    console.error("Error generating report:", err);
    res.status(500).json({ error: err.message });
  }
};

const collectionReportToPay = async (req, res) => {
  const report = payload => sendReport(req, res, payload, 'collectionReportToPay');
  try {
    const companyId = req.user?.companyId;
    if (!companyId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized: Company ID missing",
      });
    }

    const { fromDate, toDate, fromCity, pickUpBranch, bookedBy } = req.body;

    if (!fromDate || !toDate) {
      return res
        .status(400)
        .json({ error: "fromDate and toDate are required" });
    }

    const start = reportDayStart(fromDate);
    const end = reportDayEnd(toDate);

    if (isNaN(start) || isNaN(end)) {
      return res.status(400).json({ error: "Invalid date format" });
    }

    // Build base filter
    const filter = {
      bookingDate: { $gte: start, $lte: end },
      bookingType: "toPay", // Only include toPay type bookings
      companyId: new mongoose.Types.ObjectId(companyId),
    };
    if (fromCity) filter.fromCity = fromCity;
    if (pickUpBranch) filter.pickUpBranch = pickUpBranch;
    if (bookedBy) filter.bookedBy = new mongoose.Types.ObjectId(bookedBy);

    const reportData = await Booking.aggregate([
      { $match: filter },
      {
        $group: {
          _id: "$pickUpBranchname",
          totalAmount: {
            $sum: {
              $add: [
                { $cond: [{ $ne: ["$bookingStatus", 5] }, "$grandTotal", 0] },
                { $cond: [{ $eq: ["$bookingStatus", 5] }, "$grandTotal", 0] },
              ],
            },
          },
          cancelAmount: {
            $sum: {
              $cond: [{ $eq: ["$bookingStatus", 5] }, "$grandTotal", 0],
            },
          },
          totalQuantity: {
            $sum: {
              $add: [
                {
                  $cond: [{ $ne: ["$bookingStatus", 5] }, "$totalQuantity", 0],
                },
                {
                  $cond: [{ $eq: ["$bookingStatus", 5] }, "$totalQuantity", 0],
                },
              ],
            },
          },
          cancelQuantity: {
            $sum: {
              $cond: [{ $eq: ["$bookingStatus", 5] }, "$totalQuantity", 0],
            },
          },
          netAmount: {
            $sum: {
              $cond: [{ $ne: ["$bookingStatus", 5] }, "$grandTotal", 0],
            },
          },
          netQuantity: {
            $sum: {
              $cond: [{ $ne: ["$bookingStatus", 5] }, "$totalQuantity", 0],
            },
          },
        },
      },
      {
        $project: {
          _id: 0,
          branchName: "$_id",
          totalAmount: 1,
          totalQuantity: 1,
          cancelAmount: 1,
          cancelQuantity: 1,
          netAmount: 1,
          netQuantity: 1,
          netTotal: "$netAmount",
        },
      },
      { $sort: { branchName: 1 } },
    ]);

    if (!reportData.length) {
      return sendEmptyReport(req, res, { message: "No bookings found." });
    }

    // Final Summary Calculation
    const summary = reportData.reduce(
      (acc, curr) => {
        acc.finalTotalAmount += curr.totalAmount;
        acc.finalTotalQuantity += curr.totalQuantity;
        acc.finalCancelAmount += curr.cancelAmount;
        acc.finalCancelQuantity += curr.cancelQuantity;
        acc.finalNetTotal += curr.netTotal;
        return acc;
      },
      {
        finalTotalAmount: 0,
        finalTotalQuantity: 0,
        finalCancelAmount: 0,
        finalCancelQuantity: 0,
        finalNetTotal: 0,
      }
    );

    report({
      branches: reportData,
      ...summary,
    });
  } catch (err) {
    console.error("Error generating report:", err);
    res.status(500).json({ error: err.message });
  }
};

// const allCollectionReport = async (req, res) => {
//   try {
//     const companyId = req.user?.companyId;
//     if (!companyId) {
//       return res.status(401).json({ success: false, message: "Unauthorized: Company ID missing" });
//     }

//     const { fromDate, toDate, fromCity, pickUpBranch, bookedBy } = req.body;

//     if (!fromDate || !toDate) {
//       return res.status(400).json({ error: "fromDate and toDate are required" });
//     }

//     const start = new Date(fromDate);
//     const end = new Date(toDate);
//     end.setHours(23, 59, 59, 999);

//     if (isNaN(start) || isNaN(end)) {
//       return res.status(400).json({ error: "Invalid date format" });
//     }

//     const filter = {
//       bookingDate: { $gte: start, $lte: end },
//       companyId: new mongoose.Types.ObjectId(companyId),
//     };
//     if (fromCity) filter.fromCity = fromCity;
//     if (pickUpBranch) filter.pickUpBranch = pickUpBranch;
//     if (bookedBy) filter.bookedBy = new mongoose.Types.ObjectId(bookedBy);

//     // Step 1: Aggregate Booking Data
//     const bookingData = await Booking.aggregate([
//       { $match: filter },
//       {
//         $group: {
//           _id: "$pickUpBranchname",
//           paidAmount: {
//             $sum: {
//               $cond: [
//                 { $and: [{ $eq: ["$bookingType", "paid"] }, { $ne: ["$bookingStatus", 5] }] },
//                 "$grandTotal",
//                 0,
//               ],
//             },
//           },
//           toPayAmount: {
//             $sum: {
//               $cond: [
//                 { $and: [{ $eq: ["$bookingType", "toPay"] }, { $ne: ["$bookingStatus", 5] }] },
//                 "$grandTotal",
//                 0,
//               ],
//             },
//           },
//           creditAmount: {
//             $sum: {
//               $cond: [
//                 { $and: [{ $eq: ["$bookingType", "credit"] }, { $ne: ["$bookingStatus", 5] }] },
//                 "$grandTotal",
//                 0,
//               ],
//             },
//           },
//           cancelAmount: {
//             $sum: {
//               $cond: [
//                 { $eq: ["$bookingStatus", 5] },
//                 "$grandTotal",
//                 0,
//               ],
//             },
//           },
//         },
//       },
//     ]);

//     // Step 2: Get delivery amounts by branch
//     const deliveryData = await Delivery.aggregate([
//       {
//         $match: {
//           companyId: new mongoose.Types.ObjectId(companyId),
//           deliveryDate: { $gte: start, $lte: end },
//         },
//       },
//       {
//         $group: {
//           _id: "$deliveryBranchName",
//           deliveryAmount: {
//             $sum: {
//               $toDouble: "$deliveryAmount", // In case stored as string
//             },
//           },
//         },
//       },
//     ]);

//     const deliveryMap = {};
//     for (const d of deliveryData) {
//       deliveryMap[d._id] = d.deliveryAmount;
//     }

//     // Step 3: Merge Booking + Delivery
//     const reportData = bookingData.map((b) => {
//       const toPayDeliveredAmount = deliveryMap[b._id] || 0;
//       return {
//         branchName: b._id,
//         paidAmount: b.paidAmount,
//         toPayAmount: b.toPayAmount,
//         creditAmount: b.creditAmount,
//         cancelAmount: b.cancelAmount,
//         toPayDeliveredAmount,
//         netAmount: b.paidAmount + toPayDeliveredAmount,
//       };
//     });

//     if (!reportData.length) {
//       return sendEmptyReport(req, res, { message: "No bookings found." });
//     }

//     // Step 4: Summary
//     const summary = reportData.reduce((acc, curr) => {
//       acc.finalPaidAmount += curr.paidAmount;
//       acc.finalToPayAmount += curr.toPayAmount;
//       acc.finalCreditAmount += curr.creditAmount;
//       acc.finalToPayDeliveredAmount += curr.toPayDeliveredAmount;
//       acc.finalCancelAmount += curr.cancelAmount;
//       acc.finalNetAmount += curr.netAmount;
//       return acc;
//     }, {
//       finalPaidAmount: 0,
//       finalToPayAmount: 0,
//       finalCreditAmount: 0,
//       finalToPayDeliveredAmount: 0,
//       finalCancelAmount: 0,
//       finalNetAmount: 0,
//     });

//     report({
//       branches: reportData,
//       ...summary,
//     });

//   } catch (err) {
//     console.error("Error generating report:", err);
//     res.status(500).json({ error: err.message });
//   }
// };

const allCollectionReport = async (req, res) => {
  const report = payload => sendReport(req, res, payload, 'allCollectionReport');
  try {
    const companyId = req.user?.companyId;

    if (!companyId) {
      return res
        .status(401)
        .json({ success: false, message: "Unauthorized: Company ID missing" });
    }

    const { fromDate, toDate, fromCity, pickUpBranch, bookedBy } = req.body;

    if (!fromDate || !toDate) {
      return res
        .status(400)
        .json({ error: "fromDate and toDate are required" });
    }

    if (req.user?.role === "admin" && !fromCity) {
      return res
        .status(400)
        .json({ message: "your Subadmin fromCity required" });
    }

    if (req.user?.role === "staff" && !pickUpBranch) {
      return res.status(400).json({ message: "pickUpBranch required" });
    }

    const start = reportDayStart(fromDate);
    const end = reportDayEnd(toDate);

    if (isNaN(start) || isNaN(end)) {
      return res.status(400).json({ error: "Invalid date format" });
    }

    const filter = {
      bookingDate: { $gte: start, $lte: end },
      companyId: new mongoose.Types.ObjectId(companyId),
    };
    if (fromCity) filter.fromCity = fromCity;
    if (pickUpBranch) filter.pickUpBranch = pickUpBranch;
    if (bookedBy) filter.bookedBy = new mongoose.Types.ObjectId(bookedBy);

    // === Step 1: Booking Aggregation ===
    const bookingData = await Booking.aggregate([
      { $match: filter },
      {
        $group: {
          _id: "$pickUpBranchname",
          paidAmount: {
            $sum: {
              $cond: [
                {
                  $and: [
                    { $eq: ["$bookingType", "paid"] },
                    { $ne: ["$bookingStatus", 5] },
                  ],
                },
                "$grandTotal",
                0,
              ],
            },
          },
          toPayAmount: {
            $sum: {
              $cond: [
                {
                  $and: [
                    { $eq: ["$bookingType", "toPay"] },
                    { $ne: ["$bookingStatus", 5] },
                  ],
                },
                "$grandTotal",
                0,
              ],
            },
          },
          creditAmount: {
            $sum: {
              $cond: [
                {
                  $and: [
                    { $eq: ["$bookingType", "credit"] },
                    { $ne: ["$bookingStatus", 5] },
                  ],
                },
                "$grandTotal",
                0,
              ],
            },
          },
          cancelAmount: {
            $sum: {
              $cond: [{ $eq: ["$bookingStatus", 5] }, "$grandTotal", 0],
            },
          },
        },
      },
    ]);

    // === Step 2: toPayDeliveredAmount from Delivery model ===
    const deliveryFilter = {
      companyId: new mongoose.Types.ObjectId(companyId),
      deliveryDate: { $gte: start, $lte: end },
      bookingType: "toPay",
      toPayDeliveredAmount: { $gt: 0 },
    };

    if (fromCity) deliveryFilter.deliveryCity = fromCity;
    if (pickUpBranch) deliveryFilter.deliveryBranch = pickUpBranch;

    const deliveryData = await Delivery.aggregate([
      { $match: deliveryFilter },
      {
        $group: {
          _id: "$deliveryBranchName",
          toPayDeliveredAmount: {
            $sum: {
              $cond: [
                { $gt: ["$toPayDeliveredAmount", 0] },
                "$toPayDeliveredAmount",
                0,
              ],
            },
          },
        },
      },
    ]);

    const deliveryMap = Object.create(null);
    for (const d of deliveryData) {
      deliveryMap[d._id] = d.toPayDeliveredAmount;
    }

    // === Step 3: Merge both sources ===
    const reportData = bookingData.map((b) => {
      const toPayDeliveredAmount = deliveryMap[b._id] || 0;
      return {
        branchName: b._id,
        paidAmount: b.paidAmount,
        toPayAmount: b.toPayAmount,
        creditAmount: b.creditAmount,
        cancelAmount: b.cancelAmount,
        toPayDeliveredAmount,
        netAmount: b.paidAmount + toPayDeliveredAmount,
      };
    });

    // Add missing delivery branches not in booking
    for (const branchName in deliveryMap) {
      const alreadyInReport = reportData.find(
        (item) => item.branchName === branchName
      );
      if (!alreadyInReport) {
        reportData.push({
          branchName,
          paidAmount: 0,
          toPayAmount: 0,
          creditAmount: 0,
          cancelAmount: 0,
          toPayDeliveredAmount: deliveryMap[branchName],
          netAmount: deliveryMap[branchName],
        });
      }
    }

    // === Step 4: Summary ===
    const summary = reportData.reduce(
      (acc, curr) => {
        acc.finalPaidAmount += curr.paidAmount;
        acc.finalToPayAmount += curr.toPayAmount;
        acc.finalCreditAmount += curr.creditAmount;
        acc.finalToPayDeliveredAmount += curr.toPayDeliveredAmount;
        acc.finalCancelAmount += curr.cancelAmount;
        acc.finalNetAmount += curr.netAmount;
        return acc;
      },
      {
        finalPaidAmount: 0,
        finalToPayAmount: 0,
        finalCreditAmount: 0,
        finalToPayDeliveredAmount: 0,
        finalCancelAmount: 0,
        finalNetAmount: 0,
      }
    );

    report({
      branches: reportData,
      ...summary,
    });
  } catch (err) {
    console.error("Error generating allCollectionReport:", err);
    res.status(500).json({ error: err.message });
  }
};

const bookingTypeWiseCollection = async (req, res) => {
  const report = payload => sendReport(req, res, payload, 'bookingTypeWiseCollection');
  try {
    const companyId = req.user?.companyId;
    if (!companyId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized: Company ID missing",
      });
    }

    const { fromDate, toDate, fromCity, pickUpBranch, bookedBy } = req.body;

    if (!fromDate || !toDate) {
      return res
        .status(400)
        .json({ error: "fromDate and toDate are required" });
    }

    const start = reportDayStart(fromDate);
    const end = reportDayEnd(toDate);

    const filter = {
      bookingDate: { $gte: start, $lte: end },
      bookingStatus: { $ne: 5 }, // exclude cancelled
      companyId: new mongoose.Types.ObjectId(companyId),
    };
    if (fromCity) filter.fromCity = fromCity;
    if (pickUpBranch) filter.pickUpBranch = pickUpBranch;
    if (bookedBy) filter.bookedBy = new mongoose.Types.ObjectId(bookedBy);

    const reportData = await Booking.aggregate([
      { $match: filter },
      {
        $group: {
          _id: {
            date: {
              $dateToString: { format: "%d-%m-%Y", date: "$bookingDate" },
            },
            branch: "$pickUpBranchname",
          },
          paidAmount: {
            $sum: {
              $cond: [{ $eq: ["$bookingType", "paid"] }, "$grandTotal", 0],
            },
          },
          toPayAmount: {
            $sum: {
              $cond: [{ $eq: ["$bookingType", "toPay"] }, "$grandTotal", 0],
            },
          },
        },
      },
      {
        $project: {
          _id: 0,
          bookingDate: "$_id.date",
          branchName: "$_id.branch",
          paidAmount: 1,
          toPayAmount: 1,
          total: { $add: ["$paidAmount", "$toPayAmount"] },
        },
      },
      { $sort: { bookingDate: 1, branchName: 1 } },
    ]);

    if (!reportData.length) {
      return sendEmptyReport(req, res, { message: "No bookings found." });
    }

    const summary = reportData.reduce(
      (acc, curr) => {
        acc.finalPaidAmount += curr.paidAmount;
        acc.finalToPayAmount += curr.toPayAmount;
        acc.finalTotalAmount += curr.total;
        return acc;
      },
      {
        finalPaidAmount: 0,
        finalToPayAmount: 0,
        finalTotalAmount: 0,
      }
    );

    report({
      data: reportData,
      ...summary,
    });
  } catch (err) {
    console.error("Error generating report:", err);
    res.status(500).json({ error: err.message });
  }
};

//.......................................................................................

const parcelBranchConsolidatedReport = async (req, res) => {
  const report = payload => sendReport(req, res, payload, 'parcelBranchConsolidatedReport');
  try {
    const { fromDate, toDate, fromCity } = req.body;
    const pickUpBranch = req.user?.role === "staff"
      ? bookingBranchCondition(req.user)
      : req.body.pickUpBranch;
    const companyId = req.user?.companyId;

    if (!companyId) {
      return res
        .status(401)
        .json({ message: "Unauthorized: companyId missing" });
    }

    if (req.user?.role === "admin" && !fromCity) {
      return res
        .status(400)
        .json({ message: "your Subadmin fromCity required" });
    }

    const from = reportDayStart(fromDate);
    const to = reportDayEnd(toDate);

    // === Booking Match ===
    const matchStage = {
      bookingDate: { $gte: from, $lte: to },
      companyId: new mongoose.Types.ObjectId(companyId),
    };

    if (pickUpBranch) matchStage.pickUpBranch = pickUpBranch;
    if (fromCity) matchStage.fromCity = new RegExp(`^${escapeRegex(fromCity)}$`, "i");

    const bookingData = await Booking.aggregate([
      { $match: matchStage },
      {
        $group: {
          _id: {
            branchCode: "$pickUpBranch",
            branchName: "$pickUpBranchname",
            bookingStatus: "$bookingStatus",
            bookingType: "$bookingType",
          },
          grandTotal: { $sum: "$grandTotal" },
        },
      },
    ]);

    // === Branch-level grouping ===
    const branchMap = Object.create(null);
    const totals = {
      finalPaidAmount: 0,
      finalToPayAmount: 0,
      finalCreditAmount: 0,
      finalCancelAmount: 0,
      finalBookingTotal: 0,
      finalToPayDeliveredAmount: 0,
      finalTotal: 0,
    };

    for (const record of bookingData) {
      const { branchCode, branchName, bookingStatus, bookingType } = record._id;

      if (!branchMap[branchCode]) {
        branchMap[branchCode] = {
          branchCode,
          branchName,
          paidAmount: 0,
          toPayAmount: 0,
          creditAmount: 0,
          cancelAmount: 0,
          toPayDeliveredAmount: 0,
          bookingTotal: 0,
          total: 0,
        };
      }

      const entry = branchMap[branchCode];

      if (bookingType === "paid" && bookingStatus !== 5) {
        entry.paidAmount += record.grandTotal;
        totals.finalPaidAmount += record.grandTotal;
      }
      if (bookingType === "credit" && bookingStatus !== 5) {
        entry.creditAmount += record.grandTotal;
        totals.finalCreditAmount += record.grandTotal;
      }
      if (bookingStatus === 5) {
        entry.cancelAmount += record.grandTotal;
        totals.finalCancelAmount += record.grandTotal;
      }
      if (bookingType === "toPay" && bookingStatus !== 5) {
        entry.toPayAmount += record.grandTotal;
        totals.finalToPayAmount += record.grandTotal;
      }
    }

    // === Delivery Match ===
    const deliveryMatch = {
      deliveryDate: { $gte: from, $lte: to },
      companyId: new mongoose.Types.ObjectId(companyId),
      toPayDeliveredAmount: { $gt: 0 },
      bookingType: "toPay",
    };

    if (pickUpBranch) deliveryMatch.deliveryBranch = pickUpBranch;
    if (fromCity) deliveryMatch.deliveryCity = new RegExp(`^${escapeRegex(fromCity)}$`, "i");

    const deliveryData = await Delivery.find(deliveryMatch).sort({ _id: 1 });

    for (const delivery of deliveryData) {
      const branchCode = delivery.deliveryBranch;
      const branchName = delivery.deliveryBranchName || "Unknown";
      const amt = delivery.toPayDeliveredAmount || 0;

      if (!branchMap[branchCode]) {
        branchMap[branchCode] = {
          branchCode,
          branchName,
          paidAmount: 0,
          toPayAmount: 0,
          creditAmount: 0,
          cancelAmount: 0,
          toPayDeliveredAmount: 0,
          bookingTotal: 0,
          total: 0,
        };
      }

      branchMap[branchCode].toPayDeliveredAmount += amt;
      totals.finalToPayDeliveredAmount += amt;
    }

    // === Final Calculation ===
    for (const entry of Object.values(branchMap)) {
      entry.bookingTotal =
        entry.paidAmount + entry.toPayAmount + entry.creditAmount;
      entry.total = entry.paidAmount + entry.toPayDeliveredAmount;
      totals.finalBookingTotal += entry.bookingTotal;
      totals.finalTotal += entry.total;
    }

    return report({
      data: Object.values(branchMap),
      ...totals,
    });
  } catch (err) {
    console.error("Error in parcelBranchConsolidatedReport:", err);
    return res
      .status(500)
      .json({ message: "Server Error", error: err.message });
  }
};


const deliveryReport = async (req, res) => {
  const report = payload => sendReport(req, res, payload, 'deliveryReport');
  try {
    const { fromDate, toDate, fromCity, deliveryBranch } = req.body;
    const companyId = req.user?.companyId;

    if (!companyId) {
      return res
        .status(401)
        .json({ message: "Unauthorized: companyId missing" });
    }

    if (!fromDate || !toDate) {
      return res
        .status(400)
        .json({ message: "fromDate and toDate are required" });
    }

    const from = reportDayStart(fromDate);
    const to = reportDayEnd(toDate);

    // Build match filter
    const match = {
      companyId: new mongoose.Types.ObjectId(companyId),
      deliveryDate: { $gte: from, $lte: to },
      toPayDeliveredAmount: { $gt: 0 },
    };

    if (fromCity) match.deliveryCity = new RegExp(`^${escapeRegex(fromCity)}$`, "i");
    if (deliveryBranch) match.deliveryBranch = deliveryBranch;

    // Aggregate by branch
    const result = await Delivery.aggregate([
      { $match: match },
      {
        $group: {
          _id: {
            branchCode: "$deliveryBranch",
            branchName: "$deliveryBranchName",
          },
          toPayDeliveredAmount: { $sum: "$toPayDeliveredAmount" },
        },
      },
    ]);

    const data = result.map((r) => ({
      branchCode: r._id.branchCode,
      branchName: r._id.branchName,
      toPayDeliveredAmount: r.toPayDeliveredAmount,
    }));

    const total = data.reduce((sum, d) => sum + d.toPayDeliveredAmount, 0);

    return report({
      data,
      totalToPayDeliveredAmount: total,
    });
  } catch (err) {
    console.error("Error in toPayDeliveryAmountReport:", err);
    return res
      .status(500)
      .json({ message: "Server Error", error: err.message });
  }
};
//  CORRECT WORKING BUT MISSING

// const consolidatedReportBranch = async (req, res) => {
//   try {
//     const { fromDate, toDate, fromCity, pickUpBranch, deliveryCity, deliveryBranch } = req.body;
//     const companyId = req.user?.companyId;

//     if (!companyId) {
//       return res.status(401).json({ message: "Unauthorized: companyId missing" });
//     }

//     const companyObjectId = new mongoose.Types.ObjectId(companyId);

//     // --- Delivery Match for toPayDeliveredAmount block ---
//     const deliveryMatch = { companyId: companyObjectId };

//     if (fromDate && toDate) {
//       const from = new Date(fromDate);
//       from.setHours(0, 0, 0, 0);
//       const to = new Date(toDate);
//       to.setHours(23, 59, 59, 999);
//       deliveryMatch.deliveryDate = { $gte: from, $lte: to };
//     }
//     if (deliveryCity) deliveryMatch.deliveryCity = deliveryCity;
//     if (deliveryBranch) deliveryMatch.deliveryBranch = deliveryBranch;

//     // --- Get Delivery grnNos for filtering toPay delivered bookings ---
//     const deliveryGrnNos = await Delivery.find(deliveryMatch).select("grnNo toPayDeliveredAmount hamaliCharges").lean();
//     const grnList = deliveryGrnNos.map(d => d.grnNo);

//     // --- Booking Match ---
//     const matchStage = {
//       bookingDate: { $ne: null },
//       companyId: companyObjectId
//     };

//     if (fromDate && toDate) {
//       const from = new Date(fromDate);
//       from.setHours(0, 0, 0, 0);
//       const to = new Date(toDate);
//       to.setHours(23, 59, 59, 999);
//       matchStage.bookingDate = { $gte: from, $lte: to };
//     }
//     if (fromCity) matchStage.fromCity = fromCity;
//     if (pickUpBranch) matchStage.pickUpBranch = pickUpBranch;

//     // --- Paid Bookings ---
//     const paidDetails = await Booking.find({ ...matchStage, bookingType: "paid" })
//       .select("grnNo bookingDate bookedBy toCity senderName receiverName packages totalCharge serviceCharges doorPickupCharges otherCharges grandTotal")
//       .populate("bookedBy", "name email phone")
//       .lean();

//     const paidData = paidDetails.map(item => ({
//       grnNo: item.grnNo,
//       bookingDate: item.bookingDate,
//       bookedBy: item.bookedBy?.name || "N/A",
//       toCity: item.toCity,
//       senderName: item.senderName,
//       receiverName: item.receiverName,
//       toTalPackages: item.packages?.length || 0,
//       totalCharge: item.totalCharge || 0,
//       doorPickupCharges: item.doorPickupCharges || 0,
//       otherCharges: item.otherCharges || 0,
//       grandTotal: item.grandTotal || 0
//     }));

//     const totalPaidAmount = paidData.reduce((sum, item) => sum + (item.grandTotal || 0), 0);

//     // --- ToPay Bookings ---
//     const toPayDetails = await Booking.find({ ...matchStage, bookingType: "toPay" })
//       .select("grnNo bookingDate bookedBy toCity senderName totalCharge receiverName packages serviceCharges doorPickupCharges otherCharges grandTotal")
//       .populate("bookedBy", "name email phone")
//       .lean();

//     const toPayData = toPayDetails.map(item => ({
//       grnNo: item.grnNo,
//       bookingDate: item.bookingDate,
//       bookedBy: item.bookedBy?.name || "N/A",
//       toCity: item.toCity,
//       senderName: item.senderName,
//       receiverName: item.receiverName,
//       toTalPackages: item.packages?.length || 0,
//       totalCharge: item.totalCharge || 0,
//       doorPickupCharges: item.doorPickupCharges || 0,
//       otherCharges: item.otherCharges || 0,
//       grandTotal: item.grandTotal || 0
//     }));

//     const toPayDetailsAmount = toPayData.reduce((sum, item) => sum + (item.grandTotal || 0), 0);

//     // --- Delivered ToPay Details ---
//     const deliveredToPayRaw = await Delivery.find(deliveryMatch).select("grnNo toPayDeliveredAmount deliveryDate deliveryEmployee hamaliCharges");
//     const grnNos = deliveredToPayRaw.map(d => d.grnNo);

//     const matchingBookings = await Booking.find({
//       grnNo: { $in: grnNos },
//       bookingType: "toPay",
//       companyId: companyObjectId
//     }).select("grnNo toCity senderName receiverName packages totalCharge doorDeliveryCharges otherCharges grandTotal");

//     const deliveredToPayData = deliveredToPayRaw.map(delivery => {
//       const booking = matchingBookings.find(b => b.grnNo === delivery.grnNo);
//       if (!booking) return null;

//       return {
//         grnNo: delivery.grnNo,
//         deliveryDate: delivery.deliveryDate,
//         deliveryEmployee: delivery.deliveryEmployee,
//         toPayDeliveredAmount: delivery.toPayDeliveredAmount || 0,
//         toCity: booking.toCity,
//         senderName: booking.senderName,
//         receiverName: booking.receiverName,
//         hamaliCharges: delivery.hamaliCharges || 0,
//         totalPackages: booking.packages?.length || 0,
//         totalAmount: booking.totalCharge || 0,
//         doorDeliveryCharges: booking.doorDeliveryCharges || 0,
//         otherCharges: booking.otherCharges || 0,
//         grandTotal: booking.grandTotal || 0
//       };
//     }).filter(Boolean);

//     const deliveredToPayDetailsTotalAmount = deliveredToPayData.reduce((sum, item) => sum + (item.grandTotal || 0), 0);

//     // --- Category Wise Booking Summary ---
//     const categoryWise = await Booking.aggregate([
//       {
//         $match: {
//           ...matchStage,
//         bookingType: { $in: ["paid", "toPay", "credit"] }
//         }
//       },
//       {
//         $group: {
//           _id: "$bookingType",
//           noOfPackages: { $sum: { $size: "$packages" } },
//           serviceCharges: { $sum: "$serviceCharges" },
//           doorPickupCharges: { $sum: "$doorPickupCharges" },
//           hamaliCharges: { $sum: "$hamaliCharges" },
//           doorDeliveryCharges: { $sum: "$doorDeliveryCharges" },
//           otherCharges: { $sum: "$otherCharges" },
//           grandTotal: { $sum: "$grandTotal" },
//           totalAmount: { $sum: "$totalCharge" }
//         }
//       }
//     ]);

//     const categoryDetails = {
//       paid: { noOfPackages: 0, serviceCharges: 0, hamaliCharges: 0, doorPickupCharges: 0, doorDeliveryCharges: 0, otherCharges: 0, grandTotal: 0, totalAmount: 0 },
//       toPay: { noOfPackages: 0, serviceCharges: 0, hamaliCharges: 0, doorPickupCharges: 0, doorDeliveryCharges: 0, otherCharges: 0, grandTotal: 0, totalAmount: 0 },
//       credit: {noOfPackages: 0, serviceCharges: 0, hamaliCharges: 0, doorPickupCharges: 0, doorDeliveryCharges: 0, otherCharges: 0, grandTotal: 0, totalAmount: 0 },

//       toPayDeliveredAmount: { noOfPackages: 0, serviceCharges: 0, hamaliCharges: 0, doorPickupCharges: 0, doorDeliveryCharges: 0, otherCharges: 0, grandTotal: 0, totalAmount: 0, toPayDeliveredAmount: 0 }
//     };

//     for (const item of categoryWise) {
//       const key = item._id;
//       if (categoryDetails[key]) {
//         categoryDetails[key].noOfPackages = item.noOfPackages;
//         categoryDetails[key].serviceCharges = item.serviceCharges;
//         categoryDetails[key].hamaliCharges = item.hamaliCharges;
//         categoryDetails[key].doorPickupCharges = item.doorPickupCharges;
//         categoryDetails[key].doorDeliveryCharges = item.doorDeliveryCharges;
//         categoryDetails[key].otherCharges = item.otherCharges;
//         categoryDetails[key].grandTotal = item.grandTotal;
//         categoryDetails[key].totalAmount = item.totalAmount;
//       }
//     }

//     // --- Delivered ToPay Summary for Category ---
//     if (deliveredToPayData.length > 0) {
//       categoryDetails.toPayDeliveredAmount.noOfPackages = deliveredToPayData.reduce((sum, d) => sum + d.totalPackages, 0);
//       categoryDetails.toPayDeliveredAmount.serviceCharges = deliveredToPayData.reduce((sum, d) => sum + (d.serviceCharges || 0), 0);
//       categoryDetails.toPayDeliveredAmount.hamaliCharges = deliveredToPayData.reduce((sum, d) => sum + (d.hamaliCharges || 0), 0);
//       categoryDetails.toPayDeliveredAmount.doorPickupCharges = deliveredToPayData.reduce((sum, d) => sum + (d.doorPickupCharges || 0), 0);
//       categoryDetails.toPayDeliveredAmount.doorDeliveryCharges = deliveredToPayData.reduce((sum, d) => sum + (d.doorDeliveryCharges || 0), 0);
//       categoryDetails.toPayDeliveredAmount.otherCharges = deliveredToPayData.reduce((sum, d) => sum + (d.otherCharges || 0), 0);
//       categoryDetails.toPayDeliveredAmount.grandTotal = deliveredToPayData.reduce((sum, d) => sum + (d.grandTotal || 0), 0);
//       categoryDetails.toPayDeliveredAmount.totalAmount = deliveredToPayData.reduce((sum, d) => sum + (d.totalAmount || 0), 0);
//       categoryDetails.toPayDeliveredAmount.toPayDeliveredAmount = deliveredToPayData.reduce((sum, d) => sum + (d.toPayDeliveredAmount || 0), 0);
//     }

//     // --- Response ---
//   report({
//   paidDetails: {
//     data: paidData,
//     totalPaidAmount: paidData.reduce((sum, d) => sum + d.grandTotal, 0)
//   },
//   toPayDetails: {
//     data: toPayData,
//     totalToPayAmount: toPayData.reduce((sum, d) => sum + d.grandTotal, 0)
//   },
//   deliveredToPayDetails: {
//     data: deliveredToPayData,
//     totalDeliveryAmount: deliveredToPayData.reduce((sum, d) => sum + d.grandTotal, 0)
//   },
//   categoryWiseBookingDetails: categoryDetails
// });

//   } catch (err) {
//     console.error("Report Error:", err);
//     res.status(500).json({ error: err.message });
//   }
// }






const parcelBranchWiseGSTReport = async (req, res) => {
  try {
    const companyId = req.user?.companyId;
    if (!companyId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized: Company ID missing",
      });
    }

    const { fromDate, toDate, fromCity, pickUpBranch } = req.body;

    // Validate required date parameters
    if (!fromDate || !toDate) {
      return res.status(400).json({
        success: false,
        message: "Please provide required parameters: fromDate and toDate",
      });
    }

    // Enforce condition: if fromCity is "all" or missing, pickUpBranch must also be "all" or missing
    const isCityAll = !fromCity || fromCity.toLowerCase() === "all";
    const isBranchAll = !pickUpBranch || pickUpBranch.toLowerCase() === "all";

    if (isCityAll && !isBranchAll) {
      return res.status(400).json({
        success: false,
        message:
          'When selecting all cities, Branch must be "select all" or omitted',
      });
    }

    // Convert dates and set endDate time to end of day
    const startDate = reportDayStart(fromDate);
    const endDate = reportDayEnd(toDate);

    // Build the initial $match query dynamically
    const matchQuery = {
      bookingDate: { $gte: startDate, $lte: endDate },
      // Add companyId if your Booking schema has it (recommended)
      companyId: new mongoose.Types.ObjectId(companyId),
    };

    // Add fromCity to query only if provided and not "all"
    if (!isCityAll) {
      matchQuery.fromCity = { $regex: new RegExp(`^${escapeRegex(fromCity)}$`, "i") }; // Case-insensitive exact match
    }

    // Add pickUpBranch to query only if provided and not "all"
    if (!isBranchAll) {
      // Adjust the field name as per your schema (pickUpBranch or pickUpBranchname)
      matchQuery.pickUpBranch = {
        $regex: new RegExp(`^${escapeRegex(pickUpBranch)}$`, "i"),
      };
    }

    // Aggregation pipeline with facet to get GST breakdown by booking types and statuses
    const [result] = await Booking.aggregate([
      { $match: matchQuery },
      {
        $facet: {
          bookingGST: [
            {
              $match: {
                bookingType: { $in: [/^paid$/i, /^topay$/i] },
                bookingStatus: { $in: [0, 1, 2] },
              },
            },
            {
              $group: {
                _id: null,
                total: { $sum: "$parcelGstAmount" },
                count: { $sum: 1 },
              },
            },
          ],
          deliveryGST: [
            {
              $match: {
                bookingType: { $in: [/^paid$/i, /^topay$/i] },
                bookingStatus: 4,
              },
            },
            {
              $group: {
                _id: null,
                total: { $sum: "$parcelGstAmount" },
                count: { $sum: 1 },
              },
            },
          ],
          creditGST: [
            {
              $match: {
                bookingType: { $regex: /^credit$/i },
                bookingStatus: { $in: [0, 1, 2, 4] },
              },
            },
            {
              $group: {
                _id: null,
                total: { $sum: "$parcelGstAmount" },
                count: { $sum: 1 },
              },
            },
          ],
        },
      },
    ]);

    // Provide defaults if no data found
    const bookingGST = result?.bookingGST[0] ?? { total: 0, count: 0 };
    const deliveryGST = result?.deliveryGST[0] ?? { total: 0, count: 0 };
    const creditGST = result?.creditGST[0] ?? { total: 0, count: 0 };

    const totalGST = bookingGST.total + deliveryGST.total + creditGST.total;
    const totalBookings =
      bookingGST.count + deliveryGST.count + creditGST.count;

    return res.status(200).json({
      success: true,
      data: {
        bookingGST: { amount: bookingGST.total, count: bookingGST.count },
        deliveryGST: { amount: deliveryGST.total, count: deliveryGST.count },
        creditGST: { amount: creditGST.total, count: creditGST.count },
        totalGST,
        totalBookings,
        filters: {
          fromDate,
          toDate,
          fromCity: fromCity || "all",
          pickUpBranch: pickUpBranch || "all",
        },
      },
      message: "GST breakdown calculated successfully",
    });
  } catch (error) {
    console.error("Error calculating GST breakdown:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

const consolidatedReportBranch = async (req, res) => {
  const report = payload => sendReport(req, res, payload, 'consolidatedReportBranch');
  try {
    const {
      fromDate,
      toDate,
      fromCity,
      pickUpBranch,
      toCity,
    } = req.body;

    const companyId = req.user?.companyId;
    if (!companyId) {
      return res.status(401).json({ message: "Unauthorized: companyId missing" });
    }

    const companyObjectId = new mongoose.Types.ObjectId(companyId);

    const matchStageBase = {
      bookingDate: { $ne: null },
      companyId: companyObjectId,
    };

    // Apply common filters
    if (fromDate && toDate) {
      const from = reportDayStart(fromDate);
      const to = reportDayEnd(toDate);
      matchStageBase.bookingDate = { $gte: from, $lte: to };
    }

    if (fromCity) matchStageBase.fromCity = fromCity;
    if (pickUpBranch) matchStageBase.pickUpBranch = pickUpBranch;
    if (toCity) matchStageBase.toCity = toCity;

    // 1️⃣ Category-wise Bookings

      const fetchAndFormat = async (type) => {
    const details = await Booking.find({ ...matchStageBase, bookingType: type }).sort({ _id: 1 })
      .select("grnNo lrNumber bookingDate bookedBy toCity senderName receiverName packages totalCharge serviceCharges doorPickupCharges otherCharges grandTotal")
      .populate("bookedBy", "name email phone")
      .lean();

    const data = details.map(item => ({
      grnNo: item.grnNo,
      lrNumber:item.lrNumber,
      bookingDate: item.bookingDate,
      bookedBy: item.bookedBy?.name || "N/A",
      toCity: item.toCity,
      senderName: item.senderName,
      receiverName: item.receiverName,
      toTalPackages: item.packages?.length || 0,
      totalCharge: item.totalCharge || 0,
      doorPickupCharges: item.doorPickupCharges || 0,
      otherCharges: item.otherCharges || 0,
      grandTotal: item.grandTotal || 0
    }));

    const totalParcels = data.reduce((sum, item) => sum + item.toTalPackages, 0);
    const totalgrandTotal = data.reduce((sum, item) => sum + item.grandTotal, 0);
    const toTalPackages=data.reduce((sum, item) => sum + item.toTalPackages, 0);
    const totalCharge = data.reduce((sum, item) => sum + item.totalCharge, 0);
     const doorPickupCharges = data.reduce((sum, item) => sum + item.doorPickupCharges, 0);
    const otherCharges = data.reduce((sum, item) => sum + item.otherCharges, 0);

    return { data, totalParcels, totalgrandTotal,toTalPackages,totalCharge,doorPickupCharges,otherCharges };
  };

  // Fetch all 3 booking types in parallel
  const [paidResult, toPayResult, creditResult] = await Promise.all([
    fetchAndFormat("paid"),
    fetchAndFormat("toPay"),
    fetchAndFormat("credit")
  ]);

  const totals = {
    paid: {
     totalParcels: paidResult.totalParcels,
     totalgrandTotal:paidResult.totalgrandTotal,
     toTalPackages:paidResult.toTalPackages,
     totalCharge:paidResult.totalCharge,
     doorPickupCharges:paidResult.doorPickupCharges,
     otherCharges:paidResult.otherCharges

    },
    toPay: {
     totalParcels: toPayResult.totalParcels,
     totalgrandTotal:toPayResult.totalgrandTotal,
     toTalPackages:toPayResult.toTalPackages,
     totalCharge:toPayResult.totalCharge,
     doorPickupCharges:toPayResult.doorPickupCharges,
     otherCharges:toPayResult.otherCharges
    },
    credit: {
      totalParcels: creditResult.totalParcels,
     totalgrandTotal:creditResult.totalgrandTotal,
     toTalPackages:creditResult.toTalPackages,
     totalCharge:creditResult.totalCharge,
     doorPickupCharges:creditResult.doorPickupCharges,
     otherCharges:creditResult.otherCharges
    }
  };


    // 2️⃣ City-wise Bookings
    const cityWiseMatchStage = {
      ...matchStageBase,
      bookingType: { $in: ["paid", "toPay", "foc"] },
    };

    const cityWiseRaw = await Booking.aggregate([
      { $match: cityWiseMatchStage },
      {
        $addFields: {
          route: {
            $concat: [
              { $ifNull: ["$fromCity", "Unknown"] },
              " - ",
              { $ifNull: ["$toCity", "Unknown"] }
            ]
          }
        }
      },
      {
        $group: {
          _id: "$route",
          noOfParcels: { $sum: { $size: { $ifNull: ["$packages", []] } } },
          PaidAmount: {
            $sum: {
              $cond: [{ $eq: ["$bookingType", "paid"] }, "$grandTotal", 0]
            }
          },
          ToPayAmount: {
            $sum: {
              $cond: [{ $eq: ["$bookingType", "toPay"] }, "$grandTotal", 0]
            }
          },
          FOCAmount: {
            $sum: {
              $cond: [{ $eq: ["$bookingType", "foc"] }, "$grandTotal", 0]
            }
          },
          refundAmount: { $sum: { $ifNull: ["$refundAmount", 0] } },
        }
      },
      {
        $project: {
          _id: 0,
          cities: "$_id",
          noOfParcels: 1,
          PaidAmount: 1,
          ToPayAmount: 1,
          FOCAmount: 1,
          grandTotal: { $add: ["$PaidAmount", "$ToPayAmount", "$FOCAmount"] },
          refundAmount: 1,
          netAmount: {
            $subtract: [
              { $add: ["$PaidAmount", "$ToPayAmount", "$FOCAmount"] },
              "$refundAmount"
            ]
          }
        }
      },
      { $sort: { cities: 1 } }
    ]);

    // 3️⃣ City-wise Total Calculation
    const cityWiseTotal = {
      noOfParcels: 0,
      PaidAmount: 0,
      ToPayAmount: 0,
      FOCAmount: 0,
      refundAmount: 0,
      grandTotal: 0,
      netAmount: 0,
      totalBookingsAmount: 0,
      totalNetAmount: 0,
    };

    cityWiseRaw.forEach((entry) => {
      cityWiseTotal.noOfParcels += entry.noOfParcels || 0;
      cityWiseTotal.PaidAmount += entry.PaidAmount || 0;
      cityWiseTotal.ToPayAmount += entry.ToPayAmount || 0;
      cityWiseTotal.FOCAmount += entry.FOCAmount || 0;
      cityWiseTotal.refundAmount += entry.refundAmount || 0;
    });

    cityWiseTotal.grandTotal = cityWiseTotal.PaidAmount + cityWiseTotal.ToPayAmount + cityWiseTotal.FOCAmount;
    cityWiseTotal.totalBookingsAmount = cityWiseTotal.grandTotal;
    cityWiseTotal.totalNetAmount = cityWiseTotal.grandTotal - cityWiseTotal.refundAmount;
    cityWiseTotal.netAmount = cityWiseTotal.totalNetAmount;

    // 4️⃣ Deliver ToPay Details
    const deliverMatchStage = {
      companyId: companyObjectId,
      bookingType:"toPay"
    };

    if (fromDate && toDate) {
      const from = reportDayStart(fromDate);
      const toD = reportDayEnd(toDate);
      deliverMatchStage.deliveryDate = { $gte: from, $lte: toD };
    }

    if (fromCity) deliverMatchStage.deliveryCity = fromCity;
    if (pickUpBranch) deliverMatchStage.deliveryBranch = pickUpBranch;

  const deliverToPayDetails = await Delivery.aggregate([
      { $match: deliverMatchStage },
      {
        $lookup: {
          from: "bookings",
          localField: "bookingId",
          foreignField: "_id",
          as: "booking"
        }
      },
      { $unwind: "$booking" },
      {
        $project: {
          _id: 0,
          grnNo: 1,
          deliveryDate: 1,
          lrNumber: "$booking.lrNumber",
          deliveryEmployee:"$deliveryEmployee",
          toCity: "$booking.toCity",
          senderName: "$booking.senderName",
          receiverName: "$booking.receiverName",
          totalPackages: "$booking.totalPackages",
          totalCharge: "$booking.totalCharge",
          hamaliCharges: "$booking.hamaliCharges",
          otherCharges: "$booking.otherCharges",
          grandTotal: "$booking.grandTotal"
        }
      },
      { $sort: { deliveryDate: -1 } }
    ]);

  const deliverToPayTotals = deliverToPayDetails.reduce(
  (totals, curr) => {
    totals.totalPackages += curr.totalPackages || 0;
    totals.totalCharge += curr.totalCharge || 0;
    totals.hamaliCharges += curr.hamaliCharges || 0;
    totals.grandTotal += curr.grandTotal || 0;
    return totals;
  },
  {
    totalPackages: 0,
    totalCharge: 0,
    hamaliCharges: 0,
    grandTotal: 0,
  }
);



const cityWiseDeliveryDetails = await Booking.aggregate([
  {
    $match: {
      bookingStatus: 4,
      deliveryDate: {
        $ne: null,
        ...(fromDate && toDate && {
          $gte: reportDayStart(fromDate),
          $lte: reportDayEnd(toDate),
        }),
      },
      ...(fromCity && {
        fromCity: { $regex: new RegExp(escapeRegex(fromCity), "i") },
      }),
      ...(pickUpBranch && {
        pickUpBranch: { $regex: new RegExp(escapeRegex(pickUpBranch), "i") },
      }),
      companyId: new mongoose.Types.ObjectId(companyId),
    },
  },
  {
    $group: {
      _id: {
        fromCity: "$fromCity",
        toCity: "$toCity",
      },
      noOfParcels: { $sum: "$totalPackages" },
      PaidAmount: {
        $sum: {
          $cond: [{ $eq: ["$bookingType", "paid"] }, "$totalCharge", 0],
        },
      },
      ToPayAmount: {
        $sum: {
          $cond: [{ $eq: ["$bookingType", "toPay"] }, "$totalCharge", 0],
        },
      },
      creditAmount: {
        $sum: {
          $cond: [{ $eq: ["$bookingType", "credit"] }, "$totalCharge", 0],
        },
      },
      FOCAmount: {
        $sum: {
          $cond: [{ $eq: ["$bookingType", "FOC"] }, "$totalCharge", 0],
        },
      },
      refundAmount: { $sum: "$refundAmount" },
      grandTotal: { $sum: "$grandTotal" },
    },
  },
  {
    $project: {
      _id: 0,
      cities: {
        $concat: ["$_id.fromCity", " - ", "$_id.toCity"],
      },
      noOfParcels: 1,
      PaidAmount: 1,
      ToPayAmount: 1,
      FOCAmount: 1,
      refundAmount: 1,
      grandTotal: 1,
      netAmount: {
        $add: ["$PaidAmount", "$ToPayAmount", "$creditAmount"],
      },
    },
  },
]);

// Citywise Total

const deliveryTotals = cityWiseDeliveryDetails.reduce(
  (acc, item) => {
    acc.totalParcels += item.noOfParcels || 0;
    acc.totalPaidAmount += item.PaidAmount || 0;
    acc.totalToPayAmount += item.ToPayAmount || 0;
    acc.totalFOCAmount += item.FOCAmount || 0;
    acc.totalRefundAmount += item.refundAmount || 0;
    acc.totalGrandTotal += item.grandTotal || 0;
    acc.totalNetAmount += item.netAmount || 0;
    return acc;
  },
  {
    totalParcels: 0,
    totalPaidAmount: 0,
    totalToPayAmount: 0,
    totalFOCAmount: 0,
    totalRefundAmount: 0,
    totalGrandTotal: 0,
    totalNetAmount: 0,
  }
);



// Category-wise booking aggregation
const BookingTypeBookings = await Booking.aggregate([
  {
    $match: {
      ...matchStageBase,
      bookingType: { $in: ["paid", "toPay", "credit"] },
    },
  },
  {
    $group: {
      _id: "$bookingType",
      noOfPackages: { $sum: { $size: { $ifNull: ["$packages", []] } } },
      serviceCharges: { $sum: "$serviceCharges" },
      doorPickupCharges: { $sum: "$doorPickupCharges" },
      hamaliCharges: { $sum: "$hamaliCharges" },
      doorDeliveryCharges: { $sum: "$doorDeliveryCharges" },
      otherCharges: { $sum: "$otherCharges" },
      grandTotal: { $sum: "$grandTotal" },
      totalAmount: { $sum: "$totalCharge" },
    },
  },
]);

// Initialize results container
const CategoryWiseBookingDetails = {};
const CategoryWiseBookingTotals = {
  noOfPackages: 0,
  serviceCharges: 0,
  doorPickupCharges: 0,
  hamaliCharges: 0,
  doorDeliveryCharges: 0,
  otherCharges: 0,
  grandTotal: 0,
  totalAmount: 0,
  toPayDeliveredAmount: 0, // Optional: remove if not used anymore
};

// Format data and accumulate totals
BookingTypeBookings.forEach((item) => {
  const bookingType = item._id;
  delete item._id;
  CategoryWiseBookingDetails[bookingType] = item;

  CategoryWiseBookingTotals.noOfPackages += item.noOfPackages;
  CategoryWiseBookingTotals.serviceCharges += item.serviceCharges;
  CategoryWiseBookingTotals.doorPickupCharges += item.doorPickupCharges;
  CategoryWiseBookingTotals.hamaliCharges += item.hamaliCharges;
  CategoryWiseBookingTotals.doorDeliveryCharges += item.doorDeliveryCharges;
  CategoryWiseBookingTotals.otherCharges += item.otherCharges;
  CategoryWiseBookingTotals.grandTotal += item.grandTotal;
  CategoryWiseBookingTotals.totalAmount += item.totalAmount;
});



//delivery

const deliveryMatch = {
  deliveryDate: { $ne: null },
  companyId: companyObjectId,
};

// Apply filters
if (fromDate && toDate) {
  const from = reportDayStart(fromDate);
  const to = reportDayEnd(toDate);
  deliveryMatch.deliveryDate = { $gte: from, $lte: to };
}

if (fromCity) {
  deliveryMatch.toCity = new RegExp(`^${escapeRegex(fromCity)}$`, "i");
}
if (pickUpBranch) {
  deliveryMatch.deliveryBranch = new RegExp(`^${escapeRegex(pickUpBranch)}$`, "i");
}


const deliveryTotal = await Booking.aggregate([
  { $match: deliveryMatch },
  {
    $group: {
      _id: null,
      noOfPackages: { $sum: "$noOfPackages" },
      serviceCharges: { $sum: "$serviceCharges" },
      doorPickupCharges: { $sum: "$doorPickupCharges" },
      hamaliCharges: { $sum: "$hamaliCharges" },
      doorDeliveryCharges: { $sum: "$doorDeliveryCharges" },
      otherCharges: { $sum: "$otherCharges" },
      grandTotal: { $sum: "$grandTotal" },
      totalAmount: { $sum: "$totalAmount" },
      toPayDeliveredAmount: { $sum: "$toPayDeliveredAmount" },
    },
  },
  {
    $project: {
      _id: 0,
      noOfPackages: 1,
      serviceCharges: 1,
      doorPickupCharges: 1,
      hamaliCharges: 1,
      doorDeliveryCharges: 1,
      otherCharges: 1,
      grandTotal: 1,
      totalAmount: 1,
      toPayDeliveredAmount: 1,
    },
  },
]);



const toPayDelivery = deliveryTotal[0] || {
  noOfPackages: 0,
  serviceCharges: 0,
  doorPickupCharges: 0,
  hamaliCharges: 0,
  doorDeliveryCharges: 0,
  otherCharges: 0,
  grandTotal: 0,
  totalAmount: 0,
  toPayDeliveredAmount: 0
};

// Merge toPayDelivery into CategoryWiseBookingTotals
const fieldsToAdd = [
  'noOfPackages',
  'serviceCharges',
  'doorPickupCharges',
  'hamaliCharges',
  'doorDeliveryCharges',
  'otherCharges',
  'grandTotal',
  'totalAmount',
  'toPayDeliveredAmount'
];

for (const field of fieldsToAdd) {
  CategoryWiseBookingTotals[field] =
    (CategoryWiseBookingTotals[field] || 0) + (toPayDelivery[field] || 0);
}



    //  Final Response
    report({
    BookingTypes: {
      paid: paidResult.data,
      toPay: toPayResult.data,
      credit: creditResult.data
    },
    totals,
      cityWiseBookingDetails: cityWiseRaw,
      cityWiseTotal,
      deliverToPayDetails,
       deliverToPayTotals,
       cityWiseDeliveryDetails,
     cityWiseDeliveryTotals: deliveryTotals,
    CategoryWiseBookingDetails,
     CategoryWiseBookingTotals,
      toPayDelivery

    });

  } catch (error) {
    console.error("Error in consolidatedReportBranch:", error);
    res.status(500).json({ error: error.message });
  }
};


const senderReceiverGSTReport = async (req, res) => {
  let databasePagination;
  const report = payload => sendReportPage(res, payload, databasePagination);
  try {
    const companyId = req.user?.companyId;
    if (!companyId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized: Company ID missing",
      });
    }

    const { fromDate, toDate, branchCity, branchName } = req.body;

    // Validate date input
    if (!fromDate || !toDate) {
      return res.status(400).json({
        success: false,
        message: "fromDate and toDate are required",
      });
    }

    // Parse dates and set endDate to end of day
    const startDate = reportDayStart(fromDate);
    const endDate = reportDayEnd(toDate);

    // Build query with mandatory date filter and optional filters
    const query = {
      bookingDate: { $gte: startDate, $lte: endDate },
      companyId, // include companyId to scope bookings to user’s company
    };

    if (branchCity) {
      query.fromCity = { $regex: new RegExp(`^${escapeRegex(branchCity)}$`, "i") }; // Case-insensitive exact match
    }

    if (branchName) {
      query.pickUpBranch = { $regex: new RegExp(`^${escapeRegex(branchName)}$`, "i") }; // Case-insensitive exact match
    }

    // Fetch matching bookings, selecting only relevant fields
    const page = await queryReportPage(Booking.find(query).sort({ _id: 1 }).select(
      "grnNo bookingDate senderName receiverName bookingType ltDate senderGst receiverGst fromCity toCity totalQuantity grandTotal parcelGstAmount"
    ), req, {"finalGrandTotal":"$grandTotal","finalTotalQuantity":"$totalQuantity","finalGstTotalAmount":"$parcelGstAmount"});
    const bookings = page.rows;
    databasePagination = page.pagination;

    if (page.totals.totalRecords === 0) {
      return sendEmptyReport(req, res, {
        success: true,
        message: "No bookings found for the given criteria",
        bookings: [],
        finalTotalQuantity: 0,
        finalGrandTotal: 0,
        finalGstTotalAmount: 0,
      });
    }

    // Calculate totals safely using reduce
    const finalTotalQuantity = page.totals.finalTotalQuantity;

    const finalGrandTotal = page.totals.finalGrandTotal;

    const finalGstTotalAmount = page.totals.finalGstTotalAmount;

    // Send response with bookings and totals
    return report({
      success: true,
      bookings,
      finalTotalQuantity,
      finalGrandTotal,
      finalGstTotalAmount,
    });
  } catch (error) {
    console.error("Error in senderReceiverGSTReport:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

const markParcelAsMissing = async (req, res) => {
  try {
    const companyId = req.user?.companyId;
    const { grnNo } = req.params;
    const { missingReason, missingDate, missingByUser } = req.body;

    if (!companyId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized: Company ID missing",
      });
    }

    const booking = await Booking.findOne({ grnNo, companyId });
    if (!booking) {
      return res
        .status(404)
        .json({ success: false, message: "Booking not found" });
    }

    // Already cancelled or delivered check
    if (booking.bookingStatus === 4) {
      return res
        .status(400)
        .json({ success: false, message: "Parcel already delivered" });
    }
    if (booking.bookingStatus === 5) {
      return res
        .status(400)
        .json({ success: false, message: "Parcel already cancelled" });
    }

    // Update booking status to missing
    booking.bookingStatus = 3;
    booking.missingReason = missingReason || "Unknown";
    booking.missingDate = missingDate ? new Date(missingDate) : new Date();
    booking.missingByUser = missingByUser || req.user.name || "System";

    await booking.save({ validateBeforeSave: false });

    return res.status(200).json({
      success: true,
      message: "Parcel marked as missing successfully",
      data: booking,
    });
  } catch (error) {
    console.error("Error in markParcelAsMissing:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

const parcelStatusDateDifferenceReport = async (req, res) => {
  let databasePagination;
  const report = payload => sendReportPage(res, payload, databasePagination);
  try {
    const companyId = req.user?.companyId;
    if (!companyId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized: Company ID missing",
      });
    }

    const { startDate, endDate, fromCity, toCity, bookingStatus } = req.body;

    if (!startDate || !endDate) {
      return res.status(400).json({
        success: false,
        message: "startDate and endDate are required",
      });
    }

    const start = reportDayStart(startDate);
    const end = reportDayEnd(endDate);

    // Build query
    const query = {
      bookingDate: { $gte: start, $lte: end },
      companyId, // Ensure filtering by company
    };

    if (fromCity) query.fromCity = { $regex: new RegExp(`^${escapeRegex(fromCity)}$`, "i") };
    if (toCity) query.toCity = { $regex: new RegExp(`^${escapeRegex(toCity)}$`, "i") };
    if (req.user.role === "staff") query.pickUpBranch = bookingBranchCondition(req.user);
    if (bookingStatus != null && bookingStatus !== "" && bookingStatus !== "all") {
      query.bookingStatus = bookingStatus;
    }

    // Select required fields
    const page = await queryReportPage(Booking.find(query).sort({ _id: 1 }).select(
      "grnNo lrNumber bookingDate loadingDate unloadingDate deliveryDate deliveryEmployee fromCity toCity bookingStatus parcelGstAmount"
    ), req, {});
    const bookings = page.rows;
    databasePagination = page.pagination;

    if (page.totals.totalRecords === 0) {
      return sendEmptyReport(req, res, {
        success: true,
        data: [],
        message: "No bookings found for the given criteria",
      });
    }

    return report({
      success: true,
      data: bookings,
      message: "Parcel bookings report generated successfully",
    });
  } catch (error) {
    console.error("Error generating parcel status report:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

function applyReportOriginCities(query, fromCity) {
  const values = Array.isArray(fromCity) ? fromCity : [fromCity];
  const cities = values.filter(city => typeof city === "string" && city.trim() && city.toLowerCase() !== "all");
  if (cities.length) query.fromCity = { $in: cities };
}

function scopeDeliveryReport(query, user) {
  if (!companyAdmin(user)) {
    query.$and = [{ dropBranch: bookingBranchCondition(user) }];
  }
}

function pendingDeliveryWindow(start, end) {
  const range = { $gte: start, $lte: end };
  return [
    { unloadingDate: range },
    { unloadingDate: null, bookingDate: range },
  ];
}

const pendingDeliveryStockReport = async (req, res) => {
  let databasePagination;
  const report = payload => sendReportPage(res, payload, databasePagination);
  try {
    const companyId = req.user?.companyId;
    if (!companyId) {
      return res
        .status(401)
        .json({ success: false, message: "Unauthorized: Company ID missing" });
    }

    const { fromCity, toCity, pickUpBranch, dropBranch, fromDate, toDate } =
      req.body;

    if (!fromDate || !toDate) {
      return res
        .status(400)
        .json({ success: false, message: "fromDate and toDate are required" });
    }

    const startDate = reportDayStart(fromDate);
    const endDate = reportDayEnd(toDate);

    const isToCityAll = !toCity || toCity.toLowerCase() === "all";
    const isPickUpBranchAll =
      !pickUpBranch || pickUpBranch.toLowerCase() === "all";
    const isDropBranchAll = !dropBranch || dropBranch.toLowerCase() === "all";

    const query = {
      companyId: new mongoose.Types.ObjectId(companyId),
      bookingStatus: 2, // pending delivery
      $or: pendingDeliveryWindow(startDate, endDate),
    };

    applyReportOriginCities(query, fromCity);
    if (req.user.role !== "staff" && (!isToCityAll)) query.toCity = toCity;
    if (!isPickUpBranchAll) query.pickUpBranch = pickUpBranch;
    if (!isDropBranchAll) query.dropBranch = dropBranch;
    scopeDeliveryReport(query, req.user);

    const options = getReportPagination(req);

    const [result] = await Booking.aggregate([
      { $match: query },
      {
        $facet: {
          records: [{ $sort: { unloadingDate: -1, bookingDate: -1, _id: -1 } }, { $skip: options.skip }, { $limit: options.limit }],
          totalData: [
            {
              $group: {
                _id: null,
                totalRecords: { $sum: 1 },
                totalQuantity: {
                  $sum: {
                    $reduce: {
                      input: "$packages",
                      initialValue: 0,
                      in: { $add: ["$$value", "$$this.quantity"] },
                    },
                  },
                },
                grandTotalSum: { $sum: "$grandTotal" },
              },
            },
          ],
          byBookingType: [
            {
              $group: {
                _id: "$bookingType",
                totalRecords: { $sum: 1 },
                totalQuantity: {
                  $sum: {
                    $reduce: {
                      input: "$packages",
                      initialValue: 0,
                      in: { $add: ["$$value", "$$this.quantity"] },
                    },
                  },
                },
                grandTotalSum: { $sum: "$grandTotal" },
              },
            },
          ],
        },
      },
    ]);

    const totalData = result?.totalData?.[0] ?? {
      totalRecords: 0,
      totalQuantity: 0,
      grandTotalSum: 0,
    };

    const byBookingTypeRaw = result?.byBookingType ?? [];
    const bookingTypes = ["credit", "toPay", "paid", "foc", "Free Sample"];

    const byBookingType = {};
    bookingTypes.forEach((type) => {
      const data = byBookingTypeRaw.find((item) => String(item._id).toLowerCase() === type.toLowerCase()) || {
        totalRecords: 0,
        totalQuantity: 0,
        grandTotalSum: 0,
      };
      byBookingType[type] = {
        totalRecords: data.totalRecords,
        totalQuantity: data.totalQuantity,
        grandTotal: data.grandTotalSum,
      };
    });

    // Include other booking types dynamically
    byBookingTypeRaw.forEach((item) => {
      if (!Object.keys(byBookingType).some(type => type.toLowerCase() === String(item._id).toLowerCase())) {
        byBookingType[item._id] = {
          totalRecords: item.totalRecords,
          totalQuantity: item.totalQuantity,
          grandTotal: item.grandTotalSum,
        };
      }
    });

    const bookings = result?.records || [];
    const bookingRecords = totalData.totalRecords;
    databasePagination = paginationMetadata(options, bookingRecords, bookings.length);
    const formattedBookings = bookings.map((booking, index) => ({
      "Sr. No": options.skip + index + 1,
      "WB No.": booking.eWayBillNo,
      "Manual TicketNo.": booking.receiptNo,
      "Received Date": booking.bookingDate
        ? new Date(booking.bookingDate).toLocaleDateString()
        : "",
      Source: booking.fromCity,
      grnNo: booking.grnNo,
      Destination: booking.toCity,
      lrNumber: booking.lrNumber,
      Consignor: `${booking.senderName} (${booking.senderMobile || "N/A"})`,
      Consignee: `${booking.receiverName} (${booking.receiverMobile || "N/A"})`,
      "WB Type": booking.bookingType,
      Amt: booking.grandTotal,
      Pkgs: booking.totalQuantity,
      Days: booking.bookingDate
        ? Math.floor(
            (new Date() - new Date(booking.bookingDate)) / (1000 * 3600 * 24)
          )
        : 0,
    }));

    report({
      success: true,
      data: {
        message:
          totalData.totalRecords > 0
            ? "Pending delivery stock report generated"
            : `No data found for the selected filters${
                !isFromCityAll ? ` (fromCity: ${fromCity})` : ""
              }${!isToCityAll ? ` (toCity: ${toCity})` : ""}${
                !isPickUpBranchAll ? ` (pickUpBranch: ${pickUpBranch})` : ""
              }${!isDropBranchAll ? ` (dropBranch: ${dropBranch})` : ""}`,
        total: {
          totalRecords: totalData.totalRecords,
          totalQuantity: totalData.totalQuantity,
          grandTotal: totalData.grandTotalSum,
        },
        byBookingType,
        bookingRecords,
        formattedBookings,
        filters: {
          fromCity: fromCity || "all",
          toCity: toCity || "all",
          pickUpBranch: pickUpBranch || "all",
          dropBranch: dropBranch || "all",
          fromDate: fromDate || null,
          toDate: toDate || null,
        },
      },
    });
  } catch (error) {
    console.error("Error generating pending delivery report:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

const pendingDeliveryLuggageReport = async (req, res) => {
  try {
    const companyId = req.user?.companyId;
    if (!companyId) {
      return res
        .status(401)
        .json({ success: false, message: "Unauthorized: Company ID missing" });
    }

    const {
      fromDate,
      toDate,
      fromCity,
      toCity,
      pickUpBranch,
      dropBranch,
      bookingType,
    } = req.body;

    if (!fromDate || !toDate) {
      return res
        .status(400)
        .json({ success: false, message: "fromDate and toDate are required" });
    }

    const start = reportDayStart(fromDate);
    const end = reportDayEnd(toDate);

    const query = {
      companyId,
      $or: pendingDeliveryWindow(start, end),
      bookingStatus: 2,
    };

    applyReportOriginCities(query, fromCity);
    if (req.user.role !== "staff" && (toCity && toCity !== "all")) query.toCity = toCity;
    if (pickUpBranch && pickUpBranch !== "all") query.pickUpBranch = pickUpBranch;
    if (dropBranch && dropBranch !== "all") query.dropBranch = dropBranch;
    if (bookingType && bookingType !== "all") query.bookingType = bookingType;
    scopeDeliveryReport(query, req.user);

    const page = await queryReportPage(Booking.find(query).sort({ _id: 1 })
      .select(
        "grnNo unloadingDate fromCity toCity senderName receiverMobile receiverName bookingType packages bookingDate grandTotal"
      ), req, { grandTotalQuantity: { $sum: '$packages.quantity' }, grandTotalAmount: '$grandTotal' });

    if (!page.totals.totalRecords) {
      return sendEmptyReport(req, res, {
        success: false,
        message: "No pending deliveries found for the given criteria",
      });
    }

    const formattedDeliveries = page.rows.map((delivery, index) => {
      const {
        grnNo,
        unloadingDate,
        fromCity,
        toCity,
        senderName,
        receiverMobile,
        receiverName,
        bookingType,
        packages,
        bookingDate,
        grandTotal,
      } = delivery;

      let totalQuantity = 0;
      let itemNameFields = {};

      if (Array.isArray(packages)) {
        packages.forEach((pkg, index) => {
          const quantity = pkg.quantity || 0;
          totalQuantity += quantity;

          const fieldName = `itemName${index + 1}`;
          itemNameFields[fieldName] = `${pkg.packageType} (${quantity})`;
        });
      }

      const totalAmount = grandTotal || 0;

      const dayDiff = bookingDate
        ? Math.floor(
            (new Date() - new Date(bookingDate)) / (1000 * 60 * 60 * 24)
          )
        : 0;

      return {
        srNo: (page.pagination.page - 1) * page.pagination.limit + index + 1,
        grnNo,
        receiverDate: unloadingDate
          ? new Date(unloadingDate).toLocaleDateString("en-GB")
          : "NA",
        source: fromCity,
        destination: toCity,
        consignor: senderName,
        consignee: receiverName,
        consigneeNo: receiverMobile,
        bookingType,
        dayDiff,
        ...itemNameFields,
        quantity: totalQuantity,
        amount: totalAmount,
      };
    });

    return sendReportPage(res, {
      success: true,
      message: "Pending delivery luggage report generated successfully",
      data: {
        formattedDeliveries,
        grandTotalQuantity: page.totals.grandTotalQuantity,
        grandTotalAmount: page.totals.grandTotalAmount,
      },
    }, page.pagination);
  } catch (error) {
    console.error("Error generating pending delivery report:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

const parcelReceivedStockReport = async (req, res) => {
  try {
    const companyId = req.user?.companyId;
    if (!companyId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized: Company ID missing",
      });
    }

    const {
      fromDate,
      toDate,
      fromCity,
      toCity,
      pickUpBranch,
      dropBranch,
      receiverName,
    } = req.body;

    if (!fromDate || !toDate) {
      return res.status(400).json({
        success: false,
        message: "fromDate and toDate are required",
      });
    }

    const start = reportDayStart(fromDate);
    const end = reportDayEnd(toDate);

    const query = { companyId };

    applyReportOriginCities(query, fromCity);
    if (req.user.role !== "staff" && (toCity)) query.toCity = toCity;
    if (pickUpBranch) query.pickUpBranch = pickUpBranch;
    if (dropBranch) query.dropBranch = dropBranch;
    if (receiverName) query.receiverName = receiverName;
    scopeDeliveryReport(query, req.user);

    const options = getReportPagination(req);
    const bookingMatch = Booking.find({ $and: [query, legacyDataFilter(req.user) || {}] }).cast(Booking);
    const unloadingMatch = ParcelUnloading.find({ companyId, unloadingDate: { $gte: start, $lte: end } }).cast(ParcelUnloading);
    const [{ rows, groups } = { rows: [], groups: [] }] = await ParcelUnloading.aggregate([
      { $match: unloadingMatch },
      { $unwind: '$grnNo' },
      { $group: { _id: '$grnNo' } },
      { $lookup: {
        from: Booking.collection.name,
        localField: '_id', foreignField: 'grnNo',
        pipeline: [
          { $match: bookingMatch },
          { $project: {
            grnNo: 1, lrNumber: 1, deliveryDate: 1, unloadingDate: 1, senderName: 1, senderMobile: 1,
            bookingType: 1, bookingStatus: 1, receiverName: 1, fromCity: 1, pickUpBranch: 1,
            totalPackages: { $size: { $ifNull: ['$packages', []] } },
            grandTotal: { $ifNull: ['$grandTotal', 0] },
          } },
        ],
        as: 'booking',
      } },
      { $unwind: '$booking' },
      { $replaceWith: '$booking' },
      { $facet: {
        rows: [{ $sort: { _id: 1 } }, { $skip: options.skip }, { $limit: options.limit }, { $unset: ['fromCity', 'pickUpBranch'] }],
        groups: [{ $group: {
          _id: '$bookingType',
          count: { $sum: 1 },
          amount: { $sum: '$grandTotal' },
          packages: { $sum: '$totalPackages' },
          city: { $min: { missing: { $eq: [{ $ifNull: ['$fromCity', ''] }, ''] }, id: '$_id', value: '$fromCity' } },
          branch: { $min: { missing: { $eq: [{ $ifNull: ['$pickUpBranch', ''] }, ''] }, id: '$_id', value: '$pickUpBranch' } },
        } }],
      } },
    ]);
    const totalRecords = groups.reduce((total, group) => total + group.count, 0);
    if (!totalRecords) {
      return sendEmptyReport(req, res, {
        success: false,
        message: "No bookings found for the given criteria",
      });
    }

    const bookingTypeSummary = {
      paid: {
        fromCity: "",
        pickupBranchName: "",
        totalAmount: 0,
      },
      toPay: {
        fromCity: "",
        pickupBranchName: "",
        totalAmount: 0,
      },
    };

    for (const { _id: type, city, branch, amount } of groups) {
      if (!Object.hasOwn(bookingTypeSummary, type)) continue;
      bookingTypeSummary[type] = { fromCity: city?.value || '', pickupBranchName: branch?.value || '', totalAmount: amount };
    }

    return sendReportPage(res, {
      data: rows,
      totalGrandTotal: groups.reduce((total, group) => total + group.amount, 0),
      grandTotalPackages: groups.reduce((total, group) => total + group.packages, 0),
      bookingTypeSummary,
      finalTotalToPay: bookingTypeSummary.toPay.totalAmount,
      finalTotalPaid: bookingTypeSummary.paid.totalAmount,
    }, paginationMetadata(options, totalRecords, rows.length));
  } catch (error) {
    console.error("Error in parcelReceivedStockReport:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

const deliveredStockReport = async (req, res) => {
  try {
    const companyId = req.user?.companyId;
    if (!companyId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized: Company ID missing",
      });
    }

    const { fromDate, toDate, fromCity, toCity, pickUpBranch, dropBranch } =
      req.body;

    if (!fromDate || !toDate) {
      return res.status(400).json({
        success: false,
        message: "fromDate and toDate are required",
      });
    }

    const start = reportDayStart(fromDate);
    const end = reportDayEnd(toDate);

    let query = {
      companyId,
      deliveryDate: { $gte: start, $lte: end },
      bookingStatus: 4,
    };

    applyReportOriginCities(query, fromCity);
    if (req.user.role !== "staff" && (toCity && toCity !== "all")) query.toCity = toCity;
    if (pickUpBranch && pickUpBranch !== "all") query.pickUpBranch = pickUpBranch;
    if (dropBranch && dropBranch !== "all") query.dropBranch = dropBranch;
    scopeDeliveryReport(query, req.user);

    const options = getReportPagination(req);
    const match = Booking.find(query).cast(Booking);
    const typeFilter = /^paid$|^topay$|^credit$|^foc$/i;
    const [stockReport, groups] = await Promise.all([
      Booking.find({ $and: [match, { bookingType: typeFilter }] }).sort({ _id: 1 })
        .skip(options.skip).limit(options.limit)
        .select('lrNumber deliveryEmployee grandTotal fromCity pickUpBranchname senderName bookingType receiverName packages.packageType packages.quantity')
        .lean(),
      Booking.aggregate([{ $match: match }, { $group: {
        _id: { $toLower: { $ifNull: ['$bookingType', ''] } },
        count: { $sum: 1 },
        packages: { $sum: { $sum: '$packages.quantity' } },
        freight: { $sum: { $sum: '$packages.totalPrice' } },
        gst: { $sum: '$parcelGstAmount' },
        otherCharges: { $sum: { $add: [
          { $ifNull: ['$serviceCharges', 0] }, { $ifNull: ['$hamaliCharges', 0] }, { $ifNull: ['$doorPickupCharges', 0] },
        ] } },
        doorDeliveryCharges: { $sum: '$doorDeliveryCharges' },
        netAmount: { $sum: '$grandTotal' },
      } }]),
    ]);
    if (!groups.length) {
      return sendEmptyReport(req, res, {
        success: false,
        message: "No stock found for the given criteria",
      });
    }

    const summary = {
      totalPackages: 0, totalFreight: 0, totalGST: 0,
      totalOtherCharges: 0, totalDeliveryCharges: 0, totalNetAmount: 0,
    };
    const labels = new Map([['paid', 'Paid'], ['topay', 'ToPay'], ['credit', 'Credit'], ['foc', 'FOC']]);

    const bookingTypeSummary = {
      Paid: {
        freight: 0,
        gst: 0,
        otherCharges: 0,
        doorDeliveryCharges: 0,
        credit: 0,
        netAmount: 0,
      },
      ToPay: {
        freight: 0,
        gst: 0,
        otherCharges: 0,
        doorDeliveryCharges: 0,
        credit: 0,
        netAmount: 0,
      },
      Credit: {
        freight: 0,
        gst: 0,
        otherCharges: 0,
        doorDeliveryCharges: 0,
        credit: 0,
        netAmount: 0,
      },
      FOC: { freight: 0, gst: 0, otherCharges: 0, doorDeliveryCharges: 0, credit: 0, netAmount: 0 },
    };

    let totalRecords = 0;
    for (const group of groups) {
      summary.totalPackages += group.packages;
      summary.totalFreight += group.freight;
      summary.totalGST += group.gst;
      summary.totalOtherCharges += group.otherCharges;
      summary.totalDeliveryCharges += group.doorDeliveryCharges;
      summary.totalNetAmount += group.netAmount;
      const label = labels.get(group._id);
      if (!label) continue;
      totalRecords += group.count;
      const { freight, gst, otherCharges, doorDeliveryCharges, netAmount } = group;
      bookingTypeSummary[label] = { freight, gst, otherCharges, doorDeliveryCharges, credit: label === 'Credit' ? netAmount : 0, netAmount };
    }

    const updatedDeliveries = stockReport.map((delivery, index) => {
        const {
          lrNumber,
          deliveryEmployee,
          grandTotal = 0,
          fromCity,
          pickUpBranchname,
          senderName,
          bookingType,
          receiverName,
          packages = [],
        } = delivery;

        const pkgCount = packages.reduce(
          (sum, pkg) => sum + (pkg.quantity || 0),
          0
        );
        const parcelItems = packages
          .map((pkg) => `${pkg.quantity || 0}-${pkg.packageType || ""}`)
          .join(", ");

        return {
          SrNo: options.skip + index + 1,
          WBNo: lrNumber,
          SourceSubregion: `${fromCity} (${pickUpBranchname})`,
          ReceivedBy: deliveryEmployee,
          Consigner: senderName,
          Consignee: receiverName,
          WBType: labels.get(bookingType.toLowerCase()),
          ParcelItem: parcelItems,
          Pkgs: pkgCount,
          Amount: grandTotal,
        };
    });

    return sendReportPage(res, {
      success: true,
      message: "Delivered stock report generated successfully",
      data: {
        deliveries: updatedDeliveries,
        summary: { ...summary, bookingTypeSummary },
      },
    }, paginationMetadata(options, totalRecords, updatedDeliveries.length));
  } catch (error) {
    console.error("Error in deliveredStockReport:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

const pendingDispatchStockReport = async (req, res) => {
  try {
    const companyId = req.user?.companyId;
    if (!companyId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized: Company ID missing",
      });
    }

    const { fromCity, toCity, pickUpBranch, fromDate, toDate } = req.body;

    if (!fromDate || !toDate) {
      return res.status(400).json({
        success: false,
        message: "Both fromDate and toDate are required.",
      });
    }

    // Helper to capitalize first letter
    const capitalize = (str) => str.charAt(0).toUpperCase() + str.slice(1);

    // Date range filter
    const start = reportDayStart(fromDate);
    const end = reportDayEnd(toDate);

    // Base query with companyId and date range
    let query = {
      companyId,
      bookingDate: { $gte: start, $lte: end },
      bookingStatus: 0,
      fulfilment: { $ne: 'external' },
      confirmationStatus: { $nin: ['pending', 'failed'] },
    };

    applyReportOriginCities(query, fromCity);
    if (req.user.role === "staff") {
      scopeDeliveryReport(query, req.user);
    } else {
      if (req.user.role !== "staff" && (toCity && toCity !== "all")) query.toCity = toCity;
      if (pickUpBranch && pickUpBranch !== "all") query.pickUpBranch = pickUpBranch;
    }

    const match = Booking.find(query).cast(Booking);
    const options = getReportPagination(req);
    const [dispatchReport, groups] = await Promise.all([
      Booking.find(match).sort({ _id: 1 }).skip(options.skip).limit(options.limit)
        .select('lrNumber totalPackages receiptNo bookingDate pickUpBranchname toCity senderName receiverMobile bookingType receiverName grandTotal').lean(),
      Booking.aggregate([{ $match: match }, { $group: {
        _id: { $toLower: { $ifNull: ['$bookingType', 'other'] } },
        count: { $sum: 1 },
        packages: { $sum: '$totalPackages' },
        weight: { $sum: { $sum: '$packages.weight' } },
        amount: { $sum: '$grandTotal' },
      } }]),
    ]);
    const totalRecords = groups.reduce((total, group) => total + group.count, 0);
    if (!totalRecords) {
      return sendEmptyReport(req, res, {
        success: false,
        message: "No parcels pending dispatch found for the selected filters",
      });
    }

    const bookings = dispatchReport.map(item => {
      const bookingType = (item.bookingType || "other").toLowerCase();
      return {
        wbNo: item.lrNumber,
        pkgs: item.totalPackages || 0,
        destination: item.toCity,
        sender: item.senderName,
        receiver: item.receiverName,
        receiverNo: item.receiverMobile,
        wbType: capitalize(bookingType),
        amount: item.grandTotal || 0,
        source: item.pickUpBranchname,
        receiptNo: item.receiptNo || "-",
        bookingDate: item.bookingDate,
        days: Math.max(
          0,
          Math.floor(
            (new Date() - new Date(item.bookingDate)) / (1000 * 60 * 60 * 24)
          )
        ),
      };
    });
    const summary = Object.fromEntries(['foc', 'paid', 'toPay', 'credit', 'freeSample', 'other'].map(type => [
      type, { noa: 0, totalLR: 0, actualWeight: 0, chargeWeight: 0, totalAmount: 0 },
    ]));
    for (const group of groups) {
      const type = { topay: 'toPay', freesample: 'freeSample' }[group._id] || group._id;
      const row = Object.hasOwn(summary, type) ? summary[type] : summary.other;
      row.noa += group.count;
      row.totalLR += group.count;
      row.actualWeight += group.weight;
      row.totalAmount += group.amount;
    }

    return sendReportPage(res, {
      bookings,
      summary,
      allTotalPackages: groups.reduce((total, group) => total + group.packages, 0),
      allTotalWeight: groups.reduce((total, group) => total + group.weight, 0),
      totalGrandTotalAmount: groups.reduce((total, group) => total + group.amount, 0),
    }, paginationMetadata(options, totalRecords, bookings.length));
  } catch (error) {
    console.error("Error in pendingDispatchStockReport:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

const dispatchedMemoReport = async (req, res) => {
  try {
    const companyId = req.user?.companyId;
    if (!companyId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized: Company ID missing",
      });
    }

    const {
      fromDate,
      toDate,
      fromCity,
      toCity,
      pickUpBranch,
      dropBranch,
      vehicalNumber, // confirm spelling or use vehicleNumber
      bookingStatus,
    } = req.body;

    if (!fromDate || !toDate) {
      return res.status(400).json({
        success: false,
        message: "fromDate and toDate are required",
      });
    }

    const start = reportDayStart(fromDate);

    const end = reportDayEnd(toDate);

    // Build base query with companyId and booking date range
    const query = {
      companyId,
      bookingDate: { $gte: start, $lte: end },
    };

    // Handle bookingStatus - treat 0 or false explicitly
    if (
      bookingStatus !== undefined &&
      bookingStatus !== null &&
      bookingStatus !== ""
    ) {
      query.bookingStatus = bookingStatus;
    } else {
      query.bookingStatus = 1; // Default status if none provided
    }

    if (fromCity && fromCity !== "all") query.fromCity = fromCity;
    if (toCity && toCity !== "all") query.toCity = toCity;
    if (pickUpBranch && pickUpBranch !== "all")
      query.pickUpBranch = pickUpBranch;
    if (dropBranch && dropBranch !== "all") query.dropBranch = dropBranch;
    if (vehicalNumber && vehicalNumber !== "all")
      query.vehicalNumber = vehicalNumber;

    if (req.user.role === "staff") {
      query.pickUpBranch = bookingBranchCondition(req.user);
    }

    const types = ['paid', 'toPay', 'credit'];
    const normalizeType = { $let: {
      vars: { type: { $toLower: { $ifNull: ['$bookingType', ''] } } },
      in: { $cond: [{ $in: ['$$type', ['topay', 'to pay']] }, 'toPay', '$$type'] },
    } };
    const match = Booking.find(query).cast(Booking);
    const options = getReportPagination(req);
    const [stockReport, groups] = await Promise.all([
      Booking.aggregate([
        { $match: match },
        { $set: { reportOrder: { $indexOfArray: [types, normalizeType] } } },
        { $match: { reportOrder: { $gte: 0 } } },
        { $sort: { reportOrder: 1, _id: 1 } },
        { $skip: options.skip }, { $limit: options.limit },
        { $project: {
          grnNo: 1, lrNumber: 1, vehicalNumber: 1, toCity: 1, serviceCharges: 1, hamaliCharges: 1,
          serviceCharge: 1, hamaliCharge: 1, grandTotal: 1, senderName: 1, receiverName: 1, senderMobile: 1,
          loadingDate: 1, bookingDate: 1, bookingType: 1, 'packages.packageType': 1, 'packages.quantity': 1,
          totalPackages: 1, parcelGstAmount: 1, reportOrder: 1,
        } },
      ]),
      Booking.aggregate([
        { $match: match }, { $sort: { _id: 1 } },
        { $group: {
          _id: { type: normalizeType, city: { $cond: [{ $in: ['$toCity', ['', null]] }, 'Unknown', { $ifNull: ['$toCity', 'Unknown'] }] } },
          firstId: { $first: '$_id' },
          count: { $sum: 1 },
          quantity: { $sum: { $cond: [{ $in: [{ $ifNull: ['$totalPackages', 0] }, [0, null]] }, 1, '$totalPackages'] } },
          amount: { $sum: '$grandTotal' },
          service: { $sum: { $ifNull: ['$serviceCharges', '$serviceCharge', 0] } },
          hamali: { $sum: { $ifNull: ['$hamaliCharges', '$hamaliCharge', 0] } },
        } },
        { $sort: { firstId: 1 } },
      ]),
    ]);

    // Totals by booking type
    const totals = {
      paid: { grandTotal: 0, serviceCharge: 0, hamaliCharge: 0 },
      toPay: { grandTotal: 0, serviceCharge: 0, hamaliCharge: 0 },
      credit: { grandTotal: 0, serviceCharge: 0, hamaliCharge: 0 },
    };

    const groupedData = {
      paid: [],
      toPay: [],
      credit: [],
    };

    const cityWise = new Map();

    for (const item of stockReport) {
      const type = types[item.reportOrder];
      delete item.reportOrder;
      item.serviceCharge = Number(item.serviceCharges ?? item.serviceCharge) || 0;
      item.hamaliCharge = Number(item.hamaliCharges ?? item.hamaliCharge) || 0;
      groupedData[type].push(item);
    }
    let totalRecords = 0;
    for (const { _id: { type, city }, count, quantity, amount, service, hamali } of groups) {
      if (!cityWise.has(city)) {
        cityWise.set(city, {
          paidQty: 0,
          paidAmount: 0,
          toPayQty: 0,
          toPayAmount: 0,
          creditQty: 0,
          creditAmount: 0,
        });
      }
      if (!types.includes(type)) continue;
      totalRecords += count;
      totals[type].grandTotal += amount;
      totals[type].serviceCharge += service;
      totals[type].hamaliCharge += hamali;
      const cityTotals = cityWise.get(city);
      cityTotals[type + 'Qty'] += quantity;
      cityTotals[type + 'Amount'] += amount;
    }

    const cityWiseArray = [...cityWise].map(
      ([city, values], index) => ({
        srNo: index + 1,
        cityName: city,
        paidQty: values.paidQty,
        paidAmount: values.paidAmount,
        toPayQty: values.toPayQty,
        toPayAmount: values.toPayAmount,
        creditForQty: values.creditQty,
        creditForAmount: values.creditAmount,
      })
    );

    return sendReportPage(res, {
      success: true,
      message: "Dispatched memo report generated successfully",
      data: groupedData,
      totalPaid: totals.paid,
      totalToPay: totals.toPay,
      totalCredit: totals.credit,
      cityWiseDetails: cityWiseArray,
    }, paginationMetadata(options, totalRecords, stockReport.length));
  } catch (error) {
    console.error("Error in dispatchedMemoReport:", error);
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
      error: error.message,
    });
  }
};

const parcelIncomingLuggagesReport = async (req, res) => {
  let databasePagination;
  const report = payload => sendReportPage(res, payload, databasePagination);
  try {
    const companyId = req.user?.companyId;
    if (!companyId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized: Company ID missing",
      });
    }

    const { fromDate, toDate, fromCity, toCity, pickUpBranch, dropBranch } =
      req.body;

    if (!fromDate || !toDate) {
      return res.status(400).json({
        success: false,
        message: "fromDate and toDate are required",
      });
    }

    const start = reportDayStart(fromDate);

    const end = reportDayEnd(toDate);

    const query = {
      companyId, // ensure filtering by company
      $or: [
        { loadingDate: { $gte: start, $lte: end } },
        { loadingDate: null, bookingDate: { $gte: start, $lte: end } },
      ],
      bookingStatus: 1,
    };

    if (req.user.role !== "staff") {
      if (fromCity && fromCity !== "all") query.fromCity = fromCity;
      if (toCity && toCity !== "all") query.toCity = toCity;
      if (pickUpBranch && pickUpBranch !== "all") query.pickUpBranch = pickUpBranch;
      if (dropBranch && dropBranch !== "all") query.dropBranch = dropBranch;
    }
    scopeDeliveryReport(query, req.user);

    const page = await queryReportPage(Booking.find(query).sort({ _id: 1 })
      .select(
        "grnNo lrNumber fromCity toCity pickUpBranchname dropBranchname  deliveryEmployee senderName senderMobile vehicalNumber loadingDate bookingDate bookingType receiverName receiverMobile packages.packageType packages.quantity grandTotal"
      )
      .lean(), req, {"totalGrandTotal":"$grandTotal","totalQuantity":{"$sum":"$packages.quantity"}});
    const stockReport = page.rows;
    databasePagination = page.pagination;

    if (page.totals.totalRecords === 0) {
      return sendEmptyReport(req, res, {
        success: false,
        message: "No stock found for the given criteria",
      });
    }

    const totalGrandTotal = page.totals.totalGrandTotal;

    const totalQuantity = page.totals.totalQuantity;

    return report({
      success: true,
      data: stockReport,
      totalGrandTotal,
      totalQuantity,
    });
  } catch (error) {
    console.error("Error in parcelIncomingLuggagesReport:", error);
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
      error: error.message,
    });
  }
};

const getBookingByGrnOrLrNumber = async (req, res) => {
  try {
    const companyId = req.user?.companyId;
    if (!companyId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized: Company ID missing",
      });
    }

    const { grnlrn } = req.body;

    if (!grnlrn || typeof grnlrn !== "string") {
      return res.status(400).json({
        success: false,
        message:
          "Please provide grnlrn (grnNo or lrNumber) as a string in the request body",
      });
    }

    const orConditions = [];

    if (/^\d+$/.test(grnlrn)) {
      orConditions.push({ grnNo: parseInt(grnlrn, 10) });
    }
    orConditions.push({ lrNumber: grnlrn });

    const baseQuery = { companyId, $or: orConditions };

    const [booking, parcelLoading, parcelUnloading] = await Promise.all([
      Booking.findOne(baseQuery).lean(),
      ParcelLoading.findOne(baseQuery).lean(),
      ParcelUnloading.findOne(baseQuery).lean(),
    ]);

    // Resolve historical blank names from the recorded operation branch.
    if (booking) {
      for (const [field, code] of [
        ['loadingBranchname', parcelLoading?.fromBranch],
        ['unloadingBranchname', parcelUnloading?.unloadBranch || parcelUnloading?.branch],
      ]) {
        if (!booking[field] && code) {
          const branch = await Branch.findOne({ companyId, branchUniqueId: code }).lean();
          booking[field] = branch?.name || code;
        }
      }
    }

    return res.status(200).json({
      success: true,
      booking: booking || {},
      parcelLoading: parcelLoading || {},
      parcelUnloading: parcelUnloading || {},
    });
  } catch (error) {
    console.error("Error fetching data:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

// dashborad reports

const getAllBookingsAbove700 = async (req, res) => {
  try {
    const companyId = req.user?.companyId;
    if (!companyId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized: Company ID missing",
      });
    }

    // Find bookings with grandTotal > 700 and matching companyId
    const bookings = await Booking.find({
      companyId,
      grandTotal: { $gt: 700 },
    }).lean();

    if (bookings.length === 0) {
      return res.status(404).json({
        success: false,
        message: "No bookings found with grandTotal above 700",
      });
    }

    return res.status(200).json({
      success: true,
      data: bookings,
    });
  } catch (error) {
    console.error("Error fetching bookings above 700:", error);
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
      error: error.message,
    });
  }
};

const salesSummaryByBranchWise = async (req, res) => {
  const report = payload => sendReport(req, res, payload, 'salesSummaryByBranchWise');
  try {
    const companyId = req.user?.companyId;
    if (!companyId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized: Company ID missing",
      });
    }

    const { date } = req.body;

    if (!date) {
      return res.status(400).json({
        success: false,
        message: "Date is required in request body.",
      });
    }

    // Validate and parse date (dd-mm-yyyy)
    const dateParts = date.split("-");
    if (dateParts.length !== 3) {
      return res.status(400).json({
        success: false,
        message: "Date must be in dd-mm-yyyy format.",
      });
    }
    const [day, month, year] = dateParts;
    const start = reportDayStart(`${year}-${month}-${day}`);
    const end = reportDayEnd(`${year}-${month}-${day}`);

    const bookings = await Booking.aggregate([
      {
        $match: {
          companyId: new mongoose.Types.ObjectId(companyId),
          bookingDate: { $gte: start, $lte: end },
        },
      },
      {
        $group: {
          _id: "$pickUpBranch",
          credit: {
            $sum: {
              $cond: [{ $eq: [{ $toLower: "$bookingType" }, "credit"] }, 1, 0],
            },
          },
          toPay: {
            $sum: {
              $cond: [{ $eq: [{ $toLower: "$bookingType" }, "topay"] }, 1, 0],
            },
          },
          paid: {
            $sum: {
              $cond: [{ $eq: [{ $toLower: "$bookingType" }, "paid"] }, 1, 0],
            },
          },
          CLR: {
            $sum: {
              $cond: [{ $eq: [{ $toLower: "$bookingType" }, "clr"] }, 1, 0],
            },
          },
          FOC: {
            $sum: {
              $cond: [{ $eq: [{ $toLower: "$bookingType" }, "foc"] }, 1, 0],
            },
          },
          totalBookings: { $sum: 1 },
        },
      },
      {
        $lookup: {
          from: "branches",
          localField: "_id",
          foreignField: "branchUniqueId",
          pipeline: [{ $match: { companyId: new mongoose.Types.ObjectId(companyId) } }],
          as: "branchDetails",
        },
      },
      {
        $unwind: {
          path: "$branchDetails",
          preserveNullAndEmptyArrays: true,
        },
      },
      {
        $project: {
          _id: 1,
          credit: 1,
          toPay: 1,
          paid: 1,
          CLR: 1,
          FOC: 1,
          totalBookings: 1,
          pickUpBranchName: {
            $ifNull: ["$branchDetails.name", "No branch"],
          },
        },
      },
    ]);

    if (bookings.length === 0) {
      return report({
        success: true,
        message: "No bookings found for the given date.",
        data: [],
      });
    }

    return report(bookings);
  } catch (err) {
    console.error("Error fetching branch-wise bookings:", err);
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

const collectionSummaryReport = async (req, res) => {
  const report = payload => sendReport(req, res, payload, 'collectionSummaryReport');
  try {
    const companyId = req.user?.companyId;
    if (!companyId) {
      return res
        .status(401)
        .json({ success: false, message: "Unauthorized: Company ID missing" });
    }

    const { selectedDate } = req.body;

    if (!selectedDate) {
      return res.status(400).json({
        success: false,
        message: "selectedDate is required in request body",
      });
    }

    const startDate = reportDayStart(selectedDate);
    const endDate = reportDayEnd(selectedDate);

    const summary = await Booking.aggregate([
      {
        $match: {
          companyId: new mongoose.Types.ObjectId(companyId),
          bookingDate: { $gte: startDate, $lte: endDate },
          bookingType: { $in: ["paid", "toPay"] }, // Only 'paid' and 'toPay'
        },
      },
      {
        $group: {
          _id: "$bookingType",
          totalBookings: { $sum: 1 },
        },
      },
      {
        $project: {
          bookingType: "$_id",
          totalBookings: 1,
          _id: 0,
        },
      },
    ]);

    const bookingTypes = ["paid", "toPay"];
    bookingTypes.forEach((type) => {
      if (!summary.find((item) => item.bookingType === type)) {
        summary.push({ bookingType: type, totalBookings: 0 });
      }
    });

    const totalBookingsForDay = summary.reduce(
      (acc, item) => acc + item.totalBookings,
      0
    );

    report({
      summary,
      totalBookingsForDay,
    });
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({ success: false, message: "Error fetching booking summary" });
  }
};

const branchAccount = async (req, res) => {
  const report = payload => sendReport(req, res, payload, 'branchAccount');
  try {
    const companyId = req.user?.companyId;

    // Check for valid company ID
    if (!companyId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized: Company ID missing",
      });
    }

    const { date } = req.body;

    // Base match object with company filter
    const matchStage = { companyId: new mongoose.Types.ObjectId(companyId) };

    // If date is provided, apply bookingDate filter
    if (date) {
      const [day, month, year] = date.split("-");

      // Validate date format
      if (!day || !month || !year) {
        return res.status(400).json({
          success: false,
          message: "Invalid date format, expected DD-MM-YYYY",
        });
      }

      const start = reportDayStart(`${year}-${month}-${day}`);
      const end = reportDayEnd(`${year}-${month}-${day}`);

      matchStage.bookingDate = { $gte: start, $lte: end };
    }

    // Aggregate branch-wise booking totals
    const result = await Booking.aggregate([
      { $match: matchStage },
      {
        $group: {
          _id: {
            pickUpBranch: "$pickUpBranch",
            pickUpBranchname: "$pickUpBranchname",
          },
          grandTotal: { $sum: "$grandTotal" },
        },
      },
      {
        $project: {
          _id: 0,
          pickUpBranch: "$_id.pickUpBranch",
          pickUpBranchname: "$_id.pickUpBranchname",
          grandTotal: 1,
        },
      },
    ]);

    // Calculate overall total
    const totalAmount = result.reduce((sum, item) => sum + item.grandTotal, 0);

    report({
      branchwise: result,
      totalAmount,
    });
  } catch (error) {
    console.error("Error fetching branch totals:", error);
    res.status(500).json({
      success: false,
      message: "Error fetching branch totals",
      error: error.message,
    });
  }
};

const acPartyAccount = async (req, res) => {
  const report = payload => sendReport(req, res, payload, 'acPartyAccount');
  try {
    const companyId = req.user?.companyId;
    if (!companyId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized: Company ID missing",
      });
    }

    const { date } = req.body;

    if (!date) {
      return res.status(400).json({
        success: false,
        message: "Date is required in request body.",
      });
    }

    const [day, month, year] = date.split("-");
    if (!day || !month || !year) {
      return res.status(400).json({
        success: false,
        message: "Invalid date format. Expected DD-MM-YYYY.",
      });
    }

    const start = reportDayStart(`${year}-${month}-${day}`);
    const end = reportDayEnd(`${year}-${month}-${day}`);

    // Step 1: Get senderNames from Booking filtered by companyId & date
    const bookings = await Booking.aggregate([
      {
        $match: {
          companyId: new mongoose.Types.ObjectId(companyId),
          bookingDate: { $gte: start, $lte: end },
        },
      },
      {
        $group: {
          _id: "$senderName",
          grandTotal: { $sum: "$grandTotal" },
        },
      },
      {
        $project: {
          _id: 0,
          senderName: "$_id",
          grandTotal: 1,
        },
      },
    ]);

    if (bookings.length === 0) {
      return sendEmptyReport(req, res, {
        success: true,
        message: "No bookings found for the given date.",
      });
    }

    // Step 2: Get valid senderNames from CFMaster (optionally filter by companyId)
    const creditParties = await CreditParty.find(
      { companyId }, // Optional: only if CFMaster has companyId field
      { name: 1, _id: 0 }
    );
    const validSenderNames = new Set(creditParties.map((cf) => cf.name));

    // Step 3: Filter bookings by valid senderNames from CFMaster
    const filtered = bookings.filter((b) =>
      validSenderNames.has(b.senderName)
    );

    if (filtered.length === 0) {
      return sendEmptyReport(req, res, {
        success: true,
        message: "No bookings match a credit party for this date.",
      });
    }

    // Step 4: Calculate total amount
    const totalAmount = filtered.reduce(
      (sum, item) => sum + item.grandTotal,
      0
    );

    return report({
      parties: filtered,
      totalAmount,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: "Server error while processing party accounts.",
    });
  }
};

const statusWiseSummary = async (req, res) => {
  const report = payload => sendReport(req, res, payload, 'statusWiseSummary');
  try {
    const companyId = req.user?.companyId;
    if (!companyId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized: Company ID missing",
      });
    }

    const result = await Booking.aggregate([
      {
        $match: { companyId: new mongoose.Types.ObjectId(companyId) },
      },
      {
        $group: {
          _id: "$pickUpBranchname",
          booking: {
            $sum: { $cond: [{ $eq: ["$bookingStatus", 0] }, 1, 0] },
          },
          loading: {
            $sum: { $cond: [{ $eq: ["$bookingStatus", 1] }, 1, 0] },
          },
          unloading: {
            $sum: { $cond: [{ $eq: ["$bookingStatus", 2] }, 1, 0] },
          },
          missing: {
            $sum: { $cond: [{ $eq: ["$bookingStatus", 3] }, 1, 0] },
          },
          delivered: {
            $sum: { $cond: [{ $eq: ["$bookingStatus", 4] }, 1, 0] },
          },
          cancelled: {
            $sum: { $cond: [{ $eq: ["$bookingStatus", 5] }, 1, 0] },
          },
          total: { $sum: 1 },
        },
      },
      {
        $project: {
          _id: 0,
          branch: "$_id",
          booking: 1,
          loading: 1,
          unloading: 1,
          missing: 1,
          delivered: 1,
          cancelled: 1,
          total: 1,
        },
      },
    ]);

    if (result.length === 0) {
      return sendEmptyReport(req, res, {
        success: true,
        message: "No booking statuses found.",
        branchwiseStatus: [],
      });
    }

    return report({
      branchwiseStatus: result,
    });
  } catch (error) {
    console.error("Error in getBranchwiseBookingStatus:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error while fetching booking status.",
    });
  }
};

const getTotalByBranchAndDate = async (req, res) => {
  try {
    const companyId = req.user?.companyId;
    const branchId = req.user?.branchId;

    if (!companyId || !branchId) {
      return res
        .status(401)
        .json({ message: "Unauthorized: Company ID or Branch ID missing" });
    }

    // Use current date
    const now = new Date();
    const startDate = new Date(now.setHours(0, 0, 0, 0));
    const endDate = new Date(now.setHours(23, 59, 59, 999));

    const matchStage = {
      companyId: new mongoose.Types.ObjectId(companyId),
      bookingDate: { $gte: startDate, $lte: endDate },
      pickUpBranch: branchId,
    };

    const bookings = await Booking.aggregate([
      { $match: matchStage },
      {
        $group: {
          _id: "$pickUpBranch",
          totalAmount: { $sum: "$grandTotal" },
          totalBookings: { $sum: 1 },
        },
      },
    ]);

    if (!bookings.length) {
      return res
        .status(404)
        .json({ message: "No bookings found for today at this branch" });
    }

    return res.status(200).json({ bookings });
  } catch (error) {
    console.error("Error in getTotalByBranchAndDate:", error);
    return res
      .status(500)
      .json({ message: "Server error", error: error.message });
  }
};

// const getTotalByBranchAndDate = async (req, res) => {
//   try {
//     const companyId = req.user?.companyId;
//     console.log(req.user)
//     if (!companyId) {
//       return res.status(401).json({ message: "Unauthorized: Company ID missing" });
//     }

//     const { bookingDate, pickupBranch } = req.body;

//     if (!bookingDate || !pickupBranch) {
//       return res.status(400).json({ message: "bookingDate and pickupBranch are  required" });
//     }

//     // Convert to date object & build 00:00 to 23:59 UTC range
//     const date = new Date(bookingDate);
//     const startDate = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate(), 0, 0, 0));
//     const endDate = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate() + 1, 0, 0, 0));

//     const matchStage = {
//       companyId: new mongoose.Types.ObjectId(companyId),
//       bookingDate: {
//         $gte: startDate,
//         $lt: endDate,
//       },
//     };

//     if (pickupBranch) {
//       matchStage.pickUpBranch = req.user.branchId;
//     }

//     const bookings = await Booking.aggregate([
//       { $match: matchStage },
//       {
//         $group: {
//           _id: "$pickUpBranch",
//           total: { $sum: "$grandTotal" },
//           count: { $sum: 1 },
//         },
//       },
//     ]);

//     if (bookings.length === 0) {
//       return res.status(404).json({ message: "No bookings found for this date" });
//     }

//     return res.status(200).json({ bookings });
//   } catch (error) {
//     console.error("Error getting totals:", error);
//     return res.status(500).json({ message: "Server error" });
//   }
// };

export default {
  createBooking,
  getAllBookings,
  getBookingByGrnNo,
  deleteBookings,
  updateBookings,
  getBookingadminUniqueId,
  updateGRNBookings,
  getBookinglrNumber,
  updateAllGrnNumbers,
  getBookingsfromCityTotoCity,
  getAllBookingsPages,
  getBookingsByAnyField,
  markParcelAsMissing,
  //users data
  getUserByMobile,
  getAllUsers,
  getUsersBySearch,
  deleteUserByPhone,

  getCreditBookings,
  toDayBookings,
  // unReceivedBookings,

  deliveryBooking,
  deliveryReport,
  getAllDeliveries,
  cancelBooking,
  updateDelivery,
  // Reports

  parcelBookingReports,
  allParcelBookingReport,
  parcelReportSerialNo,
  parcelCancelReport,
  parcelBookingSummaryReport,
  parcelBookingMobileNumber,
  regularCustomerBooking,

  branchWiseCollectionReport,
  collectionforSummaryReport,
  collectionReportToPay,
  allCollectionReport,
  bookingTypeWiseCollection,

  parcelBranchConsolidatedReport,
  consolidatedReportBranch,
  parcelBranchWiseGSTReport,
  senderReceiverGSTReport,
  pendingDeliveryStockReport,
  parcelStatusDateDifferenceReport,
  pendingDeliveryLuggageReport,
  parcelReceivedStockReport,
  deliveredStockReport,
  pendingDispatchStockReport,
  dispatchedMemoReport,
  parcelIncomingLuggagesReport,
  getBookingByGrnOrLrNumber,

  // dashboard reports
  getAllBookingsAbove700,
  salesSummaryByBranchWise,
  collectionSummaryReport,
  branchAccount,
  acPartyAccount,
  statusWiseSummary,
  getTotalByBranchAndDate,
};
