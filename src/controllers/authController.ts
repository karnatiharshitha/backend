import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt";
import { sign } from "../utils/jwt";
import { validationResult } from "express-validator";

const prisma = new PrismaClient();

export async function register(req: Request, res: Response) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  const { email, password, role = "buyer", name } = req.body;
  const hashed = await bcrypt.hash(password, 10);
  try {
    const user = await prisma.user.create({
      data: { email, password: hashed, role, name }
    });
    const token = sign({ id: user.id, role: user.role });
    res.json({ token, user: { id: user.id, email: user.email, role: user.role } });
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function login(req: Request, res: Response) {
  const { email, password } = req.body;
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) return res.status(400).json({ error: "Invalid credentials" });
  const match = await bcrypt.compare(password, user.password);
  if (!match) return res.status(400).json({ error: "Invalid credentials" });
  const token = sign({ id: user.id, role: user.role });
  res.json({ token, user: { id: user.id, email: user.email, role: user.role } });
}

export async function me(req: any, res: Response) {
  const user = req.user;
  res.json({ user: { id: user.id, email: user.email, role: user.role, name: user.name } });
}
