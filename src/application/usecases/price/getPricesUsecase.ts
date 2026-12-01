import { IPriceRepository } from "@/src/application/interfaces/Ipricerepository";

export class GetPricesUsecase {
    constructor(private priceRepository: IPriceRepository) {}

    exec = async (farmId?: string) => {
        return await this.priceRepository.getAllPrices(farmId);
    };
}