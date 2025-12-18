"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Zap, TrendingUp, Clock, AlertCircle } from "lucide-react"

export default function FollowUpPrioritizerPage() {
  const router = useRouter()
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [prioritizedLeads, setPrioritizedLeads] = useState<any[]>([])

  useEffect(() => {
    const token = localStorage.getItem("authToken")
    if (!token) {
      router.push("/")
    } else {
      setIsAuthenticated(true)
      generatePrioritization()
    }
  }, [router])

  const generatePrioritization = () => {
    // Mock AI prioritization based on engagement, time since contact, and demographics
    const mockLeads = [
      {
        id: 1,
        name: "James Brown",
        phone: "+256700123456",
        interestLevel: 0.95,
        daysSinceContact: 8,
        priority: "critical",
        reason: "High engagement, overdue for follow-up",
        engagement: 95,
        conversionProbability: 0.92,
      },
      {
        id: 2,
        name: "Mary Johnson",
        phone: "+256701234567",
        interestLevel: 0.78,
        daysSinceContact: 3,
        priority: "high",
        reason: "Strong interest in Bible studies",
        engagement: 78,
        conversionProbability: 0.75,
      },
      {
        id: 3,
        name: "Peter Williams",
        phone: "+256702345678",
        interestLevel: 0.65,
        daysSinceContact: 1,
        priority: "medium",
        reason: "Recent contact, moderate interest",
        engagement: 65,
        conversionProbability: 0.58,
      },
      {
        id: 4,
        name: "Grace Lee",
        phone: "+256703456789",
        interestLevel: 0.45,
        daysSinceContact: 15,
        priority: "low",
        reason: "Low engagement, long time since contact",
        engagement: 45,
        conversionProbability: 0.35,
      },
    ]
    setPrioritizedLeads(mockLeads)
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "critical":
        return "bg-red-100 text-red-800"
      case "high":
        return "bg-orange-100 text-orange-800"
      case "medium":
        return "bg-yellow-100 text-yellow-800"
      case "low":
        return "bg-green-100 text-green-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  if (!isAuthenticated) {
    return null
  }

  return (
    <div className="p-4 sm:p-6 max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">AI Follow-up Prioritizer</h1>
        <p className="text-gray-600">
          Smart ranking based on engagement level, time since contact, and conversion probability
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 mb-8">
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <AlertCircle className="w-8 h-8 mx-auto text-red-600 mb-2" />
              <p className="text-2xl font-bold text-red-600">
                {prioritizedLeads.filter((l) => l.priority === "critical").length}
              </p>
              <p className="text-xs text-gray-600">Critical Priority</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <TrendingUp className="w-8 h-8 mx-auto text-orange-600 mb-2" />
              <p className="text-2xl font-bold text-orange-600">
                {prioritizedLeads.filter((l) => l.priority === "high").length}
              </p>
              <p className="text-xs text-gray-600">High Priority</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <Zap className="w-8 h-8 mx-auto text-blue-600 mb-2" />
              <p className="text-2xl font-bold text-blue-600">
                {prioritizedLeads.reduce((sum, l) => sum + l.conversionProbability, 0).toFixed(1)}
              </p>
              <p className="text-xs text-gray-600">Avg. Conversion Score</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <Clock className="w-8 h-8 mx-auto text-indigo-600 mb-2" />
              <p className="text-2xl font-bold text-indigo-600">{prioritizedLeads.length}</p>
              <p className="text-xs text-gray-600">Total Leads</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-4">
        {prioritizedLeads.map((lead) => (
          <Card key={lead.id}>
            <CardContent className="pt-6">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-start">
                <div>
                  <h3 className="font-semibold text-lg">{lead.name}</h3>
                  <p className="text-sm text-gray-600">{lead.phone}</p>
                </div>

                <div>
                  <p className="text-xs text-gray-600 font-semibold mb-2">ENGAGEMENT SCORE</p>
                  <div className="space-y-1">
                    <div className="flex justify-between mb-1">
                      <span className="text-sm font-medium">{lead.engagement}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-indigo-600 h-2 rounded-full" style={{ width: `${lead.engagement}%` }} />
                    </div>
                  </div>
                </div>

                <div>
                  <p className="text-xs text-gray-600 font-semibold mb-2">CONVERSION PROB.</p>
                  <p className="text-2xl font-bold text-green-600">{(lead.conversionProbability * 100).toFixed(0)}%</p>
                </div>

                <div className="flex flex-col gap-2">
                  <Badge className={getPriorityColor(lead.priority)}>{lead.priority.toUpperCase()}</Badge>
                  <p className="text-xs text-gray-600">{lead.reason}</p>
                  <Button size="sm" className="w-full">
                    Contact Now
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="mt-8 bg-blue-50">
        <CardHeader>
          <CardTitle className="text-lg">How AI Prioritization Works</CardTitle>
        </CardHeader>
        <CardContent className="text-sm space-y-2">
          <p>
            <strong>Engagement Score:</strong> Based on response history, message opens, and interaction frequency
          </p>
          <p>
            <strong>Time Factor:</strong> Leads overdue for follow-up get higher priority (adjusted dynamically)
          </p>
          <p>
            <strong>Conversion Probability:</strong> Machine learning model predicting likelihood of baptism based on
            historical patterns
          </p>
          <p>
            <strong>Demographics:</strong> Factors in resident type, occupation, and previous study interests
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
