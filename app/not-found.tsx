import Link from "next/link";

export default function NotFound() {
  return (
    <section className="py-section">
      <div className="container text-center">
        <p className="eyebrow justify-center">Page not found</p>
        <h1 className="mx-auto mt-4 max-w-xl text-5xl md:text-6xl">
          We couldn&rsquo;t find that <em className="italic text-amber">page</em>.
        </h1>
        <p className="mx-auto mt-5 max-w-md text-navy-70">
          The page you&rsquo;re looking for may have moved. Let&rsquo;s get you back to care.
        </p>
        <Link href="/" className="btn-primary mt-8">Return home</Link>
      </div>
    </section>
  );
}
