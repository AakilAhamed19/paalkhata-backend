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
export type otpPurpose = "register" | "reset_password";


// ==========================================
// OTP ENTITY
// ==========================================
@Entity("otps")
export class otp {
    @PrimaryGeneratedColumn("uuid")
    id!: string;

    @Column({ type: "varchar" })
    email!: string;

    @Column({ type: "varchar" })
    otpHash!: string;

    @Column({ type: "timestamp" })
    expiresAt!: Date;

    @Column({
        type: "enum",
        enum: ["register", "reset_password"],
    })
    purpose!: otpPurpose;

    @Column({ type: "int", default: 0 })
    attempts!: number;

    @Column({ type: "boolean", default: false })
    isUsed!: boolean;

    @CreateDateColumn()
    createdAt!: Date;
}
