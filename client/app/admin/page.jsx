"use client"

import { useState } from "react"
import { Plus, Save, Trash2, Settings, BarChart3 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function AdminPage() {
  const [rule, setRule] = useState({
    skinType: "",
    conditions: {
      humidity: { min: "", max: "" },
      temperature: { min: "", max: "" },
      uvIndex: { min: "", max: "" },
      airQuality: { min: "", max: "" },
    },
    recommendations: {
      cleanser: [""],
      moisturizer: [""],
      spf: [""],
      treatment: [""],
    },
  })

  const handleInputChange = (path, value) => {
    const updated = { ...rule }
    const keys = path.split(".")
    let obj = updated
    while (keys.length > 1) {
      const key = keys.shift()
      obj = obj[key]
    }
    obj[keys[0]] = value
    setRule(updated)
  }

  const handleRecommendationChange = (category, index, value) => {
    const updated = { ...rule }
    updated.recommendations[category][index] = value
    setRule(updated)
  }

  const addRecommendation = (category) => {
    const updated = { ...rule }
    updated.recommendations[category].push("")
    setRule(updated)
  }

  const removeRecommendation = (category, index) => {
    const updated = { ...rule }
    updated.recommendations[category].splice(index, 1)
    setRule(updated)
  }

  const handleSubmit = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/addrule", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(rule),
      })
      const data = await res.json()
      alert(data.message)
    } catch (err) {
      console.error(err)
      alert("Failed to add rule")
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-sky-50">
      <div className="max-w-4xl mx-auto px-4 py-6 space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <div
            className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl mx-auto flex items-center justify-center mb-4">
            <Settings className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-slate-800">Admin Dashboard</h1>
          <p className="text-sm text-slate-600">Manage skincare recommendation rules</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
            <CardContent className="p-4">
              <div className="flex items-center space-x-3">
                <div
                  className="w-10 h-10 bg-indigo-100 rounded-xl flex items-center justify-center">
                  <BarChart3 className="w-5 h-5 text-indigo-600" />
                </div>
                <div>
                  <p className="text-sm text-slate-600">Total Rules</p>
                  <p className="text-xl font-bold text-slate-800">24</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
            <CardContent className="p-4">
              <div className="flex items-center space-x-3">
                <div
                  className="w-10 h-10 bg-sky-100 rounded-xl flex items-center justify-center">
                  <Settings className="w-5 h-5 text-sky-600" />
                </div>
                <div>
                  <p className="text-sm text-slate-600">Active Users</p>
                  <p className="text-xl font-bold text-slate-800">1,247</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
            <CardContent className="p-4">
              <div className="flex items-center space-x-3">
                <div
                  className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
                  <Plus className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <p className="text-sm text-slate-600">Recommendations</p>
                  <p className="text-xl font-bold text-slate-800">3,891</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Rule Form */}
        <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
          <CardHeader>
            <CardTitle
              className="text-xl font-semibold text-slate-800 flex items-center space-x-2">
              <Plus className="w-5 h-5 text-indigo-600" />
              <span>Create New Rule</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Skin Type */}
            <div className="space-y-2">
              <Label className="text-sm font-medium text-slate-700">Skin Type</Label>
              <Select
                value={rule.skinType}
                onValueChange={(value) => handleInputChange("skinType", value)}>
                <SelectTrigger className="h-12 border-slate-200 rounded-xl">
                  <SelectValue placeholder="Select skin type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="oily">Oily</SelectItem>
                  <SelectItem value="dry">Dry</SelectItem>
                  <SelectItem value="sensitive">Sensitive</SelectItem>
                  <SelectItem value="combination">Combination</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Weather Conditions */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-slate-800">Weather Conditions</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {["humidity", "temperature", "uvIndex", "airQuality"].map((condition) => (
                  <Card key={condition} className="border border-slate-200">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-sm font-medium text-slate-700 capitalize">
                        {condition === "uvIndex" ? "UV Index" : condition === "airQuality" ? "Air Quality" : condition}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <Label className="text-xs text-slate-600">Min</Label>
                          <Input
                            type="number"
                            placeholder="Min"
                            className="h-10 border-slate-200 rounded-lg"
                            onChange={(e) => handleInputChange(`conditions.${condition}.min`, e.target.value)} />
                        </div>
                        <div>
                          <Label className="text-xs text-slate-600">Max</Label>
                          <Input
                            type="number"
                            placeholder="Max"
                            className="h-10 border-slate-200 rounded-lg"
                            onChange={(e) => handleInputChange(`conditions.${condition}.max`, e.target.value)} />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Recommendations */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-slate-800">Product Recommendations</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {Object.keys(rule.recommendations).map((category) => (
                  <Card key={category} className="border border-slate-200">
                    <CardHeader className="pb-3">
                      <CardTitle
                        className="text-sm font-medium text-slate-700 capitalize flex items-center justify-between">
                        {category}
                        <Button
                          type="button"
                          size="sm"
                          variant="outline"
                          onClick={() => addRecommendation(category)}
                          className="h-8 w-8 p-0 border-slate-200 rounded-lg">
                          <Plus className="w-3 h-3" />
                        </Button>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      {rule.recommendations[category].map((rec, idx) => (
                        <div key={idx} className="flex items-center space-x-2">
                          <Input
                            type="text"
                            placeholder={`Add ${category} recommendation`}
                            value={rec}
                            onChange={(e) => handleRecommendationChange(category, idx, e.target.value)}
                            className="h-10 border-slate-200 rounded-lg flex-1" />
                          {rule.recommendations[category].length > 1 && (
                            <Button
                              type="button"
                              size="sm"
                              variant="outline"
                              onClick={() => removeRecommendation(category, idx)}
                              className="h-10 w-10 p-0 border-red-200 text-red-600 hover:bg-red-50">
                              <Trash2 className="w-3 h-3" />
                            </Button>
                          )}
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Submit Button */}
            <div className="flex justify-end pt-4">
              <Button
                onClick={handleSubmit}
                className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-semibold px-6 py-2 rounded-xl shadow-lg">
                <Save className="w-4 h-4 mr-2" />
                Save Rule
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
