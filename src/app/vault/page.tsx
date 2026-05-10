"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Camera, Sparkles, Image as ImageIcon, Video, X } from "lucide-react";

const INITIAL_MEMORIES = [
  { id: 1, type: "image", url: "https://images.unsplash.com/photo-1492571350019-22de08371fd3?q=80&w=400&auto=format&fit=crop" },
  { id: 2, type: "image", url: "https://images.unsplash.com/photo-1545569341-9eb8b30979d9?q=80&w=400&auto=format&fit=crop" },
  { id: 3, type: "image", url: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=400&auto=format&fit=crop" },
  { id: 4, type: "image", url: "https://images.unsplash.com/photo-1522850655386-4f810134bdbe?q=80&w=400&auto=format&fit=crop" },
];

export default function VaultPage() {
  const [memories, setMemories] = useState(INITIAL_MEMORIES);
  const [summary, setSummary] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleUpload = () => {
    // Mock upload
    const newMemory = {
      id: Date.now(),
      type: "image",
      url: "https://images.unsplash.com/photo-1624253321171-1be53e12f5f4?q=80&w=400&auto=format&fit=crop" // Random cute image
    };
    setMemories([newMemory, ...memories]);
  };

  const handleGenerateSummary = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setSummary("✨ Kyoto memories unlocked! From getting lost in the Bamboo Grove to sipping the finest matcha 🍵, this trip was an absolute dream. Can't wait to go back! #KyotoVibes #TravelDiaries 🌸");
      setIsGenerating(false);
    }, 1500);
  };

  return (
    <div className="flex flex-col min-h-screen bg-[var(--background)] p-6 pt-10">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Memory Vault</h1>
          <p className="text-gray-500 font-medium">{memories.length} captures</p>
        </div>
        <button
          onClick={handleUpload}
          className="w-12 h-12 bg-[var(--color-pastel-pink)] rounded-full flex items-center justify-center text-pink-700 shadow-sm hover:shadow-md transition-all"
        >
          <Camera size={20} />
        </button>
      </div>

      <AnimatePresence>
        {!summary && (
          <motion.button
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, height: 0, overflow: "hidden" }}
            onClick={handleGenerateSummary}
            disabled={isGenerating}
            className="w-full mb-6 bg-gradient-to-r from-purple-100 to-pink-100 p-4 rounded-3xl flex items-center justify-center gap-2 text-purple-700 font-bold shadow-sm"
          >
            {isGenerating ? (
              <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: "linear" }}>
                <Sparkles size={20} />
              </motion.div>
            ) : (
              <>
                <Sparkles size={20} /> Generate IG Summary
              </>
            )}
          </motion.button>
        )}

        {summary && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mb-6 bg-white p-5 rounded-3xl shadow-sm border border-pink-100 relative"
          >
            <button 
              onClick={() => setSummary(null)} 
              className="absolute top-3 right-3 text-gray-400 hover:text-gray-600"
            >
              <X size={16} />
            </button>
            <h3 className="font-bold text-purple-800 mb-2 flex items-center gap-1">
              <Sparkles size={16} /> AI Summary
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed">{summary}</p>
            <button className="mt-3 text-xs font-bold text-pink-500 bg-pink-50 px-3 py-1.5 rounded-full">
              Copy to Clipboard
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="columns-2 gap-4 space-y-4">
        <AnimatePresence>
          {memories.map((memory) => (
            <motion.div
              key={memory.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              layout
              className="relative rounded-2xl overflow-hidden break-inside-avoid shadow-sm"
            >
              <img src={memory.url} alt="Memory" className="w-full h-auto object-cover" />
              <div className="absolute bottom-2 right-2 p-1.5 bg-black/30 backdrop-blur-sm rounded-full text-white">
                {memory.type === "image" ? <ImageIcon size={14} /> : <Video size={14} />}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
