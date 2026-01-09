"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend } from "recharts";

const donutData = [
  { name: "Active", value: 45, color: "#1e3a8a" },
  { name: "Inactive", value: 55, color: "#f97316" },
];

export function DonutChartCard() {
  return (
    <Card className="bg-white">
      <CardContent className="p-6 flex flex-col h-full">
        <div className="flex-1">
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie
                data={donutData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {donutData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <text
                x="50%"
                y="50%"
                textAnchor="middle"
                dominantBaseline="middle"
                className="text-2xl font-bold fill-[#1e3a8a]"
              >
                45%
              </text>
              <Legend
                wrapperStyle={{ paddingTop: "10px" }}
                iconType="square"
                formatter={(value) => (
                  <span style={{ color: "#6b7280", fontSize: "12px" }}>
                    {value}
                  </span>
                )}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="mt-4 space-y-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <p key={i} className="text-sm text-gray-600">
              Lorem ipsum
            </p>
          ))}
        </div>

        <Button className="mt-4 bg-orange-500 hover:bg-orange-600 text-white w-full">
          Check Now
        </Button>
      </CardContent>
    </Card>
  );
}
