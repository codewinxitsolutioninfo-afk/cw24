import Link from "next/link";

export default function NotFound() {
  return (
    <section className="relative grid min-h-[80vh] place-items-center overflow-hidden bg-navy-950 px-6 pt-24 text-center text-white">
      <div aria-hidden className="absolute inset-0 bg-grid" />
      <div className="relative">
        <p className="font-display text-8xl font-bold text-gold-gradient">404</p>
        <h1 className="mt-4 font-display text-3xl font-bold">This page is out of focus</h1>
        <p className="mt-3 text-white/65">हे पान सापडले नाही.</p>
        <Link href="/" className="mt-8 inline-block rounded-full bg-gold-400 px-6 py-3 font-semibold text-navy-950">
          Back to home
        </Link>
      </div>
    </section>
  );
}
