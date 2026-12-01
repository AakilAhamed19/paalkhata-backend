import { IDeliveryRepository } from "@/src/application/interfaces/Ideliveryrepository";
import { DeliveryEntity } from "@/src/adapter/models/deliver";

export class CreateDeliveryUsecase {
    constructor(private deliveryRepository: IDeliveryRepository) {}

    exec = async (data: Partial<DeliveryEntity>, farmId?: string) => {
        return await this.deliveryRepository.createDelivery({ ...data, farmId });
    };
}
