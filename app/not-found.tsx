import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main id="main" className="flex-1">
        <PageHeader title="This page does not exist." intro="The link may be old, or the product may have been removed.">
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/products"
              className="press inline-flex min-h-12 items-center rounded-full bg-saffron px-6 font-semibold text-forest hover:bg-saffron-hover"
            >
              Browse products
            </Link>
            <Link
              href="/"
              className="press inline-flex min-h-12 items-center rounded-full border-2 border-white/40 px-6 font-semibold text-white hover:border-white"
            >
              Go to the home page
            </Link>
          </div>
        </PageHeader>
      </main>
      <Footer />
    </div>
  );
}
