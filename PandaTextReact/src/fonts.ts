import type { Font, FontCollection, PandaTextEngine } from "@pandatext/core";

const families = [
  {
    urls: [
      new URL("../Fonts/NotoSans-Regular.woff2", import.meta.url),
      new URL("../Fonts/NotoSans-Bold.woff2", import.meta.url),
      new URL("../Fonts/NotoSans-Italic.woff2", import.meta.url),
      new URL("../Fonts/NotoSans-BoldItalic.woff2", import.meta.url),
    ],
  },
  { urls: [new URL("../Fonts/NotoSansJP-Regular.woff2", import.meta.url)], name: "Japanese" },
  { urls: [new URL("../Fonts/NotoSansSC-Regular.woff2", import.meta.url)] },
  { urls: [new URL("../Fonts/NotoSansKR-Regular.woff2", import.meta.url)] },
  { urls: [new URL("../Fonts/NotoNaskhArabic-Regular.woff2", import.meta.url)] },
  { urls: [new URL("../Fonts/NotoSansHebrew-Regular.woff2", import.meta.url)] },
  { urls: [new URL("../Fonts/NotoSansThai-Regular.woff2", import.meta.url)] },
  { urls: [new URL("../Fonts/NotoColorEmoji.woff2", import.meta.url)], localeList: "und-Zsye" },
];

async function loadFont(textEngine: PandaTextEngine, url: URL): Promise<Font> {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Failed to load ${url}: ${response.status} ${response.statusText}`);
  return textEngine.createFontFromBytes(await response.arrayBuffer());
}

export async function loadFontCollection(textEngine: PandaTextEngine): Promise<FontCollection> {
  const groups = await Promise.all(families.map(async ({ urls, localeList, name }) => ({
    fonts: await Promise.all(urls.map((url) => loadFont(textEngine, url))),
    localeList,
    name,
  })));
  return textEngine.createCollectionFromFontGroups(groups);
}
