import "./Skills.css";
import { Typography } from "@mui/material";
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
  SiAjv,
  SiMongoose,
  SiJsonwebtokens,
  SiBuildkite,
  SiVercel,
  SiCodeblocks,
  SiTga,
  SiShadcnui,
} from "react-icons/si";
import PlaylistAddCheckCircleIcon from "@mui/icons-material/PlaylistAddCheckCircle";
import BuildIcon from "@mui/icons-material/Build";
import TerminalIcon from "@mui/icons-material/Terminal";
import LockIcon from "@mui/icons-material/Lock";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";
import { Lock } from "@mui/icons-material";

const skillsData = [
  {
    icon: <SiReact color="#8756f3" />,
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
    icon: <SiServerfault size={"23px"} style={{ color: "#8756f3" }} />,
    title: "Back-End Development",
    desc: "Building secure and scalable server-side logic and database structures.",
    items: [
      { icon: <SiNodedotjs />, label: "Node.js" },
      { icon: <SiExpress />, label: "Express" },
      { icon: <SiMongodb />, label: "MongoDB" },
      { icon: <SiMongoose />, label: "Mongoose" },
      { icon: <SiAjv />, label: "AJV (Validation)" },
    ],
  },
  {
    icon: <LockIcon sx={{ color: "#8756f3" }} />,
    title: "Authentication & Security",
    desc: "Implementing secure user access and data protection standards.",
    items: [
      { icon: <SiJsonwebtokens />, label: "JWT" },
      { icon: <Lock style={{ fontSize: "16px" }} />, label: "Bcrypt (Encryption)" },
      { icon: <SiBuildkite size={"15px"} />, label: "Cookies Management" },
    ],
  },
  {
    icon: <PlaylistAddCheckCircleIcon sx={{ color: "#8756f3" }} />,
    title: "State Management",
    desc: "Handling complex application state efficiently for scalable applications.",
    items: [
      { icon: <SiReact />, label: "Context Api" },
      { icon: <SiRedux />, label: "Redux / Redux Toolkit" },
    ],
  },
  {
    icon: <BuildIcon sx={{ color: "#8756f3" }} />,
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
    icon: <TerminalIcon sx={{ color: "#8756f3" }} />,
    title: "Version Control & Deployment",
    desc: "Managing collaborative workflows, pipeline configurations, and multi-environment cloud deployments.",
    items: [
      { icon: <SiGithub />, label: "Git & GitHub" },
      { icon: <SiVercel />, label: "Vercel" },
    ],
  },
];

export default function Skills() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      easing: "ease-in-out",
    });
  }, []);

  return (
    <section id="skills" className="container">
      <div data-aos="fade-up">
        <Typography
          sx={{
            textDecoration: "underline",
            textDecorationThickness: "5px",
            textUnderlineOffset: "20px",
            textDecorationColor: "#8756f3",
            textAlign: "center",
            marginBottom: "40px",
            fontWeight: "900",
            "@media (max-width: 768px)": {
              fontSize: "30px",
              textDecorationThickness: "3px",
              textUnderlineOffset: "12px",
            },
          }}
          variant="h3"
        >
          My Skills
        </Typography>
        <Typography
          sx={{
            color: "#8d8d8d",
            textAlign: "center",
            width: "90%",
            marginRight: "auto",
            marginLeft: "auto",
          }}
        >
          I've engineered end-to-end applications leveraging a powerful suite of
          Full-Stack technologies. Here are my core architectural and styling
          fields of expertise:
        </Typography>
      </div>

      <div className="mySkillsContainer">
        {skillsData.map((box, index) => {
          return (
            <div key={index} className="box" data-aos="zoom-in">
              <Typography
                sx={{
                  display: "flex",
                  justifyContent: "flex-start",
                  alignItems: "center",
                  fontSize: "30px",
                  marginBottom: "15px",
                }}
              >
                {box.icon}
              </Typography>
              <Typography variant="h6" sx={{ fontWeight: "800" }}>
                {box.title}
              </Typography>
              <Typography
                sx={{ color: "#8d8d8d", fontSize: "13px" }}
                variant="body1"
              >
                {box.desc}
              </Typography>
              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  flexWrap: "wrap",
                  padding: "5px",
                  gap: "8px",
                }}
              >
                {box.items.map((item, i) => {
                  return (
                    <p key={i} className="icons">
                      {item.icon} &nbsp; {item.label}
                    </p>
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