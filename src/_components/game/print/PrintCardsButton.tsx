"use client";

import { useState } from "react";
import { createPortal } from "react-dom";
import { Button, type ButtonVariant } from "@/_components/ui/Button";
import type { PrintTexts } from "../types";
import { PrintDialog } from "./PrintDialog";

type PrintCardsButtonProps = {
  texts: PrintTexts;
  showLabel?: boolean;
  variant?: ButtonVariant;
  className?: string;
};

export function PrintCardsButton({
  texts,
  showLabel = false,
  variant = "paper",
  className,
}: PrintCardsButtonProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button
        variant={variant}
        icon="print"
        expanded={open}
        className={className}
        onClick={() => setOpen(true)}
      >
        <span className={showLabel ? "" : "sr-only"}>{texts.open}</span>
      </Button>
      {open &&
        createPortal(
          <PrintDialog texts={texts} onClose={() => setOpen(false)} />,
          document.body,
        )}
    </>
  );
}
