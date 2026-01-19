"use client"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { mockCameras } from "@/lib/plant-mock-data"
import type { CameraFeed as CameraFeedType } from "@/lib/plant-types"

export function CameraFeed() {
  const [cameras, setCameras] = useState<CameraFeedType[]>(mockCameras)
  const [selectedCamera, setSelectedCamera] = useState<string>(mockCameras[0].id)

  const selected = cameras.find((c) => c.id === selectedCamera)

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Camera Grid */}
      <div className="lg:col-span-2 space-y-4">
        <Card className="aspect-video bg-muted relative overflow-hidden flex items-center justify-center">
          <div className="text-center space-y-4">
            <div className="w-32 h-32 mx-auto bg-gradient-to-br from-green-100 to-green-200 rounded-lg flex items-center justify-center">
              <svg
                className="w-16 h-16 text-primary"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
            </div>
            <div>
              <p className="font-semibold text-foreground">{selected?.name || "No Camera"}</p>
              <p className="text-sm text-muted-foreground">
                Status:{" "}
                <span
                  className={selected?.status === "active" ? "text-primary font-medium" : "text-destructive"}
                >
                  {selected?.status}
                </span>
              </p>
            </div>
          </div>
        </Card>

        {selected?.detectedDisease && (
          <Card className="p-4 bg-amber-50 border-amber-200">
            <p className="text-sm font-medium text-amber-900">Detected: {selected.detectedDisease}</p>
          </Card>
        )}
      </div>

      {/* Camera List */}
      <div className="space-y-2">
        <h3 className="text-sm font-semibold text-foreground px-1">Available Cameras</h3>
        {cameras.map((camera) => (
          <button
            key={camera.id}
            onClick={() => setSelectedCamera(camera.id)}
            className={`w-full text-left p-3 rounded-lg border transition-colors ${
              selectedCamera === camera.id
                ? "bg-primary/10 border-primary text-foreground"
                : "bg-card border-border hover:bg-muted text-foreground"
            }`}
          >
            <div className="text-sm font-medium truncate">{camera.name}</div>
            <div className="text-xs text-muted-foreground mt-1">
              {camera.status === "active" ? (
                <span className="inline-block w-2 h-2 bg-green-500 rounded-full mr-1" />
              ) : (
                <span className="inline-block w-2 h-2 bg-gray-400 rounded-full mr-1" />
              )}
              {camera.status}
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
