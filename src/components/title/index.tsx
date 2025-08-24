// components/DashboardHeader.tsx
"use client";

import { ReactNode } from "react";

interface ActionButton {
  label: string;
  icon: ReactNode;
  onClick?: () => void;
  color?: "blue" | "green" | "red" | "gray";
}

interface DashboardHeaderProps {
  title: string;
  subtitle: string;
  actions?: ActionButton[];
}

export default function DashboardHeader({
  title,
  subtitle,
  actions = [],
}: DashboardHeaderProps) {
  const colors = {
    blue: "border-blue-600 text-blue-600 hover:bg-blue-50",
    green: "border-green-600 text-green-600 hover:bg-green-50",
    red: "border-red-600 text-red-600 hover:bg-red-50",
    gray: "border-gray-600 text-gray-600 hover:bg-gray-50",
  };

  return (
    <div className="flex flex-col md:flex-row justify-between items-start md:items-center bg-gray-50 px-4 md:px-6 py-4 border-b">
      {/* Título e Subtítulo */}
      <div>
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-800">
          {title}
        </h1>
        <p className="text-sm sm:text-base md:text-lg text-gray-600">
          {subtitle}
        </p>
      </div>

      {/* Botões de ação */}
      <div className="mt-3 md:mt-0 flex flex-wrap gap-2">
        {actions.map((btn, i) => (
          <button
            key={i}
            onClick={btn.onClick}
            className={`flex cursor-pointer items-center gap-2 border px-3 py-1.5 sm:px-4 sm:py-2 font-medium sm:font-semibold rounded-md transition text-sm sm:text-base ${colors[btn.color || "green"]}`}
          >
            {btn.icon}
            {btn.label}
          </button>
        ))}
      </div>
    </div>
  );
}
