/** Ruler marks along the bottom of a photo. */
export function Ruler() {
  return (
    <span
      aria-hidden="true"
      className="absolute inset-x-0 bottom-0 h-1.5 bg-[repeating-linear-gradient(90deg,#f58a54_0_1px,transparent_1px_10px)]"
    />
  );
}
