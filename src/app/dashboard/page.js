// "use client";

// import { useRouter } from "next/navigation";
// import { useState } from "react";

// export default function Dashboard() {
//   const router = useRouter();

//   const handleLogout = async () => {
//     await fetch("/api/auth/logout", {
//       method: "POST",
//     });
//     router.push("/login");
//   };

//   // State to simulate actuator values
//   const [pumpOn, setPumpOn] = useState(false);
//   const [lightIntensity, setLightIntensity] = useState(50);
//   const [fanSpeed, setFanSpeed] = useState(2);

//   return (
//     <>
//     <div className="p-6 space-y-8">
//       <div className="flex justify-between items-center">
//         <h1 className="text-2xl font-bold">Welcome to IoT Dashboard</h1>
//         <button
//           onClick={handleLogout}
//           className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition"
//         >
//           Logout
//         </button>
//       </div>

//       {/* Sensor Section */}
//       <div>
//         <h2 className="text-xl font-semibold mb-2">Sensor Readings</h2>
//         <div className="grid grid-cols-2 gap-4">
//           <div className="bg-gray-100 p-4 rounded shadow">
//             <h3 className="text-lg font-semibold">Temperature</h3>
//             <p>24°C</p>
//           </div>
//           <div className="bg-gray-100 p-4 rounded shadow">
//             <h3 className="text-lg font-semibold">Humidity</h3>
//             <p>55%</p>
//           </div>
//           <div className="bg-gray-100 p-4 rounded shadow">
//             <h3 className="text-lg font-semibold">pH</h3>
//             <p>6.8</p>
//           </div>
//           <div className="bg-gray-100 p-4 rounded shadow">
//             <h3 className="text-lg font-semibold">Light Level</h3>
//             <p>Normal</p>
//           </div>
//         </div>
//       </div>

//       {/* Actuator Control Section */}
//       <div>
//         <h2 className="text-xl font-semibold mb-2">Actuator Controls</h2>
//         <div className="grid grid-cols-2 gap-4">
//           <div className="bg-white p-4 rounded shadow">
//             <h3 className="text-lg font-semibold mb-2">Water Pump</h3>
//             <button
//               onClick={() => setPumpOn(!pumpOn)}
//               className={`px-4 py-2 rounded text-white ${
//                 pumpOn ? "bg-green-600 hover:bg-green-700" : "bg-gray-500 hover:bg-gray-600"
//               }`}
//             >
//               {pumpOn ? "Turn Off" : "Turn On"}
//             </button>
//           </div>

//           <div className="bg-white p-4 rounded shadow">
//             <h3 className="text-lg font-semibold mb-2">Light Intensity</h3>
//             <input
//               type="range"
//               min={0}
//               max={100}
//               value={lightIntensity}
//               onChange={(e) => setLightIntensity(Number(e.target.value))}
//               className="w-full"
//             />
//             <p className="mt-2 text-sm">Current: {lightIntensity}%</p>
//           </div>

//           <div className="bg-white p-4 rounded shadow">
//             <h3 className="text-lg font-semibold mb-2">Fan Speed</h3>
//             <select
//               value={fanSpeed}
//               onChange={(e) => setFanSpeed(Number(e.target.value))}
//               className="w-full border rounded p-2"
//             >
//               <option value={0}>Off</option>
//               <option value={1}>Low</option>
//               <option value={2}>Medium</option>
//               <option value={3}>High</option>
//             </select>
//             <p className="mt-2 text-sm">Current: {["Off", "Low", "Medium", "High"][fanSpeed]}</p>
//           </div>
//         </div>
//       </div>
//     </div>
//     </>
//   );
// }

"use client"

import { useState } from "react"
import { Thermometer, Droplets, Lightbulb, Fan, Power, Gauge, Zap } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"

// Circular gauge component
function CircularGauge({ value, max, unit, label, color = "bg-blue-500" }) {
  const percentage = (value / max) * 100
  const circumference = 2 * Math.PI * 45
  const strokeDasharray = circumference
  const strokeDashoffset = circumference - (percentage / 100) * circumference

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-24 h-24">
        <svg className="w-24 h-24 transform -rotate-90" viewBox="0 0 100 100">
          <circle
            cx="50"
            cy="50"
            r="45"
            stroke="currentColor"
            strokeWidth="8"
            fill="transparent"
            className="text-gray-200 dark:text-gray-700"
          />
          <circle
            cx="50"
            cy="50"
            r="45"
            stroke="currentColor"
            strokeWidth="8"
            fill="transparent"
            strokeDasharray={strokeDasharray}
            strokeDashoffset={strokeDashoffset}
            className={color.replace("bg-", "text-")}
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-lg font-bold dark:text-white">
            {value}
            {unit}
          </span>
        </div>
      </div>
      <span className="text-sm text-gray-600 dark:text-gray-400 mt-2">{label}</span>
    </div>
  )
}

