import { Request, Response, Router } from "express";
import { CreateFarmUsecase } from "@/src/application/usecases/farm/createFarmUsecase";
import { GetAllFarmsUsecase } from "@/src/application/usecases/farm/getAllFarmsUsecase";
import { GetFarmByIdUsecase } from "@/src/application/usecases/farm/getFarmByIdUsecase";
import { GetFarmByUserIdUsecase } from "@/src/application/usecases/farm/getFarmByUserIdUsecase";
import { GetFarmByCustomerIdUsecase } from "@/src/application/usecases/farm/getFarmByCustomerIdUsecase";
import { GetFarmByNameUsecase } from "@/src/application/usecases/farm/getFarmByNameUsecase";
import { UpdateFarmUsecase } from "@/src/application/usecases/farm/updateFarmUsecase";
import { DeleteFarmUsecase } from "@/src/application/usecases/farm/deleteFarmUsecase";
import { FarmRepositoryImpl } from "@/src/adapter/repositories/farmImpl";
import { AppDataSource } from "@/src/infrastructure/database";
import { authMiddleware, adminOnly } from "@/src/framework/middlewres";

export class FarmController {
    public router: Router = Router();
    private createFarmUsecase: CreateFarmUsecase;
    private getAllFarmsUsecase: GetAllFarmsUsecase;
    private getFarmByIdUsecase: GetFarmByIdUsecase;
    private getFarmByUserIdUsecase: GetFarmByUserIdUsecase;
    private getFarmByCustomerIdUsecase: GetFarmByCustomerIdUsecase;
    private getFarmByNameUsecase: GetFarmByNameUsecase;
    private updateFarmUsecase: UpdateFarmUsecase;
    private deleteFarmUsecase: DeleteFarmUsecase;

    constructor() {
        const farmRepo = new FarmRepositoryImpl(AppDataSource);
        this.createFarmUsecase = new CreateFarmUsecase(farmRepo);
        this.getAllFarmsUsecase = new GetAllFarmsUsecase(farmRepo);
        this.getFarmByIdUsecase = new GetFarmByIdUsecase(farmRepo);
        this.getFarmByUserIdUsecase = new GetFarmByUserIdUsecase(farmRepo);
        this.getFarmByCustomerIdUsecase = new GetFarmByCustomerIdUsecase(farmRepo);
        this.getFarmByNameUsecase = new GetFarmByNameUsecase(farmRepo);
        this.updateFarmUsecase = new UpdateFarmUsecase(farmRepo);
        this.deleteFarmUsecase = new DeleteFarmUsecase(farmRepo);

        // Current authenticated user's farm details (shortcut)
        this.router.get("/", authMiddleware, this.getMyFarmDetails.bind(this));
        this.router.put("/", authMiddleware, adminOnly, this.updateMyFarmDetails.bind(this));

        // 1. Create farm
        this.router.post("/create", authMiddleware, adminOnly, this.createFarm.bind(this));

        // 2. Get all farms
        this.router.get("/all", authMiddleware, adminOnly, this.getAllFarms.bind(this));

        // 4. Get farm by user ID
        this.router.get("/user/:userId", authMiddleware, this.getFarmByUserId.bind(this));

        // 5. Get farm by customer ID
        this.router.get("/customer/:customerId", authMiddleware, this.getFarmByCustomerId.bind(this));

        // 6. Get farm by name
        this.router.get("/search/name", authMiddleware, this.getFarmByName.bind(this));

        // 3. Get farm by ID
        this.router.get("/:id", authMiddleware, this.getFarmById.bind(this));

        // 7. Update farm by ID
        this.router.put("/:id", authMiddleware, adminOnly, this.updateFarm.bind(this));

        // 8. Delete farm by ID
        this.router.delete("/:id", authMiddleware, adminOnly, this.deleteFarm.bind(this));
    }

