import { PriceEntity } from "@/src/adapter/models/price";

export interface IPriceRepository {
    createPrice(data: Partial<PriceEntity>): Promise<PriceEntity>;
    getAllPrices(farmId?: string): Promise<PriceEntity[]>;
    findPriceById(id: string, farmId?: string): Promise<PriceEntity | null>;
    updatePrice(id: string, data: Partial<PriceEntity>, farmId?: string): Promise<PriceEntity | null>;
    deletePrice(id: string, farmId?: string): Promise<boolean>;
}
