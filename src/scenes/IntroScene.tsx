import {AbsoluteFill} from "remotion";
import {Background} from "../components/Background";
import {AnimatedText} from "../components/AnimatedText";
import {StaggerText} from "../components/StaggerText";
import {glassCard} from "../utils/colors";

export const IntroScene = () => {
  const today = new Date().toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }); 
  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Background />

      <AnimatedText text="WE ARE HIRING" fontSize={110} />

      <div
        style={{
          marginTop: 60,
          ...glassCard,
          padding: "40px 60px",
          textAlign: "center",
          maxWidth: 900,
        }}
      >
        <StaggerText
          text="Join a Fast Growing Real Estate Team"
          delay={15}
        />

        <StaggerText
          text="Hyderabad • Gachibowli"
          delay={35}
          variant="important"
          highlights={["Hyderabad", "Gachibowli"]}
        />

        <StaggerText
          text={today}
          delay={50}
        />
      </div>
    </AbsoluteFill>
  );
};
