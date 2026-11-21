/** Access token de teste no formato da API (só o payload importa para a web). */
export function fakeAccessToken(
  claims: { sub?: string; role?: "TRAINER" | "STUDENT"; exp?: number } = {},
): string {
  const payload = {
    sub: "trainer-1",
    role: "TRAINER",
    exp: 4_102_444_800,
    sid: "s-1",
    ...claims,
  };
  const encoded = btoa(JSON.stringify(payload))
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
  return `eyJhbGciOiJFZERTQSJ9.${encoded}.assinatura`;
}

export function jsonResponse(body: unknown, status = 200): Response {
  return new Response(status === 204 ? null : JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}
