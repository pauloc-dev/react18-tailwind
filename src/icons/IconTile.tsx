import React from "react";
import "./style/agip-icons-style.css";

type IconTileProps = {
  title: string;
  Icon: React.FC<{ size?: number | string; color?: string }>;
  onClick?: () => void;
  accentColor?: string;
};

export default function IconTile({ title, Icon, onClick, accentColor }: IconTileProps) {
  const style: React.CSSProperties = accentColor
    ? { ["--agip-accent" as any]: accentColor }
    : {};

  return (
    <button className="agip-tile" onClick={onClick} style={style}>
      <div className="agip-tile__iconWrap">
        <Icon size={36} />
      </div>
      <span className="agip-tile__title">{title}</span>
    </button>
  );
}
