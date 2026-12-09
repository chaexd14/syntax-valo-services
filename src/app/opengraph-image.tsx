import { ImageResponse } from "next/og";

export const alt = "Synntax Valorant services quotation builder";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const dynamic = "force-static";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#0F1923", color: "#F5F5F5", padding: "64px 72px", fontFamily: "sans-serif" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 28, fontWeight: 800, letterSpacing: 4 }}>
        <div style={{ width: 30, height: 30, background: "#FF4655", transform: "rotate(45deg)" }} />
        SYNNTAX
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ fontSize: 92, lineHeight: 0.92, fontWeight: 900, letterSpacing: -5 }}>YOUR NEXT RANK</div>
        <div style={{ fontSize: 92, lineHeight: 0.92, fontWeight: 900, letterSpacing: -5, color: "#FF4655" }}>STARTS HERE.</div>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22, color: "#94A3B8" }}>
        <span>Direct Valorant services</span><span>Configure · Save · Contact</span>
      </div>
    </div>,
    size,
  );
}
