"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export const EMAIL = "finolacouling@hotmail.com";
export const MAILTO = `mailto:${EMAIL}`;

/**
 * Click handler for mailto links. Lets the mailto proceed for people with a
 * mail client, and copies the address to the clipboard for everyone else.
 * `copied` flips true for two seconds so the link can show feedback.
 */
export function useCopyEmail() {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  const onClick = useCallback(() => {
    navigator.clipboard?.writeText(EMAIL).then(() => {
      setCopied(true);
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2000);
    }).catch(() => {});
  }, []);

  return { copied, onClick };
}
