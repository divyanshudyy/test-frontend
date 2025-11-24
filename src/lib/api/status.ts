// src/lib/api/status.ts
import { api } from "./client";

export type StatusResponse = {
  service: string;
  status: string;
  timestamp: string;
};

export function getStatus() {
  return api<StatusResponse>("/status");
}
