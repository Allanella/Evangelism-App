"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import QRCode from "qrcode.react"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Copy, Download } from "lucide-react"

export default function QRCheckinPage() {
  const router = useRouter()
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [selectedCell, setSelectedCell] = useState("cell-1")
  const [qrValue, setQrValue] = useState("")
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const token = localStorage.getItem("authToken")
    if (!token) {
      router.push("/")
    } else {
      setIsAuthenticated(true)
      // Generate QR code for cell check-in
      const cellData = JSON.stringify({
        type: "cell_checkin",
        cellId: selectedCell,
        timestamp: new Date().toISOString(),
      })
      setQrValue(cellData)
    }
  }, [router, selectedCell])

  const handleDownloadQR = () => {
    const element = document.getElementById("qr-code")
    if (element) {
      const canvas = element.querySelector("canvas")
      if (canvas) {
        const link = document.createElement("a")
        link.href = canvas.toDataURL("image/png")
        link.download = `cell-${selectedCell}-checkin.png`
        link.click()
      }
    }
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(qrValue)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  if (!isAuthenticated) {
    return null
  }

  return (
    <div className="p-4 sm:p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">QR Code Check-in System</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* QR Generator */}
        <Card>
          <CardHeader>
            <CardTitle>Generate Check-in QR</CardTitle>
            <CardDescription>Create QR code for cell members to scan</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="cell">Select Cell</Label>
              <Select value={selectedCell} onValueChange={setSelectedCell}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="cell-1">Downtown Cell</SelectItem>
                  <SelectItem value="cell-2">North Ridge Cell</SelectItem>
                  <SelectItem value="cell-3">East Side Cell</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {qrValue && (
              <div className="flex flex-col items-center space-y-4">
                <div id="qr-code" className="p-4 bg-white border-2 border-gray-200 rounded-lg">
                  <QRCode value={qrValue} size={200} level="H" includeMargin={true} />
                </div>

                <div className="flex gap-2 w-full">
                  <Button onClick={handleCopy} variant="outline" className="flex-1 bg-transparent">
                    <Copy className="w-4 h-4 mr-2" />
                    {copied ? "Copied!" : "Copy Code"}
                  </Button>
                  <Button onClick={handleDownloadQR} variant="outline" className="flex-1 bg-transparent">
                    <Download className="w-4 h-4 mr-2" />
                    Download
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Scanner Info */}
        <Card>
          <CardHeader>
            <CardTitle>How to Use</CardTitle>
            <CardDescription>Instructions for cell members</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div>
                <h3 className="font-semibold text-sm mb-1">For Cell Leaders:</h3>
                <p className="text-sm text-gray-600">
                  Generate a unique QR code for your cell meeting. Print or display it on a screen.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-sm mb-1">For Members:</h3>
                <ol className="text-sm text-gray-600 list-decimal list-inside space-y-1">
                  <li>Open the app on your phone</li>
                  <li>Go to "Check-in" section</li>
                  <li>Scan the QR code displayed by the leader</li>
                  <li>Your attendance is recorded automatically</li>
                </ol>
              </div>

              <div className="bg-blue-50 p-3 rounded mt-4">
                <p className="text-xs text-blue-900">
                  <strong>Tip:</strong> QR codes include timestamp and cell ID for automatic verification. Regenerate
                  for each meeting for security.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Check-ins */}
      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Recent Check-ins</CardTitle>
          <CardDescription>Latest attendance records from this cell</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              { name: "John Doe", time: "09:45 AM", date: "Jan 28, 2024" },
              { name: "Sarah Smith", time: "09:52 AM", date: "Jan 28, 2024" },
              { name: "Peter Brown", time: "10:03 AM", date: "Jan 28, 2024" },
            ].map((checkin, i) => (
              <div key={i} className="flex justify-between items-center p-3 bg-gray-50 rounded">
                <div>
                  <p className="font-medium text-sm">{checkin.name}</p>
                  <p className="text-xs text-gray-600">{checkin.date}</p>
                </div>
                <p className="text-sm font-semibold text-green-600">{checkin.time}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
