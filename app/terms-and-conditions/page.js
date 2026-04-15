import { PolicyPage } from "@/components/PolicyPage";
import { business } from "@/lib/site-content";

export const metadata = {
  title: "Terms & Conditions",
};

const sections = [
  {
    title: "Acceptance of terms",
    points: [
      "By accessing or using this website, you agree to these terms and conditions and to comply with applicable laws and regulations.",
      "If you do not agree with these terms, you should not use the website.",
    ],
  },
  {
    title: "Business information and service scope",
    points: [
      `${business.primaryName} and related Home Craft business channels market prefab homes, modular spaces, consultations, and design-build related services through this website.`,
      "All services, pricing, project timelines, design options, specifications, and availability are subject to project scope, quotation review, written approval, and site-specific requirements.",
    ],
  },
  {
    title: "Quotations, proposals, and project discussions",
    points: [
      "Website content is for general marketing and informational purposes only and does not by itself create a binding offer.",
      "Any commercial engagement should be based on an approved quotation, written communication, project proposal, or signed agreement issued by the business.",
    ],
  },
  {
    title: "Intellectual property",
    points: [
      "Website content including text, branding, graphics, layouts, imagery, and design presentation belongs to the website owner or is used with permission unless otherwise stated.",
      "You may not reproduce, copy, republish, modify, or distribute website content for commercial use without prior written permission.",
    ],
  },
  {
    title: "Customer obligations",
    points: [
      "Customers are responsible for sharing accurate enquiry details, project requirements, site conditions, and approval information needed for consultation or quotation work.",
      "Final delivery scope, timelines, and commitments may depend on technical review, site feasibility, approvals, material availability, and commercial alignment.",
    ],
  },
  {
    title: "Limitation of liability",
    points: [
      "The website is provided on an as-is basis without guarantees that it will always be uninterrupted, error-free, or suitable for every use case.",
      "To the maximum extent permitted by law, the business is not liable for indirect, incidental, or consequential losses resulting from website use, delays, third-party services, or reliance on general website content without formal project confirmation.",
    ],
  },
  {
    title: "Governing communication",
    points: [
      `Questions regarding these terms may be directed to ${business.email} or ${business.primaryPhone}.`,
      "Before publishing or relying on these terms for active business operations, local legal review is recommended.",
    ],
  },
];

export default function TermsPage() {
  return (
    <PolicyPage
      eyebrow="Terms & Conditions"
      title="Terms governing website use, enquiries, and project-related communication"
      intro="These terms are designed for a lead-generation and marketing website used to promote Home Craft's prefab, modular, and design-build services."
      sections={sections}
    />
  );
}
