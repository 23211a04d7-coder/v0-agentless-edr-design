"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CameraFeed } from "./camera-feed"
import { ImageCapture } from "./image-capture"
import { DetectionResults } from "./detection-results"
import { MLMetrics } from "./ml-metrics"
import { HistoryPanel } from "./history-panel"
import { TrainingMetrics } from "./training-metrics"
import { DatasetStatistics } from "./dataset-statistics"

export function PlantDiseaseDetector() {
  const [activeTab, setActiveTab] = useState<"live" | "capture" | "results" | "metrics" | "history" | "training" | "dataset">("live")

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="border-b border-border pb-6">
          <h1 className="text-4xl font-bold text-foreground mb-2">Plant Disease Detection</h1>
          <p className="text-muted-foreground">Real-time AI monitoring with ESP32-CAM</p>
        </div>

        {/* Tab Navigation */}
        <div className="flex gap-2 border-b border-border overflow-x-auto">
          {[
            { id: "live", label: "Live Feed" },
            { id: "capture", label: "Capture & Upload" },
            { id: "results", label: "Detection Results" },
            { id: "metrics", label: "ML Metrics" },
            { id: "training", label: "Training" },
            { id: "dataset", label: "Dataset" },
            { id: "history", label: "History" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2 font-medium transition-colors whitespace-nowrap ${
                activeTab === tab.id
                  ? "text-primary border-b-2 border-primary"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="space-y-6">
          {activeTab === "live" && <CameraFeed />}
          {activeTab === "capture" && <ImageCapture />}
          {activeTab === "results" && <DetectionResults />}
          {activeTab === "metrics" && <MLMetrics />}
          {activeTab === "training" && <TrainingMetrics />}
          {activeTab === "dataset" && <DatasetStatistics />}
          {activeTab === "history" && <HistoryPanel />}
        </div>
      </div>
    </div>
  )
}
