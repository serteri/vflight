import type { Metadata } from "next";
import LegalPage, { type LegalSection } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How VFLIGHT SIMULATION collects, uses and protects personal information.",
  alternates: { canonical: "/privacy-policy" },
};

const sections: LegalSection[] = [
  {
    title: "Introduction",
    clauses: [
      "This privacy policy outlines how the owner and operator of the VFLIGHT SIMULATION Mobile Flight Simulator (the \"Operator\") collects, uses, discloses, and protects personal information obtained from customers (the \"Customer\") who rent the Simulator.",
      "The Operator is committed to protecting the privacy and security of the Customer's personal information.",
    ],
  },
  {
    title: "Information Collected",
    clauses: [
      "The Operator collects personal information when the Customer makes a booking for the Simulator. This information may include the Customer's name, email address, phone number, and payment information.",
      "The Operator may also collect information during the use of the Simulator, such as the Customer's flight data and performance.",
      "The Operator may use cookies or similar technologies to collect information about the Customer's use of the Operator's website or online booking system.",
    ],
  },
  {
    title: "Use of Information",
    clauses: [
      "The Operator may use the Customer's personal information to: process bookings for the Simulator; communicate with the Customer regarding their rental; improve the Operator's services and website; comply with legal obligations and resolve disputes; and provide the Customer with marketing and promotional materials if they have given their consent.",
      "The Operator will not sell, rent, or share the Customer's personal information with third parties for marketing purposes without their consent.",
    ],
  },
  {
    title: "Data Security",
    clauses: [
      "The Operator takes appropriate technical and organizational measures to protect the Customer's personal information from unauthorized access, disclosure, alteration, or destruction.",
      "The Operator uses secure servers and encryption technologies to protect personal information during transmission.",
      "The Operator restricts access to personal information to authorized personnel who require access for legitimate business purposes.",
    ],
  },
  {
    title: "Access and Correction",
    clauses: [
      "The Customer has the right to access and correct their personal information held by the Operator.",
      "The Customer may request that the Operator delete their personal information from their records.",
    ],
  },
  {
    title: "Changes to Privacy Policy",
    clauses: [
      "The Operator reserves the right to amend this privacy policy from time to time.",
      "The Customer should check this privacy policy periodically to ensure they are aware of any changes.",
    ],
  },
  {
    title: "Contact Us",
    clauses: [
      "If the Customer has any questions or concerns regarding this privacy policy, they may contact the Operator at info@vflight.com.au or call 0432568259.",
    ],
  },
];

export default function PrivacyPage() {
  return <LegalPage title="Privacy Policy" intro={"Privacy Policy for VFLIGHT SIMULATION Mobile Flight Simulator Rental:"} sections={sections} outro={"By renting the Simulator, the Customer agrees to the terms of this privacy policy."} />;
}
