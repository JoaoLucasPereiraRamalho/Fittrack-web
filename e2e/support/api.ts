import { expect, type APIRequestContext } from "@playwright/test";
import { randomUUID } from "node:crypto";

/**
 * O lado do aluno nos fluxos do painel: o aluno usa o app, então aqui ele age direto pela API
 * (cadastro pelo convite e envio de um treino feito, como a fila do app enviaria).
 */
export const apiUrl = (process.env.E2E_API_URL ?? "http://localhost:3000/v1").replace(
  /\/+$/,
  "",
);

export const PASSWORD = "Senha1234";

interface Envelope<T> {
  data: T;
}

async function dataOf<T>(response: Awaited<ReturnType<APIRequestContext["get"]>>) {
  expect(response.ok(), `${response.url()} → ${response.status()}`).toBe(true);
  return ((await response.json()) as Envelope<T>).data;
}

export async function login(request: APIRequestContext, email: string) {
  const data = await dataOf<{ accessToken: string }>(
    await request.post(`${apiUrl}/auth/login`, { data: { email, password: PASSWORD } }),
  );
  return data.accessToken;
}

export async function registerStudentByInvite(
  request: APIRequestContext,
  input: { name: string; email: string; inviteUrl: string },
) {
  const inviteToken = input.inviteUrl.split("/convite/")[1];
  expect(inviteToken, "link do convite sem token").toBeTruthy();
  const data = await dataOf<{ userId: string }>(
    await request.post(`${apiUrl}/auth/register/student`, {
      data: {
        name: input.name,
        email: input.email,
        password: PASSWORD,
        timezone: "America/Sao_Paulo",
        acceptedTerms: true,
        inviteToken,
      },
    }),
  );
  return data.userId;
}

/**
 * Treinador com um aluno vinculado e uma ficha ativa, tudo pela API: o ponto de partida das
 * telas que precisam de dados (auditoria de acessibilidade).
 */
export async function trainerWithActiveStudent(
  request: APIRequestContext,
  input: { trainerEmail: string; studentEmail: string; studentName: string },
) {
  await dataOf(
    await request.post(`${apiUrl}/auth/register/trainer`, {
      data: {
        name: "Carla Treinadora",
        email: input.trainerEmail,
        password: PASSWORD,
        timezone: "America/Sao_Paulo",
        cref: "123456-G/SP",
        acceptedTerms: true,
      },
    }),
  );
  const trainerToken = await login(request, input.trainerEmail);
  const headers = { Authorization: `Bearer ${trainerToken}` };
  const invite = await dataOf<{ url: string }>(
    await request.post(`${apiUrl}/invites`, { headers, data: {} }),
  );
  const studentId = await registerStudentByInvite(request, {
    name: input.studentName,
    email: input.studentEmail,
    inviteUrl: invite.url,
  });
  const exercises = await dataOf<{ id: string }[]>(
    await request.get(`${apiUrl}/exercises`, { headers, params: { search: "Supino" } }),
  );
  expect(exercises.length, "seed sem supino").toBeGreaterThan(0);
  const createMesocycle = async (name: string) =>
    dataOf<{ id: string }>(
      await request.post(`${apiUrl}/mesocycles`, {
        headers: { ...headers, "Idempotency-Key": randomUUID() },
        data: {
          studentId,
          name,
          sessions: [
            {
              name: "Treino A",
              order: 1,
              items: [
                {
                  exerciseId: exercises[0]!.id,
                  order: 1,
                  sets: 3,
                  repsMin: 8,
                  repsMax: 12,
                },
              ],
            },
          ],
        },
      }),
    );
  const active = await createMesocycle("Hipertrofia ABC");
  await dataOf(
    await request.post(`${apiUrl}/mesocycles/${active.id}/activate`, { headers }),
  );
  const draft = await createMesocycle("Próximo bloco");
  await pushFinishedWorkout(request, await login(request, input.studentEmail));
  return { studentId, draftId: draft.id };
}

interface ActiveMesocycle {
  sessions: {
    prescribedSessionId: string;
    items: { prescribedItemId: string; exerciseId: string; sets: number }[];
  }[];
}

/**
 * Treino da primeira sessão da ficha ativa: começou há uma hora, todas as séries prescritas e
 * terminou há cinco minutos (conta para a evolução e para a gamificação).
 */
export async function pushFinishedWorkout(request: APIRequestContext, token: string) {
  const headers = { Authorization: `Bearer ${token}`, "X-Client": "mobile" };
  const active = await dataOf<ActiveMesocycle>(
    await request.get(`${apiUrl}/me/mesocycle/active`, { headers }),
  );
  const session = active.sessions[0];
  expect(session, "ficha ativa sem sessão").toBeTruthy();
  const sessionId = randomUUID();
  const at = (minutesAgo: number) =>
    new Date(Date.now() - minutesAgo * 60_000).toISOString();

  const sets = session!.items.flatMap((item) =>
    Array.from({ length: item.sets }, (_, index) => index + 1).map((setNumber) => ({
      item,
      setNumber,
    })),
  );
  const mutations = [
    {
      clientMutationId: randomUUID(),
      type: "SESSION_START",
      occurredAt: at(60),
      payload: { sessionId, prescribedSessionId: session!.prescribedSessionId },
    },
    ...sets.map(({ item, setNumber }, index) => ({
      clientMutationId: randomUUID(),
      type: "SET_UPSERT",
      occurredAt: at(55 - index * 3),
      payload: {
        sessionId,
        setId: randomUUID(),
        prescribedItemId: item.prescribedItemId,
        exerciseId: item.exerciseId,
        setNumber,
        loadKg: 40 + setNumber * 2.5,
        reps: 10,
        actualRestSeconds: 90,
        isExtra: false,
        completedAt: at(55 - index * 3),
      },
    })),
    {
      clientMutationId: randomUUID(),
      type: "SESSION_FINISH",
      occurredAt: at(5),
      payload: { sessionId, rpe: 8 },
    },
  ];

  const result = await dataOf<{ results: { status: string }[] }>(
    await request.post(`${apiUrl}/sync/push`, {
      headers,
      data: { deviceId: randomUUID(), mutations },
    }),
  );
  expect(result.results.map((r) => r.status)).toEqual(mutations.map(() => "APPLIED"));
}
