import fs from "fs";
import path from "path";
import { ImageResponse } from "next/og";
import { CAMPAIGN_CONFIG } from "@/config/campaign";
import { getStats } from "@/lib/db";

const archivoSemiBold = fs.readFileSync(
  path.join(process.cwd(), "src/app/fonts/Archivo-SemiBold.ttf")
);
const archivoBlack = fs.readFileSync(
  path.join(process.cwd(), "src/app/fonts/Archivo-Black.ttf")
);

export const dynamic = "force-dynamic";

export const alt = "Stay with ChinaSCC — An Open Letter to ISC & HPCAC";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default async function OpenGraphImage() {
  let totalCount = 0;
  try {
    const stats = await getStats(CAMPAIGN_CONFIG.organizationTotalHeadcount);
    totalCount = stats.total;
  } catch {
    totalCount = 0;
  }

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0d0d10",
          color: "#ffffff",
          padding: "52px 64px",
          fontFamily: "Archivo",
          borderTop: "12px solid #ffcc00",
        }}
      >
        {/* Top Row: Monogram + Kicker */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div
              style={{
                width: 50,
                height: 50,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "#1f1e22",
                border: "2.5px solid #ffcc00",
                borderRadius: 8,
                color: "#ffcc00",
                fontSize: 22,
                fontWeight: 900,
              }}
            >
              SC
            </div>
            <div
              style={{
                display: "flex",
                fontSize: 28,
                fontWeight: 900,
                letterSpacing: "-0.02em",
              }}
            >
              <span>Stay with&nbsp;</span>
              <span style={{ color: "#ffcc00" }}>ChinaSCC</span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              padding: "10px 18px",
              border: "1.5px solid rgba(255, 204, 0, 0.55)",
              background: "rgba(255, 204, 0, 0.14)",
              color: "#ffcc00",
              fontSize: 18,
              fontWeight: 800,
              letterSpacing: "0.08em",
              borderRadius: 4,
            }}
          >
            OPEN LETTER · ISC27_SCC
          </div>
        </div>

        {/* Middle Row: Left Headline + Right Live Counter */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 44,
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 20,
              flex: 1,
            }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                fontSize: 54,
                fontWeight: 900,
                lineHeight: 1.08,
                letterSpacing: "-0.03em",
              }}
            >
              <span>Reinstate</span>
              <span style={{ color: "#ffcc00" }}>Mainland China SCC Teams</span>
            </div>
            <div
              style={{
                fontSize: 23,
                fontWeight: 600,
                color: "#cbc9d4",
                lineHeight: 1.42,
              }}
            >
              Reinstate the silently removed Mainland China teams pending a
              transparent review and clear rule-based justification, and
              guarantee a fair, non-discriminatory environment for all student
              participants.
            </div>
          </div>

          {/* Right Live Signature Count Card */}
          <div
            style={{
              width: 280,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              background: "#16161b",
              border: "2px solid rgba(255, 204, 0, 0.65)",
              borderRadius: 10,
              padding: "32px 24px",
              gap: 10,
            }}
          >
            <div
              style={{
                fontSize: 16,
                fontWeight: 800,
                color: "#ffcc00",
                letterSpacing: "0.14em",
              }}
            >
              LIVE SIGNATURES
            </div>
            <div
              style={{
                fontSize: 88,
                fontWeight: 900,
                lineHeight: 1,
                color: "#ffffff",
                letterSpacing: "-0.03em",
              }}
            >
              {totalCount.toLocaleString("en-US")}
            </div>
            <div
              style={{
                fontSize: 18,
                fontWeight: 700,
                color: "#a7a5b3",
              }}
            >
              Signatories &amp; Counting
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255, 255, 255, 0.16)",
            paddingTop: 22,
            fontSize: 22,
            fontWeight: 700,
            color: "#a7a5b3",
          }}
        >
          <span>Supercomputing and science belong to all humanity · staywithchinascc.org</span>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "10px 22px",
              background: "#ffcc00",
              color: "#121216",
              fontSize: 20,
              fontWeight: 900,
              borderRadius: 6,
            }}
          >
            SIGN THE OPEN LETTER →
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        {
          name: "Archivo",
          data: archivoSemiBold,
          weight: 600,
          style: "normal",
        },
        {
          name: "Archivo",
          data: archivoBlack,
          weight: 900,
          style: "normal",
        },
      ],
    }
  );
}
