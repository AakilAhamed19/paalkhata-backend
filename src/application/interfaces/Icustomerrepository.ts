import { CustomerEntity } from "@/src/adapter/models/customer";

export interface ICustomerRepository {
    createCustomer(data: Partial<CustomerEntity>): Promise<CustomerEntity>;
    getAllCustomers(farmId?: string): Promise<CustomerEntity[]>;
    findCustomerById(id: string, farmId?: string): Promise<CustomerEntity | null>;
    updateCustomer(id: string, data: Partial<CustomerEntity>, farmId?: string): Promise<CustomerEntity | null>;
    deleteCustomer(id: string, farmId?: string): Promise<{ affected?: number | null }>;
}
