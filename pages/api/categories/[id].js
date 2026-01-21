import { PrismaClient } from "@prisma/client";
import { verify } from "jsonwebtoken";

const prisma = new PrismaClient();
const JWT_SECRET = process.env.JWT_SECRET;

function generateSlug(name) {
  return name
    .toLowerCase()
    .replace(/[^a-zA-Z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export default async function handler(req, res) {
  const { id } = req.query;
  const lang = req.query.lang || "en"; // Default to English

  if (req.method === "GET") {
    try {
      const category = await prisma.category.findUnique({
        where: { id },
        include: {
          posts: {
            select: {
              id: true,
              title_en: true,
              title_id: true,
              slug_en: true,
              slug_id: true,
              thumbnail: true,
              createdAt: true,
            },
          },
          _count: {
            select: { posts: true },
          },
        },
      });

      if (!category) {
        return res.status(404).json({ error: "Category not found" });
      }

      res.status(200).json(category);
    } catch (error) {
      console.error("Error fetching category:", error);
      res.status(500).json({ error: "Failed to fetch category" });
    }
  } else if (req.method === "PUT") {
    const token = req.cookies.auth_token;
    try {
      const session = token ? verify(token, JWT_SECRET) : null;
      if (!session) {
        return res.status(401).json({ error: "Unauthorized" });
      }

      const { name_en, name_id, slug_en, slug_id } = req.body;
      if (!name_en || !name_id) {
        return res.status(400).json({
          error: "Both English and Indonesian names are required",
        });
      }

      // Use provided slugs if they exist, otherwise generate them
      const finalSlugEn = slug_en || generateSlug(name_en);
      const finalSlugId = slug_id || generateSlug(name_id);

      const category = await prisma.category.update({
        where: { id },
        data: {
          name_en,
          name_id,
          slug_en: finalSlugEn,
          slug_id: finalSlugId,
        },
      });

      res.status(200).json(category);
    } catch (error) {
      console.error("Error updating category:", error);
      res.status(500).json({ error: "Failed to update category" });
    }
  } else if (req.method === "DELETE") {
    const token = req.cookies.auth_token;
    try {
      const session = token ? verify(token, JWT_SECRET) : null;
      if (!session) {
        return res.status(401).json({ error: "Unauthorized" });
      }

      await prisma.category.delete({
        where: { id },
      });

      res.status(204).end();
    } catch (error) {
      console.error("Error deleting category:", error);
      res.status(500).json({ error: "Failed to delete category" });
    }
  } else {
    res.setHeader("Allow", ["GET", "PUT", "DELETE"]);
    res.status(405).json({ error: `Method ${req.method} not allowed` });
  }
}
