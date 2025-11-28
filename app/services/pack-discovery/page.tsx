'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';
import Section from '@/components/ui/Section';
import Container from '@/components/ui/Container';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';

const deliverables = [
  'Global analysis of your current online presence',
  'Summary of your vision and goals for your personal brand',
  'Clarification of your positioning and expertise aligned with your personality',
  'Professional biography (French or English, 400 words max)',
  'Social media upgrade: creation or improvement of 2-3 networks',
  'Editorial line proposals matching your personal style',
  '2 weeks of content: 6-8 publications across your chosen networks',
];

export default function PackDiscoveryPage() {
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
            Pack Discovery — Your Brand Foundation
          </h1>
          <p className="text-xl text-gray-700">
            The fundamental first step for creating your Personal Branding. Choose between
            "Done For You" or 1-to-1 Coaching.
          </p>
        </motion.div>
      </Section>

      {/* Overview */}
      <Section background="gray">
        <div className="max-w-4xl mx-auto">
          <Card>
            <h2 className="text-2xl md:text-3xl font-bold text-primary mb-6">
              What We&apos;ll Do Together
            </h2>
            <p className="text-gray-700 mb-4">
              Based on personal exchanges, we will:
            </p>
            <ul className="space-y-3 mb-6">
              <li className="flex items-start">
                <span className="text-accent mr-3 mt-1">•</span>
                <span className="text-gray-700">
                  Understand your vision, objectives, and how others perceive you through 360° analysis
                </span>
              </li>
              <li className="flex items-start">
                <span className="text-accent mr-3 mt-1">•</span>
                <span className="text-gray-700">
                  Analyze your current online presence
                </span>
              </li>
              <li className="flex items-start">
                <span className="text-accent mr-3 mt-1">•</span>
                <span className="text-gray-700">
                  Build your digital presence through structured communication strategy
                </span>
              </li>
              <li className="flex items-start">
                <span className="text-accent mr-3 mt-1">•</span>
                <span className="text-gray-700">
                  Harmonize your presence across social networks
                </span>
              </li>
            </ul>
          </Card>
        </div>
      </Section>

      {/* Deliverables */}
      <Section background="white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
              Deliverables
            </h2>
            <p className="text-xl text-gray-700">
              Everything you need to establish your professional presence
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {deliverables.map((item, index) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="h-full">
                  <div className="flex items-start">
                    <CheckCircle className="w-6 h-6 text-accent mr-3 flex-shrink-0 mt-1" />
                    <span className="text-gray-700">{item}</span>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Card className="bg-accent-50 border-2 border-accent max-w-2xl mx-auto">
              <p className="text-lg font-semibold text-primary">
                This is your foundation. Everything else builds from here.
              </p>
            </Card>
          </div>
        </div>
      </Section>

      {/* CTA */}
      <Section background="gray">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6">
            Ready to Build Your Foundation?
          </h2>
          <p className="text-xl text-gray-700 mb-8">
            Let&apos;s discuss your vision and create a strategy that positions you for success.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href="/contact" variant="primary" size="lg">
              Book Your Discovery Call
            </Button>
            <Button href="/services" variant="outline" size="lg">
              View All Services
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
