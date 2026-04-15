import { PolicyPage } from "@/components/PolicyPage";
import { business } from "@/lib/site-content";

export const metadata = {
  title: "Refund Policy",
};

const sections = [
  {
    title: "General principle",
    points: [
      "Because Home Craft projects may involve consultation, design effort, planning, scheduling, site review, fabrication preparation, vendor coordination, or other custom services, refunds are handled on a case-by-case basis.",
      "This policy is intended as a practical framework for enquiries and project advances unless a different written agreement applies.",
    ],
  },
  {
    title: "Consultation and design-related fees",
    points: [
      "Amounts paid for consultation, planning, design direction, technical review, customization work, or similar professional effort are generally non-refundable once work has started.",
      "If a consultation fee is collected and no service has yet been delivered, the business may review a refund request at its discretion.",
    ],
  },
  {
    title: "Project booking amounts and advances",
    points: [
      "Advance payments, booking amounts, and mobilization amounts may become partly or fully non-refundable once project scheduling, procurement, vendor engagement, design allocation, or material preparation has begun.",
      "Any exceptions should be clearly stated in the customer quotation, invoice, or written agreement.",
    ],
  },
  {
    title: "Custom work and cancellations",
    points: [
      "Custom fabrication, tailored design, special material orders, and site-specific work usually cannot be fully refunded after authorization because such work is not easily reusable for another customer.",
      "Cancellation requests should be made promptly in writing so the business can assess the stage of work and any recoverable amount, if applicable.",
    ],
  },
  {
    title: "Approved refunds",
    points: [
      "If a refund is approved, it may be processed after deducting consultation charges, design effort, administrative costs, vendor commitments, payment gateway charges, and any documented project expenses already incurred.",
      "Refund timing may vary depending on payment method, banking channels, and internal processing requirements.",
    ],
  },
  {
    title: "Contact for refund questions",
    points: [
      `For refund-related communication, please contact ${business.email} or ${business.primaryPhone}.`,
      "Customers should also refer to their quotation, invoice, and signed project documents because those documents may contain the final commercial terms for a specific project.",
    ],
  },
];

export default function RefundPolicyPage() {
  return (
    <PolicyPage
      eyebrow="Refund Policy"
      title="Refund policy for consultations, advances, and project-related payments"
      intro="Home Craft services may include custom and project-specific work, which means refund handling must account for planning effort, customization, scheduling, and procurement status."
      sections={sections}
    />
  );
}
