import { writableFields } from "../utils/update-fields.js";
import CreditParty from '../models/credit-party.model.js';
import { escapeRegex } from '../utils/api-error.js';
import { hasPermission } from '../services/roles.js';

function visibleCreditParties(user, filter) {
  const query = CreditParty.find({ ...filter, companyId: user.companyId });
  if (!hasPermission(user, 'accounts')) {
    query.select('name city state country phone address gst senderName senderMobile receiverName receiverMobile isActive isPostPaid');
  }
  return query;
}

// Create a new master record
const createCreditParty = async (req, res) => {
  try {
    const companyId = req.user?.companyId;
    if (!companyId) {
      return res.status(401).json({ success: false, message: "Unauthorized: companyId missing" });
    }

    const {
      gst,
      country,
      state,
      city,
      code,
      name,
      email,
      phone,
      address,
      isActive,
      isPostPaid,
      isAgent,
      isAllowNegativeBooking,
      PAN,
      accountNo,
      ifscCode,
      tanNo,
      creditDaysLimit,
      exDate,
      partyAccountEmail,
      transportEmail,
      executiveName,
      senderName,
      senderMobile,
      receiverName,
      receiverMobile
    } = req.body;

    const creditParty = new CreditParty({
      companyId,  // add companyId here
      gst,
      country,
      state,
      city,
      code,
      name,
      email,
      phone,
      address,
      isActive,
      isPostPaid,
      isAgent,
      isAllowNegativeBooking,
      PAN,
      accountNo,
      ifscCode,
      tanNo,
      creditDaysLimit,
      exDate,
      partyAccountEmail,
      transportEmail,
      executiveName,
      senderName,
      senderMobile,
      receiverName,
      receiverMobile
    });

    await creditParty.save();

    res.status(201).json({ message: 'Credit party created successfully', data: creditParty });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
};

// Get all credit parties for the company
const listCreditParties = async (req, res) => {
  try {
    const companyId = req.user?.companyId;
    if (!companyId) return res.status(401).json({ success: false, message: "Unauthorized" });

    const { query } = req.query;
    if (query !== undefined && (typeof query !== 'string' || query.length > 100)) {
      return res.status(400).json({ success: false, message: 'Invalid credit party search' });
    }
    const name = query?.trim();
    const parties = await visibleCreditParties(req.user, name ? {
      name: { $regex: escapeRegex(name), $options: 'i' },
    } : {});
    res.status(200).json({ success: true, data: parties });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get credit parties by name for the company (or similar text search)
const searchCreditPartiesByName = async (req, res) => {
  try {
    const companyId = req.user?.companyId;
    if (!companyId) return res.status(401).json({ success: false, message: "Unauthorized" });

    const { name } = req.params;

    if (!name.trim() || name.length > 100) {
      return res.status(400).json({ success: false, message: 'Invalid credit party search' });
    }
    const masters = await visibleCreditParties(req.user, { name: { $regex: escapeRegex(name.trim()), $options: 'i' } });

    if (masters.length === 0) {
      return res.status(404).json({ success: false, message: 'No credit parties found for this name' });
    }

    res.status(200).json({ success: true, data: masters });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server Error', error: error.message });
  }
};

// Update a master record by ID for the company
const updateCreditParty = async (req, res) => {
  try {
    const companyId = req.user?.companyId;
    if (!companyId) return res.status(401).json({ success: false, message: "Unauthorized" });

    const updatedCreditParty = await CreditParty.findOneAndUpdate(
      { _id: req.params.id, companyId },
      { $set: writableFields(req.body) },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!updatedCreditParty) {
      return res.status(404).json({ success: false, message: 'Credit party not found' });
    }

    res.status(200).json({ success: true, message: 'Credit party updated successfully', data: updatedCreditParty });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Delete a master record by ID for the company
const deleteCreditParty = async (req, res) => {
  try {
    const companyId = req.user?.companyId;
    if (!companyId) return res.status(401).json({ success: false, message: "Unauthorized" });

    const deletedCreditParty = await CreditParty.findOneAndDelete({ _id: req.params.id, companyId });

    if (!deletedCreditParty) {
      return res.status(404).json({ success: false, message: 'Credit party not found' });
    }

    res.status(200).json({ success: true, message: 'Credit party deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get credit parties by city for the company
const getCreditPartiesByCity = async (req, res) => {
  try {
    const companyId = req.user?.companyId;
    if (!companyId) return res.status(401).json({ success: false, message: "Unauthorized" });

    const { city } = req.params;

    const masters = await visibleCreditParties(req.user, { city });

    if (masters.length === 0) {
      return res.status(404).json({ message: "City not found in data!" });
    }

    res.status(200).json(masters);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export default {
  createCreditParty,
  listCreditParties,
  searchCreditPartiesByName,
  updateCreditParty,
  deleteCreditParty,
  getCreditPartiesByCity
};
