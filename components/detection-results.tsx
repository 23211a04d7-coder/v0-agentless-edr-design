"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { mockDetections, diseaseInfo } from "@/lib/plant-mock-data"
import type { DetectionResult } from "@/lib/plant-types"

export function DetectionResults() {
  const [detections] = useState<DetectionResult[]>(mockDetections)

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {detections.map((detection) => {
        const info = diseaseInfo[detection.disease]
        const confidenceColor =
          detection.confidence >= 0.9
            ? "text-green-600"
            : detection.confidence >= 0.7
              ? "text-amber-600"
              : "text-red-600"

        return (
          <Card key={detection.id} className="p-6 space-y-4">
            {/* Disease Header */}
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-lg font-semibold text-foreground">{detection.disease}</h3>
                <p className="text-sm text-muted-foreground">{info?.description}</p>
              </div>
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: info?.color || "#ccc" }}
              />
            </div>

            {/* Confidence Score */}
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-foreground">Confidence Score</span>
                <span className={`text-sm font-bold ${confidenceColor}`}>
                  {(detection.confidence * 100).toFixed(1)}%
                </span>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div
                  className="bg-primary rounded-full h-2 transition-all"
                  style={{ width: `${detection.confidence * 100}%` }}
                />
              </div>
            </div>

            {/* Affected Area */}
            <div className="flex justify-between items-center text-sm">
              <span className="text-muted-foreground">Affected Area</span>
              <span className="font-semibold text-foreground">{detection.affectedArea}%</span>
            </div>

            {/* Severity */}
            <div className="flex justify-between items-center text-sm">
              <span className="text-muted-foreground">Severity</span>
              <span
                className={`px-2 py-1 rounded text-xs font-medium ${
                  detection.severity === "healthy"
                    ? "bg-green-100 text-green-700"
                    : detection.severity === "mild"
                      ? "bg-blue-100 text-blue-700"
                      : detection.severity === "moderate"
                        ? "bg-amber-100 text-amber-700"
                        : "bg-red-100 text-red-700"
                }`}
              >
                {detection.severity}
              </span>
            </div>

            {/* Recommendations */}
            {detection.recommendations.length > 0 && (
              <div className="space-y-2 pt-2 border-t border-border">
                <p className="text-sm font-medium text-foreground">Recommendations</p>
                <ul className="space-y-1">
                  {detection.recommendations.map((rec, i) => (
                    <li key={i} className="text-sm text-muted-foreground flex gap-2">
                      <span className="text-primary">•</span>
                      {rec}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Timestamp */}
            <div className="text-xs text-muted-foreground pt-2 border-t border-border">
              {new Date(detection.timestamp).toLocaleString()}
            </div>
          </Card>
        )
      })}
    </div>
  )
}
