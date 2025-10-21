import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const email = "admin@example.com";
  const plainPassword = "Admin@123"; // change if you want
  const hashed = await bcrypt.hash(plainPassword, 10);

  await prisma.user.upsert({
    where: { email },
    update: { role: "admin", password: hashed },
    create: {
      email,
      name: "Admin",
      role: "admin",
      password: hashed,
    },
  });

  console.log(`✅ Admin user created: ${email} / ${plainPassword}`);
}

main()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
