"use client";

import { useEffect, useState } from "react";
import { formatTask, summary, type Task } from "@/lib/format";

export default function TaskApp({
  initialTasks,
  serverRenderedAt,
}: {
  initialTasks: Task[];
  serverRenderedAt: string;
}) {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [title, setTitle] = useState("");
  const [error, setError] = useState("");
  // Al servidor val "servidor"; passa a "navegador" quan React ha hidratat la pàgina.
  const [env, setEnv] = useState<"servidor" | "navegador">("servidor");
  useEffect(() => setEnv("navegador"), []);

  async function add(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    const res = await fetch("/api/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title }),
    });
    if (!res.ok) return setError((await res.json()).error ?? "Error");
    const t: Task = await res.json();
    setTasks((prev) => [...prev, t]);
    setTitle("");
  }

  async function toggle(id: number) {
    const res = await fetch(`/api/tasks/${id}`, { method: "PATCH" });
    if (res.ok) {
      const t: Task = await res.json();
      setTasks((prev) => prev.map((x) => (x.id === id ? t : x)));
    }
  }

  async function remove(id: number) {
    const res = await fetch(`/api/tasks/${id}`, { method: "DELETE" });
    if (res.ok) setTasks((prev) => prev.filter((x) => x.id !== id));
  }

  return (
    <section>
      <div className="status" data-testid="env">
        Codi executant-se ara al: <strong>{env}</strong> · HTML generat pel servidor a{" "}
        <time>{serverRenderedAt.slice(11, 19)} UTC</time>
      </div>

      <form onSubmit={add} className="row">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Nova tasca…"
          maxLength={120}
          aria-label="Nova tasca"
        />
        <button type="submit" disabled={!title.trim()}>Afegeix</button>
      </form>
      {error && <p className="error">{error}</p>}

      <ul>
        {tasks.map((t) => (
          <li key={t.id} className={t.done ? "done" : ""}>
            <label>
              <input type="checkbox" checked={t.done} onChange={() => toggle(t.id)} />
              <span>{formatTask(t)}</span>
            </label>
            <button className="ghost" onClick={() => remove(t.id)} aria-label={`Elimina ${t.title}`}>✕</button>
          </li>
        ))}
      </ul>
      <p className="summary">{summary(tasks)}</p>
    </section>
  );
}
