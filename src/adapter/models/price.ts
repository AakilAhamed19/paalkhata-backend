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
// PRICE ENTITY (Scoped & Related to Farm)
// ==========================================
@Entity("prices")
export class PriceEntity {
    @PrimaryGeneratedColumn("uuid")
    id!: string;

    @Index()
    @Column({ type: "varchar", nullable: true })
    farmId!: string | null | undefined;

    @ManyToOne(() => Farm, (farm) => farm.prices, { onDelete: "CASCADE" })
    @JoinColumn({ name: "farmId" })
    farm?: Farm | null;

    @Column({ type: "varchar" })
    milkType!: string;

    @Column({ type: "float" })
    amount!: number;

    @Column({ type: "varchar" })
    effectiveFrom!: string;

    @CreateDateColumn()
    createdAt!: Date;
}