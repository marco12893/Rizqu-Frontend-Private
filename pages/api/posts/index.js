import { verify } from "jsonwebtoken";
import { PrismaClient } from "@prisma/client";

// PrismaClient is attached to the `global` object in development to prevent
// exhausting your database connection limit.
const globalForPrisma = global;

// Validate environment variables
if (!process.env.DATABASE_URL) {
  console.error('DATABASE_URL environment variable is not set');
}

if (!process.env.JWT_SECRET) {
  console.error('JWT_SECRET environment variable is not set');
}

let prisma;
try {
  prisma = globalForPrisma.prisma || new PrismaClient();
  if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;
} catch (error) {
  console.error('Failed to initialize Prisma client:', error);
  throw error;
}

const JWT_SECRET = process.env.JWT_SECRET;

function generateSlug(title) {
  return title
    .toLowerCase()
    .replace(/[^a-zA-Z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export default async function handler(req, res) {
  // Set CORS headers
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  res.setHeader('Access-Control-Allow-Origin', process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000');

  // Handle preflight request
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  const token = req.cookies.auth_token;
  const lang = req.query.lang || "en"; // Default to English

  try {
    const session = token ? verify(token, JWT_SECRET) : null;

    if (req.method === "GET") {
      const page = parseInt(req.query.page) || 1;
      const limit = parseInt(req.query.limit) || 10;
      const skip = (page - 1) * limit;
      const category = req.query.category;

      // Build where clause for category filtering
      const where = category ? {
        categories: {
          some: {
            slug: category
          }
        }
      } : {};

      // Get total posts count with category filter
      const totalPosts = await prisma.post.count({
        where
      });

      const posts = await prisma.post.findMany({
        where,
        orderBy: {
          createdAt: "desc",
        },
        include: {
          categories: true,
        },
        skip,
        take: limit,
      });

      res.status(200).json({
        posts: posts,
        pagination: {
          currentPage: page,
          totalPages: Math.ceil(totalPosts / limit),
          totalPosts,
          hasMore: page < Math.ceil(totalPosts / limit),
        },
      });
    } else if (req.method === "POST") {
      if (!session) {
        return res.status(401).json({ error: "Unauthorized" });
      }

      const {
        title,
        content,
        description,
        thumbnail,
        categoryIds,
        published = false,
      } = req.body;

      if (!title || !content) {
        return res.status(400).json({
          error: "Title and content are required",
        });
      }

      try {
        const slug = generateSlug(title);

        const postData = {
          title,
          content,
          description,
          thumbnail,
          slug,
          published,
          authorId: session.userId, // Use authenticated user as author
          // Only include categories if categoryIds exists and is not empty
          ...(categoryIds?.length > 0 && {
            categories: {
              connect: categoryIds.map((id) => ({ id })),
            },
          }),
        };

        const post = await prisma.post.create({
          data: postData,
          include: {
            categories: true,
          },
        });

        res.status(201).json(post);
      } catch (error) {
        console.error("Error creating post:", error);
        res.status(500).json({
          error: "Failed to create post",
          details: error.message,
          name: error.name,
          code: error.code,
        });
      }
    } else {
      res.setHeader("Allow", ["GET", "POST"]);
      res.status(405).json({ error: `Method ${req.method} not allowed` });
    }
  } catch (error) {
    console.error("API error:", error);
    if (error.name === 'JsonWebTokenError' || error.name === 'TokenExpiredError') {
      return res.status(401).json({ error: "Unauthorized", details: error.message });
    }
    if (error.name === 'PrismaClientInitializationError') {
      console.error('Database connection error:', error);
      return res.status(500).json({ error: "Database connection error", details: error.message });
    }
    if (error.name === 'PrismaClientKnownRequestError') {
      console.error('Database query error:', error);
      return res.status(500).json({ error: "Database query error", details: error.message });
    }
    return res.status(500).json({ error: "Internal server error", details: error.message });
  } finally {
    await prisma.$disconnect();
  }
}
