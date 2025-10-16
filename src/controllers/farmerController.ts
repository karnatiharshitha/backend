import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";
import fs from "fs";
const prisma = new PrismaClient();

export async function listFarmers(req: Request, res: Response) {
  const farmers = await prisma.farmer.findMany({ include: { products: true, reviews: true } });
  res.json(farmers);
}

export async function getFarmer(req: Request, res: Response) {
  const { id } = req.params;
  const farmer = await prisma.farmer.findUnique({ where: { id }, include: { products: true, reviews: true } });
  if (!farmer) return res.status(404).json({ error: "Not found" });
  res.json(farmer);
}

export async function createOrUpdateFarmer(req: any, res: Response) {
  const userId = req.user.id;
  const body = req.body;
  let farmer = await prisma.farmer.findUnique({ where: { userId } });
  if (!farmer) {
    farmer = await prisma.farmer.create({
      data: {
        userId,
        bio: body.bio,
        address: body.address,
        latitude: body.latitude ? Number(body.latitude) : undefined,
        longitude: body.longitude ? Number(body.longitude) : undefined,
        contact_phone: body.contact_phone,
        contact_email: body.contact_email,
        delivery_radius_m: body.delivery_radius_m ? Number(body.delivery_radius_m) : undefined,
        availability: body.availability ? JSON.parse(body.availability) : undefined
      }
    });
  } else {
    farmer = await prisma.farmer.update({
      where: { id: farmer.id },
      data: {
        bio: body.bio,
        address: body.address,
        latitude: body.latitude ? Number(body.latitude) : farmer.latitude,
        longitude: body.longitude ? Number(body.longitude) : farmer.longitude,
        contact_phone: body.contact_phone || farmer.contact_phone,
        contact_email: body.contact_email || farmer.contact_email,
        delivery_radius_m: body.delivery_radius_m ? Number(body.delivery_radius_m) : farmer.delivery_radius_m,
        availability: body.availability ? JSON.parse(body.availability) : farmer.availability
      }
    });
  }
  res.json(farmer);
}

export async function uploadMedia(req: any, res: Response) {
  const { id } = req.params;
  const farmer = await prisma.farmer.findUnique({ where: { id } });
  if (!farmer) return res.status(404).json({ error: "Farmer not found" });
  const files = req.files as Express.Multer.File[];
  const urls = files.map(f => /uploads/${f.filename});
  const updated = await prisma.farmer.update({
    where: { id },
    data: {
      images: { push: urls.filter(u => u.match(/\.(jpg|jpeg|png|gif)$/i)) },
      videos: { push: urls.filter(u => u.match(/\.(mp4|mov|webm)$/i)) }
    }
  });
  res.json(updated);
}

export async function verifyFarmer(req: any, res: Response) {
  const { id } = req.params;
  const updated = await prisma.farmer.update({ where: { id }, data: { verified: true } });
  res.json(updated);
}
