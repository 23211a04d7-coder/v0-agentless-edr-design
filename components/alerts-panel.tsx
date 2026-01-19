"use client"

import { mockSecurityAlerts } from "@/lib/mock-data"
import { Badge } from "@/components/ui/badge"
import { Bell } from "lucide-react"
import { useState } from "react"

export function AlertsPanel() {
  const [alerts, setAlerts] = useState(mockSecurityAlerts)
  const unacknowledgedAlerts = alerts.filter((a) => !a.acknowledged)

  const handleAcknowledge = (id: string) => {
    setAlerts(alerts.map((a) => (a.id === id ? { ...a, acknowledged: true } : a)))
  }

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden flex flex-col">
      <div className="px-6 py-4 border-b border-border flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Bell className="w-5 h-5 text-primary" />
          <h3 className="font-semibold text-foreground">Alerts</h3>
        </div>
        <Badge variant="destructive" className="text-xs">
          {unacknowledgedAlerts.length}
        </Badge>
      </div>

      <div className="flex-1 overflow-y-auto max-h-96">
        <div className="divide-y divide-border">
          {alerts.length === 0 ? (
            <div className="p-6 text-center text-sm text-muted-foreground">No alerts</div>
          ) : (
            alerts.map((alert) => (
              <div
                key={alert.id}
                className={`p-4 hover:bg-muted/50 transition-colors border-l-4 ${
                  alert.acknowledged ? "border-l-green-500/50 opacity-60" : "border-l-destructive"
                }`}
              >
                <p className="font-semibold text-sm text-foreground truncate">{alert.title}</p>
                <p className="text-xs text-muted-foreground mt-1 line-clamp-1">{alert.message}</p>

                <div className="flex items-center justify-between gap-2 mt-3">
                  <Badge variant={alert.severity === "critical" ? "destructive" : "outline"} className="text-xs">
                    {alert.severity}
                  </Badge>

                  {!alert.acknowledged && (
                    <button
                      onClick={() => handleAcknowledge(alert.id)}
                      className="text-xs px-2 py-0.5 rounded bg-primary/20 text-primary hover:bg-primary/30"
                    >
                      Ack
                    </button>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
