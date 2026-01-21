/* eslint-disable no-console */
const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

async function main() {
  if (!process.env.DATABASE_URL) {
    console.log('DATABASE_URL not set. Skipping seed.');
    return;
  }

  const prisma = new PrismaClient();
  try {
    // Create admin user
    const hashedPassword = await bcrypt.hash('admin123', 10);
    const adminUser = await prisma.user.upsert({
      where: { email: 'admin@rizku-konsultan.com' },
      update: { 
        name: 'Admin User',
        password: hashedPassword,
        role: 'admin'
      },
      create: { 
        email: 'admin@rizku-konsultan.com', 
        name: 'Admin User',
        password: hashedPassword,
        role: 'admin'
      },
    });

    // Create category
    const category = await prisma.category.upsert({
      where: { slug: 'berita' },
      update: { name: 'Berita' },
      create: { slug: 'berita', name: 'Berita' },
    });

    const now = new Date();
    await prisma.post.upsert({
      where: { slug: 'selamat-datang-di-blog-rizku-konsultan' },
      update: {
        title: 'Selamat Datang di Blog Rizku Konsultan',
        excerpt: 'Blog resmi Rizku Konsultan - Partner andalan untuk perizinan Air dan Tambang.',
        content: 'Kami siap membantu Anda dalam mengurus perizinan air dan tambang dengan profesional dan terpercaya.',
        description: 'Blog Rizku Konsultan - informasi perizinan air dan tambang',
        published: true,
        authorId: adminUser.id,
        updatedAt: now,
      },
      create: {
        slug: 'selamat-datang-di-blog-rizku-konsultan',
        title: 'Selamat Datang di Blog Rizku Konsultan',
        excerpt: 'Blog resmi Rizku Konsultan - Partner andalan untuk perizinan Air dan Tambang.',
        content: 'Kami siap membantu Anda dalam mengurus perizinan air dan tambang dengan profesional dan terpercaya.',
        description: 'Blog Rizku Konsultan - informasi perizinan air dan tambang',
        published: true,
        authorId: adminUser.id,
        createdAt: now,
        updatedAt: now,
      },
    });

    console.log('Seed completed.');
    console.log('Admin user: admin@rizku-konsultan.com / admin123');
  } catch (e) {
    console.error('Seed error:', e);
    process.exitCode = 1;
  } finally {
    await prisma.$disconnect();
  }
}

main();
