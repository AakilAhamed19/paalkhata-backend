import { IUserRepository } from "@/src/application/interfaces/Iuserrepository";

export class GetUserByIdUsecase {
    constructor(private userRepository: IUserRepository) {}

    exec = async (id: string) => {
        const user = await this.userRepository.findUserById(id);
        if (!user) throw new Error("User not found");
        return user;
    };
}
