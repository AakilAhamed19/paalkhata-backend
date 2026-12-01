import { Repository, DataSource } from "typeorm";
import { AttendanceEntity } from "@/src/adapter/models/attendance";
import { IAttendanceRepository } from "@/src/application/interfaces/Iattendancerepository";

export class AttendanceRepositoryImpl extends Repository<AttendanceEntity> implements IAttendanceRepository {
    constructor(dataSource: DataSource) {
        super(AttendanceEntity, dataSource.createEntityManager());
    }

    async recordAttendance(data: Partial<AttendanceEntity>): Promise<AttendanceEntity> {
        if (!data.employeeId || !data.date) {
            throw new Error("Employee ID and Date are required");
        }
        const where: any = { employeeId: data.employeeId, date: data.date };
        if (data.farmId) where.farmId = data.farmId;

        const existing = await this.findOne({ where });
        if (existing) {
            await this.update(existing.id, data);
            const updated = await this.findOne({ where: { id: existing.id } });
            return updated!;
        }
        const att = this.create(data);
        return await this.save(att);
    }

    async getAttendanceByDate(date: string, farmId?: string): Promise<AttendanceEntity[]> {
        const where: any = { date };
        if (farmId) where.farmId = farmId;
        return await this.find({ where });
    }

    async getAllAttendance(farmId?: string): Promise<AttendanceEntity[]> {
        const where: any = {};
        if (farmId) where.farmId = farmId;
        return await this.find({
            where: Object.keys(where).length > 0 ? where : undefined,
            order: { date: "DESC" },
        });
    }

    async findAttendanceById(id: string, farmId?: string): Promise<AttendanceEntity | null> {
        const where: any = { id };
        if (farmId) where.farmId = farmId;
        return await this.findOne({ where });
    }

    async updateAttendance(id: string, data: Partial<AttendanceEntity>, farmId?: string): Promise<AttendanceEntity | null> {
        const where: any = { id };
        if (farmId) where.farmId = farmId;
        await this.update(where, data);
        return await this.findOne({ where: { id } });
    }
}
