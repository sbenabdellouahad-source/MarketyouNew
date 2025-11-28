'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Eye, Users, FileText, Briefcase } from 'lucide-react';
import Section from '../ui/Section';
import Card from '../ui/Card';

const problems = [
  {
    icon: Eye,
    title: "You're Invisible",
    description: "Board members, investors, and partners research you online. An empty or outdated profile costs you credibility before you walk in the room.",
  },
  {
    icon: Users,
    title: "Competitors Get the Calls",
    description: "While you wait for referrals, executives with visible brands get inbound opportunities—boards, speaking, partnerships.",
  },
  {
    icon: FileText,
    title: "Your Reputation Isn't Yours",
    description: "Without an intentional presence, your narrative is written by others—old news, random photos, or nothing at all.",
  },
  {
    icon: Briefcase,
    title: "Missed Strategic Opportunities",
    description: "The CEO role, the advisory position, the keynote invitation—they went to someone more visible, not more qualified.",
  },
];

export default function ProblemSection() {
  return (
    <Section background="gray">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-6">
          You&apos;re the Best-Kept Secret in Your Industry. That&apos;s the Problem.
        </h2>
        <p className="text-xl text-gray-700 max-w-3xl mx-auto">
          You close deals. You lead teams. You deliver results.<br />
          But when someone Googles your name before a meeting, what do they find?
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
        {problems.map((problem, index) => (
          <motion.div
            key={problem.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
          >
            <Card hover>
              <problem.icon className="w-12 h-12 text-accent mb-4" />
              <h3 className="text-2xl font-bold text-primary mb-3">{problem.title}</h3>
              <p className="text-gray-700">{problem.description}</p>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="text-center mt-12">
        <p className="text-xl font-semibold text-gray-800 italic">
          &quot;What&apos;s the point of being an expert if no one knows?&quot;
        </p>
      </div>
    </Section>
  );
}
