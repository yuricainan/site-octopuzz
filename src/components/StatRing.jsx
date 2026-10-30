import React from "react";
import CountUp from "@/components/CountUp";

export default function StatRing({ value, label, description }) {
  return (
    <div className="border-t border-white/15 pt-6">
      <div className="font-display text-5xl md:text-6xl font-semibold tracking-tight text-white tabular-nums mb-4">
        <CountUp value={value} />
      </div>
      <div className="text-base font-semibold text-white mb-1">{label}</div>
      {description && <div className="text-sm text-gray-400 leading-relaxed">{description}</div>}
    </div>
  );
}
