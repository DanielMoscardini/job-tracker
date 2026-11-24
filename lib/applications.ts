import { readFile, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";
import type {
  Application,
  NewApplication,
  UpdateApplication,
} from "@/types/application";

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

export const update = async (
  id: string,
  data: UpdateApplication,
): Promise<Application | null> => {
  const apps = await readAll();
  const applications = apps.find((app) => app.id === id);

  if (!applications) return null; // caso não exista o id.

  const updated: Application = {
    ...applications,
    ...data,
    updatedAt: new Date().toISOString(),
  };

  const newApp = apps.map((app) => (app.id === id ? updated : app));

  await writeAll(newApp);
  return updated;
};

export const remove = async (id: string): Promise<boolean> => {
  const apps = await readAll();
  const newList = apps.filter((app) => app.id !== id);
  await writeAll(newList);

  if (apps.length === newList.length) {
    return false;
  } else {
    return true;
  }
};
