import { IAttendanceRepository } from "@/src/application/interfaces/Iattendancerepository";

export class GetAttendanceUsecase {
    constructor(private attendanceRepository: IAttendanceRepository) {}

    exec = async (date?: string, farmId?: string) => {
        let targetDate: string = new Date().toISOString().split("T")[0]!;
        if (date && typeof date === "string" && date.trim().length > 0) {
            targetDate = date.trim();
        }
        return await this.attendanceRepository.getAttendanceByDate(targetDate, farmId);
    };
}
