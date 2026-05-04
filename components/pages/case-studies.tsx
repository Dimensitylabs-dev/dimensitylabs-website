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

        {/* Case Studies Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredStudies.map((study, index) => (
            <div
              key={study.id}
              className={`group cursor-pointer transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <a href="#" className="block">
                {/* Image placeholder */}
                <div className="relative overflow-hidden rounded-lg bg-foreground/5 aspect-video mb-6 group-hover:bg-foreground/10 transition-colors">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center text-muted-foreground/50 px-4">
                      <p className="text-sm font-mono">{study.image}</p>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="space-y-3">
                  <h3 className="text-2xl font-display text-foreground group-hover:text-foreground/80 transition-colors">
                    {study.title}
                  </h3>
                  
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {study.description}
                  </p>

                  {/* Metrics */}
                  <div className="flex items-center gap-2 pt-2">
                    <span className="text-lg font-semibold text-foreground">{study.metrics.value}</span>
                    <span className="text-sm text-muted-foreground">{study.metrics.label}</span>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 pt-4">
                    {study.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-full bg-foreground/5 text-xs text-muted-foreground border border-foreground/10"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
