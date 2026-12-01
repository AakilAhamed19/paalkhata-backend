import { IUserRepository } from "@/src/application/interfaces/Iuserrepository";

export class GetAllUsersUsecase {
    constructor(private userRepository: IUserRepository) {}

    exec = async (farmId?: string) => {
        return await this.userRepository.getAllUsers(farmId);
    };
}
