import bcrypt from "bcrypt";
import { randomBytes } from "crypto";
import { IUserRepository } from "@/src/application/interfaces/Iuserrepository";
import { sendEmployeeCredentialsEmail } from "@/src/shared/email.service";

export class CreateUserByAdminUsecase {
    constructor(private userRepository: IUserRepository) {}

    exec = async (
        adminUserId: string,
        data: { name: string; email: string; phoneNumber: string }
    ) => {
        const name = data.name.trim();
        const email = data.email.trim().toLowerCase();
        const phoneNumber = data.phoneNumber.trim();

        if (!name || !email || !phoneNumber) {
            throw new Error("All fields are required");
        }

        const adminUser = await this.userRepository.findUserById(adminUserId);
        if (!adminUser || adminUser.role !== "admin") {
            throw new Error("Only an admin can create an employee account");
        }

        const existingUser = await this.userRepository.findUserByEmail(email);
        if (existingUser) {
            throw new Error("Email already registered");
        }

        const temporaryPassword = randomBytes(4).toString("hex");
        const hashedPassword = await bcrypt.hash(temporaryPassword, 10);

        const newUser = await this.userRepository.createUser({
            name,
            farmId: adminUser.farmId,
            farmName: adminUser.farmName,
            email,
            phoneNumber,
            password: hashedPassword,
            role: "employee",
            isVerified: true,
            mustChangePassword: true,
        });

        await sendEmployeeCredentialsEmail(name, email, temporaryPassword);

        return {
            message: "Employee account created and credentials emailed successfully",
            user: {
                id: newUser.id,
                name: newUser.name,
                email: newUser.email,
                phoneNumber: newUser.phoneNumber,
                role: newUser.role,
                farmId: newUser.farmId,
                farmName: newUser.farmName,
            },
        };
    };
}
