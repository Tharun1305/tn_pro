import { memo } from "react";
import { socials } from "../data";

function SocialsComponent({ className = "" }) {
  return (
    <ul className={`flex flex-wrap items-center gap-3 ${className}`}>
      {socials.map(({ label, href, icon: Icon }) => (
        <li key={label}>
          <a
            href={href}
            aria-label={label}
            {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="social-icon-btn group relative grid size-11 place-items-center rounded-full border border-white/15 bg-white/[0.04] text-bone/80 shadow-[inset_0_1px_1px_0_rgba(255,255,255,0.25),0_6px_16px_-3px_rgba(0,0,0,0.4)] backdrop-blur-md transition-all duration-200 hover:border-marigold/60 hover:bg-white/[0.1] hover:text-marigold hover:shadow-[0_10px_25px_-5px_rgba(240,166,58,0.3)] active:scale-95"
          >
            <Icon size={18} className="transition-transform duration-200 group-hover:scale-110" />
            <span className="sr-only">{label}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

export default memo(SocialsComponent);
