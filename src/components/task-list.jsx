"use client"

import { AnimatePresence } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TaskItem } from "@/components/task-item"

export function TaskList({ title, tasks, onToggle, onDelete, onEdit, isCompletedList }) {
  return (
    <Card className="rounded-2xl shadow-2xl bg-white/10 backdrop-blur-md border border-white/20 h-full">
      <CardHeader>
        <CardTitle className="text-xl font-bold text-white tracking-wide">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        {tasks.length === 0 ? (
           <p className="text-white/50 italic py-4 text-center">
            {isCompletedList ? "No completed tasks yet. Keep going!" : "No tasks to display. Add one!"}
           </p>
        ) : (
          <div className="space-y-4">
            <AnimatePresence>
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
            </AnimatePresence>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