    async getMyFarmDetails(req: Request, res: Response) {
        try {
            const farmId = req.user?.farmId;
            if (!farmId) {
                return res.status(400).json({ message: "No farm associated with this user" });
            }
            const farm = await this.getFarmByIdUsecase.exec(farmId);
            return res.status(200).json({
                message: "Farm details fetched successfully",
                farm,
            });
        } catch (error: any) {
            return res.status(500).json({
                message: "Failed to fetch farm details",
                error: error.message || "Internal server error",
            });
        }
    }

    async updateMyFarmDetails(req: Request, res: Response) {
        try {
            const farmId = req.user?.farmId;
            if (!farmId) {
                return res.status(400).json({ message: "No farm associated with this user" });
            }
            const updated = await this.updateFarmUsecase.exec(farmId, req.body);
            return res.status(200).json({
                message: "Farm details updated successfully",
                farm: updated,
            });
        } catch (error: any) {
            return res.status(500).json({
                message: "Failed to update farm details",
                error: error.message || "Internal server error",
            });
        }
    }

    // 1. Create farm
    async createFarm(req: Request, res: Response) {
        try {
            const farm = await this.createFarmUsecase.exec(req.body);
            return res.status(201).json({
                message: "Farm created successfully",
                farm,
            });
        } catch (error: any) {
            return res.status(400).json({
                message: error.message || "Failed to create farm",
            });
        }
    }

    // 2. Get all farms
    async getAllFarms(req: Request, res: Response) {
        try {
            const farms = await this.getAllFarmsUsecase.exec();
            return res.status(200).json({
                message: "Farms fetched successfully",
                farms,
            });
        } catch (error: any) {
            return res.status(500).json({
                message: "Failed to fetch farms",
                error: error.message || "Internal server error",
            });
        }
    }

    // 3. Get farm by ID
    async getFarmById(req: Request, res: Response) {
        try {
            const farm = await this.getFarmByIdUsecase.exec(req.params.id as string);
            return res.status(200).json({
                message: "Farm fetched successfully",
                farm,
            });
        } catch (error: any) {
            return res.status(404).json({
                message: error.message || "Farm not found",
            });
        }
    }

    // 4. Get farm by user ID
    async getFarmByUserId(req: Request, res: Response) {
        try {
            const farm = await this.getFarmByUserIdUsecase.exec(req.params.userId as string);
            return res.status(200).json({
                message: "Farm fetched successfully",
                farm,
            });
        } catch (error: any) {
            return res.status(404).json({
                message: error.message || "Farm not found",
            });
        }
    }

    // 5. Get farm by customer ID
    async getFarmByCustomerId(req: Request, res: Response) {
        try {
            const farm = await this.getFarmByCustomerIdUsecase.exec(req.params.customerId as string);
            return res.status(200).json({
                message: "Farm fetched successfully",
                farm,
            });
        } catch (error: any) {
            return res.status(404).json({
                message: error.message || "Farm not found",
            });
        }
    }

    // 6. Get farm by name
    async getFarmByName(req: Request, res: Response) {
        try {
            const name = req.query.name as string;
            if (!name) {
                return res.status(400).json({ message: "Query parameter 'name' is required" });
            }
            const farms = await this.getFarmByNameUsecase.exec(name);
            return res.status(200).json({
                message: "Farms fetched successfully",
                farms,
            });
        } catch (error: any) {
            return res.status(400).json({
                message: error.message || "Failed to search farms",
            });
        }
    }

    // 7. Update farm
    async updateFarm(req: Request, res: Response) {
        try {
            const updated = await this.updateFarmUsecase.exec(req.params.id as string, req.body);
            return res.status(200).json({
                message: "Farm updated successfully",
                farm: updated,
            });
        } catch (error: any) {
            return res.status(400).json({
                message: error.message || "Failed to update farm",
            });
        }
    }

    // 8. Delete farm
    async deleteFarm(req: Request, res: Response) {
        try {
            await this.deleteFarmUsecase.exec(req.params.id as string);
            return res.status(200).json({
                message: "Farm deleted successfully",
            });
        } catch (error: any) {
            return res.status(400).json({
                message: error.message || "Failed to delete farm",
            });
        }
    }
}
