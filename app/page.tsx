"use client";

import { Sidebar } from "@/components/sidebar";
import { StatCard } from "@/components/stat-card";
import { ResultBarChart } from "@/components/charts/bar-chart";
import { AreaChartCard } from "@/components/charts/area-chart";
import { CalendarCard } from "@/components/calendar-card";
import { DonutChartCard } from "@/components/charts/donut-chart";
import { DollarSign, Share2, ThumbsUp, Star } from "lucide-react";
import { Menu } from "lucide-react";

export default function Dashboard() {
  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <main className="flex-1 ml-64 p-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-2xl font-semibold text-gray-900">Dashboard User</h1>
          <button className="p-2 hover:bg-gray-200 rounded-lg transition-colors">
            <Menu className="w-6 h-6 text-gray-700" />
          </button>
        </div>

        {/* Stat Cards Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            title="Earning"
            value="$ 628"
            icon={DollarSign}
            variant="dark"
          />
          <StatCard
            title="Share"
            value="2434"
            icon={Share2}
            variant="default"
          />
          <StatCard
            title="Likes"
            value="1259"
            icon={ThumbsUp}
            variant="default"
          />
          <StatCard
            title="Rating"
            value="8,5"
            icon={Star}
            variant="default"
          />
        </div>

        {/* Bar Chart */}
        <div className="mb-8">
          <ResultBarChart />
        </div>

        {/* Bottom Row: Area Chart, Calendar, Donut Chart */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <AreaChartCard />
          <CalendarCard />
          <DonutChartCard />
        </div>
      </main>
    </div>
  );
}
