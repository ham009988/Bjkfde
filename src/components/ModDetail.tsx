import React, { useState, useEffect } from "react";
import { Mod } from "../types";
import {
  getStatusColor,
  getStatusLabel,
  formatDate,
  formatFileSize,
} from "../utils/validation";
import ProgressIndicator from "./ProgressIndicator";
import "../styles/ModDetail.css";

interface ModDetailProps {
  mod: Mod;
  onBack: () => void;
  onDownload: (modId: string) => void;
}

const ModDetail: React.FC<ModDetailProps> = ({ mod, onBack, onDownload }) => {
  const [displayMod, setDisplayMod] = useState(mod);

  useEffect(() => {
    setDisplayMod(mod);
  }, [mod]);

  const statusColor = getStatusColor(displayMod.status);
  const statusLabel = getStatusLabel(displayMod.status);
  const isInProgress =
    displayMod.status === "generating" ||
    displayMod.status === "building" ||
    displayMod.status === "downloading";
  const isCompleted = displayMod.status === "completed";
  const isFailed = displayMod.status === "failed";

  return (
    <div className="mod-detail-container">
      <div className="detail-header">
        <button className="btn btn-sm btn-secondary" onClick={onBack}>
          ← Back
        </button>
        <h2 className="detail-title">{displayMod.name}</h2>
        <span className={`status-badge status-${statusColor}`}>
          {statusLabel}
        </span>
      </div>

      <div className="detail-content">
        <div className="detail-main">
          <section className="detail-section">
            <h3 className="section-heading">Description</h3>
            <p className="detail-description">{displayMod.description}</p>
          </section>

          {isInProgress && (
            <section className="detail-section progress-section">
              <h3 className="section-heading">Generation Progress</h3>
              <div className="progress-details">
                <ProgressIndicator progress={displayMod.progress} showLabel />
                <p className="progress-info">
                  {displayMod.status === "generating" &&
                    "Generating mod code and assets..."}
                  {displayMod.status === "building" &&
                    "Building and compiling mod..."}
                  {displayMod.status === "downloading" &&
                    "Downloading completed mod..."}
                </p>
              </div>
            </section>
          )}

          {isCompleted && (
            <section className="detail-section success-section">
              <h3 className="section-heading">✅ Mod Ready</h3>
              <p className="success-message">
                Your mod has been successfully generated and is ready for download!
              </p>
            </section>
          )}

          {isFailed && (
            <section className="detail-section error-section">
              <h3 className="section-heading">❌ Generation Failed</h3>
              <p className="error-message">{displayMod.error || "Unknown error occurred"}</p>
            </section>
          )}

          <section className="detail-section">
            <h3 className="section-heading">Details</h3>
            <div className="detail-grid">
              <div className="detail-item">
                <label className="detail-label">Mod ID</label>
                <code className="detail-value">{displayMod.id}</code>
              </div>
              <div className="detail-item">
                <label className="detail-label">Created</label>
                <span className="detail-value">{formatDate(displayMod.createdAt)}</span>
              </div>
              <div className="detail-item">
                <label className="detail-label">Last Updated</label>
                <span className="detail-value">{formatDate(displayMod.updatedAt)}</span>
              </div>
              <div className="detail-item">
                <label className="detail-label">Status</label>
                <span className="detail-value">{statusLabel}</span>
              </div>
            </div>
          </section>

          {displayMod.buildInfo && (
            <section className="detail-section">
              <h3 className="section-heading">Build Information</h3>
              <div className="detail-grid">
                {displayMod.buildInfo.version && (
                  <div className="detail-item">
                    <label className="detail-label">Version</label>
                    <span className="detail-value">{displayMod.buildInfo.version}</span>
                  </div>
                )}
                {displayMod.buildInfo.size && displayMod.buildInfo.size > 0 && (
                  <div className="detail-item">
                    <label className="detail-label">Size</label>
                    <span className="detail-value">
                      {formatFileSize(displayMod.buildInfo.size)}
                    </span>
                  </div>
                )}
                {displayMod.buildInfo.checksum && (
                  <div className="detail-item">
                    <label className="detail-label">Checksum</label>
                    <code className="detail-value">{displayMod.buildInfo.checksum}</code>
                  </div>
                )}
              </div>
            </section>
          )}
        </div>

        <div className="detail-sidebar">
          <div className="action-card">
            <h3 className="card-title">Actions</h3>

            {isCompleted && (
              <button
                className="btn btn-primary btn-block"
                onClick={() => onDownload(displayMod.id)}
              >
                ⬇️ Download Mod
              </button>
            )}

            {displayMod.status === "downloading" && (
              <button
                className="btn btn-primary btn-block"
                disabled
              >
                Downloading...
              </button>
            )}

            {!isCompleted && !isInProgress && !isFailed && (
              <div className="status-waiting">
                <p className="waiting-text">
                  {displayMod.status === "queued"
                    ? "Waiting to be processed..."
                    : "Processing your mod..."}
                </p>
              </div>
            )}

            {isFailed && (
              <div className="status-error">
                <p className="error-text">Generation failed. Please try again.</p>
              </div>
            )}
          </div>

          <div className="info-card">
            <h3 className="card-title">Status Information</h3>
            <div className="info-content">
              <div className="info-item">
                <span className="info-icon">📊</span>
                <span className="info-text">
                  {isInProgress
                    ? `${Math.round(displayMod.progress)}% complete`
                    : statusLabel}
                </span>
              </div>
              {displayMod.downloadUrl && (
                <div className="info-item">
                  <span className="info-icon">📦</span>
                  <span className="info-text">Ready to download</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ModDetail;
