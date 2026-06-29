import React from 'react';
import Link from 'next/link';
import { Shield, ArrowLeft } from 'lucide-react';
import { getMetadata } from '@/lib/seo';

export const metadata = getMetadata({
  title: "Privacy Policy",
  description: "Privacy policy and standard legal guidelines for Shweta Ladne Portfolio.",
  path: "/privacy"
});

export default function PrivacyPage() {
  const lastUpdated = "June 29, 2026";

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      {/* Back navigation */}
      <div>
        <Link href="/" className="inline-flex items-center gap-1 text-sm font-medium text-secondary-text hover:text-primary-text transition-colors">
          <ArrowLeft className="w-4 h-4" /> Back to Home
        </Link>
      </div>

      <div className="space-y-6">
        <div className="flex items-center gap-2">
          <Shield className="w-6 h-6 text-primary-accent" />
          <h1 className="text-3xl font-extrabold tracking-tight text-primary-text sm:text-4xl">
            Privacy Policy
          </h1>
        </div>
        <p className="text-xs text-secondary-text">Last Updated: {lastUpdated}</p>
      </div>

      <div className="bg-white border border-border-custom rounded-large p-6 md:p-10 card-shadow text-sm text-primary-text space-y-6 leading-relaxed">
        <section className="space-y-2">
          <h2 className="text-base font-bold text-primary-text">1. Introduction</h2>
          <p className="text-secondary-text">
            Welcome to Shweta Ladne&apos;s portfolio website (the &quot;Site&quot;). I respect your privacy and am committed to protecting it. This Privacy Policy explains how information is collected, processed, and managed when you visit our website or submit inquiries via our Contact Form.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-primary-text">2. Information Collection</h2>
          <p className="text-secondary-text">
            I collect information that you voluntarily provide when using the Contact Form on the Site. This information includes:
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-secondary-text">
            <li>Your name and email address so that I can respond to your message.</li>
            <li>Company details, budget scopes, project types, preferred timelines, and any descriptive notes you include about your product concepts.</li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-primary-text">3. How I Use Your Information</h2>
          <p className="text-secondary-text">
            The data you input is used strictly to evaluate your project request, draft scoping proposals, schedule introduction calls, and reply to inquiries. I do not sell, rent, or distribute your email or project specifications to third-party databases.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-primary-text">4. Cookies and Web Analytics</h2>
          <p className="text-secondary-text">
            This Site is built using static Next.js pages designed to optimize speeds. We do not run persistent advertising cookies or trackers. We may utilize simple web analytics utilities (like Vercel Analytics) to monitor aggregate traffic trends, screen sizes, and browser compatibility patterns without compiling personal identities.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-primary-text">5. Data Retention & Security</h2>
          <p className="text-secondary-text">
            We retain submitted contact requests for as long as necessary to complete project scoping discussions or service maintenance agreements. We take security seriously and utilize standard HTTPS protocols to ensure that all data transit between your device and the host server is fully encrypted.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-primary-text">6. Contact Direct</h2>
          <p className="text-secondary-text">
            If you have questions about this policy, or if you would like me to remove your submitted contact details from my logs, please email: <a href="mailto:shwetaladne@gmail.com" className="text-primary-accent hover:underline">shwetaladne@gmail.com</a>.
          </p>
        </section>
      </div>
    </div>
  );
}
