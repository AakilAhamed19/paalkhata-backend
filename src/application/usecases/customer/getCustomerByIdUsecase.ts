import { ICustomerRepository } from "@/src/application/interfaces/Icustomerrepository";

export class GetCustomerByIdUsecase {
    constructor(private customerRepository: ICustomerRepository) {}

    exec = async (id: string, farmId?: string) => {
        const customer = await this.customerRepository.findCustomerById(id, farmId);
        if (!customer) throw new Error("Customer not found");
        return customer;
    };
}
