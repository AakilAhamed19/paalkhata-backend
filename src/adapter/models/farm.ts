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
import { User } from "@/src/adapter/models/user";
import { CustomerEntity } from "@/src/adapter/models/customer";
import { DeliveryEntity } from "@/src/adapter/models/deliver";
import { PaymentEntity } from "@/src/adapter/models/payment";
import { PriceEntity } from "@/src/adapter/models/price";
import { AttendanceEntity } from "@/src/adapter/models/attendance";


// ==========================================
// FARM ENTITY (Core Organization / Farm)
// ==========================================
@Entity("farms")
export class Farm {
    @PrimaryGeneratedColumn("uuid")
    id!: string;

    @Column({ type: "varchar" })
    name!: string;

    @Column({ type: "varchar", nullable: true })
    ownerEmail!: string | null;

    @Column({ type: "varchar", nullable: true })
    phoneNumber!: string | null;

    @Column({ type: "varchar", nullable: true })
    address!: string | null;

    @CreateDateColumn()
    createdAt!: Date;

    // Relational links to all entities belonging to this farm
    @OneToMany(() => User, (user) => user.farm)
    users!: User[];

    @OneToMany(() => CustomerEntity, (customer) => customer.farm)
    customers!: CustomerEntity[];

    @OneToMany(() => DeliveryEntity, (delivery) => delivery.farm)
    deliveries!: DeliveryEntity[];

    @OneToMany(() => PaymentEntity, (payment) => payment.farm)
    payments!: PaymentEntity[];

    @OneToMany(() => PriceEntity, (price) => price.farm)
    prices!: PriceEntity[];

    @OneToMany(() => AttendanceEntity, (attendance) => attendance.farm)
    attendances!: AttendanceEntity[];
}
