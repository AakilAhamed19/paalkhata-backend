import { Repository, DataSource } from "typeorm";
import { DeliveryEntity, DeliveryStatus } from "@/src/adapter/models/deliver";
import { CustomerEntity } from "@/src/adapter/models/customer";
import { IDeliveryRepository } from "@/src/application/interfaces/Ideliveryrepository";

export class DeliveryRepositoryImpl extends Repository<DeliveryEntity> implements IDeliveryRepository {
    private dataSource: DataSource;

    constructor(dataSource: DataSource) {
        super(DeliveryEntity, dataSource.createEntityManager());
        this.dataSource = dataSource;
    }

    async createDelivery(data: Partial<DeliveryEntity>): Promise<DeliveryEntity> {
        // Automatically populate area from Customer if not explicitly supplied
        if (!data.area && data.customerId) {
            const customerRepo = this.dataSource.getRepository(CustomerEntity);
            const customer = await customerRepo.findOne({ where: { id: data.customerId } });
            if (customer?.area) {
                data.area = customer.area;
            }
        }
        const delivery = this.create(data);
        return await this.save(delivery);
    }

    async getDeliveriesByDate(date: string, farmId?: string): Promise<DeliveryEntity[]> {
        const where: any = { date };
        if (farmId) where.farmId = farmId;
        const relations = { customer: true, user: true };
        return await this.find({
            where,
            relations,
            order: { createdAt: "DESC" },
        });
    }

    async getAllDeliveries(farmId?: string): Promise<DeliveryEntity[]> {
        const where: any = {};
        if (farmId) where.farmId = farmId;
        const relations = { customer: true, user: true };
        return await this.find({
            where: Object.keys(where).length > 0 ? where : undefined,
            relations,
            order: { date: "DESC", createdAt: "DESC" },
        });
    }

    async getDeliveriesByFarm(farmId: string): Promise<DeliveryEntity[]> {
        const relations = { customer: true, user: true };
        return await this.find({
            where: { farmId },
            relations,
            order: { date: "DESC", createdAt: "DESC" },
        });
    }

    async getDeliveriesByArea(area: string, farmId?: string): Promise<DeliveryEntity[]> {
        const query = this.createQueryBuilder("delivery")
            .leftJoinAndSelect("delivery.customer", "customer")
            .leftJoinAndSelect("delivery.user", "user")
            .where("(delivery.area ILIKE :area OR customer.area ILIKE :area)", { area: `%${area}%` });

        if (farmId) {
            query.andWhere("delivery.farmId = :farmId", { farmId });
        }

        query.orderBy("delivery.date", "DESC").addOrderBy("delivery.createdAt", "DESC");
        return await query.getMany();
    }

    async getDeliveriesByUser(userId: string, farmId?: string): Promise<DeliveryEntity[]> {
        const where: any = { userId };
        if (farmId) where.farmId = farmId;
        const relations = { customer: true, user: true };
        return await this.find({
            where,
            relations,
            order: { date: "DESC", createdAt: "DESC" },
        });
    }

    async getDeliveriesByStatus(status: DeliveryStatus, farmId?: string): Promise<DeliveryEntity[]> {
        const where: any = { status };
        if (farmId) where.farmId = farmId;
        const relations = { customer: true, user: true };
        return await this.find({
            where,
            relations,
            order: { date: "DESC", createdAt: "DESC" },
        });
    }

    async updateDelivery(id: string, data: Partial<DeliveryEntity>, farmId?: string): Promise<DeliveryEntity | null> {
        const where: any = { id };
        if (farmId) where.farmId = farmId;
        await this.update(where, data);
        const relations = { customer: true, user: true };
        return await this.findOne({ where: { id }, relations });
    }

    async updateDeliveryStatus(id: string, status: DeliveryStatus, farmId?: string): Promise<DeliveryEntity | null> {
        const where: any = { id };
        if (farmId) where.farmId = farmId;
        await this.update(where, { status });
        const relations = { customer: true, user: true };
        return await this.findOne({ where: { id }, relations });
    }
}
