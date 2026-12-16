"use client";

import { useId } from "react";

import type { ProjectGlyph } from "@/lib/types";

const ACCENT = "#10B981";
const LINE = "rgba(255,255,255,0.16)";
const FILL = "rgba(255,255,255,0.035)";
const TEXT = "rgba(255,255,255,0.38)";
const MONO = "ui-monospace, SFMono-Regular, Menlo, monospace";

function GridPattern({ id }: { id: string }) {
  return (
    <>
      <defs>
        <pattern id={id} width="20" height="20" patternUnits="userSpaceOnUse">
          <path
            d="M 20 0 L 0 0 0 20"
            fill="none"
            stroke="rgba(255,255,255,0.055)"
            strokeWidth="0.6"
          />
        </pattern>
      </defs>
      <rect width="320" height="200" fill={`url(#${id})`} />
    </>
  );
}

function Box({
  x,
  y,
  width,
  height,
  label,
  accent = false,
}: {
  x: number;
  y: number;
  width: number;
  height: number;
  label: string;
  accent?: boolean;
}) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        rx="5"
        fill={accent ? "rgba(16,185,129,0.10)" : FILL}
        stroke={accent ? "rgba(16,185,129,0.55)" : LINE}
        strokeWidth="1"
      />
      <text
        x={x + width / 2}
        y={y + height / 2 + 3}
        textAnchor="middle"
        fill={accent ? ACCENT : TEXT}
        fontSize="7.5"
        fontFamily={MONO}
        letterSpacing="1.1"
      >
        {label}
      </text>
    </g>
  );
}

function FlowDiagram() {
  return (
    <>
      <Box x={16} y={72} width={62} height={32} label="CLIENT" />
      <Box x={110} y={72} width={62} height={32} label="API" accent />
      <Box x={204} y={30} width={62} height={30} label="WORKER" />
      <Box x={204} y={114} width={62} height={30} label="POSTGRES" accent />
      <Box x={110} y={138} width={62} height={28} label="REDIS" />
      <path d="M78 88 H110" stroke={ACCENT} strokeWidth="1.2" />
      <path d="M172 82 C190 82 190 45 204 45" stroke={LINE} fill="none" />
      <path d="M172 94 C190 94 190 129 204 129" stroke={LINE} fill="none" />
      <path d="M141 104 V138" stroke={LINE} strokeDasharray="3 3" />
      <circle cx="110" cy="88" r="2.2" fill={ACCENT} />
      <circle cx="204" cy="45" r="2.2" fill={ACCENT} />
      <circle cx="204" cy="129" r="2.2" fill={ACCENT} />
      <text x="16" y="24" fill={TEXT} fontSize="7" fontFamily={MONO} letterSpacing="1.4">
        REQUEST PATH
      </text>
      <text x="220" y="176" fill={TEXT} fontSize="7" fontFamily={MONO} letterSpacing="1">
        OUTBOX
      </text>
    </>
  );
}

function LedgerDiagram() {
  return (
    <>
      <rect
        x="18"
        y="30"
        width="156"
        height="140"
        rx="6"
        fill={FILL}
        stroke={LINE}
      />
      <text x="32" y="48" fill={TEXT} fontSize="7" fontFamily={MONO} letterSpacing="1.3">
        JOURNAL
      </text>
      {[0, 1, 2, 3, 4, 5].map((row) => (
        <g key={row}>
          <rect
            x="32"
            y={62 + row * 16}
            width={row % 3 === 0 ? 72 : 102}
            height="5"
            rx="2"
            fill={row === 2 ? "rgba(16,185,129,0.6)" : "rgba(255,255,255,0.10)"}
          />
          <rect
            x="132"
            y={62 + row * 16}
            width="26"
            height="5"
            rx="2"
            fill="rgba(255,255,255,0.16)"
          />
        </g>
      ))}
      <path d="M174 100 H210" stroke={ACCENT} strokeWidth="1.2" />
      <circle cx="210" cy="100" r="3" fill={ACCENT} />
      <rect
        x="222"
        y="62"
        width="78"
        height="76"
        rx="6"
        fill="rgba(16,185,129,0.07)"
        stroke="rgba(16,185,129,0.4)"
      />
      <text x="261" y="90" textAnchor="middle" fill={ACCENT} fontSize="16" fontFamily={MONO}>
        Σ 0
      </text>
      <text x="261" y="106" textAnchor="middle" fill={TEXT} fontSize="6.5" fontFamily={MONO}>
        BALANCED
      </text>
      <text x="261" y="119" textAnchor="middle" fill={TEXT} fontSize="6.5" fontFamily={MONO}>
        JOURNAL
      </text>
      <text x="18" y="188" fill={TEXT} fontSize="7" fontFamily={MONO} letterSpacing="1.2">
        DEBITS = CREDITS
      </text>
      <path d="M264 138 V160" stroke={LINE} strokeDasharray="3 3" />
      <rect
        x="222"
        y="160"
        width="78"
        height="18"
        rx="4"
        fill={FILL}
        stroke={LINE}
      />
      <text x="261" y="172" textAnchor="middle" fill={TEXT} fontSize="6.5" fontFamily={MONO}>
        IDEMPOTENCY
      </text>
    </>
  );
}

