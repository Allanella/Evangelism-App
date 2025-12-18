"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { User, Calendar } from "lucide-react"

export default function BaptismsPage() {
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

  const candidates = [
    {
      id: 1,
      name: "David Miller",
      lessonsCompleted: 8,
      totalLessons: 10,
      mentor: "John Doe",
      status: "in_progress",
      baptismDate: "2024-02-10",
    },
    {
      id: 2,
      name: "Emma Davis",
      lessonsCompleted: 10,
      totalLessons: 10,
      mentor: "Sarah Smith",
      status: "ready",
      baptismDate: "2024-02-03",
    },
  ]

  if (!isAuthenticated) {
    return null
  }

  return (
    <div className="p-4 sm:p-6 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Baptism Candidates</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {candidates.map((candidate) => (
          <Card key={candidate.id}>
            <CardHeader>
              <div className="flex justify-between items-start">
                <CardTitle className="flex items-center gap-2">
                  <User className="w-5 h-5 text-indigo-600" />
                  {candidate.name}
                </CardTitle>
                <Badge variant={candidate.status === "ready" ? "default" : "secondary"}>
                  {candidate.status === "ready" ? "Ready" : "In Progress"}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-medium">Lesson Progress</span>
                  <span className="text-sm text-gray-600">
                    {candidate.lessonsCompleted}/{candidate.totalLessons}
                  </span>
                </div>
                <Progress value={(candidate.lessonsCompleted / candidate.totalLessons) * 100} className="h-2" />
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <User className="w-4 h-4 text-gray-500" />
                  <span>Mentor: {candidate.mentor}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Calendar className="w-4 h-4 text-gray-500" />
                  <span>Scheduled: {candidate.baptismDate}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
