import { Farm } from "@/src/adapter/models/farm";

export interface IFarmRepository {
    createFarm(data: { name: string; ownerEmail?: string; phoneNumber?: string; address?: string }): Promise<Farm>;
    getAllFarms(): Promise<Farm[]>;
    findFarmById(id: string): Promise<Farm | null>;
    findFarmByUserId(userId: string): Promise<Farm | null>;
    findFarmByCustomerId(customerId: string): Promise<Farm | null>;
    findFarmsByName(name: string): Promise<Farm[]>;
    updateFarm(id: string, data: Partial<Farm>): Promise<Farm | null>;
    deleteFarm(id: string): Promise<boolean>;
}
