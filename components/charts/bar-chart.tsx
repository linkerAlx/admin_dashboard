"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const data = [
  { month: "JAN", "2019": 15, "2020": 20 },
  { month: "FEB", "2019": 18, "2020": 22 },
  { month: "MAR", "2019": 22, "2020": 25 },
  { month: "APR", "2019": 20, "2020": 24 },
  { month: "MAY", "2019": 25, "2020": 28 },
  { month: "JUN", "2019": 24, "2020": 29 },
  { month: "JUL", "2019": 26, "2020": 30 },
  { month: "AUG", "2019": 28, "2020": 32 },
  { month: "SEP", "2019": 30, "2020": 35 },
];

export function ResultBarChart() {
  return (
    <Card className="bg-white">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-xl font-semibold text-gray-900">Result</CardTitle>
        <Button className="bg-orange-500 hover:bg-orange-600 text-white">
          Check Now
        </Button>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis
              dataKey="month"
              tick={{ fill: "#6b7280" }}
              tickLine={{ stroke: "#9ca3af" }}
            />
            <YAxis
              domain={[10, 50]}
              tick={{ fill: "#6b7280" }}
              tickLine={{ stroke: "#9ca3af" }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "#fff",
                border: "1px solid #e5e7eb",
                borderRadius: "8px",
              }}
            />
            <Legend
              wrapperStyle={{ paddingTop: "20px" }}
              iconType="square"
              formatter={(value) => (
                <span style={{ color: "#6b7280", fontSize: "14px" }}>{value}</span>
              )}
            />
            <Bar
              dataKey="2019"
              fill="#f97316"
              radius={[8, 8, 0, 0]}
              name="2019"
            />
            <Bar
              dataKey="2020"
              fill="#1e3a8a"
              radius={[8, 8, 0, 0]}
              name="2020"
            />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
