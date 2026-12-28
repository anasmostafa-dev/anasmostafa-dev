import "./index.css";
import { useEffect, useState } from "react";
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
  const [isLoading, setIsLoading] = useState(true);
  const [isLoaderClosing, setIsLoaderClosing] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let closingTimer;
    let removeTimer;

    AOS.init({
      duration: 850,
      easing: "cubic-bezier(0.22, 1, 0.36, 1)",
      offset: 90,
      once: true,
      mirror: false,
    });

    const startedAt = performance.now();
    const pageReady =
      document.readyState === "complete"
        ? Promise.resolve()
        : new Promise((resolve) =>
            window.addEventListener("load", resolve, { once: true }),
          );
    const fontsReady = document.fonts?.ready ?? Promise.resolve();

    Promise.all([pageReady, fontsReady]).then(() => {
      if (cancelled) return;

      const remainingTime = Math.max(0, 800 - (performance.now() - startedAt));
      closingTimer = window.setTimeout(() => {
        if (cancelled) return;

        setIsLoaderClosing(true);
        removeTimer = window.setTimeout(() => {
          if (!cancelled) setIsLoading(false);
        }, 550);
      }, remainingTime);
    });

    return () => {
      cancelled = true;
      window.clearTimeout(closingTimer);
      window.clearTimeout(removeTimer);
    };
  }, []);

  return (
    <div className="relative isolate min-h-screen overflow-hidden bg-[#050908] font-sans text-[#f5f7f6]">
      {isLoading ? (
        <div
          className={`fixed inset-0 z-[9999] grid place-items-center bg-[#050908] transition-all duration-[550ms] ${
            isLoaderClosing
              ? "pointer-events-none opacity-0 blur-[6px]"
              : "opacity-100"
          }`}
          role="status"
          aria-label="Loading portfolio"
        >
          <div className="flex items-center gap-4">
            <span className="grid h-12 w-12 place-items-center rounded-full border border-[#00e89a]/25 text-[13px] font-extrabold tracking-[0.08em] text-[#00e89a]">
              A
            </span>
            <span className="h-0.5 w-20 overflow-hidden bg-white/10">
              <span className="block h-full w-[45%] animate-[loader-progress_900ms_ease-in-out_infinite] bg-[#00e89a]" />
            </span>
          </div>
        </div>
      ) : null}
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
