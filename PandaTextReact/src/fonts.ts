import type { Font, FontCollection, PandaTextEngine } from "@pandatext/core";

const families = [
  {
    urls: [
      new URL("../../SharedFonts/NotoSans-Regular.woff2", import.meta.url),
      new URL("../../SharedFonts/NotoSans-Bold.woff2", import.meta.url),
      new URL("../../SharedFonts/NotoSans-Italic.woff2", import.meta.url),
      new URL("../../SharedFonts/NotoSans-BoldItalic.woff2", import.meta.url),
    ],
  },
  { urls: [new URL("../../SharedFonts/NotoSansJP-Regular.woff2", import.meta.url)] },
  { urls: [new URL("../../SharedFonts/NotoSansSC-Regular.woff2", import.meta.url)] },
  { urls: [new URL("../../SharedFonts/NotoSansKR-Regular.woff2", import.meta.url)] },
  { urls: [new URL("../../SharedFonts/NotoNaskhArabic-Regular.woff2", import.meta.url)] },
  { urls: [new URL("../../SharedFonts/NotoSansHebrew-Regular.woff2", import.meta.url)] },
  { urls: [new URL("../../SharedFonts/NotoSansThai-Regular.woff2", import.meta.url)] },
  { urls: [new URL("../../SharedFonts/NotoColorEmoji.woff2", import.meta.url)], localeList: "und-Zsye" },
];

async function loadFont(textEngine: PandaTextEngine, url: URL): Promise<Font> {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Failed to load ${url}: ${response.status} ${response.statusText}`);
  return textEngine.createFontFromBytes(await response.arrayBuffer());
}

export async function loadFontCollection(textEngine: PandaTextEngine): Promise<FontCollection> {
  const groups = await Promise.all(families.map(async ({ urls, localeList }) => ({
    fonts: await Promise.all(urls.map((url) => loadFont(textEngine, url))),
    localeList,
  })));
  return textEngine.createCollectionFromFontGroups(groups);
}
