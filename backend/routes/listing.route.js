import express from "express";
import {
  createListing,
  updateListing,
  getListings,
  getListing,
  deleteListing,
} from "../controller/listing.controller.js";
import { validateUser } from "../utils/validateUser.js";

const router = express.Router();

router.post("/create", validateUser, createListing);
router.post("/update/:id", validateUser, updateListing);
router.delete('/delete/:id', validateUser, deleteListing);
router.get("/get/:id", getListing);
router.get("/get", getListings);
export default router;
