import { deleteTask, toggleTask } from "@/lib/store";

export const dynamic = "force-dynamic";

type Ctx = { params: Promise<{ id: string }> };

export async function PATCH(_req: Request, { params }: Ctx) {
  const { id } = await params;
  const task = toggleTask(Number(id));
  return task ? Response.json(task) : Response.json({ error: "No trobada" }, { status: 404 });
}

export async function DELETE(_req: Request, { params }: Ctx) {
  const { id } = await params;
  return deleteTask(Number(id))
    ? Response.json({ ok: true })
    : Response.json({ error: "No trobada" }, { status: 404 });
}
