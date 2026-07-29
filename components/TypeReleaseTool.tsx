"use client";

import { useState, useCallback, useEffect, useRef } from "react";

const focusableSelector = [
  "a[href]",
  "button:not([disabled])",
  "input:not([disabled])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  '[tabindex]:not([tabindex="-1"])',
].join(",");

function getFocusableElements(container: HTMLElement) {
  return Array.from(container.querySelectorAll<HTMLElement>(focusableSelector)).filter(
    (element) => element.getClientRects().length > 0,
  );
}

export default function TypeReleaseTool() {
  const [text, setText] = useState("");
  const [isReleased, setIsReleased] = useState(false);
  const [isDissolving, setIsDissolving] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const cancelButtonRef = useRef<HTMLButtonElement>(null);

  const handleRelease = useCallback(() => {
    if (!text.trim() || isDissolving) return;
    setConfirmOpen(true);
  }, [text, isDissolving]);

  const confirmRelease = useCallback(() => {
    setConfirmOpen(false);
    setIsDissolving(true);
    setTimeout(() => {
      setIsDissolving(false);
      setIsReleased(true);
    }, 1500);
  }, []);

  const handleClear = useCallback(() => {
    setText("");
    setIsReleased(false);
    setIsDissolving(false);
  }, []);

  const hasText = text.trim().length > 0;

  useEffect(() => {
    if (!confirmOpen) return;

    const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const dialog = dialogRef.current;

    (cancelButtonRef.current || dialog)?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        setConfirmOpen(false);
        return;
      }

      if (event.key !== "Tab" || !dialog) return;

      const focusableElements = getFocusableElements(dialog);
      if (focusableElements.length === 0) {
        event.preventDefault();
        dialog.focus();
        return;
      }

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];
      const activeElement = document.activeElement;

      if (event.shiftKey && (activeElement === firstElement || !dialog.contains(activeElement))) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && (activeElement === lastElement || !dialog.contains(activeElement))) {
        event.preventDefault();
        firstElement.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      if (opener?.isConnected) opener.focus();
    };
  }, [confirmOpen]);

  return (
    <div className="mx-auto max-w-2xl">
      {/* Textarea */}
      <div className="relative">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type the thing you don't want to send."
          disabled={isReleased || isDissolving}
          className={`
            w-full min-h-[200px] rounded-xl border border-border bg-card
            p-5 text-base leading-relaxed text-foreground
            placeholder:text-muted-foreground/60
            focus:outline-none focus:ring-2 focus:ring-stone-300
            resize-y transition-opacity duration-[1500ms] ease-out
            disabled:bg-muted disabled:cursor-not-allowed
            ${isDissolving ? "opacity-0 blur-[2px]" : "opacity-100 blur-0"}
          `}
        />
      </div>

      {/* Privacy note */}
      <p className="mt-3 text-xs text-muted-foreground">
        Everything stays in your browser. Nothing is saved or sent.
      </p>

      {/* Buttons */}
      <div className="mt-5 flex items-center gap-3">
        {!isReleased ? (
          <button
            onClick={handleRelease}
            disabled={!hasText || isDissolving}
            className={`
              inline-flex items-center justify-center rounded-lg px-5 py-2.5
              text-sm font-medium transition-all
              ${
                hasText && !isDissolving
                  ? "bg-foreground text-primary-foreground hover:bg-foreground/90"
                  : "bg-muted text-muted-foreground cursor-not-allowed"
              }
            `}
          >
            {isDissolving ? "Releasing..." : "Release"}
          </button>
        ) : null}

        {(hasText || isReleased) && !isDissolving && (
          <button
            onClick={handleClear}
            disabled={isDissolving}
            className="inline-flex items-center justify-center rounded-lg border border-border bg-card px-5 py-2.5 text-sm font-medium text-muted-foreground hover:bg-muted transition-colors"
          >
            Clear
          </button>
        )}
      </div>

      {/* Release feedback */}
      {isReleased && !isDissolving && (
        <div className="mt-8 text-center animate-fade-in">
          <p className="text-lg text-muted-foreground italic leading-relaxed">
            You don&apos;t have to send every thought to let it leave your body.
          </p>
        </div>
      )}

      {confirmOpen && (
        <div className="editorial-modal-veil" role="presentation" onMouseDown={() => setConfirmOpen(false)}>
          <div ref={dialogRef} className="editorial-modal" role="alertdialog" aria-modal="true" aria-labelledby="release-title" aria-describedby="release-description" tabIndex={-1} onMouseDown={(event) => event.stopPropagation()}>
            <div className="editorial-modal-head">
              <h2 id="release-title">Release these words?</h2>
            </div>
            <div className="editorial-modal-body">
              <p id="release-description">This clears the text from your browser. It cannot be recovered.</p>
            </div>
            <div className="editorial-modal-foot">
              <button ref={cancelButtonRef} type="button" className="editorial-button editorial-button-ghost" onClick={() => setConfirmOpen(false)}>Keep writing</button>
              <button type="button" className="editorial-button editorial-button-danger" onClick={confirmRelease}>Release</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
