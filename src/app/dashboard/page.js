"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Dashboard() {
  const router = useRouter();

  const handleLogout = async () => {
    await fetch("/api/auth/logout", {
      method: "POST",
    });
    router.push("/login");
  };

  // State to simulate actuator values
  const [pumpOn, setPumpOn] = useState(false);
  const [lightIntensity, setLightIntensity] = useState(50);
  const [fanSpeed, setFanSpeed] = useState(2);

  return (
    <div className="p-6 space-y-8">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Welcome to IoT Dashboard</h1>
        <button
          onClick={handleLogout}
          className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition"
        >
          Logout
        </button>
      </div>

      {/* Sensor Section */}
      <div>
        <h2 className="text-xl font-semibold mb-2">Sensor Readings</h2>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-gray-100 p-4 rounded shadow">
            <h3 className="text-lg font-semibold">Temperature</h3>
            <p>24°C</p>
          </div>
          <div className="bg-gray-100 p-4 rounded shadow">
            <h3 className="text-lg font-semibold">Humidity</h3>
            <p>55%</p>
          </div>
          <div className="bg-gray-100 p-4 rounded shadow">
            <h3 className="text-lg font-semibold">pH</h3>
            <p>6.8</p>
          </div>
          <div className="bg-gray-100 p-4 rounded shadow">
            <h3 className="text-lg font-semibold">Light Level</h3>
            <p>Normal</p>
          </div>
        </div>
      </div>

      {/* Actuator Control Section */}
      <div>
        <h2 className="text-xl font-semibold mb-2">Actuator Controls</h2>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white p-4 rounded shadow">
            <h3 className="text-lg font-semibold mb-2">Water Pump</h3>
            <button
              onClick={() => setPumpOn(!pumpOn)}
              className={`px-4 py-2 rounded text-white ${
                pumpOn ? "bg-green-600 hover:bg-green-700" : "bg-gray-500 hover:bg-gray-600"
              }`}
            >
              {pumpOn ? "Turn Off" : "Turn On"}
            </button>
          </div>

          <div className="bg-white p-4 rounded shadow">
            <h3 className="text-lg font-semibold mb-2">Light Intensity</h3>
            <input
              type="range"
              min={0}
              max={100}
              value={lightIntensity}
              onChange={(e) => setLightIntensity(Number(e.target.value))}
              className="w-full"
            />
            <p className="mt-2 text-sm">Current: {lightIntensity}%</p>
          </div>

          <div className="bg-white p-4 rounded shadow">
            <h3 className="text-lg font-semibold mb-2">Fan Speed</h3>
            <select
              value={fanSpeed}
              onChange={(e) => setFanSpeed(Number(e.target.value))}
              className="w-full border rounded p-2"
            >
              <option value={0}>Off</option>
              <option value={1}>Low</option>
              <option value={2}>Medium</option>
              <option value={3}>High</option>
            </select>
            <p className="mt-2 text-sm">Current: {["Off", "Low", "Medium", "High"][fanSpeed]}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
