
import express from "express";
import { trackOrder } from "../controllers/trackingController.js";

const router = express.Router();

router.post("/", trackOrder);

export default router;
