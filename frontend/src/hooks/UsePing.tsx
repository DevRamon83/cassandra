import { useEffect, useState } from "react";
import ping from "../api/handlers/ping";

export const usePing = () => {
  let isAwake: boolean | null = sessionStorage.getItem("isAwake") === "true";
  const [isRunning, setIsRunning] = useState(isAwake);
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    const getPing = async (signal: AbortSignal) => {
      const res = await ping(signal);

      if (!res || res.error || res.aborted) return;

      if (res.status === 200) {
        sessionStorage.setItem("isAwake", "true");
        isAwake = true;
        setIsRunning(true);
      }
    };

    const controller = new AbortController();

    !isAwake && getPing(controller.signal);

    const retryPing = setTimeout(() => {
      if (isAwake) return;
      setRetry((prev) => prev + 1);
    }, 15000);

    return () => {
      controller.abort();
      clearTimeout(retryPing);
    };
  }, [retry]);

  return isRunning;
};
