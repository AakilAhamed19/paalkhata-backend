import { Request, Response, Router } from "express";
import { CreateDeliveryUsecase } from "@/src/application/usecases/delivery/createDeliveryUsecase";
import { GetDeliveriesUsecase } from "@/src/application/usecases/delivery/getDeliveriesUsecase";
import { GetDeliveriesByFarmUsecase } from "@/src/application/usecases/delivery/getDeliveriesByFarmUsecase";
import { GetDeliveriesByAreaUsecase } from "@/src/application/usecases/delivery/getDeliveriesByAreaUsecase";
import { GetDeliveriesByUserUsecase } from "@/src/application/usecases/delivery/getDeliveriesByUserUsecase";
import { GetDeliveriesByStatusUsecase } from "@/src/application/usecases/delivery/getDeliveriesByStatusUsecase";
import { UpdateDeliveryUsecase } from "@/src/application/usecases/delivery/updateDeliveryUsecase";
import { UpdateDeliveryStatusUsecase } from "@/src/application/usecases/delivery/updateDeliveryStatusUsecase";
import { DeliveryRepositoryImpl } from "@/src/adapter/repositories/deliveryImpl";
import { AppDataSource } from "@/src/infrastructure/database";
import { authMiddleware } from "@/src/framework/middlewres";
import { DeliveryStatus } from "@/src/adapter/models/deliver";

export class DeliveryController {
    public router: Router = Router();
    private createDeliveryUsecase: CreateDeliveryUsecase;
    private getDeliveriesUsecase: GetDeliveriesUsecase;
    private getDeliveriesByFarmUsecase: GetDeliveriesByFarmUsecase;
    private getDeliveriesByAreaUsecase: GetDeliveriesByAreaUsecase;
    private getDeliveriesByUserUsecase: GetDeliveriesByUserUsecase;
    private getDeliveriesByStatusUsecase: GetDeliveriesByStatusUsecase;
    private updateDeliveryUsecase: UpdateDeliveryUsecase;
    private updateDeliveryStatusUsecase: UpdateDeliveryStatusUsecase;

    constructor() {
        const deliveryRepo = new DeliveryRepositoryImpl(AppDataSource);
        this.createDeliveryUsecase = new CreateDeliveryUsecase(deliveryRepo);
        this.getDeliveriesUsecase = new GetDeliveriesUsecase(deliveryRepo);
        this.getDeliveriesByFarmUsecase = new GetDeliveriesByFarmUsecase(deliveryRepo);
        this.getDeliveriesByAreaUsecase = new GetDeliveriesByAreaUsecase(deliveryRepo);
        this.getDeliveriesByUserUsecase = new GetDeliveriesByUserUsecase(deliveryRepo);
        this.getDeliveriesByStatusUsecase = new GetDeliveriesByStatusUsecase(deliveryRepo);
        this.updateDeliveryUsecase = new UpdateDeliveryUsecase(deliveryRepo);
        this.updateDeliveryStatusUsecase = new UpdateDeliveryStatusUsecase(deliveryRepo);

        // General list / by date
        this.router.get("/", authMiddleware, this.getDeliveries.bind(this));
        this.router.post("/", authMiddleware, this.createDelivery.bind(this));

        // Get by farm
        this.router.get("/farm/:farmId", authMiddleware, this.getDeliveriesByFarm.bind(this));

        // Get by area
        this.router.get("/area/:area", authMiddleware, this.getDeliveriesByArea.bind(this));

        // Get by user
        this.router.get("/user/:userId", authMiddleware, this.getDeliveriesByUser.bind(this));

        // Get by status
        this.router.get("/status/:status", authMiddleware, this.getDeliveriesByStatus.bind(this));

        // Edit full delivery details
        this.router.put("/:id", authMiddleware, this.updateDelivery.bind(this));

        // Update delivery status
        this.router.patch("/:id/status", authMiddleware, this.updateDeliveryStatus.bind(this));
        this.router.put("/:id/status", authMiddleware, this.updateDeliveryStatus.bind(this));
    }

