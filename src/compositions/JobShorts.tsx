import {Html5Audio, Sequence, staticFile} from "remotion";

import {ProgressBar} from "../components/ProgressBar";

import {IntroScene} from "../scenes/IntroScene";
import {JobRoleScene} from "../scenes/JobRoleScene";
import {RequirementScene} from "../scenes/RequireMentScene";
import {LocationScene} from "../scenes/LocationScene";
import {CTAScene} from "../scenes/CTAScene";

import {jobData} from "../data/JobData";

export const JobShorts = () => {
  return (
    <>
      <Html5Audio src={staticFile("audio/music3.mp3")} volume={0.5} />
      <ProgressBar />

      <Sequence from={0} durationInFrames={120}>
        <IntroScene />
      </Sequence>

      <Sequence from={120} durationInFrames={180}>
        <JobRoleScene
          title={jobData.jobs[0].title}
          salary={jobData.jobs[0].salary}
        />
      </Sequence>

      <Sequence from={300} durationInFrames={180}>
        <JobRoleScene
          title={jobData.jobs[1].title}
          salary={jobData.jobs[1].salary}
        />
      </Sequence>

      <Sequence from={480} durationInFrames={150}>
        <RequirementScene />
      </Sequence>

      <Sequence from={630} durationInFrames={150}>
        <LocationScene />
      </Sequence>

      <Sequence from={780} durationInFrames={270}>
        <CTAScene />
      </Sequence>
    </>
  );
};
