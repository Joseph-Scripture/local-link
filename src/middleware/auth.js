import jwt from "jsonwebtoken";
import prisma from "../config/db.js";

export const protect = async (req, res, next) => {
    try {

        let token;

    // Check authorization header exists and starts with Bearer
    if (req.headers?.authorization?.startsWith("Bearer")) {
        token = req.headers.authorization.split(" ")[1];
    }

    // No token
        if (!token) {
            return res.status(401).json({
                success: false,
                message: "Not authorized, no token provided",
            });
        }

    // Verify token
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

    // Fetch user without password
        const user = await prisma.user.findUnique({
            where: { id: decoded.id },
            select: {
                id: true,
                name: true,
                email: true,
                role: true,
                createdAt: true,
            },
        });

    // Check if user still exists
        if (!user) {
            return res.status(401).json({
                success: false,
                message: "User no longer exists",
            });
        }

    // Attach user to request
        req.user = user;

        next();

    } catch (error) {

        console.error("Auth Middleware Error:", error);

        return res.status(401).json({
            success: false,
            message: "Not authorized, invalid token",
        });

    }
};
