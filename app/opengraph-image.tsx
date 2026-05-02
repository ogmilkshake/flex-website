import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "FlexWelder Passport — Digital Welder Passport";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "80px",
          background: "#ffffff",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
          }}
        >
          <div
            style={{
              width: "56px",
              height: "56px",
              background: "#000",
              color: "#fff",
              fontSize: "32px",
              fontWeight: 800,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: "12px",
            }}
          >
            F
          </div>
          <div
            style={{
              fontSize: "28px",
              fontWeight: 700,
              letterSpacing: "0.04em",
              color: "#000",
            }}
          >
            FLEXWELDER.COM
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
          <div
            style={{
              fontSize: "84px",
              fontWeight: 800,
              lineHeight: 1.0,
              letterSpacing: "-0.02em",
              color: "#000",
              maxWidth: "1000px",
            }}
          >
            FlexWelder Passport
          </div>
          <div
            style={{
              fontSize: "36px",
              fontWeight: 500,
              lineHeight: 1.2,
              color: "#4b4b4b",
              maxWidth: "1000px",
            }}
          >
            Digital welder passport — certificates, portfolio &amp; qualifications in one place.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            fontSize: "22px",
            color: "#4b4b4b",
          }}
        >
          <div style={{ display: "flex", gap: "32px" }}>
            <span>iOS</span>
            <span>Android</span>
            <span>20 languages</span>
          </div>
          <div style={{ fontWeight: 600, color: "#000" }}>flexwelder.com</div>
        </div>
      </div>
    ),
    { ...size },
  );
}
