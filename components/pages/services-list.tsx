'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const services = [
  {
    number: "01",
    title: "Web Development",
    href: "/services/web-development",
    description: "Custom web applications built with React, Next.js, and modern frameworks. From responsive interfaces to complex distributed systems.",
    details: [
      "Single Page Applications",
      "Progressive Web Apps",
      "Full-Stack Platforms",
      "API Development",
      "Database Architecture",
      "Performance Optimization"
    ]
  },
  {
    number: "02",
    title: "Mobile Development",
    href: undefined as string | undefined,
    description: "Native iOS, Android, and cross-platform apps using React Native and native technologies. User-centric design meets powerful functionality.",
    details: [
      "Native iOS Apps",
      "Native Android Apps",
      "React Native Development",
      "Wearable Integration",
      "Push Notifications",
      "App Store Optimization"
    ]
  },
  {
    number: "03",
    title: "AI Integration",
    href: "/services/ai-integration",
    description: "Production RAG, agents, and automation with guardrails: citations, refusal behavior, and evals for real workflows.",
    details: [
      "LLM Integration (OpenAI, Anthropic)",
      "Deterministic RAG pipelines",
      "Multi-agent orchestration",
      "Natural Language Processing",
      "Eval harnesses & traceability",
      "Human-in-the-loop dashboards"
    ]
  },
  {
    number: "04",
    title: "Design & UX",
    href: undefined as string | undefined,
    description: "Strategic design that drives business outcomes. User research, design systems, and interfaces tied to conversion, not decoration.",
    details: [
      "User Research & Testing",
      "Wireframing & Prototyping",
      "Visual Design",
      "Design Systems",
      "Accessibility (WCAG)",
      "Interactive Prototypes"
    ]
  },
  {
    number: "05",
    title: "Digital Transformation",
    href: undefined as string | undefined,
    description: "Modernize legacy systems and unlock new possibilities. Cloud migration, API architecture, and platform modernization.",
    details: [
      "Legacy System Modernization",
      "Cloud Migration",
      "Microservices Architecture",
      "Infrastructure Setup",
      "DevOps & CI/CD",
      "Security & Compliance"
    ]
  },
  {
    number: "06",
    title: "Consultation & Strategy",
    href: undefined as string | undefined,
    description: "Expert guidance on technology choices, product roadmaps, and market positioning. Help you make informed decisions.",
    details: [
      "Technology Selection",
      "Product Strategy",
      "Architecture Planning",
      "Team Augmentation",
      "Code Reviews",
      "Technical Documentation"
    ]
  }
];

export function ServicesList() {
  const [isVisible, setIsVisible] = useState(false);
  const [expandedService, setExpandedService] = useState<number | null>(null);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="py-24 bg-background">
      <div className="max-w-6xl mx-auto px-6 lg:px-12">
        <div className="space-y-8">
          {services.map((service, index) => (
            <div
              key={service.number}
              className={`group transition-all duration-700 ${
                isVisible ? "opacity-100" : "opacity-0"
              }`}
              style={{ transitionDelay: `${index * 50}ms` }}
            >
              <button
                onClick={() => setExpandedService(expandedService === index ? null : index)}
                className="w-full text-left"
              >
                <div className="flex items-start gap-6 p-8 rounded-lg border border-foreground/10 hover:border-foreground/20 hover:bg-foreground/5 transition-all cursor-pointer">
                  <span className="text-4xl font-display text-muted-foreground group-hover:text-foreground transition-colors min-w-fit">
                    {service.number}
                  </span>
                  
                  <div className="flex-1 min-w-0">
                    <h3 className="text-2xl font-display text-foreground mb-2 group-hover:text-foreground/80 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  <ArrowRight className={`w-5 h-5 text-muted-foreground group-hover:text-foreground transition-all mt-1 min-w-fit ${
                    expandedService === index ? 'rotate-90' : ''
                  }`} />
                </div>
              </button>

              {/* Expanded details */}
              {expandedService === index && (
                <div className="mt-4 p-6 rounded-lg bg-foreground/5 border border-foreground/10 animate-in fade-in">
                  <h4 className="text-sm font-mono text-muted-foreground uppercase tracking-wider mb-4">
                    Core Capabilities
                  </h4>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {service.details.map((detail) => (
                      <div
                        key={detail}
                        className="flex items-start gap-2"
                      >
                        <span className="text-foreground/40 mt-1">→</span>
                        <span className="text-sm text-foreground">{detail}</span>
                      </div>
                    ))}
                  </div>
                  {service.href && (
                    <Link
                      href={service.href}
                      className="inline-flex items-center gap-2 mt-6 text-sm font-medium text-foreground hover:text-foreground/70 transition-colors"
                    >
                      Open full service page
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
