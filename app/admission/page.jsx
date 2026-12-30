import Link from "next/link"
import { PiArrowDown, PiArrowUpRight } from "react-icons/pi"
import ScrollToRegistration from "@/components/admission/ScrollToRegistration"
import SiteFooter from "@/components/layout/SiteFooter"
import { ADMISSIONS_EMAIL } from "@/lib/contactDetails"
import { createPageMetadata, PAGE_SEO } from "@/lib/seo"

export const metadata = createPageMetadata(PAGE_SEO.admission)

const REGISTRATION_FORM_URL =
  "https://bmark.nimsuae.com/bm-school/Docme-UI/online-registration?c2Nob29sX2lk=MjI="
const REGISTRATION_ID = "online-registration"

const introParagraphs = [
  "Apex Vision Model School, Sharjah prides itself on the quality of its educational programmes, the commitment to special needs students, the professionalism of its staff, the enthusiasm of its students and the high level of support provided by our learning community.",
  "We understand that choosing a school for your child is one of the most important decisions and because seats at Apex Vision Model School, Sharjah are highly limited, we urge parents to apply for their child's seat at the earliest.",
  "The school follows the CBSE Curriculum and adheres to the UAE laws and SPEA Guidelines.",
  "The academic year commences in April and ends in March.",
  "Admission process for new academic year commences in the month of Oct/Nov of the previous academic year and depends on the availability of seats.",
  "The process to apply for admission is straightforward, making it easy for both students and parents.",
]

const ageColumns = [
  "Class/Grade",
  "Date of birth (should be on or before)",
  "Minimum age (as on 31-03-2027)",
  "Maximum age (as on 31-03-2027)",
]

const ageRows = [
  ["KG 1", "31-03-2023", "4 years", "Less than 5 years"],
  ["KG 2", "31-03-2022", "5 years", "Less than 6 years"],
  ["Grade 1", "31-03-2021", "6 years", "Less than 7 years"],
]

const documents = [
  "Two Passport size photographs of the child.",
  "Passport copy of Child's & Parents.",
  "Emirates ID copy of Child's & Parents.",
  "Copy of Vaccination/Immunization Card and Medical records from the previous school (for students coming from UAE schools).",
  "Copy of attested TC (Transfer Certificate) from Grade 2 onwards.",
  "School Report cards of the last Academic Year (Grade 2 onwards).",
]

const assessmentAreas = [
  "Reading and comprehension",
  "Verbal communication",
  "Numeracy and arithmetic",
  "General knowledge and awareness",
]

const headingClass =
  "font-accent text-4xl font-semibold leading-none tracking-tight sm:text-5xl"
const subheadingClass = "text-xl font-bold leading-7 text-[#081947] sm:text-2xl"
const textClass = "max-w-4xl space-y-4 text-base leading-7 text-[#52617b]"
const listClass = "list-disc space-y-2 pl-5 marker:text-[#334086]"
const stepClass = "rounded-2xl bg-white p-5 sm:p-6"
const buttonClass =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#334086] px-6 text-sm font-bold text-white transition hover:bg-[#26346f] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#334086]"

function Step({ number, children, details }) {
  return (
    <li className={stepClass}>
      <p>
        <strong className="font-bold text-[#081947]">Step {number}:</strong>{" "}
        {children}
      </p>
      {details}
    </li>
  )
}

