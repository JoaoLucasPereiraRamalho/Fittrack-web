import { describe, expect, it } from "vitest";
import {
  builderReducer,
  endsOnFor,
  fromView,
  MAX_SESSIONS,
  toBody,
  weeksBetween,
} from "@/features/prescription/builder/state";
import { validateBuilder } from "@/features/prescription/builder/validate";
import { view } from "./view-fixture";

describe("estado do construtor", () => {
  it("semanas ↔ datas: 8 semanas a partir de 23/11 terminam em 17/01", () => {
    expect(endsOnFor("2026-11-23", "8")).toBe("2027-01-17");
    expect(weeksBetween("2026-11-23", "2027-01-17")).toBe("8");
    expect(endsOnFor("", "8")).toBeNull();
  });

  it("ida e volta: o corpo do PUT tem a ordem da lista e a versão lida", () => {
    const state = fromView(view());
    const body = toBody(state, 3);

    expect(body).toMatchObject({
      version: 3,
      name: "Hipertrofia ABC",
      endsOn: "2027-01-17",
      sessions: [
        {
          name: "Treino A",
          order: 1,
          items: [{ exerciseId: "e1", order: 1, sets: 4, cadence: "2010" }],
        },
      ],
    });
  });

  it("adiciona sessões com letras até 7 e remove pela chave", () => {
    let state = fromView(view());
    for (let i = 0; i < 8; i++) state = builderReducer(state, { type: "addSession" });

    expect(state.sessions).toHaveLength(MAX_SESSIONS);
    expect(state.sessions[1]?.name).toBe("Treino B");
    const removed = builderReducer(state, {
      type: "removeSession",
      sessionKey: state.sessions[0]!.key,
    });
    expect(removed.sessions).toHaveLength(MAX_SESSIONS - 1);
  });

  it("validação local espelha a API e separa o que só impede ativar", () => {
    let state = fromView(view());
    state = builderReducer(state, { type: "addSession" });
    state = builderReducer(state, { type: "set", field: "weeks", value: "60" });

    expect(validateBuilder(state)).toEqual([
      expect.objectContaining({ field: "endsOn", activationOnly: false }),
      expect.objectContaining({ field: "sessions[1].items", activationOnly: true }),
    ]);
  });
});
