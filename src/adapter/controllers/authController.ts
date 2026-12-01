import { Request, Response, Router } from "express";
import { RegisterUserUsecase } from "@/src/application/usecases/auth/registerUserUsecase";
import { VerifyRegisterOtpUsecase } from "@/src/application/usecases/auth/verifyRegisterOtpUsecase";
import { LoginUserUsecase } from "@/src/application/usecases/auth/loginUserUsecase";
import { ForgetPasswordUsecase } from "@/src/application/usecases/auth/forgetPasswordUsecase";
import { ResetPasswordUsecase } from "@/src/application/usecases/auth/resetPasswordUsecase";
import { UserRepositoryImpl } from "@/src/adapter/repositories/userImpl";
import { OtpRepositoryImpl } from "@/src/adapter/repositories/otpImpl";
import { FarmRepositoryImpl } from "@/src/adapter/repositories/farmImpl";
import { AppDataSource } from "@/src/infrastructure/database";
import { Logger } from "@/src/shared/logger";

export class AuthController {
    public router: Router = Router();
    private registerUserUsecase: RegisterUserUsecase;
    private verifyRegisterOtpUsecase: VerifyRegisterOtpUsecase;
    private loginUserUsecase: LoginUserUsecase;
    private forgetPasswordUsecase: ForgetPasswordUsecase;
    private resetPasswordUsecase: ResetPasswordUsecase;

    constructor() {
        const userRepo = new UserRepositoryImpl(AppDataSource);
        const otpRepo = new OtpRepositoryImpl(AppDataSource);
        const farmRepo = new FarmRepositoryImpl(AppDataSource);

        this.registerUserUsecase = new RegisterUserUsecase(userRepo, otpRepo, farmRepo);
        this.verifyRegisterOtpUsecase = new VerifyRegisterOtpUsecase(userRepo, otpRepo);
        this.loginUserUsecase = new LoginUserUsecase(userRepo, otpRepo);
        this.forgetPasswordUsecase = new ForgetPasswordUsecase(userRepo, otpRepo);
        this.resetPasswordUsecase = new ResetPasswordUsecase(userRepo, otpRepo);

        this.router.post("/registeruser", this.registerUser.bind(this));
        this.router.post("/verify-otp", this.verifyRegisterOtp.bind(this));
        this.router.post("/login", this.loginUser.bind(this));
        this.router.post("/forgot-password", this.forgetPassword.bind(this));
        this.router.post("/reset-password", this.resetPassword.bind(this));
    }

    async registerUser(req: Request, res: Response) {
        try {
            const { name, farmName, dairyName, email, phoneNumber, password } = req.body ?? {};

            if (
                typeof name !== "string" ||
                typeof email !== "string" ||
                typeof phoneNumber !== "string" ||
                typeof password !== "string" ||
                !name.trim() ||
                !email.trim() ||
                !phoneNumber.trim() ||
                !password.trim()
            ) {
                return res.status(400).json({ message: "All fields are required" });
            }

            if (password.length < 8) {
                return res.status(400).json({ message: "Password must be at least 8 characters" });
            }

            const farm = typeof farmName === "string" && farmName.trim() ? farmName : (typeof dairyName === "string" ? dairyName : undefined);

            const result = await this.registerUserUsecase.exec({
                name,
                farmName: farm,
                email,
                phoneNumber,
                password,
            });

            return res.status(201).json({
                message: result.message,
                email: email.trim().toLowerCase(),
            });
        } catch (error: any) {
            Logger.error("Registration Error:", error);
            const message = error.message || "Registration failed";
            if (message === "Email already exists") {
                return res.status(409).json({ message });
            }
            if (message.includes("All fields are required") || message.includes("Password must")) {
                return res.status(400).json({ message });
            }
            return res.status(500).json({ message, error: message });
        }
    }

    async verifyRegisterOtp(req: Request, res: Response) {
        try {
            const { email, otp } = req.body ?? {};
            if (!email || !otp || typeof email !== "string" || typeof otp !== "string") {
                return res.status(400).json({ message: "Email and OTP are required" });
            }
            const result = await this.verifyRegisterOtpUsecase.exec(email, otp);
            return res.status(200).json(result);
        } catch (error: any) {
            Logger.error("OTP Verification Error:", error);
            return res.status(400).json({ message: error.message || "OTP verification failed" });
        }
    }

    async loginUser(req: Request, res: Response) {
        try {
            const { email, password } = req.body ?? {};
            if (!email || !password || typeof email !== "string" || typeof password !== "string") {
                return res.status(400).json({ message: "Email and password are required" });
            }
            const result = await this.loginUserUsecase.exec(email, password);
            return res.status(200).json(result);
        } catch (error: any) {
            Logger.error("Login Error:", error);
            const message = error.message || "Login failed";
            if (message === "Invalid email or password") {
                return res.status(401).json({ message });
            }
            return res.status(400).json({ message });
        }
    }

    async forgetPassword(req: Request, res: Response) {
        try {
            const { email } = req.body ?? {};
            if (!email || typeof email !== "string") {
                return res.status(400).json({ message: "Email is required" });
            }
            const result = await this.forgetPasswordUsecase.exec(email);
            return res.status(200).json(result);
        } catch (error: any) {
            return res.status(400).json({ message: error.message || "Failed to process request" });
        }
    }

    async resetPassword(req: Request, res: Response) {
        try {
            const { email, otp, newPassword } = req.body ?? {};
            if (!email || !otp || !newPassword || typeof email !== "string" || typeof otp !== "string" || typeof newPassword !== "string") {
                return res.status(400).json({ message: "Email, OTP and new password are required" });
            }
            const result = await this.resetPasswordUsecase.exec(email, otp, newPassword);
            return res.status(200).json(result);
        } catch (error: any) {
            return res.status(400).json({ message: error.message || "Password reset failed" });
        }
    }
}
