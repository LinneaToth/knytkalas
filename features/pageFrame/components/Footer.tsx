import Link from "next/link";

const footerLinks = [
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
  { href: "/about", label: "About" },
];

export default function Footer() {
  return (
    <footer className="bg-primary-darkest text-foreground-light flex h-32 w-full flex-col items-center justify-between px-8 py-8 text-sm shadow-md md:h-20 md:flex-row md:items-center">
      <nav className="pb-3 md:pb-0">
        {footerLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="hover:text-accent px-3 md:px-6"
          >
            {link.label}
          </Link>
        ))}
      </nav>
      <span>© {new Date().getFullYear()} Knytkalas.net</span>
    </footer>
  );
}
