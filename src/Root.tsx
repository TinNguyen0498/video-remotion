import "./index.css";
import { Composition } from "remotion";

import { MotivationalVideo } from "./MotivationalVideo";
import { Demo1 } from "./Demo1";
import { Demo2 } from "./Demo2";
import { Demo3 } from "./Demo3";
import {StoryVideo} from "./StoryVideo";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Motivation"
        component={MotivationalVideo}
        durationInFrames={120}
        fps={30}
        width={1920}
        height={1080}
      />
       <Composition
        id="Demo1"
        component={Demo1}
        durationInFrames={90}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Demo2"
        component={Demo2}
        durationInFrames={270}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Demo3"
        component={Demo3}
        durationInFrames={2200}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="StoryVideo"
        component={StoryVideo}
        durationInFrames={2600}
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};