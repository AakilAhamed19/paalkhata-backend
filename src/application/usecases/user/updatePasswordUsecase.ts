import bcrypt from "bcrypt";
import { IUserRepository } from "@/src/application/interfaces/Iuserrepository";

export class UpdatePasswordUsecase {
    constructor(private userRepository: IUserRepository) {}

    exec = async (
        userId: string,
        currentPassword: string,
        newPassword: string
    ) => {
        if (!currentPassword || !newPassword) {
            throw new Error("Current and new passwords are required");
        }

        if (newPassword.length < 8) {
            throw new Error("Password must contain at least 8 characters");
        }

        const user = await this.userRepository.findUserById(userId);
        if (!user || !user.email) {
            throw new Error("User not found");
        }

        const fullUser = await this.userRepository.findUserByEmail(user.email);
        if (!fullUser) {
            throw new Error("User not found");
        }

        const isMatch = await bcrypt.compare(currentPassword, fullUser.password);
        if (!isMatch) {
            throw new Error("Current password is incorrect");
        }

        const hashedPassword = await bcrypt.hash(newPassword, 10);
        await this.userRepository.updateUser(userId, {
            password: hashedPassword,
            mustChangePassword: false,
        });

        return { message: "Password updated successfully" };
    };
}
