import { createPandaText } from "@pandatext/core";
import { PandaTextView, type PandaTextViewEngineLostDetail } from "@pandatext/textview";
import { type RefObject, useEffect, useState } from "react";
import { loadFontCollection } from "./fonts";
import { buildSampleDocument, loadImages } from "./sampleDocument";

function errorMessage(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}

async function loadEngine() {
  const textEngine = await createPandaText();
  return { textEngine, fontCollection: await loadFontCollection(textEngine) };
}

export function usePandaTextView(container: RefObject<HTMLElement | null>) {
  const [view, setView] = useState<PandaTextView | null>(null);
  const [problem, setProblem] = useState("");

  useEffect(() => {
    const element = container.current;
    if (!element) return;
    let unmounted = false;
    let mountedView: PandaTextView | null = null;

    async function start(element: HTMLElement) {
      const [{ textEngine, fontCollection }, images] = await Promise.all([loadEngine(), loadImages()]);
      if (unmounted) {
        fontCollection.destroy();
        return;
      }

      const { text, runs, markers, lists, inlineObjects, floatingObjects } = buildSampleDocument();
      const decoder = new TextDecoder();
      const textView = new PandaTextView({
        verticallyResizable: false,
        textEngine,
        fontCollection,
        text,
        styleRuns: runs,
        listMarkers: markers,
        lists,
        fontSizeCss: 16,
        markerGap: 6,
        objectProvider: {
          imageFor: (_view, object) => images.get(decoder.decode(object.payload)) ?? null,
        },
        reloadEngine: loadEngine,
      });
      textView.document.setInlineObjects(inlineObjects);
      textView.document.setFloatingObjects(floatingObjects);
      textView.document.clearHistory();
      textView.element.addEventListener("enginelost", (event) => {
        const { detail } = event as CustomEvent<PandaTextViewEngineLostDetail>;
        setProblem(detail.restored ? "" : errorMessage(detail.error));
        setView(detail.restored ? textView : null);
      });
      textView.mount(element);
      mountedView = textView;
      setView(textView);
    }

    start(element).catch((error) => {
      console.error(error);
      if (!unmounted) setProblem(errorMessage(error));
    });

    return () => {
      unmounted = true;
      setView(null);
      if (!mountedView) return;
      const { fontCollection } = mountedView;
      mountedView.destroy();
      fontCollection.destroy();
    };
  }, [container]);

  return { view, problem };
}
