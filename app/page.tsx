import { listTasks } from "@/lib/store";
import TaskApp from "./TaskApp";

// Es renderitza al servidor a cada petició (el HTML ja arriba amb les dades).
export const dynamic = "force-dynamic";

export default function Home() {
  const tasks = listTasks();
  const renderedAt = new Date().toISOString();
  return (
    <main>
      <h1>Llista de tasques isomòrfica</h1>
      <p className="lead">
        El HTML d&apos;aquesta pàgina es genera <strong>al servidor</strong> (SSR) i després React
        l&apos;<strong>hidrata</strong> al navegador. El mateix codi (<code>lib/format.ts</code>) s&apos;executa als dos llocs.
      </p>
      <TaskApp initialTasks={tasks} serverRenderedAt={renderedAt} />
    </main>
  );
}
