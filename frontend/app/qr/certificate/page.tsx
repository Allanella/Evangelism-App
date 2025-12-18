'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { QRCodeCanvas } from 'qrcode.react';
import { Download, Share2, PrinterIcon as PrintIcon } from 'lucide-react';

export default function CertificateVerificationPage() {
  const [certificateData] = useState({
    id: 'CERT-2024-001',
    name: 'John Doe',
    course: 'Bible Study Completion',
    date: 'December 18, 2024',
    issuer: 'SDA Evangelism Department',
  });

  const qrValue = JSON.stringify({
    certificateId: certificateData.id,
    verifyUrl: `${typeof window !== 'undefined' ? window.location.origin : ''}/verify/${certificateData.id}`,
  });

  const handleDownload = () => {
    const canvas = document.getElementById('qr-code-canvas') as HTMLCanvasElement;
    if (canvas) {
      const url = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.download = `certificate-qr-${certificateData.id}.png`;
      link.href = url;
      link.click();
    }
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Certificate Verification',
          text: `Verify certificate ${certificateData.id}`,
          url: `${typeof window !== 'undefined' ? window.location.origin : ''}/verify/${certificateData.id}`,
        });
      } catch (err) {
        console.error('Share failed:', err);
      }
    } else {
      alert('Sharing is not supported on this device');
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 p-4">
      <div className="max-w-4xl mx-auto space-y-6">
        <Card className="border-0 shadow-2xl bg-white/90 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-3xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              Certificate Verification
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid md:grid-cols-2 gap-8">
              {/* Certificate Details */}
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-gray-600 font-medium">Certificate ID</p>
                  <p className="text-lg font-bold text-gray-900">{certificateData.id}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 font-medium">Recipient</p>
                  <p className="text-lg font-bold text-gray-900">{certificateData.name}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 font-medium">Course</p>
                  <p className="text-lg font-bold text-gray-900">{certificateData.course}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 font-medium">Date Issued</p>
                  <p className="text-lg font-bold text-gray-900">{certificateData.date}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 font-medium">Issuing Authority</p>
                  <p className="text-lg font-bold text-gray-900">{certificateData.issuer}</p>
                </div>
              </div>

              {/* QR Code */}
              <div className="flex flex-col items-center justify-center space-y-4">
                <div className="p-6 bg-white rounded-2xl shadow-lg border-4 border-purple-200">
                  <QRCodeCanvas
                    id="qr-code-canvas"
                    value={qrValue}
                    size={200}
                    level="H"
                    includeMargin={true}
                  />
                </div>
                <p className="text-sm text-gray-600 text-center">Scan to verify authenticity</p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-4 pt-6 border-t">
              <Button
                onClick={handleDownload}
                className="flex-1 min-w-[150px] bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
              >
                <Download className="w-4 h-4 mr-2" />
                Download QR
              </Button>
              <Button
                onClick={handleShare}
                variant="outline"
                className="flex-1 min-w-[150px] border-2 border-purple-300 hover:bg-purple-50"
              >
                <Share2 className="w-4 h-4 mr-2" />
                Share
              </Button>
              <Button
                onClick={handlePrint}
                variant="outline"
                className="flex-1 min-w-[150px] border-2 border-purple-300 hover:bg-purple-50"
              >
                <PrintIcon className="w-4 h-4 mr-2" />
                Print
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
