import { ICustomerRepository } from "@/src/application/interfaces/Icustomerrepository";

export class GetAllCustomersUsecase {
    constructor(private customerRepository: ICustomerRepository) {}

    exec = async (farmId?: string) => {
        return await this.customerRepository.getAllCustomers(farmId);
    };
}
