import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";
import fs from "fs";
const prisma = new PrismaClient();

export async function handleVoiceUpload(req: any, res: Response) {
  // file saved locally
  const file = req.file;
  if (!file) return res.status(400).json({ error: "No file" });

  // stub: in production, call speech-to-text + translate API.
  const transcript = ""; // stub empty
  const translated = ""; // stub

  // save message DB record (optional)
  const msg = await prisma.message.create({
    data: {
      conversation: req.body.conversation || ${req.user.id}-${req.body.receiverId},
      senderId: req.user.id,
      receiverId: req.body.receiverId,
      audioUrl: /uploads/${file.filename},
      transcript,
    }
  });

  res.json({ msg, audioUrl: /uploads/${file.filename}, transcript, translated });
}