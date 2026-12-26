import ArrowOutwardRoundedIcon from "@mui/icons-material/ArrowOutwardRounded";

const contactLinks = [
  {
    label: "Email",
    value: "anas.mostafa.dev@gmail.com",
    href: "mailto:anas.mostafa.dev@gmail.com?subject=Project%20inquiry",
  },
  {
    label: "Phone",
    value: "+20 103 250 4598",
    href: "tel:+201032504598",
  },
  {
    label: "WhatsApp",
    value: "+20 103 250 4598",
    href: "https://wa.me/201032504598",
  },
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="mx-auto w-[min(1200px,calc(100%_-_48px))] py-24 text-center max-[680px]:w-[calc(100%_-_36px)] max-[680px]:py-16"
    >
      <div data-aos="fade-up">
        <p className="mb-5 text-xs font-extrabold tracking-[0.16em] text-[#00e89a] uppercase">
          Have a good one in mind?
        </p>
        <h2 className="mx-auto max-w-[800px] text-[clamp(52px,7vw,88px)] leading-[0.92] font-extrabold tracking-[-4px] text-white">
          Let&apos;s make
          <span className="block">something <span className="text-[#00e89a]">matter.</span></span>
        </h2>
        <p className="mx-auto mt-7 max-w-[620px] text-sm leading-6 text-[#8d9591]">
          Available for freelance and full-time opportunities. Let&apos;s talk.
        </p>
      </div>
      <div
        className="mx-auto mt-12 grid max-w-[1100px] grid-cols-3 text-left max-[680px]:grid-cols-1"
        data-aos="fade-up"
      >
        {contactLinks.map((item) => (
          <a
            key={item.label}
            href={item.href}
            target={item.href.startsWith("http") ? "_blank" : undefined}
            rel={item.href.startsWith("http") ? "noreferrer" : undefined}
            className="group flex min-h-24 items-center justify-between border border-white/[0.08] px-5 text-left text-white no-underline transition-colors hover:border-[#00e89a]/50 hover:bg-[#00e89a]/[0.04] max-[680px]:min-h-20"
          >
            <span>
              <span className="block text-xs font-extrabold tracking-[0.12em] text-[#7f8883] uppercase">
                {item.label}
              </span>
              <span className="mt-2 block text-sm font-semibold break-all">
                {item.value}
              </span>
            </span>
            <ArrowOutwardRoundedIcon className="ml-4 text-lg text-[#00e89a] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
          </a>
        ))}
      </div>
    </section>
  );
}
