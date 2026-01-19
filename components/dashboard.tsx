"use client"

import { useState } from "react"
import { EndpointInventory } from "./endpoint-inventory"
import { ThreatTimeline } from "./threat-timeline"
import { AlertsPanel } from "./alerts-panel"
import { AlertTriangle, Shield } from "lucide-react"

export function Dashboard() {
  const [selectedEndpoint, setSelectedEndpoint] = useState<string | null>(null)

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-background">
      {/* Header */}
      <div className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="px-6 py-4 flex items-center justify-between max-w-7xl mx-auto">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
              <Shield className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">Agentless EDR</h1>
              <p className="text-xs text-muted-foreground">Endpoint Detection & Response</p>
            </div>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1.5 bg-destructive/10 text-destructive rounded-md">
            <AlertTriangle className="w-4 h-4" />
            <span className="font-semibold text-sm">2 Critical Threats</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Three-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left: Endpoints and Threats */}
          <div className="lg:col-span-2 space-y-6">
            <EndpointInventory selectedEndpoint={selectedEndpoint} onSelect={setSelectedEndpoint} />
            <ThreatTimeline selectedEndpoint={selectedEndpoint} />
          </div>

          {/* Right: Alerts */}
          <div>
            <AlertsPanel />
          </div>
        </div>
      </div>
    </div>
  )
}
