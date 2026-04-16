import { PrismaClient } from '@generated/prisma';
import { PrismaPg } from '@prisma/adapter-pg';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL || 'postgresql://user:password@localhost:5432/nuxtapp' })
});

async function main() {
  const hashedPassword = await bcrypt.hash('Admin123', 10);
  
  const admin = await prisma.user.upsert({
    where: { email: 'admin@example.ru' },
    update: {},
    create: {
      email: 'admin@example.ru',
      password_hash: hashedPassword,
      role: 'ADMIN',
    },
  });
  
  console.log('Seed completed. Admin user created:', admin.email);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });