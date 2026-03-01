import { useState, useCallback } from "react";
import { fetchActivities, createActivity } from "../../services/activity.api";

interface Activity {
  _id: string;
  actorId: string;
  actorName: string;
  type: string;
  entityId: string;
  metadata?: Record<string, any>;
  createdAt: string;
  optimistic?: boolean;
}

export const useActivities = () => {
  const [activities, setActivities] = useState<Activity[]>([]);
  const [cursor, setCursor] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  /**
   * Load activities using cursor-based pagination
   */
  const loadActivities = useCallback(async () => {
    if (loading || !hasMore) return;

    setLoading(true);

    try {
      const data = await fetchActivities({
        cursor: cursor ?? undefined,
      });

      setActivities((prev) => {
        if (cursor) {
          // Pagination: append next page
          return [...prev, ...data.data];
        }
        // Initial load: keep optimistic items so a race with "Add Activity" doesn't drop them
        const optimisticItems = prev.filter((a) => a.optimistic);
        return [...optimisticItems, ...data.data];
      });
      setCursor(data.nextCursor ?? null);
      setHasMore(Boolean(data.nextCursor));
    } catch (err) {
      console.error("Failed to load activities:", err);
    } finally {
      setLoading(false);
    }
  }, [cursor, hasMore, loading]);

  /**
   * Optimistic UI update for creating new activity
   */
  const addActivityOptimistic = async (
    newActivity: Omit<Activity, "_id" | "createdAt">
  ) => {
    const tempId = `temp-${Date.now()}`;

    const optimisticActivity: Activity = {
      ...newActivity,
      _id: tempId,
      createdAt: new Date().toISOString(),
      optimistic: true,
    };

    // 1️⃣ Immediately add to UI (top of feed)
    setActivities((prev) => [optimisticActivity, ...prev]);

    try {
      const response = await createActivity(newActivity);

      // API returns { activity: {...} }; use the activity object when replacing
      const saved = response.activity ?? response;

      // 2️⃣ Replace temporary item with actual saved item
      setActivities((prev) =>
        prev.map((activity) =>
          activity._id === tempId ? saved : activity
        )
      );
    } catch (error) {
      console.error("Rollback triggered:", error);

      // 3️⃣ Rollback: remove temporary item
      setActivities((prev) =>
        prev.filter((activity) => activity._id !== tempId)
      );
    }
  };

  return {
    activities,
    loading,
    hasMore,
    loadActivities,
    addActivityOptimistic,
  };
};