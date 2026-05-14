import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
} from "remotion";

export const Demo1 = () => {
  const frame = useCurrentFrame();

  const opacity = interpolate(frame, [0, 20], [0, 1]);

  const scale = interpolate(frame, [0, 20], [0.8, 1]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "black",
        justifyContent: "center",
        alignItems: "center",
        color: "white",
        fontSize: 80,
        fontWeight: "bold",
        opacity,
        transform: `scale(${scale})`,
      }}
    >
      This is demo1, just a basic one.
    </AbsoluteFill>
  );
};