import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
  Audio,
  Sequence
} from "remotion";
import { whoosh, whip } from "@remotion/sfx";

export const StopScrolling = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale = spring({
    fps,
    frame,
    config: {
      damping: 0.8,
      mass: 0.5,
      overshootClamping: false,
    },
  });

  const opacity = interpolate(
    Math.sin((frame / fps) * Math.PI * 2),
    [-1, 1],
    [0.7, 1]
  );

  const rotation = interpolate(frame, [0, 30], [0, 5], {
    extrapolateRight: "clamp",
  });

  return (
    <>
      <Sequence from={0} durationInFrames={30}>
        <Audio src={whip} />
      </Sequence>

      <Sequence from={20} durationInFrames={40}>
        <Audio src={whoosh} />
      </Sequence>

      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "#000000",
          fontWeight: "bold",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            fontSize: 120,
            color: "#FF0000",
            transform: `scale(${scale}) rotate(${rotation}deg)`,
            opacity,
            textAlign: "center",
            textTransform: "uppercase",
            letterSpacing: 8,
            textShadow: "0 0 20px rgba(255, 0, 0, 0.8)",
          }}
        >
          STOP SCROLLING
        </div>
      </AbsoluteFill>
    </>
  );
};
