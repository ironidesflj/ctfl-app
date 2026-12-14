/* Synapse · data/releases.ts — versão do app + notas de release.
   Uma única fonte de verdade para o splash de atualização, o modal de
   notas de versão e a copy "o que há de novo". A versão viaja em
   synapse.ver.v1 (marcada como vista quando o usuário fecha as notas). */

export const APP_VERSION = "4.3.1";

export interface ReleaseCopy {
  eyebrow: string;
  title: string;
  intro: string;
  items: string[];
  cta: string;
  close: string;
}

export const CURRENT_RELEASE: {
  version: string;
  significant: boolean;
  pt: ReleaseCopy;
  en: ReleaseCopy;
} = {
  version: APP_VERSION,
  significant: true,
  pt: {
    eyebrow: "Novidades da versão",
    title: "Correção da nota dos simulados",
    intro:
      "A versão 4.3.1 corrige um erro que podia contar acertos como erros e erros como acertos após embaralhar as alternativas.",
    items: [
      "A correção vale para simulados oficiais, personalizados e treino das erradas nas cinco certificações.",
      "O histórico foi preservado. As notas antigas podem estar incorretas e não podem ser recalculadas com os dados salvos. Faça um novo simulado para medir seu desempenho.",
    ],
    cta: "Entendi",
    close: "Fechar novidades",
  },
  en: {
    eyebrow: "What's new in",
    title: "Mock exam scoring fix",
    intro:
      "Version 4.3.1 fixes a scoring error that could mark correct answers as wrong and wrong answers as correct after shuffling.",
    items: [
      "This applies to official and custom mock exams and practice sessions across all five certifications.",
      "Your history is preserved. Previous scores may be inaccurate and cannot be recalculated from the saved data. Take a new mock exam to assess your performance.",
    ],
    cta: "Got it",
    close: "Close release notes",
  },
};

export function releaseCopy(lang: "pt" | "en"): ReleaseCopy {
  return lang === "en" ? CURRENT_RELEASE.en : CURRENT_RELEASE.pt;
}
