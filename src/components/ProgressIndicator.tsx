import React from "react";
import "../styles/ProgressIndicator.css";

interface ProgressIndicatorProps {
  progress: number;
  showLabel?: boolean;
}

const ProgressIndicator: React.FC<ProgressIndicatorProps> = ({
  progress,
  showLabel = false,
}) => {
  const clampedProgress = Math.max(0, Math.min(100, progress));

  return (
    <div className="progress-container">
      <div className="progress-bar">
        <div
          className="progress-fill"
          style={{ width: `${clampedProgress}%` }}
        />
      </div>
      {showLabel && (
        <span className="progress-label">{Math.round(clampedProgress)}%</span>
      )}
    </div>
  );
};

export default ProgressIndicator;
