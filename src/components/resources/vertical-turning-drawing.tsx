/** Simple side view of vertical turning. */
export function VerticalTurningDrawing() {
  return (
    <figure className="my-7 rounded-card border border-[#d7dbdb] bg-white p-[18px] md:p-8">
      <svg
        className="mx-auto w-full max-w-[560px]"
        role="img"
        aria-label="Side view of a turning tool above a ring on a rotary table, with the vertical axis shown through the centre"
        viewBox="0 0 520 260"
        fill="none"
        stroke="#153858"
        strokeWidth="2"
      >
        <path d="M50 185h265v28H50z" fill="#bcccd4" />
        <path d="M66 185v-45h234v45z" fill="#fff" />
        <path d="M120 185v-45m126 45v-45" strokeDasharray="4 4" />
        <path d="M183 20v218" strokeDasharray="10 6" stroke="#f97320" />
        <path d="M253 30h28v89l-28 16Z" fill="#153858" />
        <path d="M253 120v15l13-7Z" fill="#f97320" stroke="#f97320" />
        <path d="M135 94c-53-35 130-35 90-2q-37 21-87 4m10-6-11 6 8 12" />
        <path d="M284 69h60m-42 90h42m-28 41h28" />
        <g fontSize="18" stroke="none" fill="#153858">
          <text x="355" y="75">
            Cutting tool
          </text>
          <text x="355" y="165">
            Workpiece
          </text>
          <text x="355" y="206">
            Rotary table
          </text>
        </g>
      </svg>
      <figcaption className="text-center pt-3 text-sm leading-[1.68] text-[#485158]">
        Vertical turning · side view, schematic
      </figcaption>
    </figure>
  );
}
