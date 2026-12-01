import { IFarmRepository } from "@/src/application/interfaces/Ifarmrepository";

export class DeleteFarmUsecase {
    constructor(private farmRepository: IFarmRepository) {}

    exec = async (id: string): Promise<boolean> => {
        if (!id || !id.trim()) {
            throw new Error("Farm ID is required");
        }
        const deleted = await this.farmRepository.deleteFarm(id.trim());
        if (!deleted) throw new Error("Farm not found or already deleted");
        return true;
    };
}
