import { Router } from "express";
import { authenticate, requireRole } from "../middleware/auth";
import { createOrUpdateFarmer, listFarmers, getFarmer, uploadMedia, verifyFarmer } from "../controllers/farmerController";
import { upload } from "../middleware/upload";

const router = Router();

router.get("/", listFarmers);
router.get("/:id", getFarmer);
router.post("/", authenticate, requireRole("farmer"), createOrUpdateFarmer);
router.post("/:id/media", authenticate, requireRole("farmer"), upload.array("media", 10), uploadMedia);
router.post("/:id/verify", authenticate, requireRole("admin"), verifyFarmer);

export default router;
