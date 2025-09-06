import "C:\Users\Braeden\College Comps\ACE 2.0 hackathon\style.css"; // <-- link CSS file
import data from "./package.json"; // <-- link JSON file



"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Heart, Activity, Wind, Scale, Calculator, RefreshCw, TrendingUp, AlertTriangle } from "lucide-react"
import Link from "next/link"

// Mock health data
const generateMockData = () => ({
  heartRate: Math.floor(Math.random() * 40) + 60, // 60-100 bpm
  bloodPressure: {
    systolic: Math.floor(Math.random() * 40) + 110, // 110-150
    diastolic: Math.floor(Math.random() * 20) + 70, // 70-90
  },
  bodyFat: Math.floor(Math.random() * 15) + 10, // 10-25%
  oxygenLevel: Math.floor(Math.random() * 5) + 95, // 95-100%
  weight: Math.floor(Math.random() * 30) + 150, // 150-180 lbs
  bmi: 0, // Will be calculated
})

const getHealthStatus = (metric: string, value: any) => {
  switch (metric) {
    case "heartRate":
      if (value < 60) return { status: "low", color: "bg-blue-100 text-blue-800", message: "Below normal range" }
      if (value > 100) return { status: "high", color: "bg-red-100 text-red-800", message: "Above normal range" }
      return { status: "normal", color: "bg-green-100 text-green-800", message: "Normal range" }

    case "bloodPressure":
      if (value.systolic > 140 || value.diastolic > 90)
        return { status: "high", color: "bg-red-100 text-red-800", message: "High blood pressure" }
      if (value.systolic < 90 || value.diastolic < 60)
        return { status: "low", color: "bg-blue-100 text-blue-800", message: "Low blood pressure" }
      return { status: "normal", color: "bg-green-100 text-green-800", message: "Normal range" }

    case "oxygenLevel":
      if (value < 95) return { status: "low", color: "bg-red-100 text-red-800", message: "Below normal" }
      return { status: "normal", color: "bg-green-100 text-green-800", message: "Normal range" }

    default:
      return { status: "normal", color: "bg-green-100 text-green-800", message: "Normal range" }
  }
}

export default function HealthDashboard() {
  const [healthData, setHealthData] = useState(generateMockData())
  const [lastUpdated, setLastUpdated] = useState(new Date())

  // Calculate BMI
  useEffect(() => {
    const heightInMeters = 1.75 // Assuming 5'9" height
    const weightInKg = healthData.weight * 0.453592
    const bmi = weightInKg / (heightInMeters * heightInMeters)
    setHealthData((prev) => ({ ...prev, bmi: Math.round(bmi * 10) / 10 }))
  }, [healthData.weight])

  // Auto-update data every 10 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setHealthData(generateMockData())
      setLastUpdated(new Date())
    }, 10000)

    return () => clearInterval(interval)
  }, [])

  const updateData = () => {
    setHealthData(generateMockData())
    setLastUpdated(new Date())
  }

  const healthMetrics = [
    {
      id: "heart-rate",
      title: "Heart Rate",
      value: `${healthData.heartRate} bpm`,
      icon: Heart,
      color: "text-[#FF5E62]",
      status: getHealthStatus("heartRate", healthData.heartRate),
    },
    {
      id: "blood-pressure",
      title: "Blood Pressure",
      value: `${healthData.bloodPressure.systolic}/${healthData.bloodPressure.diastolic} mmHg`,
      icon: Activity,
      color: "text-[#FF9999]",
      status: getHealthStatus("bloodPressure", healthData.bloodPressure),
    },
    {
      id: "body-fat",
      title: "Body Fat %",
      value: `${healthData.bodyFat}%`,
      icon: Scale,
      color: "text-[#FF5E62]",
      status: { status: "normal", color: "bg-green-100 text-green-800", message: "Healthy range" },
    },
    {
      id: "oxygen-level",
      title: "Oxygen Level (SpO2)",
      value: `${healthData.oxygenLevel}%`,
      icon: Wind,
      color: "text-[#FF9999]",
      status: getHealthStatus("oxygenLevel", healthData.oxygenLevel),
    },
    {
      id: "weight",
      title: "Weight",
      value: `${healthData.weight} lbs`,
      icon: Scale,
      color: "text-[#FF5E62]",
      status: { status: "normal", color: "bg-green-100 text-green-800", message: "Stable" },
    },
    {
      id: "bmi",
      title: "BMI",
      value: healthData.bmi.toString(),
      icon: Calculator,
      color: "text-[#FF9999]",
      status: { status: "normal", color: "bg-green-100 text-green-800", message: "Normal weight" },
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Heart className="h-8 w-8 text-primary" />
              <h1 className="text-2xl font-bold text-foreground">HealthTrack</h1>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-muted-foreground">Last updated: {lastUpdated.toLocaleTimeString()}</span>
              <Button onClick={updateData} variant="outline" size="sm">
                <RefreshCw className="h-4 w-4 mr-2" />
                Update Data
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Dashboard */}
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-foreground mb-2">Health Dashboard</h2>
          <p className="text-muted-foreground">Monitor your vital signs and health metrics in real-time</p>
        </div>

        {/* Health Alerts */}
        <div className="mb-8 space-y-4">
          {healthMetrics
            .filter((metric) => metric.status.status !== "normal")
            .map((metric) => (
              <Alert key={metric.id} className="border-destructive/50 bg-destructive/10">
                <AlertTriangle className="h-4 w-4" />
                <AlertDescription>
                  <strong>{metric.title}:</strong> {metric.status.message} - Current value: {metric.value}
                </AlertDescription>
              </Alert>
            ))}
        </div>

        {/* Health Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {healthMetrics.map((metric) => {
            const IconComponent = metric.icon
            return (
              <Card key={metric.id} className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-card-foreground">{metric.title}</CardTitle>
                  <IconComponent className={`h-5 w-5 ${metric.color}`} />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-card-foreground mb-2">{metric.value}</div>
                  <div className="flex items-center justify-between">
                    <Badge className={metric.status.color}>{metric.status.message}</Badge>
                    <Link href={`/tracking/${metric.id}`}>
                      <Button variant="ghost" size="sm">
                        <TrendingUp className="h-4 w-4 mr-1" />
                        View Details
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Quick Actions */}
        <div className="mt-12">
          <h3 className="text-xl font-semibold text-foreground mb-4">Quick Actions</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="p-6 text-center hover:shadow-lg transition-shadow cursor-pointer">
              <Heart className="h-8 w-8 text-primary mx-auto mb-2" />
              <h4 className="font-semibold text-card-foreground">Record Vitals</h4>
              <p className="text-sm text-muted-foreground mt-1">Manually input new measurements</p>
            </Card>
            <Card className="p-6 text-center hover:shadow-lg transition-shadow cursor-pointer">
              <TrendingUp className="h-8 w-8 text-primary mx-auto mb-2" />
              <h4 className="font-semibold text-card-foreground">View Trends</h4>
              <p className="text-sm text-muted-foreground mt-1">Analyze your health patterns</p>
            </Card>
            <Card className="p-6 text-center hover:shadow-lg transition-shadow cursor-pointer">
              <AlertTriangle className="h-8 w-8 text-primary mx-auto mb-2" />
              <h4 className="font-semibold text-card-foreground">Set Alerts</h4>
              <p className="text-sm text-muted-foreground mt-1">Configure health notifications</p>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}