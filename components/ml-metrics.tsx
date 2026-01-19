"use client"

import { Card } from "@/components/ui/card"
import { mlModel, mockDetections, mockCameras } from "@/lib/plant-mock-data"

export function MLMetrics() {
  const healthyCount = mockDetections.filter((d) => d.severity === "healthy").length
  const diseaseCount = mockDetections.filter((d) => d.severity !== "healthy").length
  const avgConfidence =
    (mockDetections.reduce((sum, d) => sum + d.confidence, 0) / mockDetections.length) * 100

  const activeCount = mockCameras.filter((c) => c.status === "active").length

  return (
    <div className="space-y-6">
      {/* Model Info */}
      <Card className="p-6">
        <h2 className="text-lg font-semibold text-foreground mb-4">ML Model Information</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="space-y-1">
            <p className="text-xs text-muted-foreground">Model</p>
            <p className="text-sm font-semibold text-foreground">{mlModel.name}</p>
          </div>
          <div className="space-y-1">
            <p className="text-xs text-muted-foreground">Version</p>
            <p className="text-sm font-semibold text-foreground">{mlModel.version}</p>
          </div>
          <div className="space-y-1">
            <p className="text-xs text-muted-foreground">Accuracy</p>
            <p className="text-sm font-semibold text-foreground">{(mlModel.accuracy * 100).toFixed(1)}%</p>
          </div>
          <div className="space-y-1">
            <p className="text-xs text-muted-foreground">Last Training</p>
            <p className="text-sm font-semibold text-foreground">
              {new Date(mlModel.lastTraining).toLocaleDateString()}
            </p>
          </div>
        </div>
      </Card>

      {/* Detection Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-6 bg-gradient-to-br from-green-50 to-emerald-50 border-green-200">
          <div className="space-y-2">
            <p className="text-sm text-green-600 font-medium">Healthy Plants</p>
            <p className="text-3xl font-bold text-green-700">{healthyCount}</p>
            <p className="text-xs text-green-600">Last 24 hours</p>
          </div>
        </Card>

        <Card className="p-6 bg-gradient-to-br from-amber-50 to-orange-50 border-amber-200">
          <div className="space-y-2">
            <p className="text-sm text-amber-600 font-medium">Diseases Detected</p>
            <p className="text-3xl font-bold text-amber-700">{diseaseCount}</p>
            <p className="text-xs text-amber-600">Requiring attention</p>
          </div>
        </Card>

        <Card className="p-6 bg-gradient-to-br from-blue-50 to-cyan-50 border-blue-200">
          <div className="space-y-2">
            <p className="text-sm text-blue-600 font-medium">Avg Confidence</p>
            <p className="text-3xl font-bold text-blue-700">{avgConfidence.toFixed(1)}%</p>
            <p className="text-xs text-blue-600">Detection accuracy</p>
          </div>
        </Card>
      </div>

      {/* System Health */}
      <Card className="p-6">
        <h2 className="text-lg font-semibold text-foreground mb-4">System Health</h2>
        <div className="space-y-4">
          <div>
            <div className="flex justify-between items-center mb-2">
              <p className="text-sm text-foreground">Active Cameras</p>
              <p className="text-sm font-semibold text-primary">{activeCount}/{mockCameras.length}</p>
            </div>
            <div className="w-full bg-muted rounded-full h-2">
              <div
                className="bg-primary rounded-full h-2"
                style={{ width: `${(activeCount / mockCameras.length) * 100}%` }}
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <p className="text-sm text-foreground">Model Performance</p>
              <p className="text-sm font-semibold text-primary">{(mlModel.accuracy * 100).toFixed(1)}%</p>
            </div>
            <div className="w-full bg-muted rounded-full h-2">
              <div className="bg-primary rounded-full h-2" style={{ width: `${mlModel.accuracy * 100}%` }} />
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <p className="text-sm text-foreground">Detection Rate</p>
              <p className="text-sm font-semibold text-primary">92.5%</p>
            </div>
            <div className="w-full bg-muted rounded-full h-2">
              <div className="bg-primary rounded-full h-2" style={{ width: "92.5%" }} />
            </div>
          </div>
        </div>
      </Card>
    </div>
  )
}
