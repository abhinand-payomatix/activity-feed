const BASE_URL = "http://localhost:8003";

export const fetchActivities = async ({
    cursor,
    limit = 10,
}: {
    cursor?: string;
    limit?: number;
}) => {
    const params = new URLSearchParams();
    if (cursor) params.append("cursor", cursor);
    params.append("limit", String(limit));

    const res = await fetch(
        `${BASE_URL}/activities?${params.toString()}`,
        {
            headers: {
                "Content-Type": "application/json",
                "x-tenant-id": "tenant_1",
            },
        }
    );

    if (!res.ok) throw new Error("Failed to fetch activities");

    return res.json();
};

export const createActivity = async (payload: any) => {
    const res = await fetch(`${BASE_URL}/activities`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "x-tenant-id": "tenant_1",
        },
        body: JSON.stringify(payload),
    });

    if (!res.ok) throw new Error("Failed to create activity");

    return res.json();
};