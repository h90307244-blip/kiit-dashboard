"use client";

import { useCallback, useEffect, useState } from "react";
import { Delete } from "lucide-react";

import { cn } from "@/lib/utils";

type Operator = "+" | "-" | "×" | "÷";

interface CalcState {
  display: string;
  previous: number | null;
  operator: Operator | null;
  waitingForOperand: boolean;
  expression: string;
  justEvaluated: boolean;
}

const initialState: CalcState = {
  display: "0",
  previous: null,
  operator: null,
  waitingForOperand: false,
  expression: "",
  justEvaluated: false,
};

function formatDisplay(value: string): string {
  if (value === "Error") return value;
  const [intPart, decPart] = value.split(".");
  const sign = intPart.startsWith("-") ? "-" : "";
  const digits = sign ? intPart.slice(1) : intPart;
  const formatted = digits.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  if (decPart !== undefined) return `${sign}${formatted}.${decPart}`;
  return `${sign}${formatted}`;
}

function trimResult(n: number): string {
  if (!Number.isFinite(n)) return "Error";
  // Avoid floating point artifacts while keeping reasonable precision.
  const rounded = parseFloat(n.toPrecision(12));
  if (!Number.isFinite(rounded)) return "Error";
  const str = String(rounded);
  // Guard against extremely long representations.
  if (str.replace("-", "").replace(".", "").length > 14) {
    return rounded.toExponential(8).replace(/\.?0+e/, "e");
  }
  return str;
}

function calculate(a: number, b: number, op: Operator): number {
  switch (op) {
    case "+":
      return a + b;
    case "-":
      return a - b;
    case "×":
      return a * b;
    case "÷":
      return b === 0 ? NaN : a / b;
  }
}

function operatorSymbol(op: Operator): string {
  return op;
}

const buttons: Array<{
  label: string;
  value: string;
  kind: "digit" | "operator" | "action" | "equals";
  span?: number;
  ariaLabel?: string;
}> = [
  { label: "AC", value: "clear", kind: "action", ariaLabel: "All clear" },
  { label: "+/−", value: "sign", kind: "action", ariaLabel: "Toggle sign" },
  { label: "%", value: "percent", kind: "action", ariaLabel: "Percent" },
  { label: "÷", value: "÷", kind: "operator", ariaLabel: "Divide" },
  { label: "7", value: "7", kind: "digit" },
  { label: "8", value: "8", kind: "digit" },
  { label: "9", value: "9", kind: "digit" },
  { label: "×", value: "×", kind: "operator", ariaLabel: "Multiply" },
  { label: "4", value: "4", kind: "digit" },
  { label: "5", value: "5", kind: "digit" },
  { label: "6", value: "6", kind: "digit" },
  { label: "−", value: "-", kind: "operator", ariaLabel: "Subtract" },
  { label: "1", value: "1", kind: "digit" },
  { label: "2", value: "2", kind: "digit" },
  { label: "3", value: "3", kind: "digit" },
  { label: "+", value: "+", kind: "operator", ariaLabel: "Add" },
  { label: "0", value: "0", kind: "digit", span: 2 },
  { label: ".", value: ".", kind: "digit", ariaLabel: "Decimal point" },
  { label: "=", value: "=", kind: "equals", ariaLabel: "Equals" },
];

