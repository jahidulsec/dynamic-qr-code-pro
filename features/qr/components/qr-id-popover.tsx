"use client";

import { useState } from "react";
import { IconCheck, IconCopy, IconInfoCircle } from "@tabler/icons-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

export function QrIdPopover({ id }: { id: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(id);
      setCopied(true);
      toast.success("ID copied");
      setTimeout(() => setCopied(false), 1500);
    } catch {
      toast.error("Could not copy ID");
    }
  }

  return (
    <Popover>
      <PopoverTrigger
        render={
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label="Show QR code ID"
            className="text-muted-foreground"
          />
        }
      >
        <IconInfoCircle />
      </PopoverTrigger>
      <PopoverContent align="start" className="w-auto gap-2 p-3">
        <span className="text-xs font-medium uppercase text-muted-foreground">
          QR code ID
        </span>
        <div className="flex items-center gap-2">
          <code className="font-mono text-sm font-medium select-all">
            {id}
          </code>
          <Button
            variant="outline"
            size="icon-sm"
            aria-label="Copy ID"
            onClick={copy}
          >
            {copied ? <IconCheck /> : <IconCopy />}
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  );
}
