"use client"

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { trainingMetrics, mlModel } from "@/lib/plant-mock-data"

export function TrainingMetrics() {
  return (
    <div className="space-y-6">
      <Card className="border border-gray-200">
        <CardHeader>
          <CardTitle>Model Training Progress</CardTitle>
          <CardDescription>Training history over {mlModel.totalSamples} samples</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={trainingMetrics}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="epoch" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip 
                contentStyle={{ backgroundColor: "#f9fafb", border: "1px solid #e5e7eb" }}
                formatter={(value: any) => value.toFixed(4)}
              />
              <Legend />
              <Line type="monotone" dataKey="accuracy" stroke="#22c55e" strokeWidth={2} name="Training Accuracy" />
              <Line type="monotone" dataKey="valAccuracy" stroke="#3b82f6" strokeWidth={2} name="Validation Accuracy" />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card className="border border-gray-200">
        <CardHeader>
          <CardTitle>Loss Function</CardTitle>
          <CardDescription>Training and validation loss convergence</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={trainingMetrics}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="epoch" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip 
                contentStyle={{ backgroundColor: "#f9fafb", border: "1px solid #e5e7eb" }}
                formatter={(value: any) => value.toFixed(4)}
              />
              <Legend />
              <Line type="monotone" dataKey="loss" stroke="#ef4444" strokeWidth={2} name="Training Loss" />
              <Line type="monotone" dataKey="valLoss" stroke="#f59e0b" strokeWidth={2} name="Validation Loss" />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card className="border border-gray-200">
        <CardHeader>
          <CardTitle>Model Performance Metrics</CardTitle>
          <CardDescription>Latest model: {mlModel.name} ({mlModel.version})</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            <div className="p-4 bg-green-50 rounded-lg border border-green-200">
              <div className="text-sm text-gray-600">Accuracy</div>
              <div className="text-2xl font-bold text-green-600">{(mlModel.accuracy * 100).toFixed(2)}%</div>
            </div>
            <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
              <div className="text-sm text-gray-600">Precision</div>
              <div className="text-2xl font-bold text-blue-600">{(mlModel.precision * 100).toFixed(2)}%</div>
            </div>
            <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
              <div className="text-sm text-gray-600">Recall</div>
              <div className="text-2xl font-bold text-purple-600">{(mlModel.recall * 100).toFixed(2)}%</div>
            </div>
            <div className="p-4 bg-cyan-50 rounded-lg border border-cyan-200">
              <div className="text-sm text-gray-600">F1 Score</div>
              <div className="text-2xl font-bold text-cyan-600">{(mlModel.f1Score * 100).toFixed(2)}%</div>
            </div>
            <div className="p-4 bg-orange-50 rounded-lg border border-orange-200">
              <div className="text-sm text-gray-600">Training Time</div>
              <div className="text-2xl font-bold text-orange-600">{mlModel.trainingTime}h</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
