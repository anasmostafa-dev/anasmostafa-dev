import "./About.css";
import Typography from "@mui/material/Typography";
import PersonIcon from "@mui/icons-material/Person";
import AccountBoxIcon from "@mui/icons-material/AccountBox";
import EmailIcon from "@mui/icons-material/Email";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import SearchIcon from "@mui/icons-material/Search";
import FlashOnIcon from "@mui/icons-material/FlashOn";
import AccessibilityNewIcon from "@mui/icons-material/Accessibility";
import SettingsSuggestIcon from "@mui/icons-material/SettingsSuggest";
import ColorLensRoundedIcon from "@mui/icons-material/ColorLensRounded";
import AOS from "aos";
import { useEffect } from "react";

const PersonalInfo = [
  { icon: <AccountBoxIcon />, title: "Name", subTitle: "Anas Mostafa" },
  {
    icon: <EmailIcon sx={{ color: "#afd63cff" }} />,
    title: "Email",
    subTitle: "anas.mostafa.dev@gmail.com",
  },
  {
    icon: <LocationOnIcon sx={{ color: "#4a2affff" }} />,
    title: "Location",
    subTitle: "Al-Sharqia, Egypt",
  },
  {
    icon: <SearchIcon sx={{ color: "#00d0ffff" }} />,
    title: "Status",
    subTitle: "Open to opportunities",
  },
];

const divDevelopment = [
  {
    icon: <FlashOnIcon />,
    title: "Performance First",
    subTitle: "Optimized, scalable, and lightning-fast applications.",
  },
  {
    icon: <AccessibilityNewIcon />,
    title: "Accessibility",
    subTitle: "Building for everyone, regardless of ability.",
  },
  {
    icon: <SettingsSuggestIcon />,
    title: "Clean Architecture",
    subTitle:
      "Maintainable, highly readable, and modular code adhering to industry standards.",
  },
  {
    icon: <ColorLensRoundedIcon />,
    title: "User-Centered Design",
    subTitle:
      "Crafting seamless digital experiences that solve real-world problems elegantly.",
  },
];

export default function About() {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  const isMobile = window.innerWidth <= 768;

  return (
    <section className="About" id="About">
      <div className="aboutMainGrid">
        <div className="divAboutMe" data-aos="fade-left">
          <div className="avatar-circle">
            <PersonIcon className="avatar-icon" />
          </div>

          <div className="information">
            <Typography variant="h5" sx={{ fontWeight: "700" }}>
              Hello, i'm <span>Anas Mostafa</span>
              <br />
              <p
                style={{
                  color: "#8d8d8d",
                  fontSize: "15px",
                  fontWeight: "500",
                  lineHeight: "2.2",
                  marginTop: "22px",
                }}
              >
                I'm a Computer Science student and{" "}
                <span>Software Engineer (MERN Stack)</span>. I specialize in
                architecting secure full-stack applications with a meticulous
                focus on <span>Business Logic and Data Integrity</span>. From
                engineering high-performance backends deployed on production
                environments to replacing manual legacy systems with accurate
                digital solutions, I transform complex data structures into
                seamless web experiences.
              </p>
            </Typography>
          </div>
        </div>

        
        <div className="personalInfo" data-aos="fade-right">
          <div className="personal-Info">
            {PersonalInfo.map((dev, index) => (
              <div key={index} className="name">
                <span className="info-icon-wrap">{dev.icon}</span>
                <div className="info-text">
                  <p
                    style={{
                      color: "#8d8d8d",
                      fontSize: "11px",
                      fontWeight: "400",
                      letterSpacing: "0.05em",
                      textTransform: "uppercase",
                    }}
                  >
                    {dev.title}
                  </p>
                  <p style={{ fontSize: "15px", fontWeight: "600" }}>
                    {dev.subTitle}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="divDevelopment">
        <Typography
          data-aos="fade-up"
          variant="h4"
          sx={{ fontSize: "23px", fontWeight: "700" }}
        >
          Development Philosophy
        </Typography>

        <div className="div-Development">
          {divDevelopment.map((box, index) => (
            <div key={index} className="performance" data-aos="fade-up">
              <Typography
                variant="h6"
                sx={{ display: "flex", alignItems: "center" }}
              >
                {box.icon}
                <span>&nbsp;{box.title}</span>
              </Typography>
              <Typography variant="body1">{box.subTitle}</Typography>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
