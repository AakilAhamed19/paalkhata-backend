import bcrypt from "bcrypt";
import { IUserRepository } from "@/src/application/interfaces/Iuserrepository";
import { IOtpRepository } from "@/src/application/interfaces/Iotprepository";
import { OtpService } from "@/src/shared/otp.service";

export class ResetPasswordUsecase {
    constructor(
        private userRepository: IUserRepository,
        private otpRepository: IOtpRepository
    ) {}

    exec = async (email: string, otpCode: string, newPassword: string) => {
        const normalizedEmail = email.trim().toLowerCase();
        if (newPassword.length < 8) {
            throw new Error("Password must contain at least 8 characters");
        }

        if (!/^\d{6}$/.test(otpCode)) {
            throw new Error("OTP must contain exactly 6 digits");
        }

        const otpRecord = await this.otpRepository.findLatestOtp(normalizedEmail, "reset_password");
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

        const hashedPassword = await bcrypt.hash(newPassword, 10);
        await this.userRepository.updateUser(user.id, { password: hashedPassword });

        return { message: "Password reset successfully. You can now login" };
    };
}
