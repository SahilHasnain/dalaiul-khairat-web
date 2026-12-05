import content from "@/data/dalail-content.json";

export const dynamic = "force-static";

export async function GET() {
  return Response.json(content);
}
