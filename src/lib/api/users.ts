import { api } from "./client";

export type UsersResponse = {
 id: string,
name: string,
email: string
};

export function getUsers() {
  return api<UsersResponse>("/users");
}
