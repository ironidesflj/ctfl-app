import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import { AxonQuestionLink } from "./AxonQuestionLink";
import active from "../data/axon-live-ids.json";

it.each(["pt", "en"])("abre cada ID publicado no idioma %s e oculta IDs sem página", (lang) => {
  const html = (questionId) =>
    renderToStaticMarkup(<AxonQuestionLink questionId={questionId} lang={lang} />);
  for (const [id, publicId] of Object.entries(active)) {
    expect(html(id)).toContain(`href="https://noos.study/${lang}/q/${publicId}/"`);
  }
  expect(html("sem-registro")).toBe("");
});
