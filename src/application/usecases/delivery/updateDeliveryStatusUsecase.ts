import { IDeliveryRepository } from "@/src/application/interfaces/Ideliveryrepository";
import { DeliveryEntity, DeliveryStatus } from "@/src/adapter/models/deliver";

export class UpdateDeliveryStatusUsecase {
    constructor(private deliveryRepository: IDeliveryRepository) {}

    exec = async (id: string, status: DeliveryStatus, farmId?: string): Promise<DeliveryEntity> => {
        if (!id || !id.trim()) {
            throw new Error("Delivery ID is required");
        }
        if (!status) {
            throw new Error("Delivery status is required");
        }
        const updated = await this.deliveryRepository.updateDeliveryStatus(id.trim(), status, farmId);
        if (!updated) {
            throw new Error("Delivery not found");
        }
        return updated;
    };
}
