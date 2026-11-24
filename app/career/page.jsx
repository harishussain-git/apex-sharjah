import Link from "next/link"
import { PiArrowRight, PiBriefcase, PiChalkboardTeacher, PiMedal } from "react-icons/pi"
import SiteFooter from "@/components/layout/SiteFooter"
import { createPageMetadata } from "@/lib/seo"

// Edit page content here — cards are rendered by mapping over `cards`.
const careerData = {
  metadata: {
    title: "Careers | Apex Vision Model School",
    description:
      "Explore teaching, non-teaching and academic leadership careers at Apex Vision Model School, Sharjah, and apply to join our team.",
    canonical: "/career",
  },
  breadcrumb: [{ label: "Home", href: "/" }, { label: "Career" }],
  title: "Careers",
  description:
    "Join our team of passionate educators and professionals who inspire young minds, collaborate with purpose and make a positive impact every day.",
  location: "Apex Vision Model School, Sharjah",
  sectionTitle: "Open Pathways",
  applyLabel: "Apply Now",
  cards: [
    {
      id: 1,
      icon: "teaching",
      title: "Teaching Faculty",
      description: "Empower minds and shape futures through quality education.",
      link: "https://recruitment.nimsuae.com/resume-upload?teach_id=MQ==",
    },
    {
      id: 2,
      icon: "non-teaching",
      title: "Non-Teaching Faculty",
      description: "Support the institution and be part of our mission.",
      link: "https://recruitment.nimsuae.com/resume-upload?teach_id=MA==",
    },
    {
      id: 3,
      icon: "leader",
      title: "Academic Leader",
      description: "Lead with vision and drive academic excellence.",
      link: "https://recruitment.nimsuae.com/resume-upload?teach_id=Mg==",
    },
  ],
}

const cardIcons = {
  teaching: PiChalkboardTeacher,
  "non-teaching": PiBriefcase,
  leader: PiMedal,
}

export const metadata = createPageMetadata({
  title: careerData.metadata.title,
  description: careerData.metadata.description,
  path: careerData.metadata.canonical,
  absoluteTitle: true,
})

export default function CareerPage() {
  const { breadcrumb, cards } = careerData

  return (
    <>
      <main className="min-h-screen bg-white text-[#081947]">
        <div className="mx-auto w-full max-w-[1280px] px-5 pb-20 pt-24 sm:px-8 md:pb-28 md:pt-28 lg:px-12">
          <nav aria-label="Breadcrumb">
            <ol className="flex items-center gap-4 text-sm text-[#56647e]">
              {breadcrumb.map((item, index) => (
                <li key={item.label} className="flex items-center gap-4">
                  {index > 0 && (
                    <span aria-hidden="true" className="text-[#334086]">
                      /
                    </span>
                  )}
                  {item.href ? (
                    <Link
                      href={item.href}
                      className="rounded-sm transition hover:text-[#334086] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#334086]"
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <span aria-current="page" className="font-medium text-[#334086]">
                      {item.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>

          <header className="mt-12 md:mt-14 md:flex md:items-end md:justify-between md:gap-10">
            <div>
              <h1 className="max-w-4xl font-accent text-[clamp(2.6rem,6vw,4.6rem)] font-semibold leading-[0.98] tracking-[-0.025em] text-[#081947]">
                {careerData.title}
              </h1>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-[#52617b] sm:text-xl">
                {careerData.description}
              </p>
            </div>
            <p className="mt-3 shrink-0 text-sm font-medium text-[#52617b] md:mb-1 md:mt-0">
              {careerData.location}
            </p>
          </header>

          <section aria-labelledby="career-pathways-heading" className="mt-14 md:mt-20">
            <h2
              id="career-pathways-heading"
              className="font-accent text-4xl font-semibold leading-none tracking-tight sm:text-5xl"
            >
              {careerData.sectionTitle}
            </h2>

            <ul className="mt-6 grid gap-3 rounded-[26px] bg-[#f2f5f9] p-3 sm:grid-cols-2 sm:gap-4 sm:p-4 lg:grid-cols-3">
              {cards.map((card) => {
                const Icon = cardIcons[card.icon] ?? PiBriefcase

                return (
                  <li
                    key={card.id}
                    className="flex flex-col rounded-[20px] border border-[#e3e8ef] bg-white p-6 sm:p-8"
                  >
                    <span
                      className="flex size-12 items-center justify-center rounded-xl border border-[#e3e8ef] bg-white text-[#081947] shadow-[0_4px_16px_rgba(8,25,71,0.04)]"
                      aria-hidden="true"
                    >
                      <Icon className="size-6" />
                    </span>

                    <h3 className="mt-7 text-xl font-bold leading-7 text-[#081947] sm:text-2xl">
                      {card.title}
                    </h3>
                    <p className="mt-3 flex-1 text-base leading-7 text-[#52617b]">
                      {card.description}
                    </p>

                    <a
                      href={card.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${careerData.applyLabel} for ${card.title} (opens in a new tab)`}
                      className="mt-8 inline-flex min-h-12 items-center justify-center gap-2 self-start rounded-full border border-[#e3e8ef] bg-white px-6 text-sm font-bold text-[#081947] shadow-[0_4px_16px_rgba(8,25,71,0.06)] transition hover:border-[#334086] hover:bg-[#334086] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#334086]"
                    >
                      {careerData.applyLabel}
                      <PiArrowRight className="size-4" aria-hidden="true" />
                    </a>
                  </li>
                )
              })}
            </ul>
          </section>
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
