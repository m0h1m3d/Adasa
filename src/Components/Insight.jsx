export default function Insight({icon, number,text}) {
  return (
    <div className="bg-[#161616cc]  border border-[#262626] rounded-2xl p-4 transition-all hover:scale-105">
      <i className={`fa-solid fa-${icon} text-orange-500 text-2xl`}></i>
      <h1 className="text-orange-400 font-bold">{number}</h1>
      <p className="text-neutral-500">{text}</p>
    </div>
  );
}
