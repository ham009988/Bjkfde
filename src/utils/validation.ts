import { ValidationError } from "../types";

export const validateModDescription = (description: string): ValidationError[] => {
  const errors: ValidationError[] = [];

  if (!description || description.trim().length === 0) {
    errors.push({
      field: "description",
      message: "Mod description is required",
    });
  } else if (description.trim().length < 10) {
    errors.push({
      field: "description",
      message: "Mod description must be at least 10 characters long",
    });
  } else if (description.trim().length > 5000) {
    errors.push({
      field: "description",
      message: "Mod description must not exceed 5000 characters",
    });
  }

  return errors;
};

export const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return "0 B";
  const k = 1024;
  const sizes = ["B", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
};

export const formatDate = (date: Date): string => {
  return new Date(date).toLocaleString();
};

export const getStatusColor = (status: string): string => {
  switch (status) {
    case "completed":
      return "success";
    case "failed":
      return "error";
    case "generating":
    case "building":
      return "info";
    case "downloading":
      return "warning";
    case "queued":
    default:
      return "default";
  }
};

export const getStatusLabel = (status: string): string => {
  switch (status) {
    case "queued":
      return "Queued";
    case "generating":
      return "Generating";
    case "building":
      return "Building";
    case "completed":
      return "Completed";
    case "downloading":
      return "Downloading";
    case "failed":
      return "Failed";
    default:
      return status;
  }
};
