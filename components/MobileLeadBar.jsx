import { business } from "@/lib/site-content";

export function MobileLeadBar() {
  return (
    <div className="mobileLeadBar" aria-label="Quick actions">
      <a href={business.callHref}>Call</a>
      <a href={business.whatsappHref}>WhatsApp</a>
      <a href={`mailto:${business.email}`}>Email</a>
    </div>
  );
}
