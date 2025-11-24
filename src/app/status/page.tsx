// src/app/status/page.tsx
import { getStatus } from "@/lib/api/status";

export default async function StatusPage() {
  const data = await getStatus();

  return (
    <main style={{ padding: 20 }}>
      <h1>Status</h1>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </main>
  );
}
