import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export async function getProducts(req: Request, res: Response) {
  const products = await prisma.product.findMany({ include: { farmer: true } });
  res.json(products);
}

export async function getProduct(req: Request, res: Response) {
  const { id } = req.params;
  const product = await prisma.product.findUnique({ where: { id } });
  if (!product) return res.status(404).json({ error: "Not found" });
  res.json(product);
}

export async function createProduct(req: any, res: Response) {
  const userId = req.user.id;
  const farmer = await prisma.farmer.findUnique({ where: { userId } });
  if (!farmer) return res.status(400).json({ error: "No farmer profile" });
  const body = req.body;
  const product = await prisma.product.create({
    data: {
      farmerId: farmer.id,
      name: body.name,
      description: body.description || null,
      unit: body.unit || "kg",
      priceCents: Math.round(Number(body.price) * 100),
      stock: Number(body.stock || 0),
      harvestDate: body.harvestDate ? new Date(body.harvestDate) : undefined,
      organic: body.organic === "true" || body.organic === true
    }
  });
  res.json(product);
}

export async function updateProduct(req: any, res: Response) {
  const { id } = req.params;
  const body = req.body;
  const product = await prisma.product.update({
    where: { id },
    data: {
      name: body.name,
      description: body.description,
      unit: body.unit,
      priceCents: body.price ? Math.round(Number(body.price) * 100) : undefined,
      stock: body.stock ? Number(body.stock) : undefined,
      organic: body.organic !== undefined ? body.organic === "true" || body.organic === true : undefined
    }
  });
  res.json(product);
}

export async function deleteProduct(req: Request, res: Response) {
  const { id } = req.params;
  await prisma.product.delete({ where: { id } });
  res.json({ ok: true });
}
