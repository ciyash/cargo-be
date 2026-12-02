import express from 'express';
import creditPartyController from '../controllers/credit-party.controller.js';
import auth from "../middleware/auth.middleware.js";
const router = express.Router();

router.post('/', auth, creditPartyController.createCreditParty);
router.get('/', auth, creditPartyController.listCreditParties);
router.get('/search/:name', auth, creditPartyController.searchCreditPartiesByName);
router.patch('/:id', auth, creditPartyController.updateCreditParty);
router.delete('/:id', auth, creditPartyController.deleteCreditParty);
router.get("/city/:city", auth, creditPartyController.getCreditPartiesByCity);

export default router;
