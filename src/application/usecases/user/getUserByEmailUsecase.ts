import { IUserRepository } from "@/src/application/interfaces/Iuserrepository";

export class GetUserByEmailUsecase {
    constructor(private userRepository: IUserRepository) {}

    exec = async (email: string) => {
        const user = await this.userRepository.findUserByEmail(email.trim().toLowerCase());
        if (!user) throw new Error("User not found");
        return {
            id: user.id,
            name: user.name,
            email: user.email,
            phoneNumber: user.phoneNumber,
            role: user.role,
            isVerified: user.isVerified,
            farmId: user.farmId,
            farmName: user.farmName,
        };
    };
}
