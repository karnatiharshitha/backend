import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export async function postReview(req: any, res: Response) {
  const buyerId = req.user.id;
  const { farmerId } = req.params;
  const { rating, text } = req.body;
  const review = await prisma.review.create({
    data: { farmerId, buyerId, rating: Number(rating), text }
  });
  res.json(review);
}

export async function getReviews(req: Request, res: Response) {
  const { farmerId } = req.params;
  const reviews = await prisma.review.findMany({ where: { farmerId }, include: { buyer: true } });
  res.json(reviews);
}
