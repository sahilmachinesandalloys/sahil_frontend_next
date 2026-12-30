import { cn } from "@/lib/cn";

export function IndiaFlag({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 21 14" aria-hidden="true" className={cn("h-3.5 w-[21px]", className)}>
      <path fill="#ff9238" d="M0 0h21v4.67H0z" />
      <path fill="#fff" d="M0 4.67h21v4.66H0z" />
      <path fill="#17813b" d="M0 9.33h21V14H0z" />
      <circle cx="10.5" cy="7" r="1.6" fill="none" stroke="#1b3f8b" strokeWidth=".6" />
    </svg>
  );
}
