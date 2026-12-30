import SiteFooter from "@/components/layout/SiteFooter"
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa6"
import {
  PiEnvelopeSimpleFill,
  PiGlobeHemisphereWestFill,
  PiMapPinFill,
  PiPhoneFill,
} from "react-icons/pi"
import FAQAccordion from "@/components/ui/FAQAccordion"
import ContactPageForm from "@/components/forms/ContactPageForm"
import {
  ADMISSIONS_EMAIL,
  CONTACT_PHONE,
  CONTACT_PHONE_HREF,
  GENERAL_EMAIL,
  RECEPTION_PHONE,
  RECEPTION_PHONE_HREF,
} from "@/lib/contactDetails"
import { createPageMetadata, PAGE_SEO } from "@/lib/seo"

export const metadata = createPageMetadata(PAGE_SEO.contact)

const contactItems = [
  {
    title: "Call Us",
    Icon: PiPhoneFill,
    phones: [
      { label: CONTACT_PHONE, href: CONTACT_PHONE_HREF },
      { label: `Reception: ${RECEPTION_PHONE}`, href: RECEPTION_PHONE_HREF },
    ],
    lines: [
      "Monday to Thursday 7:00 AM - 3:00 PM",
      "Saturday and Sunday 8:00 AM - 1:00 PM",
    ],
  },
  {
    title: "Visit Us",
    Icon: PiMapPinFill,
    lines: [
      "Plot # 2028/A, Street 129,",
      "Al Sabkha, Al Riqa Suburb,",
      "Sharjah, United Arab Emirates",
    ],
  },
  {
    title: "Email Us",
    Icon: PiEnvelopeSimpleFill,
    lines: [
      `General Information: ${GENERAL_EMAIL}`,
      `Registration / Admission: ${ADMISSIONS_EMAIL}`,
    ],
  },
  {
    title: "Connect With Us",
    Icon: PiGlobeHemisphereWestFill,
    social: true,
  },
]

const socialLinks = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/apexvisionmodelschool/",
    Icon: FaInstagram,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/apexvisionmodelschool/",
    Icon: FaLinkedinIn,
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/apexvisionmodelschool",
    Icon: FaFacebookF,
  },
]

export default function ContactPage() {
  return (
    <>
      <style>{`
        @keyframes textSlideUp {
          from {
            opacity: 0;
            transform: translateY(28px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .text-animation {
          color: #081947;
          animation: textSlideUp 0.85s ease-out both;
        }
      `}</style>

      <section className="w-full bg-white ">
        <div className="mx-auto w-full max-w-7xl pb-8 md:px-8 px-5 ">
          <div className="text-animation pt-24 grid grid-cols-1 gap-14 lg:grid-cols-[45%_55%] lg:items-start lg:gap-12">
            <div>
              <h1 className="mt-8 max-w-xl font-accent text-5xl font-semibold leading-[1.05] tracking-tight text-slate-950 sm:text-6xl lg:text-5xl">
                We are always ready to help you and answer your questions
              </h1>

              <p className="mt-8 max-w-lg text-base leading-7 text-slate-700">
                Whether you have questions about admissions, academics, or school
                life, our team is ready to help.
              </p>

              <div className="mt-14 grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2">
                {contactItems.map((item) => (
                  <div key={item.title} className="flex gap-4">
                    <span className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#081947] text-sm font-semibold text-white">
                      <item.Icon className="text-xl" />
                    </span>
                    <div>
                      <h2 className="font-semibold text-slate-950">{item.title}</h2>
                      {item.social ? (
                        <div className="mt-5 flex items-center gap-7 text-xl text-slate-950">
                          {socialLinks.map(({ label, href, Icon }) => (
                            <a
                              key={label}
                              href={href}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`Follow Apex Vision Model School on ${label}`}
                              className="transition hover:text-[#343195]"
                            >
                              <Icon aria-hidden="true" />
                            </a>
                          ))}
                        </div>
                      ) : (
                        <div className="mt-4 space-y-2 text-sm leading-6 text-slate-800">
                          {item.phones?.map(({ label, href }) => (
                            <p key={href}>
                              <a href={href} className="transition hover:text-[#343195]">
                                {label}
                              </a>
                            </p>
                          ))}
                          {item.lines.map((line) => (
                            <p key={line}>{line}</p>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                ))}              </div>
            </div>

            <div className="rounded-[32px] bg-gray-100 px-6 py-10 sm:px-10 md:px-16 md:py-16 lg:px-20">
              <h2 className="text-3xl font-semibold tracking-tight text-slate-950">
                Get in Touch
              </h2>
              <p className="mt-5 max-w-md text-base leading-7 text-slate-800">
                We&apos;d love to hear from you. Send us a message and we&apos;ll get back to
                you soon.
              </p>

              <ContactPageForm />
            </div>
          </div>

          <div id="faqs" className="scroll-mt-28">
            <h2 className="mt-20 max-w-xl font-accent text-5xl font-semibold leading-[1.05] tracking-tight text-slate-950 sm:text-6xl lg:text-5xl">
              Frequently Asked Questions
            </h2>
            <FAQAccordion className="mx-auto mt-12" />
          </div>


          <div className="mt-24 overflow-hidden rounded-[32px] bg-gray-100 shadow-[0_18px_50px_rgba(0,0,0,0.06)]">
            <iframe
              title="Apex Vision Model School location map"
              src="https://www.google.com/maps?q=Apex%20Vision%20Model%20School%20Al%20Sabkha%20Sharjah&output=embed"
              className="h-[360px] w-full grayscale md:h-[430px]"
              loading="lazy"
            />
          </div>


        </div>
      </section >
      <SiteFooter />
    </>
  )
}
