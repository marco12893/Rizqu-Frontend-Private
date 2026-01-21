import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export default async function handler(req, res) {
  const { slug } = req.query;

  if (req.method === "GET") {
    try {
      const category = await prisma.category.findFirst({
        where: {
          OR: [{ slug_id: slug }, { slug_en: slug }],
        },
        include: {
          posts: {
            orderBy: {
              createdAt: "desc",
            },
            include: {
              categories: true,
            },
          },
        },
      });

      if (!category) {
        return res.status(404).json({ error: "Category not found" });
      }

      res.status(200).json(category);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch category" });
    }
  } else {
    res.setHeader("Allow", ["GET"]);
    res.status(405).json({ error: `Method ${req.method} not allowed` });
  }
}
