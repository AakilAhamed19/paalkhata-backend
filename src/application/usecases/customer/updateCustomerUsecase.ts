import { ICustomerRepository } from "@/src/application/interfaces/Icustomerrepository";
import { CustomerEntity } from "@/src/adapter/models/customer";

export class UpdateCustomerUsecase {
    constructor(private customerRepository: ICustomerRepository) {}

    exec = async (id: string, data: Partial<CustomerEntity>, farmId?: string) => {
        const updated = await this.customerRepository.updateCustomer(id, data, farmId);
        if (!updated) throw new Error("Customer not found");
        return updated;
    };
}
