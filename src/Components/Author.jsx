import {
  faGithub,
  faLinkedin,
  faXTwitter,
} from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function Author({ name, avatar, role }) {
  return (
    <div className="group bg-[#161616] rounded-2xl p-6 text-center border border-[#262626] hover:border-orange-500/30 transition-all duration-300">
      <div className="relative inline-block mb-4 ">
        <img
          alt={name}
          class="w-24 h-24 rounded-full object-cover ring-4 ring-[#262626] group-hover:ring-orange-500/30 transition-all"
          src={avatar}
        />
        <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-orange-500 rounded-full border-2 border-[#161616] flex items-center justify-center">
          <i className="fa-solid text-white fa-check text-xs"></i>
        </div>
      </div>
      <h3 className="font-bold text-white text-lg">{name}</h3>
      <p className="text-orange-500 text-sm font-medium mb-4">{role}</p>
      <div className="flex justify-center gap-3">
        <a
          href="#"
          className="w-9 h-9 bg-[#262626] rounded-lg flex items-center justify-center text-neutral-500 hover:bg-orange-500 hover:text-white transition-colors"
        >
          <FontAwesomeIcon icon={faXTwitter} />
        </a>
        <a
          href="#"
          className="w-9 h-9 bg-[#262626] rounded-lg flex items-center justify-center text-neutral-500 hover:bg-neutral-700 hover:text-white transition-colors"
        >
          <FontAwesomeIcon icon={faGithub} />
        </a>
        <a
          href="#"
          className="w-9 h-9 bg-[#262626] rounded-lg flex items-center justify-center text-neutral-500 hover:bg-blue-600 hover:text-white transition-colors"
        >
          <FontAwesomeIcon icon={faLinkedin} />
        </a>
      </div>
    </div>
  );
}
