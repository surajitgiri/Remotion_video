import React from "react";
import {interpolate, useCurrentFrame} from "remotion";
import {colors, textShadow} from "../utils/colors";

export const ApplyButton: React.FC = () => {
  const frame = useCurrentFrame();

  const scale = 1 + Math.sin(frame * 0.15) * 0.03;

  const opacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        width: "100%",
        height: "100%",
      }}
    >
      <div
        style={{
          padding: "28px 72px",
          borderRadius: 14,
          background:"linear-gradient(135deg,#E1306C,#F56040)",
          boxShadow:"0 10px 30px rgba(225,48,108,0.35)",
          color: colors.text.primary,
          fontSize: 56,
          fontWeight: 700,
          letterSpacing: 1,
          lineHeight: 1.2,
          opacity,
          transform: `scale(${scale})`,
          textShadow,
        }}
      >
        Apply Now
      </div>
    </div>
  );
};
