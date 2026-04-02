import { AuthToken, User } from "./types";

// In-memory user store (demo only)
const users: User[] = [
  { id: "u1", username: "alice", role: "admin" },
  { id: "u2", username: "bob", role: "member" },
];

// Simulated token store
const tokens: Map<string, AuthToken> = new Map();

const TOKEN_LIFETIME_MS = 60 * 60 * 1000; // 1 hour

/**
 * Simulate login: create a token for the given username.
 */
export function login(username: string): string | null {
  const user = users.find((u) => u.username === username);
  if (!user) return null;

  const now = Date.now();
  const tokenId = `tok_${now}_${user.id}`;
  tokens.set(tokenId, {
    userId: user.id,
    role: user.role,
    issuedAt: now,
    expiresAt: now + TOKEN_LIFETIME_MS,
  });
  return tokenId;
}

/**
 * Validate a token and return the associated user info.
 *
 * BUG #2: When the `tokenId` parameter is an empty string "",
 * `tokens.get("")` returns undefined, but the code does NOT
 * check for undefined before accessing `.expiresAt`.
 * This causes: "Cannot read properties of undefined (reading 'expiresAt')"
 *
 * Additionally, the expiry comparison uses `>` instead of `>=`,
 * so a token is considered valid at the exact millisecond it expires.
 */
export function validateToken(
  tokenId: string
): { valid: true; userId: string; role: string } | { valid: false } {
  // ❌ Missing: if (!tokenId) return { valid: false };
  const token = tokens.get(tokenId);
  // ❌ Missing null check for `token`
  // ❌ Uses `>` instead of `>=` — off-by-one at expiry boundary
  if (token!.expiresAt > Date.now()) {
    return { valid: true, userId: token!.userId, role: token!.role };
  }
  return { valid: false };
}

/**
 * Check whether a user has admin privileges.
 */
export function isAdmin(tokenId: string): boolean {
  const result = validateToken(tokenId);
  return result.valid && result.role === "admin";
}

/**
 * Revoke a token (logout).
 */
export function logout(tokenId: string): boolean {
  return tokens.delete(tokenId);
}
