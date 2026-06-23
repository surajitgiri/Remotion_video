import React from "react";
import {spring, useCurrentFrame, useVideoConfig} from "remotion";
import {colors, glassCard, textShadow} from "../utils/colors";
import {headingStyle, labelStyle} from "../utils/typography";

type Props = {
  title: string;
};

export const JobCard: React.FC<Props> = ({title}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const scale = spring({
    frame,
    fps,
    config: {
      damping: 12,
    },
  });

  return (
    <div
      style={{
        ...glassCard,
        padding: 40,
        width: 850,
        transform: `scale(${scale})`,
        textAlign: "center",
      }}
    >
      <div
        style={{
          ...labelStyle,
          color: colors.text.primary,
          fontSize: 28,
          marginBottom: 20,
        }}
      >
        Position
      </div>

      <div
        style={{
          fontSize: 75,
          color: colors.text.primary,
          ...headingStyle,
          textShadow,
        }}
      >
        {title}
      </div>
    </div>
  );
};
