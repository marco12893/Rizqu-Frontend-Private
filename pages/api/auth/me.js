import { verify } from "jsonwebtoken";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();
const JWT_SECRET = process.env.JWT_SECRET;

export default async function handler(req, res) {
  if (req.method !== "GET") {
    return res.status(405).json({ message: "Method not allowed" });
  }

  const token = req.cookies.auth_token;

  if (!token) {
    return res.status(401).json({ authenticated: false });
  }

  try {
    const decoded = verify(token, JWT_SECRET);
    
    // Optionally fetch user from database to verify they still exist
    const user = await prisma.user.findUnique({
      where: { id: decoded.userId },
      select: { id: true, email: true, name: true, role: true }
    });

    if (!user) {
      return res.status(401).json({ authenticated: false });
    }

    return res.status(200).json({ 
      authenticated: true, 
      user 
    });
  } catch (error) {
    return res.status(401).json({ authenticated: false });
  } finally {
    await prisma.$disconnect();
  }
}
