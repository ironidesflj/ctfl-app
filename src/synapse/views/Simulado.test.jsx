import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import ctflExam from "../data/banks/ctfl-exam.json";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import App from "../../App.jsx";
import ctAiExam from "../data/banks/ct-ai-exam.json";
import ctalAtExam from "../data/banks/ctal-at-exam.json";
import { APP_VERSION } from "../data/releases";

/**
 * Cobertura do fluxo de simulado na view viva `src/synapse/views/Simulado.tsx`.
 *
 * Por que este arquivo existe: os testes `src/components/Quiz*.test.jsx`
 * exercitam o componente legado `src/components/Quiz.jsx` (não importado por
 * nenhuma rota da casca 4.1). O simulado que o usuário vê (view em
 * `src/synapse/views`) só tinha cobertura de componente E2E (Playwright).
 * Estes dois cenários rodam no vitest, sem browser:
 *
 * 1. prova oficial CTFL — inicia (40 questões), responde, finaliza pelo
 *    último item da grade e grava o resultado no histórico;
 * 2. rascunho (P0) — resposta gravada em `synapse.examdraft.v1` sobrevive à
 *    remontagem do app, e o banner "Retomar" restaura a prova;
 * 3. regressão do P1 — finalizar/descartar removem também a chave
 *    `synapse.examDraft.v1.{cert}`, então o banner não reaparece.
 */

function openQuizRoute() {
  window.history.replaceState(null, "", "/?tab=simulado");
}

function quizEl(container) {
  return container.querySelector('[data-od-id="simulado-prova"]');
}

function optionInputs(container) {
  return Array.from(container.querySelectorAll('fieldset.opts input[type="radio"]'));
}

async function startOfficialExam(container) {
  await waitFor(() =>
    expect(screen.getAllByRole("button", { name: /Começar simulado/i }).length).toBeGreaterThan(0)
  );
  fireEvent.click(screen.getAllByRole("button", { name: /Começar simulado/i })[0]);
  await waitFor(() => expect(quizEl(container)).not.toBeNull());
}

beforeEach(() => {
  window.history.replaceState(null, "", "/");
  localStorage.clear();
  localStorage.setItem("synapse.onboarding.v2", "1");
  localStorage.setItem("synapse.ver.v1", APP_VERSION);
});

afterEach(cleanup);

describe("Simulado · fluxo da view 4.1", () => {
  it("inicia a prova oficial, responde, finaliza e grava o resultado no histórico", async () => {
    openQuizRoute();
    const { container } = render(<App />);
    await startOfficialExam(container);

    // prova oficial CTFL: 40 questões, começa na 1
    expect(screen.getByText(/Questão 1 de 40/)).toBeInTheDocument();
    expect(optionInputs(container).length).toBeGreaterThan(1);
    fireEvent.click(optionInputs(container)[0]);
    await waitFor(() => expect(optionInputs(container)[0].checked).toBe(true));

    // grade → última questão → finalizar
    fireEvent.click(screen.getByRole("button", { name: /Ver grade/i }));
    const gridButtons = container.querySelectorAll(".sim-grid button");
    expect(gridButtons.length).toBe(40);
    fireEvent.click(gridButtons[gridButtons.length - 1]);
    fireEvent.click(await screen.findByRole("button", { name: /Finalizar simulado/i }));

    await waitFor(() =>
      expect(container.querySelector('[data-od-id="simulado-resultado"]')).not.toBeNull()
    );
    expect(container.querySelector(".sim-score").textContent).toContain("/40");
    const exams = JSON.parse(localStorage.getItem("synapse.exams.v1") || "{}");
    expect(exams.ctfl).toHaveLength(1);
    // o rascunho global é limpo ao finalizar
    expect(localStorage.getItem("synapse.examdraft.v1")).toBeNull();
  });

  it("rascunho: resposta sobrevive à remontagem e o banner retoma a prova", async () => {
    openQuizRoute();
    const first = render(<App />);
    await startOfficialExam(first.container);

    const chosen = 1;
    fireEvent.click(optionInputs(first.container)[chosen]);
    await waitFor(() => expect(optionInputs(first.container)[chosen].checked).toBe(true));

    // efeito de gravação do rascunho (roda após a resposta)
    await waitFor(() => {
      const draft = JSON.parse(localStorage.getItem("synapse.examdraft.v1") || "null");
      expect(draft?.answers?.filter((a) => a !== null).length).toBe(1);
    });

    cleanup(); // remonta o app do zero, como um reload
    openQuizRoute();
    const second = render(<App />);
    expect(await screen.findByText(/Você tem um simulado em andamento/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /^Retomar$/ }));

    await waitFor(() => expect(quizEl(second.container)).not.toBeNull());
    await waitFor(() => expect(optionInputs(second.container)[chosen].checked).toBe(true));
    expect(optionInputs(second.container).filter((input) => input.checked)).toHaveLength(1);
  });
});

