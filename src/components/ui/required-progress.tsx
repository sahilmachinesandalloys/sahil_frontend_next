interface RequiredProgressProps {
  filled: number;
  total: number;
  /** Moves to the next empty field. Leave it out when all are filled. */
  onNext?: () => void;
}

/** Bar under a form that shows how many required fields are filled. */
export function RequiredProgress({ filled, total, onNext }: RequiredProgressProps) {
  return (
    <div className="mt-[18px] flex flex-wrap items-center gap-x-4 gap-y-[9px] border-t border-[#dce0de] py-3 text-sm font-semibold text-body">
      <span role="status">
        {filled} of {total} required fields filled
      </span>
      <span
        aria-hidden="true"
        className="h-1.5 flex-1 basis-full overflow-hidden rounded-full bg-[#e6e9e7] sm:min-w-20 sm:basis-0"
      >
        <span
          style={{ width: `${(filled / total) * 100}%` }}
          className="block h-full bg-linear-to-r from-[#990400] to-[#ff8a00] transition-[width] duration-500"
        />
      </span>
      {onNext && (
        <button type="button" onClick={onNext} className="min-h-[31px] text-[#a6350d] underline underline-offset-4">
          Next required field
        </button>
      )}
    </div>
  );
}
