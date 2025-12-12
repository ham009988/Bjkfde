export type ModStatus = "queued" | "generating" | "building" | "completed" | "failed" | "downloading";

export interface Mod {
  id: string;
  name: string;
  description: string;
  status: ModStatus;
  progress: number;
  createdAt: Date;
  updatedAt: Date;
  error: string | null;
  downloadUrl?: string;
  buildInfo?: {
    version?: string;
    size?: number;
    checksum?: string;
  };
}

export interface ValidationError {
  field: string;
  message: string;
}
