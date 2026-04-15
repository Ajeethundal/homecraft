import Link from "next/link";
import { business, navItems, policyLinks } from "@/lib/site-content";

export function SiteFooter() {
  return (
    <footer className="siteFooter">
      <div className="shell footerGrid">
        <div className="footerBrand">
          <p className="sectionEyebrow">Home Craft</p>
          <h2>Built to feel trustworthy, premium, and easy to contact.</h2>
          <p>
            This website is designed to market Home Craft more effectively across
            Google Ads, Meta campaigns, direct search, and social traffic.
          </p>
        </div>

        <div className="footerColumn">
          <h3>Navigation</h3>
          {navItems.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </div>

        <div className="footerColumn">
          <h3>Contact</h3>
          <a href={business.whatsappHref}>{business.primaryPhone}</a>
          {business.phones.map((phone) => (
            <a key={phone} href={`tel:${phone.replace(/[^\d+]/g, "")}`}>
              {phone}
            </a>
          ))}
          <a href={`mailto:${business.email}`}>{business.email}</a>
          <span>{business.workingHours}</span>
        </div>

        <div className="footerColumn">
          <h3>Policies</h3>
          {policyLinks.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </div>
      </div>

      <div className="shell footerBottom">
        <p>
          Project base: {business.projectAddress}. Office reference:{" "}
          {business.officeAddress}. Partner mention: {business.partnerAddress}.
        </p>

        <div className="footerSocials">
          {business.socials.map((social) => (
            <a key={social.href} href={social.href}>
              {social.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
