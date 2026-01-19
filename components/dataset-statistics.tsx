"use client"

import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { datasetStats, diseaseInfo } from "@/lib/plant-mock-data"

export function DatasetStatistics() {
  const chartData = [
    { name: "Healthy", value: datasetStats.healthy, color: diseaseInfo["Healthy"].color },
    { name: "Early Blight", value: datasetStats.earlyBlight, color: diseaseInfo["Early Blight"].color },
    { name: "Powdery Mildew", value: datasetStats.powderyMildew, color: diseaseInfo["Powdery Mildew"].color },
    { name: "Leaf Spot", value: datasetStats.leafSpot, color: diseaseInfo["Leaf Spot"].color },
    { name: "Stem Rot", value: datasetStats.stemRot, color: diseaseInfo["Stem Rot"].color },
    { name: "Fruit Rot", value: datasetStats.fruitRot, color: diseaseInfo["Fruit Rot"].color },
  ]

  const barData = [
    { name: "Healthy", samples: datasetStats.healthy, percentage: ((datasetStats.healthy / datasetStats.total) * 100).toFixed(1) },
    { name: "Early Blight", samples: datasetStats.earlyBlight, percentage: ((datasetStats.earlyBlight / datasetStats.total) * 100).toFixed(1) },
    { name: "Powdery Mildew", samples: datasetStats.powderyMildew, percentage: ((datasetStats.powderyMildew / datasetStats.total) * 100).toFixed(1) },
    { name: "Leaf Spot", samples: datasetStats.leafSpot, percentage: ((datasetStats.leafSpot / datasetStats.total) * 100).toFixed(1) },
    { name: "Stem Rot", samples: datasetStats.stemRot, percentage: ((datasetStats.stemRot / datasetStats.total) * 100).toFixed(1) },
    { name: "Fruit Rot", samples: datasetStats.fruitRot, percentage: ((datasetStats.fruitRot / datasetStats.total) * 100).toFixed(1) },
  ]

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="border border-gray-200">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Total Samples</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-green-600">{datasetStats.total}</div>
            <p className="text-xs text-gray-500 mt-2">Collected across all diseases</p>
          </CardContent>
        </Card>

        <Card className="border border-gray-200">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Disease Classes</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-blue-600">6</div>
            <p className="text-xs text-gray-500 mt-2">Different plant diseases</p>
          </CardContent>
        </Card>

        <Card className="border border-gray-200">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Balanced Split</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-purple-600">80:20</div>
            <p className="text-xs text-gray-500 mt-2">Train-test ratio</p>
          </CardContent>
        </Card>

        <Card className="border border-gray-200">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Augmentation</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-orange-600">8x</div>
            <p className="text-xs text-gray-500 mt-2">Data augmentation factor</p>
          </CardContent>
        </Card>
      </div>

      <Card className="border border-gray-200">
        <CardHeader>
          <CardTitle>Dataset Distribution by Disease Class</CardTitle>
          <CardDescription>Number of samples for each disease category</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={barData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="name" angle={-45} textAnchor="end" height={100} stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip 
                contentStyle={{ backgroundColor: "#f9fafb", border: "1px solid #e5e7eb" }}
                formatter={(value) => `${value} samples`}
              />
              <Bar dataKey="samples" fill="#22c55e" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card className="border border-gray-200">
        <CardHeader>
          <CardTitle>Class Distribution (Pie Chart)</CardTitle>
          <CardDescription>Percentage breakdown of dataset</CardDescription>
        </CardHeader>
        <CardContent className="flex justify-center">
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value, percent }) => `${name}: ${((percent) * 100).toFixed(1)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => `${value} samples`} />
            </PieChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card className="border border-gray-200">
        <CardHeader>
          <CardTitle>Dataset Quality Metrics</CardTitle>
          <CardDescription>Data preprocessing and validation statistics</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
              <div className="text-sm font-medium text-blue-900">Image Resolution</div>
              <div className="text-lg font-semibold text-blue-600 mt-2">224 × 224 px</div>
              <div className="text-xs text-blue-700 mt-1">Resized & normalized</div>
            </div>
            <div className="p-4 bg-green-50 rounded-lg border border-green-200">
              <div className="text-sm font-medium text-green-900">Color Space</div>
              <div className="text-lg font-semibold text-green-600 mt-2">RGB + Augmented</div>
              <div className="text-xs text-green-700 mt-1">Rotation, flip, brightness</div>
            </div>
            <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
              <div className="text-sm font-medium text-purple-900">Annotation Quality</div>
              <div className="text-lg font-semibold text-purple-600 mt-2">95% Verified</div>
              <div className="text-xs text-purple-700 mt-1">Double-checked by experts</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
