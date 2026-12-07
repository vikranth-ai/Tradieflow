import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { CheckCircle2, Loader2, Printer } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import "./ReceiptPrinter.css";

export type ReceiptStage = "processing" | "printing" | "complete";
export type ReceiptFeedMotion = "stepped" | "smooth";

const RECEIPT_TOOTH_COUNT = 40;
const RECEIPT_TOOTH_DEPTH = 4;

const receiptToothPoints = Array.from(
  { length: RECEIPT_TOOTH_COUNT * 2 },
  (_, index) => {
    const x = 100 - ((index + 1) * 100) / (RECEIPT_TOOTH_COUNT * 2);
    const y = index % 2 === 0 ? "100%" : `calc(100% - ${RECEIPT_TOOTH_DEPTH}px)`;
    return `${x}% ${y}`;
  }
).join(", ");

const receiptClipPath = `polygon(0 0, 100% 0, 100% calc(100% - ${RECEIPT_TOOTH_DEPTH}px), ${receiptToothPoints})`;

const printingYKeyframes = [
  "-100%",
  "-91%",
  "-91%",
  "-81%",
  "-81%",
  "-70%",
  "-70%",
  "-58%",
  "-58%",
  "-46%",
  "-46%",
  "-35%",
  "-35%",
  "-24%",
  "-24%",
  "-14%",
  "-14%",
  "-5%",
  "-5%",
  "0%",
];

const printingKeyframeTimes = [
  0, 0.075, 0.105, 0.18, 0.21, 0.285, 0.315, 0.39, 0.42, 0.495, 0.525, 0.6,
  0.63, 0.705, 0.735, 0.81, 0.84, 0.915, 0.945, 1,
];

const ReceiptPrinterContext = createContext<{
  stage: ReceiptStage;
  feedMotion: ReceiptFeedMotion;
  reducedMotion: boolean;
}>({
  stage: "complete",
  feedMotion: "stepped",
  reducedMotion: false,
});

/**
 * Drives the 3-stage receipt printer sequence ("processing" -> "printing" -> "complete")
 * when `animateOnMount` is true; otherwise starts directly at "complete".
 * Uses 480ms processing delay + 1.75s stepped thermal feed matching the dqnamo timing.
 */
export function useReceiptPrintStage(animateOnMount: boolean): [ReceiptStage, () => void] {
  const prefersReducedMotion = useReducedMotion();
  const [runId, setRunId] = useState(0);
  const [stage, setStage] = useState<ReceiptStage>(() =>
    animateOnMount && !prefersReducedMotion ? "processing" : "complete"
  );

  useEffect(() => {
    const shouldAnimate = animateOnMount || runId > 0;
    if (!shouldAnimate || prefersReducedMotion) {
      setStage("complete");
      return;
    }

    setStage("processing");
    const tPrint = window.setTimeout(() => setStage("printing"), 480);
    const tComplete = window.setTimeout(() => setStage("complete"), 2250);

    return () => {
      window.clearTimeout(tPrint);
      window.clearTimeout(tComplete);
    };
  }, [animateOnMount, prefersReducedMotion, runId]);

  const replay = useCallback(() => {
    setRunId((n) => n + 1);
  }, []);

  return [stage, replay];
}

function Root({
  stage,
  feedMotion = "stepped",
  className = "",
  children,
}: {
  stage: ReceiptStage;
  feedMotion?: ReceiptFeedMotion;
  className?: string;
  children: ReactNode;
}) {
  const reducedMotion = Boolean(useReducedMotion());
  return (
    <ReceiptPrinterContext.Provider value={{ stage, feedMotion, reducedMotion }}>
      <div className={`rp-root ${className}`.trim()} data-stage={stage}>
        {children}
      </div>
    </ReceiptPrinterContext.Provider>
  );
}

function Machine({
  className = "",
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={`rp-machine ${className}`.trim()}>
      {children}
      <div className="rp-slot" aria-hidden="true">
        <div className="rp-slot-lip" />
      </div>
    </div>
  );
}

