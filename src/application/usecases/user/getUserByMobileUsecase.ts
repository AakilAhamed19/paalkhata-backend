import { IUserRepository } from "@/src/application/interfaces/Iuserrepository";

export class GetUserByMobileUsecase {
    constructor(private userRepository: IUserRepository) {}

    exec = async (phoneNumber: string, farmId?: string) => {
        const user = await this.userRepository.findUserByMobile(phoneNumber, farmId);
        if (!user) throw new Error("User not found");
        return user;
    };
}
