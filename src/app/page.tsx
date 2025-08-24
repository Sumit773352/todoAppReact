"use client"

import { useState, useMemo } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { AnimatePresence, motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { useLocalStorage } from "@/hooks/use-local-storage"
import type { Task } from "@/types"
import { TaskList } from "@/components/task-list"

const taskSchema = z.object({
  title: z.string().min(1, "Title cannot be empty.").max(100, "Title is too long."),
  description: z.string().optional(),
})

export default function Home() {
  const [tasks, setTasks] = useLocalStorage<Task[]>("tasks", [])

  const form = useForm<z.infer<typeof taskSchema>>({
    resolver: zodResolver(taskSchema),
    defaultValues: { title: "", description: "" },
  })

  const addTask = (title: string, description: string) => {
    const newTask: Task = { 
      id: Date.now().toString(), 
      title, 
      description: description || "", 
      completed: false 
    }
    setTasks([newTask, ...tasks])
  }

  const toggleTask = (id: string) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    )
  }

  const deleteTask = (id: string) => {
    setTasks(tasks.filter((task) => task.id !== id))
  }

  const editTask = (id: string, newTitle: string, newDescription: string) => {
    setTasks(
      tasks.map((task) => (task.id === id ? { ...task, title: newTitle, description: newDescription } : task))
    )
  }
  
  const { activeTasks, completedTasks } = useMemo(() => {
    const activeTasks = tasks.filter((task) => !task.completed)
    const completedTasks = tasks.filter((task) => task.completed)
    return { activeTasks, completedTasks }
  }, [tasks])

  const onSubmit = (values: z.infer<typeof taskSchema>) => {
    addTask(values.title, values.description || "")
    form.reset()
  }

  return (
    <div className="min-h-screen bg-background text-foreground font-body">
      <div className="container mx-auto p-4 py-8">
        <header className="mb-8 text-center">
          <h1 className="text-4xl font-bold tracking-tight">
            To-Do List Web App
          </h1>
        </header>

        <main className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <aside className="md:col-span-1">
            <Card className="rounded-lg shadow-lg">
              <CardContent className="p-6">
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-4">
                    <FormField
                      control={form.control}
                      name="title"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Title</FormLabel>
                          <FormControl>
                            <Input placeholder="Enter title" {...field} className="bg-white text-black" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="description"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Description</FormLabel>
                          <FormControl>
                            <Textarea placeholder="Enter description" {...field} className="bg-white text-black"/>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <Button type="submit" className="w-full mt-2 bg-primary hover:bg-primary/90 text-primary-foreground">
                      Save
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </aside>

          <div className="md:col-span-2 flex flex-col gap-8">
            <TaskList
              title="To-Do"
              tasks={activeTasks}
              onToggle={toggleTask}
              onDelete={deleteTask}
              onEdit={editTask}
              isCompletedList={false}
            />
            <TaskList
              title="Completed Tasks"
              tasks={completedTasks}
              onToggle={toggleTask}
              onDelete={deleteTask}
              onEdit={editTask}
              isCompletedList={true}
            />
          </div>
        </main>
      </div>
    </div>
  )
}
