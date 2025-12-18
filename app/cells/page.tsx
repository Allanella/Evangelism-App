"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Plus, Edit2, Trash2, MapPin, Users } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"

export default function CellsPage() {
  const router = useRouter()
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [cells, setCells] = useState<any[]>([
    {
      id: 1,
      name: "Downtown Cell",
      leader: "John Doe",
      location: "City Center",
      members: 15,
      lastMeeting: "2024-01-20",
    },
    {
      id: 2,
      name: "North Ridge Cell",
      leader: "Sarah Smith",
      location: "North Ridge",
      members: 12,
      lastMeeting: "2024-01-19",
    },
  ])

  useEffect(() => {
    const token = localStorage.getItem("authToken")
    if (!token) {
      router.push("/")
    } else {
      setIsAuthenticated(true)
    }
  }, [router])

  if (!isAuthenticated) {
    return null
  }

  const handleAddCell = (name: string, leader: string, location: string) => {
    const newCell = {
      id: Date.now(),
      name,
      leader,
      location,
      members: 0,
      lastMeeting: new Date().toISOString().split("T")[0],
    }
    setCells([...cells, newCell])
  }

  return (
    <div className="p-4 sm:p-6 max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Cells Management</h1>
        <Dialog>
          <DialogTrigger asChild>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              New Cell
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create New Cell</DialogTitle>
              <DialogDescription>Add a new cell group to the system</DialogDescription>
            </DialogHeader>
            <NewCellForm onAdd={handleAddCell} />
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {cells.map((cell) => (
          <Card key={cell.id}>
            <CardHeader>
              <CardTitle>{cell.name}</CardTitle>
              <CardDescription>Led by {cell.leader}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 mb-4">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <MapPin className="w-4 h-4" />
                  {cell.location}
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Users className="w-4 h-4" />
                  {cell.members} members
                </div>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                  <Edit2 className="w-4 h-4 mr-1" />
                  Edit
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1 bg-transparent"
                  onClick={() => setCells(cells.filter((c) => c.id !== cell.id))}
                >
                  <Trash2 className="w-4 h-4 mr-1" />
                  Delete
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}

function NewCellForm({ onAdd }: { onAdd: (name: string, leader: string, location: string) => void }) {
  const [formData, setFormData] = useState({
    name: "",
    leader: "",
    location: "",
  })

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        onAdd(formData.name, formData.leader, formData.location)
      }}
      className="space-y-4"
    >
      <div className="space-y-2">
        <Label>Cell Name</Label>
        <Input
          placeholder="e.g., Downtown Cell"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          required
        />
      </div>
      <div className="space-y-2">
        <Label>Leader Name</Label>
        <Input
          placeholder="e.g., John Doe"
          value={formData.leader}
          onChange={(e) => setFormData({ ...formData, leader: e.target.value })}
          required
        />
      </div>
      <div className="space-y-2">
        <Label>Location</Label>
        <Input
          placeholder="e.g., City Center"
          value={formData.location}
          onChange={(e) => setFormData({ ...formData, location: e.target.value })}
          required
        />
      </div>
      <Button type="submit" className="w-full">
        Create Cell
      </Button>
    </form>
  )
}
