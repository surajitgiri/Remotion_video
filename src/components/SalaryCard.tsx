import {spring, useCurrentFrame, useVideoConfig} from "remotion";
import {colors, glassCard, textShadow} from "../utils/colors";
import {headingStyle, labelStyle} from "../utils/typography";

export const SalaryCard = ({salary}: {salary: string}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const scale = spring({
    frame,
    fps,
    config: {
      damping: 8,
    },
  });

  return (
    <div
      style={{
        ...glassCard,
        padding: "32px 56px",
        transform: `scale(${scale})`,
        textAlign: "center",
      }}
    >
      <div
        style={{
          ...labelStyle,
          color: colors.text.primary,
          fontSize: 24,
          marginBottom: 12,
        }}
      >
        Salary
      </div>

      <div
        style={{
          fontSize: 70,
          color: colors.text.primary,
          ...headingStyle,
          textShadow,
        }}
      >
        ₹ {salary}
      </div>
    </div>
  );
};
