// Example endpoint to show Prisma status (optional)
export default async function handler(req, res) {
  if (!process.env.DATABASE_URL) {
    return res.status(200).json({ status: 'disabled', message: 'Prisma is disabled. Set DATABASE_URL to enable.' });
  }

  // Lazy import to avoid bundling when not needed
  const { default: prisma } = await import('../../../../utils/prisma');

  if (!prisma) {
    return res.status(200).json({ status: 'disabled', message: 'Prisma client not initialized.' });
  }

  try {
    await prisma.$connect();
    return res.status(200).json({ status: 'enabled' });
  } catch (err) {
    return res.status(500).json({ status: 'error', message: err.message });
  } finally {
    // In serverless, avoid keeping connections open
    await prisma?.$disconnect?.();
  }
}
