"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

/** Link menu z podświetleniem aktywnej strony. */
export function NavLink({ href, className, aktywna, children }: { href: string; className: string; aktywna: string; children: React.ReactNode }) {
  const sciezka = usePathname();
  const jest = href === "/" ? sciezka === "/" : sciezka === href || sciezka.startsWith(href + "/");
  return (
    <Link href={href} prefetch className={`${className} ${jest ? aktywna : ""}`} aria-current={jest ? "page" : undefined}>
      {children}
    </Link>
  );
}
