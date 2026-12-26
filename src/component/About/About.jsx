import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";

export default function About() {
  return (
    <section
      className="mx-auto w-[min(1200px,calc(100%_-_48px))] border-y border-white/[0.08] bg-white/[0.030] px-[clamp(24px,6vw,84px)] py-20 max-[680px]:w-[calc(100%_-_36px)] max-[680px]:px-[18px] max-[680px]:py-14"
      id="About"
    >
      <div className="grid grid-cols-[0.75fr_1.25fr] gap-20 max-[900px]:grid-cols-1 max-[900px]:gap-12">
        <div data-aos="fade-up">
          <p className="mb-5 text-xs font-extrabold tracking-[0.16em] text-[#00e89a] uppercase">
            A little about me
          </p>
          <h2 className="text-[clamp(42px,5vw,64px)] leading-[0.96] font-extrabold tracking-[-3px] text-white">
            Complex ideas deserve
            <span className="block text-[#00e89a]">clear execution.</span>
          </h2>
        </div>

        <div data-aos="fade-up">
          <p className="max-w-[680px] text-[clamp(18px,2vw,20px)] leading-[1.55] text-[#9a9f9c]">
            I&apos;m <span className="text-white">Anas Mostafa</span>, a
            Computer Science student and Full Stack Software Engineer based in
            Egypt. I turn complex business logic into secure, scalable
            applications that are practical, reliable, and easy to use.
          </p>

          <a
            href="#what-i-build"
            className="mt-8 inline-flex h-14 items-center gap-5 rounded-full bg-[#00e89a] pl-6 pr-2 text-sm font-extrabold text-[#07100d] no-underline transition-transform hover:-translate-y-1"
          >
            Explore what I build
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#07100d] text-[#00e89a]">
              <ArrowForwardRoundedIcon />
            </span>
          </a>

          <div
            className="mt-12 border border-white/[0.08] bg-white/[0.025] p-6"
            data-aos="fade-up"
          >
            <div className="flex items-center justify-between gap-4 border-b border-white/[0.08] pb-5">
              <p className="text-xs font-extrabold tracking-[0.14em] text-[#00e89a] uppercase">
                Education
              </p>
              <p className="text-xs font-extrabold tracking-[0.12em] text-[#00e89a] uppercase">
                In progress
              </p>
            </div>
            <h3 className="mt-5 text-xl font-bold leading-tight text-white max-[680px]:text-lg">
              B.Sc. in Computer Science
            </h3>
            <p className="mt-2 text-sm font-medium text-[#c1c7c4]">
              Higher Technological Institute (HTI)
            </p>
            <p className="mt-1 text-sm text-[#777f7b]">
              Sharqia, Egypt · 2024 – Present (Expected 2028)
            </p>
            <p className="mt-5 text-sm leading-6 text-[#9ea5a1]">
              Focused on modern web technologies, full-stack application
              development, software engineering principles, and the Node.js
              ecosystem for scalable real-world systems.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
