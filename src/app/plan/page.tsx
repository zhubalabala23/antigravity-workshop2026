"use client";

import { motion } from "framer-motion";
import { CloudSun, Plane, Wallet, CalendarHeart } from "lucide-react";

export default function PlanDashboard() {
  return (
    <div className="flex flex-col min-h-screen bg-[var(--background)] p-6 pt-10">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-3xl font-bold text-gray-800">Kyoto Trip</h1>
        <p className="text-gray-500 font-medium">Oct 15 - Oct 22</p>
      </motion.div>

      <div className="space-y-6">
        {/* Weather Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="bg-gradient-to-br from-blue-100 to-blue-50 p-6 rounded-3xl shadow-sm border border-blue-100"
        >
          <div className="flex items-center gap-4">
            <div className="p-3 bg-white/60 rounded-2xl">
              <CloudSun size={32} className="text-blue-500" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-blue-600 mb-1">Dummy Weather API</p>
              <h2 className="text-xl font-bold text-gray-800">☀️ Sunny & Warm</h2>
              <p className="text-gray-600 text-sm">Perfect for a shrine visit!</p>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-2 gap-4">
          {/* Budget Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100"
          >
            <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center mb-3">
              <Wallet size={20} className="text-green-600" />
            </div>
            <p className="text-sm text-gray-500 font-medium">Remaining</p>
            <h3 className="text-2xl font-bold text-gray-800">$1,250</h3>
            <p className="text-xs text-gray-400 mt-1">of $1,500 budget</p>
          </motion.div>

          {/* Countdown Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100"
          >
            <div className="w-10 h-10 bg-pink-100 rounded-xl flex items-center justify-center mb-3">
              <CalendarHeart size={20} className="text-pink-600" />
            </div>
            <p className="text-sm text-gray-500 font-medium">Countdown</p>
            <h3 className="text-2xl font-bold text-gray-800">14 Days</h3>
            <p className="text-xs text-gray-400 mt-1">Until takeoff!</p>
          </motion.div>
        </div>
        
        {/* Quick Actions or Next Activity */}
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 mt-6"
        >
          <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
            <Plane size={20} className="text-purple-500" />
            Next up
          </h3>
          <div className="p-4 bg-purple-50 rounded-2xl">
            <p className="font-medium text-gray-800">Flight to KIX</p>
            <p className="text-sm text-gray-500">Oct 15, 10:00 AM</p>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
