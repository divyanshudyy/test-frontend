// src/lib/api/profile.ts

import { api } from "./client";

export type ProfileResponse = {
  name: string;
  age: number;
  role: string;
  joined: string;
};

export function getProfile() {
  return api<ProfileResponse>("/profile");
}
