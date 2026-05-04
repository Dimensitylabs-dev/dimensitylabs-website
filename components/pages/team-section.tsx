'use client';

import { useEffect, useState } from 'react';

const teamMembers = [
  {
    name: "[Founder 1 Name]",
    role: "Founder & CEO",
    bio: "Built and shipped products at scale. Experienced in product strategy, architecture decisions, and what actually matters to users.",
    specialty: "Product & Strategy"
  },
  {
    name: "[Founder 2 Name]",
    role: "Founder & CTO",
    bio: "Full-stack engineer. Deep expertise in scalable architecture, database design, and shipping products that don't break.",
    specialty: "Engineering & Backend"
  },
  {
    name: "[Senior Engineer Name]",
    role: "Senior Full-Stack Engineer",
    bio: "10+ years experience. Works across frontend, backend, and infrastructure. No BS approach to code quality.",
    specialty: "Full-Stack Development"
  },
  {
    name: "[Design Lead Name]",
    role: "Lead Designer",
    bio: "Focuses on product thinking before pixels. Ensures every design decision serves user and business goals.",
    specialty: "Product Design"
  },
  {
    name: "[Senior Engineer Name]",
    role: "Senior Frontend Engineer",
    bio: "React and Next.js specialist. Obsessed with performance, accessibility, and code that's actually maintainable.",
    specialty: "Frontend & Performance"
  },
  {
    name: "[Mobile Engineer Name]",
    role: "Mobile Engineer",
    bio: "Builds iOS and Android apps that work reliably. Experience shipping to production with millions of users.",
    specialty: "Mobile Development"
  },
  {
    name: "[Operations Name]",
    role: "Operations & Growth",
    bio: "Handles projects, clients, and making sure everything runs smoothly. The glue that holds us together.",
    specialty: "Operations"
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
              Just the senior team
            </h2>
            <p className="text-xl text-muted-foreground mt-6">
              No juniors. No middle-layers. Everyone who works on your project is someone whose work you&apos;d recognize.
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
