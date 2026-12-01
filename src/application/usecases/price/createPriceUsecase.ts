import { IPriceRepository } from "@/src/application/interfaces/Ipricerepository";
import { PriceEntity } from "@/src/adapter/models/price";

export class CreatePriceUsecase {
    constructor(private priceRepository: IPriceRepository) {}

    exec = async (data: Partial<PriceEntity>, farmId?: string) => {
        return await this.priceRepository.createPrice({ ...data, farmId });
    };
}
