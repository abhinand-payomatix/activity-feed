import React from "react";

interface Props {
    activity: any;
}

const ActivityItem: React.FC<Props> = ({ activity }) => {
    return (
        <div style={{ padding: "10px", borderBottom: "1px solid #ddd" }}>
            <strong>{activity.actorName}</strong> - {activity.type}
            {activity.optimistic && <span>(Sending...)</span>}
            <div>{new Date(activity.createdAt).toLocaleString()}</div>
        </div>
    );
};

export default React.memo(ActivityItem);