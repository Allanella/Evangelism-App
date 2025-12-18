"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Clock, AlertCircle, CheckCircle } from "lucide-react"

export default function FollowupsPage() {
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

  const followups = [
    {
      id: 1,
      name: "James Brown",
      status: "overdue",
      daysOverdue: 3,
      lastContact: "2024-01-15",
      escalation: 1,
    },
    {
      id: 2,
      name: "Mary Johnson",
      status: "pending",
      daysDue: 2,
      lastContact: "2024-01-20",
      escalation: 0,
    },
    {
      id: 3,
      name: "Peter Williams",
      status: "completed",
      completedDate: "2024-01-22",
      escalation: 2,
    },
  ]

  if (!isAuthenticated) {
    return null
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-800"
      case "overdue":
        return "bg-red-100 text-red-800"
      case "pending":
        return "bg-yellow-100 text-yellow-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="p-4 sm:p-6 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Follow-up Tasks</h1>

      <div className="space-y-4">
        {followups.map((followup) => (
          <Card key={followup.id}>
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle>{followup.name}</CardTitle>
                </div>
                <Badge className={getStatusColor(followup.status)}>
                  {followup.status.charAt(0).toUpperCase() + followup.status.slice(1)}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {followup.status === "overdue" && (
                  <div className="flex items-center gap-2 text-red-600">
                    <AlertCircle className="w-4 h-4" />
                    <span className="text-sm">{followup.daysOverdue} days overdue</span>
                  </div>
                )}
                {followup.status === "pending" && (
                  <div className="flex items-center gap-2 text-yellow-600">
                    <Clock className="w-4 h-4" />
                    <span className="text-sm">Due in {followup.daysDue} days</span>
                  </div>
                )}
                {followup.status === "completed" && (
                  <div className="flex items-center gap-2 text-green-600">
                    <CheckCircle className="w-4 h-4" />
                    <span className="text-sm">Completed</span>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
