import {
  AbsoluteFill,
  Img,
  Sequence,
  staticFile,
  useCurrentFrame,
  interpolate,
} from "remotion";

const locations = [
  {
    image: "VinhHaLong.jpg",
    title: "VỊNH HẠ LONG",
    description:
      "Di sản thiên nhiên thế giới được UNESCO công nhận, Vịnh Hạ Long nổi bật với hàng nghìn hòn đảo đá vôi kỳ vĩ giữa làn nước xanh ngọc. Không chỉ sở hữu vẻ đẹp hùng tráng và thơ mộng, nơi đây còn là biểu tượng du lịch nổi tiếng của Việt Nam, thu hút hàng triệu du khách mỗi năm.",
  },
  {
    image: "VanMieuQuocTuGiam.jpg",
    title: "VĂN MIẾU QUỐC TỬ GIÁM",
    description:
      "Được xây dựng từ thế kỷ XI, Văn Miếu Quốc Tử Giám là trường đại học đầu tiên của Việt Nam và là biểu tượng cho truyền thống hiếu học lâu đời của dân tộc. Công trình mang đậm kiến trúc cổ kính, không gian trang nghiêm và giá trị lịch sử văn hóa sâu sắc giữa lòng Hà Nội.",
  },
  {
    image: "ChoBenThanh.jpg",
    title: "CHỢ BẾN THÀNH",
    description:
      "Là một trong những biểu tượng nổi tiếng nhất của Thành phố Hồ Chí Minh, chợ Bến Thành phản ánh rõ nét nhịp sống sôi động và văn hóa đặc trưng của miền Nam Việt Nam. Nơi đây tập trung đa dạng hàng hóa, ẩm thực và hoạt động mua bán nhộn nhịp suốt nhiều thập kỷ.",
  },
];

const Slide = ({
  image,
  title,
  description,
}: {
  image: string;
  title: string;
  description: string;
}) => {
  const frame = useCurrentFrame();

  // Fade
  const opacity = interpolate(
    frame,
    [0, 15, 75, 90],
    [0, 1, 1, 0]
  );

  // Zoom
  const scale = interpolate(
    frame,
    [0, 90],
    [1, 1.08]
  );

  
  // Text fade
  const textOpacity = interpolate(
    frame,
    [10, 30],
    [0, 1]
  );

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "black",
      }}
    >
      {/* IMAGE */}
      <Img
        src={staticFile(image)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          opacity,
          transform: `scale(${scale})`,
        }}
      />

      {/* DARK OVERLAY */}
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(to right, rgba(0,0,0,0.2), rgba(0,0,0,0.75))",
        }}
      />

      {/* TEXT */}
      <div
        style={{
          position: "absolute",
          right: 80,
          top: "50%",
         transform: `translateY(-50%)`,
          width: 500,
          color: "white",
          opacity: textOpacity,
          fontFamily: "Arial",
        }}
      >
        <div
          style={{
            fontSize: 64,
            fontWeight: "bold",
            lineHeight: 1.1,
            marginBottom: 24,
            letterSpacing: 2,
          }}
        >
          {title}
        </div>

        <div
          style={{
            fontSize: 30,
            lineHeight: 1.5,
            color: "#dddddd",
          }}
        >
          {description}
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const Demo2 = () => {
  return (
    <AbsoluteFill>
      {locations.map((location, index) => (
        <Sequence
          key={location.title}
          from={index * 90}
          durationInFrames={90}
        >
          <Slide {...location} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};