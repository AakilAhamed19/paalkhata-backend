import bcrypt from "bcrypt";
import { IUserRepository } from "@/src/application/interfaces/Iuserrepository";
import { IOtpRepository } from "@/src/application/interfaces/Iotprepository";
import { IFarmRepository } from "@/src/application/interfaces/Ifarmrepository";
import { sendOtpEmail } from "@/src/shared/email.service";
import { OtpService } from "@/src/shared/otp.service";
import { RegisterUserInput } from "@/src/shared/types";

export class RegisterUserUsecase {
    constructor(
        private userRepository: IUserRepository,
        private otpRepository: IOtpRepository,
        private farmRepository: IFarmRepository
    ) {}

    private async createAndSendOtp(email: string): Promise<void> {
        const otpCode = OtpService.generateOtp();
        await this.otpRepository.invalidateOtps(email, "register");
        const otpRecord = await this.otpRepository.createOtp({
            email,
            otpHash: OtpService.hashOtp(otpCode),
            purpose: "register",
            expiresAt: new Date(Date.now() + 5 * 60 * 1000),
            attempts: 0,
            isUsed: false,
        });

        try {
            await sendOtpEmail(email, otpCode);
        } catch (error) {
            await this.otpRepository.updateOtp(otpRecord.id, { isUsed: true });
            throw new Error(`Unable to send OTP email: ${error instanceof Error ? error.message : String(error)}`);
        }
    }

    exec = async (data: RegisterUserInput) => {
        const name = data.name.trim();
        const farmName = (data.farmName || `${name}'s Farm`).trim();
        const email = data.email.trim().toLowerCase();
        const phoneNumber = data.phoneNumber.trim();

        if (!name || !email || !phoneNumber || !data.password) {
            throw new Error("All fields are required");
        }

        if (data.password.length < 8) {
            throw new Error("Password must contain at least 8 characters");
        }

        const existingUser = await this.userRepository.findUserByEmail(email);

        if (existingUser) {
            if (existingUser.isVerified) {
                throw new Error("Email already exists");
            }
            await this.createAndSendOtp(email);
            return { message: "New OTP sent to your email" };
        }

        const farm = await this.farmRepository.createFarm({
            name: farmName,
            ownerEmail: email,
            phoneNumber,
        });

        const hashedPassword = await bcrypt.hash(data.password, 10);

        await this.userRepository.createUser({
            name,
            farmId: farm.id,
            farmName: farm.name,
            email,
            phoneNumber,
            password: hashedPassword,
            role: "admin",
            isVerified: false,
        });

        await this.createAndSendOtp(email);

        return { message: "OTP sent to your email. Please verify to complete registration" };
    };
}
