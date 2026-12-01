import { otp, otpPurpose } from "@/src/adapter/models/otp";

export interface IOtpRepository {
    createOtp(data: Partial<otp>): Promise<otp>;
    findLatestOtp(email: string, purpose: otpPurpose): Promise<otp | null>;
    updateOtp(id: string, data: Partial<otp>): Promise<any>;
    invalidateOtps(email: string, purpose: otpPurpose): Promise<any>;
}
