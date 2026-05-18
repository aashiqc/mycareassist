const HERO_IMAGE =
  "https://images.pexels.com/photos/3768131/pexels-photo-3768131.jpeg?auto=compress&cs=tinysrgb&w=1600";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative isolate flex min-h-[540px] items-center overflow-hidden bg-brand-700 md:h-[640px]"
    >
      {/* Real caregiver photo, bleeding to the right edge */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={HERO_IMAGE}
        alt="A caregiver tenderly supporting an elderly woman at home"
        className="absolute inset-0 -z-20 h-full w-full object-cover object-[75%_center]"
      />
      {/* Teal gradient over the left so the headline stays readable */}
      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            "linear-gradient(100deg, #0b4239 0%, rgba(11,66,57,0.94) 34%, rgba(11,66,57,0.6) 52%, rgba(11,66,57,0.15) 70%, rgba(11,66,57,0) 82%)",
        }}
      />

      <div className="section py-16 md:py-0">
        <div className="max-w-xl text-white">
          <h1 className="font-serif text-[1.85rem] font-bold leading-[1.12] sm:text-5xl lg:text-[3.5rem]">
            Your Well-Being is
            <br />
            Our Highest Priority
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-white/85 sm:text-xl">
            Professional Home Care Services
            <br className="hidden sm:block" /> in Chittarikkal, Kerala
          </p>
          <a
            href="/contact"
            className="group mt-9 inline-flex items-center gap-3 rounded-md bg-accent-500 px-7 py-4 text-base font-semibold text-white shadow-lg shadow-black/20 transition-colors hover:bg-accent-600"
          >
            Contact Us Today
            <span className="grid h-7 w-7 place-items-center rounded-full bg-white/20 transition-transform group-hover:translate-x-1">
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4"
                aria-hidden="true"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
