import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn,
    Index,
    ManyToOne,
    OneToMany,
    JoinColumn,
} from "typeorm";
import { Farm } from "@/src/adapter/models/farm";

// ==========================================
// ATTENDANCE ENTITY (Scoped & Related to Farm)
// ==========================================
@Entity("attendances")
export class AttendanceEntity {
    @PrimaryGeneratedColumn("uuid")
    id!: string;

    @Index()
    @Column({ type: "varchar", nullable: true })
    farmId!: string | null | undefined;

    @ManyToOne(() => Farm, (farm) => farm.attendances, { onDelete: "CASCADE" })
    @JoinColumn({ name: "farmId" })
    farm?: Farm | null;

    @Column({ type: "varchar" })
    employeeId!: string;

    @Column({ type: "varchar" })
    date!: string;

    @Column({ type: "varchar", default: "present" })
    status!: "present" | "half-day" | "absent";

    @Column({ type: "text", nullable: true })
    notes!: string | null;

    @CreateDateColumn()
    createdAt!: Date;
}
