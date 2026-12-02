
export default function FilterBtn({text, handleFilter, active}) {

  return (
    <button className={`cursor-pointer px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${active ? 'bg-orange-500 text-white ' : " bg-[#161616] text-neutral-400 "}  border border-[#262626] hover:border-orange-500/30`} onClick={handleFilter}>
      {text}
    </button>
  );
}
