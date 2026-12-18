import React from "react";
import { Composition } from "remotion";
import { WelcomeVideo } from "./WelcomeVideo/WelcomeVideo";

const GUEST_NAMES = [
  "Alice", "Bob", "Charlie", "Diana", "Ethan",
  "Fiona", "George", "Hannah", "Isaac", "Julia",
  "Kevin", "Laura", "Michael", "Nadia", "Oliver",
  "Priya", "Quinn", "Rachel", "Sam", "Tina",
  "Uma", "Victor", "Wendy", "Xavier", "Yara",
  "Zara", "Amir", "Bella", "Carlos", "Devi",
];

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="WelcomeVideo"
        component={WelcomeVideo}
        durationInFrames={150}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{
          guestName: "Guest",
          bgColor: "#1a1a2e",
          accentColor: "#e94560",
        }}
      />
      {GUEST_NAMES.map((name) => (
        <Composition
          key={name}
          id={`Welcome-${name}`}
          component={WelcomeVideo}
          durationInFrames={150}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{
            guestName: name,
            bgColor: "#1a1a2e",
            accentColor: "#e94560",
          }}
        />
      ))}
    </>
  );
};
