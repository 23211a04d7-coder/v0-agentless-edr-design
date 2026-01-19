"use client"

import { mockThreatEvents } from "@/lib/mock-data"
import { Badge } from "@/components/ui/badge"
import { AlertTriangle } from "lucide-react"

interface ThreatTimelineProps {
  selectedEndpoint: string | null
}

export function ThreatTimeline({ selectedEndpoint }: ThreatTimelineProps) {
  const threats = selectedEndpoint
    ? mockThreatEvents.filter((t) => t.endpointId === selectedEndpoint)
    : mockThreatEvents

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden">
      <div className="px-6 py-4 border-b border-border">
        <h2 className="text-lg font-semibold text-foreground">
          {selectedEndpoint ? "Endpoint Threats" : "All Threats"}
        </h2>
        <p className="text-sm text-muted-foreground mt-1">{threats.length} detected threats</p>
      </div>

      <div className="p-6 space-y-4">
        {threats.length === 0 ? (
          <p className="text-sm text-muted-foreground">No threats detected</p>
        ) : (
          threats.map((threat) => (
            <div key={threat.id} className="flex gap-3 p-3 bg-muted/30 rounded-lg border border-border/50">
              <AlertTriangle
                className={`w-5 h-5 flex-shrink-0 ${
                  threat.severity === "critical" ? "text-destructive" : "text-yellow-500"
                }`}
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-semibold text-sm text-foreground">{threat.title}</p>
                    <p className="text-xs text-muted-foreground mt-1">{threat.description}</p>
                  </div>
                  <Badge
                    variant={threat.severity === "critical" ? "destructive" : "outline"}
                    className="text-xs flex-shrink-0"
                  >
                    {threat.severity}
                  </Badge>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
