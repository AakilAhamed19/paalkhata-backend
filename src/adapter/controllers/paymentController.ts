import { Request, Response, Router } from "express";
import { CreatePaymentUsecase } from "@/src/application/usecases/payment/createPaymentUsecase";
import { GetPaymentsUsecase } from "@/src/application/usecases/payment/getPaymentsUsecase";
import { UpdatePaymentUsecase } from "@/src/application/usecases/payment/updatePaymentUsecase";
import { PaymentRepositoryImpl } from "@/src/adapter/repositories/paymentImpl";
import { AppDataSource } from "@/src/infrastructure/database";
import { authMiddleware } from "@/src/framework/middlewres";

export class PaymentController {
    public router: Router = Router();
    private createPaymentUsecase: CreatePaymentUsecase;
    private getPaymentsUsecase: GetPaymentsUsecase;
    private updatePaymentUsecase: UpdatePaymentUsecase;

    constructor() {
        const paymentRepo = new PaymentRepositoryImpl(AppDataSource);
        this.createPaymentUsecase = new CreatePaymentUsecase(paymentRepo);
        this.getPaymentsUsecase = new GetPaymentsUsecase(paymentRepo);
        this.updatePaymentUsecase = new UpdatePaymentUsecase(paymentRepo);

        this.router.get("/", authMiddleware, this.getPayments.bind(this));
        this.router.post("/", authMiddleware, this.createPayment.bind(this));
        this.router.put("/:id", authMiddleware, this.updatePayment.bind(this));
        this.router.patch("/:id", authMiddleware, this.updatePayment.bind(this));
    }

    async getPayments(req: Request, res: Response) {
        try {
            const farmId = req.user?.farmId;
            const payments = await this.getPaymentsUsecase.exec(farmId);
            return res.status(200).json({ message: "Payments fetched successfully", payments });
        } catch (error: any) {
            return res.status(500).json({ message: "Failed to fetch payments", error: error.message });
        }
    }

    async createPayment(req: Request, res: Response) {
        try {
            const farmId = req.user?.farmId;
            const payment = await this.createPaymentUsecase.exec(req.body, farmId);
            return res.status(201).json({ message: "Payment recorded successfully", payment });
        } catch (error: any) {
            return res.status(400).json({ message: "Failed to record payment", error: error.message });
        }
    }

    async updatePayment(req: Request, res: Response) {
        try {
            const farmId = req.user?.farmId;
            const id = req.params.id as string;
            const payment = await this.updatePaymentUsecase.exec(id, req.body, farmId);
            return res.status(200).json({ message: "Payment updated successfully", payment });
        } catch (error: any) {
            return res.status(400).json({ message: error.message || "Failed to update payment" });
        }
    }
}
