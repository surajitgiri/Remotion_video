import {AbsoluteFill} from "remotion";
import {Background} from "../components/Background";
import {AnimatedText} from "../components/AnimatedText";
import {StaggerText} from "../components/StaggerText";
import {ApplyButton} from "../components/ApplyButton";
import {glassCard} from "../utils/colors";

export const CTAScene = () => {
  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        padding: 80,
      }}
    >
      <Background />

      <AnimatedText text="APPLY NOW" fontSize={95} />

      <div
        style={{
          marginTop: 60,
          ...glassCard,
          padding: "40px 60px",
          textAlign: "center",
        }}
      >
        <StaggerText
          text="Join a Growing Real Estate Team"
          delay={10}
          fontSize={55}
        />

        <StaggerText
          text="Exciting Career Growth Opportunities"
          delay={25}
          fontSize={50}
        />

        <StaggerText
          text="Competitive Salary Packages"
          delay={40}
          fontSize={50}
          variant="important"
        />
      </div>

      <div
        style={{
          marginTop: 80,
        }}
      >
        <ApplyButton />
      </div>

      <div
        style={{
          position: "absolute",
          bottom: 180,
          textAlign: "center",
        }}
      >
        <StaggerText
          text="Send your resume today to karthikgj03@gmail.com"
          delay={55}
          fontSize={42}
          variant="bullet"
        />

        <StaggerText
          text="Limited Positions Available"
          delay={70}
          fontSize={42}
        />
      </div>
    </AbsoluteFill>
  );
};
