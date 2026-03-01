import express from "express";
import cors from "cors"
import { tenantMiddleware } from "./middleware/tenant.middleware";
import activityRoutes from "./modules/activity/activity.route";

const app = express();

app.use(cors());
app.use(express.json());
app.use(tenantMiddleware);

app.use("/activities", activityRoutes);

app.get("/health", (_, res) => {
    console.log("Health check");
    res.json({ status: "ok" });
});

export default app;