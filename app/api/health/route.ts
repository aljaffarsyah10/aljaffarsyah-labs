import { NextResponse } from "next/server";
import { getPublishedProjects } from "@/lib/projects";

export async function GET() {
  const publishedProjects = getPublishedProjects();

  return NextResponse.json(
    {
      status: "ok",
      service: "aljaffarsyah-labs",
      projects: publishedProjects.length,
      timestamp: new Date().toISOString(),
    },
    {
      status: 200,
      headers: {
        "Cache-Control": "no-store",
      },
    }
  );
}
