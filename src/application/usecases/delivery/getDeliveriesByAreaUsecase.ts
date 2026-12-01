import { IDeliveryRepository } from "@/src/application/interfaces/Ideliveryrepository";
import { DeliveryEntity } from "@/src/adapter/models/deliver";

export class GetDeliveriesByAreaUsecase {
    constructor(private deliveryRepository: IDeliveryRepository) {}

    exec = async (area: string, farmId?: string): Promise<DeliveryEntity[]> => {
        if (!area || !area.trim()) {
            throw new Error("Area is required");
        }
        return await this.deliveryRepository.getDeliveriesByArea(area.trim(), farmId);
    };
}
