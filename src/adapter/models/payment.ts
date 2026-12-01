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
// PAYMENT ENTITY (Scoped & Related to Farm)
// ==========================================
@Entity("payments")
export class PaymentEntity {
    @PrimaryGeneratedColumn("uuid")
    id!: string;

    @Index()
    @Column({ type: "varchar", nullable: true })
    farmId!: string | null | undefined;

    @ManyToOne(() => Farm, (farm) => farm.payments, { onDelete: "CASCADE" })
    @JoinColumn({ name: "farmId" })
    farm?: Farm | null;

    @Column({ type: "varchar" })
    customerId!: string;

    @Column({ type: "varchar" })
    date!: string;

    @Column({ type: "float" })
    amount!: number;

    @Column({ type: "varchar", default: "cash" })
    mode!: "cash" | "upi" | "bank";

    @Column({ type: "text", nullable: true })
    note!: string | null;

    @CreateDateColumn()
    createdAt!: Date;
}
