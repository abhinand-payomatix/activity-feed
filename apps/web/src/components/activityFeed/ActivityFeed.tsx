import { useEffect } from "react";
import { useActivities } from "./useActivities";
import { useInfiniteScroll } from "../../hooks/useInfiniteScroll";
import ActivityItem from "./ActivityItem";

const ActivityFeed = () => {
    const { activities, loading, hasMore, loadActivities, addActivityOptimistic } =
        useActivities();

    const targetRef = useInfiniteScroll(loadActivities, hasMore);

    useEffect(() => {
        loadActivities();
    }, [loadActivities]);

    return (
        <div style={{ maxWidth: "600px", margin: "auto" }}>
            <h2>Activity Feed</h2>
            <button
                onClick={() =>
                    addActivityOptimistic({
                        actorId: "u1",
                        actorName: "Abhinand",
                        type: "USER_ACTION",
                        entityId: "entity_1",
                        metadata: {},
                    })
                }
            >
                Add Activity
            </button>
            {activities.length === 0 && !loading && (
                <p>No activities yet.</p>
            )}

            {activities.map((activity) => (
                <ActivityItem key={activity._id} activity={activity} />
            ))}

            {loading && <p>Loading...</p>}

            <div ref={targetRef} style={{ height: "20px" }} />
        </div>
    );
};

export default ActivityFeed;