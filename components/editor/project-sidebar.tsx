"use client"

import { Plus, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

interface ProjectSidebarProps {
  isOpen: boolean
  onClose: () => void
}

export function ProjectSidebar({ isOpen, onClose }: ProjectSidebarProps) {
  return (
    <div
      className={`fixed top-0 left-0 h-full w-72 z-50 flex flex-col bg-card border-r border-border transition-transform duration-200 ease-in-out ${
        isOpen ? "translate-x-0" : "-translate-x-full"
      }`}
    >
      <div className="shrink-0 flex items-center justify-between px-4 h-12 border-b border-border">
        <span className="text-sm font-semibold text-foreground">Projects</span>
        <Button variant="ghost" size="icon-sm" onClick={onClose}>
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

        <TabsContent value="my-projects" className="flex-1 flex items-center justify-center px-4">
          <p className="text-sm text-muted-foreground">No projects yet.</p>
        </TabsContent>
        <TabsContent value="shared" className="flex-1 flex items-center justify-center px-4">
          <p className="text-sm text-muted-foreground">No shared projects.</p>
        </TabsContent>
      </Tabs>

      <div className="shrink-0 p-4 border-t border-border">
        <Button variant="secondary" className="w-full">
          <Plus className="h-4 w-4" />
          New Project
        </Button>
      </div>
    </div>
  )
}
