"use client";

import { Card, CardContent } from "@/components/ui/card";

const calendarDays = ["S", "M", "T", "W", "T", "F", "S"];
const calendarDates = [
  [1, 2, 3, 4, 5, 6, 7],
  [8, 9, 10, 11, 12, 13, 14],
  [15, 16, 17, 18, 19, 20, 21],
  [22, 23, 24, 25, 26, 27, 28],
  [29, 30],
];

const highlightedOrange = [12, 24];
const highlightedBlue = [10, 17];

export function CalendarCard() {
  return (
    <Card className="bg-white">
      <CardContent className="p-6">
        <div className="space-y-4">
          {/* Days of week */}
          <div className="grid grid-cols-7 gap-2 text-center">
            {calendarDays.map((day, index) => (
              <div key={index} className="text-sm font-medium text-gray-600">
                {day}
              </div>
            ))}
          </div>

          {/* Calendar dates */}
          <div className="space-y-2">
            {calendarDates.map((week, weekIndex) => (
              <div key={weekIndex} className="grid grid-cols-7 gap-2 text-center">
                {week.map((date) => {
                  const isOrange = highlightedOrange.includes(date);
                  const isBlue = highlightedBlue.includes(date);
                  return (
                    <div
                      key={date}
                      className={`
                        text-sm py-2 rounded
                        ${
                          isOrange
                            ? "bg-orange-500 text-white font-semibold"
                            : isBlue
                            ? "bg-[#1e3a8a] text-white font-semibold"
                            : "text-gray-700 hover:bg-gray-100"
                        }
                      `}
                    >
                      {date}
                    </div>
                  );
                })}
                {/* Fill empty cells for last row */}
                {week.length < 7 &&
                  Array.from({ length: 7 - week.length }).map((_, i) => (
                    <div key={`empty-${i}`}></div>
                  ))}
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
