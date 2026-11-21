/** Claims do access token usados só para exibição; quem valida o token é a API. */
export interface AccessTokenClaims {
  sub: string;
  role: "TRAINER" | "STUDENT";
  exp: number;
}

/** Lê o payload sem verificar a assinatura. Nunca use para decidir permissão. */
export function readAccessTokenClaims(token: string): AccessTokenClaims | null {
  const payload = token.split(".")[1];
  if (!payload) return null;
  try {
    const json = atob(payload.replace(/-/g, "+").replace(/_/g, "/"));
    const claims: unknown = JSON.parse(json);
    if (
      typeof claims === "object" &&
      claims !== null &&
      "sub" in claims &&
      typeof claims.sub === "string" &&
      "role" in claims &&
      (claims.role === "TRAINER" || claims.role === "STUDENT") &&
      "exp" in claims &&
      typeof claims.exp === "number"
    ) {
      return { sub: claims.sub, role: claims.role, exp: claims.exp };
    }
    return null;
  } catch {
    return null;
  }
}
