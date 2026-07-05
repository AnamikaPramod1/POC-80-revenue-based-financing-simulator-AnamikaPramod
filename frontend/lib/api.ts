export async function getSimulation(revenue: number) {
  const backend = process.env.NEXT_PUBLIC_BACKEND_URL || "http://127.0.0.1:8000";
  const res = await fetch(`${backend}/simulate`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ revenue }),
  });

  return res.json();
}