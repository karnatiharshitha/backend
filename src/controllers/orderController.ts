import { Request, Response } from "express";
import { PrismaClient, OrderStatus } from "@prisma/client";
const prisma = new PrismaClient();

export async function createOrder(req: any, res: Response) {
  const buyerId = req.user.id;
  const { farmerId, items, address } = req.body; // items = [{ productId, quantity }]
  if (!items || items.length === 0) return res.status(400).json({ error: "No items" });

  // compute totals
  let total = 0;
  const orderItemsData: any[] = [];
  for (const it of items) {
    const product = await prisma.product.findUnique({ where: { id: it.productId } });
    if (!product) return res.status(400).json({ error: "Product not found" });
    if (product.stock < it.quantity) return res.status(400).json({ error: Insufficient stock for ${product.name} });
    total += product.priceCents * it.quantity;
    orderItemsData.push({ productId: product.id, quantity: it.quantity, unitPrice: product.priceCents });
  }

  const order = await prisma.order.create({
    data: {
      buyerId,
      farmerId,
      totalCents: total,
      address,
      items: { create: orderItemsData }
    },
    include: { items: true }
  });

  // reduce stock
  for (const it of items) {
    await prisma.product.update({ where: { id: it.productId }, data: { stock: { decrement: it.quantity } } });
  }

  res.json(order);
}

export async function getOrder(req: any, res: Response) {
  const { id } = req.params;
  const order = await prisma.order.findUnique({ where: { id }, include: { items: true } });
  if (!order) return res.status(404).json({ error: "Not found" });
  res.json(order);
}

export async function updateOrderStatus(req: any, res: Response) {
  const { id } = req.params;
  const { status } = req.body;
  if (!status) return res.status(400).json({ error: "No status" });
  const order = await prisma.order.update({ where: { id }, data: { status } });
  res.json(order);
}
