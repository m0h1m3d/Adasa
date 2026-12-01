import { Link } from "react-router-dom";

export default function MightLike() {
  return (
    <Link
      to="/blog/street-photography-guide"
      className="group relative bg-[#111111] rounded-2xl overflow-hidden border border-[#262626] hover:border-orange-500/30 transition-all duration-500"
    >
      <div className="relative h-48 overflow-hidden">
        <img
          alt="تصوير الشارع: فن التقاط الحياة اليومية"
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          src="https://images.unsplash.com/photo-1517732306149-e8f829eb588a?w=800&amp;h=400&amp;fit=crop"
        />
        <div className="absolute inset-0 bg-linear-to-t from-[#111111] to-transparent"></div>
        <span className="absolute top-4 right-4 px-3 py-1 bg-orange-500 text-white text-xs font-bold rounded-full">
          بورتريه
        </span>
      </div>
      <div className="p-5">
        <h3 className="font-bold text-white group-hover:text-orange-500 transition-colors line-clamp-2 mb-3">
          تصوير الشارع: فن التقاط الحياة اليومية
        </h3>
        <div className="flex items-center justify-between text-sm text-neutral-500">
          <span className="flex items-center gap-2">
            <img
              alt="نادر سعيد"
              className="w-6 h-6 rounded-full"
              src="https://images.unsplash.com/photo-1566492031773-4f4e44671857?w=100&amp;h=100&amp;fit=crop&amp;crop=face"
            />
            نادر سعيد
          </span>
          <span>7 دقائق للقراءة</span>
        </div>
      </div>
    </Link>
  );
}
