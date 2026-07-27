import type { Metadata } from "next";
import PricingClient from "@/components/PricingClient";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "KindReply Pricing — AI Reply Generator Packs",
  description: "Start with a $4.99 one-time Reply Pack for customer complaints, rude emails, refunds, negative reviews, salary messages, and workplace replies.",
  alternates: {
    canonical: "/pricing/",
  },
  openGraph: {
    title: "KindReply Pricing — AI Reply Generator Packs",
    description: "Simple pricing for difficult-message reply credits and KindReply Pro.",
    url: "https://kindreply.co/pricing/",
    type: "website",
  },
};

export default function PricingPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1"><PricingClient /></main>
      <Footer />
    </div>
  );
}
