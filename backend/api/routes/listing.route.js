import express from 'express';
import { createListing ,updateListing,getListing} from '../controller/listing.controller.js';
import { validateUser } from '../utils/validateUser.js'

const router = express.Router();

router.post('/create', validateUser, createListing);
router.post('/update/:id', validateUser, updateListing);
router.get('/get/:id', getListing);

export default router;
