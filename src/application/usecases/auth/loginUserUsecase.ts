import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { IUserRepository } from "@/src/application/interfaces/Iuserrepository";
import { IOtpRepository } from "@/src/application/interfaces/Iotprepository";
import { config } from "@/src/config";
import { sendOtpEmail } from "@/src/shared/email.service";
import { OtpService } from "@/src/shared/otp.service";

export class LoginUserUsecase {
    constructor(
        private userRepository: IUserRepository,
        private otpRepository: IOtpRepository
    ) {}

    exec = async (email: string, password: string) => {
        const normalizedEmail = email.trim().toLowerCase();
        const user = await this.userRepository.findUserByEmail(normalizedEmail);

        if (!user) {
            throw new Error("Invalid email or password");
        }

        if (!user.isVerified) {
            const otpCode = OtpService.generateOtp();
            await this.otpRepository.invalidateOtps(normalizedEmail, "register");
            const otpRecord = await this.otpRepository.createOtp({
                email: normalizedEmail,
                otpHash: OtpService.hashOtp(otpCode),
                purpose: "register",
                expiresAt: new Date(Date.now() + 5 * 60 * 1000),
                attempts: 0,
                isUsed: false,
            });

            try {
                await sendOtpEmail(normalizedEmail, otpCode);
            } catch (error) {
                await this.otpRepository.updateOtp(otpRecord.id, { isUsed: true });
                throw new Error(`Unable to send OTP email: ${error instanceof Error ? error.message : String(error)}`);
            }

            return {
                message: "Please verify your email. OTP has been sent",
                email: normalizedEmail,
                isVerified: false,
            };
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            throw new Error("Invalid email or password");
        }

        const jwtSecret = config.jwtSecret;
        if (!jwtSecret) throw new Error("JWT_SECRET is missing");

        const token = jwt.sign(
            {
                userId: user.id,
                role: user.role,
                farmId: user.farmId,
                farmName: user.farmName,
            },
            jwtSecret,
            { expiresIn: "1d" }
        );

        return {
            message: "Login successful",
            token,
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                phoneNumber: user.phoneNumber,
                role: user.role,
                farmId: user.farmId,
                farmName: user.farmName,
                mustChangePassword: user.mustChangePassword,
            },
        };
    };
}
