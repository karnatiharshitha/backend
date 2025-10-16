import { Router } from "express";
import { authenticate } from "../middleware/auth";
import { postReview, getReviews } from "../controllers/reviewController";
const router = Router();

router.post("/:farmerId", authenticate, postReview);
router.get("/:farmerId", getReviews);

export default router;