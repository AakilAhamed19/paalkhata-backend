import { Repository, DataSource } from "typeorm";
import { CustomerEntity } from "@/src/adapter/models/customer";
import { ICustomerRepository } from "@/src/application/interfaces/Icustomerrepository";

export class CustomerRepositoryImpl extends Repository<CustomerEntity> implements ICustomerRepository {
    constructor(dataSource: DataSource) {
        super(CustomerEntity, dataSource.createEntityManager());
    }

    async createCustomer(data: Partial<CustomerEntity>): Promise<CustomerEntity> {
        const customer = this.create(data);
        return await this.save(customer);
    }

    async getAllCustomers(farmId?: string): Promise<CustomerEntity[]> {
        const where: any = {};
        if (farmId) where.farmId = farmId;
        return await this.find({
            where: Object.keys(where).length > 0 ? where : undefined,
            order: { createdAt: "DESC" },
        });
    }

    async findCustomerById(id: string, farmId?: string): Promise<CustomerEntity | null> {
        const where: any = { id };
        if (farmId) where.farmId = farmId;
        return await this.findOne({ where });
    }

    async updateCustomer(id: string, data: Partial<CustomerEntity>, farmId?: string): Promise<CustomerEntity | null> {
        const where: any = { id };
        if (farmId) where.farmId = farmId;
        await this.update(where, data);
        return await this.findOne({ where: { id } });
    }

    async deleteCustomer(id: string, farmId?: string): Promise<{ affected?: number | null }> {
        const where: any = { id };
        if (farmId) where.farmId = farmId;
        return await this.delete(where);
    }
}
