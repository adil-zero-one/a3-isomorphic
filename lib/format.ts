// Codi ISOMÒRFIC: s'executa tant al servidor (SSR) com al navegador (hidratació).
export type Task = { id: number; title: string; done: boolean; createdAt: string };

export function formatTask(task: Task): string {
  const d = new Date(task.createdAt);
  const when = d.toISOString().slice(0, 16).replace("T", " ") + " UTC";
  return `${task.title} · creada ${when}`;
}

export function summary(tasks: Task[]): string {
  const done = tasks.filter((t) => t.done).length;
  return `${done} de ${tasks.length} completades`;
}
