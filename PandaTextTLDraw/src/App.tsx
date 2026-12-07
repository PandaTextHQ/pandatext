import {
  PANDA_TEXT_TYPE,
  PandaTextShapeTool,
  PandaTextRichTextToolbar,
  PandaTextShapeUtil,
  PandaTextToolbarItem,
  PandaTextWrapAroundPicker,
  loadPandaText,
  pandaTextUiOverrides,
} from "@pandatext/tldraw";
import "@pandatext/tldraw/PandaTextShape.css";
import { FloatingAnchorMode, FloatingHorizontalAlignment, PathCommandKind } from "@pandatext/core";
import { useEffect, useState } from "react";
import {
  DefaultStylePanel,
  DefaultStylePanelContent,
  DefaultToolbar,
  DefaultToolbarContent,
  Tldraw,
  type TLComponents,
} from "tldraw";
import "tldraw/tldraw.css";

const sampleText =
  "Double-click to edit this text with PandaText. An image sits on the line \uFFFC like a letter.\n" +
  "Shall I compare thee to a summer’s day? Thou art more lovely and more temperate. " +
  "Rough winds do shake the darling buds of May, and summer’s lease hath all too short a date. " +
  "Sometime too hot the eye of heaven shines, and often is his gold complexion dimmed; " +
  "and every fair from fair sometime declines, by chance, or nature’s changing course, untrimmed. " +
  "But thy eternal summer shall not fade, nor lose possession of that fair thou ow’st; " +
  "nor shall death brag thou wand’rest in his shade, when in eternal lines to time thou grow’st. " +
  "So long as men can breathe, or eyes can see, so long lives this, and this gives life to thee.\n" +
  "Let me not to the marriage of true minds admit impediments. Love is not love which alters " +
  "when it alteration finds, or bends with the remover to remove. O no! it is an ever-fixed mark " +
  "that looks on tempests and is never shaken; it is the star to every wandering bark, whose " +
  "worth’s unknown, although his height be taken. Love’s not Time’s fool, though rosy lips and " +
  "cheeks within his bending sickle’s compass come; love alters not with his brief hours and " +
  "weeks, but bears it out even to the edge of doom.";
const highlighted = "this text";
const highlightStart = sampleText.indexOf(highlighted);
const encoder = new TextEncoder();
const decoder = new TextDecoder();
const images = new Map<string, HTMLImageElement>();

async function loadImage(name: string, url: URL) {
  const image = new Image();
  image.src = url.href;
  await image.decode();
  images.set(name, image);
}

async function load() {
  await Promise.all([
    loadPandaText(),
    loadImage("wave.png", new URL("./images/wave.png", import.meta.url)),
    loadImage("abstract.png", new URL("./images/abstract.png", import.meta.url)),
  ]);
}

const shapeUtils = [
  PandaTextShapeUtil.configure({
    objectProvider: {
      imageFor: (_view, object) => images.get(decoder.decode(object.payload)) ?? null,
    },
    wrapAround: (shape) => (shape.type === "geo" ? { margin: 8 } : null),
  }),
];
const tools = [PandaTextShapeTool];
const components: TLComponents = {
  Toolbar: () => (
    <DefaultToolbar>
      <PandaTextToolbarItem />
      <DefaultToolbarContent />
    </DefaultToolbar>
  ),
  StylePanel: (props) => (
    <DefaultStylePanel {...props}>
      <DefaultStylePanelContent />
      <PandaTextWrapAroundPicker />
    </DefaultStylePanel>
  ),
  RichTextToolbar: PandaTextRichTextToolbar,
};

export default function App() {
  const [status, setStatus] = useState<"loading" | "ready" | Error>("loading");

  useEffect(() => {
    load().then(
      () => setStatus("ready"),
      (error) => setStatus(error instanceof Error ? error : new Error(String(error))),
    );
  }, []);

  if (status instanceof Error) {
    return <div className="panda-tldraw-error">{status.message}</div>;
  }

  if (status === "loading") {
    return <div className="panda-tldraw-container" />;
  }

  return (
    <div className="panda-tldraw-container">
      <Tldraw
        shapeUtils={shapeUtils}
        tools={tools}
        overrides={pandaTextUiOverrides}
        components={components}
        onMount={(editor) => {
          if (editor.getCurrentPageShapes().length > 0) return;
          editor.createShape({
            type: PANDA_TEXT_TYPE,
            x: 100,
            y: 100,
            props: {
              w: 640,
              autoSize: false,
              wrapAround: "on",
              text: sampleText,
              marks: [{ start: highlightStart, end: highlightStart + highlighted.length, highlight: true }],
              inlineObjects: [{
                type: "public.png",
                width: 72,
                height: 24,
                offset: sampleText.indexOf("\uFFFC"),
                altText: "Abstract wave",
                payload: [...encoder.encode("wave.png")],
              }],
              floatingObjects: [{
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
                anchorTextOffset: sampleText.indexOf("Shall I"),
                horizontalAlignment: FloatingHorizontalAlignment.CENTER,
                margin: 8,
                altText: "Abstract landscape",
                payload: [...encoder.encode("abstract.png")],
              }],
            },
          });
          editor.createShapes([
            { type: "geo", x: 260, y: 460, props: { geo: "ellipse", w: 90, h: 90, color: "red", fill: "solid" } },
            { type: "geo", x: 500, y: 650, props: { geo: "ellipse", w: 90, h: 90, color: "red", fill: "solid" } },
          ]);
        }}
      />
    </div>
  );
}
