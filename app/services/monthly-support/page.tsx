'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Calendar, MessageSquare } from 'lucide-react';
import Section from '@/components/ui/Section';
import Container from '@/components/ui/Container';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';

const options = [
  {
    icon: Zap,
    badge: 'Full Presence',
    title: 'Done For You — Full Presence',
    subtitle: 'Maximum support, minimum time investment',
    features: [
      'Up to 2 coaching sessions per month (50-60 min each)',
      'Monthly performance analysis of your social presence',
      'Editorial line proposals',
      'Content creation: 14-16 publications/month (2/week across 2 networks)',
      'Continuous optimization',
    ],
    ideal: 'For executives who want maximum support with minimum time investment.',
  },
  {
    icon: Calendar,
    badge: 'Light',
    title: 'Done For You — Light',
    subtitle: 'Consistent presence with lighter support',
    features: [
      'Up to 2 coaching sessions per month (50-60 min each)',
      'Monthly performance analysis',
      'Editorial line proposals',
      'Content creation: 6-8 publications/month (1/week across 2 networks)',
    ],
    ideal: 'For executives who want consistent presence with lighter support.',
  },
  {
    icon: MessageSquare,
    badge: 'Coaching',
    title: 'Coaching 1-to-1',
    subtitle: 'Create your own content with expert guidance',
    features: [
      'Up to 2 coaching sessions per month (50-60 min each)',
      'Monthly performance analysis',
      'Strategic discussions on editorial direction and content types',
      'You create the content, we guide the strategy',
    ],
    ideal: 'For executives who prefer to create their own content with expert guidance.',
  },
];

export default function MonthlySupportPage() {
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
            Monthly Support — Continuous Growth
          </h1>
          <p className="text-xl text-gray-700">
            Following Pack Discovery, this ongoing support stabilizes and optimizes your
            Personal Branding over time.
          </p>
        </motion.div>
      </Section>

      {/* Overview */}
      <Section background="gray">
        <div className="max-w-4xl mx-auto">
          <Card>
            <h2 className="text-2xl md:text-3xl font-bold text-primary mb-6">
              Objectives
            </h2>
            <ul className="space-y-3">
              <li className="flex items-start">
                <span className="text-accent mr-3 mt-1">•</span>
                <span className="text-gray-700">
                  Stabilize & consolidate your communication via monthly analysis
                </span>
              </li>
              <li className="flex items-start">
                <span className="text-accent mr-3 mt-1">•</span>
                <span className="text-gray-700">
                  Adjust & optimize based on results and emerging opportunities
                </span>
              </li>
              <li className="flex items-start">
                <span className="text-accent mr-3 mt-1">•</span>
                <span className="text-gray-700">
                  Continuously align with your personality, style, and positioning
                </span>
              </li>
            </ul>
            <p className="mt-6 text-gray-700 font-semibold">
              We recommend a minimum commitment of 6 months for lasting results.
            </p>
          </Card>
        </div>
      </Section>

      {/* Options */}
      <Section background="white">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
            Choose Your Path
          </h2>
          <p className="text-xl text-gray-700">
            Three options to match your needs and involvement level
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {options.map((option, index) => (
            <motion.div
              key={option.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="h-full"
            >
              <Card hover className="h-full flex flex-col">
                <div className="mb-4">
                  <Badge variant="accent">{option.badge}</Badge>
                </div>
                <option.icon className="w-10 h-10 text-accent mb-3" />
                <h3 className="text-xl font-bold text-primary mb-2">{option.title}</h3>
                <p className="text-gray-600 mb-4 text-sm italic">{option.subtitle}</p>

                <div className="flex-grow mb-6">
                  <ul className="space-y-2">
                    {option.features.map((feature) => (
                      <li key={feature} className="flex items-start text-sm">
                        <span className="text-accent mr-2 mt-1">✓</span>
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-t pt-4 mt-auto">
                  <p className="text-gray-600 text-sm italic">
                    {option.ideal}
                  </p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* CTA */}
      <Section background="gray">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6">
            Ready to Build Consistent Momentum?
          </h2>
          <p className="text-xl text-gray-700 mb-8">
            Let&apos;s discuss which option aligns best with your goals and schedule.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href="/contact" variant="primary" size="lg">
              Book a Call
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
