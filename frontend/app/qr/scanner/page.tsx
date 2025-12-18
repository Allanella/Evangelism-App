"use client"

import { useEffect, useState, useRef } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { CheckCircle, Loader } from "lucide-react"

export default function QRScannerPage() {
  const router = useRouter()
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [scanned, setScanned] = useState<any>(null)
  const [scanning, setScanning] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const token = localStorage.getItem("authToken")
    if (!token) {
      router.push("/")
    } else {
      setIsAuthenticated(true)
    }
  }, [router])

  const startScanning = async () => {
    setScanning(true)
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" },
      })

      if (videoRef.current) {
        videoRef.current.srcObject = stream
      }

      // Simulate QR scanning - in production, use a QR library like jsQR
      setTimeout(() => {
        setScanned({
          type: "cell_checkin",
          cellId: "cell-1",
          timestamp: new Date().toISOString(),
          success: true,
        })
        setScanning(false)
        if (stream) {
          stream.getTracks().forEach((track) => track.stop())
        }
      }, 3000)
    } catch (err) {
      console.error("Camera error:", err)
      setScanning(false)
    }
  }

  const stopScanning = () => {
    setScanning(false)
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream
      stream.getTracks().forEach((track) => track.stop())
    }
  }

  const handleConfirmCheckin = () => {
    // Save check-in to local storage
    const checkins = JSON.parse(localStorage.getItem("checkins") || "[]")
    checkins.push({
      ...scanned,
      memberName: "You",
      memberEmail: localStorage.getItem("user")
        ? JSON.parse(localStorage.getItem("user")!).email
        : "member@example.com",
      checkinTime: new Date().toISOString(),
    })
    localStorage.setItem("checkins", JSON.stringify(checkins))
    setScanned(null)
  }

  if (!isAuthenticated) {
    return null
  }

  return (
    <div className="p-4 sm:p-6 max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Cell Check-in Scanner</h1>

      <Card>
        <CardHeader>
          <CardTitle>Scan QR Code</CardTitle>
          <CardDescription>Point camera at QR code to check in</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {!scanning && !scanned && (
            <Button onClick={startScanning} className="w-full" size="lg">
              Start Scanner
            </Button>
          )}

          {scanning && (
            <div className="space-y-4">
              <div className="bg-black rounded-lg overflow-hidden h-80 flex items-center justify-center relative">
                <video ref={videoRef} className="w-full h-full object-cover" autoPlay playsInline />
                <canvas ref={canvasRef} className="hidden" />
                <div className="absolute inset-0 border-4 border-yellow-400 rounded flex items-center justify-center">
                  <div className="animate-pulse">
                    <Loader className="w-12 h-12 text-yellow-400" />
                  </div>
                </div>
              </div>
              <Button onClick={stopScanning} variant="destructive" className="w-full">
                Cancel
              </Button>
            </div>
          )}

          {scanned && (
            <div className="space-y-4">
              <Alert className="bg-green-50 border-green-200">
                <CheckCircle className="h-4 w-4 text-green-600" />
                <AlertDescription className="text-green-800">QR Code scanned successfully!</AlertDescription>
              </Alert>

              <Card className="bg-gray-50">
                <CardContent className="pt-6 space-y-3">
                  <div>
                    <p className="text-xs text-gray-600 font-semibold">TYPE</p>
                    <p className="text-sm">{scanned.type.replace("_", " ").toUpperCase()}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600 font-semibold">CELL ID</p>
                    <p className="text-sm">{scanned.cellId}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600 font-semibold">TIMESTAMP</p>
                    <p className="text-sm">{new Date(scanned.timestamp).toLocaleString()}</p>
                  </div>
                </CardContent>
              </Card>

              <div className="flex gap-2">
                <Button onClick={handleConfirmCheckin} className="flex-1">
                  Confirm Check-in
                </Button>
                <Button onClick={() => setScanned(null)} variant="outline" className="flex-1">
                  Scan Another
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Instructions */}
      <Card className="mt-6">
        <CardHeader>
          <CardTitle>How It Works</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm">
          <p>
            Point your phone camera at the QR code displayed by the cell leader. The app will automatically capture your
            attendance once the code is scanned.
          </p>
          <div className="bg-blue-50 p-3 rounded text-xs space-y-2">
            <p className="font-semibold">Works offline:</p>
            <p>Check-ins are saved locally and synced when you're online again.</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
