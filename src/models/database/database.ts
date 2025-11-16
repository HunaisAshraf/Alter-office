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
  event: string;
  url: string;
  device: string;
  ipAddress: string;
  metaData: any;
  createdAt: string;
};
