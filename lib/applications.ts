import { readFile, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";
import type { Application, NewApplication } from "@/types/application";

const DATA_FILE = path.join(process.cwd(), "data", "applications.json");

const readAll = async (): Promise<Application[]> => {
  try {
    const text = await readFile(DATA_FILE, "utf-8");
    return JSON.parse(text);
  } catch (error) {
    if (error instanceof Error && "code" in error && error.code === "ENOENT") {
      return [];
    }
    throw error;
  }
};

const writeAll = async (items: Application[]): Promise<void> => {
  await mkdir(path.dirname(DATA_FILE), { recursive: true });
  await writeFile(DATA_FILE, JSON.stringify(items, null, 2), "utf-8");
};

export const list = async (): Promise<Application[]> => {
  return await readAll();
};

export const getById = async (id: string): Promise<Application | null> => {
  const apps = await readAll();
  const found = apps.find((app) => app.id === id);
  return found ?? null;
};

export const create = async (data: NewApplication): Promise<Application> => {
  const apps = await readAll();
  const now = new Date().toISOString();
  const application: Application = {
    ...data,
    id: crypto.randomUUID(),
    createdAt: now,
    updatedAt: now,
  };

  await writeAll([...apps, application]);
  return application;
};
