export default function SectionBadge({ children }) {
  return (
    <span className="mb-4 inline-flex items-center gap-2 rounded-full border-2 border-gray-600 bg-[#281F3B] px-3.5 py-1.5 text-[10px] font-semibold text-[#FFFFFF80] sm:px-5 sm:text-sm">
      <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#7B0043]" />
      {children}
    </span>
  );
}
