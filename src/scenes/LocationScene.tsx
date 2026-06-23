import {AbsoluteFill} from "remotion";
import {Background} from "../components/Background";
import {AnimatedText} from "../components/AnimatedText";
import {StaggerText} from "../components/StaggerText";
import {glassCard} from "../utils/colors";

export const LocationScene = () => {
  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        padding: 80,
      }}
    >
      <Background />

      <AnimatedText text="JOB LOCATION" fontSize={90} />

      <div
        style={{
          marginTop: 60,
          ...glassCard,
          padding: "40px 70px",
          textAlign: "center",
        }}
      >
        <StaggerText
          text="📍Hyderabad"
          delay={10}
          fontSize={85}
          variant="important"
        />

        <StaggerText
          text="📍Gachibowli"
          delay={25}
          fontSize={80}
          variant="important"
        />
      </div>

      <div
        style={{
          marginTop: 80,
          ...glassCard,
          padding: "30px 50px",
          textAlign: "center",
        }}
      >
        <StaggerText
          text="Modern Office Environment"
          delay={40}
          fontSize={45}
          variant="bullet"
        />

        <StaggerText
          text="Career Growth Opportunities"
          delay={55}
          fontSize={45}
          variant="bullet"
        />

        <StaggerText
          text="Collaborative Team Culture"
          delay={70}
          fontSize={45}
          variant="bullet"
        />
      </div>
    </AbsoluteFill>
  );
};
