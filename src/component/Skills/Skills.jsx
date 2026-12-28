import {
  SiReact,
  SiHtml5,
  SiCss3,
  SiJavascript,
  SiMui,
  SiRedux,
  SiEslint,
  SiPrettier,
  SiVite,
  SiNpm,
  SiNodedotjs,
  SiGithub,
  SiTailwindcss,
  SiServerfault,
  SiExpress,
  SiMongodb,
  SiRedis,
  SiAjv,
  SiMongoose,
  SiJsonwebtokens,
  SiBuildkite,
  SiVercel,
  SiCodeblocks,
  SiTga,
  SiShadcnui,
  SiAuth0,
} from "react-icons/si";
import PlaylistAddCheckCircleIcon from "@mui/icons-material/PlaylistAddCheckCircle";
import BuildIcon from "@mui/icons-material/Build";
import TerminalIcon from "@mui/icons-material/Terminal";
import LockIcon from "@mui/icons-material/Lock";
import { Lock } from "@mui/icons-material";

const skillsData = [
  {
    icon: <SiReact className="text-[#00e89a]" />,
    title: "Front-End Development",
    desc: "Building responsive, modern UIs with efficient styling and component architecture.",
    items: [
      { icon: <SiHtml5 />, label: "HTML5" },
      { icon: <SiCss3 />, label: "CSS3" },
      { icon: <SiJavascript />, label: "JavaScript" },
      { icon: <SiReact />, label: "React" },
      { icon: <SiMui />, label: "Material-UI" },
      { icon: <SiTailwindcss />, label: "Tailwind" },
      { icon: <SiShadcnui/>, label: "ShadCN" },
    ],
  },
  {
    icon: <SiServerfault className="text-[23px] text-[#00e89a]" />,
    title: "Back-End Development",
    desc: "Building secure and scalable server-side logic and database structures.",
    items: [
      { icon: <SiNodedotjs />, label: "Node.js" },
      { icon: <SiExpress />, label: "Express" },
      { icon: <SiMongodb />, label: "MongoDB" },
      { icon: <SiRedis />, label: "Redis" },
      { icon: <SiMongoose />, label: "Mongoose" },
      { icon: <SiAjv />, label: "AJV" },
    ],
  },
  {
    icon: <LockIcon className="text-[#00e89a]" />,
    title: "Authentication & Security",
    desc: "Implementing secure user access and data protection standards.",
    items: [
      { icon: <SiJsonwebtokens />, label: "JWT" },
      { icon: <SiAuth0 className="text-base" size={"13px"} />, label: "Bcrypt" },
      { icon: <SiBuildkite size={"15px"} />, label: "Cookies Management" },
    ],
  },
  {
    icon: <PlaylistAddCheckCircleIcon className="text-[#00e89a]" />,
    title: "State Management",
    desc: "Handling complex application state efficiently for scalable applications.",
    items: [
      { icon: <SiReact />, label: "Context Api" },
      { icon: <SiRedux />, label: "Redux / Redux Toolkit" },
    ],
  },
  {
    icon: <BuildIcon className="text-[#00e89a]" />,
    title: "Development Tools",
    desc: "Accelerating execution and code quality with advanced modern development tools.",
    items: [
      { icon: <SiEslint />, label: "Eslint" },
      { icon: <SiPrettier />, label: "Prettier" },
      { icon: <SiVite />, label: "Vite" },
      { icon: <SiNpm />, label: "Npm" },
    ],
  },
  {
    icon: <TerminalIcon className="text-[#00e89a]" />,
    title: "Version Control & Deployment",
    desc: "Managing collaborative workflows, pipeline configurations, and multi-environment cloud deployments.",
    items: [
      { icon: <SiGithub />, label: "Git & GitHub" },
      { icon: <SiVercel />, label: "Vercel" },
    ],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="mx-auto w-[min(1200px,calc(100%_-_48px))] py-20 max-[680px]:w-[calc(100%_-_36px)] max-[680px]:py-14"
    >
      <div
        className="mb-12 grid grid-cols-[1fr_320px] items-end gap-8 max-[680px]:grid-cols-1 max-[680px]:gap-4"
        data-aos="fade-up"
      >
        <div>
          <p className="mb-3 text-xs font-extrabold tracking-[0.16em] text-[#00e89a] uppercase">
            What I work with
          </p>
          <h2 className="text-[clamp(48px,6vw,72px)] leading-[0.95] font-extrabold tracking-[-3px] text-white">
            My <span className="text-[#00e89a]">skills.</span>
          </h2>
        </div>
        <p className="pb-1 text-sm leading-6 text-[#999]">
          The technologies and tools I use to build reliable, modern full-stack
          applications.
        </p>
      </div>

      <div className="grid grid-cols-3 gap-5 max-[900px]:grid-cols-2 max-[600px]:grid-cols-1">
        {skillsData.map((box) => {
          return (
            <div
              key={box.title}
              className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.055] to-white/[0.015] p-6 text-left transition-all duration-300 hover:-translate-y-1 hover:border-[#00e89a]/40 hover:shadow-[0_16px_40px_rgba(0,232,154,0.08)] max-[600px]:p-5"
              data-aos="fade-up"
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-[#00e89a]/20 bg-[#00e89a]/[0.08] text-[25px] text-[#00e89a] transition-colors group-hover:bg-[#00e89a]/[0.14]">
                {box.icon}
              </div>
              <h3 className="mb-2 text-lg font-extrabold tracking-tight text-white">
                {box.title}
              </h3>
              <p className="mb-5 text-[13px] leading-[1.65] text-[#999]">
                {box.desc}
              </p>
              <div className="mt-auto flex flex-wrap gap-2">
                {box.items.map((item, i) => {
                  return (
                    <span
                      key={i}
                      className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-black/20 px-2.5 py-1.5 text-[11px] text-[#b9c4be] [&_svg]:text-[#00e89a]"
                    >
                      {item.icon}
                      {item.label}
                    </span>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}