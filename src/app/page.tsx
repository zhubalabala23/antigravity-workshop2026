"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { MapPin, Calendar, Wallet, PlaneTakeoff } from "lucide-react";

export default function Home() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    destination: "",
    startDate: "",
    endDate: "",
    budget: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, save to global state/context here
    router.push("/plan");
  };

  return (
    <div className="flex flex-col min-h-screen p-6 justify-center bg-[var(--background)]">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="w-full"
      >
        <div className="text-center mb-10">
          <motion.div
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 15 }}
            className="w-24 h-24 mx-auto bg-[var(--color-pastel-pink)] rounded-full flex items-center justify-center mb-4 shadow-sm"
          >
            <PlaneTakeoff size={48} className="text-pink-600" />
          </motion.div>
          <h1 className="text-4xl font-bold text-gray-800 mb-2">VibeVoyage</h1>
          <p className="text-gray-500 text-lg">Your cute & relaxing travel planner</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-2">
              <MapPin size={16} className="text-blue-400" />
              Where to?
            </label>
            <input
              type="text"
              required
              className="w-full px-4 py-3 rounded-2xl bg-gray-50 border-none focus:ring-2 focus:ring-blue-200 transition-shadow outline-none"
              placeholder="e.g. Kyoto, Japan"
              value={formData.destination}
              onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-2">
                <Calendar size={16} className="text-green-400" />
                Start Date
              </label>
              <input
                type="date"
                required
                className="w-full px-4 py-3 rounded-2xl bg-gray-50 border-none focus:ring-2 focus:ring-green-200 transition-shadow outline-none"
                value={formData.startDate}
                onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-2">
                <Calendar size={16} className="text-green-400" />
                End Date
              </label>
              <input
                type="date"
                required
                className="w-full px-4 py-3 rounded-2xl bg-gray-50 border-none focus:ring-2 focus:ring-green-200 transition-shadow outline-none"
                value={formData.endDate}
                onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-2">
              <Wallet size={16} className="text-yellow-400" />
              Budget ($)
            </label>
            <input
              type="number"
              required
              min="1"
              className="w-full px-4 py-3 rounded-2xl bg-gray-50 border-none focus:ring-2 focus:ring-yellow-200 transition-shadow outline-none"
              placeholder="e.g. 1500"
              value={formData.budget}
              onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
            />
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            className="w-full mt-4 py-4 rounded-2xl bg-gradient-to-r from-[var(--color-pastel-pink)] to-[var(--color-pastel-blue)] text-gray-800 font-bold text-lg shadow-sm hover:shadow-md transition-shadow"
          >
            Start Planning ✨
          </motion.button>
        </form>
      </motion.div>
    </div>
  );
}
