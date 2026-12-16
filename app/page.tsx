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

  if (loading) {
    return <p>Loading...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  if (applications.length === 0) {
    return <p>List of applications is empty</p>;
  }

  return (
    <div>
      <ul>
        {applications.map((a) => (
          <li key={a.id}>
            {a.company} - {a.role} - {a.status}
          </li>
        ))}
      </ul>
    </div>
  );
}
