import { PaymentEntity } from "@/src/adapter/models/payment";

export interface IPaymentRepository {
    createPayment(data: Partial<PaymentEntity>): Promise<PaymentEntity>;
    getAllPayments(farmId?: string): Promise<PaymentEntity[]>;
    findPaymentById(id: string, farmId?: string): Promise<PaymentEntity | null>;
    updatePayment(id: string, data: Partial<PaymentEntity>, farmId?: string): Promise<PaymentEntity | null>;
}
