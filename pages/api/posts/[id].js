import { PrismaClient } from "@prisma/client";
import { verify } from "jsonwebtoken";

const prisma = new PrismaClient();
const JWT_SECRET = process.env.JWT_SECRET;

function generateSlug(title) {
  return title
    .toLowerCase()
    .replace(/[^a-zA-Z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export default async function handler(req, res) {
  const { id } = req.query;
  const lang = req.query.lang || "en"; // Default to English

  if (!id) {
    return res.status(400).json({
      success: false,
      error: "Invalid post ID",
    });
  }

  const postId = id;

  if (req.method === "GET") {
    try {
      const post = await prisma.post.findUnique({
        where: { id: postId },
        include: {
          categories: true,
        },
      });

      if (!post) {
        return res.status(404).json({
          success: false,
          error: "Post not found",
        });
      }

      return res.status(200).json({
        success: true,
        data: post,
      });
    } catch (error) {
      console.error("Error fetching post:", error);
      return res.status(500).json({
        success: false,
        error: "Error fetching post",
      });
    }
  } else if (req.method === "PUT") {
    const token = req.cookies.auth_token;
    const session = token ? verify(token, JWT_SECRET) : null;
    if (!session) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    const {
      title,
      content,
      description,
      thumbnail,
      categoryIds,
      published,
    } = req.body;
    try {
      const slug = generateSlug(title);

      const updatedPost = await prisma.post.update({
        where: { id: postId },
        data: {
          title,
          content,
          description,
          thumbnail,
          slug,
          published,
          updatedAt: new Date(),
          // Only include categories if categoryIds exists and is not empty
          ...(categoryIds?.length > 0 && {
            categories: {
              set: categoryIds.map((id) => ({ id })),
            },
          }),
        },
        include: {
          categories: true,
        },
      });

      res.status(200).json(updatedPost);
    } catch (error) {
      res.status(500).json({ error: "Failed to update post", details: error.message });
    }
  } else if (req.method === "DELETE") {
    try {
      await prisma.post.delete({
        where: { id: postId },
      });
      res.status(200).json({ message: "Post berhasil dihapus" });
    } catch (error) {
      res.status(500).json({ error: "Gagal menghapus post" });
    }
  } else {
    res.setHeader("Allow", ["GET", "PUT", "DELETE"]);
    res.status(405).json({ error: `Method ${req.method} not allowed` });
  }
}
