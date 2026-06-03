"use client";

import { useEffect, useRef, useState } from "react";

export function useSimulation(revenue: number) {
  const [data, setData] = useState<any>(null);
  const wsRef = useRef<WebSocket | null>(null);
  const timeoutRef = useRef<any>(null);

  useEffect(() => {
    wsRef.current = new WebSocket("ws://127.0.0.1:8000/ws/simulate");

    wsRef.current.onmessage = (event) => {
      setData(JSON.parse(event.data));
    };

    return () => {
      wsRef.current?.close();
    };
  }, []);

  useEffect(() => {
    if (!wsRef.current) return;

    clearTimeout(timeoutRef.current);

    timeoutRef.current = setTimeout(() => {
  const ws = wsRef.current;

  if (ws && ws.readyState === WebSocket.OPEN) {
    ws.send(JSON.stringify({ revenue }));
  }
}, 120);

  }, [revenue]);

  return data;
}