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
// CUSTOMER ENTITY (Scoped & Related to Farm)
// ==========================================
@Entity("customers")
export class CustomerEntity {
    @PrimaryGeneratedColumn("uuid")
    id!: string;

    @Index()
    @Column({ type: "varchar", nullable: true })
    farmId!: string | null | undefined;

    @ManyToOne(() => Farm, (farm) => farm.customers, { onDelete: "CASCADE" })
    @JoinColumn({ name: "farmId" })
    farm?: Farm | null;

    @Column({ type: "varchar" })
    name!: string;

    @Column({ type: "varchar" })
    phone!: string;

    @Column({ type: "varchar" })
    area!: string;

    @Column({ type: "varchar", default: "cow" })
    milkType!: string;

    @Column({ type: "float", default: 0 })
    morningQty!: number;

    @Column({ type: "float", default: 0 })
    eveningQty!: number;

    @Column({ type: "float", nullable: true })
    priceOverride!: number | null;

    @Column({ type: "varchar" })
    startDate!: string;

    @Column({ type: "boolean", default: true })
    active!: boolean;

    @Column({ type: "varchar", default: "retail" })
    customerType!: "retail" | "wholesale";

    @Column({ type: "varchar", nullable: true })
    businessName!: string | null;

    @CreateDateColumn()
    createdAt!: Date;
}