export default function Dashboard() {
  // State to simulate actuator values
  const [pumpOn, setPumpOn] = useState(false)
  const [lightIntensity, setLightIntensity] = useState(50)
  const [fanSpeed, setFanSpeed] = useState(2)

  const fanSpeedLabels = ["Off", "Low", "Medium", "High"]

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 dark:from-gray-900 dark:to-gray-800 p-6">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">System Overview</h1>
          <p className="text-gray-600 dark:text-gray-400">Monitor and control your growing environment</p>
        </div>

        {/* Sensor Readings */}
        <div>
          <h2 className="text-2xl font-semibold mb-6 flex items-center space-x-2 text-gray-900 dark:text-white">
            <Gauge className="h-6 w-6 text-blue-600 dark:text-blue-400" />
            <span>Environmental Sensors</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-0 shadow-lg">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center space-x-2 text-lg">
                  <Thermometer className="h-5 w-5 text-red-500" />
                  <span>Temperature</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="flex justify-center">
                <CircularGauge value={24} max={40} unit="°C" label="Optimal Range" color="text-red-500" />
              </CardContent>
            </Card>

            <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-0 shadow-lg">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center space-x-2 text-lg">
                  <Droplets className="h-5 w-5 text-blue-500" />
                  <span>Humidity</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="flex justify-center">
                <CircularGauge value={55} max={100} unit="%" label="Relative Humidity" color="text-blue-500" />
              </CardContent>
            </Card>

            <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-0 shadow-lg">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center space-x-2 text-lg">
                  <Zap className="h-5 w-5 text-purple-500" />
                  <span>pH Level</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="flex justify-center">
                <CircularGauge value={6.8} max={14} unit="" label="pH Balance" color="text-purple-500" />
              </CardContent>
            </Card>

            <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-0 shadow-lg">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center space-x-2 text-lg">
                  <Lightbulb className="h-5 w-5 text-yellow-500" />
                  <span>Light Level</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col items-center justify-center space-y-3">
                <div className="text-3xl font-bold text-yellow-600 dark:text-yellow-400">Normal</div>
                <Badge
                  variant="secondary"
                  className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
                >
                  Optimal
                </Badge>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Actuator Controls */}
        <div>
          <h2 className="text-2xl font-semibold mb-6 flex items-center space-x-2 text-gray-900 dark:text-white">
            <Power className="h-6 w-6 text-green-600 dark:text-green-400" />
            <span>System Controls</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Water Pump Control */}
            <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Droplets className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                  <span>Water Pump</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Status:</span>
                  <Badge variant={pumpOn ? "default" : "secondary"} className={pumpOn ? "bg-green-500" : ""}>
                    {pumpOn ? "Running" : "Stopped"}
                  </Badge>
                </div>
                <Button
                  onClick={() => setPumpOn(!pumpOn)}
                  className={`w-full ${pumpOn ? "bg-green-600 hover:bg-green-700" : "bg-gray-500 hover:bg-gray-600"}`}
                >
                  <Power className="h-4 w-4 mr-2" />
                  {pumpOn ? "Turn Off" : "Turn On"}
                </Button>
              </CardContent>
            </Card>

            {/* Light Intensity Control */}
            <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Lightbulb className="h-5 w-5 text-yellow-600 dark:text-yellow-400" />
                  <span>Light Intensity</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span>Intensity</span>
                    <span className="font-medium">{lightIntensity}%</span>
                  </div>
                  <Slider
                    value={[lightIntensity]}
                    onValueChange={(value) => setLightIntensity(value[0])}
                    max={100}
                    step={1}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400">
                    <span>0%</span>
                    <span>50%</span>
                    <span>100%</span>
                  </div>
                </div>
                <div className="p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 rounded-full bg-yellow-400" style={{ opacity: lightIntensity / 100 }} />
                    <span className="text-sm text-yellow-800 dark:text-yellow-200">
                      {lightIntensity < 30 ? "Low" : lightIntensity < 70 ? "Medium" : "High"} Intensity
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Fan Speed Control */}
            <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Fan className="h-5 w-5 text-cyan-600 dark:text-cyan-400" />
                  <span>Ventilation Fan</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span>Speed Setting</span>
                    <Badge variant="outline">{fanSpeedLabels[fanSpeed]}</Badge>
                  </div>
                  <Select value={fanSpeed.toString()} onValueChange={(value) => setFanSpeed(Number(value))}>
                    <SelectTrigger className="w-full">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="0">Off</SelectItem>
                      <SelectItem value="1">Low</SelectItem>
                      <SelectItem value="2">Medium</SelectItem>
                      <SelectItem value="3">High</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="p-3 bg-cyan-50 dark:bg-cyan-900/20 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <Fan
                      className={`w-4 h-4 text-cyan-600 dark:text-cyan-400 ${fanSpeed > 0 ? "animate-spin" : ""}`}
                      style={{
                        animationDuration:
                          fanSpeed === 1 ? "3s" : fanSpeed === 2 ? "2s" : fanSpeed === 3 ? "1s" : "none",
                      }}
                    />
                    <span className="text-sm text-cyan-800 dark:text-cyan-200">
                      {fanSpeed === 0 ? "Fan stopped" : `Running at ${fanSpeedLabels[fanSpeed].toLowerCase()} speed`}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
