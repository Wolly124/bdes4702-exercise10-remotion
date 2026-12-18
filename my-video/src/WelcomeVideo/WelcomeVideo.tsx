import React from "react";
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
  spring,
  Sequence,
} from "remotion";

export const WelcomeVideo: React.FC<{
  guestName: string;
  bgColor: string;
  accentColor: string;
}> = ({ guestName, bgColor, accentColor }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const introOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateRight: "clamp",
  });

  const nameScale = spring({
    frame: frame - 15,
    fps,
    config: { damping: 12, stiffness: 200 },
  });

  const subtitleY = interpolate(frame, [30, 50], [40, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const subtitleOpacity = interpolate(frame, [30, 50], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const circleScale = spring({
    frame: frame - 5,
    fps,
    config: { damping: 15, stiffness: 100 },
  });

  const outroOpacity = interpolate(
    frame,
    [durationInFrames - 20, durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill
      style={{
        backgroundColor: bgColor,
        justifyContent: "center",
        alignItems: "center",
        opacity: outroOpacity,
        fontFamily: "Arial, Helvetica, sans-serif",
      }}
    >
      <div
        style={{
          position: "absolute",
          width: 600,
          height: 600,
          borderRadius: "50%",
          backgroundColor: accentColor,
          opacity: 0.15,
          transform: `scale(${circleScale})`,
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 120,
          right: 200,
          width: 80,
          height: 80,
          borderRadius: "50%",
          backgroundColor: accentColor,
          opacity: 0.25,
          transform: `scale(${circleScale * 0.8})`,
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: 150,
          left: 180,
          width: 120,
          height: 120,
          borderRadius: "50%",
          backgroundColor: accentColor,
          opacity: 0.2,
          transform: `scale(${circleScale * 0.6})`,
        }}
      />
      <Sequence from={0}>
        <div
          style={{
            opacity: introOpacity,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 20,
            zIndex: 1,
          }}
        >
          <div
            style={{
              fontSize: 48,
              color: accentColor,
              fontWeight: 300,
              letterSpacing: 8,
              textTransform: "uppercase",
            }}
          >
            Welcome
          </div>
          <div
            style={{
              fontSize: 120,
              fontWeight: 700,
              color: "#FFFFFF",
              transform: `scale(${nameScale})`,
              textShadow: `0 4px 30px ${accentColor}44`,
            }}
          >
            {guestName}
          </div>
          <div
            style={{
              fontSize: 32,
              color: "#FFFFFFBB",
              fontWeight: 300,
              transform: `translateY(${subtitleY}px)`,
              opacity: subtitleOpacity,
              letterSpacing: 4,
            }}
          >
            We're glad you're here
          </div>
        </div>
      </Sequence>
    </AbsoluteFill>
  );
};
