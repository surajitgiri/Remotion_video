import {AbsoluteFill} from "remotion";
import {Background} from "../components/Background";
import {JobCard} from "../components/JobCard";
import {SalaryCard} from "../components/SalaryCard";
import {StaggerText} from "../components/StaggerText";
import {glassCard} from "../utils/colors";

type Props = {
  title: string;
  salary: string;
};

export const JobRoleScene = ({title, salary}: Props) => {
  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Background />

      <JobCard title={title} />

      <div
        style={{
          marginTop: 40,
          ...glassCard,
          padding: "30px 50px",
          textAlign: "center",
        }}
      >
        <StaggerText
          text="Strong Communication"
          delay={10}
          variant="bullet"
        />

        <StaggerText
          text="Client Relationship Management"
          delay={25}
          variant="bullet"
        />

        <StaggerText
          text="Real Estate Industry Knowledge"
          delay={40}
          variant="bullet"
          highlights={["Real Estate"]}
        />
      </div>

      <div
        style={{
          marginTop: 40,
        }}
      >
        <SalaryCard salary={salary} />
      </div>
    </AbsoluteFill>
  );
};
