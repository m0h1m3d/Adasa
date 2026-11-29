import { Link } from "react-router-dom";
import Pill from "./Pill";
import data from '../../posts.json';
import LatestArticle from "./LatestArticle";

export default function Latest() {
    const mainPosts = data.posts.slice(3,6);
    console.log(mainPosts);
    
  return (
    <div className="py-24 bg-[#0a0a0a] relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-1/3 h-full bg-linear-to-r from-orange-500/5 to-transparent"></div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-4">
          <div>
            <Pill text={'الأحداث'} width={'30'}/>
            <h2 className="text-6xl text-white mb-5">أحدث المقالات</h2>
            <p className="text-neutral-500 max-w-lg">محتوى جديد طازج من المطبعة</p>
          </div>
          <Link
            className="group inline-flex items-center gap-2 text-orange-500 font-semibold hover:text-orange-400 transition-colors"
            to="/blog"
          >
            عرض جميع المقالات
            <i className="fa-solid fa-arrow-right w-5 h-5 group-hover:-translate-x-1 transition-transform rotate-180"></i>
          </Link>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {mainPosts.map(post =><LatestArticle title={post.title} avatar={post.author.avatar} author={post.author.name} role={post.author.role} excerpt={post.excerpt} date={post.date} img={post.image} cat={post.category} />)}
        </div>
      </div>
    </div>
  );
}
