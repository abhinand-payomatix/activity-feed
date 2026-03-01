import { Activity, IActivity } from "./activity.model";

interface CreateActivityInput {
    tenantId: string;
    actorId: string;
    actorName: string;
    type: string;
    entityId: string;
    metadata?: Record<string, any>;
}

interface GetActivitiesInput {
    tenantId: string;
    cursor?: Date;
    limit: number;
}

export const createActivity = async (
    data: CreateActivityInput
): Promise<IActivity> => {
    return Activity.create({
        ...data,
        createdAt: new Date()
    })
}

export const getActivities = async ({
    tenantId,
    cursor,
    limit,
}: GetActivitiesInput): Promise<IActivity[]> => {
    const query: { tenantId: string; createdAt?: { $lt: Date } } = {
        tenantId,
        ...(cursor != null && { createdAt: { $lt: cursor } }),
    };
    return Activity.find(query)
        .sort({ createdAt: -1 })
        .limit(limit)
        .select({
            tenantId: 1,
            actorId: 1,
            actorName: 1,
            type: 1,
            entityId: 1,
            metadata: 1,
            createdAt: 1,
        })
        .lean(); // important for performance
};