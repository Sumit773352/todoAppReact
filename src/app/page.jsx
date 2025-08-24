"use client"

import { useMemo } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent } from "@/components/ui/card"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { useLocalStorage } from "@/hooks/use-local-storage"
import { TaskList } from "@/components/task-list"

const taskSchema = z.object({
  title: z.string().min(1, "Title cannot be empty.").max(100, "Title is too long."),
  description: z.string().optional(),
})

export default function Home() {
  const [tasks, setTasks] = useLocalStorage("tasks", [])

  const form = useForm({
    resolver: zodResolver(taskSchema),
    defaultValues: { title: "", description: "" },
  })

  const addTask = (title, description) => {
    const newTask = { 
      id: Date.now().toString(), 
      title, 
      description: description || "", 
      completed: false 
    }
    setTasks([newTask, ...tasks])
  }

  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    )
  }

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id))
  }

  const editTask = (id, newTitle, newDescription) => {
    setTasks(
      tasks.map((task) => (task.id === id ? { ...task, title: newTitle, description: newDescription } : task))
    )
  }
  
  const { activeTasks, completedTasks } = useMemo(() => {
    const activeTasks = tasks.filter((task) => !task.completed)
    const completedTasks = tasks.filter((task) => task.completed)
    return { activeTasks, completedTasks }
  }, [tasks])

  const onSubmit = (values) => {
    addTask(values.title, values.description || "")
    form.reset()
  }

  return (
    <div className="min-h-screen bg-background text-foreground font-body flex items-center justify-center p-4 sm:p-6 md:p-8 relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[-20%] left-[-20%] w-[500px] h-[500px] bg-purple-500/30 rounded-full filter blur-[150px] opacity-70 animate-blob"></div>
        <div className="absolute bottom-[-20%] right-[-20%] w-[500px] h-[500px] bg-pink-500/30 rounded-full filter blur-[150px] opacity-70 animate-blob animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 w-[400px] h-[400px] bg-blue-500/20 rounded-full filter blur-[120px] opacity-60 animate-blob animation-delay-4000"></div>
      </div>
      <div className="container mx-auto max-w-6xl grid grid-cols-1 md:grid-cols-12 gap-8 z-10">
        <aside className="md:col-span-4">
          <Card className="rounded-2xl shadow-2xl bg-white/10 backdrop-blur-md border border-white/20 h-full">
            <CardContent className="p-6 md:p-8">
              <h2 className="text-2xl font-bold tracking-tight text-white mb-6">Add New Tasks</h2>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-6">
                  <FormField
                    control={form.control}
                    name="title"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-white/80">Title</FormLabel>
                        <FormControl>
                          <Input placeholder="What do you need to do?" {...field} className="bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:ring-primary focus:border-primary rounded-lg" />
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
                        <FormLabel className="text-white/80">Description</FormLabel>
                        <FormControl>
                          <Textarea placeholder="Add a little more detail..." {...field} className="bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:ring-primary focus:border-primary rounded-lg min-h-[100px]" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="submit" className="w-full mt-4 bg-primary hover:bg-primary/90 text-primary-foreground font-bold py-3 rounded-lg text-lg transition-transform transform hover:scale-105">
                    Save Task
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        </aside>

        <main className="md:col-span-8 flex flex-col gap-8">
          <TaskList
            title="To-Do"
            tasks={activeTasks}
            onToggle={toggleTask}
            onDelete={deleteTask}
            onEdit={editTask}
            isCompletedList={false}
          />
          <TaskList
            title="Completed"
            tasks={completedTasks}
            onToggle={toggleTask}
            onDelete={deleteTask}
            onEdit={editTask}
            isCompletedList={true}
          />
        </main>
      </div>
    </div>
  )
}
