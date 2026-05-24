"use client";

export interface AvatarAtomProps {
  initials: string;
  size?: "sm" | "md" | "lg";
  color?: string;
}

const AVATAR_SIZES = { sm: 28, md: 40, lg: 56 };
const AVATAR_FS    = { sm: "0.62rem", md: "0.85rem", lg: "1.1rem" };

export function Avatar({ initials, size = "md", color = "#84cc16" }: AvatarAtomProps) {
  const sz = AVATAR_SIZES[size];
  return (
    <div
      style={{
        width: sz,
        height: sz,
        borderRadius: "50%",
        background: `linear-gradient(135deg, ${color}cc, ${color}66)`,
        border: `1px solid ${color}44`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "var(--font-mono)",
        fontSize: AVATAR_FS[size],
        fontWeight: 700,
        color: "#fff",
        flexShrink: 0,
        letterSpacing: "0.02em",
      }}
    >
      {initials}
    </div>
  );
}
