import {
  createPandaText,
  BackgroundBottomEdge,
  BackgroundTopEdge,
  FloatingAnchorMode,
  FloatingHorizontalAlignment,
  ListStyle,
  PathCommandKind,
} from "./node_modules/@pandatext/core/index.js";
import { PandaTextView } from "./node_modules/@pandatext/textview/src/PandaTextView.js";
import { loadFontCollection } from "./fonts.js";

const APP_ID = "com.pandatext.example";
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

const paragraphs = [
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

function buildSample() {
  let text = "";
  const runs = [];
  const contents = { id: "d3f6e9c2-4f50-4b72-8c83-9e1f2a3b4c5d", levels: [{ style: ListStyle.DECIMAL }] };
  const markers = [];
  for (const paragraph of paragraphs) {
    if (text.length > 0) text += "\n";
    const start = text.length;
    text += paragraph.text;
    if (paragraph.style) runs.push({ startOffset: start, endOffset: text.length, ...paragraph.style });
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
  const inlineObjects = [{
    type: "public.png",
    width: 72,
    height: 24,
    offset: text.indexOf("\uFFFC"),
    altText: "Abstract wave",
    payload: encoder.encode("wave.png"),
  }];
  const floatingObjects = [{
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

async function loadImage(name) {
  const image = new Image();
  image.src = new URL(`./images/${name}`, import.meta.url).href;
  await image.decode();
  return [name, image];
}

async function loadImages() {
  return new Map(await Promise.all(["wave.png", "abstract.png"].map(loadImage)));
}

async function loadEngine() {
  const textEngine = await createPandaText({ licenseHost: APP_ID });
  return { textEngine, fontCollection: await loadFontCollection(textEngine) };
}

function show(textView, sample) {
  textView.styleRuns = sample.runs;
  textView.lists = sample.lists;
  textView.listMarkers = sample.markers;
  textView.floatingObjects = sample.floatingObjects;
  textView.text = sample.text;
  textView.document.setInlineObjects(sample.inlineObjects);
  textView.document.clearHistory();
}

const status = document.querySelector("#status");

async function start() {
  try {
    const [{ textEngine, fontCollection }, images] = await Promise.all([loadEngine(), loadImages()]);
    const decoder = new TextDecoder();
    const textView = new PandaTextView({
      verticallyResizable: false,
      textEngine,
      fontCollection,
      fontSizeCss: 16,
      markerGap: 6,
      objectProvider: {
        imageFor: (_view, object) => images.get(decoder.decode(object.payload)) ?? null,
      },
      reloadEngine: loadEngine,
    });
    textView.element.addEventListener("enginelost", ({ detail }) => {
      status.textContent = detail.restored ? "" : detail.error.message;
    });
    textView.element.addEventListener("printdeclined", () => {
      status.textContent = "The document is too long to print.";
    });
    textView.mount(document.querySelector("#editor"));
    show(textView, buildSample());
    globalThis.pandaTextMenu.onEditAction((action) => textView.performEditAction(action));
  } catch (error) {
    console.error(error);
    status.textContent = error instanceof Error ? error.message : String(error);
  }
}

start();
