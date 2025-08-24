"use client"

import { useState, useRef, useEffect } from "react"
import { motion } from "framer-motion"
import { Trash2, Edit, Save, X, CheckCircle2, Circle } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { cn } from "@/lib/utils"

export function TaskItem({ task, onToggle, onDelete, onEdit, isCompletedList }) {
  const [isEditing, setIsEditing] = useState(false)
  const [editTitle, setEditTitle] = useState(task.title)
  const [editDescription, setEditDescription] = useState(task.description)
  const titleInputRef = useRef(null)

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
  
  const handleKeyDown = (e) => {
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

  const itemVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, x: -50 },
  };

  return (
    <motion.div
      layout
      variants={itemVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className={cn(
        "bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-4 flex items-start gap-4 transition-all duration-300",
        task.completed && "bg-white/5 opacity-60"
      )}
    >
      <button onClick={() => onToggle(task.id)} className="mt-1 flex-shrink-0">
        {task.completed ? (
          <CheckCircle2 className="h-6 w-6 text-primary" />
        ) : (
          <Circle className="h-6 w-6 text-white/50" />
        )}
      </button>

      <div className="flex-grow">
        {isEditing ? (
          <div className="flex flex-col gap-2">
            <Input
              ref={titleInputRef}
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              onKeyDown={handleKeyDown}
              className="bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:ring-primary focus:border-primary rounded-lg font-bold"
            />
            <Textarea
              value={editDescription}
              onChange={(e) => setEditDescription(e.target.value)}
              onKeyDown={handleKeyDown}
              className="bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:ring-primary focus:border-primary rounded-lg min-h-[60px]"
              rows={2}
            />
          </div>
        ) : (
          <div>
            <h3 className={cn("font-bold text-white", task.completed && "line-through")}>
              {task.title}
            </h3>
            <p className={cn("text-white/70 text-sm", task.completed && "line-through")}>
              {task.description}
            </p>
          </div>
        )}
      </div>

      <div className="flex-shrink-0 flex items-center gap-1">
        {isEditing ? (
          <>
            <Button variant="ghost" size="icon" onClick={handleSave} aria-label="Save task">
              <Save className="h-5 w-5 text-primary" />
            </Button>
            <Button variant="ghost" size="icon" onClick={handleCancel} aria-label="Cancel edit">
              <X className="h-5 w-5 text-white/70" />
            </Button>
          </>
        ) : (
          !task.completed && (
            <Button variant="ghost" size="icon" onClick={() => setIsEditing(true)} aria-label="Edit task">
              <Edit className="h-5 w-5 text-white/50 hover:text-white" />
            </Button>
          )
        )}
        <Button
          variant="ghost"
          size="icon"
          onClick={() => onDelete(task.id)}
          className="text-destructive/70 hover:text-destructive"
          aria-label="Delete task"
        >
          <Trash2 className="h-5 w-5" />
        </Button>
      </div>
    </motion.div>
  )
}
