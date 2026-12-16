import "reflect-metadata";
import { DataSource } from "typeorm";
import { config } from "@/src/config";
import { Logger } from "@/src/shared/logger";
import { Farm } from "@/src/adapter/models/farm";
import { User } from "@/src/adapter/models/user";
import { otp } from "@/src/adapter/models/otp";
import { CustomerEntity } from "@/src/adapter/models/customer";
import { DeliveryEntity } from "@/src/adapter/models/deliver";
import { PaymentEntity } from "@/src/adapter/models/payment";
import { PriceEntity } from "@/src/adapter/models/price";
import { AttendanceEntity } from "@/src/adapter/models/attendance";

export const AppDataSource = new DataSource({
    type: "postgres",
    host: config.dbHost,
    port: config.dbPort,
    username: config.dbUser,
    password: config.dbPass,
    database: config.dbName,
    entities: [
        Farm,
        User,
        otp,
        CustomerEntity,
        DeliveryEntity,
        PaymentEntity,
        PriceEntity,
        AttendanceEntity,
    ],
    synchronize: true,
    ssl: config.isProduction ? { rejectUnauthorized: false } : false,
    extra: {
        max: 10,
        idleTimeoutMillis: 30000,
        connectionTimeoutMillis: 10000,
    },
});

export const initializeDataSource = async (): Promise<DataSource> => {
    try {
        if (!AppDataSource.isInitialized) {
            await AppDataSource.initialize();
            Logger.info("Database connection established successfully");
        }
        return AppDataSource;
    } catch (error) {
        Logger.error("Failed to connect to the database:", error);
        throw error;
    }
};
