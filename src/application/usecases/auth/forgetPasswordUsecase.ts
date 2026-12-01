import { IUserRepository } from "@/src/application/interfaces/Iuserrepository";
import { IOtpRepository } from "@/src/application/interfaces/Iotprepository";
import { sendOtpEmail } from "@/src/shared/email.service";
import { OtpService } from "@/src/shared/otp.service";

export class ForgetPasswordUsecase {
    constructor(
        private userRepository: IUserRepository,
        private otpRepository: IOtpRepository
    ) {}

    exec = async (email: string) => {
        const normalizedEmail = email.trim().toLowerCase();
        const user = await this.userRepository.findUserByEmail(normalizedEmail);
        if (!user) throw new Error("User not found");

        const otpCode = OtpService.generateOtp();
        await this.otpRepository.invalidateOtps(normalizedEmail, "reset_password");
        const otpRecord = await this.otpRepository.createOtp({
            email: normalizedEmail,
            otpHash: OtpService.hashOtp(otpCode),
            purpose: "reset_password",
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

        return { message: "Password reset OTP sent to your email" };
    };
}
