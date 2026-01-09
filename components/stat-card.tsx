import { Card, CardContent } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatCardProps {
  title: string;
  value: string;
  icon: LucideIcon;
  variant?: "default" | "dark";
}

export function StatCard({ title, value, icon: Icon, variant = "default" }: StatCardProps) {
  return (
    <Card
      className={cn(
        variant === "dark"
          ? "bg-[#1e3a8a] text-white border-0"
          : "bg-white text-gray-900"
      )}
    >
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className={cn(
              "text-sm font-medium mb-2",
              variant === "dark" ? "text-blue-200" : "text-gray-600"
            )}>
              {title}
            </p>
            <p className={cn(
              "text-3xl font-bold",
              variant === "dark" ? "text-white" : "text-gray-900"
            )}>
              {value}
            </p>
          </div>
          <div className={cn(
            "w-12 h-12 rounded-full flex items-center justify-center",
            variant === "dark" ? "bg-blue-700" : "bg-orange-100"
          )}>
            <Icon className={cn(
              "w-6 h-6",
              variant === "dark" ? "text-white" : "text-orange-600"
            )} />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
