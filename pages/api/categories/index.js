import { PrismaClient } from "@prisma/client";
import { verify } from "jsonwebtoken";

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

function generateSlug(name) {
  return name
    .toLowerCase()
    .replace(/[^a-zA-Z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export default async function handler(req, res) {
  // Set CORS headers
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  res.setHeader('Access-Control-Allow-Origin', process.env.NEXT_PUBLIC_SITE_URL || 'https://rizkukonsultan.com');

  // Handle preflight request
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method === "GET") {
    try {
      const lang = req.query.lang || "en"; // Default to English
      const categories = await prisma.category.findMany({
        select: {
          id: true,
          name: true,
          slug: true,
          _count: {
            select: { posts: true },
          },
        },
      });

      res.status(200).json({ categories });
    } catch (error) {
      console.error("Error fetching categories:", error);
      if (error.name === 'PrismaClientInitializationError') {
        return res.status(500).json({ error: "Database connection error", details: error.message });
      }
      if (error.name === 'PrismaClientKnownRequestError') {
        return res.status(500).json({ error: "Database query error", details: error.message });
      }
      res.status(500).json({ error: "Failed to fetch categories", details: error.message });
    }
  } else if (req.method === "POST") {
    // Verify admin authentication
    const token = req.cookies.auth_token;
    try {
      const session = token ? verify(token, JWT_SECRET) : null;
      if (!session) {
        return res.status(401).json({ error: "Unauthorized" });
      }

      const {
        name,
        slug: custom_slug,
      } = req.body;
      if (!name) {
        return res.status(400).json({
          error: "Category name is required",
        });
      }

      // Use custom slug if provided, otherwise generate from name
      const slug = custom_slug || generateSlug(name);

      const category = await prisma.category.create({
        data: {
          name,
          slug,
        },
      });

      res.status(201).json(category);
    } catch (error) {
      console.error("Error creating category:", error);
      if (error.name === 'PrismaClientInitializationError') {
        return res.status(500).json({ error: "Database connection error", details: error.message });
      }
      if (error.name === 'PrismaClientKnownRequestError') {
        return res.status(500).json({ error: "Database query error", details: error.message });
      }
      res.status(500).json({ error: "Failed to create category", details: error.message });
    }
  } else {
    res.setHeader("Allow", ["GET", "POST", "OPTIONS"]);
    res.status(405).json({ error: `Method ${req.method} not allowed` });
  }

  // Always disconnect Prisma client
  await prisma.$disconnect();
}
