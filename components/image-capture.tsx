"use client"

import React from "react"

import { useState, useRef, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { mockDetections } from "@/lib/plant-mock-data"

export function ImageCapture() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [cameraActive, setCameraActive] = useState(false)
  const [capturedImage, setCapturedImage] = useState<string | null>(null)
  const [uploadedImage, setUploadedImage] = useState<string | null>(null)
  const [cameraError, setCameraError] = useState<string | null>(null)
  const [detectionResult, setDetectionResult] = useState<any>(null)
  const [isProcessing, setIsProcessing] = useState(false)

  // Start camera
  const startCamera = async () => {
    try {
      setCameraError(null)
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" },
        audio: false,
      })
      if (videoRef.current) {
        videoRef.current.srcObject = stream
        setCameraActive(true)
      }
    } catch (err) {
      setCameraError("Camera access denied. Please check permissions.")
      console.error("Camera error:", err)
    }
  }

  // Stop camera
  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const tracks = (videoRef.current.srcObject as MediaStream).getTracks()
      tracks.forEach((track) => track.stop())
      setCameraActive(false)
    }
  }

  // Capture photo from camera
  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const context = canvasRef.current.getContext("2d")
      if (context) {
        canvasRef.current.width = videoRef.current.videoWidth
        canvasRef.current.height = videoRef.current.videoHeight
        context.drawImage(videoRef.current, 0, 0)
        const imageData = canvasRef.current.toDataURL("image/jpeg")
        setCapturedImage(imageData)
        setUploadedImage(null)
        simulateDetection()
      }
    }
  }

  // Handle file upload
  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        const imageData = e.target?.result as string
        setUploadedImage(imageData)
        setCapturedImage(null)
        simulateDetection()
      }
      reader.readAsDataURL(file)
    }
  }

  // Simulate ML detection
  const simulateDetection = () => {
    setIsProcessing(true)
    setTimeout(() => {
      const randomDetection = mockDetections[Math.floor(Math.random() * 10)]
      setDetectionResult(randomDetection)
      setIsProcessing(false)
    }, 2000)
  }

  // Cleanup camera on unmount
  useEffect(() => {
    return () => {
      stopCamera()
    }
  }, [])

  const displayImage = capturedImage || uploadedImage

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Main Image Area */}
      <div className="lg:col-span-2 space-y-4">
        <Card className="overflow-hidden">
          {cameraActive && !displayImage ? (
            <>
              <video
                ref={videoRef}
                autoPlay
                playsInline
                className="w-full aspect-video bg-black"
              />
              <div className="p-4 bg-card flex gap-2">
                <Button onClick={capturePhoto} className="flex-1 bg-primary hover:bg-primary/90">
                  📸 Capture Photo
                </Button>
                <Button onClick={stopCamera} variant="outline" className="flex-1 bg-transparent">
                  Stop Camera
                </Button>
              </div>
            </>
          ) : displayImage ? (
            <>
              <img src={displayImage || "/placeholder.svg"} alt="Captured" className="w-full aspect-video object-cover" />
              <div className="p-4 bg-card flex gap-2">
                <Button
                  onClick={() => {
                    setCapturedImage(null)
                    setUploadedImage(null)
                    setDetectionResult(null)
                    startCamera()
                  }}
                  className="flex-1 bg-primary hover:bg-primary/90"
                >
                  📸 Retake
                </Button>
                <Button onClick={() => fileInputRef.current?.click()} variant="outline" className="flex-1">
                  📁 Upload File
                </Button>
              </div>
            </>
          ) : (
            <div className="aspect-video bg-muted flex flex-col items-center justify-center">
              <svg className="w-24 h-24 text-muted-foreground mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
              <p className="text-muted-foreground font-medium">No image selected</p>
            </div>
          )}
        </Card>

        {/* Detection Result */}
        {detectionResult && (
          <Card className={`p-6 ${detectionResult.disease === "Healthy" ? "bg-green-50 border-green-200" : "bg-amber-50 border-amber-200"}`}>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-foreground">Detection Result</h3>
                <span className={`text-sm font-bold ${detectionResult.disease === "Healthy" ? "text-green-600" : "text-amber-600"}`}>
                  {detectionResult.confidence * 100}% Confidence
                </span>
              </div>
              <div className="text-2xl font-bold text-foreground">{detectionResult.disease}</div>
              <div className="grid grid-cols-3 gap-2 text-sm">
                <div className="bg-white/50 p-2 rounded">
                  <div className="text-muted-foreground text-xs">Severity</div>
                  <div className="font-semibold text-foreground capitalize">{detectionResult.severity}</div>
                </div>
                <div className="bg-white/50 p-2 rounded">
                  <div className="text-muted-foreground text-xs">Affected Area</div>
                  <div className="font-semibold text-foreground">{detectionResult.affectedArea}%</div>
                </div>
                <div className="bg-white/50 p-2 rounded">
                  <div className="text-muted-foreground text-xs">Status</div>
                  <div className="font-semibold text-foreground">
                    {detectionResult.disease === "Healthy" ? "✓ OK" : "⚠ Alert"}
                  </div>
                </div>
              </div>
              {detectionResult.recommendations.length > 0 && (
                <div className="mt-4">
                  <div className="text-sm font-semibold text-foreground mb-2">Recommendations:</div>
                  <ul className="text-sm space-y-1">
                    {detectionResult.recommendations.map((rec: string, idx: number) => (
                      <li key={idx} className="flex gap-2">
                        <span className="text-primary">•</span>
                        <span className="text-foreground">{rec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </Card>
        )}

        {isProcessing && (
          <Card className="p-6 bg-blue-50 border-blue-200">
            <div className="flex items-center gap-3">
              <div className="w-4 h-4 bg-blue-500 rounded-full animate-pulse" />
              <p className="text-blue-900">Processing image with ML model...</p>
            </div>
          </Card>
        )}

        {cameraError && (
          <Card className="p-4 bg-red-50 border-red-200">
            <p className="text-sm text-red-900">{cameraError}</p>
          </Card>
        )}
      </div>

      {/* Controls */}
      <div className="space-y-4">
        <Card className="p-4">
          <h3 className="text-sm font-semibold text-foreground mb-4">Image Source</h3>
          <div className="space-y-2">
            {!cameraActive && !displayImage && (
              <Button onClick={startCamera} className="w-full bg-primary hover:bg-primary/90">
                📷 Start Camera
              </Button>
            )}
            <Button
              onClick={() => fileInputRef.current?.click()}
              variant="outline"
              className="w-full"
            >
              📁 Upload Image
            </Button>
          </div>
        </Card>

        <Card className="p-4">
          <h3 className="text-sm font-semibold text-foreground mb-4">Quick Info</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Camera Status:</span>
              <span className={cameraActive ? "text-green-600 font-medium" : "text-gray-500"}>
                {cameraActive ? "Active" : "Inactive"}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Image Ready:</span>
              <span className={displayImage ? "text-green-600 font-medium" : "text-gray-500"}>
                {displayImage ? "Yes" : "No"}
              </span>
            </div>
            {detectionResult && (
              <div className="flex justify-between">
                <span className="text-muted-foreground">Last Detection:</span>
                <span className="font-medium text-foreground">{detectionResult.disease}</span>
              </div>
            )}
          </div>
        </Card>
      </div>

      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileUpload}
        className="hidden"
      />

      {/* Hidden canvas for video capture */}
      <canvas ref={canvasRef} className="hidden" />
    </div>
  )
}
