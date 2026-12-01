import { Repository, DataSource } from "typeorm";
import { PriceEntity } from "@/src/adapter/models/price";
import { IPriceRepository } from "@/src/application/interfaces/Ipricerepository";

export class PriceRepositoryImpl extends Repository<PriceEntity> implements IPriceRepository {
    constructor(dataSource: DataSource) {
        super(PriceEntity, dataSource.createEntityManager());
    }

    async createPrice(data: Partial<PriceEntity>): Promise<PriceEntity> {
        const price = this.create(data);
        return await this.save(price);
    }

    async getAllPrices(farmId?: string): Promise<PriceEntity[]> {
        const where: any = {};
        if (farmId) where.farmId = farmId;
        return await this.find({
            where: Object.keys(where).length > 0 ? where : undefined,
            order: { effectiveFrom: "DESC" },
        });
    }

    async findPriceById(id: string, farmId?: string): Promise<PriceEntity | null> {
        const where: any = { id };
        if (farmId) where.farmId = farmId;
        return await this.findOne({ where });
    }

    async updatePrice(id: string, data: Partial<PriceEntity>, farmId?: string): Promise<PriceEntity | null> {
        const where: any = { id };
        if (farmId) where.farmId = farmId;
        await this.update(where, data);
        return await this.findOne({ where: { id } });
    }

    async deletePrice(id: string, farmId?: string): Promise<boolean> {
        const where: any = { id };
        if (farmId) where.farmId = farmId;
        const result = await this.delete(where);
        return result.affected !== 0;
    }
}
