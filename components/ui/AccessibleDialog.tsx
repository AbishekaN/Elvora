"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, type ReactNode } from "react";

export type DialogPlacement = "center" | "right" | "bottom";

interface AccessibleDialogProps {
  open: boolean;
  label: string;
  onClose: () => void;
  children: ReactNode;
  placement?: DialogPlacement;
  className?: string;
  contentClassName?: string;
}

const placements = {
  center: {
    initial: { opacity: 0, y: 12 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: 12 },
  },
  right: {
    initial: { x: "100%" },
    animate: { x: 0 },
    exit: { x: "100%" },
  },
  bottom: {
    initial: { y: "100%" },
    animate: { y: 0 },
    exit: { y: "100%" },
  },
} satisfies Record<
  DialogPlacement,
  {
    initial: Record<string, number | string>;
    animate: Record<string, number | string>;
    exit: Record<string, number | string>;
  }
>;

export default function AccessibleDialog({
  open,
  label,
  onClose,
  children,
  placement = "center",
  className = "",
  contentClassName = "",
}: AccessibleDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) dialog.showModal();
  }, [open]);

  useEffect(
    () => () => {
      const dialog = dialogRef.current;
      if (dialog?.open) dialog.close();
    },
    [],
  );

  function finishExit() {
    if (!open && dialogRef.current?.open) {
      dialogRef.current.close();
    }
  }

  return (
    <dialog
      ref={dialogRef}
      aria-label={label}
      className={className}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          event.preventDefault();
          onClose();
        }
      }}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <AnimatePresence onExitComplete={finishExit}>
        {open ? (
          <motion.div
            key="dialog-content"
            className={contentClassName}
            initial={placements[placement].initial}
            animate={placements[placement].animate}
            exit={placements[placement].exit}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            {children}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </dialog>
  );
}
