import "./index.css";
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import Header from "./component/Header/Header";
import Hero from "./component/Hero/Hero";
import About from "./component/About/About";
import Skills from "./component/Skills/Skills";
import Projects from "./component/Projectss/Projects";
import Contact from "./component/Contact/Contact";
import WhatIBuild from "./component/WhatIBuild/WhatIBuild";
import Footer from "./component/Footer/Footer";
function App() {
  useEffect(() => {
    AOS.init({
      duration: 850,
      easing: "cubic-bezier(0.22, 1, 0.36, 1)",
      offset: 90,
      once: true,
      mirror: false,
    });
  }, []);

  return (
    <div className="relative isolate min-h-screen overflow-hidden bg-[#050908] font-sans text-[#f5f7f6]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 z-0 h-130 w-full bg-[radial-gradient(ellipse_at_top_left,rgba(0,232,154,0.07),transparent_58%)]"
      />
      <Header />
      <Hero />
      <Projects />
      <About />
      <Skills />
      <WhatIBuild />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
