import { User } from "@/src/adapter/models/user";

export interface IUserRepository {
    createUser(data: Partial<User>): Promise<User>;
    findUserByEmail(email: string): Promise<User | null>;
    findUserById(id: string): Promise<Partial<User> | null>;
    findUserByName(name: string, farmId?: string): Promise<Partial<User>[]>;
    findUserByMobile(phoneNumber: string, farmId?: string): Promise<Partial<User> | null>;
    getAllUsers(farmId?: string): Promise<Partial<User>[]>;
    countAdminUsers(): Promise<number>;
    updateUser(id: string, data: Partial<User>): Promise<Partial<User> | null>;
    deleteUser(id: string): Promise<{ affected?: number | null }>;
}
