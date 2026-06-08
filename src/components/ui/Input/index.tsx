import React from "react";
import "./Input.css";

type InputState = "default" | "focus" | "error";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  state?: InputState;
  masked?: string; // e.g. "DD / MM / YYYY"
}

export const Input: React.FC<InputProps> = ({
  label,
  state = "default",
  masked,
  className = "",
  ...props
}) => (
  <label className={`input-group input-group--${state} ${className}`}>
    <span className="input-group__label">{label}</span>
    <input
      className="input-group__field"
      placeholder={masked || props.placeholder || ""}
      {...props}
    />
  </label>
);

export default Input;
