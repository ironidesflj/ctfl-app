"use client";
import { useEffect } from "react";
export function MetricsOption({ lang }: { lang: string }) {
  useEffect(() => {
    window.dispatchEvent(new Event("noos:settings"));
  }, [lang]);
  return (
    <section style={{ padding: "1rem 0", lineHeight: 1.6 }}>
      <h2>{lang === "pt" ? "Privacidade" : "Privacy"}</h2>
      <p>
        {lang === "pt"
          ? "Se você aceitar, o Cortex registra campanha de origem, acessos, cliques, sessões de estudo, início e fim de simulados, códigos das questões de estudo e acertos por até 35 dias. Usa um código aleatório por navegador, sem nome ou texto das respostas. Você pode desativar e apagar os dados aqui. Seu progresso não muda."
          : "If you opt in, Cortex records referral campaign, visits, clicks, study sessions, exam starts and finishes, study question IDs and correctness for up to 35 days. It uses a random browser ID without names or answer text. You can opt out and erase this data here. Your progress is unaffected."}
      </p>
      <button
        lang={lang}
        type="button"
        data-noos-metrics=""
        style={{
          marginTop: 12,
          padding: "8px 12px",
          border: "1px solid currentColor",
          borderRadius: 6,
        }}
      >
        {lang === "pt" ? "Métricas opcionais" : "Optional metrics"}
      </button>
    </section>
  );
}
