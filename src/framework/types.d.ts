export interface JwtPayload {
    userId: string;
    role: string;
    farmId?: string;
    farmName?: string;
}

declare global {
    namespace Express {
        interface Request {
            user?: JwtPayload;
        }
    }
}
