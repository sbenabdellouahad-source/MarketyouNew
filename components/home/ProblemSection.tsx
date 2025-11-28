'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Eye, Users, FileText, Briefcase } from 'lucide-react';
import Section from '../ui/Section';
import Card from '../ui/Card';

const problems = [
  {
    icon: Eye,
    title: "Invisible = Irrelevant",
    description: "Board members Google you. Investors stalk your LinkedIn. Partners check your presence. If they find nothing? Game over before you even start.",
  },
  {
    icon: Users,
    title: "Your Competitors Own Your Opportunities",
    description: "While you wait for referrals, they&apos;re closing deals that could&apos;ve been yours. Visibility wins—every single time.",
  },
  {
    icon: FileText,
    title: "Someone Else Is Writing Your Story",
    description: "No presence = no control. Your reputation is shaped by outdated articles, random photos, or worse—absolute silence.",
  },
  {
    icon: Briefcase,
    title: "You're Qualified. They Got The Call.",
    description: "That board seat. That keynote. That partnership. They didn&apos;t go to the best candidate. They went to the most visible one.",
  },
];

export default function ProblemSection() {
  return (
    <Section background="gray">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-6">
          Best-Kept Secret? More Like Best-Kept Invisible.
        </h2>
        <p className="text-xl text-gray-700 max-w-3xl mx-auto">
          <strong>You close deals. Lead teams. Deliver results.</strong><br />
          But when someone Googles your name before a meeting—crickets.
          That&apos;s costing you more than you think.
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
          &quot;Expertise without visibility is just an expensive hobby.&quot;
        </p>
      </div>
    </Section>
  );
}
