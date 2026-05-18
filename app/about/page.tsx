import type { Metadata } from "next";
import Link from "next/link";
import PageBanner from "@/components/PageBanner";
import { CheckIcon, HandHeartIcon } from "@/components/icons";
import { site, stats } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Care Assist Kerala — a registered, trusted home care provider in Chittarikkal, Kasaragod, delivering compassionate elderly and patient care.",
};

const ABOUT_IMAGE =
  "https://images.pexels.com/photos/3768131/pexels-photo-3768131.jpeg?auto=compress&cs=tinysrgb&w=1200";

const values = [
  {
    title: "Compassion First",
    text: "Every caregiver is chosen for empathy and patience, treating your family as their own.",
  },
  {
    title: "Trained & Verified",
    text: "Background-checked, professionally trained staff you can trust inside your home.",
  },
  {
    title: "Dignity & Respect",
    text: "We protect the privacy, comfort and independence of every person we care for.",
  },
  {
    title: "Always Available",
    text: "Round-the-clock support and rapid response, 365 days a year.",
  },
];

const promises = [
  "Personalised care plans tailored to each patient",
  "Transparent, affordable pricing with no hidden costs",
  "Regular family updates and care coordination",
  "Registered service — Reg No: KD 178/19",
];

export default function AboutPage() {
  return (
    <>
      <PageBanner
        title="About Us"
        subtitle="Trusted, compassionate home care for the families of Chittarikkal & Kasaragod."
      />

      {/* Story */}
      <section className="bg-white">
        <div className="section grid items-center gap-12 py-16 md:py-24 lg:grid-cols-2 lg:gap-16">
          <div className="relative">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={ABOUT_IMAGE}
              alt="A caregiver holding hands with an elderly woman"
              className="aspect-[4/3] w-full rounded-2xl object-cover shadow-xl"
            />
            <div className="absolute -bottom-6 -right-4 hidden rounded-xl bg-brand-600 px-6 py-4 text-white shadow-lg sm:block">
              <p className="font-serif text-2xl font-bold">6+ Years</p>
              <p className="text-xs text-white/80">of caring service</p>
            </div>
          </div>

          <div>
            <span className="grid h-16 w-16 place-items-center rounded-full bg-brand-50 text-brand-500">
              <HandHeartIcon className="h-9 w-9" />
            </span>
            <h2 className="mt-5 font-serif text-3xl font-bold text-brand-600 sm:text-4xl">
              Care that feels like family
            </h2>
            <p className="mt-5 leading-relaxed text-ink/70">
              Care Assist Kerala provides trusted and compassionate home care
              services. We support elderly people, patients and families by
              offering professional caregivers who ensure comfort, dignity and
              safety at home.
            </p>
            <p className="mt-4 leading-relaxed text-ink/70">
              From day-to-day companionship to skilled post-hospital recovery,
              our trained team brings hospital-grade attentiveness into the
              warmth of your own home — so your loved ones are never alone.
            </p>
            <ul className="mt-6 space-y-3">
              {promises.map((p) => (
                <li key={p} className="flex items-start gap-3">
                  <CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-accent-500" />
                  <span className="text-ink/75">{p}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-brand-700 text-white">
        <div className="section grid grid-cols-2 gap-8 py-14 text-center md:grid-cols-4 md:py-16">
          {stats.map((s) => (
            <div key={s.label}>
              <p className="font-serif text-4xl font-bold text-accent-400">
                {s.value}
              </p>
              <p className="mt-1 text-sm text-white/80">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="bg-cream">
        <div className="section py-16 md:py-24">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-serif text-3xl font-bold text-brand-600 sm:text-4xl">
              Our Values
            </h2>
            <p className="mt-3 text-ink/65">
              The principles that guide every visit, every patient, every day.
            </p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <div
                key={v.title}
                className="rounded-xl border border-brand-100 bg-white p-6 shadow-sm"
              >
                <h3 className="font-serif text-xl font-bold text-brand-600">
                  {v.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/65">
                  {v.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-white">
        <div className="section py-16 md:py-20">
          <div className="flex flex-col items-center gap-6 rounded-2xl bg-brand-600 px-6 py-12 text-center text-white sm:px-12">
            <h2 className="font-serif text-2xl font-bold sm:text-3xl">
              Ready to bring trusted care home?
            </h2>
            <p className="max-w-xl text-white/80">
              Talk to our team today and we&apos;ll build a care plan around
              your family&apos;s needs.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/contact"
                className="rounded-md bg-accent-500 px-7 py-3.5 font-semibold text-white transition-colors hover:bg-accent-600"
              >
                Contact Us
              </Link>
              <a
                href={site.phoneHref}
                className="rounded-md border border-white/30 px-7 py-3.5 font-semibold text-white transition-colors hover:bg-white/10"
              >
                Call {site.phone}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
