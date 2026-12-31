import {
  BackgroundBottomEdge,
  BackgroundTopEdge,
  FloatingAnchorMode,
  FloatingHorizontalAlignment,
  ListStyle,
  PathCommandKind,
  type PandaTextFloatingObjectInit,
  type PandaTextInlineObjectInit,
  type PandaTextListInit,
  type PandaTextListMarkerInit,
  type PandaTextStyleRunInit,
} from "@pandatext/core";

export interface SampleDocument {
  text: string;
  runs: PandaTextStyleRunInit[];
  markers: PandaTextListMarkerInit[];
  lists: PandaTextListInit[];
  inlineObjects: PandaTextInlineObjectInit[];
  floatingObjects: PandaTextFloatingObjectInit[];
}

const gray = 0x6e6e73ff;
const highlight = 0xffd60aff;
const outline = 0x007affff;

const sonnet =
  "Shall I compare thee to a summer’s day? Thou art more lovely and more temperate. " +
  "Rough winds do shake the darling buds of May, and summer’s lease hath all too short a date. " +
  "Sometime too hot the eye of heaven shines, and often is his gold complexion dimmed; " +
  "and every fair from fair sometime declines, by chance, or nature’s changing course, untrimmed. " +
  "But thy eternal summer shall not fade, nor lose possession of that fair thou ow’st; " +
  "nor shall death brag thou wand’rest in his shade, when in eternal lines to time thou grow’st. " +
  "So long as men can breathe, or eyes can see, so long lives this, and this gives life to thee.";

const paragraphs: { text: string; style?: Omit<PandaTextStyleRunInit, "startOffset" | "endOffset">; numbered?: boolean }[] = [
  { text: "The Complete Works of William Shakespeare", style: { size: 32, weight: 700 } },
  { text: "by William Shakespeare", style: {
    size: 18, italic: true, color: gray, backgroundExtent: 3, backgroundCornerRadius: 4,
    backgroundStrokeWidth: 1, backgroundStrokeColor: outline,
  } },
  { text: "Contents", style: {
    size: 20, weight: 700, backgroundColor: highlight,
    backgroundTopEdge: BackgroundTopEdge.CAP_HEIGHT, backgroundBottomEdge: BackgroundBottomEdge.BASELINE,
    backgroundExtent: 3, backgroundCornerRadius: 5,
  } },
  { text: "The Sonnets", style: { backgroundColor: highlight }, numbered: true },
  { text: "Hamlet, Prince of Denmark", numbered: true },
  { text: "The Tempest", numbered: true },
  { text: sonnet },
  { text: "君を夏の日にたとえようか。", style: { fontFamily: "Japanese" } },
  { text: "هل أقارنك بيوم صيفي؟" },
  { text: "Accents and emoji: café 🇵🇱 🐼" },
  { text: "An image sits on the line \uFFFC like a letter." },
  { text: "E = mc2 and H2O" },
];

export function buildSampleDocument(): SampleDocument {
  let text = "";
  const runs: PandaTextStyleRunInit[] = [];
  const contents = { id: "d3f6e9c2-4f50-4b72-8c83-9e1f2a3b4c5d", levels: [{ style: ListStyle.DECIMAL }] };
  const markers: PandaTextListMarkerInit[] = [];
  for (const paragraph of paragraphs) {
    if (text.length > 0) text += "\n";
    const startOffset = text.length;
    text += paragraph.text;
    if (paragraph.style) runs.push({ startOffset, endOffset: text.length, ...paragraph.style });
    markers.push({
      list: paragraph.numbered ? contents.id : null,
      color: gray,
    });
  }
  const squared = text.indexOf("mc2") + 2;
  const water = text.indexOf("H2O") + 1;
  runs.push(
    { startOffset: squared, endOffset: squared + 1, superscript: 1 },
    { startOffset: water, endOffset: water + 1, superscript: -1 },
  );
  const encoder = new TextEncoder();
  const inlineObjects: PandaTextInlineObjectInit[] = [{
    type: "public.png",
    width: 72,
    height: 24,
    offset: text.indexOf("\uFFFC"),
    altText: "Abstract wave",
    payload: encoder.encode("wave.png"),
  }];
  const floatingObjects: PandaTextFloatingObjectInit[] = [{
    type: "public.png",
    commands: [
      { kind: PathCommandKind.MOVE_TO, x0: 62, y0: 24 },
      { kind: PathCommandKind.CUBIC_TO, x0: 104, y0: 24, x1: 140, y1: 54, x2: 140, y2: 98 },
      { kind: PathCommandKind.CUBIC_TO, x0: 140, y0: 136, x1: 112, y1: 164, x2: 76, y2: 164 },
      { kind: PathCommandKind.CUBIC_TO, x0: 34, y0: 164, x1: 0, y1: 140, x2: 0, y2: 96 },
      { kind: PathCommandKind.CUBIC_TO, x0: 0, y0: 56, x1: 26, y1: 24, x2: 62, y2: 24 },
      { kind: PathCommandKind.CLOSE },
    ],
    anchorMode: FloatingAnchorMode.PARAGRAPH,
    anchorTextOffset: text.indexOf("Shall I"),
    horizontalAlignment: FloatingHorizontalAlignment.CENTER,
    margin: 8,
    altText: "Abstract landscape",
    payload: encoder.encode("abstract.png"),
  }];
  return { text, runs, markers, lists: [contents], inlineObjects, floatingObjects };
}

async function loadImage(url: URL): Promise<HTMLImageElement> {
  const image = new Image();
  image.src = url.href;
  await image.decode();
  return image;
}

export async function loadImages(): Promise<Map<string, HTMLImageElement>> {
  const [wave, abstract] = await Promise.all([
    loadImage(new URL("./images/wave.png", import.meta.url)),
    loadImage(new URL("./images/abstract.png", import.meta.url)),
  ]);
  return new Map([["wave.png", wave], ["abstract.png", abstract]]);
}
