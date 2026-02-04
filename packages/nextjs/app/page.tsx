"use client";

import { useState } from "react";
import { MagnifyingGlassIcon, ShareIcon, ArrowLeftIcon } from "@heroicons/react/24/outline";
import { useMiniapp } from "~~/components/MiniappProvider";

interface UserData {
  fid: number;
  username: string;
  displayName: string;
  pfpUrl: string;
  score: number;
}

export default function Home() {
  const [input, setInput] = useState("");
  const [userData, setUserData] = useState<UserData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { composeCast, isMiniApp } = useMiniapp();

  const getScoreColor = (score: number) => {
    if (score >= 0.8) return "text-success";
    if (score >= 0.6) return "text-info";
    if (score >= 0.4) return "text-warning";
    return "text-error";
  };

  const getScoreLabel = (score: number) => {
    if (score >= 0.8) return "Excellent";
    if (score >= 0.6) return "Good";
    if (score >= 0.4) return "Average";
    return "Building";
  };

  const handleSearch = async () => {
    if (!input.trim()) return;

    setLoading(true);
    setError("");

    try {
      const fid = parseInt(input);
      const body = isNaN(fid) ? { username: input.trim() } : { fid };

      const response = await fetch("/api/neynar-score", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "Failed to fetch user");
      }

      const data = await response.json();
      setUserData(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const handleShare = () => {
    if (!userData) return;

    const ogUrl = `${process.env.NEXT_PUBLIC_URL}/api/og?username=${encodeURIComponent(userData.username)}&score=${userData.score}&pfpUrl=${encodeURIComponent(userData.pfpUrl)}`;
    const text = `Check out my Neynar Score: ${userData.score.toFixed(2)} (${getScoreLabel(userData.score)})\n\nWhat's your score? 👇`;

    composeCast({
      text,
      embeds: [ogUrl],
    });
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleSearch();
  };

  if (userData) {
    return (
      <div className="flex flex-col min-h-screen bg-base-100">
        {/* Result View */}
        <div className="flex-1 flex flex-col items-center justify-center px-6 py-8">
          {/* Back Button */}
          <button
            onClick={() => setUserData(null)}
            className="absolute top-4 left-4 btn btn-ghost btn-circle"
          >
            <ArrowLeftIcon className="h-6 w-6" />
          </button>

          {/* User Card */}
          <div className="card bg-base-200 shadow-xl w-full max-w-sm">
            <div className="card-body items-center text-center">
              {/* PFP */}
              <div className="relative">
                <img
                  src={userData.pfpUrl}
                  alt={userData.username}
                  className="w-24 h-24 rounded-full ring-4 ring-primary shadow-lg"
                />
                <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-base-100 rounded-full flex items-center justify-center text-lg">
                  {userData.score >= 0.8 && "🟢"}
                  {userData.score >= 0.6 && userData.score < 0.8 && "🔵"}
                  {userData.score >= 0.4 && userData.score < 0.6 && "🟡"}
                  {userData.score < 0.4 && "🔴"}
                </div>
              </div>

              {/* Username */}
              <h2 className="text-2xl font-bold mt-4">{userData.displayName}</h2>
              <p className="text-base-content/60">@{userData.username}</p>
              <p className="text-sm text-base-content/40">FID: {userData.fid}</p>

              {/* Divider */}
              <div className="divider"></div>

              {/* Score */}
              <div className="text-center">
                <p className="text-sm text-base-content/60 uppercase tracking-wide">Neynar Score</p>
                <p className={`text-6xl font-bold my-2 ${getScoreColor(userData.score)}`}>
                  {userData.score.toFixed(2)}
                </p>
                <p className={`text-lg font-medium ${getScoreColor(userData.score)}`}>
                  {getScoreLabel(userData.score)}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Share Button */}
        <div className="sticky bottom-0 p-4 bg-base-100 border-t border-base-300">
          <button onClick={handleShare} className="btn btn-primary w-full gap-2">
            <ShareIcon className="h-5 w-5" />
            Share Score
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-base-100 px-6 py-8">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="flex items-center justify-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary"></div>
          <h1 className="text-3xl font-bold">NeynarScore</h1>
        </div>
        <p className="text-base-content/60">Check any Farcaster user&apos;s reputation score</p>
      </div>

      {/* Search */}
      <div className="card bg-base-200 shadow-lg">
        <div className="card-body">
          <div className="form-control">
            <label className="label">
              <span className="label-text">Enter username or FID</span>
            </label>
            <div className="join w-full">
              <input
                type="text"
                placeholder="e.g. dwr.eth or 3"
                className="input input-bordered join-item w-full text-base"
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyPress={handleKeyPress}
                disabled={loading}
              />
              <button
                onClick={handleSearch}
                disabled={loading || !input.trim()}
                className="btn btn-primary join-item"
              >
                {loading ? (
                  <span className="loading loading-spinner loading-sm" />
                ) : (
                  <MagnifyingGlassIcon className="h-5 w-5" />
                )}
              </button>
            </div>
          </div>

          {error && (
            <div className="alert alert-error mt-4">
              <span>{error}</span>
            </div>
          )}
        </div>
      </div>

      {/* Info */}
      <div className="mt-8 text-center text-sm text-base-content/40">
        <p>Neynar Score measures reputation across the Farcaster network</p>
        <div className="flex justify-center gap-4 mt-4">
          <div className="flex items-center gap-1">
            <span>🟢</span>
            <span>0.8-1.0</span>
          </div>
          <div className="flex items-center gap-1">
            <span>🔵</span>
            <span>0.6-0.8</span>
          </div>
          <div className="flex items-center gap-1">
            <span>🟡</span>
            <span>0.4-0.6</span>
          </div>
          <div className="flex items-center gap-1">
            <span>🔴</span>
            <span>0-0.4</span>
          </div>
        </div>
      </div>
    </div>
  );
}
