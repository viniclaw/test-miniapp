import { describe, it, expect, vi, beforeEach } from "vitest";
import { POST } from "./route";

// Mock fetch globally
const mockFetch = vi.fn();
global.fetch = mockFetch;

describe("/api/neynar-score", () => {
  beforeEach(() => {
    mockFetch.mockClear();
    process.env.NEYNAR_API_KEY = "test-api-key";
  });

  it("should return error if neither username nor fid provided", async () => {
    const request = new Request("http://localhost/api/neynar-score", {
      method: "POST",
      body: JSON.stringify({}),
    });

    const response = await POST(request);
    const data = await response.json();

    expect(response.status).toBe(400);
    expect(data.error).toBe("Username or FID required");
  });

  it("should fetch user by FID", async () => {
    const mockUser = {
      fid: 123,
      username: "testuser",
      display_name: "Test User",
      pfp_url: "https://example.com/pfp.jpg",
      score: 0.85,
    };

    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ users: [mockUser] }),
    });

    const request = new Request("http://localhost/api/neynar-score", {
      method: "POST",
      body: JSON.stringify({ fid: 123 }),
    });

    const response = await POST(request);
    const data = await response.json();

    expect(response.status).toBe(200);
    expect(data.fid).toBe(123);
    expect(data.username).toBe("testuser");
    expect(data.score).toBe(0.85);
  });

  it("should fetch user by username", async () => {
    const mockUser = {
      fid: 456,
      username: "dwr",
      display_name: "Dan Romero",
      pfp_url: "https://example.com/dwr.jpg",
      score: 0.95,
    };

    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ users: [mockUser] }),
    });

    const request = new Request("http://localhost/api/neynar-score", {
      method: "POST",
      body: JSON.stringify({ username: "dwr" }),
    });

    const response = await POST(request);
    const data = await response.json();

    expect(response.status).toBe(200);
    expect(data.username).toBe("dwr");
    expect(data.score).toBe(0.95);
  });

  it("should return 404 if user not found", async () => {
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ users: [] }),
    });

    const request = new Request("http://localhost/api/neynar-score", {
      method: "POST",
      body: JSON.stringify({ username: "nonexistent" }),
    });

    const response = await POST(request);
    const data = await response.json();

    expect(response.status).toBe(404);
    expect(data.error).toBe("User not found");
  });

  it("should return 500 if API key not configured", async () => {
    delete process.env.NEYNAR_API_KEY;

    const request = new Request("http://localhost/api/neynar-score", {
      method: "POST",
      body: JSON.stringify({ fid: 123 }),
    });

    const response = await POST(request);
    const data = await response.json();

    expect(response.status).toBe(500);
    expect(data.error).toBe("API key not configured");
  });
});
