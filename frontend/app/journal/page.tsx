"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { ImageIcon, Plus, Download, Share2 } from "lucide-react"

export default function MonthlyJournalPage() {
  const router = useRouter()
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [journal, setJournal] = useState({
    month: new Date().toISOString().slice(0, 7),
    title: "",
    summary: "",
    cellName: "",
    photos: [] as string[],
    entries: [] as any[],
  })
  const [photoCaption, setPhotoCaption] = useState("")

  useEffect(() => {
    const token = localStorage.getItem("authToken")
    if (!token) {
      router.push("/")
    } else {
      setIsAuthenticated(true)
    }
  }, [router])

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (files) {
      Array.from(files).forEach((file) => {
        const reader = new FileReader()
        reader.onload = (event) => {
          setJournal({
            ...journal,
            photos: [...journal.photos, event.target?.result as string],
          })
        }
        reader.readAsDataURL(file)
      })
    }
  }

  const handleAddEntry = () => {
    if (photoCaption.trim()) {
      setJournal({
        ...journal,
        entries: [
          ...journal.entries,
          {
            id: Date.now(),
            caption: photoCaption,
            timestamp: new Date().toISOString(),
            autoSuggested: false,
          },
        ],
      })
      setPhotoCaption("")
    }
  }

  const generateAICaption = () => {
    // Mock AI caption generation
    const suggestions = [
      "Blessed with great attendance and fellowship",
      "Members engaged in deep Bible study discussion",
      "Powerful testimony of spiritual transformation",
      "Outreach team preparing for community service",
      "Cell celebrating baptism of new member",
    ]
    const randomCaption = suggestions[Math.floor(Math.random() * suggestions.length)]
    setPhotoCaption(randomCaption)
  }

  const handleExportPDF = () => {
    alert("PDF export would generate a formatted report with all photos, captions, and statistics")
  }

  if (!isAuthenticated) {
    return null
  }

  return (
    <div className="p-4 sm:p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Monthly Mission Journal</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Form */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Journal Details</CardTitle>
              <CardDescription>Create pictorial report of monthly activities</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="month">Month</Label>
                <Input
                  id="month"
                  type="month"
                  value={journal.month}
                  onChange={(e) => setJournal({ ...journal, month: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="cell">Cell Name</Label>
                <Input
                  id="cell"
                  placeholder="e.g., Downtown Cell"
                  value={journal.cellName}
                  onChange={(e) => setJournal({ ...journal, cellName: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="title">Journal Title</Label>
                <Input
                  id="title"
                  placeholder="e.g., God's Faithfulness in January"
                  value={journal.title}
                  onChange={(e) => setJournal({ ...journal, title: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="summary">Monthly Summary</Label>
                <Textarea
                  id="summary"
                  placeholder="Describe key achievements, baptisms, and spiritual lessons learned..."
                  value={journal.summary}
                  onChange={(e) => setJournal({ ...journal, summary: e.target.value })}
                  rows={4}
                />
              </div>
            </CardContent>
          </Card>

          {/* Photo Upload */}
          <Card>
            <CardHeader>
              <CardTitle>Add Photos & Captions</CardTitle>
              <CardDescription>Upload images with AI-suggested captions</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center cursor-pointer hover:border-indigo-500">
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handlePhotoUpload}
                  className="hidden"
                  id="photo-upload"
                />
                <Label htmlFor="photo-upload" className="cursor-pointer">
                  <ImageIcon className="w-8 h-8 mx-auto mb-2 text-gray-400" />
                  <p className="text-sm font-medium">Click to upload photos</p>
                  <p className="text-xs text-gray-500">or drag and drop</p>
                </Label>
              </div>

              {/* Caption Input with AI */}
              <div className="space-y-2">
                <div className="flex gap-2">
                  <Textarea
                    placeholder="Add caption for this photo..."
                    value={photoCaption}
                    onChange={(e) => setPhotoCaption(e.target.value)}
                    rows={2}
                  />
                  <Button
                    onClick={generateAICaption}
                    variant="outline"
                    className="self-end whitespace-nowrap bg-transparent"
                  >
                    AI Suggest
                  </Button>
                </div>
                <Button onClick={handleAddEntry} className="w-full">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Caption
                </Button>
              </div>

              {/* Photo Gallery */}
              {journal.photos.length > 0 && (
                <div className="grid grid-cols-2 gap-3">
                  {journal.photos.map((photo, i) => (
                    <div key={i} className="rounded-lg overflow-hidden">
                      <img
                        src={photo || "/placeholder.svg"}
                        alt={`Photo ${i + 1}`}
                        className="w-full h-32 object-cover"
                      />
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Statistics</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <p className="text-xs text-gray-600">Total Photos</p>
                <p className="text-2xl font-bold">{journal.photos.length}</p>
              </div>
              <div>
                <p className="text-xs text-gray-600">Captions Added</p>
                <p className="text-2xl font-bold">{journal.entries.length}</p>
              </div>
              <div>
                <p className="text-xs text-gray-600">Progress</p>
                <div className="w-full bg-gray-200 rounded-full h-2 mt-1">
                  <div
                    className="bg-indigo-600 h-2 rounded-full transition-all"
                    style={{
                      width: `${Math.min(((journal.photos.length + journal.entries.length) / 10) * 100, 100)}%`,
                    }}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button onClick={handleExportPDF} className="w-full bg-transparent" variant="outline">
                <Download className="w-4 h-4 mr-2" />
                Export PDF
              </Button>
              <Button className="w-full bg-transparent" variant="outline">
                <Share2 className="w-4 h-4 mr-2" />
                Share Report
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-blue-50">
            <CardContent className="pt-6">
              <p className="text-xs text-blue-900">
                <strong>AI Features:</strong> Auto-caption suggestion, statistical analysis, and PDF generation powered
                by AI.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Entries List */}
      {journal.entries.length > 0 && (
        <Card className="mt-6">
          <CardHeader>
            <CardTitle>Journal Entries</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {journal.entries.map((entry) => (
                <div key={entry.id} className="p-3 bg-gray-50 rounded">
                  <p className="text-sm">{entry.caption}</p>
                  <p className="text-xs text-gray-500 mt-1">{new Date(entry.timestamp).toLocaleString()}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
