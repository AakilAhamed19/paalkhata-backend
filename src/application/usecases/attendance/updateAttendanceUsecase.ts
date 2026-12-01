import { IAttendanceRepository } from "@/src/application/interfaces/Iattendancerepository";
import { AttendanceEntity } from "@/src/adapter/models/attendance";

export class UpdateAttendanceUsecase {
    constructor(private attendanceRepository: IAttendanceRepository) {}

    exec = async (id: string, data: Partial<AttendanceEntity>, farmId?: string): Promise<AttendanceEntity> => {
        if (!id || !id.trim()) {
            throw new Error("Attendance ID is required");
        }
        const updated = await this.attendanceRepository.updateAttendance(id.trim(), data, farmId);
        if (!updated) {
            throw new Error("Attendance record not found");
        }
        return updated;
    };
}
