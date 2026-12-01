import { Request, Response, Router } from "express";
import { CreatePriceUsecase } from "@/src/application/usecases/price/createPriceUsecase";
import { GetPricesUsecase } from "@/src/application/usecases/price/getPricesUsecase";
import { UpdatePriceUsecase } from "@/src/application/usecases/price/updatePriceUsecase";
import { DeletePriceUsecase } from "@/src/application/usecases/price/deletePriceUsecase";
import { PriceRepositoryImpl } from "@/src/adapter/repositories/priceImpl";
import { AppDataSource } from "@/src/infrastructure/database";
import { authMiddleware, adminOnly } from "@/src/framework/middlewres";

export class PriceController {
    public router: Router = Router();
    private createPriceUsecase: CreatePriceUsecase;
    private getPricesUsecase: GetPricesUsecase;
    private updatePriceUsecase: UpdatePriceUsecase;
    private deletePriceUsecase: DeletePriceUsecase;

    constructor() {
        const priceRepo = new PriceRepositoryImpl(AppDataSource);
        this.createPriceUsecase = new CreatePriceUsecase(priceRepo);
        this.getPricesUsecase = new GetPricesUsecase(priceRepo);
        this.updatePriceUsecase = new UpdatePriceUsecase(priceRepo);
        this.deletePriceUsecase = new DeletePriceUsecase(priceRepo);

        this.router.get("/", authMiddleware, this.getPrices.bind(this));
        this.router.post("/", authMiddleware, adminOnly, this.createPrice.bind(this));
        this.router.put("/:id", authMiddleware, adminOnly, this.updatePrice.bind(this));
        this.router.delete("/:id", authMiddleware, adminOnly, this.deletePrice.bind(this));
    }

    async getPrices(req: Request, res: Response) {
        try {
            const farmId = req.user?.farmId;
            const prices = await this.getPricesUsecase.exec(farmId);
            return res.status(200).json({ message: "Prices fetched successfully", prices });
        } catch (error: any) {
            return res.status(500).json({ message: "Failed to fetch prices", error: error.message });
        }
    }

    async createPrice(req: Request, res: Response) {
        try {
            const farmId = req.user?.farmId;
            const price = await this.createPriceUsecase.exec(req.body, farmId);
            return res.status(201).json({ message: "Price saved successfully", price });
        } catch (error: any) {
            return res.status(400).json({ message: "Failed to save price", error: error.message });
        }
    }

    async updatePrice(req: Request, res: Response) {
        try {
            const farmId = req.user?.farmId;
            const id = req.params.id as string;
            const price = await this.updatePriceUsecase.exec(id, req.body, farmId);
            return res.status(200).json({ message: "Price updated successfully", price });
        } catch (error: any) {
            return res.status(400).json({ message: error.message || "Failed to update price" });
        }
    }

    async deletePrice(req: Request, res: Response) {
        try {
            const farmId = req.user?.farmId;
            const id = req.params.id as string;
            await this.deletePriceUsecase.exec(id, farmId);
            return res.status(200).json({ message: "Price deleted successfully" });
        } catch (error: any) {
            return res.status(400).json({ message: error.message || "Failed to delete price" });
        }
    }
}
