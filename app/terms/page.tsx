import React from 'react';
import Section from '@/components/ui/Section';
import Container from '@/components/ui/Container';
import Card from '@/components/ui/Card';

export default function TermsPage() {
  return (
    <>
      <Section background="white">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-primary mb-6">Terms of Service</h1>
          <p className="text-gray-600 mb-8">Last updated: {new Date().toLocaleDateString()}</p>

          <Card className="prose max-w-none">
            <div className="space-y-6 text-gray-700">
              <section>
                <h2 className="text-2xl font-bold text-primary mb-3">Agreement to Terms</h2>
                <p>
                  By accessing or using the services of MarketYou, operated by THE FOUNDER
                  UPGRADE L.L.C-FZ, you agree to be bound by these Terms of Service and all
                  applicable laws and regulations.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-primary mb-3">Services Description</h2>
                <p>
                  MarketYou provides personal branding consulting services for executives,
                  entrepreneurs, and business leaders. Our services include strategic
                  consulting, content creation, social media management, and related
                  professional services.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-primary mb-3">Client Obligations</h2>
                <p className="mb-3">As a client, you agree to:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Provide accurate and complete information</li>
                  <li>Respond to requests for information in a timely manner</li>
                  <li>Attend scheduled coaching sessions as agreed</li>
                  <li>Review and approve content as required</li>
                  <li>Make timely payments as per the agreed terms</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-primary mb-3">Confidentiality</h2>
                <p>
                  All services are provided under strict confidentiality. We will not
                  disclose any client information, case studies, or results without
                  explicit written permission. All engagements are protected by
                  non-disclosure agreements.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-primary mb-3">Intellectual Property</h2>
                <p>
                  Content created specifically for you as part of our services becomes
                  your property upon full payment. General methodologies, frameworks,
                  and processes remain the intellectual property of MarketYou.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-primary mb-3">Payment Terms</h2>
                <p>
                  Payment terms are specified in individual service agreements. Services
                  requiring monthly support typically require a minimum commitment of 6
                  months for optimal results. Payment is due as specified in your
                  individual agreement.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-primary mb-3">Results and Guarantees</h2>
                <p>
                  While we have a strong track record of success, results may vary based on
                  individual circumstances, market conditions, and client engagement. We do
                  not guarantee specific outcomes but commit to delivering professional
                  services with expertise and dedication.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-primary mb-3">Termination</h2>
                <p>
                  Either party may terminate the agreement with 30 days written notice,
                  subject to the terms of the individual service agreement. Fees for
                  services rendered up to the termination date remain due.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-primary mb-3">Limitation of Liability</h2>
                <p>
                  MarketYou shall not be liable for any indirect, incidental, special,
                  consequential, or punitive damages resulting from your use of our
                  services.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-primary mb-3">Governing Law</h2>
                <p>
                  These terms are governed by the laws of the United Arab Emirates.
                  Any disputes shall be resolved in the courts of Dubai, UAE.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-primary mb-3">Contact Information</h2>
                <p>
                  For questions about these Terms of Service, please contact us at:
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
