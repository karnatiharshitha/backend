import { Router } from "express";
import { authenticate } from "../middleware/auth";
import { createOrder, getOrder, updateOrderStatus } from "../controllers/orderController";
const router = Router();

router.post("/", authenticate, createOrder);
router.get("/:id", authenticate, getOrder);
router.put("/:id/status", authenticate, updateOrderStatus);

export default router;
