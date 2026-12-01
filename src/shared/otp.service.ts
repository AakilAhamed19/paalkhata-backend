import { randomInt, createHash } from "crypto";
import { config } from "@/src/config";

export class OtpService {
    static generateOtp(): string {
        return randomInt(100000, 1000000).toString();
    }

    static hashOtp(otp: string): string {
        const secret = config.otpSecret;
        if (!secret) throw new Error("OTP_SECRET is missing");
        return createHash("sha256").update(otp + secret).digest("hex");
    }

    static verifyOtpHash(inputOtp: string, storedHash: string): boolean {
        return this.hashOtp(inputOtp) === storedHash;
    }
}
