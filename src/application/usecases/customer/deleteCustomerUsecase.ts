import { ICustomerRepository } from "@/src/application/interfaces/Icustomerrepository";

export class DeleteCustomerUsecase {
    constructor(private customerRepository: ICustomerRepository) {}

    exec = async (id: string, farmId?: string) => {
        return await this.customerRepository.deleteCustomer(id, farmId);
    };
}
