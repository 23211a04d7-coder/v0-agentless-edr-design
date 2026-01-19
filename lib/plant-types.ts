export interface DetectionResult {
  id: string
  timestamp: string
  disease: string
  confidence: number
  severity: "healthy" | "mild" | "moderate" | "severe"
  affectedArea: number
  recommendations: string[]
}

export interface MLModel {
  name: string
  accuracy: number
  lastTraining: string
  version: string
  totalSamples: number
  trainingTime: number
  precision: number
  recall: number
  f1Score: number
}

export interface CameraFeed {
  id: string
  name: string
  status: "active" | "inactive"
  lastCapture: string
  detectedDisease?: string
}

export interface DiseaseInfo {
  name: string
  description: string
  treatment: string[]
  prevention: string[]
  color: string
}

export interface TrainingMetrics {
  epoch: number
  loss: number
  accuracy: number
  valLoss: number
  valAccuracy: number
}

export interface DatasetStats {
  total: number
  healthy: number
  earlyBlight: number
  powderyMildew: number
  leafSpot: number
  stemRot: number
  fruitRot: number
}
