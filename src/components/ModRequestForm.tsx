import React, { useState } from "react";
import { validateModDescription } from "../utils/validation";
import { ValidationError } from "../types";
import "../styles/ModRequestForm.css";

interface ModRequestFormProps {
  onSubmit: (description: string) => void;
}

const ModRequestForm: React.FC<ModRequestFormProps> = ({ onSubmit }) => {
  const [description, setDescription] = useState("");
  const [errors, setErrors] = useState<ValidationError[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value;
    setDescription(value);

    if (value.trim().length > 0) {
      const validationErrors = validateModDescription(value);
      setErrors(validationErrors);
    } else {
      setErrors([]);
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const validationErrors = validateModDescription(description);
    if (validationErrors.length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      onSubmit(description);
      setDescription("");
      setErrors([]);
      setIsSubmitting(false);
    }, 300);
  };

  const hasErrors = errors.length > 0;
  const charCount = description.length;
  const charLimit = 5000;

  return (
    <div className="mod-request-form-container">
      <div className="form-content">
        <h2 className="form-title">Create New Mod Request</h2>
        <p className="form-description">
          Describe the modifications you want to generate. Be specific about features,
          behavior, and any technical requirements.
        </p>

        <form onSubmit={handleSubmit} className="mod-request-form">
          <div className="form-group">
            <label htmlFor="description" className="form-label">
              Mod Description
            </label>
            <textarea
              id="description"
              className={`form-textarea ${hasErrors ? "form-input-error" : ""}`}
              value={description}
              onChange={handleChange}
              placeholder="Enter a detailed description of the mod you want to create..."
              rows={10}
              disabled={isSubmitting}
            />
            <div className="form-helper">
              <span className={`char-count ${charCount > charLimit * 0.9 ? "warning" : ""}`}>
                {charCount} / {charLimit} characters
              </span>
            </div>
          </div>

          {hasErrors && (
            <div className="form-errors">
              {errors.map((error, index) => (
                <div key={index} className="error-message">
                  <span className="error-icon">⚠️</span>
                  {error.message}
                </div>
              ))}
            </div>
          )}

          <div className="form-actions">
            <button
              type="submit"
              className="btn btn-primary"
              disabled={
                isSubmitting ||
                description.trim().length === 0 ||
                hasErrors
              }
            >
              {isSubmitting ? "Submitting..." : "Submit Mod Request"}
            </button>
          </div>
        </form>
      </div>

      <div className="form-sidebar">
        <div className="info-card">
          <h3 className="info-title">Tips for Better Mods</h3>
          <ul className="info-list">
            <li>Be specific about features you want</li>
            <li>Mention any technical constraints</li>
            <li>Include references or examples if possible</li>
            <li>Describe the mod's purpose and benefits</li>
            <li>Note any compatibility requirements</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ModRequestForm;
