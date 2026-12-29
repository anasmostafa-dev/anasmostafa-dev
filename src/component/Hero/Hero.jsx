import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import MailOutlineIcon from "@mui/icons-material/MailOutline";
import {
  SiMongodb,
  SiExpress,
  SiReact,
  SiNodedotjs,
  SiMui,
  SiTailwindcss,
} from "react-icons/si";

const technologies = [
  { name: "MongoDB", icon: <SiMongodb className="text-[#47A248]" /> },
  { name: "Express", icon: <SiExpress className="text-[#e8e8e8]" /> },
  { name: "React", icon: <SiReact className="text-[#61DAFB]" /> },
  { name: "Node.js", icon: <SiNodedotjs className="text-[#339933]" /> },
  { name: "Tailwind", icon: <SiTailwindcss className="text-[#06B6D4]" /> },
];

export default function Hero() {
  return (
    <section
      className="relative min-h-[calc(100vh-64px)] overflow-hidden px-6 py-[42px] pb-12 max-[680px]:min-h-0 max-[680px]:px-[22px] max-[680px]:py-[30px] max-[680px]:pb-[42px]"
      id="Home"
    >
      <div className="relative z-[1] mx-auto grid w-full max-w-[1200px] grid-cols-[minmax(0,1.4fr)_minmax(340px,1fr)] items-center gap-x-[55px] gap-y-6 max-[900px]:grid-cols-[minmax(0,1fr)_minmax(270px,0.8fr)] max-[900px]:gap-x-[30px] max-[680px]:grid-cols-1 max-[680px]:gap-y-[22px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-[110px] -left-[110px] -z-10 h-[75px] w-[75px] bg-[radial-gradient(circle,#00e89a_1.5px,transparent_2px)] opacity-60 [background-size:18px_18px] max-[680px]:top-40 max-[680px]:-left-[34px] max-[680px]:h-[60px] max-[680px]:w-[50px] max-[680px]:[background-size:14px_14px]"
        />
        <div
          className="min-w-0 max-[680px]:order-2 max-[680px]:text-center"
          data-aos="fade-up"
        >
          <span className="sr-only">Anas Mostafa - </span>
          <p className="mb-3.5 inline-flex items-center gap-2.25 rounded-full px-3 py-2 text-xs leading-[1.2]">
            <span className="h-2 w-2 shrink-0 rounded-full bg-[#00e89a] shadow-[0_0_12px_rgba(0,232,154,0.5)]" />
            <span className="text-[#00e89a]">
              Specialized in React & Node.js
            </span>
          </p>

          <h1 className="m-0 text-[clamp(72px,8vw,108px)] leading-[0.88] font-extrabold tracking-[-2.5px] text-[#f8f9f8] uppercase max-[900px]:text-[clamp(54px,7vw,68px)] max-[900px]:tracking-[-2.5px] max-[680px]:text-[clamp(46px,12vw,64px)]">
            <span className="block">Full-Stack</span>
            <span className="block text-[#00e89a]">Software</span>
            <span className="block">Engineer</span>
          </h1>

          <p className="mt-[18px] max-w-[500px] text-base leading-[1.5] text-[#c0c6c4] max-[680px]:mx-auto max-[680px]:text-[15px]">
            I build reliable, high-performance web applications, from polished
            user interfaces to secure, scalable backend systems.
          </p>

          <div className="mt-[22px] flex flex-wrap gap-[18px] max-[680px]:mt-5 max-[680px]:justify-center max-[680px]:gap-[10px]">
            <a
              className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-[#00e89a] px-6 text-sm font-bold text-[#04110c] no-underline shadow-[0_8px_25px_rgba(0,232,154,0.12)] transition hover:-translate-y-0.5 hover:bg-[#19f2a8] hover:shadow-[0_10px_28px_rgba(0,232,154,0.24)] max-[680px]:min-h-12 max-[680px]:px-4 max-[680px]:text-[13px]"
              href="#projects"
            >
              Explore My Work
              <ArrowForwardIcon />
            </a>
          </div>
        </div>

        <div
          className="relative isolate ml-auto h-[420px] w-full max-w-[440px] justify-self-end before:absolute before:top-0 before:-right-6 before:-bottom-5 before:left-6 before:-z-10 before:rotate-[11deg] before:rounded-[28px] before:border before:border-[rgba(0,232,154,0.4)] before:bg-[linear-gradient(135deg,rgba(0,232,154,0.04),rgba(0,232,154,0.3))] after:absolute after:-right-[65px] after:-bottom-[25px] after:-z-20 after:h-[150px] after:w-[150px] after:rounded-full after:bg-[rgba(0,232,154,0.3)] after:blur-[55px] max-[900px]:h-[360px] max-[680px]:order-1 max-[680px]:mx-auto max-[680px]:h-auto max-[680px]:w-[82%] max-[680px]:max-w-[350px] max-[680px]:justify-self-center max-[680px]:aspect-[1.05] max-[680px]:before:-right-[14px] max-[680px]:before:-bottom-[14px] max-[680px]:before:left-[14px] max-[680px]:before:rounded-[22px]"
          data-aos="fade-up"
        >
          <img
            className="block h-full w-full rounded-[28px] border-[3px] border-[#00e89a] object-cover object-[center_43%] shadow-[0_0_24px_rgba(0,232,154,0.17)] max-[680px]:rounded-[22px]"
            src="/mi.JPG"
            alt="Anas Mostafa"
            fetchPriority="high"
            decoding="async"
          />
        </div>

        <div className="col-span-full mt-3 max-[680px]:order-3">
          <p className="relative mb-2 pl-[54px] text-[15px] text-[#c0c6c4] before:absolute before:top-1/2 before:left-0 before:h-0.5 before:w-[42px] before:-translate-y-1/2 before:bg-[#00e89a] max-[680px]:text-left">
            Tech I Work With:
          </p>
          <div className="flex flex-wrap gap-[10px] max-[680px]:justify-center max-[680px]:gap-2">
            {technologies.map(({ name, icon }) => (
              <span
                className="inline-flex min-h-[30px] items-center gap-[9px] rounded-full border border-[rgba(164,183,178,0.2)] bg-[rgba(255,255,255,0.035)] px-4 text-[12px] text-[#e0e5e3] transition hover:border-[rgba(0,232,154,0.65)] hover:bg-[rgba(0,232,154,0.07)] max-[900px]:min-h-[42px] max-[900px]:px-3 max-[900px]:text-sm max-[680px]:min-h-[38px] max-[680px]:px-[10px] max-[680px]:text-[13px]"
                key={name}
              >
                <span className="text-[21px] max-[680px]:text-lg">{icon}</span>
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
