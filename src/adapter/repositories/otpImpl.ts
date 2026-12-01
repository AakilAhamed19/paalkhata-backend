import { Repository, DataSource } from "typeorm";
import { otp, otpPurpose } from "@/src/adapter/models/otp";
import { IOtpRepository } from "@/src/application/interfaces/Iotprepository";

export class OtpRepositoryImpl extends Repository<otp> implements IOtpRepository {
    constructor(dataSource: DataSource) {
        super(otp, dataSource.createEntityManager());
    }

    async createOtp(data: Partial<otp>): Promise<otp> {
        const otpRecord = this.create(data);
        return await this.save(otpRecord);
    }

    async findLatestOtp(email: string, purpose: otpPurpose): Promise<otp | null> {
        return await this.findOne({
            where: {
                email,
                purpose,
                isUsed: false,
            },
            order: {
                createdAt: "DESC",
            },
        });
    }

    async updateOtp(id: string, data: Partial<otp>): Promise<any> {
        return await this.update({ id }, data);
    }

    async invalidateOtps(email: string, purpose: otpPurpose): Promise<any> {
        return await this.update(
            {
                email,
                purpose,
                isUsed: false,
            },
            {
                isUsed: true,
            }
        );
    }
}
