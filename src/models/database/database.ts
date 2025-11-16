export type AppModel = {
  id: number;
  domain: string;
  createdAt: string;
};

export type ApiKeysModel = {
  id?: number;
  appId: number;
  apiKey: string;
  isActive: boolean;
  createdAt: string;
};

export type EventsModel = {
  id: number;
  appId: number;
  userId: string | null;
  event: string;
  url: string | null;
  device: string | null;
  ipAddress: string | null;
  metaData: any | null;
  createdAt: string;
};
