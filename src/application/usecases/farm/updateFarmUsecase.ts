import { IFarmRepository } from "@/src/application/interfaces/Ifarmrepository";
import { Farm } from "@/src/adapter/models/farm";

export class UpdateFarmUsecase {
    constructor(private farmRepository: IFarmRepository) {}

    exec = async (id: string, data: Partial<Farm>): Promise<Farm | null> => {
        if (!id || !id.trim()) {
            throw new Error("Farm ID is required");
        }
        const updated = await this.farmRepository.updateFarm(id.trim(), data);
        if (!updated) throw new Error("Farm not found");
        return updated;
    };
}
