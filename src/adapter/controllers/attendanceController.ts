import { Request, Response, Router } from "express";
import { RecordAttendanceUsecase } from "@/src/application/usecases/attendance/recordAttendanceUsecase";
import { GetAttendanceUsecase } from "@/src/application/usecases/attendance/getAttendanceUsecase";
import { UpdateAttendanceUsecase } from "@/src/application/usecases/attendance/updateAttendanceUsecase";
import { AttendanceRepositoryImpl } from "@/src/adapter/repositories/attendanceImpl";
import { AppDataSource } from "@/src/infrastructure/database";
import { authMiddleware } from "@/src/framework/middlewres";

export class AttendanceController {
    public router: Router = Router();
    private recordAttendanceUsecase: RecordAttendanceUsecase;
    private getAttendanceUsecase: GetAttendanceUsecase;
    private updateAttendanceUsecase: UpdateAttendanceUsecase;

    constructor() {
        const attendanceRepo = new AttendanceRepositoryImpl(AppDataSource);
        this.recordAttendanceUsecase = new RecordAttendanceUsecase(attendanceRepo);
        this.getAttendanceUsecase = new GetAttendanceUsecase(attendanceRepo);
        this.updateAttendanceUsecase = new UpdateAttendanceUsecase(attendanceRepo);

        this.router.get("/", authMiddleware, this.getAttendance.bind(this));
        this.router.post("/", authMiddleware, this.recordAttendance.bind(this));
        this.router.put("/:id", authMiddleware, this.updateAttendance.bind(this));
        this.router.patch("/:id", authMiddleware, this.updateAttendance.bind(this));
    }

    async getAttendance(req: Request, res: Response) {
        try {
            const farmId = req.user?.farmId;
            const dateParam = typeof req.query.date === "string" ? req.query.date : undefined;
            const attendance = await this.getAttendanceUsecase.exec(dateParam, farmId);
            return res.status(200).json({ message: "Attendance fetched successfully", attendance });
        } catch (error: any) {
            return res.status(500).json({ message: "Failed to fetch attendance", error: error.message });
        }
    }

    async recordAttendance(req: Request, res: Response) {
        try {
            const farmId = req.user?.farmId;
            const attendance = await this.recordAttendanceUsecase.exec(req.body, farmId);
            return res.status(200).json({ message: "Attendance recorded successfully", attendance });
        } catch (error: any) {
            return res.status(400).json({ message: "Failed to record attendance", error: error.message });
        }
    }

    async updateAttendance(req: Request, res: Response) {
        try {
            const farmId = req.user?.farmId;
            const id = req.params.id as string;
            const attendance = await this.updateAttendanceUsecase.exec(id, req.body, farmId);
            return res.status(200).json({ message: "Attendance updated successfully", attendance });
        } catch (error: any) {
            return res.status(400).json({ message: error.message || "Failed to update attendance" });
        }
    }
}
