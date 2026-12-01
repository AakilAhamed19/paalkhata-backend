import { IFarmRepository } from "@/src/application/interfaces/Ifarmrepository";
import { Farm } from "@/src/adapter/models/farm";

export class GetAllFarmsUsecase {
    constructor(private farmRepository: IFarmRepository) {}

    exec = async (): Promise<Farm[]> => {
        return await this.farmRepository.getAllFarms();
    };
}
