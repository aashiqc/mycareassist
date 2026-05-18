import Link from "next/link";
import { HandHeartIcon, serviceIcon } from "@/components/icons";

const cards = [
  {
    icon: "elderly" as const,
    title: "Elderly Care",
    description: "Compassionate support for seniors at home.",
  },
  {
    icon: "patient" as const,
    title: "Patient Care",
    description: "Trained caregivers for post-hospital and home care.",
  },
  {
    icon: "clock" as const,
    title: "24/7 Assistance",
    description: "Reliable care whenever you need it.",
  },
];

export default function AboutServices() {
  return (
    <section className="bg-white">
      <div className="section grid gap-12 py-20 md:py-24 lg:grid-cols-[minmax(0,1fr)_1px_minmax(0,1.7fr)] lg:gap-14">
        {/* About */}
        <div id="about" className="flex flex-col items-start scroll-mt-24">
          <span className="grid h-20 w-20 place-items-center rounded-full bg-brand-50 text-brand-500">
            <HandHeartIcon className="h-10 w-10" />
          </span>
          <h2 className="mt-6 font-serif text-3xl font-bold text-brand-600">
            About Us
          </h2>
          <p className="mt-4 max-w-md leading-relaxed text-ink/70">
            Care Assist Kerala provides trusted and compassionate home care
            services. We support elderly people, patients and families by
            offering professional caregivers who ensure comfort, dignity and
            safety at home.
          </p>
          <Link
            href="/about"
            className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-600 hover:text-brand-700"
          >
            Learn more about us
            <span aria-hidden="true">→</span>
          </Link>
        </div>

        {/* Vertical divider */}
        <div aria-hidden="true" className="hidden bg-brand-100 lg:block" />

        {/* Services */}
        <div id="services" className="scroll-mt-24">
          <h2 className="text-center font-serif text-3xl font-bold text-brand-600">
            Our Services
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            {cards.map((card) => {
              const Icon = serviceIcon[card.icon];
              return (
                <article
                  key={card.title}
                  className="flex flex-col items-center rounded-xl border border-brand-100 bg-white px-5 py-8 text-center shadow-[0_2px_14px_rgba(13,77,68,0.06)] transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-[0_10px_28px_rgba(13,77,68,0.12)]"
                >
                  <Icon className="h-12 w-12 text-brand-500" />
                  <h3 className="mt-5 text-lg font-bold text-brand-600">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/60">
                    {card.description}
                  </p>
                </article>
              );
            })}
          </div>
          <div className="mt-8 text-center">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-md bg-brand-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-700"
            >
              View all services
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
