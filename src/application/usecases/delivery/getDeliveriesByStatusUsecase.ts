import { IDeliveryRepository } from "@/src/application/interfaces/Ideliveryrepository";
import { DeliveryEntity, DeliveryStatus } from "@/src/adapter/models/deliver";

export class GetDeliveriesByStatusUsecase {
    constructor(private deliveryRepository: IDeliveryRepository) {}

    exec = async (status: DeliveryStatus, farmId?: string): Promise<DeliveryEntity[]> => {
        if (!status) {
            throw new Error("Status is required");
        }
        return await this.deliveryRepository.getDeliveriesByStatus(status, farmId);
    };
}
