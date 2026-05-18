import type { Metadata } from "next";
import Link from "next/link";
import PageBanner from "@/components/PageBanner";
import { serviceIcon } from "@/components/icons";
import { services, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "Explore Care Assist Kerala's home care services — elderly care, patient care, 24/7 assistance, home nursing, post-operative care and more.",
};

const steps = [
  {
    n: "01",
    title: "Reach Out",
    text: "Call us or send a message describing your family's care needs.",
  },
  {
    n: "02",
    title: "Free Assessment",
    text: "We assess the patient's condition and home environment at no cost.",
  },
  {
    n: "03",
    title: "Tailored Plan",
    text: "We match a trained caregiver and build a personalised care plan.",
  },
  {
    n: "04",
    title: "Ongoing Care",
    text: "Care begins with regular family updates and continuous coordination.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageBanner
        title="Our Services"
        subtitle="Comprehensive, professional home care — tailored to your family's needs."
      />

      {/* Services grid */}
      <section className="bg-white">
        <div className="section py-16 md:py-24">
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => {
              const Icon = serviceIcon[service.icon];
              return (
                <article
                  key={service.title}
                  className="group flex flex-col rounded-2xl border border-brand-100 bg-white p-7 shadow-[0_2px_14px_rgba(13,77,68,0.06)] transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-[0_12px_30px_rgba(13,77,68,0.12)]"
                >
                  <span className="grid h-16 w-16 place-items-center rounded-xl bg-brand-50 text-brand-500 transition-colors group-hover:bg-brand-600 group-hover:text-white">
                    <Icon className="h-9 w-9" />
                  </span>
                  <h2 className="mt-6 text-xl font-bold text-brand-600">
                    {service.title}
                  </h2>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-ink/65">
                    {service.description}
                  </p>
                  <Link
                    href="/contact"
                    className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand-600 hover:text-brand-700"
                  >
                    Enquire now
                    <span aria-hidden="true">→</span>
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-cream">
        <div className="section py-16 md:py-24">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-serif text-3xl font-bold text-brand-600 sm:text-4xl">
              How It Works
            </h2>
            <p className="mt-3 text-ink/65">
              Getting trusted care for your loved one is simple.
            </p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step) => (
              <div
                key={step.n}
                className="rounded-xl border border-brand-100 bg-white p-6"
              >
                <span className="font-serif text-3xl font-bold text-brand-200">
                  {step.n}
                </span>
                <h3 className="mt-3 text-lg font-bold text-brand-600">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/65">
                  {step.text}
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
              Need a custom care plan?
            </h2>
            <p className="max-w-xl text-white/80">
              Tell us about your family&apos;s situation and we&apos;ll
              recommend the right care.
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
