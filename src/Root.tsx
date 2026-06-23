import {Composition} from "remotion";
import {JobShorts} from "./compositions/JobShorts";

export const RemotionRoot = () => {
  return (
    <Composition
      id="JobShorts"
      component={JobShorts}
      durationInFrames={1050}
      fps={30}
      width={1080}
      height={1920}
    />
  );
};