import { auth } from "@clerk/nextjs/server";
import { prisma } from "@/lib/prisma";

export interface ProjectData {
  id: string;
  name: string;
  description: string | null;
  status: string;
  canvasJsonPath: string | null;
  createdAt: string;
  updatedAt: string;
  ownerId: string;
}

export async function getOwnedProjects(): Promise<ProjectData[]> {
  const { userId } = await auth();
  if (!userId) return [];

  const projects = await prisma.project.findMany({
    where: { ownerId: userId },
    orderBy: { updatedAt: "desc" },
  });

  return projects.map((p) => ({
    ...p,
    createdAt: p.createdAt.toISOString(),
    updatedAt: p.updatedAt.toISOString(),
  }));
}

export async function getSharedProjects(): Promise<ProjectData[]> {
  const { userId: _userId } = await auth();
  // Shared projects via ProjectCollaborator – placeholder for future implementation
  return [];
}
