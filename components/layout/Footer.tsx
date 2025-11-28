import React from 'react';
import Link from 'next/link';
import Container from '../ui/Container';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-white">
      <Container>
        <div className="py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Brand */}
            <div className="col-span-1 md:col-span-2">
              <Link href="/" className="inline-block mb-4">
                <span className="text-2xl font-serif font-bold">
                  Market<span className="text-accent">You</span>
                </span>
              </Link>
              <p className="text-gray-300 mb-4 max-w-md">
                Personal Branding consulting for Executives, Entrepreneurs & Leaders.
                Build your reputation, control your image.
              </p>
            </div>

            {/* Company Links */}
            <div>
              <h3 className="font-semibold text-lg mb-4">Company</h3>
              <ul className="space-y-2">
                <li>
                  <Link href="/about" className="text-gray-300 hover:text-accent transition-colors">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="/services" className="text-gray-300 hover:text-accent transition-colors">
                    Our Services
                  </Link>
                </li>
                <li>
                  <Link href="/results" className="text-gray-300 hover:text-accent transition-colors">
                    Results
                  </Link>
                </li>
                <li>
                  <Link href="/faq" className="text-gray-300 hover:text-accent transition-colors">
                    FAQ
                  </Link>
                </li>
              </ul>
            </div>

            {/* Services Links */}
            <div>
              <h3 className="font-semibold text-lg mb-4">Services</h3>
              <ul className="space-y-2">
                <li>
                  <Link href="/services/pack-discovery" className="text-gray-300 hover:text-accent transition-colors">
                    Pack Discovery
                  </Link>
                </li>
                <li>
                  <Link href="/services/monthly-support" className="text-gray-300 hover:text-accent transition-colors">
                    Monthly Support
                  </Link>
                </li>
                <li>
                  <Link href="/services/a-la-carte" className="text-gray-300 hover:text-accent transition-colors">
                    À La Carte
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Contact Info */}
          <div className="mt-8 pt-8 border-t border-primary-700">
            <div className="text-gray-300 text-sm">
              <p className="mb-2">Dubai, UAE</p>
              <p className="mb-2">THE FOUNDER UPGRADE L.L.C-FZ</p>
              <p>
                <a href="mailto:contact@marketyou.com" className="hover:text-accent transition-colors">
                  contact@marketyou.com
                </a>
              </p>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="mt-8 pt-8 border-t border-primary-700 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-300 text-sm">
              © {currentYear} MarketYou. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link href="/privacy" className="text-gray-300 hover:text-accent transition-colors text-sm">
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-gray-300 hover:text-accent transition-colors text-sm">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
}
