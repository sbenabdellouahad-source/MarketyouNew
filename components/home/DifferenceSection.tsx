'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Award, Shield, TrendingUp } from 'lucide-react';
import Section from '../ui/Section';
import Card from '../ui/Card';

const pillars = [
  {
    icon: Award,
    title: "Executive-Grade Only",
    description: "No generic influencer BS. We speak C-suite. Your brand will be polished, strategic, and powerful enough to impress the boardroom.",
    features: [
      "Board-ready positioning",
      "Corporate-grade content",
      "Stakeholder-proof messaging",
    ],
  },
  {
    icon: Shield,
    title: "Fort Knox Discretion",
    description: "Your secrets stay secret. We operate in stealth mode with iron-clad NDAs. No testimonials, no case studies, no questions asked.",
    features: [
      "NDA-protected engagements",
      "100% confidential sessions",
      "Zero public attribution",
    ],
  },
  {
    icon: TrendingUp,
    title: "Revenue, Not Vanity Metrics",
    description: "Follower counts mean nothing. We build influence that converts to cold, hard results: deals closed, doors opened, opportunities multiplied.",
    features: [
      "ROI-focused strategy",
      "Measurable business impact",
      "Quality beats quantity, always",
    ],
  },
];

export default function DifferenceSection() {
  return (
    <Section background="white">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-6">
          Stop Being the Best-Kept Secret. Start Being Sought After.
        </h2>
        <p className="text-xl text-gray-700 max-w-3xl mx-auto">
          <strong>MarketYou = Results, Not Fluff.</strong><br />
          20+ years of business strategy meets cutting-edge digital expertise.
          We position you where opportunities hunt you down—not the other way around.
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
