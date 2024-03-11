import express from "express";

import { test, updateUser } from '../controller/user.controller.js';
import { validateUser } from "../utils/validateUser.js";

const router = express.Router();

router.get("/test", test);
router.post("/update/:id", validateUser, updateUser);

export default router;
