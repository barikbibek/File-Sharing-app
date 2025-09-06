import { Router } from "express";
import { getQRCode } from "../controllers/qrController.js";

const router = Router();

router.get("/", getQRCode);

export default router;
