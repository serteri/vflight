import type { Metadata } from "next";
import LegalPage, { type LegalSection } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description: "Terms for hiring the VFLIGHT SIMULATION mobile flight simulator.",
  alternates: { canonical: "/terms-and-conditions" },
};

const sections: LegalSection[] = [
  {
    title: "General Provisions",
    clauses: [
      "These terms and conditions govern the rental of a VFLIGHT SIMULATION Mobile Flight Simulator (the \"Simulator\") by the customer (the \"Customer\") from the owner and operator of the Simulator (the \"Operator\").",
      "The Simulator is intended for practice, and entertainment purposes only.",
      "The Simulator is operated and supervised by a commercial pilot and a flight instructor.",
      "The Operator will deliver and set up the Simulator at the location requested by the Customer.",
      "The Customer must supply two separate electric wall sockets to power the Simulator. If the Customer is unable to supply electricity, the Operator may bring a generator at an additional cost.",
      "The Customer must be at least 18 years old to rent the Simulator.",
      "The Operator reserve the right to modify these terms and conditions at any time, and The Customer's continued use of The Simulator will constitute acceptance of the modified terms",
    ],
  },
  {
    title: "Booking and Payment",
    clauses: [
      "Bookings can be made online, by phone, or in person.",
      "Bookings are subject to availability and must be made at least 8 hours in advance.",
      "The minimum booking time for individual hire is 2 hour, and it can be hired for multiple hours.",
      "The Customer must pay the full booking price at the time of booking.",
      "Payments can be made by credit card, debit card and AFTERPAY.",
      "Bookings are non-refundable but booking date/time can be changed up to 48 hours prior to booking for no extra cost. Changing of booking date/time is not available less than 48 hours before the booked time.",
      "Bookings 50km outside of Brisbane City attracts $100 surcharge to cover extra travel costs.",
    ],
  },
  {
    title: "Simulator Use",
    clauses: [
      "The Customer must follow the instructions of the Operator and the flight instructor at all times.",
      "The Customer must not consume alcohol or drugs before or during the use of the Simulator.",
      "The Customer is responsible for any damage caused to the Simulator during their rental period.",
      "The Customer is not allowed to bring any pets or animals into the Simulator.",
      "The Operator reserves the right to terminate the rental if the Customer fails to follow these terms and conditions or if they pose a safety risk.",
    ],
  },
  {
    title: "Liability and Insurance",
    clauses: [
      "VFLIGHT SIMULATION reserves the right to charge the client's credit card for damages to the simulator equipment resulting from the careless or willful damage by the customer and/or their guests.",
    ],
  },
  {
    title: "Governing Law and Jurisdiction",
    clauses: [
      "These terms and conditions are governed by the laws of the state or territory where the Simulator is rented.",
      "Any disputes arising from these terms and conditions will be resolved by the courts of the state or territory where the Simulator is rented.",
    ],
  },
];

export default function TermsPage() {
  return <LegalPage title="Terms and Conditions" intro={"Terms and Conditions for VFLIGHT SIMULATION Mobile Flight Simulator Rental:"} sections={sections} />;
}
