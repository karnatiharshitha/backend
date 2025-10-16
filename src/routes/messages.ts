import { Router } from "express";
import { authenticate } from "../middleware/auth";
import { listMessages, createMessage } from "../controllers/messageController";
const router = Router();

router.get("/conversation/:conversation", authenticate, listMessages);
router.post("/", authenticate, createMessage);

export default router;