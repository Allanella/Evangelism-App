'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { QRCodeCanvas } from 'qrcode.react';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Copy, Download } from 'lucide-react';

export default function QRCheckInPage() {
  const [selectedMeeting, setSelectedMeeting] = useState('');
  const [qrValue, setQrValue] = useState('');

  const meetings = [
    { id: '1', name: 'Sabbath Service', date: '2024-12-20' },
    { id: '2', name: 'Wednesday Bible Study', date: '2024-12-18' },
    { id: '3', name: 'Youth Meeting', date: '2024-12-21' },
    { id: '4', name: 'Prayer Meeting', date: '2024-12-19' },
  ];

  const handleMeetingChange = (meetingId: string) => {
    setSelectedMeeting(meetingId);
    const meeting = meetings.find((m) => m.id === meetingId);
    if (meeting) {
      const checkInUrl = `${typeof window !== 'undefined' ? window.location.origin : ''}/checkin/${meetingId}`;
      setQrValue(checkInUrl);
    }
  };

  const handleDownload = () => {
    const canvas = document.getElementById('checkin-qr-canvas') as HTMLCanvasElement;
    if (canvas) {
      const url = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.download = `meeting-checkin-${selectedMeeting}.png`;
      link.href = url;
      link.click();
    }
  };

  const handleCopyLink = () => {
    if (qrValue) {
      navigator.clipboard.writeText(qrValue);
      alert('Check-in link copied to clipboard!');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 p-4">
      <div className="max-w-4xl mx-auto space-y-6">
        <Card className="border-0 shadow-2xl bg-white/90 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-3xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              QR Check-In Generator
            </CardTitle>
            <CardDescription className="text-base">
              Generate QR codes for meeting attendance tracking
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Meeting Selection */}
            <div className="space-y-2">
              <Label htmlFor="meeting" className="text-sm font-semibold text-gray-700">
                Select Meeting
              </Label>
              <Select value={selectedMeeting} onValueChange={handleMeetingChange}>
                <SelectTrigger id="meeting" className="h-12 border-2 border-gray-200">
                  <SelectValue placeholder="Choose a meeting" />
                </SelectTrigger>
                <SelectContent>
                  {meetings.map((meeting) => (
                    <SelectItem key={meeting.id} value={meeting.id}>
                      {meeting.name} - {meeting.date}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* QR Code Display */}
            {qrValue && (
              <div className="space-y-4">
                <div className="flex flex-col items-center justify-center p-8 bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl border-2 border-purple-200">
                  <div className="p-6 bg-white rounded-2xl shadow-lg">
                    <QRCodeCanvas
                      id="checkin-qr-canvas"
                      value={qrValue}
                      size={250}
                      level="H"
                      includeMargin={true}
                    />
                  </div>
                  <p className="text-sm text-gray-600 text-center mt-4">
                    Scan to check in to the meeting
                  </p>
                </div>

                {/* Check-in URL */}
                <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                  <Label className="text-xs text-gray-600 mb-2 block">Check-in URL</Label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={qrValue}
                      readOnly
                      className="flex-1 px-3 py-2 bg-white border border-gray-300 rounded-md text-sm font-mono"
                    />
                    <Button
                      onClick={handleCopyLink}
                      variant="outline"
                      size="sm"
                      className="border-2 border-purple-300 hover:bg-purple-50"
                    >
                      <Copy className="w-4 h-4" />
                    </Button>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-4 pt-4">
                  <Button
                    onClick={handleDownload}
                    className="flex-1 min-w-[200px] h-12 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 shadow-lg"
                  >
                    <Download className="w-5 h-5 mr-2" />
                    Download QR Code
                  </Button>
                  <Button
                    onClick={() => window.print()}
                    variant="outline"
                    className="flex-1 min-w-[200px] h-12 border-2 border-purple-300 hover:bg-purple-50"
                  >
                    Print QR Code
                  </Button>
                </div>
              </div>
            )}

            {/* Instructions */}
            {!qrValue && (
              <div className="p-6 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl border border-blue-200">
                <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
                  How to use
                </h3>
                <ol className="space-y-2 text-sm text-gray-700">
                  <li className="flex gap-2">
                    <span className="font-bold text-blue-600">1.</span>
                    <span>Select the meeting from the dropdown above</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="font-bold text-blue-600">2.</span>
                    <span>A QR code will be generated automatically</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="font-bold text-blue-600">3.</span>
                    <span>Download or print the QR code for display at your meeting</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="font-bold text-blue-600">4.</span>
                    <span>Attendees scan the code to check in instantly</span>
                  </li>
                </ol>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
