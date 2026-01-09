"use client";

import { Home, FileText, Mail, Bell, MapPin, BarChart3 } from "lucide-react";
import { cn } from "@/lib/utils";

const navigationItems = [
  { icon: Home, label: "home" },
  { icon: FileText, label: "file" },
  { icon: Mail, label: "messages" },
  { icon: Bell, label: "notification" },
  { icon: MapPin, label: "location" },
  { icon: BarChart3, label: "graph" },
];

export function Sidebar() {
  return (
    <aside className="h-screen w-64 bg-[#1e3a8a] text-white flex flex-col fixed left-0 top-0">
      {/* User Profile Section */}
      <div className="p-6 border-b border-blue-600">
        <div className="flex flex-col items-center space-y-4">
          <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center">
            <svg
              className="w-10 h-10 text-[#1e3a8a]"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
            </svg>
          </div>
          <div className="text-center">
            <h3 className="font-semibold text-lg">JOHN DON</h3>
            <p className="text-blue-300 text-sm">johndon@company.com</p>
          </div>
        </div>
      </div>

      {/* Navigation Items */}
      <nav className="flex-1 p-4 space-y-2">
        {navigationItems.map((item) => {
          const Icon = item.icon;
          return (
            <a
              key={item.label}
              href="#"
              className={cn(
                "flex items-center space-x-3 px-4 py-3 rounded-lg",
                "hover:bg-blue-700 transition-colors",
                "text-white"
              )}
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </a>
          );
        })}
      </nav>
    </aside>
  );
}
