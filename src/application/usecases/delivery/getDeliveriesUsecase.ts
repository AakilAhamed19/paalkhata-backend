import { IDeliveryRepository } from "@/src/application/interfaces/Ideliveryrepository";

export class GetDeliveriesUsecase {
    constructor(private deliveryRepository: IDeliveryRepository) {}

    exec = async (date?: string, farmId?: string) => {
        if (date) {
            return await this.deliveryRepository.getDeliveriesByDate(date, farmId);
        }
        return await this.deliveryRepository.getAllDeliveries(farmId);
    };
}
