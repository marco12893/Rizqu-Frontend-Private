// Singleton Prisma client for Next.js (hot-reload safe)
import { PrismaClient } from '@prisma/client';

// Lazy, env-guarded Prisma client to keep template optional
let prisma = null;

if (process.env.DATABASE_URL) {
  const globalForPrisma = globalThis;
  prisma = globalForPrisma.__prisma__ ||
    new PrismaClient({
      log: process.env.NODE_ENV === 'development' ? ['warn', 'error'] : ['error'],
    });

  if (process.env.NODE_ENV !== 'production') {
    globalForPrisma.__prisma__ = prisma;
  }
}

export default prisma;