    async getDeliveries(req: Request, res: Response) {
        try {
            const farmId = req.user?.farmId;
            const date = typeof req.query.date === "string" ? req.query.date : undefined;
            const deliveries = await this.getDeliveriesUsecase.exec(date, farmId);
            return res.status(200).json({ message: "Deliveries fetched successfully", deliveries });
        } catch (error: any) {
            return res.status(500).json({ message: "Failed to fetch deliveries", error: error.message });
        }
    }

    async createDelivery(req: Request, res: Response) {
        try {
            const farmId = req.user?.farmId;
            const delivery = await this.createDeliveryUsecase.exec(req.body, farmId);
            return res.status(201).json({ message: "Delivery recorded successfully", delivery });
        } catch (error: any) {
            return res.status(400).json({ message: "Failed to record delivery", error: error.message });
        }
    }

    async getDeliveriesByFarm(req: Request, res: Response) {
        try {
            const farmId = (req.params.farmId as string) || req.user?.farmId;
            if (!farmId) {
                return res.status(400).json({ message: "Farm ID is required" });
            }
            const deliveries = await this.getDeliveriesByFarmUsecase.exec(farmId);
            return res.status(200).json({ message: "Deliveries fetched successfully", deliveries });
        } catch (error: any) {
            return res.status(500).json({ message: "Failed to fetch deliveries by farm", error: error.message });
        }
    }

    async getDeliveriesByArea(req: Request, res: Response) {
        try {
            const farmId = req.user?.farmId;
            const area = req.params.area as string;
            const deliveries = await this.getDeliveriesByAreaUsecase.exec(area, farmId);
            return res.status(200).json({ message: "Deliveries fetched successfully", deliveries });
        } catch (error: any) {
            return res.status(500).json({ message: "Failed to fetch deliveries by area", error: error.message });
        }
    }

    async getDeliveriesByUser(req: Request, res: Response) {
        try {
            const farmId = req.user?.farmId;
            const userId = req.params.userId as string;
            const deliveries = await this.getDeliveriesByUserUsecase.exec(userId, farmId);
            return res.status(200).json({ message: "Deliveries fetched successfully", deliveries });
        } catch (error: any) {
            return res.status(500).json({ message: "Failed to fetch deliveries by user", error: error.message });
        }
    }

    async getDeliveriesByStatus(req: Request, res: Response) {
        try {
            const farmId = req.user?.farmId;
            const status = req.params.status as DeliveryStatus;
            const deliveries = await this.getDeliveriesByStatusUsecase.exec(status, farmId);
            return res.status(200).json({ message: "Deliveries fetched successfully", deliveries });
        } catch (error: any) {
            return res.status(500).json({ message: "Failed to fetch deliveries by status", error: error.message });
        }
    }

    async updateDelivery(req: Request, res: Response) {
        try {
            const farmId = req.user?.farmId;
            const id = req.params.id as string;
            const delivery = await this.updateDeliveryUsecase.exec(id, req.body, farmId);
            return res.status(200).json({ message: "Delivery updated successfully", delivery });
        } catch (error: any) {
            return res.status(400).json({ message: error.message || "Failed to update delivery" });
        }
    }

    async updateDeliveryStatus(req: Request, res: Response) {
        try {
            const farmId = req.user?.farmId;
            const id = req.params.id as string;
            const { status } = req.body ?? {};
            if (!status) {
                return res.status(400).json({ message: "Status is required in body" });
            }
            const delivery = await this.updateDeliveryStatusUsecase.exec(id, status as DeliveryStatus, farmId);
            return res.status(200).json({ message: "Delivery status updated successfully", delivery });
        } catch (error: any) {
            return res.status(400).json({ message: error.message || "Failed to update delivery status" });
        }
    }
}
