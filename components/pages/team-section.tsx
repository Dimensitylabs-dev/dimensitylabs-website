'use client';

import { useEffect, useState } from 'react';

const teamMembers = [
  {
    name: "Alex Thompson",
    role: "CEO & Co-founder",
    bio: "Product visionary with 10+ years building digital products. Previously led engineering at Vercel.",
    specialty: "Product Strategy"
  },
  {
    name: "Maya Patel",
    role: "CTO & Co-founder",
    bio: "Full-stack engineer obsessed with scalability and developer experience. Built infrastructure for 500k+ users.",
    specialty: "Engineering"
  },
  {
    name: "James Chen",
    role: "Creative Director & Co-founder",
    bio: "Award-winning designer with a background in brand strategy. Believes design is about solving problems.",
    specialty: "Design & UX"
  },
  {
    name: "Sarah Johnson",
    role: "Senior Frontend Engineer",
    bio: "React specialist with deep knowledge of modern web architecture. Passionate about performance and accessibility.",
    specialty: "Frontend"
  },
  {
    name: "Marcus Rodriguez",
    role: "Senior Backend Engineer",
    bio: "Database expert and systems designer. Loves building APIs that developers enjoy using.",
    specialty: "Backend"
  },
  {
    name: "Emma Wilson",
    role: "Product Designer",
    bio: "User-centered designer focused on creating intuitive interfaces. Conducts extensive user research for every project.",
    specialty: "UI/UX Design"
  },
  {
    name: "David Kim",
    role: "Mobile Engineer",
    bio: "React Native and Swift specialist. Built native apps with millions of downloads.",
    specialty: "Mobile Development"
  },
  {
    name: "Jessica Lee",
    role: "AI/ML Engineer",
    bio: "Machine learning expert specializing in LLM integration and custom AI solutions.",
    specialty: "AI Integration"
  },
  {
    name: "Tom Brady",
    role: "QA & DevOps",
    bio: "Ensures quality across all projects. Infrastructure expert building reliable systems.",
    specialty: "QA & DevOps"
  },
  {
    name: "Nina Gupta",
    role: "Project Manager",
    bio: "Keeps projects on track and teams communicating. Passionate about client success.",
    specialty: "Project Management"
  },
  {
    name: "Lucas Santos",
    role: "Frontend Engineer",
    bio: "Talented developer specializing in interactive experiences and animation.",
    specialty: "Frontend"
  },
  {
    name: "Ava Martinez",
    role: "UX Researcher",
    bio: "Conducts user research and usability testing. Data-driven approach to design decisions.",
    specialty: "Research"
  }
];

export function TeamSection() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="py-24 bg-background">
      <div className="max-w-6xl mx-auto px-6 lg:px-12">
        <div className="space-y-16">
          {/* Heading */}
          <div className={`max-w-2xl transition-all duration-1000 ${
            isVisible ? "opacity-100" : "opacity-0"
          }`}>
            <h2 className="text-5xl md:text-6xl font-display leading-tight">
              The team
            </h2>
            <p className="text-xl text-muted-foreground mt-6">
              35+ talented individuals passionate about building exceptional digital products.
            </p>
          </div>

          {/* Team grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <div
                key={member.name}
                className={`group transition-all duration-700 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${index * 50}ms` }}
              >
                <div className="p-6 rounded-lg border border-foreground/10 hover:border-foreground/20 hover:bg-foreground/5 transition-all h-full flex flex-col">
                  {/* Avatar placeholder */}
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-foreground/20 to-foreground/10 mb-6 group-hover:from-foreground/30 group-hover:to-foreground/15 transition-colors" />
                  
                  {/* Content */}
                  <div className="flex-1">
                    <h3 className="text-lg font-display text-foreground mb-1">
                      {member.name}
                    </h3>
                    <p className="text-sm font-mono text-muted-foreground/70 mb-4">
                      {member.role}
                    </p>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                      {member.bio}
                    </p>
                  </div>

                  {/* Specialty badge */}
                  <div className="pt-4 border-t border-foreground/10">
                    <span className="text-xs font-mono text-muted-foreground/50 uppercase tracking-widest">
                      {member.specialty}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
