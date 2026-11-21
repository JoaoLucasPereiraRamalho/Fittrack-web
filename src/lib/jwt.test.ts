import { describe, expect, it } from "vitest";
import { readAccessTokenClaims } from "@/lib/jwt";

const encode = (value: object) =>
  btoa(JSON.stringify(value))
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");

describe("readAccessTokenClaims", () => {
  it("lê sub, role e exp do payload", () => {
    const token = `h.${encode({ sub: "u-1", role: "TRAINER", exp: 100, sid: "s" })}.sig`;
    expect(readAccessTokenClaims(token)).toEqual({
      sub: "u-1",
      role: "TRAINER",
      exp: 100,
    });
  });

  it("devolve null para token malformado ou com papel desconhecido", () => {
    expect(readAccessTokenClaims("sem-pontos")).toBeNull();
    expect(readAccessTokenClaims("h.@@@.s")).toBeNull();
    expect(
      readAccessTokenClaims(`h.${encode({ sub: "u", role: "ADMIN", exp: 1 })}.s`),
    ).toBeNull();
  });
});
