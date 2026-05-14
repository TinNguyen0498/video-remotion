import { useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";

export const MotivationalVideo = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Hiệu ứng zoom nhẹ cho text chính
  const scale = spring({
    frame,
    fps,
    from: 0.5,
    to: 1,
    durationInFrames: 30,
  });

  // Fade in background
  const opacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        flex: 1,
        backgroundColor: "black",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        color: "white",
        fontFamily: "Arial",
        opacity,
      }}
    >
      <h1
        style={{
          transform: `scale(${scale})`,
          fontSize: 80,
          textAlign: "center",
        }}
      >
        Keep trying and dont give up
      </h1>
    </div>
  );
};