export function Calculator() {
  const [state, setState] = useState<CalcState>(initialState);

  const inputDigit = useCallback((digit: string) => {
    setState((prev) => {
      if (prev.display === "Error") {
        return { ...initialState, display: digit === "." ? "0." : digit };
      }
      if (prev.waitingForOperand) {
        return {
          ...prev,
          display: digit === "." ? "0." : digit,
          waitingForOperand: false,
          justEvaluated: false,
        };
      }
      if (digit === ".") {
        if (prev.display.includes(".")) return prev;
        return { ...prev, display: prev.display + ".", justEvaluated: false };
      }
      if (prev.justEvaluated) {
        return { ...initialState, display: digit };
      }
      if (prev.display === "0") {
        return { ...prev, display: digit };
      }
      if (prev.display.replace("-", "").replace(".", "").length >= 14) {
        return prev;
      }
      return { ...prev, display: prev.display + digit };
    });
  }, []);

  const inputOperator = useCallback((nextOperator: Operator) => {
    setState((prev) => {
      if (prev.display === "Error") return prev;
      const inputValue = parseFloat(prev.display);

      if (prev.previous === null) {
        return {
          ...prev,
          previous: inputValue,
          operator: nextOperator,
          waitingForOperand: true,
          expression: `${trimResult(inputValue)} ${operatorSymbol(nextOperator)}`,
          justEvaluated: false,
        };
      }

      if (prev.operator && !prev.waitingForOperand) {
        const result = calculate(prev.previous, inputValue, prev.operator);
        const resultStr = trimResult(result);
        return {
          display: resultStr,
          previous: resultStr === "Error" ? null : result,
          operator: nextOperator,
          waitingForOperand: true,
          expression:
            resultStr === "Error" ? "" : `${resultStr} ${operatorSymbol(nextOperator)}`,
          justEvaluated: false,
        };
      }

      return {
        ...prev,
        operator: nextOperator,
        waitingForOperand: true,
        expression: `${trimResult(prev.previous)} ${operatorSymbol(nextOperator)}`,
        justEvaluated: false,
      };
    });
  }, []);

  const evaluate = useCallback(() => {
    setState((prev) => {
      if (prev.operator === null || prev.previous === null) return prev;
      if (prev.waitingForOperand) {
        // Pressing "=" repeatedly after choosing an operator: treat as no-op.
        return prev;
      }
      const inputValue = parseFloat(prev.display);
      const result = calculate(prev.previous, inputValue, prev.operator);
      const resultStr = trimResult(result);
      const expr = `${trimResult(prev.previous)} ${operatorSymbol(prev.operator)} ${trimResult(inputValue)} =`;
      return {
        display: resultStr,
        previous: null,
        operator: null,
        waitingForOperand: false,
        expression: expr,
        justEvaluated: true,
      };
    });
  }, []);

  const clearAll = useCallback(() => {
    setState(initialState);
  }, []);

  const toggleSign = useCallback(() => {
    setState((prev) => {
      if (prev.display === "Error" || prev.display === "0") return prev;
      const next = prev.display.startsWith("-") ? prev.display.slice(1) : `-${prev.display}`;
      return { ...prev, display: next };
    });
  }, []);

  const percent = useCallback(() => {
    setState((prev) => {
      if (prev.display === "Error") return prev;
      const value = parseFloat(prev.display);
      if (!Number.isFinite(value)) return prev;
      // If there's a pending operation, treat % as "percentage of previous" (common calculator behavior).
      if (prev.previous !== null && prev.operator) {
        const pct = (prev.previous * value) / 100;
        return { ...prev, display: trimResult(pct) };
      }
      return { ...prev, display: trimResult(value / 100) };
    });
  }, []);

  const backspace = useCallback(() => {
    setState((prev) => {
      if (prev.display === "Error" || prev.justEvaluated || prev.waitingForOperand) {
        return prev.display === "Error" ? initialState : prev;
      }
      if (prev.display.length <= 1 || (prev.display.length === 2 && prev.display.startsWith("-"))) {
        return { ...prev, display: "0" };
      }
      return { ...prev, display: prev.display.slice(0, -1) };
    });
  }, []);

  const handlePress = useCallback(
    (value: string) => {
      if (value === "clear") return clearAll();
      if (value === "sign") return toggleSign();
      if (value === "percent") return percent();
      if (value === "=") return evaluate();
      if (value === "+" || value === "-" || value === "×" || value === "÷") {
        return inputOperator(value);
      }
      return inputDigit(value);
    },
    [clearAll, evaluate, inputDigit, inputOperator, percent, toggleSign],
  );

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey) return;
      const { key } = event;

      let value: string | null = null;
      if (/^[0-9.]$/.test(key)) value = key;
      else if (key === "+") value = "+";
      else if (key === "-") value = "-";
      else if (key === "*") value = "×";
      else if (key === "/") value = "÷";
      else if (key === "Enter" || key === "=") value = "=";
      else if (key === "Escape") value = "clear";
      else if (key === "Backspace") value = "backspace";
      else if (key === "%") value = "percent";

      if (!value) return;
      event.preventDefault();

      if (value === "backspace") {
        backspace();
        return;
      }
      handlePress(value);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [backspace, handlePress]);

  const displayValue = formatDisplay(state.display);
  const hasExpression = state.expression.length > 0;

  return (
    <div className="w-full max-w-[420px]">
      <div className="bento overflow-hidden p-4 sm:p-5">
        <div className="mb-4 flex items-center justify-between px-1">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
            <span className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-dim">
              Calculator
            </span>
          </div>
          <button
            type="button"
            onClick={backspace}
            className="inline-flex h-8 items-center gap-1.5 rounded-md px-2.5 font-mono text-[10px] uppercase tracking-[0.12em] text-muted transition-colors hover:bg-white/[0.05] hover:text-fg active:bg-white/[0.08]"
            aria-label="Backspace"
            title="Backspace"
          >
            <Delete className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Del</span>
          </button>
        </div>

        <div className="mb-4 rounded-xl border border-line bg-obsidian/70 px-4 py-4 sm:px-5">
          <div className="flex min-h-[1.5rem] items-center justify-end overflow-hidden font-mono text-[13px] tracking-[0.01em] text-dim">
            <span className={cn("truncate", !hasExpression && "opacity-0")} aria-hidden={!hasExpression}>
              {hasExpression ? state.expression : "0"}
            </span>
          </div>
          <div className="mt-2 flex items-end justify-end overflow-hidden">
            <output
              className="block max-w-full truncate text-right font-mono text-[2.6rem] font-medium leading-none tracking-[-0.03em] text-fg sm:text-[3rem]"
              aria-label="Display"
            >
              {displayValue}
            </output>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-2 sm:gap-2.5" role="group" aria-label="Calculator keys">
          {buttons.map((btn) => {
            const isOperator = btn.kind === "operator";
            const isEquals = btn.kind === "equals";
            const isAction = btn.kind === "action";
            const isCurrentOperator =
              isOperator && state.operator === btn.value && state.waitingForOperand && !state.justEvaluated;

            return (
              <button
                key={btn.value}
                type="button"
                aria-label={btn.ariaLabel ?? btn.label}
                onClick={() => handlePress(btn.value)}
                className={cn(
                  "relative flex h-14 items-center justify-center rounded-xl border text-lg font-medium transition-[background-color,border-color,color] duration-100 select-none sm:h-[3.75rem]",
                  "active:translate-y-px",
                  btn.span === 2 && "col-span-2",
                  isEquals &&
                    "border-accent/40 bg-accent text-[#04130d] shadow-[0_10px_30px_-14px_rgba(16,185,129,0.6)] hover:bg-accent-bright active:brightness-95",
                  isOperator &&
                    !isCurrentOperator &&
                    "border-line bg-accent-soft text-accent-bright hover:border-accent/30 hover:bg-accent/20",
                  isCurrentOperator &&
                    "border-accent/50 bg-accent/25 text-accent-bright ring-1 ring-inset ring-accent/40",
                  isAction &&
                    "border-line bg-white/[0.035] text-muted hover:border-line-strong hover:bg-white/[0.06] hover:text-fg",
                  btn.kind === "digit" &&
                    "border-line bg-surface-raised/70 text-fg hover:border-line-strong hover:bg-surface-raised",
                )}
              >
                {btn.label}
              </button>
            );
          })}
        </div>

        <p className="mt-4 px-1 text-center font-mono text-[10px] tracking-[0.06em] text-dim">
          Tip: you can also use your keyboard
        </p>
      </div>
    </div>
  );
}
