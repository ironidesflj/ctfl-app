import { describe, expect, it } from "vitest";
import { CERTS, BANK_META } from "../data/certs";
import { examVerdict } from "./Simulado";

const banks = import.meta.glob("../data/banks/*-exam.json", { eager: true, import: "default" });
function permutations(items) {
  if (!items.length) return [[]];
  return items.flatMap((n) =>
    permutations(items.filter((x) => x !== n)).map((rest) => [n, ...rest])
  );
}
const orders = permutations([0, 1, 2, 3]);

describe("Simulado · invariância do veredito ao embaralhamento", () => {
  it.each(Object.keys(BANK_META.perCert))(
    "%s · testa cada opção em todas as ordens e em branco",
    (cert) => {
      const qs = Object.values(banks[`../data/banks/${cert}-exam.json`]).flat();
      const rules = CERTS[cert].exam;
      expect(qs.length).toBe(BANK_META.perCert[cert].exam);
      for (const q of qs) {
        expect(q.options.pt).toHaveLength(4);
        expect(q.options.en).toHaveLength(4);
        expect([0, 1, 2, 3]).toContain(q.answer);
        const points = rules.scoring === "points" ? Math.max(1, q.k - 1) : 1;
        for (const order of orders) {
          const right = order.indexOf(q.answer);
          for (const pos of [0, 1, 2, 3, null]) {
            const v = examVerdict(
              { qs: [q], optOrder: [order], answers: [pos], custom: true },
              rules
            );
            const expected = Number(pos === right);
            if (
              v.score !== expected ||
              v.points !== expected * points ||
              v.pct !== 100 * expected ||
              v.passed !== Boolean(expected)
            ) {
              throw new Error(`${q.id} ordem ${order} posição ${pos} · ${JSON.stringify(v)}`);
            }
          }
        }
      }
    }
  );
});
