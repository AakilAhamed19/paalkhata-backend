import { Express } from "express";
import { AuthController } from "@/src/adapter/controllers/authController";
import { FarmController } from "@/src/adapter/controllers/farmController";
import { UserController } from "@/src/adapter/controllers/userController";
import { CustomerController } from "@/src/adapter/controllers/customerController";
import { DeliveryController } from "@/src/adapter/controllers/deliveryController";
import { PaymentController } from "@/src/adapter/controllers/paymentController";
import { PriceController } from "@/src/adapter/controllers/priceController";
import { AttendanceController } from "@/src/adapter/controllers/attendanceController";

export default async function initRoutes(app: Express) {
    const authController = new AuthController();
    const farmController = new FarmController();
    const userController = new UserController();
    const customerController = new CustomerController();
    const deliveryController = new DeliveryController();
    const paymentController = new PaymentController();
    const priceController = new PriceController();
    const attendanceController = new AttendanceController();

    // Health check route
    app.get("/", (req, res) => {
        res.json({ status: "ok", message: "PaalKhata Clean Architecture Backend is running" });
    });

    // 1. Auth routes (Register, Login, OTP, Forgot & Reset Password)
    app.use("/api/auth", authController.router);

    // 2. User & Employee management
    app.use("/api/users", userController.router);

    // 3. Farm (Organization) management
    app.use("/api/farm", farmController.router);

    // 4. Customers management
    app.use("/api/customers", customerController.router);

    // 5. Deliveries management
    app.use("/api/deliveries", deliveryController.router);

    // 6. Payments & Billing management
    app.use("/api/payments", paymentController.router);

    // 7. Milk Pricing management
    app.use("/api/prices", priceController.router);

    // 8. Staff Attendance management
    app.use("/api/attendance", attendanceController.router);
}
