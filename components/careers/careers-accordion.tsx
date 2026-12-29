'use client';

import React from 'react';
import { 
  Briefcase, 
  MapPin, 
  ArrowRight, 
  CheckCircle2, 
  Sparkles, 
  GraduationCap, 
  Layers, 
  Code2, 
  ChevronDown 
} from 'lucide-react';
import * as AccordionPrimitive from '@radix-ui/react-accordion';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { CareerPosition, careerPositions } from '@/lib/careers-data';

interface CareersAccordionProps {
  onSelectPosition: (positionTitle: string) => void;
}

export function CareersAccordion({ onSelectPosition }: CareersAccordionProps) {
  const [openItem, setOpenItem] = React.useState<string | undefined>(careerPositions[0]?.id);

  const handleApplyClick = (position: CareerPosition) => {
    onSelectPosition(position.title);
    const formElement = document.getElementById('apply-form');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="open-positions" className="py-24 sm:py-32 bg-background relative scroll-mt-12">
      <div className="max-w-5xl mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-foreground/[0.05] border border-foreground/10 text-xs font-mono text-muted-foreground">
            <Briefcase className="w-3.5 h-3.5 text-foreground/70" />
            <span>{careerPositions.length ? `Opportunities (${careerPositions.length})` : 'No openings right now'}</span>
          </div>

          <h2 className="text-4xl sm:text-5xl md:text-6xl font-display tracking-tight text-foreground">
            Open Opportunities
          </h2>

          {careerPositions.length > 0 && (
            <p className="text-muted-foreground text-base sm:text-lg leading-relaxed">
              Explore our current internship opportunities and find the role that matches
              your skills, interests, and career goals.
            </p>
          )}
        </div>

        {careerPositions.length === 0 && (
          <div className="fx-card max-w-2xl mx-auto text-center rounded-3xl border border-foreground/10 bg-foreground/[0.02] p-10 sm:p-14 space-y-4">
            <div className="w-14 h-14 rounded-full bg-foreground/[0.05] border border-foreground/10 mx-auto flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-foreground/70" />
            </div>
            <h3 className="text-3xl sm:text-4xl font-display text-foreground">Thank you for your interest.</h3>
            <p className="text-muted-foreground text-base sm:text-lg leading-relaxed">
              There are no open roles at Dimensity Labs right now. New openings will be posted
              here, so please check back soon.
            </p>
          </div>
        )}

        {/* Accordion Component */}
        <AccordionPrimitive.Root
          type="single"
          collapsible
          value={openItem}
          onValueChange={setOpenItem}
          className="space-y-4"
        >
          {careerPositions.map((position) => (
            <AccordionPrimitive.Item
              key={position.id}
              value={position.id}
              className="fx-card group border border-foreground/10 hover:border-foreground/20 rounded-2xl transition-all duration-300 bg-foreground/[0.015] hover:bg-foreground/[0.03] overflow-hidden data-[state=open]:border-foreground/30 data-[state=open]:bg-foreground/[0.025] shadow-xs"
            >
              <AccordionPrimitive.Header className="flex w-full">
                <AccordionPrimitive.Trigger className="w-full text-left p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-colors outline-none focus-visible:ring-2 focus-visible:ring-foreground/20 group/btn">
                  {/* Left info */}
                  <div className="flex items-start sm:items-center gap-4 sm:gap-6">
                    <span className="font-mono text-xs sm:text-sm text-muted-foreground/60 w-6 pt-1 sm:pt-0 shrink-0 font-medium">
                      {position.number}
                    </span>

                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-xl sm:text-2xl font-display text-foreground group-hover/btn:text-foreground/90 transition-colors">
                          {position.title}
                        </h3>
                      </div>

                      {/* Meta badges: Category, Location, Internship */}
                      <div className="flex flex-wrap items-center gap-2 pt-1 text-xs text-muted-foreground">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-foreground/[0.06] text-foreground/80 font-medium border border-foreground/10">
                          <Layers className="w-3 h-3 text-muted-foreground" />
                          {position.department}
                        </span>

                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-foreground/[0.04] text-muted-foreground font-mono border border-foreground/5">
                          <MapPin className="w-3 h-3" />
                          {position.location}
                        </span>

                        <Badge 
                          variant="outline" 
                          className="bg-emerald-500/10 text-emerald-400 border-emerald-500/20 text-[11px] font-mono tracking-wide font-normal"
                        >
                          {position.badge}
                        </Badge>
                      </div>
                    </div>
                  </div>

                  {/* Expand icon */}
                  <div className="self-end sm:self-center shrink-0">
                    <div className="w-9 h-9 rounded-full border border-foreground/10 flex items-center justify-center text-muted-foreground group-data-[state=open]:rotate-180 group-data-[state=open]:bg-foreground/10 group-data-[state=open]:text-foreground transition-all duration-300">
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </div>
                </AccordionPrimitive.Trigger>
              </AccordionPrimitive.Header>

              <AccordionPrimitive.Content className="data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down overflow-hidden text-sm">
                <div className="px-6 pb-8 sm:px-8 sm:pb-8 pt-2 border-t border-foreground/5 space-y-8">
                  {/* Grid details */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-4">
                    
                    {/* Main left column: About, What You'll Work On, What You'll Learn */}
                    <div className="lg:col-span-7 space-y-6">
                      {/* About the Role */}
                      <div className="space-y-2">
                        <h4 className="text-xs font-mono uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-foreground/60" />
                          About the Role
                        </h4>
                        <p className="text-foreground/90 text-base leading-relaxed">
                          {position.aboutRole}
                        </p>
                      </div>

                      {/* What You'll Work On */}
                      <div className="space-y-3 pt-2">
                        <h4 className="text-xs font-mono uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                          <Code2 className="w-3.5 h-3.5" />
                          What You&apos;ll Work On
                        </h4>
                        <ul className="space-y-2">
                          {position.responsibilities.map((resp, i) => (
                            <li key={i} className="flex items-start gap-2.5 text-foreground/80 leading-snug text-sm">
                              <CheckCircle2 className="w-4 h-4 text-emerald-400/80 mt-0.5 shrink-0" />
                              <span>{resp}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* What You'll Learn */}
                      <div className="space-y-3 pt-2">
                        <h4 className="text-xs font-mono uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                          <GraduationCap className="w-3.5 h-3.5" />
                          What You&apos;ll Learn
                        </h4>
                        <ul className="space-y-2">
                          {position.whatYoullLearn.map((learn, i) => (
                            <li key={i} className="flex items-start gap-2.5 text-foreground/80 leading-snug text-sm">
                              <span className="w-1.5 h-1.5 rounded-full bg-foreground/40 mt-1.5 shrink-0" />
                              <span>{learn}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Right column: We're Looking For, Good to Have */}
                    <div className="lg:col-span-5 space-y-6 lg:border-l lg:border-foreground/10 lg:pl-8">
                      {/* We're Looking For */}
                      <div className="space-y-2">
                        <h4 className="text-xs font-mono uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                          <Sparkles className="w-3.5 h-3.5" />
                          We&apos;re Looking For
                        </h4>
                        <p className="text-foreground/80 text-sm leading-relaxed bg-foreground/[0.03] p-4 rounded-xl border border-foreground/5">
                          {position.requirements}
                        </p>
                      </div>

                      {/* Good to Have */}
                      <div className="space-y-2.5">
                        <h4 className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                          Good to Have
                        </h4>
                        <div className="flex flex-wrap gap-1.5">
                          {position.goodToHave.map((item, i) => (
                            <span
                              key={i}
                              className="px-2.5 py-1 text-xs rounded-md bg-foreground/[0.05] border border-foreground/10 text-foreground/80 font-mono"
                            >
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                  </div>

                  {/* Apply CTA Bar inside Accordion */}
                  <div className="pt-6 border-t border-foreground/10 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className="text-xs text-muted-foreground font-mono">
                      Location: {position.location} &bull; Type: {position.type}
                    </p>

                    <Button
                      onClick={() => handleApplyClick(position)}
                      className="w-full sm:w-auto rounded-full bg-foreground text-background hover:bg-foreground/90 font-medium px-6 h-10 text-sm flex items-center gap-2 group/apply transition-all hover:gap-3"
                    >
                      <span>Apply for this Role</span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover/apply:translate-x-0.5" />
                    </Button>
                  </div>
                </div>
              </AccordionPrimitive.Content>
            </AccordionPrimitive.Item>
          ))}
        </AccordionPrimitive.Root>
      </div>
    </section>
  );
}
