"use client";

import { useEffect, useRef, useState } from "react";

type CopyEmailProps = {
  email: string;
};

type CopyState = "idle" | "copied" | "failed";

async function copyWithClipboardApi(text: string): Promise<boolean> {
  if (!navigator.clipboard || !window.isSecureContext) {
    return false;
  }
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

function copyWithSelection(text: string): boolean {
  try {
    const field = document.createElement("textarea");
    field.value = text;
    field.setAttribute("readonly", "");
    field.style.position = "fixed";
    field.style.opacity = "0";
    document.body.appendChild(field);
    field.select();
    const done = document.execCommand("copy");
    document.body.removeChild(field);
    return done;
  } catch {
    return false;
  }
}

async function writeClipboard(text: string): Promise<boolean> {
  if (await copyWithClipboardApi(text)) {
    return true;
  }
  return copyWithSelection(text);
}

export function CopyEmail({ email }: CopyEmailProps) {
  const [state, setState] = useState<CopyState>("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) {
        clearTimeout(timer.current);
      }
    };
  }, []);

  async function handleCopy() {
    const done = await writeClipboard(email);
    setState(done ? "copied" : "failed");
    if (timer.current) {
      clearTimeout(timer.current);
    }
    timer.current = setTimeout(() => setState("idle"), 2200);
  }

  const label = state === "copied" ? "Copié !" : state === "failed" ? "Copie impossible" : "Copier";

  return (
    <div className="email-copy">
      <span className="email-address">{email}</span>
      <button type="button" className="email-copy-btn" onClick={handleCopy} aria-live="polite">
        {label}
      </button>
    </div>
  );
}