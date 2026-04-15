import Link from "next/link";
import Image from "next/image";
import { business, navItems } from "@/lib/site-content";

export function SiteHeader() {
  return (
    <header className="siteHeader">
      <div className="shell siteHeaderInner">
        <Link href="/" className="brandBlock" aria-label={business.brand}>
          <Image
            src="/images/logo.png"
            alt="Home Craft logo"
            width={154}
            height={54}
            className="brandLogo"
            priority
          />
          <span className="brandCopy">
            <strong>{business.brand}</strong>
            <small>Prefab homes • resort cabins • premium modular living</small>
          </span>
        </Link>

        <nav className="mainNav" aria-label="Primary">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="desktopActions">
          <a className="ghostButton" href={business.callHref}>
            Call Now
          </a>
          <a className="primaryButton compact" href={business.whatsappHref}>
            WhatsApp
          </a>
        </div>
      </div>
    </header>
  );
}
