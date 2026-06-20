import { Box, Typography } from "@mui/material";
import IosShareIcon from "@mui/icons-material/IosShare";
import {
  SiChartdotjs,
  SiExpress,
  SiFirebase,
  SiFramer,
  SiGithub,
  SiJsonwebtokens,
  SiMongodb,
  SiMui,
  SiNodedotjs,
  SiReact,
  SiStrapi,
  SiSwiper,
  SiTailwindcss,
  SiZod,
} from "react-icons/si";
import AOS from "aos";
import { useEffect } from "react";
import "./Project.css";

const cardData = [
  {
    image: "/ERP.png",
    projectName: "Story (Financial & Installment ERP)",
    number: "01",
    year: "2026",
    badge: "Full Stack",
    description:
      "A bespoke ERP solution engineered to replace legacy paper-based workflows with a digitized, automated, and secure ecosystem for managing installment lifecycles, inventory procurement, and real-time financial auditing.",
    items: [
      { icon: <SiNodedotjs />, label: "Node.js" },
      { icon: <SiExpress />, label: "Express" },
      { icon: <SiMongodb />, label: "MongoDB" },
      { icon: <SiJsonwebtokens />, label: "JWT" },
      { icon: <SiReact />, label: "React" },
    ],
    liveLink: null,
    githupLink: null,
    private: true,
  },
  {
    image: "/taskManagement.png",
    projectName: "Task Management",
    number: "02",
    year: "2026",
    badge: "Full Stack",
    description:
      "A full-stack task management system that enables teams to organize, track, and export their work with role-based authentication, file attachments, and visual progress analytics.",
    items: [
      { icon: <SiNodedotjs />, label: "Node.js" },
      { icon: <SiExpress />, label: "Express" },
      { icon: <SiMongodb />, label: "MongoDB" },
      { icon: <SiJsonwebtokens />, label: "JWT" },
      { icon: <SiReact />, label: "React" },
      { icon: <SiMui />, label: "MUI" },
      { icon: <SiTailwindcss />, label: "Tailwind" },
      { icon: <SiChartdotjs />, label: "Charts" },
    ],
    liveLink: "https://task-management-seven-mu-95.vercel.app/",
    githupLink: "https://github.com/anasmostafa-dev/task-management",
  },
  {
    image: "/bookStore.png",
    projectName: "Bookstore",
    number: "03",
    year: "2026",
    badge: "Full Stack",
    description:
      "E-commerce platform with JWT authentication, role-based access, and a full admin panel for inventory management.",
    items: [
      { icon: <SiNodedotjs />, label: "Node.js" },
      { icon: <SiExpress />, label: "Express" },
      { icon: <SiMongodb />, label: "MongoDB" },
      { icon: <SiJsonwebtokens />, label: "JWT" },
      { icon: <SiReact />, label: "React" },
      { icon: <SiMui />, label: "MUI" },
      { icon: <SiTailwindcss />, label: "Tailwind" },
    ],
    liveLink: "https://bookstore-frontend-flame.vercel.app",
    githupLink: "https://github.com/anasmostafa-dev/bookstore-backend",
  },
  {
    image: "/dashboard.png",
    projectName: "Admin Dashboard",
    number: "04",
    year: "2026",
    badge: "Frontend",
    description:
      "Feature-rich admin panel with interactive data visualizations, user management, and real-time analytics charts.",
    items: [
      { icon: <SiReact />, label: "React" },
      { icon: <SiFirebase />, label: "Firebase" },
      { icon: <SiMui />, label: "MUI" },
      { icon: <SiChartdotjs />, label: "Nivo-Charts" },
    ],
    liveLink: "https://admin-dashboard-7671f.web.app/",
    githupLink: "https://github.com/anasmostafa-dev/admin-dashbro",
  },
];

export default function Projects() {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  return (
    <section id="projects" className="containerProjects">
      <div data-aos="fade-up">
        <Typography
          variant="h4"
          sx={{
            textDecoration: "underline",
            textDecorationThickness: "5px",
            textUnderlineOffset: "20px",
            textDecorationColor: "#8756f3",
            textAlign: "center",
            marginTop: "60px",
            marginBottom: "40px",
            fontWeight: "800",
            "@media (max-width: 768px)": {
              fontSize: "30px",
              textDecorationThickness: "3px",
              textUnderlineOffset: "14px",
            },
          }}
        >
          Recent Projects
        </Typography>
        <Typography
          variant="body1"
          sx={{ color: "#8d8d8d", textAlign: "center" }}
        >
          A selection of featured projects I've worked on, along with other
          projects demonstrating my skills.
        </Typography>
      </div>

      <div
        style={{
          marginTop: "4rem",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
        className="featured-projects-list"
      >
        {cardData.map((project, i) => {
          const isReversed = i % 2 === 1;

          return (
            <div
              key={i}
              className={`featured-card${isReversed ? " reverse" : ""}`}
              style={{
                flexDirection: isReversed ? "row-reverse" : "row",
                width: "100%",
              }}
              data-aos="fade-up"
              data-aos-delay={i * 100}
            >
              {/* جزء الصورة */}
              <div className="featured-card-image">
                <span className="featured-card-number">{project.number}</span>

                <span
                  className={`featured-type-badge ${
                    project.badge === "Full Stack" ? "fullstack" : "frontend"
                  }`}
                >
                  {project.badge}
                </span>

                <img
                  src={project.image}
                  alt={project.projectName}
                  loading="lazy"
                />

                <div
                  className={`featured-card-overlay${
                    project.private ? " always-on" : ""
                  }`}
                >
                  
                    <>
                      {project.liveLink && (
                        <a
                          href={project.liveLink}
                          target="_blank"
                          rel="noreferrer"
                          className="featured-overlay-btn live"
                        >
                          Live{" "}
                          <IosShareIcon style={{ fontSize: 15, marginLeft: 4 }} />
                        </a>
                      )}
                      {project.githupLink && (
                        <a
                          href={project.githupLink}
                          target="_blank"
                          rel="noreferrer"
                          className="featured-overlay-btn gh"
                        >
                          <SiGithub size={15} /> GitHub
                        </a>
                      )}
                    </>
                  
                </div>
              </div>

              {/* جزء المحتوى */}
              <div className="featured-card-content">
                <div className="featured-eyebrow-row">
                  <span className="featured-eyebrow">Featured Project</span>
                  <span className="featured-year">{project.year}</span>
                </div>
                <h3 className="featured-title">{project.projectName}</h3>
                <p className="featured-desc">{project.description}</p>

                <div className="featured-tech-row">
                  {project.items.map((item, idx) => (
                    <p key={idx} className="iconss" style={{ margin: 0 }}>
                      {item.icon} {item.label}
                    </p>
                  ))}
                </div>

                {!project.private &&
                  (project.liveLink || project.githupLink) && (
                    <div className="featured-actions">
                      {project.liveLink && (
                        <a
                          href={project.liveLink}
                          target="_blank"
                          rel="noreferrer"
                          className="featured-btn live"
                        >
                          View Live <IosShareIcon style={{ fontSize: 16 }} />
                        </a>
                      )}
                      {project.githupLink && (
                        <a
                          href={project.githupLink}
                          target="_blank"
                          rel="noreferrer"
                          className="featured-btn gh"
                        >
                          <SiGithub size={18} /> Source Code
                        </a>
                      )}
                    </div>
                  )}

                {project.private && (
                  <div className="featured-nda-static">
                    Private client project 
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}