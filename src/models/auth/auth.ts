import { AppError } from "../../utils/utils";

export type AppCreationRequest = {
  domain: string;
  createdAt: string;
};

export type AppCreationResponse = {
  appId: number;
  apiKey: string;
};
