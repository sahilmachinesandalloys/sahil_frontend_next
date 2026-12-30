/** Technical drawing on blue paper with numbered notes. */
export function Blueprint({ notes }: { notes: string[] }) {
  return (
    <div className="flex flex-col justify-between rounded-card bg-[#084682] bg-[linear-gradient(rgb(255_255_255/0.06)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/0.06)_1px,transparent_1px)] bg-size-[22px_22px] px-2.5 pb-4 pt-2 shadow-[6px_6px_0_rgb(182_74_25/0.12)] md:px-6">
      <svg
        aria-hidden="true"
        viewBox="0 0 440 280"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-[158px] w-full text-[#cfe9ff] md:h-[clamp(190px,16.44vw,290px)]"
      >
        <path
          opacity=".9"
          d="M55 170 250 210 380 142 182 106Z M55 170v17l195 41 130-68v-18 M250 210v18 M100 153V80l32-16 182 33v70 M100 80l181 35 33-18 M281 115v68 M128 155v-50l128 25v51 M152 145l85 17 M95 239l41-22m-27 16-31-6m31 6v-40"
        />
        <path
          stroke="#ff8150"
          strokeWidth="3"
          pathLength={1}
          d="M95 73l32-16 190 33"
          className="[stroke-dasharray:1] motion-safe:animate-draw-line"
        />
      </svg>
      <ol className="grid grid-cols-3 gap-1.5 text-center text-sm font-bold leading-[1.35]">
        {notes.map((note, i) => (
          <li key={note}>
            <span className="block text-xs leading-[1.6] text-[#8adcff]">0{i + 1}</span>
            {note}
          </li>
        ))}
      </ol>
    </div>
  );
}
