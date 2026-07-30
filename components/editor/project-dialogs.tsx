"use client"

import { useEffect, useRef } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import type { Project, DialogType } from "@/hooks/use-project-dialogs"

interface DialogProps {
  activeDialog: DialogType
  targetProject: Project | null
  formName: string
  formSlug: string
  loading: boolean
  onClose: () => void
  onFormNameChange: (name: string) => void
  onConfirmCreate: () => void
  onConfirmRename: () => void
  onConfirmDelete: () => void
}

export function ProjectDialogs({
  activeDialog,
  targetProject,
  formName,
  formSlug,
  loading,
  onClose,
  onFormNameChange,
  onConfirmCreate,
  onConfirmRename,
  onConfirmDelete,
}: DialogProps) {
  return (
    <>
      <CreateProjectDialog
        open={activeDialog === "create"}
        formName={formName}
        formSlug={formSlug}
        loading={loading}
        onClose={onClose}
        onFormNameChange={onFormNameChange}
        onConfirm={onConfirmCreate}
      />
      <RenameProjectDialog
        open={activeDialog === "rename"}
        targetProject={targetProject}
        formName={formName}
        loading={loading}
        onClose={onClose}
        onFormNameChange={onFormNameChange}
        onConfirm={onConfirmRename}
      />
      <DeleteProjectDialog
        open={activeDialog === "delete"}
        targetProject={targetProject}
        loading={loading}
        onClose={onClose}
        onConfirm={onConfirmDelete}
      />
    </>
  )
}

/* ── Create ──────────────────────────────────────── */

function CreateProjectDialog({
  open,
  formName,
  formSlug,
  loading,
  onClose,
  onFormNameChange,
  onConfirm,
}: {
  open: boolean
  formName: string
  formSlug: string
  loading: boolean
  onClose: () => void
  onFormNameChange: (name: string) => void
  onConfirm: () => void
}) {
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 0)
    }
  }, [open])

  return (
    <Dialog open={open} onOpenChange={(open) => !open && onClose()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Create project</DialogTitle>
          <DialogDescription>
            Give your project a name. You can change it later.
          </DialogDescription>
        </DialogHeader>

        <div className="flex flex-col gap-2">
          <Input
            ref={inputRef}
            id="project-name"
            placeholder="Project name"
            value={formName}
            onChange={(e) => onFormNameChange(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && formName.trim()) onConfirm()
            }}
          />
          {formSlug && (
            <p className="text-xs text-muted-foreground">
              Slug: <span className="font-mono">{formSlug}</span>
            </p>
          )}
        </div>

        <DialogFooter showCloseButton>
          <Button
            disabled={!formName.trim() || loading}
            onClick={onConfirm}
          >
            Create
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

/* ── Rename ──────────────────────────────────────── */

function RenameProjectDialog({
  open,
  targetProject,
  formName,
  loading,
  onClose,
  onFormNameChange,
  onConfirm,
}: {
  open: boolean
  targetProject: Project | null
  formName: string
  loading: boolean
  onClose: () => void
  onFormNameChange: (name: string) => void
  onConfirm: () => void
}) {
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 0)
    }
  }, [open])

  return (
    <Dialog open={open} onOpenChange={(open) => !open && onClose()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Rename project</DialogTitle>
          <DialogDescription>
            Current name: <span className="font-medium text-foreground">{targetProject?.name}</span>
          </DialogDescription>
        </DialogHeader>

        <Input
          ref={inputRef}
          id="rename-project-name"
          placeholder="New project name"
          value={formName}
          onChange={(e) => onFormNameChange(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && formName.trim()) onConfirm()
          }}
        />

        <DialogFooter showCloseButton>
          <Button
            disabled={!formName.trim() || loading}
            onClick={onConfirm}
          >
            Rename
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

/* ── Delete ──────────────────────────────────────── */

function DeleteProjectDialog({
  open,
  targetProject,
  loading,
  onClose,
  onConfirm,
}: {
  open: boolean
  targetProject: Project | null
  loading: boolean
  onClose: () => void
  onConfirm: () => void
}) {
  return (
    <Dialog open={open} onOpenChange={(open) => !open && onClose()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Delete project</DialogTitle>
          <DialogDescription>
            Are you sure you want to delete{" "}
            <span className="font-medium text-foreground">{targetProject?.name}</span>?
            This action cannot be undone.
          </DialogDescription>
        </DialogHeader>

        <DialogFooter showCloseButton>
          <Button
            variant="destructive"
            disabled={loading}
            onClick={onConfirm}
          >
            Delete
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
