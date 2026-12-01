import { Repository, DataSource } from "typeorm";
import { User } from "@/src/adapter/models/user";
import { IUserRepository } from "@/src/application/interfaces/Iuserrepository";

export class UserRepositoryImpl extends Repository<User> implements IUserRepository {
    constructor(dataSource: DataSource) {
        super(User, dataSource.createEntityManager());
    }

    async createUser(data: Partial<User>): Promise<User> {
        const user = this.create(data);
        return await this.save(user);
    }

    async findUserByEmail(email: string): Promise<User | null> {
        return await this.findOne({
            where: { email },
        });
    }

    async findUserById(id: string): Promise<Partial<User> | null> {
        return await this.findOne({
            where: { id },
            select: {
                id: true,
                name: true,
                email: true,
                phoneNumber: true,
                role: true,
                isVerified: true,
                farmId: true,
                farmName: true,
            },
        });
    }

    async findUserByName(name: string, farmId?: string): Promise<Partial<User>[]> {
        const where: any = { name };
        if (farmId) where.farmId = farmId;
        return await this.find({
            where,
            select: {
                id: true,
                name: true,
                email: true,
                phoneNumber: true,
                role: true,
                farmId: true,
                farmName: true,
            },
        });
    }

    async findUserByMobile(phoneNumber: string, farmId?: string): Promise<Partial<User> | null> {
        const where: any = { phoneNumber };
        if (farmId) where.farmId = farmId;
        return await this.findOne({
            where,
            select: {
                id: true,
                name: true,
                email: true,
                phoneNumber: true,
                role: true,
                farmId: true,
                farmName: true,
            },
        });
    }

    async getAllUsers(farmId?: string): Promise<Partial<User>[]> {
        const where: any = {};
        if (farmId) where.farmId = farmId;
        return await this.find({
            where: Object.keys(where).length > 0 ? where : undefined,
            select: {
                id: true,
                name: true,
                email: true,
                phoneNumber: true,
                role: true,
                isVerified: true,
                farmId: true,
                farmName: true,
            },
        });
    }

    async countAdminUsers(): Promise<number> {
        return await this.count({
            where: { role: "admin", isVerified: true },
        });
    }

    async updateUser(id: string, data: Partial<User>): Promise<Partial<User> | null> {
        await this.update({ id }, data);
        return await this.findUserById(id);
    }

    async deleteUser(id: string): Promise<{ affected?: number | null }> {
        return await this.delete({ id });
    }
}
