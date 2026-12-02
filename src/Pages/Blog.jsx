import FilterBtn from "../Components/FilterBtn";
import Pill from "../Components/Pill";
import { useState } from "react";
import data from "../../posts.json";
import PostCard from "../Components/PostCard";
import PaginationBtn from "../Components/PaginationBtn";

export default function Blog() {
  const[searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("جميع المقالات");
  const [activeLayout, setActiveLayout] = useState("grid");
  const posts = data.posts;
  const searchedPosts = posts.filter((post) =>
    post.title.toLowerCase().includes(searchQuery.toLowerCase())
  );
  const filteredPosts =
    activeCategory === "جميع المقالات"
      ? searchedPosts
      : searchedPosts.filter((post) => post.category === activeCategory);
  const CATEGORIES = [
    "جميع المقالات",
    "إضاءة",
    "بورتريه",
    "مناظر طبيعية",
    "تقنيات",
    "معدات",
  ];

  function handleFilter(category) {
    setActiveCategory(category);
  }

  return (
    <div className="flex grow pt-20">
      <div className="min-h-screen bg-[#0a0a0a] w-full">
        <div className="relative py-20 overflow-hidden">
          <div className="absolute inset-0 bg-[#0a0a0a]"></div>
          <div className="absolute inset-0 bg-[linear-linear(rgba(38,38,38,0.5)_1px,transparent_1px),linear-linear(90deg,rgba(38,38,38,0.5)_1px,transparent_1px)] bg-size-[60px_60px]"></div>
          <div className="absolute inset-0">
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-yellow-500/5 rounded-full blur-3xl"></div>
          </div>
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <Pill text={"المدونة"} />
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              استكشف <span className="linear-text">مقالاتنا</span>
            </h1>
            <p className="text-xl text-neutral-400 max-w-2xl mx-auto">
              اكتشف الدروس والرؤى وأفضل الممارسات للتطوير الحديث
            </p>
          </div>
        </div>
        <div className="sticky top-20 z-40 bg-[#0a0a0a]/90 backdrop-blur-xl border-b border-[#262626]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="relative w-full md:w-80">
                <input
                  placeholder="ابحث في المقالات..."
                  className="w-full px-5 py-3 pr-12 text-white bg-[#161616] border border-[#262626] rounded-xl focus:outline-none focus:border-orange-500 transition-all duration-300"
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <i className="fa-solid fa-search text-neutral-500"></i>
              </div>
              <div className="flex flex-wrap justify-center gap-2">
                {CATEGORIES.map((category) => (
                  <FilterBtn
                    key={category}
                    text={category}
                    active={activeCategory === category}
                    handleFilter={() => handleFilter(category)}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="mb-8 flex items-center justify-between">
            <p className="text-neutral-400">
              عرض{" "}
              <span className="font-bold text-white">
                {filteredPosts.length}
              </span>{" "}
              مقالات
              <span>
                <span className="font-bold text-orange-500 capitalize">
                  {activeCategory === "جميع المقالات"
                    ? ""
                    : " في " + activeCategory}
                </span>
              </span>
            </p>
            <div className="flex items-center gap-2">
              <div className="flex items-center bg-[#161616] border border-[#262626] rounded-xl p-1">
                <button
                  onClick={() => setActiveLayout("grid")}
                  className={`${activeLayout === 'grid' ? " bg-orange-500 text-white" : " "}  p-2 rounded-lg transition-all duration-300 text-neutral-400 cursor-pointer`}
                >
                  <i className="fa-solid fa-square"></i>
                </button>
                <button
                  className={`${activeLayout === 'list' ? " bg-orange-500 text-white " : " "}  p-2 rounded-lg transition-all duration-300 text-neutral-400 cursor-pointer`}
                  onClick={() => setActiveLayout("list")}
                >
                  <i className="fa-solid fa-list"></i>
                </button>
              </div>
              <button
                className="text-sm text-neutral-500 hover:text-orange-500 flex items-center gap-1 transition-colors cursor-pointer"
                onClick={() => setActiveCategory("جميع المقالات")}
              >
                <i className="fa-solid fa-close text-neutral-500"></i>
                مسح الفلاتر
              </button>
            </div>
          </div>
          <div
            className={`${activeLayout === "grid" ? "grid md:grid-cols-2 lg:grid-cols-3 gap-8" : "flex flex-col gap-5"} `}
          >
            {filteredPosts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
          <div className="flex justify-center items-center gap-2 mt-12">
            <PaginationBtn>
              <i className="fa-solid fa-chevron-right"></i>
            </PaginationBtn>
            <div className="flex items-center gap-1">
              <PaginationBtn>1</PaginationBtn>
              <PaginationBtn>2</PaginationBtn>
              <PaginationBtn>3</PaginationBtn>
              <PaginationBtn>4</PaginationBtn>
              <PaginationBtn>5</PaginationBtn>
            </div>
            <PaginationBtn>
              <i className="fa-solid fa-chevron-left"></i>
            </PaginationBtn>
          </div>
        </div>
      </div>
    </div>
  );
}
