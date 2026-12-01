import { IPaymentRepository } from "@/src/application/interfaces/Ipaymentrepository";
import { PaymentEntity } from "@/src/adapter/models/payment";

export class CreatePaymentUsecase {
    constructor(private paymentRepository: IPaymentRepository) {}

    exec = async (data: Partial<PaymentEntity>, farmId?: string) => {
        return await this.paymentRepository.createPayment({ ...data, farmId });
    };
}
