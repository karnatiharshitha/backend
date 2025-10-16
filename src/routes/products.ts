import { Router } from "express";
import { getProducts, getProduct, createProduct, updateProduct, deleteProduct } from "../controllers/productController";
import { authenticate, requireRole } from "../middleware/auth";
const router = Router();

router.get("/", getProducts);
router.get("/:id", getProduct);
router.post("/", authenticate, requireRole("farmer"), createProduct);
router.put("/:id", authenticate, requireRole("farmer"), updateProduct);
router.delete("/:id", authenticate, requireRole("farmer"), deleteProduct);

export default router;
