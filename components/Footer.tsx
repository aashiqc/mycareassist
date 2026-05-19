import { site } from "@/lib/site";

function Icon({
  name,
  className = "",
}: {
  name: "phone" | "mail" | "pin" | "shield";
  className?: string;
}) {
  const paths = {
    phone: (
      <path
        fill="currentColor"
        d="M6.6 10.8a15.6 15.6 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.4c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.4 0 .8-.3 1l-2.1 2.2Z"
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
    shield: (
      <path
        fill="currentColor"
        d="M12 2 4 5v6c0 5 3.4 9.7 8 11 4.6-1.3 8-6 8-11V5l-8-3Zm-1.3 13.2-3.4-3.4 1.4-1.4 2 2 4.6-4.6 1.4 1.4-6 6Z"
      />
    ),
  };
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      {paths[name]}
    </svg>
  );
}

function WhatsAppIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <path
        fill="currentColor"
        d="M16 3C9.4 3 4 8.4 4 15c0 2.1.6 4.2 1.6 6L4 29l8.2-1.6c1.7.9 3.7 1.4 5.8 1.4 6.6 0 12-5.4 12-12S22.6 3 16 3Zm0 21.8c-1.8 0-3.6-.5-5.1-1.4l-.4-.2-3.4.7.7-3.3-.2-.4A9.8 9.8 0 0 1 6.2 15 9.8 9.8 0 1 1 16 24.8Zm5.4-7.3c-.3-.2-1.8-.9-2-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-1.8-.9-3-1.6-4.2-3.6-.3-.5.3-.5.9-1.6.1-.2 0-.4 0-.6l-1-2.3c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-1.2 1.3-1.1 3.1.2 4.9 1.5 2.2 3.3 3.7 5.8 4.7 2 .8 2.8.7 3.8.6.6-.1 1.8-.7 2-1.5.3-.7.3-1.4.2-1.5-.1-.2-.3-.3-.6-.4Z"
      />
    </svg>
  );
}

export default function Footer() {
  const items = [
    {
      icon: "phone" as const,
      label: "Phone",
      value: site.phone,
      href: site.phoneHref,
    },
    {
      icon: "mail" as const,
      label: "Email",
      links: site.emails,
    },
    {
      icon: "pin" as const,
      label: "Address",
      value: `${site.address.line1}\n${site.address.line2}\n${site.address.line3}`,
      href: site.mapsHref,
    },
    {
      icon: "shield" as const,
      label: "Reg No",
      value: site.regNo,
    },
  ];

  return (
    <footer id="contact" className="scroll-mt-20">
      <div className="bg-brand-700 text-white">
        <div className="mx-auto grid max-w-7xl gap-y-10 px-6 py-12 sm:grid-cols-2 lg:grid-cols-[1fr_1px_1fr_1px_1fr_1px_1fr] lg:gap-x-8">
          {items.map((item, i) => (
            <div key={item.label} className="contents">
              <div className="flex items-center gap-4">
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-white text-brand-600">
                  <Icon name={item.icon} className="h-6 w-6" />
                </span>
                <div>
                  <p className="text-base font-bold text-accent-400">
                    {item.label}
                  </p>
                  {"links" in item && item.links ? (
                    <div className="mt-1 flex flex-col gap-0.5">
                      {item.links.map((l) => (
                        <a
                          key={l.address}
                          href={l.href}
                          className="text-sm leading-relaxed text-white/85 transition-colors hover:text-white"
                        >
                          {l.address}
                        </a>
                      ))}
                    </div>
                  ) : "href" in item && item.href ? (
                    <a
                      href={item.href}
                      target={item.icon === "pin" ? "_blank" : undefined}
                      rel={
                        item.icon === "pin" ? "noopener noreferrer" : undefined
                      }
                      className="mt-1 block whitespace-pre-line text-sm leading-relaxed text-white/85 transition-colors hover:text-white"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <p className="mt-1 whitespace-pre-line text-sm leading-relaxed text-white/85">
                      {item.value}
                    </p>
                  )}
                </div>
              </div>
              {i < items.length - 1 && (
                <div
                  aria-hidden="true"
                  className="hidden w-px self-stretch bg-white/15 lg:block"
                />
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="bg-brand-900 py-5 text-center text-sm text-white/70">
        © 2025 Care Assist Kerala. All Rights Reserved.
      </div>

      {/* Floating WhatsApp */}
      <a
        href={site.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="fixed bottom-6 right-6 z-50 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/25 transition-transform hover:scale-105"
      >
        <WhatsAppIcon className="h-8 w-8" />
      </a>
    </footer>
  );
}
