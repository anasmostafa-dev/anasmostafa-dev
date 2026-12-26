import { SiGithub, SiLinkedin } from "react-icons/si";

export default function Footer() {
  return (
    <footer className="border-t border-[rgba(164,183,178,0.15)] bg-[rgba(255,255,255,0.04)] px-[25px] pt-[28px] pb-[25px] text-center text-[13px] text-[#ffffff9c]">
      <div className="mb-4 flex justify-center gap-4">
        <a
          className="text-lg text-[#ffffff9c] transition-colors hover:text-[#00e89a]"
          href="https://github.com/anasmostafa-dev"
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub"
        >
          <SiGithub />
        </a>
        <a
          className="text-lg text-[#ffffff9c] transition-colors hover:text-[#00e89a]"
          href="https://www.linkedin.com/in/anas-mustafa-015858207/"
          target="_blank"
          rel="noreferrer"
          aria-label="LinkedIn"
        >
          <SiLinkedin />
        </a>
      </div>
      © 2026 · Anas Mostafa
    </footer>
  );
}
