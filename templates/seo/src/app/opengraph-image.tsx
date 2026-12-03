import { ImageResponse } from "next/og";

import { siteConfig } from "@/config/site-config";

export const alt = siteConfig.name;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// O ImageResponse não lê CSS nem os tokens do tema: estilo e cor precisam ser literais.
export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        alignItems: "center",
        justifyContent: "center",
        background: "#000",
        color: "#fff",
        fontSize: 72,
      }}
    >
      {siteConfig.name}
    </div>,
    size,
  );
}
