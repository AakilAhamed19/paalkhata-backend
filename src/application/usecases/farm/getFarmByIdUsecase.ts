import { IFarmRepository } from "@/src/application/interfaces/Ifarmrepository";
import { Farm } from "@/src/adapter/models/farm";

export class GetFarmByIdUsecase {
    constructor(private farmRepository: IFarmRepository) {}

    exec = async (id: string): Promise<Farm> => {
        if (!id || !id.trim()) {
            throw new Error("Farm ID is required");
        }
        const farm = await this.farmRepository.findFarmById(id.trim());
        if (!farm) throw new Error("Farm not found");
        return farm;
    };
}
