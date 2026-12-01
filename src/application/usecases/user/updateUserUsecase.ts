import { IUserRepository } from "@/src/application/interfaces/Iuserrepository";
import { User } from "@/src/adapter/models/user";

export class UpdateUserUsecase {
    constructor(private userRepository: IUserRepository) {}

    exec = async (id: string, data: Partial<User>) => {
        return await this.userRepository.updateUser(id, data);
    };
}
