import IosShareIcon from "@mui/icons-material/IosShare";
import {
  SiAuth0,
  SiChartdotjs,
  SiExpress,
  SiGithub,
  SiGmail,
  SiMongodb,
  SiMui,
  SiNodedotjs,
  SiReact,
  SiRedis,
  SiRedux,
  SiStripe,
  SiTailwindcss,
} from "react-icons/si";

const cardData = [
  {
    image: "/eshop.webp",
    projectName: "E-Shop",
    number: "01",
    year: "2026",
    badge: "E-Commerce Platform",
    categoryLabel: "E-COMMERCE & SALES ANALYTICS",
    description:
      "End-to-end MERN & Express 5 e-commerce platform with Redis caching (versioned invalidation, fail-open), Stripe webhooks, atomic bulkWrite stock guards, MongoDB aggregation analytics, OWASP security, and autocannon load/soak testing.",
    items: [
      { icon: <SiNodedotjs />, label: "Node.js" },
      { icon: <SiExpress />, label: "Express" },
      { icon: <SiMongodb />, label: "MongoDB" },
      { icon: <SiReact />, label: "React" },
      { icon: <SiTailwindcss />, label: "Tailwind" },
      { icon: <SiRedux />, label: "Redux" },
      { icon: <SiRedis />, label: "Redis" },
      { icon: <SiStripe />, label: "Stripe" },
      { icon: <SiAuth0 />, label: "OWASP Security" },
      { icon: <SiGmail />, label: "Nodemailer" },
    ],
    liveLink: "https://eshop-beta-nine.vercel.app",
    githupLink: "https://github.com/anasmostafa-dev/e-shop-api-v1",
  },
  {
    image: "/story.webp",
    projectName: "Story",
    number: "02",
    year: "2026",
    badge: "Business System",
    categoryLabel: "BUSINESS SYSTEM & ERP",
    description:
      "A bespoke ERP solution replacing legacy paper workflows with automated installments, inventory procurement, and financial auditing.",
    items: [
      { icon: <SiNodedotjs />, label: "Node.js" },
      { icon: <SiExpress />, label: "Express" },
      { icon: <SiMongodb />, label: "MongoDB" },
      { icon: <SiReact />, label: "React" },
    ],
    liveLink: null,
    githupLink: null,
    private: true,
  },
  {
    image: "/tasksystem.webp",
    projectName: "Task Management",
    number: "03",
    year: "2026",
    badge: "Dashboard & Workflow",
    categoryLabel: "DASHBOARDS & WORKFLOW APPS",
    description:
      "Full-stack task system with role-based auth, file attachments, exportable reports, and visual progress tracking.",
    items: [
      { icon: <SiNodedotjs />, label: "Node.js" },
      { icon: <SiExpress />, label: "Express" },
      { icon: <SiMongodb />, label: "MongoDB" },
      { icon: <SiReact />, label: "React" },
      { icon: <SiMui />, label: "MUI" },
      { icon: <SiTailwindcss />, label: "Tailwind" },
      { icon: <SiChartdotjs />, label: "Charts" },
    ],
    liveLink: "https://task-management-seven-mu-95.vercel.app/",
    githupLink: "https://github.com/anasmostafa-dev/task-management",
  },
  {
    image: "/bookmart.webp",
    projectName: "Bookmart",
    number: "04",
    year: "2026",
    badge: "E-Commerce Platform",
    categoryLabel: "E-COMMERCE & INVENTORY",
    description:
      "E-commerce platform with JWT authentication, role-based access, and a full admin panel for inventory management.",
    items: [
      { icon: <SiNodedotjs />, label: "Node.js" },
      { icon: <SiExpress />, label: "Express" },
      { icon: <SiMongodb />, label: "MongoDB" },
      { icon: <SiReact />, label: "React" },
      { icon: <SiMui />, label: "MUI" },
      { icon: <SiTailwindcss />, label: "Tailwind" },
    ],
    liveLink: "https://bookstore-frontend-flame.vercel.app",
    githupLink: "https://github.com/anasmostafa-dev/bookstore-backend",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="mx-auto w-[min(1200px,calc(100%-48px))] py-20 max-[680px]:w-[calc(100%-36px)] max-[680px]:py-14"
    >
      <div
        className="mb-12 grid grid-cols-[1fr_320px] items-end gap-8 max-[680px]:grid-cols-1 max-[680px]:gap-4"
        data-aos="fade-up"
      >
        <div>
          <p className="mb-3 text-xs font-extrabold tracking-[0.16em] text-[#00e89a] uppercase">
            A little of what I do
          </p>
          <h2 className="text-[clamp(48px,6vw,72px)] leading-[0.95] font-extrabold tracking-[-3px] text-white">
            Selected <span className="text-[#00e89a]">work.</span>
          </h2>
        </div>
        <p className="pb-1 text-sm leading-6 text-[#999]">
          A selection of web platforms and full-stack solutions built for
          practical, real-world use.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-x-7 gap-y-12 max-[680px]:grid-cols-1 max-[680px]:gap-y-9">
        {cardData.map((project, i) => {
          const caseStudyLink = project.liveLink;
          const gitHubLink = project.githupLink;

          return (
            <article
              key={project.number}
              className="group min-w-0"
              data-aos="fade-up"
              data-aos-delay={i * 100}
            >
              {/* صورة أعرض وأخف ارتفاعاً */}
              <div className="relative aspect-16/10 overflow-hidden rounded-2xl border border-white/10 bg-[#101312]">
                <img
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  src={project.image}
                  alt={project.projectName}
                  loading="lazy"
                  decoding="async"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-linear-to-t from-black/65 to-transparent" />

                <span className="absolute bottom-4 left-4 rounded-md border border-white/15 bg-black/75 px-3 py-1 text-[10px] font-semibold tracking-[0.12em] text-white uppercase backdrop-blur-sm">
                  {project.badge}
                </span>

                {gitHubLink ? (
                  <a
                    className="absolute right-4 bottom-4 flex h-9 w-9 items-center justify-center rounded-full bg-[#00e89a] text-black transition-transform hover:scale-110"
                    href={gitHubLink}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`View ${project.projectName} on GitHub`}
                  >
                    <SiGithub className="text-lg" />
                  </a>
                ) : null}
              </div>

              {/* تفاصيل مضغوطة ومرتبة */}
              <div className="pt-4">
                <p className="mb-1.5 text-[10px] font-extrabold tracking-[0.15em] text-[#00e89a] uppercase">
                  {project.number} / {project.categoryLabel}
                </p>

                <h3 className="mb-1.5 text-lg font-bold tracking-tight text-white">
                  {project.projectName}
                </h3>

                <p className="mb-3 line-clamp-2 text-[13px] leading-[1.6] text-[#999]">
                  {project.description}
                </p>

                <div className="mb-3 flex flex-wrap items-center gap-1.5">
                  {project.items.map((item) => (
                    <span
                      key={item.label}
                      className="inline-flex items-center gap-1 rounded-md border border-white/10 bg-white/3 px-2 py-0.5 text-[10px] text-[#b9c4be]"
                    >
                      <span className="text-[11px] text-[#00e89a]">
                        {item.icon}
                      </span>
                      {item.label}
                    </span>
                  ))}
                </div>

                {caseStudyLink ? (
                  <a
                    className="inline-flex items-center gap-1.5 text-[12px] font-bold text-[#00e89a] no-underline transition-colors hover:text-white"
                    href={caseStudyLink}
                    target="_blank"
                    rel="noreferrer"
                  >
                    View <IosShareIcon className="text-xs" />
                  </a>
                ) : (
                  <span className="text-[12px] font-semibold text-[#777]">
                    Private client project
                  </span>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
