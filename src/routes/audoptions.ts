import { Router } from "express";
import { authenticate, requireRole } from "../middleware/auth";
import { createAdoption, listAdoptions, updateAdoption } from "../controllers/adoptionController";
const router = Router();

router.post("/", authenticate, requireRole("organization"), createAdoption);
router.get("/", authenticate, listAdoptions);
router.put("/:id", authenticate, updateAdoption);

export default router;
