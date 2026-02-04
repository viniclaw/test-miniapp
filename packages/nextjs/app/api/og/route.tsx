import { ImageResponse } from "next/og";
import { NextRequest } from "next/server";

export const runtime = "edge";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const username = searchParams.get("username") || "unknown";
    const score = parseFloat(searchParams.get("score") || "0");
    const pfpUrl = searchParams.get("pfpUrl") || "";

    // Score color
    let scoreColor = "#ef4444"; // red
    if (score >= 0.8) scoreColor = "#10b981"; // green
    else if (score >= 0.6) scoreColor = "#3b82f6"; // blue
    else if (score >= 0.4) scoreColor = "#f59e0b"; // amber

    return new ImageResponse(
      (
        <div
          style={{
            background: "linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #334155 100%)",
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "40px",
          }}
        >
          {/* Logo */}
          <div
            style={{
              position: "absolute",
              top: "40px",
              display: "flex",
              alignItems: "center",
              gap: "12px",
            }}
          >
            <div
              style={{
                width: "32px",
                height: "32px",
                borderRadius: "50%",
                background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
              }}
            />
            <span
              style={{
                fontSize: "24px",
                fontWeight: "bold",
                color: "#ffffff",
              }}
            >
              NeynarScore
            </span>
          </div>

          {/* User PFP */}
          {pfpUrl && (
            <img
              src={pfpUrl}
              alt=""
              style={{
                width: "160px",
                height: "160px",
                borderRadius: "50%",
                border: "4px solid #6366f1",
                marginBottom: "24px",
              }}
            />
          )}

          {/* Username */}
          <div
            style={{
              fontSize: "48px",
              fontWeight: "bold",
              color: "#ffffff",
              marginBottom: "16px",
            }}
          >
            @{username}
          </div>

          {/* Score Label */}
          <div
            style={{
              fontSize: "24px",
              color: "#94a3b8",
              marginBottom: "8px",
            }}
          >
            Neynar Score
          </div>

          {/* Score Value */}
          <div
            style={{
              fontSize: "96px",
              fontWeight: "bold",
              color: scoreColor,
              lineHeight: 1,
            }}
          >
            {score.toFixed(2)}
          </div>

          {/* Footer */}
          <div
            style={{
              position: "absolute",
              bottom: "40px",
              fontSize: "18px",
              color: "#64748b",
            }}
          >
            Check your score at neynarscore.vercel.app
          </div>
        </div>
      ),
      {
        width: 1200,
        height: 630,
      },
    );
  } catch {
    return new Response("Failed to generate image", { status: 500 });
  }
}
