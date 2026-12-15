import type { Task } from "./format";

// Emmagatzematge en memòria (suficient per la demo). Es manté entre peticions al mateix procés.
const g = globalThis as unknown as { __tasks?: Task[]; __nextId?: number };

if (!g.__tasks) {
  g.__tasks = [
    { id: 1, title: "Entendre què és una aplicació isomòrfica", done: true, createdAt: new Date().toISOString() },
    { id: 2, title: "Renderitzar la pàgina al servidor (SSR)", done: true, createdAt: new Date().toISOString() },
    { id: 3, title: "Hidratar la pàgina al navegador", done: false, createdAt: new Date().toISOString() },
  ];
  g.__nextId = 4;
}

export function listTasks(): Task[] {
  return g.__tasks!;
}

export function addTask(title: string): Task {
  const task: Task = { id: g.__nextId!++, title, done: false, createdAt: new Date().toISOString() };
  g.__tasks!.push(task);
  return task;
}

export function toggleTask(id: number): Task | undefined {
  const t = g.__tasks!.find((x) => x.id === id);
  if (t) t.done = !t.done;
  return t;
}

export function deleteTask(id: number): boolean {
  const before = g.__tasks!.length;
  g.__tasks = g.__tasks!.filter((x) => x.id !== id);
  return g.__tasks.length < before;
}
