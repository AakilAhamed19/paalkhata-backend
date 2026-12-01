import { IDeliveryRepository } from "@/src/application/interfaces/Ideliveryrepository";
import { DeliveryEntity } from "@/src/adapter/models/deliver";

export class GetDeliveriesByFarmUsecase {
    constructor(private deliveryRepository: IDeliveryRepository) {}

    exec = async (farmId: string): Promise<DeliveryEntity[]> => {
        if (!farmId || !farmId.trim()) {
            throw new Error("Farm ID is required");
        }
        return await this.deliveryRepository.getDeliveriesByFarm(farmId.trim());
    };
}
