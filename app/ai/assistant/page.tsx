"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Send, MessageSquare, Lightbulb } from "lucide-react"

export default function AIAssistantPage() {
  const router = useRouter()
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [messages, setMessages] = useState<any[]>([
    {
      id: 1,
      type: "assistant",
      text: "Hello! I'm the SDA Evangelism Assistant. I can help you with:\n\n• Composing follow-up messages\n• Generating Bible study recommendations\n• Suggesting outreach strategies\n• Answering common questions about SDA beliefs\n\nWhat would you like help with?",
    },
  ])
  const [inputValue, setInputValue] = useState("")

  useEffect(() => {
    const token = localStorage.getItem("authToken")
    if (!token) {
      router.push("/")
    } else {
      setIsAuthenticated(true)
    }
  }, [router])

  const quickSuggestions = [
    "Help me draft a follow-up text",
    "Suggest a Bible study lesson",
    "Tips for effective outreach",
    "Baptism preparation checklist",
  ]

  const handleSendMessage = (text: string = inputValue) => {
    if (!text.trim()) return

    // Add user message
    const userMsg = {
      id: Date.now(),
      type: "user",
      text,
    }
    setMessages([...messages, userMsg])
    setInputValue("")

    // Simulate AI response
    setTimeout(() => {
      const assistantMsg = {
        id: Date.now() + 1,
        type: "assistant",
        text: generateAIResponse(text),
      }
      setMessages((prev) => [...prev, assistantMsg])
    }, 500)
  }

  const generateAIResponse = (userInput: string) => {
    const responses: { [key: string]: string } = {
      "draft a follow-up text":
        "Here's a suggested follow-up message:\n\n\"Hello [Name], I hope you're well. I wanted to check in and see how you've been. We'd love to have you join us for our cell meeting this Saturday. Would that work for you? Looking forward to seeing you!\"",
      "bible study lesson":
        "Based on where they left off, I recommend:\n\n• Week 1: Introduction to the Three Angels' Messages\n• Week 2: Understanding the Sabbath\n• Week 3: Health and Wellness Principles\n\nThese lessons typically take 30-45 minutes each.",
      "outreach tips":
        "Effective outreach strategies:\n\n1. Listen more than you speak\n2. Focus on building relationships first\n3. Share personal testimonies\n4. Invite to low-pressure events\n5. Follow up consistently\n6. Respect their timeline",
      "baptism checklist":
        "Pre-baptism checklist:\n\n☐ Complete all required Bible studies\n☐ Mentor check-in completed\n☐ Family visit and blessing\n☐ Interview with pastor\n☐ Baptismal date confirmed\n☐ Attire prepared\n☐ Witnesses arranged",
    }

    const key = Object.keys(responses).find((k) => userInput.toLowerCase().includes(k))
    return key ? responses[key] : "I can help with that. Could you provide more details?"
  }

  if (!isAuthenticated) {
    return null
  }

  return (
    <div className="p-4 sm:p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">AI Assistant</h1>

      <Card className="mb-6 h-96 overflow-y-auto">
        <CardContent className="pt-6 space-y-4">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex ${msg.type === "user" ? "justify-end" : "justify-start"}`}>
              <div
                className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                  msg.type === "user"
                    ? "bg-indigo-600 text-white rounded-br-none"
                    : "bg-gray-100 text-gray-900 rounded-bl-none"
                }`}
              >
                <p className="text-sm whitespace-pre-wrap">{msg.text}</p>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Quick Suggestions */}
      <div className="mb-6">
        <p className="text-sm font-semibold text-gray-700 mb-3">Quick suggestions:</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {quickSuggestions.map((suggestion, i) => (
            <Button
              key={i}
              variant="outline"
              className="justify-start text-left bg-transparent"
              onClick={() => handleSendMessage(suggestion)}
            >
              <Lightbulb className="w-4 h-4 mr-2 flex-shrink-0" />
              <span className="truncate">{suggestion}</span>
            </Button>
          ))}
        </div>
      </div>

      {/* Input */}
      <div className="flex gap-2">
        <Input
          placeholder="Ask me anything..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
        />
        <Button onClick={() => handleSendMessage()}>
          <Send className="w-4 h-4" />
        </Button>
      </div>

      <Card className="mt-6 bg-blue-50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <MessageSquare className="w-5 h-5" />
            AI Features Available
          </CardTitle>
        </CardHeader>
        <CardContent className="text-sm space-y-2">
          <Badge>Message Composer</Badge> - Draft follow-up SMS/WhatsApp
          <br />
          <Badge>Bible Study Guide</Badge> - Suggest appropriate lessons
          <br />
          <Badge>Outreach Strategy</Badge> - Tips for effective witnessing
          <br />
          <Badge>FAQ Chatbot</Badge> - Answer common SDA questions
        </CardContent>
      </Card>
    </div>
  )
}
