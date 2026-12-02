export default function PaginationBtn({children}) {
  return (
    <button className="px-4 py-3 rounded-xl border transition-all duration-300 bg-[#161616] border-[#262626] text-white hover:border-orange-500/50 cursor-pointer hover:bg-[#1a1a1a]">
      {children}
    </button>
  );
}
