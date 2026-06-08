import React from "react";
import "./StatCard.css";

type StatTone = "neutral" | "success" | "warning";

interface StatCardProps {
  label: string;
  value: string | number;
  delta?: string;
  tone?: StatTone;
}

export const StatCard: React.FC<StatCardProps> = ({ label, value, delta, tone = "neutral" }) => (
  <div className={`stat-card stat-card--${tone}`}>
    <span className="stat-card__label">{label}</span>
    <span className="stat-card__value">{value}</span>
    {delta && <span className="stat-card__delta">{delta}</span>}
  </div>
);

export default StatCard;
