/** Points Engineering will ask about. */
export function FactorList({ factors }: { factors: string[] }) {
  return (
    <ul className="mb-[18px] mt-3 grid list-disc gap-[5px] pl-5 text-body marker:text-brand">
      {factors.map((factor) => (
        <li key={factor}>{factor}</li>
      ))}
    </ul>
  );
}
