import { IDeliveryRepository } from "@/src/application/interfaces/Ideliveryrepository";
import { DeliveryEntity } from "@/src/adapter/models/deliver";

export class GetDeliveriesByUserUsecase {
    constructor(private deliveryRepository: IDeliveryRepository) {}

    exec = async (userId: string, farmId?: string): Promise<DeliveryEntity[]> => {
        if (!userId || !userId.trim()) {
            throw new Error("User ID is required");
        }
        return await this.deliveryRepository.getDeliveriesByUser(userId.trim(), farmId);
    };
}
