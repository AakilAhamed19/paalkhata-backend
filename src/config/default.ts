import dotenv from "dotenv";
dotenv.config();

export interface AppConfig {
    port: number;
    dbHost: string;
    dbPort: number;
    dbUser: string;
    dbPass: string;
    dbName: string;
    jwtSecret: string;
    otpSecret: string;
    emailUser: string;
    emailPass: string;
    brevoApiKey?: string | undefined;
    brevoSenderEmail?: string | undefined;
    isProduction: boolean;
}

export const defaultConfig: AppConfig = {
    port: Number(process.env.PORT),
    dbHost: String(process.env.DB_HOST),
    dbPort: Number(process.env.DB_PORT),
    dbUser: String(process.env.DB_USER),
    dbPass: String(process.env.DB_PASSWORD),
    dbName: String(process.env.DB_NAME),
    jwtSecret: String(process.env.JWT_SECRET),
    otpSecret: String(process.env.OTP_SECRET),
    emailUser: String(process.env.EMAIL_USER),
    emailPass: String(process.env.EMAIL_PASS),
    brevoApiKey: String(process.env.BREVO_API_KEY),
    brevoSenderEmail: String(process.env.BREVO_SENDER_EMAIL),
    isProduction: String(process.env.NODE_ENV) == "production", 
};
