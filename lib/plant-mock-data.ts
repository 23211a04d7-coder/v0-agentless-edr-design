import type { DetectionResult, MLModel, CameraFeed, DiseaseInfo, TrainingMetrics, DatasetStats } from "./plant-types"

// Generate large dataset with 1000+ samples
function generateLargeDataset(): DetectionResult[] {
  const detections: DetectionResult[] = []
  const diseases = ["Healthy", "Early Blight", "Powdery Mildew", "Leaf Spot", "Stem Rot", "Fruit Rot"]
  const recommendations: Record<string, string[]> = {
    "Early Blight": ["Apply fungicide treatment", "Improve air circulation", "Remove affected leaves"],
    "Powdery Mildew": ["Increase ventilation", "Apply sulfur-based treatment", "Reduce humidity"],
    "Leaf Spot": ["Apply copper fungicide", "Remove infected leaves", "Improve spacing"],
    "Stem Rot": ["Remove infected stems", "Improve drainage", "Avoid overwatering"],
    "Fruit Rot": ["Apply protective fungicide", "Improve ventilation", "Remove diseased fruit"],
    "Healthy": ["Continue regular monitoring", "Maintain optimal watering", "Monitor for symptoms"],
  }

  const severities = {
    "Healthy": "healthy" as const,
    "Early Blight": ["mild", "moderate", "severe"][Math.floor(Math.random() * 3)] as const,
    "Powdery Mildew": ["mild", "moderate"][Math.floor(Math.random() * 2)] as const,
    "Leaf Spot": ["moderate", "severe"][Math.floor(Math.random() * 2)] as const,
    "Stem Rot": "severe" as const,
    "Fruit Rot": ["moderate", "severe"][Math.floor(Math.random() * 2)] as const,
  }

  for (let i = 0; i < 1200; i++) {
    const disease = diseases[Math.floor(Math.random() * diseases.length)]
    const baseConfidence = 0.85 + Math.random() * 0.15
    const confidence = disease === "Healthy" ? Math.min(0.99, baseConfidence) : Math.min(0.95, baseConfidence)

    detections.push({
      id: `det-${String(i + 1).padStart(4, "0")}`,
      timestamp: new Date(Date.now() - Math.random() * 30 * 24 * 3600000).toISOString(),
      disease,
      confidence: parseFloat(confidence.toFixed(3)),
      severity: severities[disease as keyof typeof severities],
      affectedArea: disease === "Healthy" ? 0 : Math.floor(Math.random() * 50) + 5,
      recommendations: recommendations[disease] || [],
    })
  }

  return detections.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
}

export const mockDetections: DetectionResult[] = generateLargeDataset()

export const mockCameras: CameraFeed[] = [
  {
    id: "cam-001",
    name: "Greenhouse A - Section 1",
    status: "active",
    lastCapture: new Date(Date.now() - 1 * 60000).toISOString(),
    detectedDisease: "Early Blight",
  },
  {
    id: "cam-002",
    name: "Greenhouse A - Section 2",
    status: "active",
    lastCapture: new Date(Date.now() - 2 * 60000).toISOString(),
    detectedDisease: "Healthy",
  },
  {
    id: "cam-003",
    name: "Greenhouse B - Section 1",
    status: "active",
    lastCapture: new Date(Date.now() - 5 * 60000).toISOString(),
    detectedDisease: "Powdery Mildew",
  },
  {
    id: "cam-004",
    name: "Field Monitoring - North",
    status: "active",
    lastCapture: new Date(Date.now() - 3 * 60000).toISOString(),
    detectedDisease: "Healthy",
  },
  {
    id: "cam-005",
    name: "Field Monitoring - South",
    status: "active",
    lastCapture: new Date(Date.now() - 4 * 60000).toISOString(),
    detectedDisease: "Leaf Spot",
  },
  {
    id: "cam-006",
    name: "Storage Area Monitoring",
    status: "inactive",
    lastCapture: new Date(Date.now() - 2 * 3600000).toISOString(),
  },
]

export const mlModel: MLModel = {
  name: "PlantVision v3.0",
  accuracy: 0.978,
  lastTraining: new Date(Date.now() - 2 * 24 * 3600000).toISOString(),
  version: "3.0.0",
  totalSamples: 1200,
  trainingTime: 4.5,
  precision: 0.981,
  recall: 0.975,
  f1Score: 0.978,
}

export const diseaseInfo: Record<string, DiseaseInfo> = {
  "Early Blight": {
    name: "Early Blight",
    description: "Fungal disease causing brown spots on leaves with concentric rings",
    treatment: [
      "Copper fungicide spray",
      "Remove affected foliage",
      "Improve drainage",
    ],
    prevention: ["Proper spacing", "Mulching", "Crop rotation"],
    color: "#dc2626",
  },
  "Powdery Mildew": {
    name: "Powdery Mildew",
    description: "Fungal infection causing white powder coating on leaves",
    treatment: ["Sulfur spray", "Neem oil", "Improved ventilation"],
    prevention: ["Air circulation", "Humidity control", "Resistant varieties"],
    color: "#f97316",
  },
  "Leaf Spot": {
    name: "Leaf Spot",
    description: "Bacterial/fungal spots on leaves causing tissue death",
    treatment: ["Copper or sulfur spray", "Remove infected leaves", "Improve air flow"],
    prevention: ["Sanitation", "Resistant varieties", "Proper spacing"],
    color: "#ca8a04",
  },
  "Stem Rot": {
    name: "Stem Rot",
    description: "Fungal disease affecting plant stems and roots",
    treatment: ["Remove infected stems", "Improve drainage", "Soil amendment"],
    prevention: ["Avoid overwatering", "Good drainage", "Sterilized soil"],
    color: "#7c2d12",
  },
  "Fruit Rot": {
    name: "Fruit Rot",
    description: "Fungal/bacterial decay of fruits and vegetables",
    treatment: ["Remove diseased fruit", "Apply fungicide", "Improve ventilation"],
    prevention: ["Proper storage", "Good hygiene", "Temperature control"],
    color: "#991b1b",
  },
  Healthy: {
    name: "Healthy Plant",
    description: "No diseases detected - plant is in optimal condition",
    treatment: [],
    prevention: ["Regular monitoring", "Proper watering", "Nutrient management"],
    color: "#16a34a",
  },
}

export const trainingMetrics: TrainingMetrics[] = [
  { epoch: 1, loss: 1.8, accuracy: 0.65, valLoss: 1.75, valAccuracy: 0.66 },
  { epoch: 5, loss: 1.2, accuracy: 0.72, valLoss: 1.18, valAccuracy: 0.73 },
  { epoch: 10, loss: 0.85, accuracy: 0.81, valLoss: 0.88, valAccuracy: 0.8 },
  { epoch: 15, loss: 0.58, accuracy: 0.87, valLoss: 0.62, valAccuracy: 0.86 },
  { epoch: 20, loss: 0.42, accuracy: 0.92, valLoss: 0.48, valAccuracy: 0.91 },
  { epoch: 25, loss: 0.32, accuracy: 0.95, valLoss: 0.38, valAccuracy: 0.94 },
  { epoch: 30, loss: 0.25, accuracy: 0.971, valLoss: 0.32, valAccuracy: 0.968 },
  { epoch: 35, loss: 0.21, accuracy: 0.978, valLoss: 0.28, valAccuracy: 0.975 },
]

export const datasetStats: DatasetStats = {
  total: 1200,
  healthy: 320,
  earlyBlight: 240,
  powderyMildew: 210,
  leafSpot: 190,
  stemRot: 150,
  fruitRot: 90,
}