export default function AdmissionPage() {
  return (
    <>
      <main className="bg-white text-[#081947]">
        <div className="mx-auto w-full max-w-[1280px] px-5 pb-20 pt-24 sm:px-8 md:pb-28 md:pt-28 lg:px-12">
          <nav aria-label="Breadcrumb">
            <ol className="flex items-center gap-4 text-sm text-[#56647e]">
              <li>
                <Link
                  href="/"
                  className="rounded-sm transition hover:text-[#334086] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#334086]"
                >
                  Home
                </Link>
              </li>
              <li aria-hidden="true" className="text-[#334086]">
                /
              </li>
              <li aria-current="page" className="font-medium text-[#334086]">
                Admission
              </li>
            </ol>
          </nav>

          <header className="mt-12 md:mt-14">
            <h1 className="max-w-4xl font-accent text-[clamp(2.6rem,6vw,4.6rem)] font-semibold leading-[0.98] tracking-[-0.025em]">
              ADMISSION PROCESS <span className="whitespace-nowrap">2027–28</span>
            </h1>
          </header>

          <section aria-labelledby="welcome-heading" className="mt-10 md:mt-12">
            <h2 id="welcome-heading" className={subheadingClass}>
              WELCOME TO APEX VISION MODEL SCHOOL, SHARJAH.
            </h2>
            <div className={`mt-5 ${textClass}`}>
              {introParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <p className="mt-8 rounded-[26px] bg-[#334086] p-5 text-lg font-bold leading-8 text-white sm:p-7 sm:text-xl">
              Applications for the Academic Year 2027–2028 are now open.
            </p>
          </section>

          <section aria-labelledby="admission-age-heading" className="mt-14 md:mt-20">
            <h2 id="admission-age-heading" className={headingClass}>
              a) Admission Age
            </h2>
            <div className={`mt-6 ${textClass}`}>
              <p>
                The below criteria are laid by SPEA and are strictly adhered by the school.
              </p>
              <p>Age is calculated as per the SPEA on March 31st, 2027.</p>
            </div>

            <div className="mt-6 rounded-[26px] bg-[#f2f5f9] p-3 sm:p-4">
              <div className="overflow-hidden rounded-2xl bg-white">
                <table
                  aria-labelledby="admission-age-heading"
                  className="w-full border-collapse text-left text-xs leading-5 max-[359px]:text-[11px] sm:text-sm md:text-base"
                >
                  <thead className="border-b border-[#d9e0e9] text-[#42547a]">
                    <tr>
                      {ageColumns.map((column) => (
                        <th
                          key={column}
                          scope="col"
                          className="px-2 py-3 max-[359px]:px-1 align-top font-semibold sm:px-4 md:px-5 md:py-4"
                        >
                          {column}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {ageRows.map(([grade, ...cells], index) => (
                      <tr
                        key={grade}
                        className={index > 0 ? "border-t border-[#d9e0e9]" : undefined}
                      >
                        <th
                          scope="row"
                          className="px-2 py-3 max-[359px]:px-1 font-bold text-[#081947] sm:px-4 md:px-5 md:py-4"
                        >
                          {grade}
                        </th>
                        {cells.map((cell) => (
                          <td
                            key={cell}
                            className="px-2 py-3 max-[359px]:px-1 font-medium text-[#42547a] first-of-type:whitespace-nowrap sm:px-4 md:px-5 md:py-4"
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          <section aria-labelledby="how-to-apply-heading" className="mt-14 md:mt-20">
            <h2 id="how-to-apply-heading" className={headingClass}>
              b) How to apply for Admission
            </h2>
            <div className={`mt-6 ${textClass}`}>
              <p>Fill the Online Registration Form on the School Website.</p>
            </div>
            <ScrollToRegistration targetId={REGISTRATION_ID} className={`mt-6 ${buttonClass}`}>
              To register
              <PiArrowDown aria-hidden="true" className="size-4" />
            </ScrollToRegistration>

            <h3 className={`mt-10 ${subheadingClass}`}>Application Process:</h3>
            <ol className="mt-5 space-y-3 rounded-[26px] bg-[#f2f5f9] p-3 text-base leading-7 text-[#52617b] sm:p-4">
              <Step number={1}>Fill the Online Registration form.</Step>
              <Step number={2}>
                After submission, you will receive an auto-generated Email with a temporary
                registration number.
              </Step>
              <Step
                number={3}
                details={
                  <div className="mt-4 space-y-4 font-bold text-[#081947]">
                    <p>
                      Parents will be notified by email of the scheduled date and relevant
                      details of the interview and/or entrance test. Admission decisions will be
                      made based on the outcome of the assessment process.
                    </p>
                    <p>
                      Parents are advised to retain the registration confirmation number for all
                      subsequent correspondence and follow-up with the School Office.
                    </p>
                  </div>
                }
              >
                Once the form is submitted, you may visit the school directly along with your
                child for the admission process and confirmation.
              </Step>
              <Step
                number={4}
                details={
                  <>
                    <h4 className="mt-5 font-bold text-[#081947]">Documents Required:</h4>
                    <ul className={`mt-3 ${listClass}`}>
                      {documents.map((document) => (
                        <li key={document}>{document}</li>
                      ))}
                    </ul>
                    <p className="mt-5">
                      Kindly scan and keep the documents ready for uploading during
                      registration. Parents are also required to keep hard copies of the
                      documents for submission to the school records.
                    </p>
                  </>
                }
              >
                The following documents need to be submitted at the time of admission/shortly
                after the admission:
              </Step>
            </ol>
          </section>

          <section aria-labelledby="admission-criteria-heading" className="mt-14 md:mt-20">
            <h2 id="admission-criteria-heading" className={headingClass}>
              c) Admission Criteria
            </h2>
            <div className={`mt-6 ${textClass}`}>
              <p>
                Apex Vision Model School follows a transparent and inclusive admission policy,
                recognising each child&apos;s potential, individual learning needs and
                developmental readiness.
              </p>
              <p>
                The school follows a child-centred process that ensures equity and inclusivity.
              </p>
              <p>
                All admission assessments are formative and diagnostic, not judgmental. They
                serve only to establish an initial understanding of the child&apos;s
                competencies, developmental progress and learning needs, enabling appropriate
                support and a smooth transition into school life.
              </p>
            </div>

            <h3 className={`mt-10 ${subheadingClass}`}>KG1:</h3>
            <div className={`mt-4 ${textClass}`}>
              <p>
                The key focus at this stage is on assessing the child&apos;s social and
                emotional development, overall maturity and readiness to adapt to the school
                environment, rather than measuring academic attainment.
              </p>
              <p>
                An interaction with parents enables the school to gain insights into the
                child&apos;s home environment, daily routines and developmental experiences. It
                also provides an opportunity for parents to understand the school&apos;s
                educational vision and learning approach.
              </p>
            </div>

            <h3 className={`mt-10 ${subheadingClass}`}>KG2:</h3>
            <div className={`mt-4 ${textClass}`}>
              <p>
                We organise child friendly assessment to understand the child&apos;s
                preparedness for formal learning and foundational conceptual development.
              </p>
              <p>
                Through developmentally appropriate activities, practical tasks and oral
                interactions we explore the child&apos;s emerging literacy, numeracy and
                comprehension abilities.
              </p>
            </div>

            <h3 className={`mt-10 ${subheadingClass}`}>Grades 1 to 4:</h3>
            <div className={`mt-4 ${textClass}`}>
              <p>
                At the primary level, the admission process emphasises foundational academic
                competencies, logical thinking and general awareness, while maintaining a
                supportive and age-appropriate approach.
              </p>
              <p>A brief assessment is conducted to gauge the child&apos;s proficiency in:</p>
              <ul className={listClass}>
                {assessmentAreas.map((area) => (
                  <li key={area}>{area}</li>
                ))}
              </ul>
            </div>

            <ol
              start={5}
              className="mt-10 space-y-3 rounded-[26px] bg-[#f2f5f9] p-3 text-base leading-7 text-[#52617b] sm:p-4"
            >
              <Step number={5}>
                If the parent opts for school transport, consent for school transport must be
                obtained from the Transport Department of the school.
              </Step>
              <Step number={6}>
                Once the child is found eligible for admission, you may proceed with the
                official registration by paying the admission fee of AED 500 and the first
                installment of the tuition fee.
              </Step>
              <Step number={7}>
                After the admission process, parents can proceed with uniforms and books. From
                the reception desk, a QR code will be provided to scan for ordering books and
                uniforms.
              </Step>
            </ol>
          </section>

          <section aria-labelledby="other-information-heading" className="mt-14 md:mt-20">
            <h2 id="other-information-heading" className={subheadingClass}>
              Other Information:
            </h2>
            <div className={`mt-4 ${textClass}`}>
              <p>
                The parents will be invited for an orientation session before the school
                commences.
              </p>
            </div>
          </section>

          <section aria-labelledby="tuition-fee-heading" className="mt-10">
            <h2 id="tuition-fee-heading" className={subheadingClass}>
              TUITION FEE:
            </h2>
            <div className={`mt-4 ${textClass}`}>
              <p>
                Parents are requested to refer to the school&apos;s approved fee structure and
                payment schedule for details of tuition fees and applicable instalments.
              </p>
              <p>
                If you have any queries about the admission process, please contact the
                admissions office at{" "}
                <a
                  href={`mailto:${ADMISSIONS_EMAIL}`}
                  className="break-words rounded-sm font-bold text-[#334086] underline underline-offset-4 transition hover:text-[#081947] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#334086]"
                >
                  {ADMISSIONS_EMAIL}
                </a>
              </p>
              <p className="pt-4">
                With best wishes,
                <br />
                School Administration
                <br />
                Apex Vision Model School, Sharjah
              </p>
            </div>
          </section>

          <section
            id={REGISTRATION_ID}
            tabIndex={-1}
            aria-label="Online Registration Form"
            className="mt-10 scroll-mt-28 rounded-[26px] bg-[#f2f5f9] p-5 text-center outline-none sm:p-10"
          >
            <a
              href={REGISTRATION_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Online Registration Form (opens in a new tab)"
              className={`w-full sm:w-auto sm:min-w-80 sm:text-base ${buttonClass}`}
            >
              Online Registration Form
              <PiArrowUpRight aria-hidden="true" className="size-4" />
            </a>
          </section>
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
