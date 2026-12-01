import { Link } from "react-router-dom";
import Pill from "./Pill";
import Article from "./Article";
import data from '../../posts.json'

export default function Articles() {
    const mainPosts = data.posts.slice(0,3);
      console.log(mainPosts[0].slug);
      
  return (
    <div className="py-24 bg-[#0a0a0a] relative overflow-hidden">
      <div className="absolute top-0 right-0 w-full h-full bg-linear-to-l from-orange-500/5 to-transparent"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-4">
          <div>
            <Pill text={"مميز"}/>
            <h1 className="text-white text-6xl mb-5">مقالات مختارة</h1>
            <p className="text-neutral-500">محتوى منتقى لبدء رحلة تعلمك</p>
          </div>
          <Link
            to="/blog"
            className="group inline-flex items-center gap-2 px-5 py-2.5 bg-linear-to-r from-orange-500 to-orange-600 text-white rounded-xl font-medium transition-all duration-300 hover:-translate-y-0.5"
          >
            عرض الكل
            <i className="fa-solid fa-arrow-right w-4 h-4 group-hover:-translate-x-1 transition-transform rotate-180"></i>
          </Link>
        </div>
      </div>

      <div className="space-y-6">
        {mainPosts.map(post => <Article link={post.slug} img={post.image} author={post.author.name} avatar={post.author.avatar} cat={post.category} date={post.date} title={post.title} readTime={post.readTime} excerpt={post.excerpt}/>)}
      </div>
    </div>
  );
}
