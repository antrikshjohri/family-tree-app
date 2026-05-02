const { PrismaClient } = require('@prisma/client');
const url = process.env.DATABASE_URL || "file:./dev.db";
const prisma = new PrismaClient({ datasourceUrl: url });

async function test() {
  try {
    const user = await prisma.user.findFirst();
    console.log(user);
  } catch (e) {
    console.error(e);
  }
}
test();
