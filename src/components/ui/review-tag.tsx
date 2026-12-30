/** Marks a value that Engineering still has to confirm. */
export function ReviewTag() {
  return (
    <span
      title="Engineering will confirm this value"
      className="inline-block rounded-sm bg-[#fff0d9] px-1.5 py-0.5 align-middle text-[0.65rem] font-bold leading-none tracking-normal text-[#7a4200]"
    >
      Review
    </span>
  );
}
