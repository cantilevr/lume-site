import type { Lang } from "../src/i18n";

// The reader's language: the first of Accept-Language's languages, by its q, that's Portuguese or
// English in any region; otherwise Portuguese (docs/patterns/language.md).
export const languageFor = (acceptLanguage: string | null): Lang => {
  const ranges = (acceptLanguage ?? "").split(",").map((part, order) => {
    const [range = "", ...params] = part.split(";").map((p) => p.trim());
    const q = params.find((p) => /^q=/i.test(p));
    return { lang: range.toLowerCase().split("-")[0], q: q ? Number(q.slice(2)) : 1, order };
  });
  const chosen = ranges
    .filter(({ lang, q }) => (lang === "pt" || lang === "en") && q > 0)
    .sort((a, b) => b.q - a.q || a.order - b.order)[0];
  return chosen?.lang === "en" ? "en" : "pt";
};

export const onRequest = ({ request }: { request: Request }) =>
  new Response(null, {
    status: 302,
    headers: {
      Location: `/${languageFor(request.headers.get("Accept-Language"))}/`,
      Vary: "Accept-Language",
      "Cache-Control": "private, no-store",
    },
  });
