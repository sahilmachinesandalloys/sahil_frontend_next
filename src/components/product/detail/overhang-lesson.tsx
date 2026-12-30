"use client";

import { useId, useState } from "react";
import { EnquiryButton } from "@/components/enquiry/enquiry-button";
import { Reveal } from "@/components/motion/reveal";
import { Icon } from "@/components/ui/icon";
import type { ProductDetail } from "@/data/product-details";
import { DetailHeading, DetailSection, detailLink, detailText } from "./detail-section";

interface OverhangLessonProps {
  overhang: ProductDetail["overhang"];
  code: string;
  context: string;
}

const mm = (value: number) => `${value.toLocaleString("en-IN")} mm`;
/** Radius of the table in the drawing. */
const TABLE = 65;

function OverhangDrawing({ table, flange, over, text }: { table: number; flange: number; over: number; text: string }) {
  const id = useId();
  const radius = (TABLE * flange) / table;
  // The leader line starts at the edge of the flange, at 45 degrees.
  const x = 117 + radius / Math.SQRT2;
  const y = 116 - radius / Math.SQRT2;
  const label = "fill-current text-[15px]";
  const size = "fill-white text-[20px] font-bold";

  return (
    <svg
      viewBox="0 0 448 232"
      role="img"
      aria-label={text}
      fill="none"
      className="mx-auto my-3 max-h-[264px] w-full max-w-[510px] rounded-sm border border-white/45"
    >
      <defs>
        <pattern id={`${id}-hatch`} patternUnits="userSpaceOnUse" width="7" height="7" patternTransform="rotate(38)">
          <path d="M0 0V7" stroke="#ff783d" strokeOpacity=".75" strokeWidth="1.9" />
        </pattern>
        <pattern id={`${id}-net`} width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M20 0H0V20" stroke="#b3c4cc" strokeOpacity=".15" strokeWidth=".8" />
        </pattern>
      </defs>
      <rect width="448" height="232" fill={`url(#${id}-net)`} />
      <g transform="translate(117 116)" strokeWidth="1.4">
        <circle r={radius} fill={`url(#${id}-hatch)`} stroke="#ff824e" strokeWidth="2" />
        <circle r={TABLE} fill="#3c4c54" stroke="#ecf0f2" />
        <circle r="60" stroke="#899ca5" />
        <circle r="45" stroke="#90a4af" strokeWidth=".8" />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
          <g key={angle} transform={`rotate(${angle})`} stroke="#97abb6" strokeWidth="1" fill="#1b292f">
            <path d="M-2-58H2V-23H-2Z" />
            <circle cy="-52" r="2.5" />
          </g>
        ))}
        <circle r="20" stroke="#9eb2bd" />
        <circle r="11" stroke="#dee8ee" fill="#1a262d" />
        <path d="M-105 0H105M0-107V107" stroke="#c6d9e1" strokeWidth="1" strokeDasharray="8 4 1 4" />
      </g>
      <path d={`M${x} ${y} 205 28H243`} stroke="#ff8957" strokeWidth="1.4" />
      <circle cx={x} cy={y} r="3.4" fill="#ff8957" />
      <path d="M174 86 210 99H243" stroke="#d3dfe5" strokeWidth="1.3" />
      <circle cx="174" cy="86" r="3.4" fill="#d3dfe5" />
      <g className="text-[#ff9466]">
        <text x="253" y="34" className={label}>
          Flange diameter
        </text>
        <text x="253" y="206" className="fill-current text-[18px] font-bold">
          {over} mm per side
        </text>
      </g>
      <text x="253" y="58" className={size}>
        Ø{mm(flange)}
      </text>
      <g className="text-[#c5d1d6]">
        <text x="253" y="104" className={label}>
          Table diameter
        </text>
        <text x="282" y="179" className={label}>
          Overhang
        </text>
      </g>
      <text x="253" y="128" className={size}>
        Ø{mm(table)}
      </text>
      <rect x="253" y="164" width="19" height="19" stroke="#ff8957" fill={`url(#${id}-hatch)`} />
    </svg>
  );
}

/** Lesson with a slider: how far a flange stands out over the table. */
export function OverhangLesson({ overhang, code, context }: OverhangLessonProps) {
  const { title, text, table, max, example } = overhang;
  const [flange, setFlange] = useState(example);
  const over = (flange - table) / 2;
  const result = `A centred Ø${mm(flange)} flange ${
    over ? `projects ${over} mm beyond the table on each side.` : "matches the table diameter."
  }`;

  return (
    <DetailSection id="academy">
      <div className="grid items-center gap-[22px] md:grid-cols-2 md:gap-[52px]">
        <Reveal from="left">
          <DetailHeading eyebrow="CNC Academy" title={title} />
          <div className={`mb-[9px] mt-5 grid gap-[9px] ${detailText}`}>
            {text.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <EnquiryButton
            kind="engineering"
            className={detailLink}
            label={
              <>
                <Icon name="chat" className="size-[21px]" /> Check my component →
              </>
            }
            context={context}
            message={`${code} — Check a component\n${result}`}
          />
        </Reveal>
        <Reveal from="right" className="rounded-card bg-[#0a293e] p-4 text-white md:p-[22px]">
          <div className="flex items-center justify-between text-[13px] leading-[1.55] text-[#d0e4eb]">
            <h3 className="text-xl font-bold leading-[1.22] tracking-[-0.026em] text-white">Flange overhang</h3>
            Top view
          </div>
          <OverhangDrawing table={table} flange={flange} over={over} text={result} />
          <label className="block text-sm font-bold leading-[1.55]">
            Adjust the flange diameter
            <input
              type="range"
              min={table}
              max={max}
              step={10}
              value={flange}
              aria-valuetext={`${flange} millimetres`}
              onChange={(event) => setFlange(Number(event.target.value))}
              className="my-2 block h-6 w-full cursor-pointer accent-[#e8743c]"
            />
          </label>
          <div aria-hidden="true" className="flex justify-between text-[13px] leading-[1.55] text-[#d0e4eb]">
            <span>{mm(table)}</span>
            <span>{mm(max)}</span>
          </div>
          <p aria-live="polite" className="mb-3 mt-3 text-[17px] font-bold leading-[1.4]">
            {result}
          </p>
          <p className="text-[13px] leading-[1.4] text-[#cee0ed]">
            Geometry example only. Clearance and workholding require a separate check.
          </p>
        </Reveal>
      </div>
    </DetailSection>
  );
}
