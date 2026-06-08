import React from "react";
import "./ListRow.css";

interface ListRowProps {
  name: string;
  secondary?: string;
  metadata?: string;
  avatarUrl?: string;
}

export const ListRow: React.FC<ListRowProps> = ({ name, secondary, metadata, avatarUrl }) => (
  <div className="list-row">
    <div className="list-row__avatar" style={avatarUrl ? { backgroundImage: `url(${avatarUrl})` } : undefined} />
    <div className="list-row__text">
      <span className="list-row__name">{name}</span>
      {secondary && <span className="list-row__secondary">{secondary}</span>}
    </div>
    {metadata && <span className="list-row__meta">{metadata}</span>}
  </div>
);

export default ListRow;
