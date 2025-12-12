import React from "react";
import { Mod } from "../types";
import ModCard from "./ModCard";
import "../styles/ModsList.css";

interface ModsListProps {
  mods: Mod[];
  onSelectMod: (mod: Mod) => void;
}

const ModsList: React.FC<ModsListProps> = ({ mods, onSelectMod }) => {
  const groupedMods = {
    queued: mods.filter((m) => m.status === "queued"),
    generating: mods.filter((m) => m.status === "generating"),
    building: mods.filter((m) => m.status === "building"),
    downloading: mods.filter((m) => m.status === "downloading"),
    completed: mods.filter((m) => m.status === "completed"),
    failed: mods.filter((m) => m.status === "failed"),
  };

  const renderSection = (
    title: string,
    modsList: Mod[],
    icon: string
  ) => {
    if (modsList.length === 0) return null;

    return (
      <section key={title} className="mods-section">
        <h3 className="section-title">
          <span className="section-icon">{icon}</span>
          {title}
          <span className="section-count">{modsList.length}</span>
        </h3>
        <div className="mods-grid">
          {modsList.map((mod) => (
            <ModCard
              key={mod.id}
              mod={mod}
              onClick={() => onSelectMod(mod)}
            />
          ))}
        </div>
      </section>
    );
  };

  const hasAnyMods =
    Object.values(groupedMods).some((list) => list.length > 0);

  return (
    <div className="mods-list-container">
      <div className="list-header">
        <h2 className="list-title">Queued & Generated Mods</h2>
        <p className="list-description">
          Total mods: <strong>{mods.length}</strong>
        </p>
      </div>

      {!hasAnyMods ? (
        <div className="empty-state">
          <div className="empty-icon">📦</div>
          <h3 className="empty-title">No Mods Yet</h3>
          <p className="empty-description">
            Create a new mod request to get started!
          </p>
        </div>
      ) : (
        <div className="sections-container">
          {renderSection("Queued", groupedMods.queued, "⏳")}
          {renderSection("Generating", groupedMods.generating, "⚙️")}
          {renderSection("Building", groupedMods.building, "🔨")}
          {renderSection("Downloading", groupedMods.downloading, "⬇️")}
          {renderSection("Completed", groupedMods.completed, "✅")}
          {renderSection("Failed", groupedMods.failed, "❌")}
        </div>
      )}
    </div>
  );
};

export default ModsList;
