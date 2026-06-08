import React from "react";
import "./ProgressBar.css";

interface ProgressBarProps {
  value: number; // 0–100
  status?: "on-track" | "at-capacity";
}

export const ProgressBar: React.FC<ProgressBarProps> = ({ value, status = "on-track" }) => (
  <div className="progress-bar" role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={100}>
    <div className={`progress-bar__fill progress-bar__fill--${status}`} style={{ width: `${Math.min(value, 100)}%` }} />
  </div>
);

export default ProgressBar;
