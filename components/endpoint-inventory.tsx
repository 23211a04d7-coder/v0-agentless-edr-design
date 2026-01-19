"use client"

import { mockEndpoints } from "@/lib/mock-data"
import { Badge } from "@/components/ui/badge"
import { AlertCircle, CheckCircle } from "lucide-react"

interface EndpointInventoryProps {
  selectedEndpoint: string | null
  onSelect: (id: string) => void
}

export function EndpointInventory({ selectedEndpoint, onSelect }: EndpointInventoryProps) {
  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden">
      <div className="px-6 py-4 border-b border-border">
        <h2 className="text-lg font-semibold text-foreground">Endpoints</h2>
        <p className="text-sm text-muted-foreground mt-1">{mockEndpoints.length} monitored endpoints</p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-muted/50 border-b border-border">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-semibold text-muted-foreground">Endpoint</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-muted-foreground">IP</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-muted-foreground">Risk</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-muted-foreground">Threats</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-muted-foreground">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {mockEndpoints.map((endpoint) => (
              <tr
                key={endpoint.id}
                onClick={() => onSelect(endpoint.id)}
                className={`hover:bg-muted/30 cursor-pointer transition-colors ${
                  selectedEndpoint === endpoint.id ? "bg-primary/10" : ""
                }`}
              >
                <td className="px-6 py-3 font-medium text-foreground">{endpoint.name}</td>
                <td className="px-6 py-3 text-xs text-muted-foreground">{endpoint.ip}</td>
                <td className="px-6 py-3">
                  <div className="flex items-center gap-2">
                    <div className="w-12 h-1.5 bg-muted rounded-full overflow-hidden">
                      <div
                        className={`h-full ${
                          endpoint.riskScore > 70
                            ? "bg-destructive"
                            : endpoint.riskScore > 40
                              ? "bg-yellow-500"
                              : "bg-green-500"
                        }`}
                        style={{ width: `${endpoint.riskScore}%` }}
                      />
                    </div>
                    <span className="text-xs font-semibold">{endpoint.riskScore}</span>
                  </div>
                </td>
                <td className="px-6 py-3">
                  {endpoint.threats > 0 ? (
                    <Badge variant="destructive" className="text-xs">
                      {endpoint.threats}
                    </Badge>
                  ) : (
                    <Badge variant="outline" className="text-xs">
                      —
                    </Badge>
                  )}
                </td>
                <td className="px-6 py-3">
                  {endpoint.threats > 0 ? (
                    <AlertCircle className="w-4 h-4 text-destructive" />
                  ) : (
                    <CheckCircle className="w-4 h-4 text-green-500" />
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
