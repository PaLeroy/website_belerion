import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found | Belerion",
};

export default function NotFound() {
  return (
    <main className="section-dark min-h-screen flex flex-col items-center justify-center px-6 text-center">
      <Link href="/" aria-label="Belerion home" className="mb-16">
        <Image
          src="/images/belerion-logo.png"
          alt="Belerion"
          width={120}
          height={34}
          className="h-6 md:h-7 w-auto invert"
          priority
        />
      </Link>
      <p className="font-mono text-sm tracking-widest text-accent mb-4">404</p>
      <h1 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-text-primary mb-4">
        Page not found
      </h1>
      <p className="text-text-secondary max-w-md mb-10">
        The page you are looking for does not exist or has been moved.
      </p>
      <Link
        href="/"
        className="inline-flex items-center gap-2 px-8 py-3 bg-accent text-bg-dark font-medium tracking-wide hover:bg-accent-hover transition-colors duration-200"
      >
        Back to homepage
      </Link>
    </main>
  );
}
