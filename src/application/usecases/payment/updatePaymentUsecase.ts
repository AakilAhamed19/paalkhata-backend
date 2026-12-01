import { IPaymentRepository } from "@/src/application/interfaces/Ipaymentrepository";
import { PaymentEntity } from "@/src/adapter/models/payment";

export class UpdatePaymentUsecase {
    constructor(private paymentRepository: IPaymentRepository) {}

    exec = async (id: string, data: Partial<PaymentEntity>, farmId?: string): Promise<PaymentEntity> => {
        if (!id || !id.trim()) {
            throw new Error("Payment ID is required");
        }
        const updated = await this.paymentRepository.updatePayment(id.trim(), data, farmId);
        if (!updated) {
            throw new Error("Payment record not found");
        }
        return updated;
    };
}
