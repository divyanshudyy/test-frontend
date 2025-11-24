export default async function Home() {
  const res = await fetch(`${process.env.BASE_API_URL}`, {
    cache: "no-store",
  });
  const data = await res.json();

  return (
    <main>
      <h1>Server Fetch Result</h1>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </main>
  );
}
