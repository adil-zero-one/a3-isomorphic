import { addTask, listTasks } from "@/lib/store";

export const dynamic = "force-dynamic";

export async function GET() {
  return Response.json(listTasks());
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const title = typeof body?.title === "string" ? body.title.trim() : "";
  if (!title || title.length > 120) {
    return Response.json({ error: "Títol invàlid (1-120 caràcters)" }, { status: 400 });
  }
  return Response.json(addTask(title), { status: 201 });
}
