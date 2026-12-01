import { Link } from "react-router-dom";

export default function Article({
  img,
  author,
  avatar,
  cat,
  readTime,
  title,
  date,
  excerpt,
  link
}) {
  return (
    <div className="group relative bg-[#161616] rounded-3xl overflow-hidden border border-[#262626] hover:border-orange-500/30 transition-all duration-500">
      <Link to={`/blog/${link}`}>
        <div className="grid md:grid-cols-2 gap-0">
          <div className="relative h-72 md:h-100 overflow-hidden">
            <img
              alt={title}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
              src={img}
            ></img>
          </div>
          <div className="p-8 md:p-10 flex flex-col justify-center bg-[#161616]">
            <div className="flex items-center gap-3 mb-4">
              <span className="px-3 py-1 bg-orange-500/10 text-orange-500 text-xs font-semibold rounded-full border border-orange-500/20">
                {cat}
              </span>
              <span className="flex items-center gap-1 text-sm text-neutral-500">
                <i className="fa-solid fa-clock"></i>
                {readTime}
              </span>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4 group-hover:text-orange-500 transition-colors duration-300 leading-tight">
              {title}
            </h2>
            <p className="text-neutral-400 mb-6 line-clamp-3 leading-relaxed">
              {excerpt}
            </p>
            <div className="flex items-center justify-between mt-auto">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <img
                    alt={author}
                    className="w-12 h-12 rounded-full object-cover ring-2 ring-[#262626] shadow-md"
                    src={avatar}
                  />
                  <div className="absolute -bottom-1 -left-1 w-4 h-4 bg-orange-500 rounded-full border-2 border-[#161616]"></div>
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">{author}</p>
                  <p className="text-xs text-neutral-500">{date}</p>
                </div>
              </div>
              <span className="inline-flex items-center gap-2 text-orange-500 font-semibold text-sm group-hover:gap-3 transition-all duration-300">
                اقرأ المقال
                <i className="fa-solid fa-arrow-left"></i>
              </span>
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
}
