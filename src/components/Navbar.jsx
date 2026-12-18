"use client";

import { navLinks } from "@/utils/data";
import Link from "next/link";

function Navbar() {
  return (
    <>
      <nav className="sticky top-0 z-999 bg-black navbar border-b border-neutral-600 py-0">
        <ul className="navbar-start">
          <li>Logo</li>
        </ul>

        <ul className="navbar-end *:p-2 *:cursor-pointer *:hover:bg-neutral-600">
          {navLinks.map((nav) => (
            <li key={nav.label}>
              <Link href={nav.href}>{nav.label}</Link>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}

export default Navbar;
