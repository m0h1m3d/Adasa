export default function Pill({ text }) {
  return (
    <div
      className={`flex items-center bg-[#f973161a] gap-1 rounded-full border-[0.1px] border-orange-500 p-2 mb-10 justify-evenly w-fit mx-auto px-6`}
    >
      <span className="animate-pulse rounded-full bg-orange-500 size-1.5"></span>
      <span className="text-sm font-medium text-neutral-300">{text} </span>
      <span className="animate-pulse rounded-full bg-orange-500 size-1.5"></span>
    </div>
  );
}
