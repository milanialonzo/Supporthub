import React from "react";
import "./NavTile.css";

interface NavTileProps {
  icon: React.ReactNode;
  label: string;
  onClick?: () => void;
  active?: boolean;
}

export const NavTile: React.FC<NavTileProps> = ({ icon, label, onClick, active }) => (
  <button className={`nav-tile ${active ? "nav-tile--active" : ""}`} onClick={onClick}>
    <span className="nav-tile__icon">{icon}</span>
    <span className="nav-tile__label">{label}</span>
  </button>
);

export default NavTile;
