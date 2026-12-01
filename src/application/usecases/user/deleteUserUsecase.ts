import { IUserRepository } from "@/src/application/interfaces/Iuserrepository";

export class DeleteUserUsecase {
    constructor(private userRepository: IUserRepository) {}

    exec = async (id: string) => {
        return await this.userRepository.deleteUser(id);
    };
}
