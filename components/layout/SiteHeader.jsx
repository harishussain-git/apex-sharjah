"use client"

import Image from "next/image"
import Link from "next/link"
import ContactDialog from "../ui/ContactDialog"
import AdmissionLink from "./AdmissionLink"
import SiteMenu from "./SiteMenu"

export default function SiteHeader() {
  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-[1000] text-body">
      <div className="pointer-events-auto flex items-center justify-between px-4 py-2 md:px-8 md:py-3  mx-auto">
        {/* Logo */}
        <Link href="/" aria-label="Apex homepage" className="inline-flex items-center md:w-32 lg:w-36">
          <Image
            src="/home/apex-logo-big.webp"
            alt="Apex Vision Model School"
            width={160}
            height={54}
            priority
            className="w-32 md:w-36"
          />
        </Link>

        {/* Right Actions */}
        <div className="flex items-center gap-3 md:gap-5">
          {/* Desktop Contact */}
          <div className="hidden md:block">
            <ContactDialog
              label="Contact"
              variant="link"
              className="font-bold text-[clamp(0.6rem,1vw+0.5rem,0.8rem)] cursor-pointer transition hover:text-[var(--color-primary-500)]"
            />
          </div>

          {/* Desktop Admissions */}
          <div className="hidden md:block">
            <AdmissionLink
              className="inline-flex md:min-h-10 lg:min-h-12 items-center justify-center rounded-full border border-black/10 bg-[var(--color-primary-500)] md:px-5 lg:px-7 text-[clamp(0.6rem,1vw+0.5rem,0.8rem)] font-semibold text-white transition hover:cursor-pointer hover:bg-[#2a356f] hover:text-white"
            >
              Admissions
            </AdmissionLink>
          </div>

          {/* Hamburger - Mobile + Desktop */}
          <SiteMenu />
        </div>
      </div>
    </header>
  )
}
