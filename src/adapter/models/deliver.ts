import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn,
    Index,
    ManyToOne,
    JoinColumn,
} from "typeorm";
import { Farm } from "@/src/adapter/models/farm";
import { CustomerEntity } from "@/src/adapter/models/customer";
import { User } from "@/src/adapter/models/user";

export type DeliveryStatus = "pending" | "delivered" | "cancelled" | "skipped";

// ==========================================
// DELIVERY ENTITY (Scoped & Related to Farm)
// ==========================================
@Entity("deliveries")
export class DeliveryEntity {
    @PrimaryGeneratedColumn("uuid")
    id!: string;

    @Index()
    @Column({ type: "varchar", nullable: true })
    farmId!: string | null | undefined;

    @ManyToOne(() => Farm, (farm) => farm.deliveries, { onDelete: "CASCADE" })
    @JoinColumn({ name: "farmId" })
    farm?: Farm | null;

    @Index()
    @Column({ type: "varchar" })
    customerId!: string;

    @ManyToOne(() => CustomerEntity, { onDelete: "CASCADE", nullable: true })
    @JoinColumn({ name: "customerId" })
    customer?: CustomerEntity | null;

    @Index()
    @Column({ type: "varchar", nullable: true })
    userId?: string | null;

    @ManyToOne(() => User, { onDelete: "SET NULL", nullable: true })
    @JoinColumn({ name: "userId" })
    user?: User | null;

    @Column({ type: "varchar", nullable: true })
    area?: string | null;

    @Column({ type: "varchar" })
    date!: string;

    @Column({ type: "varchar" })
    shift!: "morning" | "evening";

    @Column({ type: "float" })
    quantity!: number;

    @Column({ type: "float" })
    unitPrice!: number;

    @Column({ type: "varchar", default: "pending" })
    status!: DeliveryStatus;

    @CreateDateColumn()
    createdAt!: Date;
}
