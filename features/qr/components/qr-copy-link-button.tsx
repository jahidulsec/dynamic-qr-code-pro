"use client";

import { useState } from "react";
import { IconCheck, IconLink } from "@tabler/icons-react";
import { toast } from "sonner";

import { cn } from "cn";

type QrCopyLinkButtonProps = {
  url: string;
  /** Text shown after the icon; defaults to the url. */
  text?: string;
  label?: string;
  /** Also open the link in a new tab after copying. */
  open?: boolean;
  className?: string;
};

export function QrCopyLinkButton({
  url,
  text = url,
  label = "Copy link",
  open = false,
  className,
}: QrCopyLinkButtonProps) {
  const [copied, setCopied] = useState(false);

  async function handleClick() {
    // Start the copy while this page still has focus, then open the tab
    // synchronously inside the click so popup blockers allow it.
    const copying = navigator.clipboard.writeText(url);
    if (open) window.open(url, "_blank", "noopener,noreferrer");
    try {
      await copying;
      setCopied(true);
      toast.success("Link copied");
      setTimeout(() => setCopied(false), 1500);
    } catch {
      toast.error("Could not copy link");
    }
  }

  return (
    <button
      type="button"
      aria-label={`${label}: ${url}`}
      title={url}
      onClick={handleClick}
      className={cn(
        "flex max-w-full min-w-0 cursor-pointer items-center gap-1 font-mono text-xs outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring/50",
        className,
      )}
    >
      {copied ? (
        <IconCheck className="size-3.5 shrink-0" />
      ) : (
        <IconLink className="size-3.5 shrink-0" />
      )}
      <span className="truncate">{text}</span>
    </button>
  );
}
