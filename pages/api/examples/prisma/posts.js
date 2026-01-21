// Example blog-ready routes using Prisma (optional)
export default async function handler(req, res) {
  if (!process.env.DATABASE_URL) {
    return res.status(200).json({
      status: 'disabled',
      message: 'Prisma is disabled. Set DATABASE_URL to enable.',
      hint: 'Create .env.local with DATABASE_URL and run `npm run db:push`',
    });
  }

  const { default: prisma } = await import('../../../../utils/prisma');
  if (!prisma) return res.status(200).json({ status: 'disabled' });

  try {
    switch (req.method) {
      case 'GET': {
        const posts = await prisma.post.findMany({
          where: { published: true },
          orderBy: { createdAt: 'desc' },
          include: {
            author: { select: { id: true, name: true, email: true } },
            category: { select: { id: true, name: true, slug: true } },
          },
        });
        return res.status(200).json({ status: 'ok', data: posts });
      }
      case 'POST': {
        const { title, slug, excerpt, content, categorySlug } = req.body || {};
        if (!title || !slug) {
          return res.status(400).json({ status: 'error', message: 'title and slug are required' });
        }

        const category = categorySlug
          ? await prisma.category.upsert({
              where: { slug: categorySlug },
              update: {},
              create: { name: categorySlug.replace(/[-_]/g, ' '), slug: categorySlug },
            })
          : null;

        const post = await prisma.post.create({
          data: {
            title,
            slug,
            excerpt: excerpt || null,
            content: content || null,
            published: false,
            categoryId: category?.id || null,
          },
        });
        return res.status(201).json({ status: 'ok', data: post });
      }
      default:
        res.setHeader('Allow', ['GET', 'POST']);
        return res.status(405).end(`Method ${req.method} Not Allowed`);
    }
  } catch (err) {
    return res.status(500).json({ status: 'error', message: err.message });
  } finally {
    await (await import('../../../../utils/prisma')).default?.$disconnect?.();
  }
}
