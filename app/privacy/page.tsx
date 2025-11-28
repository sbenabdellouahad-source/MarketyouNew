import React from 'react';
import Section from '@/components/ui/Section';
import Container from '@/components/ui/Container';
import Card from '@/components/ui/Card';

export default function PrivacyPage() {
  return (
    <>
      <Section background="white">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-primary mb-6">Privacy Policy</h1>
          <p className="text-gray-600 mb-8">Last updated: {new Date().toLocaleDateString()}</p>

          <Card className="prose max-w-none">
            <div className="space-y-6 text-gray-700">
              <section>
                <h2 className="text-2xl font-bold text-primary mb-3">Introduction</h2>
                <p>
                  MarketYou, operated by THE FOUNDER UPGRADE L.L.C-FZ (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;),
                  is committed to protecting your privacy. This Privacy Policy explains how we
                  collect, use, disclose, and safeguard your information when you visit our
                  website or use our services.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-primary mb-3">Information We Collect</h2>
                <p className="mb-3">We collect information that you provide directly to us, including:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Name and contact information (email, phone number)</li>
                  <li>Company name and professional role</li>
                  <li>Information about your goals and objectives</li>
                  <li>Any other information you choose to provide</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-primary mb-3">How We Use Your Information</h2>
                <p className="mb-3">We use the information we collect to:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Provide, maintain, and improve our services</li>
                  <li>Respond to your inquiries and fulfill your requests</li>
                  <li>Send you technical notices and support messages</li>
                  <li>Communicate with you about our services, offers, and events</li>
                  <li>Monitor and analyze trends, usage, and activities</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-primary mb-3">Confidentiality</h2>
                <p>
                  We understand the sensitive nature of executive branding. All client
                  engagements are treated with the utmost confidentiality. We never share
                  client information or case studies without explicit written permission.
                  All services are provided under NDA protection.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-primary mb-3">Data Security</h2>
                <p>
                  We implement appropriate technical and organizational measures to protect
                  your personal information against unauthorized access, alteration, disclosure,
                  or destruction.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-primary mb-3">Your Rights</h2>
                <p className="mb-3">You have the right to:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Access the personal information we hold about you</li>
                  <li>Request correction of your personal information</li>
                  <li>Request deletion of your personal information</li>
                  <li>Object to processing of your personal information</li>
                  <li>Request restriction of processing your personal information</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-primary mb-3">Contact Us</h2>
                <p>
                  If you have any questions about this Privacy Policy, please contact us at:
                </p>
                <p className="mt-2">
                  <strong>Email:</strong>{' '}
                  <a href="mailto:contact@marketyou.com" className="text-accent hover:text-accent-700">
                    contact@marketyou.com
                  </a>
                </p>
                <p>
                  <strong>Company:</strong> THE FOUNDER UPGRADE L.L.C-FZ
                </p>
                <p>
                  <strong>Location:</strong> Dubai, UAE
                </p>
              </section>
            </div>
          </Card>
        </div>
      </Section>
    </>
  );
}
