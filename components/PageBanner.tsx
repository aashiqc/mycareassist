import Link from "next/link";

export default function PageBanner({
  title,
  subtitle,
}: {
  title: string;
  subtitle: string;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-brand-700">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 opacity-20"
        style={{
          backgroundImage:
            "radial-gradient(circle at 85% 20%, #0e5a50 0, transparent 45%), radial-gradient(circle at 10% 90%, #0e5a50 0, transparent 40%)",
        }}
      />
      <div className="section py-16 text-center text-white md:py-20">
        <h1 className="font-serif text-4xl font-bold sm:text-5xl">{title}</h1>
        <p className="mx-auto mt-4 max-w-2xl text-white/80">{subtitle}</p>
        <nav
          aria-label="Breadcrumb"
          className="mt-5 text-sm font-medium text-white/70"
        >
          <Link href="/" className="hover:text-white">
            Home
          </Link>
          <span className="mx-2" aria-hidden="true">
            /
          </span>
          <span className="text-accent-400">{title}</span>
        </nav>
      </div>
    </section>
  );
}
