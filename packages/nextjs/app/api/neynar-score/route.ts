import { NextRequest, NextResponse } from "next/server";

const NEYNAR_API_KEY = process.env.NEYNAR_API_KEY;

interface NeynarUser {
  fid: number;
  username: string;
  display_name: string;
  pfp_url: string;
  score?: number;
}

interface NeynarResponse {
  users?: NeynarUser[];
  user?: NeynarUser;
}

export async function POST(request: NextRequest) {
  try {
    const { username, fid } = await request.json();

    if (!username && !fid) {
      return NextResponse.json({ error: "Username or FID required" }, { status: 400 });
    }

    if (!NEYNAR_API_KEY) {
      return NextResponse.json({ error: "API key not configured" }, { status: 500 });
    }

    let user: NeynarUser | null = null;

    if (fid) {
      // Fetch by FID
      const response = await fetch(`https://api.neynar.com/v2/farcaster/user/bulk?fids=${fid}`, {
        headers: { "api_key": NEYNAR_API_KEY },
      });

      if (!response.ok) {
        return NextResponse.json({ error: "Failed to fetch user" }, { status: response.status });
      }

      const data: NeynarResponse = await response.json();
      user = data.users?.[0] || null;
    } else if (username) {
      // Fetch by username
      const response = await fetch(`https://api.neynar.com/v2/farcaster/user/search?q=${encodeURIComponent(username)}`, {
        headers: { "api_key": NEYNAR_API_KEY },
      });

      if (!response.ok) {
        return NextResponse.json({ error: "Failed to fetch user" }, { status: response.status });
      }

      const data: NeynarResponse = await response.json();
      // Find exact match
      user = data.users?.find(u => u.username.toLowerCase() === username.toLowerCase()) || data.users?.[0] || null;
    }

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    // Fetch detailed score info
    const scoreResponse = await fetch(`https://api.neynar.com/v2/farcaster/user/bulk?fids=${user.fid}`, {
      headers: { "api_key": NEYNAR_API_KEY },
    });

    if (scoreResponse.ok) {
      const scoreData: NeynarResponse = await scoreResponse.json();
      const detailedUser = scoreData.users?.[0];
      if (detailedUser) {
        user = { ...user, score: detailedUser.score || 0 };
      }
    }

    return NextResponse.json({
      fid: user.fid,
      username: user.username,
      displayName: user.display_name,
      pfpUrl: user.pfp_url,
      score: user.score || 0,
    });
  } catch {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
