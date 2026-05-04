'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';

const caseStudies = [
  {
    id: 1,
    title: "Investment Platform (Confidential)",
    category: "web",
    description: "Full-stack platform helping institutional clients manage complex investment workflows. Built with senior engineers only. NDA prevents public discussion.",
    metrics: { value: "2yr", label: "ongoing partnership" },
    tags: ["React", "Next.js", "PostgreSQL", "AWS"],
    image: "Portfolio case study showing modern SaaS interface design"
  },
  {
    id: 2,
    title: "Mobile Analytics App (Confidential)",
    category: "mobile",
    description: "Native iOS and Android app for real-time data analysis. Client chose us for technical depth and long-term reliability over quick solutions.",
    metrics: { value: "18mo", label: "active development" },
    tags: ["React Native", "TypeScript", "Firebase"],
    image: "Professional portfolio image of mobile application screens"
  },
  {
    id: 3,
    title: "B2B SaaS Dashboard (Confidential)",
    category: "web",
    description: "Enterprise dashboard handling complex workflows for a Series B company. Focused on performance and scalability from day one.",
    metrics: { value: "1.5yr", label: "live production" },
    tags: ["Next.js", "Node.js", "PostgreSQL"],
    image: "Portfolio image of real-time data visualization dashboard"
  },
  {
    id: 4,
    title: "Portfolio Soon",
    category: "saas",
    description: "We're building a portfolio section. Currently most clients are under NDA. Public examples coming as agreements allow.",
    metrics: { value: "Ask us", label: "about our work" },
    tags: ["Under NDA", "Contact for details"],
    image: "Corporate SaaS product interface portfolio showcase"
  },
  {
    id: 5,
    title: "Portfolio Coming",
    category: "web",
    description: "Our clients prefer confidentiality. We respect that. Drop us a line and we can discuss our experience in your specific domain.",
    metrics: { value: "10+", label: "active clients" },
    tags: ["Confidential partnerships"],
    image: "E-commerce product catalog with search functionality"
  },
  {
    id: 6,
    title: "More Details Available",
    category: "mobile",
    description: "Schedule a call with our founders. They can walk through specific projects and how we approach problems in your space.",
    metrics: { value: "Book now", label: "30 minute call" },
    tags: ["Founder discussion", "Custom deep-dives"],
    image: "Mobile fitness app with activity tracking interface"
  },
];

const categories = ["all", "web", "mobile", "saas"];

export function CaseStudies() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const filteredStudies = activeCategory === "all" 
    ? caseStudies 
    : caseStudies.filter(study => study.category === activeCategory);

  return (
    <section className="py-24 bg-background">
      <div className="max-w-6xl mx-auto px-6 lg:px-12">
        {/* Filters */}
        <div className={`mb-20 flex flex-wrap gap-3 transition-all duration-700 ${
          isVisible ? "opacity-100" : "opacity-0"
        }`}>
          {categories.map((category) => (
            <Button
              key={category}
              onClick={() => setActiveCategory(category)}
              variant={activeCategory === category ? "default" : "outline"}
              className={`capitalize rounded-full ${
                activeCategory === category
                  ? "bg-foreground text-background hover:bg-foreground/90"
                  : "border-foreground/20 text-foreground hover:bg-foreground/5"
              }`}
            >
              {category === "saas" ? "SaaS" : category}
            </Button>
          ))}
        </div>

        {/* Case Studies Coming Soon */}
        <div className="col-span-full text-center py-24">
          <p className="text-sm text-muted-foreground font-mono mb-4">04 — Selected work</p>
          <h2 className="text-3xl font-medium mb-6">Case studies coming soon.</h2>
          <p className="text-muted-foreground max-w-md mx-auto mb-8">
            We&apos;re documenting our first client projects. In the meantime, book a call to hear directly about our current work.
          </p>
          <a href="/contact" className="inline-flex items-center gap-2 border border-border px-5 py-2.5 rounded-full text-sm hover:bg-accent transition-colors">
            Book a call →
          </a>
        </div>
      </div>
    </section>
  );
}
