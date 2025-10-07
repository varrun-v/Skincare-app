"use client"

import { useState, useEffect } from "react"
import { Cloud, Droplets, Sun, Wind, Thermometer, Eye, Shield, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function Home() {
  const [skinType, setSkinType] = useState("")
  const [recommendation, setRecommendation] = useState(null)
  const [locationAllowed, setLocationAllowed] = useState(false)
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(async (position) => {
        const { latitude, longitude } = position.coords

        try {
          const res = await fetch(`http://localhost:5000/api/weather?lat=${latitude}&lon=${longitude}`)
          const data = await res.json()
          console.log("Frontend received weather:", data)
          setWeather(data)
          setLocationAllowed(true)
        } catch (err) {
          console.error("Failed to fetch weather", err)
        }
      })
    }
  }, [])

  const handleGetRecommendation = async () => {
    if (!weather) return
    setLoading(true)

    try {
      const res = await fetch("http://localhost:5000/api/recommend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ skinType, weather }),
      })
      const data = await res.json()
      setRecommendation(data.recommendation)
    } catch (err) {
      console.error("Failed to get recommendation", err)
    } finally {
      setLoading(false)
    }
  }

  const getWeatherIcon = (type) => {
    switch (type) {
      case "humidity":
        return <Droplets className="w-5 h-5 text-sky-600" />;
      case "temperature":
        return <Thermometer className="w-5 h-5 text-orange-500" />;
      case "uv":
        return <Sun className="w-5 h-5 text-yellow-500" />;
      case "air":
        return <Wind className="w-5 h-5 text-green-500" />;
      default:
        return <Cloud className="w-5 h-5 text-gray-500" />;
    }
  }

  const getCategoryIcon = (category) => {
    switch (category) {
      case "cleanser":
        return <Droplets className="w-5 h-5 text-sky-600" />;
      case "moisturizer":
        return <Shield className="w-5 h-5 text-indigo-600" />;
      case "spf":
        return <Sun className="w-5 h-5 text-yellow-500" />;
      case "treatment":
        return <Sparkles className="w-5 h-5 text-purple-500" />;
      default:
        return <Eye className="w-5 h-5 text-gray-500" />;
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-sky-50">
      <div className="max-w-md mx-auto px-4 py-6 space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <div
            className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl mx-auto flex items-center justify-center mb-4">
            <Sparkles className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-slate-800">SkinWeather</h1>
          <p className="text-sm text-slate-600">Personalized skincare for every climate</p>
        </div>

        {/* Location Alert */}
        {!locationAllowed && (
          <Card className="border-amber-200 bg-amber-50">
            <CardContent className="p-4">
              <div className="flex items-center space-x-3">
                <div
                  className="w-8 h-8 bg-amber-100 rounded-full flex items-center justify-center">
                  <Sun className="w-4 h-4 text-amber-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-amber-800">Location needed</p>
                  <p className="text-xs text-amber-700">Allow location access for weather-based recommendations</p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Weather Card */}
        {weather && (
          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
            <CardHeader className="pb-3">
              <CardTitle
                className="text-lg font-semibold text-slate-800 flex items-center space-x-2">
                <Cloud className="w-5 h-5 text-sky-600" />
                <span>Today's Weather</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div className="flex items-center space-x-2 p-3 bg-sky-50 rounded-xl">
                  {getWeatherIcon("temperature")}
                  <div>
                    <p className="text-xs text-slate-600">Temperature</p>
                    <p className="font-semibold text-slate-800">{weather.temperature || "N/A"}°C</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2 p-3 bg-sky-50 rounded-xl">
                  {getWeatherIcon("humidity")}
                  <div>
                    <p className="text-xs text-slate-600">Humidity</p>
                    <p className="font-semibold text-slate-800">{weather.humidity || "N/A"}%</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2 p-3 bg-yellow-50 rounded-xl">
                  {getWeatherIcon("uv")}
                  <div>
                    <p className="text-xs text-slate-600">UV Index</p>
                    <p className="font-semibold text-slate-800">{weather.uvIndex || "N/A"}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2 p-3 bg-green-50 rounded-xl">
                  {getWeatherIcon("air")}
                  <div>
                    <p className="text-xs text-slate-600">Air Quality</p>
                    <p className="font-semibold text-slate-800">{weather.airQuality || "Good"}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Skin Type Selector */}
        <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg font-semibold text-slate-800">Your Skin Type</CardTitle>
          </CardHeader>
          <CardContent>
            <Select value={skinType} onValueChange={setSkinType}>
              <SelectTrigger className="w-full h-12 border-slate-200 rounded-xl">
                <SelectValue placeholder="Select your skin type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="oily">🌟 Oily Skin</SelectItem>
                <SelectItem value="dry">🌸 Dry Skin</SelectItem>
                <SelectItem value="sensitive">🌿 Sensitive Skin</SelectItem>
                <SelectItem value="combination">✨ Combination Skin</SelectItem>
              </SelectContent>
            </Select>
          </CardContent>
        </Card>

        {/* Get Recommendation Button */}
        <Button
          onClick={handleGetRecommendation}
          disabled={!locationAllowed || !skinType || loading}
          className="w-full h-12 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-semibold rounded-xl shadow-lg disabled:opacity-50 disabled:cursor-not-allowed">
          {loading ? (
            <div className="flex items-center space-x-2">
              <div
                className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              <span>Getting recommendations...</span>
            </div>
          ) : (
            "Get My Skincare Routine"
          )}
        </Button>

        {/* Recommendations */}
        {recommendation && (
          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
            <CardHeader className="pb-3">
              <CardTitle
                className="text-lg font-semibold text-slate-800 flex items-center space-x-2">
                <Sparkles className="w-5 h-5 text-indigo-600" />
                <span>Your Personalized Routine</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {Object.entries(recommendation).map(([category, items]) => (
                <div key={category} className="space-y-2">
                  <div className="flex items-center space-x-2">
                    {getCategoryIcon(category)}
                    <h3 className="font-semibold text-slate-800 capitalize">{category}</h3>
                  </div>
                  <div className="pl-7 space-y-1">
                    {items.map((item, idx) => (
                      <div key={idx} className="flex items-start space-x-2">
                        <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full mt-2 flex-shrink-0"></div>
                        <p className="text-sm text-slate-700 leading-relaxed">{item}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        )}

        {/* Footer */}
        <div className="text-center pt-4">
          <p className="text-xs text-slate-500">Recommendations based on current weather conditions</p>
        </div>
      </div>
    </div>
  );
}
