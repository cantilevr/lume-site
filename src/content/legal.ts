import { getCollection } from "astro:content";
import { type Lang, langs } from "../i18n";

const slugOf = (id: string) => id.slice(id.indexOf("/") + 1);

export const legalPaths = async (lang: Lang) => {
  const texts = await getCollection("legal");
  const inLang = (l: Lang) =>
    new Map(texts.filter((t) => t.id.startsWith(`${l}/`)).map((t) => [slugOf(t.id), t]));
  const [pt, en] = langs.map(inLang);

  for (const slug of new Set([...pt.keys(), ...en.keys()])) {
    const [a, b] = [pt.get(slug), en.get(slug)];
    if (!a || !b) throw new Error(`The legal text "${slug}" is missing in one language.`);
    if (a.data.updated.getTime() !== b.data.updated.getTime())
      throw new Error(`The legal text "${slug}" carries a different "updated" in each language.`);
  }

  return [...inLang(lang)].map(([text, entry]) => ({ params: { text }, props: { entry } }));
};
