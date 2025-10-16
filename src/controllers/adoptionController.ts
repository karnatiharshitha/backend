import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export async function createAdoption(req: any, res: Response) {
  const orgId = req.user.id;
  const { farmerId, startDate, endDate, quotaDesc } = req.body;
  const adoption = await prisma.adoption.create({
    data: {
      farmerId,
      organizationId: orgId,
      startDate: new Date(startDate),
      endDate: new Date(endDate),
      quotaDesc
    }
  });
  res.json(adoption);
}

export async function listAdoptions(req: any, res: Response) {
  const adoptions = await prisma.adoption.findMany();
  res.json(adoptions);
}

export async function updateAdoption(req: any, res: Response) {
  const { id } = req.params;
  const { status } = req.body;
  const updated = await prisma.adoption.update({ where: { id }, data: { status } });
  res.json(updated);
}