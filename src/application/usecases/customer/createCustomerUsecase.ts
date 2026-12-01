import { ICustomerRepository } from "@/src/application/interfaces/Icustomerrepository";
import { CustomerEntity } from "@/src/adapter/models/customer";

export class CreateCustomerUsecase {
    constructor(private customerRepository: ICustomerRepository) {}

    exec = async (data: Partial<CustomerEntity>, farmId?: string) => {
        if (!data.name || !data.phone) {
            throw new Error("Customer name and phone are required");
        }
        return await this.customerRepository.createCustomer({ ...data, farmId });
    };
}
