import express from 'express';
import creditPartyChargeController from '../controllers/credit-party-charge.controller.js';
import auth from "../middleware/auth.middleware.js";

const router = express.Router();

router.post('/', auth, creditPartyChargeController.createCreditPartyCharge);
router.get('/', auth, creditPartyChargeController.getAllCreditPartyCharges);
router.get('/:agentName', auth, creditPartyChargeController.getCreditPartyChargeByAgentName);
router.patch('/:id', auth, creditPartyChargeController.updateCreditPartyCharge);
router.delete('/:id', auth, creditPartyChargeController.deleteCreditPartyCharge);

export default router;
