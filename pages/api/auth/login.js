import { sign } from "jsonwebtoken";
import { serialize } from "cookie";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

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

export default async function handler(req, res) {
  // Set CORS headers
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  res.setHeader('Access-Control-Allow-Origin', process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000');

  // Handle preflight request
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method not allowed", method: req.method });
  }

  const { email, password } = req.body;

  // Validate JWT_SECRET
  if (!JWT_SECRET) {
    console.error("Missing JWT_SECRET environment variable");
    return res.status(500).json({ message: "Server configuration error" });
  }

  try {
    // Find user by email
    const user = await prisma.user.findUnique({
      where: { email },
    });

    // Check if user exists and verify password
    if (user && (await bcrypt.compare(password, user.password))) {
      const token = sign(
        {
          userId: user.id,
          email: user.email,
          role: user.role,
        },
        JWT_SECRET,
        { expiresIn: "1d" }
      );

      const cookieOptions = {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production", // Only secure in production
        sameSite: "lax",
        maxAge: 86400,
        path: "/",
        // Remove domain for development
        ...(process.env.NODE_ENV === "production" && {
          domain: ".erista.id"
        }),
      };

      res.setHeader(
        "Set-Cookie",
        serialize("auth_token", token, cookieOptions)
      );

      // Return token in response for debugging
      return res.status(200).json({
        message: "Login successful",
        debug: { token, cookieOptions }, // Remove this in production
      });
    }

    return res.status(401).json({ message: "Email atau password salah" });
  } catch (error) {
    console.error("Login error:", error);
    if (error.name === 'PrismaClientInitializationError') {
      return res.status(500).json({ message: "Database connection error", details: error.message });
    }
    return res.status(500).json({ message: "Internal server error", error: error.message });
  } finally {
    await prisma.$disconnect();
  }
}
