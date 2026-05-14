import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
} from "remotion";

export const Demo3 = () => {
  const frame = useCurrentFrame();

  // text speed
  const translateY = interpolate(
    frame,
    [30, 540],
    [960, 0]
  );

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#111",
        position: "absolute",
        bottom: -1200,
        padding: 40,
      }}
    >
      <div
        style={{
          color: "white",
          fontSize: 80,
          fontWeight: "bold",
          textAlign: "center",
          transform: `translateY(${translateY}px)`,
        }}
      >
        Technology has become an important part of modern life and affects the way people study, work, and communicate every day. 
        Many students now use online platforms to learn new skills, watch educational videos, and complete assignments more efficiently. 
        At the same time, smartphones and social media help people stay connected with friends and family no matter where they are. 
        However, technology also creates some challenges. 
        Spending too much time online can reduce face-to-face communication and may affect physical and mental health. 
        Because of this, it is important to use technology in a balanced and responsible way. 
        People should learn how to manage their time, protect their personal information, and avoid depending too much on digital devices.
        In the future, technology will continue to develop rapidly and become even more integrated into daily life. 
        Artificial intelligence, automation, and smart systems are expected to improve many industries such as healthcare, education, and transportation. 
        Therefore, learning how to adapt to technological changes will be an important skill for everyone.
      </div>
    </AbsoluteFill>
  );
};