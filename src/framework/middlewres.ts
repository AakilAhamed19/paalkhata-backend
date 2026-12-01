import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { config } from "@/src/config";
import { Logger } from "@/src/shared/logger";
import { JwtPayload } from "@/src/framework/types";

export function authMiddleware(
    req: Request,
    res: Response,
    next: NextFunction
): void {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            res.status(401).json({
                message: "Access denied. Token is required",
            });
            return;
        }

        const token = authHeader.split(" ")[1];

        if (!token) {
            res.status(401).json({
                message: "Invalid authorization format",
            });
            return;
        }

        const jwtSecret = config.jwtSecret;

        if (!jwtSecret) {
            res.status(500).json({
                message: "JWT_SECRET is missing",
            });
            return;
        }

        const decoded = jwt.verify(token, jwtSecret) as any;

        if (
            !decoded ||
            typeof decoded !== "object" ||
            typeof decoded.userId !== "string" ||
            typeof decoded.role !== "string"
        ) {
            res.status(401).json({
                message: "Invalid token payload",
            });
            return;
        }

        req.user = {
            userId: decoded.userId,
            role: decoded.role,
            farmId: decoded.farmId,
            farmName: decoded.farmName,
        };

        next();
    } catch (error) {
        Logger.error("Authentication Error:", error);
        res.status(401).json({
            message: "Invalid or expired token",
        });
    }
}

export function adminOnly(
    req: Request,
    res: Response,
    next: NextFunction
): void {
    if (!req.user) {
        res.status(401).json({
            message: "Authentication required",
        });
        return;
    }

    if (req.user.role !== "admin") {
        res.status(403).json({
            message: "Access denied. Admin only",
        });
        return;
    }

    next();
}