function Header({
  title = "TradieFlow Pay",
  className = "",
  children,
}: {
  title?: string;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <div className={`rp-header ${className}`.trim()}>
      <div className="rp-brand">
        <span className="rp-brand-dot" aria-hidden="true" />
        <span className="rp-brand-title">{title}</span>
      </div>
      {children}
    </div>
  );
}

function Status({
  processingLabel = "Recording payment…",
  printingLabel = "Printing receipt…",
  completeLabel = "Payment recorded",
  className = "",
}: {
  processingLabel?: string;
  printingLabel?: string;
  completeLabel?: string;
  className?: string;
}) {
  const { stage } = useContext(ReceiptPrinterContext);

  return (
    <span
      className={`rp-status rp-status-${stage} ${className}`.trim()}
      role="status"
      aria-live="polite"
    >
      {stage === "processing" && (
        <>
          <Loader2 size={13} aria-hidden="true" />
          <span>{processingLabel}</span>
        </>
      )}
      {stage === "printing" && (
        <>
          <span className="rp-status-dot" aria-hidden="true" />
          <Printer size={13} aria-hidden="true" />
          <span>{printingLabel}</span>
        </>
      )}
      {stage === "complete" && (
        <>
          <CheckCircle2 size={13} aria-hidden="true" />
          <span>{completeLabel}</span>
        </>
      )}
    </span>
  );
}

function Screen({
  className = "",
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return <div className={`rp-screen ${className}`.trim()}>{children}</div>;
}

function Output({
  className = "",
  emptyLabel = "Preparing receipt…",
  children,
}: {
  className?: string;
  emptyLabel?: string;
  children: ReactNode;
}) {
  const { stage } = useContext(ReceiptPrinterContext);

  return (
    <div className={`rp-output ${className}`.trim()}>
      {stage === "processing" && (
        <p className="rp-empty-slot-hint" aria-live="polite">
          {emptyLabel}
        </p>
      )}
      {children}
    </div>
  );
}

function Paper({
  className = "",
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  const { stage, feedMotion, reducedMotion } = useContext(ReceiptPrinterContext);
  const shouldUseSteppedFeed = feedMotion === "stepped";

  if (reducedMotion) {
    return (
      <motion.div
        className="rp-paper-motion"
        initial={false}
        animate={{
          opacity: stage === "processing" ? 0 : 1,
          y: "0%",
        }}
        transition={{ duration: 0.14 }}
        aria-hidden={stage === "processing"}
      >
        <article className={`rp-paper ${className}`.trim()} style={{ clipPath: receiptClipPath }}>
          {children}
        </article>
      </motion.div>
    );
  }

  return (
    <motion.div
      className="rp-paper-motion"
      initial={false}
      animate={
        stage === "processing"
          ? {
              opacity: 0,
              y: "-100%",
            }
          : stage === "printing"
            ? {
                opacity: 1,
                y: shouldUseSteppedFeed ? printingYKeyframes : ["-100%", "0%"],
              }
            : {
                opacity: 1,
                y: "0%",
              }
      }
      transition={
        stage === "processing"
          ? { duration: 0 }
          : stage === "printing"
            ? {
                opacity: { duration: 0.16, ease: "easeOut" },
                y: {
                  duration: 1.75,
                  ease: shouldUseSteppedFeed ? "linear" : [0.42, 0, 0.58, 1],
                  times: shouldUseSteppedFeed ? printingKeyframeTimes : undefined,
                },
              }
            : { duration: 0.12 }
      }
      aria-hidden={stage === "processing"}
    >
      <article className={`rp-paper ${className}`.trim()} style={{ clipPath: receiptClipPath }}>
        {children}
      </article>
    </motion.div>
  );
}

export const ReceiptPrinter = {
  Root,
  Machine,
  Header,
  Status,
  Screen,
  Output,
  Paper,
};
