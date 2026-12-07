import type { EditAction, PandaTextView } from "@pandatext/textview";
import { useEffect, useRef, useState } from "react";
import { usePandaTextView } from "./usePandaTextView";

const editActions: { action: EditAction; label: string }[] = [
  { action: "undo", label: "Undo" },
  { action: "redo", label: "Redo" },
  { action: "cut", label: "Cut" },
  { action: "copy", label: "Copy" },
  { action: "paste", label: "Paste" },
  { action: "selectAll", label: "Select All" },
];

function readDocumentState(view: PandaTextView) {
  return { length: view.document.length, canUndo: view.canUndo(), canRedo: view.canRedo() };
}

export default function App() {
  const container = useRef<HTMLDivElement>(null);
  const { view, problem } = usePandaTextView(container);
  const [documentState, setDocumentState] = useState({ length: 0, canUndo: false, canRedo: false });
  const [printDeclined, setPrintDeclined] = useState(false);

  useEffect(() => {
    if (!view) return;
    const refresh = () => {
      if (!view.textEngine.engineLost) setDocumentState(readDocumentState(view));
    };
    const declinePrint = () => setPrintDeclined(true);
    refresh();
    view.element.addEventListener("input", refresh);
    view.element.addEventListener("enginelost", refresh);
    view.element.addEventListener("printdeclined", declinePrint);
    return () => {
      view.element.removeEventListener("input", refresh);
      view.element.removeEventListener("enginelost", refresh);
      view.element.removeEventListener("printdeclined", declinePrint);
    };
  }, [view]);

  function canClick(action: EditAction) {
    if (action === "undo") return documentState.canUndo;
    if (action === "redo") return documentState.canRedo;
    return true;
  }

  function statusMessage() {
    if (problem) return problem;
    if (!view) return "Loading…";
    if (printDeclined) return "The document is too long to print.";
    return "";
  }

  return (
    <div className="app">
      <header className="toolbar">
        <h1>PandaText</h1>
        {editActions.map(({ action, label }) => (
          <button
            key={action}
            type="button"
            disabled={!view || !canClick(action)}
            onMouseDown={(event) => event.preventDefault()}
            onClick={() => void view?.performEditAction(action)}
          >
            {label}
          </button>
        ))}
        <button type="button" onClick={() => window.print()}>
          Print
        </button>
      </header>
      <div className="editor" ref={container} />
      <footer className="status">
        <span role="status">{statusMessage()}</span>
        {view && <span>{documentState.length.toLocaleString()} UTF-16 units</span>}
      </footer>
    </div>
  );
}
