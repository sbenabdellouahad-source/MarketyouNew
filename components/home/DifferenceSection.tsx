'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Award, Shield, TrendingUp } from 'lucide-react';
import Section from '../ui/Section';
import Card from '../ui/Card';

const pillars = [
  {
    icon: Award,
    title: "Built for Executives",
    description: "We understand the corporate world. Your brand will be sophisticated, strategic, and aligned with your organization's expectations.",
    features: [
      "Board-ready positioning",
      "Corporate-appropriate content",
      "Stakeholder-aware messaging",
    ],
  },
  {
    icon: Shield,
    title: "Absolute Discretion",
    description: "Your privacy is paramount. We work behind the scenes with complete confidentiality. No case studies without explicit permission.",
    features: [
      "NDA-protected engagements",
      "Private strategy sessions",
      "Confidential results",
    ],
  },
  {
    icon: TrendingUp,
    title: "Results, Not Vanity",
    description: "We don't chase followers. We build influence that converts to business outcomes: deals, partnerships, career opportunities.",
    features: [
      "Revenue-focused strategy",
      "Measurable outcomes",
      "Quality over quantity",
    ],
  },
];

export default function DifferenceSection() {
  return (
    <Section background="white">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-6">
          We Make Leaders Visible. Intentionally. Strategically. Discreetly.
        </h2>
        <p className="text-xl text-gray-700 max-w-3xl mx-auto">
          MarketYou is the personal branding partner for executives who need results, not theory.
          We combine 20+ years of business strategy with deep digital expertise to position you
          where opportunities find you.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {pillars.map((pillar, index) => (
          <motion.div
            key={pillar.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
          >
            <Card className="h-full">
              <pillar.icon className="w-12 h-12 text-accent mb-4" />
              <h3 className="text-2xl font-bold text-primary mb-3">{pillar.title}</h3>
              <p className="text-gray-700 mb-4">{pillar.description}</p>
              <ul className="space-y-2">
                {pillar.features.map((feature) => (
                  <li key={feature} className="flex items-start">
                    <span className="text-accent mr-2">•</span>
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
