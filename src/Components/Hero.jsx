import { Link } from "react-router-dom";
import Insight from "./Insight";
import Pill from "./Pill";

export default function Hero() {
  return (
    <div className="relative isolate min-h-screen bg-[#0a0a0a]/99 max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
      <div
        className="absolute inset-0 -z-10 
        bg-[linear-gradient(rgba(38,38,38,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(38,38,38,0.5)_1px,transparent_1px)] 
        bg-size-[60px_60px]"
      />

      <div className="relative z-10 flex flex-col items-center text-white text-center pt-10">
        <Pill text={"مرحبا بك في عدسة"} />

        <h1 className=" mb-10 text-7xl leading-tight">
          اكتشف <span className="text-orange-400">فن</span>
          <br /> التصوير الفوتوغرافي
        </h1>
        <p className="text-xl md:text-2xl text-neutral-400 mb-10 max-w-2xl mx-auto leading-relaxed">
          انغمس في أسرار المحترفين ونصائح عملية لتطوير مهاراتك في التصوير.
        </p>
        <div className="flex justify-between">
          <div className="flex flex-col sm:flex-row justify-center gap-4 mb-16">
            <Link
              className="btn-primary inline-flex items-center justify-center gap-2 group hover:-translate-y-1 transition-all bg-linear-to-r from-orange-500 to-orange-600 px-5 py-2.5 rounded-full"
              to="/blog"
              data-discover="true"
            >
              <span>استكشف المقالات</span>
              <i className="fa-solid fa-arrow-left group-hover:-translate-x-1 transition-all"></i>
            </Link>
            <Link
              className="btn-secondary inline-flex items-center justify-center gap-2 hover:border-orange-500 transition-all border-[0.1px] border-neutral-500 hover:text-orange-500 px-5 py-2.5 rounded-full"
              to="/about"
              data-discover="true"
            >
              <i className="fa-solid fa-exclamation-circle"></i>
              <span>اعرف المزيد</span>
            </Link>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto w-full px-10">
          <Insight icon={"book"} number={"+50"} text={"مقالة"} />
          <Insight icon={"people-group"} number={"+10ألف"} text={"قارئ"} />
          <Insight icon={"folder-open"} number={"4"} text={"تصنيفات"} />
          <Insight icon={"pen"} number={"6"} text={"كاتب"} />
        </div>
      </div>
    </div>
  );
}
