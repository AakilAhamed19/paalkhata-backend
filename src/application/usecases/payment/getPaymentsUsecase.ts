import { IPaymentRepository } from "@/src/application/interfaces/Ipaymentrepository";

export class GetPaymentsUsecase {
    constructor(private paymentRepository: IPaymentRepository) {}

    exec = async (farmId?: string) => {
        return await this.paymentRepository.getAllPayments(farmId);
    };
}
