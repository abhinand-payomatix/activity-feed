import { Request, Response } from "express";
import { createActivityService, getActivitiesService } from "./activity.service";

export const createActivityController = async (
    req: Request,
    res: Response
) => {
    try {

        const { actorId, actorName, type, entityId, metadata } = req.body;

        if (!actorId || !actorName || !type || !entityId) {
            return res.status(400).json({
                message: "actorId, actorName, type and entityId are required",
            })
        }

        const activity = await createActivityService({
            tenantId: req.tenantId!,
            actorId,
            actorName,
            type,
            entityId,
            metadata,
        })

        res.status(201).json({ activity })

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal server error" })
    }
}

export const getActivitiesController = async (
    req: Request,
    res: Response
) => {
    try {
        const { cursor, limit } = req.query;

        const result = await getActivitiesService({
            tenantId: req.tenantId!,
            cursor: cursor as string,
            limit: limit ? Number(limit) : 20,
        });

        return res.json(result);

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal server error" })
    }
}