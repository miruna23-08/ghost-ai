"use client"

import { Plus, X, Pencil, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ScrollArea } from "@/components/ui/scroll-area"
import type { Project } from "@/hooks/use-project-dialogs"

interface ProjectSidebarProps {
  isOpen: boolean
  onClose: () => void
  projects: Project[]
  onNewProject: () => void
  onRename: (project: Project) => void
  onDelete: (project: Project) => void
}

export function ProjectSidebar({
  isOpen,
  onClose,
  projects,
  onNewProject,
  onRename,
  onDelete,
}: ProjectSidebarProps) {
  const ownedProjects = projects.filter((p) => p.owned)
  const sharedProjects = projects.filter((p) => !p.owned)

  return (
    <>
      {/* Backdrop scrim (mobile) */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 md:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar panel */}
      <div
        className={`fixed top-0 left-0 h-full w-72 z-50 flex flex-col bg-card border-r border-border transition-transform duration-200 ease-in-out ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="shrink-0 flex items-center justify-between px-4 h-12 border-b border-border">
          <span className="text-sm font-semibold text-foreground">Projects</span>
          <Button variant="ghost" size="icon-sm" onClick={onClose} aria-label="Close sidebar">
            <X className="h-4 w-4" />
          </Button>
        </div>

        <Tabs defaultValue="my-projects" className="flex-1 flex flex-col overflow-hidden">
          <TabsList className="mx-4 mt-3 w-auto shrink-0">
            <TabsTrigger value="my-projects" className="flex-1">
              My Projects
            </TabsTrigger>
            <TabsTrigger value="shared" className="flex-1">
              Shared
            </TabsTrigger>
          </TabsList>

          <TabsContent value="my-projects" className="flex-1 overflow-hidden">
            {ownedProjects.length === 0 ? (
              <div className="flex-1 flex items-center justify-center px-4 py-8">
                <p className="text-sm text-muted-foreground">No projects yet.</p>
              </div>
            ) : (
              <ScrollArea className="h-full">
                <div className="flex flex-col gap-0.5 p-2">
                  {ownedProjects.map((project) => (
                    <ProjectItem
                      key={project.id}
                      project={project}
                      onRename={() => onRename(project)}
                      onDelete={() => onDelete(project)}
                    />
                  ))}
                </div>
              </ScrollArea>
            )}
          </TabsContent>

          <TabsContent value="shared" className="flex-1 overflow-hidden">
            {sharedProjects.length === 0 ? (
              <div className="flex-1 flex items-center justify-center px-4 py-8">
                <p className="text-sm text-muted-foreground">No shared projects.</p>
              </div>
            ) : (
              <ScrollArea className="h-full">
                <div className="flex flex-col gap-0.5 p-2">
                  {sharedProjects.map((project) => (
                    <div
                      key={project.id}
                      className="flex items-center px-3 py-2 rounded-lg text-sm text-foreground hover:bg-muted/50 transition-colors cursor-pointer"
                    >
                      <span className="truncate">{project.name}</span>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            )}
          </TabsContent>
        </Tabs>

        <div className="shrink-0 p-4 border-t border-border">
          <Button variant="secondary" className="w-full" onClick={onNewProject}>
            <Plus className="h-4 w-4" />
            New Project
          </Button>
        </div>
      </div>
    </>
  )
}

/* ── Project list item with actions ──────────────── */

function ProjectItem({
  project,
  onRename,
  onDelete,
}: {
  project: Project
  onRename: () => void
  onDelete: () => void
}) {
  return (
    <div className="group flex items-center gap-1 px-3 py-2 rounded-lg text-sm text-foreground hover:bg-muted/50 transition-colors cursor-pointer">
      <span className="truncate flex-1">{project.name}</span>
      <div className="flex shrink-0 items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
        <Button
          variant="ghost"
          size="icon-xs"
          onClick={(e) => {
            e.stopPropagation()
            onRename()
          }}
        >
          <Pencil className="h-3 w-3" />
        </Button>
        <Button
          variant="ghost"
          size="icon-xs"
          onClick={(e) => {
            e.stopPropagation()
            onDelete()
          }}
        >
          <Trash2 className="h-3 w-3" />
        </Button>
      </div>
    </div>
  )
}
