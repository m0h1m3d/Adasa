import { Link } from "react-router-dom";

export default function LatestArticle({title,img, cat, date, excerpt, avatar, author, role}) {
  return (
    <div className="group hover:-translate-y-1 rounded-xl border border-neutral-500/20 transition-all bg-neutral-900 overflow-hidden">
      <Link to={"/blog/camera-settings-basics"}>
        <div className="relative h-52 overflow-hidden">
          <img
            alt={title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
            src={img}
          />
          <div className="absolute top-4 right-4">
            <span className="px-3 py-1 bg-[#0a0a0a]/80 backdrop-blur-sm text-white text-xs font-semibold rounded-full border border-[#333333]">
              {cat}
            </span>
          </div>
        </div>
        <div className="p-6">
          <div className="flex items-center gap-3 text-sm text-neutral-500 mb-3">
            <span className="flex items-center gap-1">
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                ></path>
              </svg>
              7 دقائق للقراءة
            </span>
            <span class="w-1 h-1 bg-neutral-600 rounded-full"></span>
            <span>{date}</span>
          </div>
          <h3 className="text-xl font-bold text-white mb-3 group-hover:text-orange-500 transition-colors duration-300 line-clamp-2 leading-tight">
{title}          </h3>
          <p className="text-neutral-400 mb-5 line-clamp-2 text-sm leading-relaxed">
            {excerpt}
          </p>
          <div className="flex items-center justify-between pt-4 border-t border-[#262626]">
            <div className="flex items-center gap-3">
              <img
                alt={author}
                className="w-9 h-9 rounded-full object-cover ring-2 ring-[#262626]"
                src={avatar}
              />
              <div>
                <p className="text-sm font-medium text-white">{author}</p>
                <p className="text-xs text-neutral-500">{role}</p>
              </div>
            </div>
            <div className="w-8 h-8 rounded-full bg-orange-500/10 flex items-center justify-center group-hover:bg-orange-500 transition-colors duration-300 border border-orange-500/20 group-hover:border-transparent">
              <i className="fa-solid fa-arrow-left text-orange-500 group-hover:text-white"></i>
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
}
