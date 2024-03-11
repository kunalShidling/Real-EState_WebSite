import express from "express";

import { test, updateUser,getUserListings } from '../controller/user.controller.js';
import { validateUser } from "../utils/validateUser.js";

const router = express.Router();

router.get("/test", test);
router.post("/update/:id", validateUser, updateUser);
router.get('/listings/:id', validateUser, getUserListings)
// router.get('/:id', validateUser, getUser)

export default router;