/**
 * Regressão do P1 encontrado na verificação de QA (corrigido nesta branch):
 *
 * `saveExamDraft` grava o rascunho na chave global `synapse.examdraft.v1` E
 * em `synapse.examDraft.v1.${cert}` (store.tsx:263); as limpezas da view
 * precisam passar a cert — `clearExamDraft(state.cert)` em Simulado.tsx (ao
 * finalizar, ao descartar e no resume inválido) — senão a chave por cert
 * sobrevive e `loadExamDraft` (store.tsx:247) ressuscita o banner de retomada.
 */
describe("Simulado · limpeza do rascunho por cert (regressão P1)", () => {
  it("finalizar descarta o rascunho e a reabertura não oferece prova concluída", async () => {
    openQuizRoute();
    const { container } = render(<App />);
    await startOfficialExam(container);
    fireEvent.click(screen.getByRole("button", { name: /Ver grade/i }));
    const grid = container.querySelectorAll(".sim-grid button");
    fireEvent.click(grid[grid.length - 1]);
    fireEvent.click(await screen.findByRole("button", { name: /Finalizar simulado/i }));
    await waitFor(() =>
      expect(container.querySelector('[data-od-id="simulado-resultado"]')).not.toBeNull()
    );

    // o rascunho some nas duas chaves (global e por cert)
    expect(localStorage.getItem("synapse.examdraft.v1")).toBeNull();
    expect(localStorage.getItem("synapse.examDraft.v1.ctfl")).toBeNull();

    // reabrir não oferece retomada de prova concluída e permite reiniciar
    cleanup();
    openQuizRoute();
    const reopened = render(<App />);
    await screen.findByText(/Treine como no dia da prova/i);
    expect(document.querySelector(".sim-draft")).toBeNull();
    fireEvent.click(screen.getAllByRole("button", { name: /Começar simulado/i })[0]);
    await waitFor(() => expect(quizEl(reopened.container)).not.toBeNull());
  });

  it("descartar remove o rascunho (global e por cert) e o banner", async () => {
    openQuizRoute();
    const first = render(<App />);
    await startOfficialExam(first.container);
    fireEvent.click(optionInputs(first.container)[1]);
    await waitFor(() => {
      const draft = JSON.parse(localStorage.getItem("synapse.examdraft.v1") || "null");
      expect(draft?.answers?.filter((a) => a !== null).length).toBe(1);
    });

    cleanup();
    openQuizRoute();
    render(<App />);
    await screen.findByText(/Você tem um simulado em andamento/i);
    fireEvent.click(screen.getByRole("button", { name: /Descartar/i }));

    await waitFor(() => expect(document.querySelector(".sim-draft")).toBeNull());
    expect(localStorage.getItem("synapse.examdraft.v1")).toBeNull();
    expect(localStorage.getItem("synapse.examDraft.v1.ctfl")).toBeNull();
  });

  it("CT-AI v2.0: simulado oficial sorteia 40 questões estratificadas (36 K2 + 4 K3 = 44 pts, corte 29)", async () => {
    localStorage.setItem("synapse.cert.v1", "ct-ai");
    openQuizRoute();
    const { container } = render(<App />);

    await screen.findByText(
      /40 questões em 60 minutos, pontuação ponderada por K-level \(K2=1 · K3=2\)/i
    );

    await startOfficialExam(container);
    expect(screen.getByText(/Questão 1 de 40/)).toBeInTheDocument();

    const draft = JSON.parse(localStorage.getItem("synapse.examdraft.v1") || "null");
    expect(draft).not.toBeNull();
    expect(draft.cert).toBe("ct-ai");
    expect(draft.custom).toBe(false);
    expect(draft.questionIds).toHaveLength(40);
    expect(new Set(draft.questionIds).size).toBe(40);

    const byId = new Map(
      Object.values(ctAiExam)
        .flat()
        .map((q) => [q.id, q])
    );
    const totalPts = draft.questionIds.reduce((sum, id) => {
      const q = byId.get(id);
      return sum + (q?.k === 3 ? 2 : 1);
    }, 0);
    expect(totalPts).toBe(44);
  });

  it("CTAL-AT v2.0: simulado oficial sorteia 40 questões estratificadas (31 K2 + 6 K3 + 3 K4 = 52 pts, corte 34)", async () => {
    localStorage.setItem("synapse.cert.v1", "ctal-at");
    openQuizRoute();
    const { container } = render(<App />);

    await screen.findByText(
      /40 questões em 90 minutos, pontuação ponderada por K-level \(K2=1 · K3=2 · K4=3\)/i
    );

    await startOfficialExam(container);
    expect(screen.getByText(/Questão 1 de 40/)).toBeInTheDocument();

    const draft = JSON.parse(localStorage.getItem("synapse.examdraft.v1") || "null");
    expect(draft).not.toBeNull();
    expect(draft.cert).toBe("ctal-at");
    expect(draft.custom).toBe(false);
    expect(draft.questionIds).toHaveLength(40);
    expect(new Set(draft.questionIds).size).toBe(40);

    const byId = new Map(
      Object.values(ctalAtExam)
        .flat()
        .map((q) => [q.id, q])
    );
    const ptsForK = { 1: 1, 2: 1, 3: 2, 4: 3 };
    const totalPts = draft.questionIds.reduce((sum, id) => {
      const q = byId.get(id);
      return sum + (ptsForK[q?.k] || 1);
    }, 0);
    expect(totalPts).toBe(52);
  });
});

