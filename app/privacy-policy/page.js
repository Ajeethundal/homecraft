import { PolicyPage } from "@/components/PolicyPage";
import { business } from "@/lib/site-content";

export const metadata = {
  title: "Privacy Policy",
};

const sections = [
  {
    title: "Information we collect",
    points: [
      "We may collect information you voluntarily share with us through website forms, phone calls, WhatsApp messages, emails, brochure requests, or direct sales enquiries.",
      `This may include your name, phone number, email address, project location, budget direction, property details, and any information you provide when requesting help from ${business.primaryName}.`,
    ],
  },
  {
    title: "How we use your information",
    points: [
      "We use enquiry information to respond to you, prepare quotations, schedule consultations, recommend suitable prefab or modular solutions, and manage customer communication.",
      "We may also use contact details to share follow-ups, project discussions, proposal updates, service information, or business communications related to your enquiry.",
    ],
  },
  {
    title: "Advertising, analytics, and website tools",
    points: [
      "This website may use analytics, performance measurement tools, and advertising platforms such as search advertising, social advertising, or remarketing tools if they are enabled by the business.",
      "These tools may help us understand page performance, enquiry behavior, and campaign effectiveness so we can improve the website and our marketing.",
    ],
  },
  {
    title: "Sharing of information",
    points: [
      "We do not sell personal information as part of our normal business operations.",
      "Information may be shared with internal staff, trusted service providers, hosting providers, CRM tools, communication tools, or professional advisers when required to operate the business, manage enquiries, or deliver services.",
    ],
  },
  {
    title: "Data security and retention",
    points: [
      "We take commercially reasonable steps to protect customer information, but no online method of transmission or storage can be guaranteed as absolutely secure.",
      "We may retain enquiry and customer communication records for legitimate business, legal, accounting, project coordination, and customer service purposes.",
    ],
  },
  {
    title: "Your choices and contact",
    points: [
      `You may request updates or corrections to your information by contacting us at ${business.email} or ${business.primaryPhone}.`,
      "If you have concerns about how your information is handled, please contact us directly so we can review the matter.",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <PolicyPage
      eyebrow="Privacy Policy"
      title="Privacy Policy for enquiries, consultations, and website use"
      intro="This privacy policy is provided for the Home Craft marketing website and explains how enquiry information may be collected, used, and protected when you interact with the business online."
      sections={sections}
    />
  );
}
