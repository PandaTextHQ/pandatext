// The demo fonts, WOFF2 files in ../SharedFonts. Every family is loaded before
// the editor shows, in fallback order, the emoji font last.
const families = [
  { files: ["NotoSans-Regular.woff2", "NotoSans-Bold.woff2", "NotoSans-Italic.woff2", "NotoSans-BoldItalic.woff2"] },
  { files: ["NotoSansJP-Regular.woff2"] },
  { files: ["NotoSansSC-Regular.woff2"] },
  { files: ["NotoSansKR-Regular.woff2"] },
  { files: ["NotoNaskhArabic-Regular.woff2"] },
  { files: ["NotoSansHebrew-Regular.woff2"] },
  { files: ["NotoSansThai-Regular.woff2"] },
  { files: ["NotoColorEmoji.woff2"], localeList: "und-Zsye" },
];

async function loadFont(textEngine, file) {
  const response = await fetch(new URL(`../SharedFonts/${file}`, import.meta.url));
  if (!response.ok) throw new Error(`Failed to load ${file}: ${response.status} ${response.statusText}`);
  return textEngine.createFontFromBytes(await response.arrayBuffer());
}

export async function loadFontCollection(textEngine) {
  const groups = await Promise.all(families.map(async ({ files, localeList }) => ({
    fonts: await Promise.all(files.map((file) => loadFont(textEngine, file))),
    localeList,
  })));
  return textEngine.createCollectionFromFontGroups(groups);
}
