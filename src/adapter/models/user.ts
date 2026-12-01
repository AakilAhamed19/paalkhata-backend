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
import { Farm } from "./farm.js";
export type userRole = "admin" | "employee";


// ==========================================
// USER ENTITY (Admin or Employee of a Farm)
// ==========================================
@Entity("users")
export class User {
    @PrimaryGeneratedColumn("uuid")
    id!: string;

    @Index()
    @Column({ type: "varchar", nullable: true })
    farmId!: string | null | undefined;

    @ManyToOne(() => Farm, (farm) => farm.users, { onDelete: "CASCADE" })
    @JoinColumn({ name: "farmId" })
    farm?: Farm | null;

    @Column({ type: "varchar", nullable: true })
    farmName!: string | null | undefined;

    @Column({ type: "varchar" })
    name!: string;

    @Column({ type: "varchar", unique: true })
    email!: string;

    @Column({ type: "varchar" })
    phoneNumber!: string;

    @Column({ type: "varchar" })
    password!: string;

    @Column({
        type: "enum",
        enum: ["admin", "employee"],
        default: "employee",
  })
    role!: userRole;

    @Column({ type: "boolean", default: false })
    isVerified!: boolean;

    // Employee must change temporary password after first login
    @Column({ type: "boolean", default: false })
    mustChangePassword!: boolean;
}

