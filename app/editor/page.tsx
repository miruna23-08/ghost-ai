import { getOwnedProjects, getSharedProjects } from "@/lib/projects";
import { EditorShell } from "@/components/editor/editor-shell";

export default async function EditorPage() {
  const [ownedProjects, sharedProjects] = await Promise.all([
    getOwnedProjects(),
    getSharedProjects(),
  ]);

  return (
    <EditorShell
      initialOwned={ownedProjects}
      initialShared={sharedProjects}
    />
  );
}
