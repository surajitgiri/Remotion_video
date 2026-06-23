import {AbsoluteFill} from "remotion";
import {Background} from "../components/Background";
import {AnimatedText} from "../components/AnimatedText";
import {StaggerText} from "../components/StaggerText";
import {glassCard} from "../utils/colors";

export const RequirementScene = () => {
  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        padding: 80,
      }}
    >
      <Background />

      <AnimatedText text="IMPORTANT REQUIREMENT" fontSize={90} />

      <div
        style={{
          marginTop: 50,
          ...glassCard,
          padding: "40px 60px",
          textAlign: "center",
          maxWidth: 900,
        }}
      >
        <StaggerText
          text="Real Estate Experience"
          delay={10}
          fontSize={75}
          variant="important"
        />

        <StaggerText
          text="Mandatory For Both Positions"
          delay={25}
          fontSize={55}
          variant="important"
          highlights={["Mandatory"]}
        />
      </div>

      <div
        style={{
          marginTop: 70,
          ...glassCard,
          padding: "30px 50px",
          textAlign: "center",
        }}
      >
        <StaggerText
          text="Prior Industry Experience Preferred"
          delay={40}
          fontSize={45}
          variant="bullet"
        />

        <StaggerText
          text="Understanding of Real Estate Processes"
          delay={55}
          fontSize={45}
          variant="bullet"
          highlights={["Real Estate"]}
        />

        <StaggerText
          text="Immediate Joiners Preferred"
          delay={70}
          fontSize={45}
          variant="bullet"
        />
      </div>

      <div
        style={{
          position: "absolute",
          bottom: 140,
          textAlign: "center",
        }}
      >
        <StaggerText
          text="Only relevant experienced candidates should apply"
          delay={85}
          fontSize={38}
        />
      </div>
    </AbsoluteFill>
  );
};
