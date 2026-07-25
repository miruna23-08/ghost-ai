"use client"

import { useState, useCallback, useMemo } from "react"

export interface Project {
  id: string
  name: string
  slug: string
  owned: boolean
}

export type DialogType = "create" | "rename" | "delete" | null

interface ProjectDialogsState {
  projects: Project[]
  activeDialog: DialogType
  targetProject: Project | null
  formName: string
  loading: boolean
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

const MOCK_PROJECTS: Project[] = [
  { id: "1", name: "E-Commerce Platform", slug: "e-commerce-platform", owned: true },
  { id: "2", name: "Blog Engine", slug: "blog-engine", owned: true },
  { id: "3", name: "Team Dashboard", slug: "team-dashboard", owned: false },
]

export function useProjectDialogs() {
  const [state, setState] = useState<ProjectDialogsState>({
    projects: MOCK_PROJECTS,
    activeDialog: null,
    targetProject: null,
    formName: "",
    loading: false,
  })

  const formSlug = useMemo(() => slugify(state.formName), [state.formName])

  const openCreate = useCallback(() => {
    setState((prev) => ({
      ...prev,
      activeDialog: "create",
      targetProject: null,
      formName: "",
    }))
  }, [])

  const openRename = useCallback((project: Project) => {
    setState((prev) => ({
      ...prev,
      activeDialog: "rename",
      targetProject: project,
      formName: project.name,
    }))
  }, [])

  const openDelete = useCallback((project: Project) => {
    setState((prev) => ({
      ...prev,
      activeDialog: "delete",
      targetProject: project,
      formName: "",
    }))
  }, [])

  const close = useCallback(() => {
    setState((prev) => ({
      ...prev,
      activeDialog: null,
      targetProject: null,
      formName: "",
      loading: false,
    }))
  }, [])

  const setFormName = useCallback((name: string) => {
    setState((prev) => ({ ...prev, formName: name }))
  }, [])

  const handleCreate = useCallback(() => {
    if (!state.formName.trim()) return
    const newProject: Project = {
      id: crypto.randomUUID(),
      name: state.formName.trim(),
      slug: slugify(state.formName.trim()),
      owned: true,
    }
    setState((prev) => ({
      ...prev,
      projects: [...prev.projects, newProject],
      activeDialog: null,
      targetProject: null,
      formName: "",
      loading: false,
    }))
  }, [state.formName])

  const handleRename = useCallback(() => {
    if (!state.formName.trim() || !state.targetProject) return
    const newName = state.formName.trim()
    setState((prev) => ({
      ...prev,
      projects: prev.projects.map((p) =>
        p.id === prev.targetProject?.id
          ? { ...p, name: newName, slug: slugify(newName) }
          : p
      ),
      activeDialog: null,
      targetProject: null,
      formName: "",
      loading: false,
    }))
  }, [state.formName, state.targetProject])

  const handleDelete = useCallback(() => {
    if (!state.targetProject) return
    setState((prev) => ({
      ...prev,
      projects: prev.projects.filter((p) => p.id !== prev.targetProject?.id),
      activeDialog: null,
      targetProject: null,
      formName: "",
      loading: false,
    }))
  }, [state.targetProject])

  return {
    projects: state.projects,
    activeDialog: state.activeDialog,
    targetProject: state.targetProject,
    formName: state.formName,
    formSlug,
    loading: state.loading,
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
