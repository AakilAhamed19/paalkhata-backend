import { IPriceRepository } from "@/src/application/interfaces/Ipricerepository";

export class DeletePriceUsecase {
    constructor(private priceRepository: IPriceRepository) {}

    exec = async (id: string, farmId?: string): Promise<boolean> => {
        if (!id || !id.trim()) {
            throw new Error("Price ID is required");
        }
        const deleted = await this.priceRepository.deletePrice(id.trim(), farmId);
        if (!deleted) {
            throw new Error("Price not found or already deleted");
        }
        return true;
    };
}
