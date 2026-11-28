
import express from "express";
import protect from "../middleware/authMiddleware.js";

import {
  getOrders,
  updateOrderStatus,
  markCashCollected,
  getDailyReport,
  downloadDailyExcel
} from "../controllers/adminOrderController.js";

const router = express.Router();

router.use(protect);

router.get("/", getOrders);

router.get("/reports/daily", getDailyReport);
router.get("/reports/daily/excel", downloadDailyExcel);

router.patch("/:id/status", updateOrderStatus);
router.patch("/:id/collect-cash", markCashCollected);

export default router;
