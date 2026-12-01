import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** Home-screen icon: the site mark, full bleed (iOS rounds the corners). */
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "linear-gradient(180deg, #a99bff, #5b46d6)" }}>
        <svg width="132" height="132" viewBox="0 0 64 64">
          <path d="M18 45.5V23l14 15 14-15v22.5" fill="none" stroke="#1d1352" strokeOpacity=".35" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M18 44V21.5l14 15 14-15V44" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    ),
    size,
  );
}
