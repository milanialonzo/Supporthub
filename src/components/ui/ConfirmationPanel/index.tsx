import React from "react";
import "./ConfirmationPanel.css";

interface ConfirmationPanelProps {
  illustration?: React.ReactNode;
  heading: string;
  body?: string;
  ctaLabel?: string;
  onCta?: () => void;
}

export const ConfirmationPanel: React.FC<ConfirmationPanelProps> = ({
  illustration,
  heading,
  body,
  ctaLabel = "Continue",
  onCta,
}) => (
  <div className="confirmation-panel">
    {illustration && <div className="confirmation-panel__illustration">{illustration}</div>}
    <h2 className="confirmation-panel__heading">{heading}</h2>
    {body && <p className="confirmation-panel__body">{body}</p>}
    <button className="confirmation-panel__cta" onClick={onCta}>{ctaLabel}</button>
  </div>
);

export default ConfirmationPanel;
