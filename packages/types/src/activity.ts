export interface Activity {
    _id: string;
    tenantId: string;
    actorId: string;
    actorName: string;
    type: string;
    entityId: string;
    metadata: Record<string, any>;
    createdAt: string;
  }