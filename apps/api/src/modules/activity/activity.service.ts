import { createActivity, getActivities } from "./activity.repository"

interface CreateActivityDTO {
    tenantId: string;
    actorId: string;
    actorName: string;
    type: string;
    entityId: string;
    metadata?: Record<string, any>;
}

interface GetActivitiesDTO {
    tenantId: string;
    cursor?: string;
    limit: number;
}

export const createActivityService = async (payload: CreateActivityDTO) => {
    return createActivity(payload)
}

export const getActivitiesService = async ({
    tenantId,
    cursor,
    limit = 20
}: GetActivitiesDTO) => {
    const parsedLimit = Math.min(limit, 50);

    const parsedCursor = cursor ? new Date(cursor) : undefined;

    const activities = await getActivities({
        tenantId,
        cursor: parsedCursor,
        limit: parsedLimit,
    });

    const nextCursor =
        activities.length > 0
            ? activities[activities.length - 1].createdAt
            : null;


    return {
        data: activities,
        nextCursor,
    };
}