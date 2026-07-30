"use client"

import { useState, useCallback, useMemo } from "react"
import { useRouter } from "next/navigation"
import type { ProjectData } from "@/lib/projects"

export interface Project {
  id: string
  name: string
  slug: string
  owned: boolean
}

export type DialogType = "create" | "rename" | "delete" | null

interface ProjectDialogsState {
  ownedProjects: Project[]
  sharedProjects: Project[]
  activeDialog: DialogType
  targetProject: Project | null
  formName: string
  loading: boolean
  error: string | null
}

function slugify(name: string): string {
  return name
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-]/g, "")
    .replace(/--+/g, "-")
    .replace(/^-+|-+$/g, "")
}

function shortSuffix(): string {
  return Math.random().toString(36).slice(2, 7)
}

function projectToUi(p: ProjectData, owned: boolean): Project {
  return { id: p.id, name: p.name, slug: slugify(p.name), owned }
}

export function useProjectDialogs(
  initialOwned: ProjectData[],
  initialShared: ProjectData[]
) {
  const router = useRouter()

  const [state, setState] = useState<ProjectDialogsState>({
    ownedProjects: initialOwned.map((p) => projectToUi(p, true)),
    sharedProjects: initialShared.map((p) => projectToUi(p, false)),
    activeDialog: null,
    targetProject: null,
    formName: "",
    loading: false,
    error: null,
  })

  // The room ID preview: slugified name + short suffix
  const formSlug = useMemo(() => {
    const base = slugify(state.formName)
    return base ? `${base}-${shortSuffix()}` : ""
  }, [state.formName])

  // All projects combined for backwards-compat consumers
  const projects = useMemo(
    () => [...state.ownedProjects, ...state.sharedProjects],
    [state.ownedProjects, state.sharedProjects]
  )

  /* ── Open helpers ──────────────────────────────── */

  const openCreate = useCallback(() => {
    setState((prev) => ({
      ...prev,
      activeDialog: "create",
      targetProject: null,
      formName: "",
      error: null,
    }))
  }, [])

  const openRename = useCallback((project: Project) => {
    setState((prev) => ({
      ...prev,
      activeDialog: "rename",
      targetProject: project,
      formName: project.name,
      error: null,
    }))
  }, [])

  const openDelete = useCallback((project: Project) => {
    setState((prev) => ({
      ...prev,
      activeDialog: "delete",
      targetProject: project,
      formName: "",
      error: null,
    }))
  }, [])

  const close = useCallback(() => {
    setState((prev) => ({
      ...prev,
      activeDialog: null,
      targetProject: null,
      formName: "",
      loading: false,
      error: null,
    }))
  }, [])

  const setFormName = useCallback((name: string) => {
    setState((prev) => ({ ...prev, formName: name }))
  }, [])

  /* ── Mutations ─────────────────────────────────── */

  const handleCreate = useCallback(async () => {
    const name = state.formName.trim() || "Untitled Project"
    setState((prev) => ({ ...prev, loading: true, error: null }))

    try {
      const res = await fetch("/api/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name }),
      })

      if (!res.ok) throw new Error("Failed to create project")

      const created: ProjectData = await res.json()
      const roomId = `${slugify(created.name)}-${created.id.slice(-5)}`

      setState((prev) => ({
        ...prev,
        ownedProjects: [projectToUi(created, true), ...prev.ownedProjects],
        activeDialog: null,
        targetProject: null,
        formName: "",
        loading: false,
        error: null,
      }))

      router.push(`/editor/${roomId}`)
    } catch (error) {
      console.error("Failed to create project", error)
      setState((prev) => ({
        ...prev,
        loading: false,
        error: "Failed to create project. Please try again.",
      }))
    }
  }, [state.formName, router])

  const handleRename = useCallback(async () => {
    const newName = state.formName.trim()
    if (!newName || !state.targetProject) return

    setState((prev) => ({ ...prev, loading: true, error: null }))

    try {
      const res = await fetch(`/api/projects/${state.targetProject.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: newName }),
      })

      if (!res.ok) throw new Error("Failed to rename project")

      setState((prev) => ({
        ...prev,
        ownedProjects: prev.ownedProjects.map((p) =>
          p.id === prev.targetProject?.id
            ? { ...p, name: newName, slug: slugify(newName) }
            : p
        ),
        activeDialog: null,
        targetProject: null,
        formName: "",
        loading: false,
        error: null,
      }))

      router.refresh()
    } catch (error) {
      console.error("Failed to rename project", error)
      setState((prev) => ({
        ...prev,
        loading: false,
        error: "Failed to rename project. Please try again.",
      }))
    }
  }, [state.formName, state.targetProject, router])

  const handleDelete = useCallback(
    async (activeProjectId?: string) => {
      if (!state.targetProject) return

      setState((prev) => ({ ...prev, loading: true, error: null }))

      try {
        const res = await fetch(`/api/projects/${state.targetProject.id}`, {
          method: "DELETE",
        })

        if (!res.ok) throw new Error("Failed to delete project")

        const deletedId = state.targetProject.id

        setState((prev) => ({
          ...prev,
          ownedProjects: prev.ownedProjects.filter((p) => p.id !== deletedId),
          activeDialog: null,
          targetProject: null,
          formName: "",
          loading: false,
          error: null,
        }))

        if (activeProjectId && activeProjectId === deletedId) {
          router.push("/editor")
        } else {
          router.refresh()
        }
      } catch (error) {
        console.error("Failed to delete project", error)
        setState((prev) => ({
          ...prev,
          loading: false,
          error: "Failed to delete project. Please try again.",
        }))
      }
    },
    [state.targetProject, router]
  )

  return {
    projects,
    ownedProjects: state.ownedProjects,
    sharedProjects: state.sharedProjects,
    activeDialog: state.activeDialog,
    targetProject: state.targetProject,
    formName: state.formName,
    formSlug,
    loading: state.loading,
    error: state.error,
    openCreate,
    openRename,
    openDelete,
    close,
    setFormName,
    handleCreate,
    handleRename,
    handleDelete,
  }
}
