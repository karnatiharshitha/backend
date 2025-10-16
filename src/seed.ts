import { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt";
const prisma = new PrismaClient();

async function main() {
  await prisma.user.deleteMany();
  await prisma.farmer.deleteMany();
  await prisma.product.deleteMany();

  const pass = await bcrypt.hash("password", 10);

  const farmerUser = await prisma.user.create({ data: { email: "farmer1@example.com", password: pass, role: "farmer", name: "Raju Farmer" } });
  const buyerUser = await prisma.user.create({ data: { email: "buyer1@example.com", password: pass, role: "buyer", name: "Priya Buyer" } });
  const orgUser = await prisma.user.create({ data: { email: "org1@example.com", password: pass, role: "organization", name: "GreenOrg" } });

  const farmer = await prisma.farmer.create({
    data: {
      userId: farmerUser.id,
      bio: "Small organic farm",
      address: "Village Road",
      contact_phone: "9999999999",
      contact_email: "farmer1@example.com",
      verified: true,
      delivery_radius_m: 10000
    }
  });

  await prisma.product.createMany({
    data: [
      { farmerId: farmer.id, name: "Tomato", description: "Fresh", unit: "kg", priceCents: 100, stock: 50, organic: true },
      { farmerId: farmer.id, name: "Spinach", description: "Leafy", unit: "bunch", priceCents: 50, stock: 30, organic: true }
    ]
  });

  console.log("Seeded DB with sample users and products. farmer1@example.com / password");
}
main().catch(e => { console.error(e); process.exit(1); }).finally(() => prisma.$disconnect());
