
import express from "express";
import { createOrder } from "../controllers/orderController.js";
import { getCustomerOrders } from "../controllers/orderController.js";
const router = express.Router();

router.post("/", createOrder);
router.post("/my-orders", getCustomerOrders);

export default router;
