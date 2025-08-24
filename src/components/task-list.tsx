"use client"

import { AnimatePresence, motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TaskItem } from "@/components/task-item"
import type { Task } from "@/types"

interface TaskListProps {
  title: string
  tasks: Task[]
  onToggle: (id: string) => void
  onDelete: (id: string) => void
  onEdit: (id: string, newTitle: string, newDescription: string) => void
  isCompletedList: boolean
}

export function TaskList({ title, tasks, onToggle, onDelete, onEdit, isCompletedList }: TaskListProps) {
  return (
    <Card className="rounded-lg shadow-lg">
      <CardHeader>
        <CardTitle className="text-xl font-semibold text-card-foreground">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        {isCompletedList && tasks.length === 0 ? (
           <p className="text-muted-foreground">No completed tasks yet.</p>
        ) : !isCompletedList && tasks.length === 0 ? (
           <p className="text-muted-foreground">No tasks to display. Add one!</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b">
                  {!isCompletedList && <th className="p-2">Status</th>}
                  <th className="p-2">Title</th>
                  <th className="p-2">Description</th>
                  <th className="p-2 text-right">Actions</th>
                </tr>
              </thead>
              <AnimatePresence>
                <tbody>
                  {tasks.map((task) => (
                    <TaskItem
                      key={task.id}
                      task={task}
                      onToggle={onToggle}
                      onDelete={onDelete}
                      onEdit={onEdit}
                      isCompletedList={isCompletedList}
                    />
                  ))}
                </tbody>
              </AnimatePresence>
            </table>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
