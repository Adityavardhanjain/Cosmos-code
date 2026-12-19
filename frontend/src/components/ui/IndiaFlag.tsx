/** The Indian tricolour as SVG (Windows doesn't draw flag emoji). */
export function IndiaFlag({ className = "h-7 w-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 30 20" className={`${className} inline-block overflow-hidden rounded-[3px] shadow`} aria-hidden>
      <rect width="30" height="20" fill="#ffffff" />
      <rect width="30" height="6.67" fill="#ff9933" />
      <rect y="13.33" width="30" height="6.67" fill="#138808" />
      <circle cx="15" cy="10" r="2.6" fill="none" stroke="#000080" strokeWidth="0.5" />
      <circle cx="15" cy="10" r="0.5" fill="#000080" />
    </svg>
  );
}
