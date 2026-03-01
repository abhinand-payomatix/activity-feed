import mongoose, { Document, Schema } from "mongoose";

export interface IActivity extends Document {
    tenantId: string;
    actorId: string;
    actorName: string;
    type: string;
    entityId: string;
    metadata: Record<string, any>;
    createdAt: Date;
}

const activitySchema = new Schema<IActivity>({
    tenantId: { type: String, required: true },
    actorId: { type: String, required: true },
    actorName: { type: String, required: true },
    type: { type: String, required: true },
    entityId: { type: String, required: true },
    metadata: { type: Object, required: true },
    createdAt: { type: Date, default: Date.now },

},
    {
        versionKey: false
    }
);

activitySchema.index({ tenantId: 1, createdAt: -1 })

export const Activity = mongoose.model<IActivity>("Activity", activitySchema);