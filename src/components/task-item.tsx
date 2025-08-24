"use client"

import { useState, useRef, useEffect } from "react"
import { motion } from "framer-motion"
import { Trash2, Edit, Save, Undo2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { cn } from "@/lib/utils"
import type { Task } from "@/types"

interface TaskItemProps {
  task: Task
  onToggle: (id: string) => void
  onDelete: (id: string) => void
  onEdit: (id: string, newTitle: string, newDescription: string) => void
  isCompletedList: boolean
}

export function TaskItem({ task, onToggle, onDelete, onEdit, isCompletedList }: TaskItemProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [editTitle, setEditTitle] = useState(task.title)
  const [editDescription, setEditDescription] = useState(task.description)
  const titleInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (isEditing) {
      titleInputRef.current?.focus()
      titleInputRef.current?.select()
    }
  }, [isEditing])

  const handleSave = () => {
    if (editTitle.trim()) {
      onEdit(task.id, editTitle.trim(), editDescription.trim())
      setIsEditing(false)
    } else {
      onDelete(task.id)
    }
  }
  
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        handleSave()
    } else if (e.key === "Escape") {
      setEditTitle(task.title)
      setEditDescription(task.description)
      setIsEditing(false)
    }
  }

  const handleCancel = () => {
    setEditTitle(task.title);
    setEditDescription(task.description);
    setIsEditing(false);
  }

  return (
    <motion.tr
      layout
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.2, ease: "easeInOut" }}
      className="border-b last:border-none"
    >
      {!isCompletedList && (
        <td className="p-2">
            <Checkbox
                checked={task.completed}
                onCheckedChange={() => onToggle(task.id)}
                aria-label="Mark task as complete"
                className="border-gray-400"
            />
        </td>
      )}
      <td className={cn("p-2", task.completed && "line-through text-muted-foreground")}>
        {isEditing ? (
          <Input
            ref={titleInputRef}
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            onKeyDown={handleKeyDown}
            className="bg-white text-black"
          />
        ) : (
          task.title
        )}
      </td>
      <td className={cn("p-2", task.completed && "line-through text-muted-foreground")}>
        {isEditing ? (
          <Textarea
            value={editDescription}
            onChange={(e) => setEditDescription(e.target.value)}
            onKeyDown={handleKeyDown}
            className="bg-white text-black min-h-[40px]"
            rows={1}
          />
        ) : (
          task.description
        )}
      </td>
      <td className="p-2 text-right">
        <div className="flex items-center justify-end gap-1">
          {isEditing ? (
            <>
              <Button variant="ghost" size="icon" onClick={handleSave} aria-label="Save task">
                <Save className="h-5 w-5 text-primary" />
              </Button>
               <Button variant="ghost" size="icon" onClick={handleCancel} aria-label="Cancel edit">
                <Undo2 className="h-5 w-5" />
              </Button>
            </>
          ) : (
            !task.completed && (
              <Button variant="ghost" size="icon" onClick={() => setIsEditing(true)} aria-label="Edit task">
                <Edit className="h-5 w-5 text-muted-foreground" />
              </Button>
            )
          )}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onDelete(task.id)}
            className="text-destructive hover:text-destructive/80"
            aria-label="Delete task"
          >
            <Trash2 className="h-5 w-5" />
          </Button>
        </div>
      </td>
    </motion.tr>
  )
}
