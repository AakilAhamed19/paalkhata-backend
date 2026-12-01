import { IUserRepository } from "@/src/application/interfaces/Iuserrepository";

export class GetUserByNameUsecase {
    constructor(private userRepository: IUserRepository) {}

    exec = async (name: string, farmId?: string) => {
        return await this.userRepository.findUserByName(name, farmId);
    };
}
