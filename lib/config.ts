// The book customizer. Every "Start your book" button goes here. Set NEXT_PUBLIC_CUSTOMIZER_URL in .env.local to change it.
export const CUSTOMIZER_URL = process.env.NEXT_PUBLIC_CUSTOMIZER_URL || "https://studio.twistystudios.com/book/";

/** Opens the customizer with this cover already selected: /book/?cover=forever-us */
export const customizerUrl = (slug: string) => {
  const url = new URL(CUSTOMIZER_URL);
  url.searchParams.set("cover", slug);
  return url.href;
};