// Reprodução controlada de 13/12 com seis questões de controle do mesmo capítulo.
const reportedIds = ["ch1-12", "ch1-73", "ch1-60", "ch1-18"];
const chapter = new Map(ctflExam["1"].map((q) => [q.id, q]));
async function resumeAtEnd(questionIds, optOrder, answers) {
  localStorage.setItem(
    "synapse.examdraft.v1",
    JSON.stringify({
      cert: "ctfl",
      questionIds,
      optOrder,
      answers,
      custom: true,
      timeLeft: 600,
      idx: questionIds.length - 1,
      savedAt: Date.now(),
    })
  );
  openQuizRoute();
  const { container } = render(<App />);
  fireEvent.click(await screen.findByRole("button", { name: /^Retomar$/ }));
  fireEvent.click(await screen.findByRole("button", { name: /Finalizar simulado/i }));
  await waitFor(() => expect(container.querySelector(".sim-score")).not.toBeNull());
  return container;
}

it("corrige a prova personalizada restaurada pela identidade e treina só os erros reais", async () => {
  const ids = [
    "ch1-02",
    "ch1-06",
    "ch1-12",
    "ch1-24",
    "ch1-28",
    "ch1-73",
    "ch1-60",
    "ch1-29",
    "ch1-39",
    "ch1-18",
  ];
  const orders = ids.map((id) => (reportedIds.includes(id) ? [1, 2, 3, 0] : [0, 1, 2, 3]));
  const answers = ids.map(
    (id, i) => (orders[i].indexOf(chapter.get(id).answer) + Number(i === 0 || i === 7)) % 4
  );
  const container = await resumeAtEnd(ids, orders, answers);
  expect(container.querySelector(".sim-score").textContent).toContain("8/10 · 80%");
  expect(container.querySelector(".sim-verdict.ok")).not.toBeNull();
  expect(JSON.parse(localStorage.getItem("synapse.exams.v1")).ctfl[0]).toMatchObject({
    pct: 80,
    passed: true,
    wrongIds: [ids[0], ids[7]],
  });
  fireEvent.click(screen.getByRole("button", { name: /Revisar prova/i }));
  expect(container.querySelectorAll(".sim-review-item")).toHaveLength(2);
  expect(screen.getByRole("button", { name: /Treinar as 2 erradas/i })).toBeVisible();
});

it("rejeita falso acerto e confere a opção reembaralhada no treino", async () => {
  const q = chapter.get("ch1-12");
  const container = await resumeAtEnd([q.id], [[1, 2, 3, 0]], [q.answer]);
  expect(container.querySelector(".sim-score").textContent).toContain("0/1");
  const rng = vi.spyOn(Math, "random").mockReturnValue(0);
  try {
    fireEvent.click(screen.getByRole("button", { name: /Treinar as 1 erradas/i }));
    const index = Array.from(container.querySelectorAll(".opt-text")).findIndex(
      (el) => el.textContent === q.options.pt[q.answer]
    );
    expect(index).not.toBe(q.answer);
    fireEvent.click(optionInputs(container)[index]);
    expect(container.querySelector(".feedback").dataset.result).toBe("ok");
    expect(container.querySelector(".opt.is-correct input").checked).toBe(true);
  } finally {
    rng.mockRestore();
  }
});

it("mantém as respostas alinhadas ao pular ID ausente e deixa ordem inválida em branco", async () => {
  const container = await resumeAtEnd(
    ["ausente", "ch1-12", "ch1-18"],
    [
      [0, 1, 2, 3],
      [1, 2, 3, 0],
      [3, 3, 1, 0],
    ],
    [0, 1, 0]
  );
  expect(container.querySelector(".sim-score").textContent).toContain("1/2");
  expect(JSON.parse(localStorage.getItem("synapse.exams.v1")).ctfl[0].wrongIds).toEqual(["ch1-18"]);
});
