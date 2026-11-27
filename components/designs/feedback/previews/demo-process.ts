"use client";
import { useEffect, useState, type RefObject } from "react";
import { useFeedbackActivity } from "../use-feedback-activity";

export function useDemoProcess(ref: RefObject<HTMLDivElement | null>) {
  const [value, setValue] = useState(0);
  const [status, setStatus] = useState<"idle" | "running" | "complete" | "cancelled" | "error">(
    "idle",
  );
  const [fail, setFail] = useState(false);
  const activity = useFeedbackActivity(ref, status === "running");
  useEffect(() => {
    if (status !== "running" || !activity.visible) return;
    const timer = window.setTimeout(() => {
      if (value >= 80) {
        setStatus(fail ? "error" : "complete");
        if (!fail) setValue(100);
      } else setValue(value + 20);
    }, 400);
    return () => window.clearTimeout(timer);
  }, [value, status, activity.visible, fail]);
  return {
    value,
    status,
    fail,
    setFail,
    start: () => {
      setValue(0);
      setStatus("running");
    },
    cancel: () => setStatus("cancelled"),
  };
}
