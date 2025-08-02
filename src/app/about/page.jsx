import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Leaf, Target, Users, Award } from "lucide-react"

export default function About() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 dark:from-gray-900 dark:to-gray-800 p-6">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="flex justify-center">
            <div className="p-4 bg-green-100 dark:bg-green-900 rounded-full">
              <Leaf className="h-12 w-12 text-green-600 dark:text-green-400" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white">About HydroControl</h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Revolutionizing hydroponic farming through intelligent monitoring and automated control systems
          </p>
        </div>

        {/* Mission Statement */}
        <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-0 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2 text-2xl">
              <Target className="h-6 w-6 text-green-600 dark:text-green-400" />
              <span>Our Mission</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="text-gray-700 dark:text-gray-300 leading-relaxed">
            <p className="mb-4">
              HydroControl is dedicated to making hydroponic farming accessible, efficient, and sustainable for
              everyone. Our smart monitoring system empowers growers to optimize their growing conditions, reduce waste,
              and maximize yields through precise environmental control and real-time data insights.
            </p>
            <p>
              Whether you're a home gardener, commercial grower, or research institution, our platform provides the
              tools you need to create the perfect growing environment for your plants.
            </p>
          </CardContent>
        </Card>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Leaf className="h-5 w-5 text-green-600 dark:text-green-400" />
                <span>Smart Monitoring</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="text-gray-700 dark:text-gray-300">
              <p>
                Real-time monitoring of temperature, humidity, pH levels, and light conditions with precision sensors
                and automated alerts for optimal plant health.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Users className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                <span>User-Friendly Interface</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="text-gray-700 dark:text-gray-300">
              <p>
                Intuitive dashboard design with easy-to-use controls, visual gauges, and responsive design that works
                seamlessly across all devices.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Award className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                <span>Automated Control</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="text-gray-700 dark:text-gray-300">
              <p>
                Intelligent automation for water pumps, lighting systems, and ventilation fans to maintain optimal
                growing conditions 24/7.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Target className="h-5 w-5 text-red-600 dark:text-red-400" />
                <span>Data Analytics</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="text-gray-700 dark:text-gray-300">
              <p>
                Comprehensive data logging and analytics to track growth patterns, optimize resource usage, and improve
                yields over time.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Technology Stack */}
        <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-0 shadow-lg">
          <CardHeader>
            <CardTitle className="text-2xl">Technology Stack</CardTitle>
          </CardHeader>
          <CardContent className="text-gray-700 dark:text-gray-300">
            <p className="mb-4">
              Built with modern web technologies and IoT integration for reliable, scalable performance:
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div className="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg text-center">
                <strong>Frontend</strong>
                <br />
                Next.js, React, JavaScript
              </div>
              <div className="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg text-center">
                <strong>UI/UX</strong>
                <br />
                Tailwind CSS, shadcn/ui
              </div>
              <div className="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg text-center">
                <strong>IoT</strong>
                <br />
                Arduino, Raspberry Pi
              </div>
              <div className="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg text-center">
                <strong>Sensors</strong>
                <br />
                DHT22, pH probes, LDR
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
