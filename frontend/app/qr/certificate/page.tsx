"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import QRCode from "qrcode.react"
import { Download, Share2, PrinterIcon as PrintIcon } from "lucide-react"

export default function CertificateVerificationPage() {
  const router = useRouter()
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [certificates, setCertificates] = useState([
    {
      id: "cert-001",
      trainee: "John Doe",
      module: "Doctrine of Salvation",
      issueDate: "2024-01-15",
      certificateNumber: "SDA-2024-001",
      mentorName: "Elder James",
    },
    {
      id: "cert-002",
      trainee: "Sarah Smith",
      module: "Bible Study Methods",
      issueDate: "2024-01-20",
      certificateNumber: "SDA-2024-002",
      mentorName: "Pastor David",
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

  const generateCertificateQR = (certificateId: string) => {
    return JSON.stringify({
      type: "certificate_verification",
      certificateId,
      verificationUrl: `${typeof window !== "undefined" ? window.location.origin : ""}/api/verify/certificate/${certificateId}`,
    })
  }

  if (!isAuthenticated) {
    return null
  }

  return (
    <div className="p-4 sm:p-6 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Training Certificates</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {certificates.map((cert) => (
          <Card key={cert.id} className="relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-indigo-600 to-indigo-500" />
            <CardHeader className="pt-6">
              <CardTitle className="text-lg">{cert.trainee}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-gray-50 p-4 rounded space-y-3">
                <div>
                  <p className="text-xs text-gray-600 font-semibold">MODULE</p>
                  <p className="text-sm">{cert.module}</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-gray-600 font-semibold">ISSUED</p>
                    <p className="text-sm">{cert.issueDate}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600 font-semibold">CERTIFICATE #</p>
                    <p className="text-sm font-mono">{cert.certificateNumber}</p>
                  </div>
                </div>
                <div>
                  <p className="text-xs text-gray-600 font-semibold">MENTOR</p>
                  <p className="text-sm">{cert.mentorName}</p>
                </div>
              </div>

              {/* QR Code for Certificate Verification */}
              <div className="flex flex-col items-center space-y-2 p-3 bg-gray-50 rounded">
                <p className="text-xs text-gray-600 font-semibold">VERIFICATION QR</p>
                <QRCode value={generateCertificateQR(cert.id)} size={120} level="H" includeMargin={true} />
                <p className="text-xs text-gray-500 text-center">Scan to verify authenticity</p>
              </div>

              <div className="flex gap-2">
                <Button className="flex-1" size="sm">
                  <Download className="w-3 h-3 mr-1" />
                  Download
                </Button>
                <Button variant="outline" className="flex-1 bg-transparent" size="sm">
                  <PrintIcon className="w-3 h-3 mr-1" />
                  Print
                </Button>
                <Button variant="outline" className="flex-1 bg-transparent" size="sm">
                  <Share2 className="w-3 h-3 mr-1" />
                  Share
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
