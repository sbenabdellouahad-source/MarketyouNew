'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Crown, Building2, Rocket, Lightbulb } from 'lucide-react';
import Section from '../ui/Section';
import Card from '../ui/Card';

const audiences = [
  {
    icon: Crown,
    title: "C-Suite Executives",
    description: "CEOs, CFOs, COOs ready to amplify their leadership presence and attract board opportunities.",
  },
  {
    icon: Building2,
    title: "Corporate Leaders",
    description: "VPs and Directors positioning for the next level while building external credibility.",
  },
  {
    icon: Rocket,
    title: "Entrepreneurs & Founders",
    description: "Business owners who need to be the face of their company and attract investors and partners.",
  },
  {
    icon: Lightbulb,
    title: "Consultants & Advisors",
    description: "Experts building thought leadership to attract premium clients and speaking engagements.",
  },
];

const outcomes = [
  "Accelerate your career to the C-suite",
  "Attract investors, partners & clients",
  "Get invited to speak & advise",
  "Control your professional narrative",
];

export default function AudienceSection() {
  return (
    <Section background="gray">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-6">
          For Leaders Who Refuse to Be Overlooked
        </h2>
        <p className="text-xl text-gray-700 max-w-3xl mx-auto">
          If you&apos;ve achieved success through competence alone, imagine what happens
          when the right people finally see what you can do.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
        {audiences.map((audience, index) => (
          <motion.div
            key={audience.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
          >
            <Card hover>
              <audience.icon className="w-10 h-10 text-accent mb-3" />
              <h3 className="text-xl font-bold text-primary mb-2">{audience.title}</h3>
              <p className="text-gray-700">{audience.description}</p>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="bg-white rounded-lg shadow-md p-8 max-w-3xl mx-auto">
        <h3 className="text-2xl font-bold text-primary mb-6 text-center">
          Whatever brought you here, we help you:
        </h3>
        <ul className="space-y-3">
          {outcomes.map((outcome) => (
            <li key={outcome} className="flex items-center">
              <span className="text-accent text-2xl mr-3">•</span>
              <span className="text-lg text-gray-700">{outcome}</span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
