"use client"

import { Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { EditorNavbar } from "./editor-navbar"
import { ProjectSidebar } from "./project-sidebar"
import { ProjectDialogs } from "./project-dialogs"
import { useProjectDialogs } from "@/hooks/use-project-dialogs"
import { useState } from "react"
import type { ProjectData } from "@/lib/projects"

interface EditorShellProps {
  initialOwned: ProjectData[]
  initialShared: ProjectData[]
}

export function EditorShell({ initialOwned, initialShared }: EditorShellProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const dialogs = useProjectDialogs(initialOwned, initialShared)

  return (
    <div className="flex flex-col h-screen">
      <EditorNavbar
        isSidebarOpen={isSidebarOpen}
        onSidebarToggle={() => setIsSidebarOpen((prev) => !prev)}
      />
      <ProjectSidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        ownedProjects={dialogs.ownedProjects}
        sharedProjects={dialogs.sharedProjects}
        onNewProject={dialogs.openCreate}
        onRename={dialogs.openRename}
        onDelete={dialogs.openDelete}
      />
      <main className="flex-1 overflow-hidden flex items-center justify-center">
        <div className="flex flex-col items-center gap-4 px-6 text-center">
          <h1 className="text-xl font-semibold text-foreground">
            Create a project or open an existing one
          </h1>
          <p className="text-sm text-muted-foreground max-w-sm">
            Start a new architecture workspace, or choose a project from the sidebar.
          </p>
          <Button onClick={dialogs.openCreate}>
            <Plus className="h-4 w-4" />
            New Project
          </Button>
        </div>
      </main>
      <ProjectDialogs
        activeDialog={dialogs.activeDialog}
        targetProject={dialogs.targetProject}
        formName={dialogs.formName}
        formSlug={dialogs.formSlug}
        loading={dialogs.loading}
        error={dialogs.error}
        onClose={dialogs.close}
        onFormNameChange={dialogs.setFormName}
        onConfirmCreate={dialogs.handleCreate}
        onConfirmRename={dialogs.handleRename}
        onConfirmDelete={() => dialogs.handleDelete()}
      />
    </div>
  )
}
