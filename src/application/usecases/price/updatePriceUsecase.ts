import { IPriceRepository } from "@/src/application/interfaces/Ipricerepository";
import { PriceEntity } from "@/src/adapter/models/price";

export class UpdatePriceUsecase {
    constructor(private priceRepository: IPriceRepository) {}

    exec = async (id: string, data: Partial<PriceEntity>, farmId?: string): Promise<PriceEntity> => {
        if (!id || !id.trim()) {
            throw new Error("Price ID is required");
        }
        const updated = await this.priceRepository.updatePrice(id.trim(), data, farmId);
        if (!updated) {
            throw new Error("Price not found");
        }
        return updated;
    };
}
