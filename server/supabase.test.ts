import { describe, it, expect } from "vitest";

describe("Supabase environment variables", () => {
  it("VITE_SUPABASE_URL is set and valid", () => {
    const url = process.env.VITE_SUPABASE_URL;
    expect(url).toBeDefined();
    expect(url).toMatch(/^https:\/\/.+\.supabase\.co$/);
  });

  it("VITE_SUPABASE_ANON_KEY is set and is a JWT", () => {
    const key = process.env.VITE_SUPABASE_ANON_KEY;
    expect(key).toBeDefined();
    // JWT has 3 parts separated by dots
    const parts = key?.split(".");
    expect(parts?.length).toBe(3);
  });
});
