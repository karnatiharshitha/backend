import { Router } from "express";
import { authenticate } from "../middleware/auth";
import { upload } from "../middleware/upload";
import { handleVoiceUpload } from "../controllers/voiceController";

const router = Router();

router.post("/", authenticate, upload.single("audio"), handleVoiceUpload);

export default router;
