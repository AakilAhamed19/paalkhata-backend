import { IFarmRepository } from "@/src/application/interfaces/Ifarmrepository";
import { Farm } from "@/src/adapter/models/farm";

export class GetFarmByCustomerIdUsecase {
    constructor(private farmRepository: IFarmRepository) {}

    exec = async (customerId: string): Promise<Farm> => {
        if (!customerId || !customerId.trim()) {
            throw new Error("Customer ID is required");
        }
        const farm = await this.farmRepository.findFarmByCustomerId(customerId.trim());
        if (!farm) throw new Error("Farm not found for this customer");
        return farm;
    };
}
