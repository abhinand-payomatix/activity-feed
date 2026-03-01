import { Router } from "express";
import { createActivityController, getActivitiesController } from "./activity.controller";


const router = Router();

router.post("/", createActivityController);
router.get("/", getActivitiesController);


export default router;