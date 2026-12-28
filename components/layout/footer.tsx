import { brandInfo, footerLinks } from "@/config/navigation";
import { Icons } from "@/components/icons";
import { BrandLogo } from "@/components/ui/brand-logo";

export function Footer() {
  return (
    <footer>
      <nav className="wrap footer-links" aria-label="Footer">
        {footerLinks.map((link) => (
          <a key={link.id} href={link.href}>
            {link.label}
          </a>
        ))}
      </nav>
      <div className="wrap flex flex-wrap items-center justify-between gap-5">
        <BrandLogo />
        <p>{brandInfo.tagline}</p>
        <a
          className="inline-flex items-center gap-1.5 font-bold hover:underline"
          href="#home"
        >
          Back to top
          <Icons.ArrowUp size={16} />
        </a>
      </div>
    </footer>
  );
}
