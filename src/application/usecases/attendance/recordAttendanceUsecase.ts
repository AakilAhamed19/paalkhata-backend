import { IAttendanceRepository } from "@/src/application/interfaces/Iattendancerepository";
import { AttendanceEntity } from "@/src/adapter/models/attendance";

export class RecordAttendanceUsecase {
    constructor(private attendanceRepository: IAttendanceRepository) {}

    exec = async (data: Partial<AttendanceEntity>, farmId?: string) => {
        return await this.attendanceRepository.recordAttendance({ ...data, farmId });
    };
}
