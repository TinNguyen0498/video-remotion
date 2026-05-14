import {
  AbsoluteFill,
  Html5Audio,
  staticFile,
  Img,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

import {story} from "./StoryData";

export const StoryVideo = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const currentScene = story.find(
    (scene) => frame >= scene.start && frame < scene.start + scene.duration
  );

  const opacity = interpolate(frame % 220, [0, 30], [0, 1], {
    extrapolateRight: "clamp",
  });

  const translateY = interpolate(frame % 220, [0, 40], [50, 0], {
    extrapolateRight: "clamp",
  });

  const scale = spring({
    frame,
    fps,
    config: {
      damping: 100,
    },
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "black",
        justifyContent: "center",
        alignItems: "center",
        overflow: "hidden",
      }}
    >

      <Html5Audio
        src={staticFile("/snowfall.mp3")}
        volume={0.25}
      />

      <Img
        src="https://images.unsplash.com/photo-1506744038136-46273834b3fb"
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          position: "absolute",
          transform: `scale(${1 + scale * 0.02})`,
          filter: "brightness(0.45)",
        }}
      />

      <div
        style={{
          width: "80%",
          fontSize: 58,
          color: "white",
          fontWeight: "bold",
          textAlign: "center",
          lineHeight: 1.4,
          opacity,
          transform: `translateY(${translateY}px)`,
          textShadow: "0 0 20px rgba(0,0,0,0.7)",
          fontFamily: "Arial",
          padding: 40,
        }}
      >
        {currentScene?.text}
      </div>
    </AbsoluteFill>
  );
};