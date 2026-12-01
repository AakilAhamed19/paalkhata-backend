import { IFarmRepository } from "@/src/application/interfaces/Ifarmrepository";
import { Farm } from "@/src/adapter/models/farm";

export class GetFarmByUserIdUsecase {
    constructor(private farmRepository: IFarmRepository) {}

    exec = async (userId: string): Promise<Farm> => {
        if (!userId || !userId.trim()) {
            throw new Error("User ID is required");
        }
        const farm = await this.farmRepository.findFarmByUserId(userId.trim());
        if (!farm) throw new Error("Farm not found for this user");
        return farm;
    };
}
