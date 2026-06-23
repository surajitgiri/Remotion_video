import {
  interpolate,
  useCurrentFrame,
} from "remotion";

export const FadeTransition = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const frame = useCurrentFrame();

  const opacity = interpolate(
    frame,
    [0, 15, 90, 105],
    [0, 1, 1, 0]
  );

  return (
    <div
      style={{
        opacity,
        width: "100%",
        height: "100%",
      }}
    >
      {children}
    </div>
  );
};