import React, { useState } from "react";
import ModRequestForm from "./components/ModRequestForm";
import ModsList from "./components/ModsList";
import ModDetail from "./components/ModDetail";
import { Mod } from "./types";
import { getPlaceholderMods } from "./services/backendBridge";
import "./styles/App.css";

type View = "form" | "list" | "detail";

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>("form");
  const [mods, setMods] = useState<Mod[]>(getPlaceholderMods());
  const [selectedMod, setSelectedMod] = useState<Mod | null>(null);

  const handleModSubmit = (description: string) => {
    const newMod: Mod = {
      id: `mod-${Date.now()}`,
      name: description.split("\n")[0].substring(0, 50) || "Untitled Mod",
      description: description,
      status: "queued",
      progress: 0,
      createdAt: new Date(),
      updatedAt: new Date(),
      error: null,
    };

    setMods([newMod, ...mods]);
    setCurrentView("list");
  };

  const handleSelectMod = (mod: Mod) => {
    setSelectedMod(mod);
    setCurrentView("detail");
  };

  const handleDownloadMod = (modId: string) => {
    const updatedMods = mods.map((mod) =>
      mod.id === modId ? { ...mod, status: "downloading" as const } : mod
    );
    setMods(updatedMods);
    setSelectedMod(updatedMods.find((m) => m.id === modId) || null);

    setTimeout(() => {
      const completedMods = updatedMods.map((mod) =>
        mod.id === modId ? { ...mod, status: "completed" as const } : mod
      );
      setMods(completedMods);
      setSelectedMod(completedMods.find((m) => m.id === modId) || null);
    }, 2000);
  };

  const handleBackToList = () => {
    setCurrentView("list");
    setSelectedMod(null);
  };

  const handleNewRequest = () => {
    setCurrentView("form");
    setSelectedMod(null);
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1 className="app-title">Mod Manager</h1>
        {currentView !== "form" && (
          <button className="btn btn-secondary" onClick={handleNewRequest}>
            New Request
          </button>
        )}
      </header>

      <main className="app-main">
        {currentView === "form" && (
          <div className="view-container">
            <ModRequestForm onSubmit={handleModSubmit} />
          </div>
        )}

        {currentView === "list" && (
          <div className="view-container">
            <ModsList mods={mods} onSelectMod={handleSelectMod} />
          </div>
        )}

        {currentView === "detail" && selectedMod && (
          <div className="view-container">
            <ModDetail
              mod={selectedMod}
              onBack={handleBackToList}
              onDownload={handleDownloadMod}
            />
          </div>
        )}
      </main>

      <footer className="app-footer">
        <p>&copy; 2025 Mod Manager. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default App;
