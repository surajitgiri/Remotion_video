import React from "react";
import {interpolate, useCurrentFrame} from "remotion";
import {colors, textShadow} from "../utils/colors";

type TextVariant = "body" | "bullet" | "important";

type Props = {
  text: string;
  delay: number;
  fontSize?: number;
  variant?: TextVariant;
  highlights?: string[];
};

const getFontWeight = (variant: TextVariant) => {
  switch (variant) {
    case "important":
      return 700;
    case "bullet":
      return 600;
    default:
      return 500;
  }
};

const renderWithHighlights = (
  text: string,
  highlights: string[],
  fontWeight: number
) => {
  if (highlights.length === 0) {
    return text;
  }

  const pattern = new RegExp(
    `(${highlights.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`,
    "gi"
  );
  const parts = text.split(pattern);

  return parts.map((part, i) => {
    const isHighlight = highlights.some(
      (h) => h.toLowerCase() === part.toLowerCase()
    );

    if (isHighlight) {
      return (
        <span key={i} style={{fontWeight: 800}}>
          {part}
        </span>
      );
    }

    return (
      <span key={i} style={{fontWeight}}>
        {part}
      </span>
    );
  });
};

export const StaggerText: React.FC<Props> = ({
  text,
  delay,
  fontSize = 45,
  variant = "body",
  highlights = [],
}) => {
  const frame = useCurrentFrame();

  const opacity = interpolate(frame, [delay, delay + 15], [0, 1], {
    extrapolateRight: "clamp",
  });

  const translateY = interpolate(frame, [delay, delay + 15], [40, 0], {
    extrapolateRight: "clamp",
  });

  const fontWeight = getFontWeight(variant);
  const displayText = variant === "bullet" ? `• ${text}` : text;

  return (
    <div
      style={{
        opacity,
        transform: `translateY(${translateY}px)`,
        fontSize,
        lineHeight: 1.35,
        textAlign: "center",
        marginBottom: 20,
        color: colors.text.primary,
        fontWeight,
        textShadow,
      }}
    >
      {highlights.length > 0
        ? renderWithHighlights(displayText, highlights, fontWeight)
        : displayText}
    </div>
  );
};
