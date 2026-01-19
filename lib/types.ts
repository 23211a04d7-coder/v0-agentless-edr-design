// Minimal Agentless EDR Types

export interface Endpoint {
  id: string
  name: string
  ip: string
  type: "physical" | "vm" | "cloud"
  os: string
  riskScore: number
  status: "healthy" | "suspicious" | "critical"
  threats: number
}

export interface ThreatEvent {
  id: string
  endpointId: string
  type:
    | "lateral-movement"
    | "credential-abuse"
    | "unusual-traffic"
    | "vm-deviation"
    | "brute-force"
    | "malware-detected"
  severity: "low" | "medium" | "high" | "critical"
  title: string
  description: string
  indicators: string[]
  timestamp: string
  mitigated: boolean
  confidence: number
}

export interface SecurityAlert {
  id: string
  eventId: string
  title: string
  message: string
  severity: "low" | "medium" | "high" | "critical"
  timestamp: string
  acknowledged: boolean
  recommendation: string
  mlConfidence: number
}
