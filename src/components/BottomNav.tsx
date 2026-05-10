"use client";

import { usePathname, useRouter } from "next/navigation";
import { Home, Layers, PieChart, Image as ImageIcon } from "lucide-react";
import { motion } from "framer-motion";
import clsx from "clsx";

export default function BottomNav() {
  const pathname = usePathname();
  const router = useRouter();

  // Do not show bottom nav on landing page
  if (pathname === "/") return null;

  const navItems = [
    { name: "Plan", path: "/plan", icon: Home },
    { name: "Activities", path: "/activities", icon: Layers },
    { name: "Split", path: "/split", icon: PieChart },
    { name: "Vault", path: "/vault", icon: ImageIcon },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto w-full bg-white/80 backdrop-blur-md border-t border-gray-100 p-4 pb-6 z-50 rounded-t-3xl shadow-[0_-4px_20px_rgba(0,0,0,0.05)]">
      <ul className="flex justify-around items-center">
        {navItems.map((item) => {
          const isActive = pathname === item.path;
          const Icon = item.icon;

          return (
            <li key={item.path} className="relative">
              <button
                onClick={() => router.push(item.path)}
                className={clsx(
                  "flex flex-col items-center gap-1 p-2 rounded-2xl transition-colors",
                  isActive ? "text-pink-500" : "text-gray-400 hover:text-gray-600"
                )}
              >
                {isActive && (
                  <motion.div
                    layoutId="bubble"
                    className="absolute inset-0 bg-pink-50 rounded-2xl -z-10"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <Icon size={24} className={clsx(isActive && "fill-pink-100")} />
                <span className="text-xs font-medium">{item.name}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
