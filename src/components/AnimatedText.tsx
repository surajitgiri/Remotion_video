import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {colors, textShadow} from "../utils/colors";
import {headingStyle} from "../utils/typography";

type Props = {
  text: string;
  fontSize?: number;
};

export const AnimatedText = ({text, fontSize = 80}: Props) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const scale = spring({
    fps,
    frame,
    config: {
      damping: 12,
    },
  });

  const opacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateRight: "clamp",
  });

  const translateY = interpolate(
  frame,
  [0, 20],
  [60, 0],
  {
    extrapolateRight: "clamp",
  }
);

  return (
    <div
      style={{
        width: "100%",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          fontSize,
          color: colors.text.primary,
          opacity,
         transform: `
  translateY(${translateY}px)
  scale(${scale})
`,
          textAlign: "center",
          maxWidth: "90%",
          ...headingStyle,
          textShadow,
        }}
      >
        {text}
      </div>
    </div>
  );
};
