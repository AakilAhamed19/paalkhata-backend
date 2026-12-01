import { Request, Response, Router } from "express";
import { CreateCustomerUsecase } from "@/src/application/usecases/customer/createCustomerUsecase";
import { GetAllCustomersUsecase } from "@/src/application/usecases/customer/getAllCustomersUsecase";
import { GetCustomerByIdUsecase } from "@/src/application/usecases/customer/getCustomerByIdUsecase";
import { UpdateCustomerUsecase } from "@/src/application/usecases/customer/updateCustomerUsecase";
import { DeleteCustomerUsecase } from "@/src/application/usecases/customer/deleteCustomerUsecase";
import { CustomerRepositoryImpl } from "@/src/adapter/repositories/customerImpl";
import { AppDataSource } from "@/src/infrastructure/database";
import { authMiddleware } from "@/src/framework/middlewres";

export class CustomerController {
    public router: Router = Router();
    private createCustomerUsecase: CreateCustomerUsecase;
    private getAllCustomersUsecase: GetAllCustomersUsecase;
    private getCustomerByIdUsecase: GetCustomerByIdUsecase;
    private updateCustomerUsecase: UpdateCustomerUsecase;
    private deleteCustomerUsecase: DeleteCustomerUsecase;

    constructor() {
        const customerRepo = new CustomerRepositoryImpl(AppDataSource);
        this.createCustomerUsecase = new CreateCustomerUsecase(customerRepo);
        this.getAllCustomersUsecase = new GetAllCustomersUsecase(customerRepo);
        this.getCustomerByIdUsecase = new GetCustomerByIdUsecase(customerRepo);
        this.updateCustomerUsecase = new UpdateCustomerUsecase(customerRepo);
        this.deleteCustomerUsecase = new DeleteCustomerUsecase(customerRepo);

        this.router.get("/", authMiddleware, this.getCustomers.bind(this));
        this.router.post("/", authMiddleware, this.createCustomer.bind(this));
        this.router.get("/:id", authMiddleware, this.getCustomerById.bind(this));
        this.router.put("/:id", authMiddleware, this.updateCustomer.bind(this));
        this.router.delete("/:id", authMiddleware, this.deleteCustomer.bind(this));
    }

    async getCustomers(req: Request, res: Response) {
        try {
            const farmId = req.user?.farmId;
            const customers = await this.getAllCustomersUsecase.exec(farmId);
            return res.status(200).json({ message: "Customers fetched successfully", customers });
        } catch (error: any) {
            return res.status(500).json({ message: "Failed to fetch customers", error: error.message });
        }
    }

    async getCustomerById(req: Request, res: Response) {
        try {
            const farmId = req.user?.farmId;
            const customer = await this.getCustomerByIdUsecase.exec(req.params.id as string, farmId);
            return res.status(200).json({ message: "Customer fetched successfully", customer });
        } catch (error: any) {
            return res.status(404).json({ message: error.message || "Customer not found" });
        }
    }

    async createCustomer(req: Request, res: Response) {
        try {
            const farmId = req.user?.farmId;
            const customer = await this.createCustomerUsecase.exec(req.body, farmId);
            return res.status(201).json({ message: "Customer created successfully", customer });
        } catch (error: any) {
            return res.status(400).json({ message: "Failed to create customer", error: error.message });
        }
    }

    async updateCustomer(req: Request, res: Response) {
        try {
            const farmId = req.user?.farmId;
            const customer = await this.updateCustomerUsecase.exec(req.params.id as string, req.body, farmId);
            return res.status(200).json({ message: "Customer updated successfully", customer });
        } catch (error: any) {
            return res.status(400).json({ message: "Failed to update customer", error: error.message });
        }
    }

    async deleteCustomer(req: Request, res: Response) {
        try {
            const farmId = req.user?.farmId;
            await this.deleteCustomerUsecase.exec(req.params.id as string, farmId);
            return res.status(200).json({ message: "Customer deleted successfully" });
        } catch (error: any) {
            return res.status(400).json({ message: "Failed to delete customer", error: error.message });
        }
    }
}
