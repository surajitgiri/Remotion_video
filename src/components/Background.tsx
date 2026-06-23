import {useCurrentFrame} from "remotion";

export const Background = () => {
  const frame = useCurrentFrame();

  const rotation = frame * 3; // visible rotation
  const scale = 1 + Math.sin(frame * 0.02) * 0.05;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        background: "#FAFAFA",
      }}
    >
      <div
        style={{
          position: "absolute",

          width: 1400,
          height: 2600,

          left: -100,
          top: -300,

          background:
            "linear-gradient(135deg,#833AB4,#C13584,#E1306C,#F56040,#FCAF45)",

          borderRadius: 80,

          transform: `
            rotate(${rotation}deg)
            scale(${scale})
          `,

          transformOrigin: "center center",
        }}
      />
    </div>
  );
};