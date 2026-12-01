import { Repository, DataSource, ILike } from "typeorm";
import { Farm } from "@/src/adapter/models/farm";
import { User } from "@/src/adapter/models/user";
import { CustomerEntity } from "@/src/adapter/models/customer";
import { IFarmRepository } from "@/src/application/interfaces/Ifarmrepository";

export class FarmRepositoryImpl extends Repository<Farm> implements IFarmRepository {
    private dataSource: DataSource;

    constructor(dataSource: DataSource) {
        super(Farm, dataSource.createEntityManager());
        this.dataSource = dataSource;
    }

    async createFarm(data: { name: string; ownerEmail?: string; phoneNumber?: string; address?: string }): Promise<Farm> {
        const farm = this.create(data);
        return await this.save(farm);
    }

    async getAllFarms(): Promise<Farm[]> {
        return await this.find({
            order: { createdAt: "DESC" },
        });
    }

    async findFarmById(id: string): Promise<Farm | null> {
        return await this.findOne({ where: { id } });
    }

    async findFarmByUserId(userId: string): Promise<Farm | null> {
        const userRepo = this.dataSource.getRepository(User);
        const user = await userRepo.findOne({ where: { id: userId } });
        if (!user || !user.farmId) return null;
        return await this.findFarmById(user.farmId);
    }

    async findFarmByCustomerId(customerId: string): Promise<Farm | null> {
        const customerRepo = this.dataSource.getRepository(CustomerEntity);
        const customer = await customerRepo.findOne({ where: { id: customerId } });
        if (!customer || !customer.farmId) return null;
        return await this.findFarmById(customer.farmId);
    }

    async findFarmsByName(name: string): Promise<Farm[]> {
        return await this.find({
            where: { name: ILike(`%${name}%`) },
            order: { createdAt: "DESC" },
        });
    }

    async updateFarm(id: string, data: Partial<Farm>): Promise<Farm | null> {
        await this.update({ id }, data);
        return await this.findFarmById(id);
    }

    async deleteFarm(id: string): Promise<boolean> {
        const result = await this.delete({ id });
        return result.affected !== 0;
    }
}
