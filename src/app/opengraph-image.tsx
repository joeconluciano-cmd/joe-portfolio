import { ImageResponse } from "next/og";
import { hero, site } from "@/data/content";

// Generated once at build time: the preview shown when the site link is
// shared on LinkedIn, Facebook, Messenger, X, etc.
export const alt = `${site.name}: ${hero.roles.join(", ")}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Deterministic "random" so the image is identical on every build.
function seeded(n: number) {
  const x = Math.sin(n * 9301 + 49297) * 233280;
  return x - Math.floor(x);
}

export default function OpengraphImage() {
  const stars = Array.from({ length: 70 }, (_, i) => ({
    left: seeded(i) * 1200,
    top: seeded(i + 100) * 630,
    size: 1 + seeded(i + 200) * 2.5,
    opacity: 0.3 + seeded(i + 300) * 0.7,
  }));

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "0 90px",
          background: "linear-gradient(180deg, #03050d 0%, #070b1f 55%, #0e1334 100%)",
          color: "#eef2ff",
          position: "relative",
        }}
      >
        {stars.map((s, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              left: s.left,
              top: s.top,
              width: s.size,
              height: s.size,
              borderRadius: 999,
              background: i % 9 === 0 ? "#f3d27a" : "#eef2ff",
              opacity: s.opacity,
            }}
          />
        ))}
        {/* Moon + glow */}
        <div
          style={{
            position: "absolute",
            right: -120,
            top: -160,
            width: 620,
            height: 620,
            borderRadius: 999,
            background: "radial-gradient(circle, rgba(201,216,255,0.28) 0%, rgba(201,216,255,0) 65%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: 150,
            top: 90,
            width: 70,
            height: 70,
            borderRadius: 999,
            background: "radial-gradient(circle at 35% 35%, #fafbff, #c4cfec)",
          }}
        />
        <div style={{ fontSize: 34, color: "#b3bddb" }}>Hi, I&apos;m</div>
        <div style={{ fontSize: 150, fontWeight: 800, letterSpacing: -6, lineHeight: 1 }}>{site.name}</div>
        <div style={{ fontSize: 40, color: "#a9c1ff", marginTop: 24 }}>{hero.roles.join("  ·  ")}</div>
      </div>
    ),
    size,
  );
}
