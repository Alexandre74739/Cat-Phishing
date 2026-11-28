"use client";

import { useState } from "react";
import { Button } from "@/_components/ui/Button";
import type { PrintTexts } from "../types";
import { PrintDialog } from "./PrintDialog";

export function PrintCardsButton({ texts }: { texts: PrintTexts }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button
        variant="paper"
        icon="print"
        expanded={open}
        onClick={() => setOpen(true)}
      >
        <span className="sr-only">{texts.open}</span>
      </Button>
      {open && <PrintDialog texts={texts} onClose={() => setOpen(false)} />}
    </>
  );
}
