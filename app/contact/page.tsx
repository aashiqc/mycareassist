import type { Metadata } from "next";
import PageBanner from "@/components/PageBanner";
import ContactForm from "@/components/ContactForm";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Care Assist Kerala — call, WhatsApp or message us for trusted home care in Chittarikkal, Kasaragod.",
};

function InfoIcon({
  name,
  className = "",
}: {
  name: "phone" | "whatsapp" | "mail" | "pin";
  className?: string;
}) {
  const paths: Record<string, React.ReactNode> = {
    phone: (
      <path
        fill="currentColor"
        d="M6.6 10.8a15.6 15.6 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.4c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.4 0 .8-.3 1l-2.1 2.2Z"
      />
    ),
    whatsapp: (
      <path
        fill="currentColor"
        d="M12 2C6.5 2 2 6.5 2 12c0 1.8.5 3.5 1.3 5L2 22l5.2-1.3c1.4.8 3 1.2 4.8 1.2 5.5 0 10-4.5 10-10S17.5 2 12 2Zm5 14.2c-.2.6-1.2 1.1-1.7 1.2-.8.1-1.5.2-3.3-.6-2.8-1.2-4.5-4-4.7-4.2-.1-.2-1-1.4-1-2.6 0-1.2.6-1.8.9-2 .2-.2.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2c.1.2.1.4 0 .5l-.5.7c-.2.2-.3.4-.1.7.7 1.2 1.5 1.9 2.6 2.4.3.2.5.1.6 0l.9-1c.2-.2.3-.2.6-.1l1.9.9c.3.2.5.2.5.4.1.2.1.6 0 1.1Z"
      />
    ),
    mail: (
      <path
        fill="currentColor"
        d="M4 5h16c1.1 0 2 .9 2 2v10c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V7c0-1.1.9-2 2-2Zm0 2v.4l8 5 8-5V7H4Zm16 2.7-7.5 4.7a1 1 0 0 1-1 0L4 9.7V17h16V9.7Z"
      />
    ),
    pin: (
      <path
        fill="currentColor"
        d="M12 2c4.4 0 8 3.6 8 8 0 5.4-6.4 11.3-7.3 12.1a1 1 0 0 1-1.4 0C10.4 21.3 4 15.4 4 10c0-4.4 3.6-8 8-8Zm0 5.5A2.5 2.5 0 1 0 12 12.5 2.5 2.5 0 0 0 12 7.5Z"
      />
    ),
  };
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      {paths[name]}
    </svg>
  );
}

export default function ContactPage() {
  const details = [
    {
      icon: "phone" as const,
      label: "Phone",
      value: site.phone,
      href: site.phoneHref,
    },
    {
      icon: "whatsapp" as const,
      label: "WhatsApp",
      value: "Chat with us",
      href: site.whatsappHref,
    },
    {
      icon: "mail" as const,
      label: "Email",
      value: site.emails[0].address,
      href: site.emails[0].href,
    },
    {
      icon: "mail" as const,
      label: "Email",
      value: site.emails[1].address,
      href: site.emails[1].href,
    },
    {
      icon: "pin" as const,
      label: "Address",
      value: `${site.address.line1}, ${site.address.line2}, ${site.address.line3}`,
      href: site.mapsHref,
    },
  ];

  return (
    <>
      <PageBanner
        title="Contact Us"
        subtitle="We're here to help — reach out and our team will respond quickly."
      />

      <section className="bg-white">
        <div className="section grid gap-10 py-16 md:py-24 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
          {/* Info card */}
          <div className="flex flex-col rounded-2xl bg-brand-700 p-8 text-white sm:p-10">
            <h2 className="font-serif text-3xl font-bold">Get in touch</h2>
            <p className="mt-3 text-white/80">
              Trusted, compassionate home care in Chittarikkal & Kasaragod.
              Available 24/7.
            </p>
            <ul className="mt-8 space-y-6">
              {details.map((d) => (
                <li key={d.value}>
                  <a
                    href={d.href}
                    target={d.icon !== "phone" ? "_blank" : undefined}
                    rel={d.icon !== "phone" ? "noopener noreferrer" : undefined}
                    className="group flex items-start gap-4"
                  >
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white/10 text-accent-400 transition-colors group-hover:bg-white/20">
                      <InfoIcon name={d.icon} className="h-5 w-5" />
                    </span>
                    <span>
                      <span className="block text-sm font-semibold text-accent-400">
                        {d.label}
                      </span>
                      <span className="mt-0.5 block text-sm text-white/85 transition-colors group-hover:text-white">
                        {d.value}
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-8 border-t border-white/15 pt-6 text-sm text-white/70">
              Reg No: {site.regNo}
            </p>
          </div>

          {/* Form */}
          <div>
            <h2 className="font-serif text-3xl font-bold text-brand-600">
              Send us a message
            </h2>
            <p className="mt-2 text-ink/60">
              Fill in the form and we&apos;ll call you back shortly.
            </p>
            <div className="mt-7">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
