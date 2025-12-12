import React from "react";
import { Mod } from "../types";
import { getStatusColor, getStatusLabel, formatDate } from "../utils/validation";
import ProgressIndicator from "./ProgressIndicator";
import "../styles/ModCard.css";

interface ModCardProps {
  mod: Mod;
  onClick: () => void;
}

const ModCard: React.FC<ModCardProps> = ({ mod, onClick }) => {
  const statusColor = getStatusColor(mod.status);
  const statusLabel = getStatusLabel(mod.status);

  return (
    <div className="mod-card" onClick={onClick}>
      <div className="mod-card-header">
        <div className="mod-info">
          <h3 className="mod-name">{mod.name}</h3>
          <p className="mod-id">ID: {mod.id}</p>
        </div>
        <span className={`status-badge status-${statusColor}`}>
          {statusLabel}
        </span>
      </div>

      <p className="mod-description">
        {mod.description.substring(0, 100)}
        {mod.description.length > 100 ? "..." : ""}
      </p>

      {(mod.status === "generating" || mod.status === "building" || mod.status === "downloading") && (
        <div className="mod-progress">
          <ProgressIndicator progress={mod.progress} />
          <span className="progress-text">{Math.round(mod.progress)}%</span>
        </div>
      )}

      {mod.error && (
        <div className="mod-error">
          <span className="error-icon">⚠️</span>
          {mod.error}
        </div>
      )}

      <div className="mod-meta">
        <small className="meta-date">
          Created: {formatDate(mod.createdAt)}
        </small>
      </div>

      <div className="mod-card-footer">
        <button className="btn btn-sm btn-secondary">View Details</button>
      </div>
    </div>
  );
};

export default ModCard;
