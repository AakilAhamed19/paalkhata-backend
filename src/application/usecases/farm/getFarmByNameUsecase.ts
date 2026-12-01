import { IFarmRepository } from "@/src/application/interfaces/Ifarmrepository";
import { Farm } from "@/src/adapter/models/farm";

export class GetFarmByNameUsecase {
    constructor(private farmRepository: IFarmRepository) {}

    exec = async (name: string): Promise<Farm[]> => {
        if (!name || !name.trim()) {
            throw new Error("Farm name is required");
        }
        return await this.farmRepository.findFarmsByName(name.trim());
    };
}
