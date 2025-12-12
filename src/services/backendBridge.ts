import { Mod } from "../types";

export const getPlaceholderMods = (): Mod[] => {
  return [
    {
      id: "mod-001",
      name: "Advanced Graphics Pack",
      description:
        "A comprehensive graphics enhancement mod that improves textures and visual effects.",
      status: "completed",
      progress: 100,
      createdAt: new Date(Date.now() - 86400000),
      updatedAt: new Date(Date.now() - 3600000),
      error: null,
      downloadUrl: "https://example.com/download/mod-001.zip",
      buildInfo: {
        version: "1.0.0",
        size: 254890123,
        checksum: "abc123def456",
      },
    },
    {
      id: "mod-002",
      name: "Physics Overhaul",
      description: "Completely redesigns game physics for more realistic behavior.",
      status: "building",
      progress: 75,
      createdAt: new Date(Date.now() - 3600000),
      updatedAt: new Date(),
      error: null,
      buildInfo: {
        version: "0.9.5",
        size: 0,
        checksum: "",
      },
    },
    {
      id: "mod-003",
      name: "UI Customization",
      description: "Allows deep customization of the user interface with themes and layouts.",
      status: "generating",
      progress: 45,
      createdAt: new Date(Date.now() - 1800000),
      updatedAt: new Date(),
      error: null,
      buildInfo: {
        version: "0.5.0",
      },
    },
    {
      id: "mod-004",
      name: "Content Expansion",
      description: "Adds new quests, items, and NPCs to expand game content significantly.",
      status: "queued",
      progress: 0,
      createdAt: new Date(),
      updatedAt: new Date(),
      error: null,
    },
  ];
};

export const submitModRequest = async (
  description: string
): Promise<{ success: boolean; modId?: string; error?: string }> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        modId: `mod-${Date.now()}`,
      });
    }, 500);
  });
};

export const getModStatus = async (
  modId: string
): Promise<{ status: string; progress: number; error?: string }> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        status: "generating",
        progress: Math.random() * 100,
      });
    }, 300);
  });
};

export const downloadMod = async (
  modId: string
): Promise<{ success: boolean; path?: string; error?: string }> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        path: `/downloads/${modId}.zip`,
      });
    }, 1000);
  });
};
