import { Router } from "express";
import { getAdmin } from "../controller/admin.controllers.js";

const router = Router();

router.get("/", getAdmin);

export default router;