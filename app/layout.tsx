import type { Metadata } from "next";
import "./globals.css";
import { AuthProvider } from "@/lib/AuthContext";
import PlausibleProvider from "@/components/PlausibleProvider";
import PostCheckoutTracker from "@/components/PostCheckoutTracker";

export const metadata: Metadata = {
  metadataBase: new URL("https://kindreply.co"),
  title: "KindReply — AI Reply Generator for Difficult Messages",
  description:
    "Write calm, professional replies for customer complaints, rude emails, refunds, negative reviews, salary negotiations, and difficult workplace messages.",
  keywords: [
    "AI reply generator",
    "email reply generator",
    "customer service reply generator",
    "reply to rude email",
    "negative review response",
    "refund response generator",
    "professional email templates",
    "resignation email",
    "difficult conversations",
  ],
  authors: [{ name: "KindReply" }],
  creator: "KindReply",
  publisher: "KindReply",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://kindreply.co/",
    siteName: "KindReply",
    title: "KindReply — AI Reply Generator for Difficult Messages",
    description:
      "Write calm, professional replies for customer complaints, rude emails, refunds, negative reviews, salary negotiations, and difficult workplace messages.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "KindReply — AI reply generator for difficult messages",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "KindReply — AI Reply Generator for Difficult Messages",
    description:
      "Write calm, professional replies for customer complaints, rude emails, refunds, negative reviews, and workplace messages.",
    creator: "@kindreply",
    images: ["/og-image.png"],
  },
  alternates: {
    canonical: null,
  },
  verification: {
    google: "r79PY62ZMOSfpJOaPPb7ismHQA9KS2WupX3dwbYK8_o",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta
          name="google-site-verification"
          content="r79PY62ZMOSfpJOaPPb7ismHQA9KS2WupX3dwbYK8_o"
        />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://kindreply.co/og-image.png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:image" content="https://kindreply.co/og-image.png" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              {
                "@context": "https://schema.org",
                "@type": "WebSite",
                name: "KindReply",
                url: "https://kindreply.co/",
                description:
                  "An AI reply generator and template library for calm, professional replies to difficult customer, workplace, and business messages.",
                publisher: {
                  "@type": "Organization",
                  name: "KindReply",
                  url: "https://kindreply.co/",
                },
              },
              {
                "@context": "https://schema.org",
                "@type": "BreadcrumbList",
                itemListElement: [
                  {
                    "@type": "ListItem",
                    position: 1,
                    name: "KindReply",
                    item: "https://kindreply.co/",
                  },
                ],
              },
              {
                "@context": "https://schema.org",
                "@type": "FAQPage",
                mainEntity: [
                  {
                    "@type": "Question",
                    name: "What is KindReply?",
                    acceptedAnswer: {
                      "@type": "Answer",
                      text: "KindReply helps you write human-sounding professional replies for customer complaints, rude emails, refunds, negative reviews, salary conversations, and difficult workplace messages.",
                    },
                  },
                  {
                    "@type": "Question",
                    name: "Can I copy and adapt the examples?",
                    acceptedAnswer: {
                      "@type": "Answer",
                      text: "Yes. KindReply examples are designed to be copied, edited, and adapted to your own situation before sending.",
                    },
                  },
                ],
              },
            ]),
          }}
        />
      </head>
      <body className="min-h-screen antialiased">
        <a className="skip-link" href="#main-content">Skip to content</a>
        <PlausibleProvider>
          <AuthProvider>
            <PostCheckoutTracker />
            <div id="main-content">{children}</div>
          </AuthProvider>
        </PlausibleProvider>
      </body>
    </html>
  );
}
