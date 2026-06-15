"use client";

import { useEffect, useRef, useState } from "react";

export function useSimulation(revenue: number) {
const [data, setData] = useState<any>(null);
const [connected, setConnected] = useState(false);

const wsRef = useRef<WebSocket | null>(null);
const timeoutRef = useRef<any>(null);

useEffect(() => {
const ws = new WebSocket(
"ws://127.0.0.1:8000/ws/simulate"
);


wsRef.current = ws;

ws.onopen = () => {
  setConnected(true);
};

ws.onmessage = (event) => {
  setData(JSON.parse(event.data));
};

ws.onclose = () => {
  setConnected(false);

  setData((prev: any) => {
    if (prev) return prev;

    return {
      revenue,
      payback_months: 12,
      investor_return: 1.5,
      risk_score: "High",
      stage: "Fallback",
    };
  });
};

return () => {
  ws.close();
};


}, []);

useEffect(() => {
if (!wsRef.current) return;


clearTimeout(timeoutRef.current);

timeoutRef.current = setTimeout(() => {
  const ws = wsRef.current;

  if (
    ws &&
    ws.readyState === WebSocket.OPEN
  ) {
    ws.send(
      JSON.stringify({
        revenue,
      })
    );
  }
}, 120);


}, [revenue]);

return {
data,
connected,
};
}
