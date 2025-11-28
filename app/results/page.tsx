'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Shield, TrendingUp, Eye, Award } from 'lucide-react';
import Section from '@/components/ui/Section';
import Container from '@/components/ui/Container';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';

const metrics = [
  { icon: TrendingUp, value: '300%+', label: 'LinkedIn Growth' },
  { icon: Eye, value: '10x', label: 'Online Visibility' },
  { icon: Award, value: '50+', label: 'Media Mentions' },
  { icon: Shield, value: '98%', label: 'Client Satisfaction' },
];

const clients = [
  {
    name: 'Ismael Belkhayat',
    role: 'Serial Tech Entrepreneur',
    company: 'Chari.ma · VotreChauffeur.ma · Sarouty',
    results: 'Featured in Les Eco, L\'Economiste, Jeune Afrique Business+, Maroc Hebdo. Significant LinkedIn growth and thought leadership positioning.',
  },
  {
    name: 'Kevin Gormand',
    role: 'Co-Founder & CEO',
    company: 'Mubawab',
    results: 'Featured in Hespress, Challenge, MAP Business, LuxeRadio interviews, YouTube features. Positioned as leading voice in Moroccan real estate tech.',
  },
  {
    name: 'Mehdi Alami',
    role: 'General Manager',
    company: 'Coca-Cola Morocco',
    results: 'Enhanced executive presence and strategic visibility across digital and traditional media platforms.',
  },
  {
    name: 'Noura Amrani',
    role: 'Founder',
    company: 'Horus Transactions',
    results: 'Built strong personal brand positioning in the financial services sector with targeted media coverage.',
  },
  {
    name: 'Jalal Ibrahimi',
    role: 'General Manager Morocco',
    company: 'Philip Morris International',
    results: 'Established thought leadership positioning with professional executive branding across key platforms.',
  },
];

const mediaPartners = [
  'Les Eco',
  'Hespress',
  'L\'Economiste',
  'Jeune Afrique Business+',
  'Maroc Hebdo',
  'MAP Business',
  'LuxeRadio',
  'Challenge',
];

export default function ResultsPage() {
  return (
    <>
      {/* Hero */}
      <Section background="white">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto text-center"
        >
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary mb-6">
            Success Stories
          </h1>
          <p className="text-xl text-gray-700">
            Due to the confidential nature of our business, we cannot share all client results.
            Here are selected examples shared with explicit client permission.
          </p>
        </motion.div>
      </Section>

      {/* Confidentiality Notice */}
      <Section background="gray" spacing="md">
        <div className="max-w-4xl mx-auto">
          <Card className="bg-primary text-white border-2 border-primary-700">
            <div className="flex items-start">
              <Shield className="w-8 h-8 text-accent mr-4 flex-shrink-0" />
              <div>
                <h3 className="text-xl font-bold mb-2">Confidentiality Notice</h3>
                <p className="text-gray-200">
                  We value the privacy of our executive clients above all. The results shown
                  here are shared only with explicit permission. Many of our most impactful
                  success stories remain confidential by design—and that&apos;s exactly how our
                  clients prefer it.
                </p>
              </div>
            </div>
          </Card>
        </div>
      </Section>

      {/* Key Metrics */}
      <Section background="white">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
            Key Metrics
          </h2>
          <p className="text-xl text-gray-700">
            Average results across our executive client base
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {metrics.map((metric, index) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="text-center">
                <metric.icon className="w-10 h-10 text-accent mx-auto mb-3" />
                <div className="text-3xl font-bold text-primary mb-2">{metric.value}</div>
                <div className="text-sm text-gray-600">{metric.label}</div>
              </Card>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Client Success Stories */}
      <Section background="gray">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
            Clients We&apos;ve Worked With
          </h2>
          <p className="text-xl text-gray-700">
            With permission to share
          </p>
        </div>

        <div className="space-y-6 max-w-5xl mx-auto">
          {clients.map((client, index) => (
            <motion.div
              key={client.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card hover>
                <div className="flex flex-col md:flex-row md:items-start">
                  <div className="flex-grow">
                    <h3 className="text-2xl font-bold text-primary mb-1">{client.name}</h3>
                    <p className="text-accent font-semibold mb-1">{client.role}</p>
                    <p className="text-gray-600 mb-4">{client.company}</p>
                    <p className="text-gray-700">
                      <strong className="text-primary">Results:</strong> {client.results}
                    </p>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Media Coverage */}
      <Section background="white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6">
            Media Coverage Examples
          </h2>
          <p className="text-xl text-gray-700 mb-8">
            Our clients have been featured in leading publications and media outlets
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            {mediaPartners.map((media, index) => (
              <motion.div
                key={media}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                viewport={{ once: true }}
              >
                <div className="bg-gray-100 px-6 py-3 rounded-lg border-2 border-gray-200">
                  <span className="font-semibold text-gray-700">{media}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* CTA */}
      <Section background="gray">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6">
            Ready to Achieve Your Own Success Story?
          </h2>
          <p className="text-xl text-gray-700 mb-8">
            Let&apos;s discuss how we can position you for similar results while maintaining
            complete confidentiality.
          </p>
          <Button href="/contact" variant="primary" size="lg">
            Book Your Strategy Call
          </Button>
        </div>
      </Section>
    </>
  );
}
