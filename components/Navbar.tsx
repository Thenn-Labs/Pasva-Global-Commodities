import Image from "next/image";
import Link from "next/link";

export function Navbar() {
  return (
    <header className="bg-white">
      <div className="px-6 py-4">
        <Link href="/" className="inline-block">
          <Image
            src="/images/pasva-logo.jpeg"
            alt="Pasva Global Commodities"
            width={160}
            height={160}
            priority
            className="h-20 w-auto object-contain"
          />
        </Link>
      </div>
    </header>
  );
}