function KernelDiagram() {
  return (
    <>
      <rect
        x="20"
        y="34"
        width="120"
        height="132"
        rx="6"
        fill={FILL}
        stroke={LINE}
      />
      <text x="34" y="51" fill={TEXT} fontSize="7" fontFamily={MONO} letterSpacing="1.2">
        RUN QUEUES
      </text>
      {[0, 1, 2].map((lane) => (
        <g key={lane}>
          <text
            x="34"
            y={72 + lane * 34}
            fill={lane === 0 ? ACCENT : TEXT}
            fontSize="6.5"
            fontFamily={MONO}
          >
            Q{lane}
          </text>
          {[0, 1, 2].map((item) => (
            <rect
              key={item}
              x={52 + item * 24}
              y={63 + lane * 34}
              width="18"
              height="14"
              rx="3"
              fill={lane === 0 && item === 0 ? "rgba(16,185,129,0.28)" : "rgba(255,255,255,0.08)"}
              stroke={lane === 0 && item === 0 ? "rgba(16,185,129,0.55)" : LINE}
            />
          ))}
        </g>
      ))}
      <path d="M140 100 H180" stroke={ACCENT} strokeWidth="1.2" />
      <rect
        x="182"
        y="54"
        width="112"
        height="92"
        rx="7"
        fill="rgba(16,185,129,0.07)"
        stroke="rgba(16,185,129,0.4)"
      />
      <text x="238" y="86" textAnchor="middle" fill={ACCENT} fontSize="8" fontFamily={MONO} letterSpacing="1.5">
        CPU
      </text>
      <text x="238" y="104" textAnchor="middle" fill={TEXT} fontSize="6.5" fontFamily={MONO}>
        TIMER / TRAP
      </text>
      <text x="238" y="122" textAnchor="middle" fill={TEXT} fontSize="6.5" fontFamily={MONO}>
        CSW 10k
      </text>
      <path d="M238 146 V168" stroke={LINE} strokeDasharray="3 3" />
      <rect x="196" y="168" width="84" height="16" rx="4" fill={FILL} stroke={LINE} />
      <text x="238" y="179" textAnchor="middle" fill={TEXT} fontSize="6.5" fontFamily={MONO}>
        AGING +500t
      </text>
    </>
  );
}

function RaftDiagram() {
  return (
    <>
      <path
        d="M86 70 L234 70 L160 152 Z"
        fill="rgba(16,185,129,0.025)"
        stroke={LINE}
        strokeDasharray="3 4"
      />
      <Box x={50} y={48} width={70} height={36} label="LEADER" accent />
      <Box x={200} y={48} width={70} height={36} label="FOLLOWER" />
      <Box x={125} y={140} width={70} height={34} label="FOLLOWER" />
      <path d="M120 66 H200" stroke={ACCENT} strokeWidth="1.2" />
      <path d="M116 84 C122 120 140 140 145 140" stroke={LINE} fill="none" />
      <path d="M204 84 C198 120 180 140 175 140" stroke={LINE} fill="none" />
      <circle cx="160" cy="66" r="2.4" fill={ACCENT} />
      <text x="152" y="40" fill={TEXT} fontSize="6.5" fontFamily={MONO}>
        APPEND
      </text>
      <text x="204" y="196" fill={TEXT} fontSize="7" fontFamily={MONO} letterSpacing="1">
        QUORUM = 2 / 3
      </text>
      <text x="20" y="24" fill={TEXT} fontSize="7" fontFamily={MONO} letterSpacing="1.4">
        TERM · LOG · SNAPSHOT
      </text>
      <rect x="20" y="166" width="96" height="24" rx="4" fill={FILL} stroke={LINE} />
      <text x="68" y="181" textAnchor="middle" fill={TEXT} fontSize="6.5" fontFamily={MONO}>
        WAL + FSYNC
      </text>
    </>
  );
}

export function ProjectDiagram({
  glyph,
  title,
}: {
  glyph: ProjectGlyph;
  title: string;
}) {
  const rawId = useId();
  const patternId = `project-grid-${rawId.replace(/[^a-zA-Z0-9_-]/g, "")}`;

  return (
    <svg
      viewBox="0 0 320 200"
      className="h-auto w-full"
      role="img"
      aria-label={`${title} architecture schematic`}
    >
      <GridPattern id={patternId} />
      {glyph === "flow" ? <FlowDiagram /> : null}
      {glyph === "ledger" ? <LedgerDiagram /> : null}
      {glyph === "kernel" ? <KernelDiagram /> : null}
      {glyph === "raft" ? <RaftDiagram /> : null}
    </svg>
  );
}
