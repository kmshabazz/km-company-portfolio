import { ImageResponse } from "next/og";

export const alt = "KM & Company: growth ecosystem for DTC brands and agencies";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
 return new ImageResponse(
  <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#111d2c", color: "#ffffff", padding: "72px 80px" }}>
   <div style={{ display: "flex", fontSize: 34, fontWeight: 800, letterSpacing: -2 }}>
    KM <span style={{ color: "#8499af", margin: "0 10px" }}>&amp;</span> COMPANY<span style={{ color: "#c1a681" }}>.</span>
   </div>
   <div style={{ display: "flex", flexDirection: "column" }}>
    <div style={{ display: "flex", fontSize: 82, lineHeight: 1.05, letterSpacing: -3 }}>Growth gets lost between</div>
    <div style={{ display: "flex", fontSize: 82, lineHeight: 1.05, letterSpacing: -3 }}>the pieces. <span style={{ color: "#c9a574", marginLeft: 20 }}>We connect them.</span></div>
   </div>
   <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", borderTop: "1px solid #34475b", paddingTop: 28, fontSize: 26, color: "#b6c5d5" }}>
    <span>Growth ecosystem for DTC brands and agencies</span>
    <span style={{ color: "#ffffff" }}>kmandcompany.com</span>
   </div>
  </div>,
  size,
 );
}
