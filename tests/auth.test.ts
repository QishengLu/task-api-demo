import { login, validateToken, logout, isAdmin } from "../src/auth";

describe("auth", () => {
  it("login returns a token for a valid user", () => {
    const token = login("alice");
    expect(token).toBeTruthy();
    expect(token).toContain("tok_");
  });

  it("login returns null for an unknown user", () => {
    expect(login("nobody")).toBeNull();
  });

  it("validateToken accepts a valid token", () => {
    const token = login("bob")!;
    const result = validateToken(token);
    expect(result.valid).toBe(true);
  });

  // 🐛 This test EXPOSES Bug #2 — crashes on empty string
  it("validateToken rejects an empty token gracefully", () => {
    expect(() => validateToken("")).not.toThrow();
    const result = validateToken("");
    expect(result.valid).toBe(false);
  });

  it("isAdmin returns true for admin user", () => {
    const token = login("alice")!;
    expect(isAdmin(token)).toBe(true);
  });

  it("isAdmin returns false for member user", () => {
    const token = login("bob")!;
    expect(isAdmin(token)).toBe(false);
  });

  it("logout removes the token", () => {
    const token = login("alice")!;
    expect(logout(token)).toBe(true);
    expect(logout(token)).toBe(false); // already removed
  });
});
