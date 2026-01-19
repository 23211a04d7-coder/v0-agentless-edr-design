"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { mockDetections } from "@/lib/plant-mock-data"
import type { DetectionResult } from "@/lib/plant-types"

export function HistoryPanel() {
  const [detections] = useState<DetectionResult[]>(
    [...mockDetections].sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
  )

  return (
    <div className="space-y-4">
      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted border-b border-border">
              <tr>
                <th className="px-6 py-3 text-left font-semibold text-foreground">Time</th>
                <th className="px-6 py-3 text-left font-semibold text-foreground">Disease</th>
                <th className="px-6 py-3 text-left font-semibold text-foreground">Confidence</th>
                <th className="px-6 py-3 text-left font-semibold text-foreground">Severity</th>
                <th className="px-6 py-3 text-left font-semibold text-foreground">Affected Area</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {detections.map((detection) => (
                <tr key={detection.id} className="hover:bg-muted/50 transition-colors">
                  <td className="px-6 py-4 text-foreground">
                    {new Date(detection.timestamp).toLocaleTimeString()}
                  </td>
                  <td className="px-6 py-4 text-foreground font-medium">{detection.disease}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-16 bg-muted rounded h-1.5">
                        <div
                          className="bg-primary rounded h-1.5"
                          style={{ width: `${detection.confidence * 100}%` }}
                        />
                      </div>
                      <span className="text-xs text-muted-foreground">
                        {(detection.confidence * 100).toFixed(0)}%
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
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
                  </td>
                  <td className="px-6 py-4 text-foreground">{detection.affectedArea}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}
