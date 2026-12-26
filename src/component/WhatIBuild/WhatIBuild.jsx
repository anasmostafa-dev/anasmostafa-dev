const services = [
  {
    number: "01",
    title: "E-Commerce Platforms",
    description:
      "Complete storefronts and admin systems with secure payments, inventory, orders, and analytics.",
  },
  {
    number: "02",
    title: "Business Systems & ERPs",
    description:
      "ERPs, CRMs, management systems, and custom platforms that turn complex processes into clear workflows.",
  },
  {
    number: "03",
    title: "Dashboards & Workflow Apps",
    description:
      "Role-based admin panels, task workflows, file operations, and visual reporting built for teams.",
  },
];

export default function WhatIBuild() {
  return (
    <section
      className="mx-auto w-[min(1200px,calc(100%_-_48px))] py-20 max-[680px]:w-[calc(100%_-_36px)] max-[680px]:py-14"
      id="what-i-build"
    >
      <div
        className="mb-12 grid grid-cols-[1fr_320px] items-end gap-8 max-[680px]:grid-cols-1 max-[680px]:gap-4"
        data-aos="fade-up"
      >
        <div>
          <p className="mb-3 text-xs font-extrabold tracking-[0.16em] text-[#00e89a] uppercase">
            The kinds of projects I love
          </p>
          <h2 className="text-[clamp(48px,6vw,72px)] leading-[0.95] font-extrabold tracking-[-3px] text-white">
            What I <span className="text-[#00e89a]">build.</span>
          </h2>
        </div>
        <p className="pb-1 text-sm leading-6 text-[#999]">
          Product-minded engineering for businesses with a clear idea and a
          need for dependable, polished digital experiences.
        </p>
      </div>

      <div className="grid grid-cols-3 border-t border-white/[0.08] max-[900px]:grid-cols-1">
        {services.map((service, index) => (
          <article
            key={service.number}
            className={`group flex min-h-[196px] items-start gap-6 border-b border-white/[0.08] px-6 py-8 transition-colors duration-300 hover:border-[#00e89a]/30 hover:bg-[#00e89a]/[0.025] max-[900px]:min-h-0 max-[900px]:border-r-0 max-[680px]:gap-5 max-[680px]:px-2 ${
              index < services.length - 1 ? "border-r border-white/[0.08]" : ""
            }`}
            data-aos="fade-up"
            data-aos-delay={index * 70}
          >
            <span className="pt-1 text-xs font-bold text-[#00e89a]">
              {service.number}
            </span>
            <div>
              <h3 className="mb-3 text-lg font-bold text-white">
                {service.title}
              </h3>
              <p className="max-w-[340px] text-sm leading-6 text-[#999]">
                {service.description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}