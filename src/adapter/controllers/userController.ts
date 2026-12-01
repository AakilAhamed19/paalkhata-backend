import { Request, Response, Router } from "express";
import { CreateUserByAdminUsecase } from "@/src/application/usecases/user/createUserByAdminUsecase";
import { UpdatePasswordUsecase } from "@/src/application/usecases/user/updatePasswordUsecase";
import { GetAllUsersUsecase } from "@/src/application/usecases/user/getAllUsersUsecase";
import { GetUserByIdUsecase } from "@/src/application/usecases/user/getUserByIdUsecase";
import { GetUserByNameUsecase } from "@/src/application/usecases/user/getUserByNameUsecase";
import { GetUserByMobileUsecase } from "@/src/application/usecases/user/getUserByMobileUsecase";
import { GetUserByEmailUsecase } from "@/src/application/usecases/user/getUserByEmailUsecase";
import { UpdateUserUsecase } from "@/src/application/usecases/user/updateUserUsecase";
import { DeleteUserUsecase } from "@/src/application/usecases/user/deleteUserUsecase";
import { UserRepositoryImpl } from "@/src/adapter/repositories/userImpl";
import { AppDataSource } from "@/src/infrastructure/database";
import { authMiddleware, adminOnly } from "@/src/framework/middlewres";

export class UserController {
    public router: Router = Router();
    private createUserByAdminUsecase: CreateUserByAdminUsecase;
    private updatePasswordUsecase: UpdatePasswordUsecase;
    private getAllUsersUsecase: GetAllUsersUsecase;
    private getUserByIdUsecase: GetUserByIdUsecase;
    private getUserByNameUsecase: GetUserByNameUsecase;
    private getUserByMobileUsecase: GetUserByMobileUsecase;
    private getUserByEmailUsecase: GetUserByEmailUsecase;
    private updateUserUsecase: UpdateUserUsecase;
    private deleteUserUsecase: DeleteUserUsecase;

    constructor() {
        const userRepo = new UserRepositoryImpl(AppDataSource);

        this.createUserByAdminUsecase = new CreateUserByAdminUsecase(userRepo);
        this.updatePasswordUsecase = new UpdatePasswordUsecase(userRepo);
        this.getAllUsersUsecase = new GetAllUsersUsecase(userRepo);
        this.getUserByIdUsecase = new GetUserByIdUsecase(userRepo);
        this.getUserByNameUsecase = new GetUserByNameUsecase(userRepo);
        this.getUserByMobileUsecase = new GetUserByMobileUsecase(userRepo);
        this.getUserByEmailUsecase = new GetUserByEmailUsecase(userRepo);
        this.updateUserUsecase = new UpdateUserUsecase(userRepo);
        this.deleteUserUsecase = new DeleteUserUsecase(userRepo);

        // When mounted at /api/users
        this.router.get("/", authMiddleware, this.getAllUsers.bind(this));
        this.router.post("/add", authMiddleware, adminOnly, this.createUserByAdmin.bind(this));
        this.router.post("/update-password", authMiddleware, this.updatePassword.bind(this));
        this.router.post("/change-temporary-password", authMiddleware, this.updatePassword.bind(this));

        this.router.get("/name/:name", authMiddleware, this.getUserByName.bind(this));
        this.router.get("/mobile/:phoneNumber", authMiddleware, this.getUserByMobile.bind(this));
        this.router.get("/email/:email", authMiddleware, this.getUserByEmail.bind(this));

        this.router.get("/:id", authMiddleware, this.getUserById.bind(this));
        this.router.put("/:id", authMiddleware, this.updateUser.bind(this));
        this.router.delete("/:id", authMiddleware, this.deleteUser.bind(this));
    }

    async createUserByAdmin(req: Request, res: Response) {
        try {
            const adminUserId = req.user?.userId;
            if (!adminUserId) {
                return res.status(401).json({ message: "Unauthorized" });
            }
            const { name, email, phoneNumber } = req.body ?? {};
            const result = await this.createUserByAdminUsecase.exec(adminUserId, {
                name,
                email,
                phoneNumber,
            });
            return res.status(201).json(result);
        } catch (error: any) {
            return res.status(400).json({ message: error.message || "Failed to create user" });
        }
    }

    async updatePassword(req: Request, res: Response) {
        try {
            const userId = req.user?.userId;
            if (!userId) {
                return res.status(401).json({ message: "Unauthorized" });
            }
            const { currentPassword, newPassword } = req.body ?? {};
            const result = await this.updatePasswordUsecase.exec(userId, currentPassword, newPassword);
            return res.status(200).json(result);
        } catch (error: any) {
            return res.status(400).json({ message: error.message || "Failed to update password" });
        }
    }

    async getAllUsers(req: Request, res: Response) {
        try {
            const farmId = req.user?.farmId;
            const users = await this.getAllUsersUsecase.exec(farmId);
            return res.status(200).json({ message: "Users fetched successfully", users });
        } catch (error: any) {
            return res.status(500).json({ message: "Failed to fetch users", error: error.message });
        }
    }

    async getUserById(req: Request, res: Response) {
        try {
            const user = await this.getUserByIdUsecase.exec(req.params.id as string);
            return res.status(200).json({ message: "User fetched successfully", user });
        } catch (error: any) {
            return res.status(404).json({ message: error.message || "User not found" });
        }
    }

    async getUserByName(req: Request, res: Response) {
        try {
            const farmId = req.user?.farmId;
            const users = await this.getUserByNameUsecase.exec(req.params.name as string, farmId);
            return res.status(200).json({ message: "Users fetched successfully", users });
        } catch (error: any) {
            return res.status(500).json({ message: "Failed to search users", error: error.message });
        }
    }

    async getUserByMobile(req: Request, res: Response) {
        try {
            const farmId = req.user?.farmId;
            const user = await this.getUserByMobileUsecase.exec(req.params.phoneNumber as string, farmId);
            return res.status(200).json({ message: "User fetched successfully", user });
        } catch (error: any) {
            return res.status(404).json({ message: error.message || "User not found" });
        }
    }

    async getUserByEmail(req: Request, res: Response) {
        try {
            const user = await this.getUserByEmailUsecase.exec(req.params.email as string);
            return res.status(200).json({ message: "User fetched successfully", user });
        } catch (error: any) {
            return res.status(404).json({ message: error.message || "User not found" });
        }
    }

    async updateUser(req: Request, res: Response) {
        try {
            const updated = await this.updateUserUsecase.exec(req.params.id as string, req.body);
            return res.status(200).json({ message: "User updated successfully", user: updated });
        } catch (error: any) {
            return res.status(400).json({ message: "Failed to update user", error: error.message });
        }
    }

    async deleteUser(req: Request, res: Response) {
        try {
            await this.deleteUserUsecase.exec(req.params.id as string);
            return res.status(200).json({ message: "User deleted successfully" });
        } catch (error: any) {
            return res.status(400).json({ message: "Failed to delete user", error: error.message });
        }
    }
}
