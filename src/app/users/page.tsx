import { getUsers } from "@/lib/api/users";

export default async function StatusPage() {
  const data = await getUsers();

  return (
    <main style={{ padding: 20 }}>
      <h1>Users List</h1>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </main>
  );
}
