import { IDeliveryRepository } from "@/src/application/interfaces/Ideliveryrepository";
import { DeliveryEntity } from "@/src/adapter/models/deliver";

export class UpdateDeliveryUsecase {
    constructor(private deliveryRepository: IDeliveryRepository) {}

    exec = async (id: string, data: Partial<DeliveryEntity>, farmId?: string): Promise<DeliveryEntity> => {
        if (!id || !id.trim()) {
            throw new Error("Delivery ID is required");
        }
        const updated = await this.deliveryRepository.updateDelivery(id.trim(), data, farmId);
        if (!updated) {
            throw new Error("Delivery not found");
        }
        return updated;
    };
}
