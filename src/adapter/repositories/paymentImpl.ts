import { Repository, DataSource } from "typeorm";
import { PaymentEntity } from "@/src/adapter/models/payment";
import { IPaymentRepository } from "@/src/application/interfaces/Ipaymentrepository";

export class PaymentRepositoryImpl extends Repository<PaymentEntity> implements IPaymentRepository {
    constructor(dataSource: DataSource) {
        super(PaymentEntity, dataSource.createEntityManager());
    }

    async createPayment(data: Partial<PaymentEntity>): Promise<PaymentEntity> {
        const payment = this.create(data);
        return await this.save(payment);
    }

    async getAllPayments(farmId?: string): Promise<PaymentEntity[]> {
        const where: any = {};
        if (farmId) where.farmId = farmId;
        return await this.find({
            where: Object.keys(where).length > 0 ? where : undefined,
            order: { date: "DESC" },
        });
    }

    async findPaymentById(id: string, farmId?: string): Promise<PaymentEntity | null> {
        const where: any = { id };
        if (farmId) where.farmId = farmId;
        return await this.findOne({ where });
    }

    async updatePayment(id: string, data: Partial<PaymentEntity>, farmId?: string): Promise<PaymentEntity | null> {
        const where: any = { id };
        if (farmId) where.farmId = farmId;
        await this.update(where, data);
        return await this.findOne({ where: { id } });
    }
}
