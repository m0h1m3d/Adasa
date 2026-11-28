import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faGithub,
  faXTwitter,
  faYoutube,
  faLinkedin,
} from "@fortawesome/free-brands-svg-icons";
import { Link } from "react-router-dom";
export default function Footer() {
  return (
    <div className="w-full bg-[#0a0a0a] border-t-[0.1px] border-b-[0.1px] border-neutral-50/20 p-10 text-white flex gap-3 justify-evenly">
      <div className="flex-col w-100">
        <div className="flex items-center gap-3">
          <div className="size-4 p-6 flex justify-center items-center font-bold rounded-2xl text-white text-center bg-linear-to-r from-orange-500 to-orange-600">
            ع
          </div>
          <h2>عدسة</h2>
        </div>
        <p className="text-sm text-neutral-500 mb-6 leading-relaxed w-80 mt-4">
          مدونة متخصصة في فن التصوير الفوتوغرافي، نشارك معكم أسرار المحترفين
          ونصائح عملية لتطوير مهاراتكم.
        </p>
        <div className="flex w-full gap-4">
          <FontAwesomeIcon
            icon={faXTwitter}
            className="size-20 bg-[#161616] border border-[#262626] hover:bg-linear-to-br hover:from-orange-500 hover:to-orange-600 hover:border-transparent rounded-xl flex items-center justify-center text-neutral-500 hover:text-white transition-all duration-300 hover:scale-110 cursor-pointer p-3"
          ></FontAwesomeIcon>
          <FontAwesomeIcon
            icon={faGithub}
            className="size-20 bg-[#161616] border border-[#262626] hover:bg-linear-to-br hover:from-orange-500 hover:to-orange-600 hover:border-transparent rounded-xl flex items-center justify-center text-neutral-500 hover:text-white transition-all duration-300 hover:scale-110 cursor-pointer p-3"
          ></FontAwesomeIcon>
          <FontAwesomeIcon
            icon={faLinkedin}
            className="size-20 bg-[#161616] border border-[#262626] hover:bg-linear-to-br hover:from-orange-500 hover:to-orange-600 hover:border-transparent rounded-xl flex items-center justify-center text-neutral-500 hover:text-white transition-all duration-300 hover:scale-110 cursor-pointer p-3"
          ></FontAwesomeIcon>
          <FontAwesomeIcon
            icon={faYoutube}
            className="size-20 bg-[#161616] border border-[#262626] hover:bg-linear-to-br hover:from-orange-500 hover:to-orange-600 hover:border-transparent rounded-xl flex items-center justify-center text-neutral-500 hover:text-white transition-all duration-300 hover:scale-110 cursor-pointer p-3"
          ></FontAwesomeIcon>
        </div>
      </div>
      <div>
        <h3 class="text-white font-semibold mb-6 flex items-center gap-2">
          <span class="w-8 h-0.5 bg-linear-to-r from-orange-500 to-yellow-500 rounded-full"></span>
          استكشف
        </h3>
        <ul class="space-y-4">
          <li>
            <Link
              class="text-sm text-neutral-500 hover:text-orange-500 transition-colors duration-300 flex items-center gap-2 group"
              to="/"
              data-discover="true"
            >
              <svg
                class="w-4 h-4 opacity-0 -mr-4 group-hover:opacity-100 group-hover:mr-0 transition-all duration-300 text-orange-500 rotate-180"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M9 5l7 7-7 7"
                ></path>
              </svg>
              الرئيسية
            </Link>
          </li>
          <li>
            <Link
              class="text-sm text-neutral-500 hover:text-orange-500 transition-colors duration-300 flex items-center gap-2 group"
              to="/blog"
              data-discover="true"
            >
              <svg
                class="w-4 h-4 opacity-0 -mr-4 group-hover:opacity-100 group-hover:mr-0 transition-all duration-300 text-orange-500 rotate-180"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M9 5l7 7-7 7"
                ></path>
              </svg>
              المدونة
            </Link>
          </li>
          <li>
            <Link
              class="text-sm text-neutral-500 hover:text-orange-500 transition-colors duration-300 flex items-center gap-2 group"
              to="/about"
              data-discover="true"
            >
              <svg
                class="w-4 h-4 opacity-0 -mr-4 group-hover:opacity-100 group-hover:mr-0 transition-all duration-300 text-orange-500 rotate-180"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M9 5l7 7-7 7"
                ></path>
              </svg>
              من نحن
            </Link>
          </li>
        </ul>
      </div>
      <div>
        <h3 class="text-white font-semibold mb-6 flex items-center gap-2">
          <span class="w-8 h-0.5 bg-linear-to-r from-orange-500 to-yellow-500 rounded-full"></span>
          التصنيفات
        </h3>
        <ul class="space-y-4">
          <li>
            <Link
              class="text-sm text-neutral-500 hover:text-orange-500 transition-colors duration-300 flex items-center gap-2 group"
              to="/blog?category=إضاءة"
              data-discover="true"
            >
              <svg
                class="w-4 h-4 opacity-0 -mr-4 group-hover:opacity-100 group-hover:mr-0 transition-all duration-300 text-orange-500 rotate-180"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M9 5l7 7-7 7"
                ></path>
              </svg>
              إضاءة
            </Link>
          </li>
          <li>
            <Link
              class="text-sm text-neutral-500 hover:text-orange-500 transition-colors duration-300 flex items-center gap-2 group"
              to="/blog?category=بورتريه"
              data-discover="true"
            >
              <svg
                class="w-4 h-4 opacity-0 -mr-4 group-hover:opacity-100 group-hover:mr-0 transition-all duration-300 text-orange-500 rotate-180"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M9 5l7 7-7 7"
                ></path>
              </svg>
              بورتريه
            </Link>
          </li>
          <li>
            <Link
              class="text-sm text-neutral-500 hover:text-orange-500 transition-colors duration-300 flex items-center gap-2 group"
              to="/blog?category=مناظر طبيعية"
              data-discover="true"
            >
              <svg
                class="w-4 h-4 opacity-0 -mr-4 group-hover:opacity-100 group-hover:mr-0 transition-all duration-300 text-orange-500 rotate-180"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M9 5l7 7-7 7"
                ></path>
              </svg>
              مناظر طبيعية
            </Link>
          </li>
          <li>
            <Link
              class="text-sm text-neutral-500 hover:text-orange-500 transition-colors duration-300 flex items-center gap-2 group"
              to="/blog?category=تقنيات"
              data-discover="true"
            >
              <svg
                class="w-4 h-4 opacity-0 -mr-4 group-hover:opacity-100 group-hover:mr-0 transition-all duration-300 text-orange-500 rotate-180"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M9 5l7 7-7 7"
                ></path>
              </svg>
              تقنيات
            </Link>
          </li>
        </ul>
      </div>
      <div>
        <h3 class="text-white font-semibold mb-6 flex items-center gap-2">
          <span class="w-8 h-0.5 bg-linear-to-r from-orange-500 to-yellow-500 rounded-full"></span>
          ابقى على اطلاع
        </h3>
        <p class="text-sm text-neutral-500 mb-4">
          اشترك للحصول على أحدث المقالات والتحديثات.
        </p>
        <form class="space-y-3">
          <div class="relative">
            <input
              placeholder="أدخل بريدك الإلكتروني"
              class="w-full px-4 py-3 bg-[#161616] border border-[#262626] rounded-xl text-sm text-white focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-all duration-300 placeholder-neutral-600"
              type="email"
            />
          </div>
          <button type="submit" class="w-full btn-primary text-sm text-white font-bold text-center mt-2 bg-[#ff6b00] hover:bg-[#ff6b00]/90 hover:-translate-y-1 p-4 rounded-3xl transition-all duration-300 cursor-pointer">
            اشترك
          </button>
        </form>
      </div>
    </div>
  );
}
