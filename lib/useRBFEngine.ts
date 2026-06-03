"use client";

import { useEffect, useState } from "react";

export function useRBFEngine(revenue: number) {
  const [state, setState] = useState<any>(null);

  useEffect(() => {
    const ws = new WebSocket("ws://127.0.0.1:8000/ws/simulate");

    ws.onopen = () => {
      ws.send(JSON.stringify({ revenue }));
    };

    ws.onmessage = (event) => {
      setState(JSON.parse(event.data));
    };

    const interval = setInterval(() => {
      if (ws.readyState === WebSocket.OPEN) {
        ws.send(JSON.stringify({ revenue }));
      }
    }, 300);

    return () => {
      clearInterval(interval);
      ws.close();
    };
  }, [revenue]);

  return state;
}