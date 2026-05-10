"use client";

import { useState } from "react";
import { motion, useMotionValue, useTransform, AnimatePresence } from "framer-motion";
import { Heart, X, MapPin } from "lucide-react";

const DUMMY_ACTIVITIES = [
  {
    id: 1,
    title: "Fushimi Inari Shrine",
    description: "Iconic red torii gates winding up the mountain.",
    price: "$0",
    image: "https://images.unsplash.com/photo-1492571350019-22de08371fd3?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 2,
    title: "Matcha Tea Ceremony",
    description: "Traditional tea ceremony in a historic teahouse.",
    price: "$45",
    image: "https://images.unsplash.com/photo-1596414086775-3e32150fb578?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 3,
    title: "Arashiyama Bamboo Grove",
    description: "Stroll through towering, vibrant green bamboo stalks.",
    price: "$0",
    image: "https://images.unsplash.com/photo-1464817739001-1562e06b54fa?q=80&w=800&auto=format&fit=crop",
  },
];

function SwipeCard({ activity, onSwipe }: { activity: any; onSwipe: (dir: "left" | "right") => void }) {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-10, 10]);
  const opacity = useTransform(x, [-200, -100, 0, 100, 200], [0, 1, 1, 1, 0]);

  const handleDragEnd = (event: any, info: any) => {
    if (info.offset.x > 100) {
      onSwipe("right");
    } else if (info.offset.x < -100) {
      onSwipe("left");
    }
  };

  return (
    <motion.div
      style={{ x, rotate, opacity }}
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      onDragEnd={handleDragEnd}
      className="absolute w-full max-w-sm h-[500px] bg-white rounded-[2rem] shadow-xl overflow-hidden touch-none"
      whileTap={{ cursor: "grabbing" }}
    >
      <div className="relative w-full h-[65%]">
        <img src={activity.image} alt={activity.title} className="w-full h-full object-cover pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/60 pointer-events-none" />
        <div className="absolute bottom-4 left-4 right-4 text-white">
          <h2 className="text-2xl font-bold mb-1">{activity.title}</h2>
          <p className="flex items-center gap-1 text-sm font-medium opacity-90">
            <MapPin size={14} /> Kyoto, Japan
          </p>
        </div>
      </div>
      <div className="p-6 h-[35%] flex flex-col justify-between">
        <p className="text-gray-600 leading-relaxed">{activity.description}</p>
        <div className="flex justify-between items-center mt-4">
          <span className="bg-green-100 text-green-700 px-4 py-1.5 rounded-full text-sm font-bold">
            {activity.price}
          </span>
        </div>
      </div>
    </motion.div>
  );
}

export default function ActivitiesPage() {
  const [cards, setCards] = useState(DUMMY_ACTIVITIES);

  const handleSwipe = (direction: "left" | "right") => {
    setCards((prev) => prev.slice(1));
    // In a real app, save 'right' swipes to the itinerary
  };

  return (
    <div className="flex flex-col min-h-screen bg-[var(--background)] p-6 pt-10">
      <div className="mb-6 text-center">
        <h1 className="text-2xl font-bold text-gray-800">Find Activities</h1>
        <p className="text-gray-500 text-sm">Swipe right to save, left to pass</p>
      </div>

      <div className="flex-1 flex items-center justify-center relative w-full h-[500px]">
        <AnimatePresence>
          {cards.length > 0 ? (
            cards.map((activity, index) => {
              // Only render top 2 cards for performance and stacking effect
              if (index > 1) return null;
              return (
                <SwipeCard
                  key={activity.id}
                  activity={activity}
                  onSwipe={handleSwipe}
                />
              );
            }).reverse() // reverse so first in array is on top
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center space-y-4"
            >
              <div className="w-20 h-20 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart size={32} className="text-pink-400" />
              </div>
              <h2 className="text-xl font-bold text-gray-800">All caught up!</h2>
              <p className="text-gray-500">You've seen all suggestions.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {cards.length > 0 && (
        <div className="flex justify-center gap-6 mt-8">
          <button
            onClick={() => handleSwipe("left")}
            className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-md text-red-500 hover:bg-red-50 transition-colors"
          >
            <X size={32} />
          </button>
          <button
            onClick={() => handleSwipe("right")}
            className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-md text-green-500 hover:bg-green-50 transition-colors"
          >
            <Heart size={32} />
          </button>
        </div>
      )}
    </div>
  );
}
