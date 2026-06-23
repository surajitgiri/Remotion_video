import React from "react";
import {
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {colors, glassCard} from "../utils/colors";

export const ProgressBar: React.FC = () => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();

  const width = interpolate(frame, [0, durationInFrames], [0, 100]);

  return (
    <div
      style={{
        position: "absolute",
        bottom: 30,
        left: "5%",
        width: "90%",
        height: 8,
        background: glassCard.background,
        borderRadius: 999,
        overflow: "hidden",
        border: glassCard.border,
      }}
    >
      <div
        style={{
          width: `${width}%`,
          height: "100%",
          borderRadius: 999,
          backgroundColor: colors.progress,
        }}
      />
    </div>
  );
};
