import jwt from "jsonwebtoken";
import { IUserRepository } from "@/src/application/interfaces/Iuserrepository";
import { IOtpRepository } from "@/src/application/interfaces/Iotprepository";
import { config } from "@/src/config";
import { OtpService } from "@/src/shared/otp.service";

export class VerifyRegisterOtpUsecase {
    constructor(
        private userRepository: IUserRepository,
        private otpRepository: IOtpRepository
    ) {}

    exec = async (email: string, otpCode: string) => {
        const normalizedEmail = email.trim().toLowerCase();
        if (!/^\d{6}$/.test(otpCode)) {
            throw new Error("OTP must contain exactly 6 digits");
        }

        const otpRecord = await this.otpRepository.findLatestOtp(normalizedEmail, "register");
        if (!otpRecord || otpRecord.isUsed) {
            throw new Error("OTP not found or already used. Please request a new OTP");
        }

        if (new Date() > otpRecord.expiresAt) {
            await this.otpRepository.updateOtp(otpRecord.id, { isUsed: true });
            throw new Error("OTP expired");
        }

        if (otpRecord.attempts >= 5) {
            await this.otpRepository.updateOtp(otpRecord.id, { isUsed: true });
            throw new Error("Too many incorrect attempts");
        }

        if (!OtpService.verifyOtpHash(otpCode, otpRecord.otpHash)) {
            await this.otpRepository.updateOtp(otpRecord.id, { attempts: otpRecord.attempts + 1 });
            throw new Error("Invalid OTP");
        }

        await this.otpRepository.updateOtp(otpRecord.id, { isUsed: true });

        const user = await this.userRepository.findUserByEmail(normalizedEmail);
        if (!user) throw new Error("User not found");

        await this.userRepository.updateUser(user.id, { isVerified: true });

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
            message: "Account verified successfully",
            token,
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                phoneNumber: user.phoneNumber,
                role: user.role,
                farmId: user.farmId,
                farmName: user.farmName,
            },
        };
    };
}
