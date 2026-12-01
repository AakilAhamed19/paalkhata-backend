import { DeliveryEntity, DeliveryStatus } from "@/src/adapter/models/deliver";

export interface IDeliveryRepository {
    createDelivery(data: Partial<DeliveryEntity>): Promise<DeliveryEntity>;
    getDeliveriesByDate(date: string, farmId?: string): Promise<DeliveryEntity[]>;
    getAllDeliveries(farmId?: string): Promise<DeliveryEntity[]>;
    getDeliveriesByFarm(farmId: string): Promise<DeliveryEntity[]>;
    getDeliveriesByArea(area: string, farmId?: string): Promise<DeliveryEntity[]>;
    getDeliveriesByUser(userId: string, farmId?: string): Promise<DeliveryEntity[]>;
    getDeliveriesByStatus(status: DeliveryStatus, farmId?: string): Promise<DeliveryEntity[]>;
    updateDelivery(id: string, data: Partial<DeliveryEntity>, farmId?: string): Promise<DeliveryEntity | null>;
    updateDeliveryStatus(id: string, status: DeliveryStatus, farmId?: string): Promise<DeliveryEntity | null>;
}
