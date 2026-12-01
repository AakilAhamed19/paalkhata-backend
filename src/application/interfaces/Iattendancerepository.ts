import { AttendanceEntity } from "@/src/adapter/models/attendance";

export interface IAttendanceRepository {
    recordAttendance(data: Partial<AttendanceEntity>): Promise<AttendanceEntity>;
    getAttendanceByDate(date: string, farmId?: string): Promise<AttendanceEntity[]>;
    getAllAttendance(farmId?: string): Promise<AttendanceEntity[]>;
    findAttendanceById(id: string, farmId?: string): Promise<AttendanceEntity | null>;
    updateAttendance(id: string, data: Partial<AttendanceEntity>, farmId?: string): Promise<AttendanceEntity | null>;
}
