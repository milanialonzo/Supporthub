import React from "react";
import "./Button.css";

type ButtonVariant = "primary" | "secondary" | "ghost" | "destructive";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = "primary",
  children,
  className = "",
  ...props
}) => (
  <button className={`btn btn--${variant} ${className}`} {...props}>
    {children}
  </button>
);

export default Button;
