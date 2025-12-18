"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { BookOpen, Download } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function TrainingPage() {
  const router = useRouter()
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  useEffect(() => {
    const token = localStorage.getItem("authToken")
    if (!token) {
      router.push("/")
    } else {
      setIsAuthenticated(true)
    }
  }, [router])

  const modules = [
    {
      id: 1,
      title: "Doctrine of Salvation",
      lessons: 12,
      completed: 8,
      status: "in_progress",
      certificate: false,
    },
    {
      id: 2,
      title: "Bible Study Methods",
      lessons: 8,
      completed: 8,
      status: "completed",
      certificate: true,
    },
  ]

  if (!isAuthenticated) {
    return null
  }

  return (
    <div className="p-4 sm:p-6 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Training Modules</h1>

      <div className="grid grid-cols-1 gap-6">
        {modules.map((module) => (
          <Card key={module.id}>
            <CardHeader>
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-indigo-600" />
                  <CardTitle>{module.title}</CardTitle>
                </div>
                <Badge variant={module.status === "completed" ? "default" : "secondary"}>
                  {module.status === "completed" ? "Completed" : "In Progress"}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-medium">Progress</span>
                  <span className="text-sm text-gray-600">
                    {module.completed}/{module.lessons} lessons
                  </span>
                </div>
                <Progress value={(module.completed / module.lessons) * 100} className="h-2" />
              </div>

              {module.certificate && (
                <Button className="w-full">
                  <Download className="w-4 h-4 mr-2" />
                  Download Certificate
                </Button>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
