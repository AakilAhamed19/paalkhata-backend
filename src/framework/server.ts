import "reflect-metadata";
import express, { Express } from "express";
import cors from "cors";
import { config, AppConfig } from "@/src/config";
import { initializeDataSource } from "@/src/infrastructure/database";
import initRoutes from "@/src/framework/router";
import { Logger } from "@/src/shared/logger";

const app: Express = express();

// CORS Middleware
app.use(
    cors({
        origin: "*",
    })
);

// Body Parsers
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Request Logger
app.use((req, res, next) => {
    const start = Date.now();
    res.on("finish", () => {
        const duration = Date.now() - start;
        Logger.info(`${req.method} ${req.originalUrl} ${res.statusCode} - ${duration}ms`);
    });
    next();
});

export const startHTTPServer = async (appConfig: AppConfig) => {
    try {
        await initializeDataSource();
        await initRoutes(app);

        const port = appConfig.port;
        app.listen(port, () => {
            Logger.info(`🚀 Server running on port ${port}`);
            Logger.info(`📱 Local access: http://localhost:${port}`);
        });
    } catch (error) {
        Logger.error("Failed to start HTTP server:", error);
        process.exit(1);
    }
};

// Start server if not imported as module in tests
if (process.env.NODE_ENV !== "test") {
    startHTTPServer(config);
}

export default app;
