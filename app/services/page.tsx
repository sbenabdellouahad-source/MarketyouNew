'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Compass, TrendingUp, Grid } from 'lucide-react';
import Section from '@/components/ui/Section';
import Container from '@/components/ui/Container';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';

const services = [
  {
    icon: Compass,
    badge: 'Start Here',
    badgeVariant: 'primary' as const,
    title: 'Pack Discovery',
    subtitle: 'Your Brand Foundation',
    description: 'The launch pad. Full audit, sharp positioning, killer strategy. Done For You or side-by-side coaching—your call.',
    href: '/services/pack-discovery',
  },
  {
    icon: TrendingUp,
    badge: 'Most Popular',
    badgeVariant: 'accent' as const,
    title: 'Monthly Support',
    subtitle: 'Continuous Growth',
    description: 'The engine. We create, manage, and optimize your content month after month. Momentum builds. Opportunities multiply.',
    href: '/services/monthly-support',
  },
  {
    icon: Grid,
    badge: 'Flexible',
    badgeVariant: 'success' as const,
    title: 'À La Carte',
    subtitle: 'Targeted Solutions',
    description: 'The precision strike. Executive photography. PR support. Whatever you need—without the commitment.',
    href: '/services/a-la-carte',
  },
];

export default function ServicesPage() {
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
            Choose Your Path to Visibility
          </h1>
          <p className="text-xl text-gray-700 mb-6">
            <strong>One size fits nobody.</strong> Pick the approach that matches your
            goals, timeline, and budget. All backed by results, not promises.
          </p>
          <p className="text-lg text-gray-600">
            Pro tip: 6+ months of monthly support = momentum that actually sticks.
          </p>
        </motion.div>
      </Section>

      {/* Service Cards */}
      <Section background="gray">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="h-full"
            >
              <Card hover className="h-full flex flex-col">
                <div className="mb-4">
                  <Badge variant={service.badgeVariant}>{service.badge}</Badge>
                </div>
                <service.icon className="w-12 h-12 text-accent mb-4" />
                <h2 className="text-2xl font-bold text-primary mb-2">{service.title}</h2>
                <h3 className="text-lg font-semibold text-gray-700 mb-3">{service.subtitle}</h3>
                <p className="text-gray-700 mb-6 flex-grow">{service.description}</p>
                <Button href={service.href} variant="secondary" className="w-full">
                  Learn More
                </Button>
              </Card>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* CTA */}
      <Section background="white">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6">
            Still Not Sure Where to Start?
          </h2>
          <p className="text-xl text-gray-700 mb-8">
            Book a strategy call. We&apos;ll map out the exact path that fits your goals.
            Zero pressure, 100% clarity.
          </p>
          <Button href="/contact" variant="primary" size="lg">
            Book Your Strategy Call
          </Button>
        </div>
      </Section>
    </>
  );
}
