import { IFarmRepository } from "@/src/application/interfaces/Ifarmrepository";
import { Farm } from "@/src/adapter/models/farm";

export class CreateFarmUsecase {
    constructor(private farmRepository: IFarmRepository) {}

    exec = async (data: { name: string; ownerEmail?: string; phoneNumber?: string; address?: string }): Promise<Farm> => {
        if (!data.name || !data.name.trim()) {
            throw new Error("Farm name is required");
        }
        return await this.farmRepository.createFarm(data);
    };
}
