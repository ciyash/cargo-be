import CreditParty from "../models/credit-party.model.js";
import { writableFields } from "../utils/update-fields.js";
import CreditPartyCharge from '../models/credit-party-charge.model.js';
import mongoose from 'mongoose';

const creditPartyExists = (id, companyId) =>
  mongoose.isObjectIdOrHexString(id) && CreditParty.exists({ _id: id, companyId });

const createCreditPartyCharge = async (req, res) => {
  try {
    const companyId = req.user?.companyId;
    if (!companyId) return res.status(401).json({ success: false, message: 'Unauthorized: companyId missing' });

    const {
      agentName,
      chargeName,
      fromCity,
      toCity,
      charge,
      modeOnPrice,
      itemName,
      dispatchType,
      isActive
    } = req.body;

    if (!await creditPartyExists(agentName, companyId)) return res.status(400).json({ message: 'Select a credit party from this company' });
    const newCharge = new CreditPartyCharge({
      companyId,  // add companyId here
      agentName,
      chargeName,
      fromCity,
      toCity,
      charge,
      modeOnPrice,
      itemName,
      dispatchType,
      isActive
    });

    const savedCharge = await newCharge.save();
    res.status(201).json({ success: true, data: savedCharge });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};

// Get all extra charges for the company
const getAllCreditPartyCharges = async (req, res) => {
  try {
    const companyId = req.user?.companyId;
    if (!companyId) return res.status(401).json({ success: false, message: 'Unauthorized' });

    const charges = await CreditPartyCharge.find({ companyId });
    res.status(200).json({ success: true, data: charges });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Get extra charge(s) by agentName for the company
const getCreditPartyChargeByAgentName = async (req, res) => {
  try {
    const companyId = req.user?.companyId;
    if (!companyId) return res.status(401).json({ success: false, message: 'Unauthorized' });

    const { agentName } = req.params;
    if (!mongoose.isObjectIdOrHexString(agentName)) {
      return res.status(400).json({ success: false, message: 'Invalid credit party ID' });
    }

    const charges = await CreditPartyCharge.find({ companyId, agentName });

    if (!charges || charges.length === 0) {
      return res.status(404).json({ success: false, message: 'Charge not found' });
    }
    res.status(200).json({ success: true, data: charges });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Update an extra charge by ID for the company
const updateCreditPartyCharge = async (req, res) => {
  try {
    const companyId = req.user?.companyId;
    if (!companyId) return res.status(401).json({ success: false, message: 'Unauthorized' });

    const updates = writableFields(req.body);
    if (Object.hasOwn(updates, 'agentName') && !await creditPartyExists(updates.agentName, companyId)) {
      return res.status(400).json({ success: false, message: 'Select a credit party from this company' });
    }
    const updatedCharge = await CreditPartyCharge.findOneAndUpdate(
      { _id: req.params.id, companyId },
      { $set: updates },
      { new: true, runValidators: true }
    );

    if (!updatedCharge) {
      return res.status(404).json({ success: false, message: 'Charge not found' });
    }
    res.status(200).json({ success: true, data: updatedCharge });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};

// Delete an extra charge by ID for the company
const deleteCreditPartyCharge = async (req, res) => {
  try {
    const companyId = req.user?.companyId;
    if (!companyId) return res.status(401).json({ success: false, message: 'Unauthorized' });

    const deleted = await CreditPartyCharge.findOneAndDelete({ _id: req.params.id, companyId });

    if (!deleted) {
      return res.status(404).json({ success: false, message: 'Charge not found' });
    }
    res.status(200).json({ success: true, message: 'Charge deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export default {
  createCreditPartyCharge,
  getAllCreditPartyCharges,
  getCreditPartyChargeByAgentName,
  updateCreditPartyCharge,
  deleteCreditPartyCharge,
};
