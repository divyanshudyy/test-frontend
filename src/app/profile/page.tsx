"use client";

import { useState } from "react";
import { getProfile, ProfileResponse } from "@/lib/api/profile";

export default function ProfilePage() {
  const [data, setData] = useState<ProfileResponse | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleClick() {
    setLoading(true);
    try {
      const res = await getProfile();
      setData(res);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="p-10">
      <h1>Fetch Profile Data</h1>
      <button
        onClick={handleClick}
        className="px-5 py-2 bg-black text-white rounded-md cursor-pointer my-3 "
      >
        {loading ? "Loading..." : "Load Profile"}
      </button>
      {data && <pre>{JSON.stringify(data, null, 2)}</pre>}
    </main>
  );
}
