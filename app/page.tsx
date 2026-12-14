"use client";
import { useState, useEffect } from "react";
import type { Application } from "@/types/application";

export default function Home() {
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      try {
        const response = await fetch("/api/applications");

        if (!response.ok) {
          throw new Error("Request failed");
        }

        const data: Application[] = await response.json();
        setApplications(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unknown Error");
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  return <div></div>;
}
