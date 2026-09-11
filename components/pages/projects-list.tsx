'use client';

import { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { 
  ArrowRight, 
  Search, 
  Sparkles, 
  ExternalLink, 
  Cpu, 
  Kanban, 
  Activity, 
  Wrench, 
  GraduationCap, 
  Trophy,
  ShieldCheck,
  Zap
} from 'lucide-react';
import { Project } from '@/lib/projects-data';

interface ProjectsListProps {
  initialProjects: Project[];
}

export function ProjectsList({ initialProjects }: ProjectsListProps) {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeWorkflowStep, setActiveWorkflowStep] = useState(0);

  // Dynamic step animation for ProcureAI mockup
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveWorkflowStep((prev) => (prev + 1) % 4);
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  // Categories extracted dynamically from projects
  const categories = useMemo(() => {
    return ['All', ...Array.from(new Set(initialProjects.map((p) => p.type)))];
  }, [initialProjects]);

  // Filter projects based on category and search query
  const filteredProjects = useMemo(() => {
    return initialProjects.filter((project) => {
      const matchesCategory =
        selectedCategory === 'All' || project.type === selectedCategory;
      const matchesSearch =
        project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()));

      return matchesCategory && matchesSearch;
    });
  }, [initialProjects, selectedCategory, searchQuery]);

  // Render a beautiful interactive CSS mockup for each project card
  const renderProjectMockup = (slug: string) => {
    switch (slug) {
      case 'mend-x':
        return (
          <div className="w-full h-36 bg-foreground/[0.03] border border-cyan-500/20 rounded-lg overflow-hidden flex flex-col justify-between p-3.5 font-mono text-[9px] relative group-hover:border-cyan-500/40 transition-colors">
            {/* Top Bar simulating Edge Telemetry */}
            <div className="flex items-center justify-between border-b border-foreground/5 pb-2 text-muted-foreground">
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
                <span className="font-semibold text-foreground tracking-tight">MEND - X // INDUSTRIAL RAG</span>
              </div>
              <div className="flex items-center gap-1 bg-cyan-500/10 text-cyan-400 px-1.5 py-0.5 rounded border border-cyan-500/20 text-[8px]">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
                <span>NORD: &lt;350ms</span>
              </div>
            </div>

            {/* 3-Tier Architecture Display */}
            <div className="grid grid-cols-3 gap-1.5 my-auto">
              <div className="bg-blue-500/10 border border-blue-500/20 rounded p-1.5 flex flex-col items-center text-center">
                <span className="text-[8px] font-bold text-blue-400">🔵 NORD</span>
                <span className="text-[7px] text-muted-foreground mt-0.5">Edge &lt;350ms</span>
              </div>
              <div className="bg-amber-500/10 border border-amber-500/20 rounded p-1.5 flex flex-col items-center text-center">
                <span className="text-[8px] font-bold text-amber-400">🟠 FORGE</span>
                <span className="text-[7px] text-muted-foreground mt-0.5">Groq LPU 1.8s</span>
              </div>
              <div className="bg-red-500/10 border border-red-500/20 rounded p-1.5 flex flex-col items-center text-center">
                <span className="text-[8px] font-bold text-red-400">🔴 APEX</span>
                <span className="text-[7px] text-muted-foreground mt-0.5">Deep LOTO 3.2s</span>
              </div>
            </div>

            {/* Deterministic Safety Gate Status */}
            <div className="flex items-center justify-between pt-1.5 border-t border-foreground/5 text-[8px]">
              <span className="text-emerald-400 font-semibold flex items-center gap-1">
                <Zap className="w-2.5 h-2.5 text-emerald-400" />
                Gate &gt;= 0.75 (0.94 Confirmed)
              </span>
              <span className="text-muted-foreground font-mono">SINAMICS G120 · p.142</span>
            </div>
          </div>
        );

      case 'procure-ai':
        return (
          <div className="w-full h-36 bg-foreground/[0.03] border border-foreground/5 rounded-lg overflow-hidden flex flex-col justify-between p-4 font-mono text-[10px] relative">
            <div className="absolute top-2 right-2 flex items-center gap-1.5 bg-green-500/10 text-green-400 px-2 py-0.5 rounded-full border border-green-500/20">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
              <span>Live Engine</span>
            </div>
            
            <div className="flex items-center gap-2 mb-2 border-b border-foreground/5 pb-2 text-[9px] text-muted-foreground">
              <Cpu className="w-3.5 h-3.5 text-primary" />
              <span>ProcureAI Multi-Agent Workflow</span>
            </div>

            {/* Agent workflow graph */}
            <div className="grid grid-cols-4 gap-1 items-center my-auto">
              {[
                { name: 'Extract', color: 'from-blue-500 to-indigo-600' },
                { name: 'Research', color: 'from-indigo-500 to-purple-600' },
                { name: 'Audit', color: 'from-purple-500 to-pink-600' },
                { name: 'Approve', color: 'from-emerald-500 to-teal-600' }
              ].map((step, idx) => (
                <div key={idx} className="flex flex-col items-center gap-1">
                  <div className={`w-full py-1.5 rounded text-center transition-all duration-500 text-white font-medium ${
                    activeWorkflowStep === idx 
                      ? `bg-gradient-to-r ${step.color} shadow-lg shadow-primary/20 scale-105 border border-white/20` 
                      : 'bg-foreground/5 text-muted-foreground border border-foreground/5'
                  }`}>
                    {step.name}
                  </div>
                  {idx < 3 && (
                    <div className="h-0.5 w-full bg-foreground/10 absolute -z-10" />
                  )}
                </div>
              ))}
            </div>

            <div className="text-[9px] text-muted-foreground flex justify-between mt-2 pt-2 border-t border-foreground/5">
              <span>Status: {activeWorkflowStep === 0 ? 'Parsing raw requirements...' : activeWorkflowStep === 1 ? 'Researching web catalogs...' : activeWorkflowStep === 2 ? 'Verifying department budget...' : 'Coordinating manual approvals...'}</span>
            </div>
          </div>
        );

      case 'chronos-workflow':
        return (
          <div className="w-full h-36 bg-foreground/[0.03] border border-foreground/5 rounded-lg overflow-hidden flex flex-col p-3 font-mono text-[9px]">
            {/* Top Bar simulating App Header */}
            <div className="flex items-center justify-between mb-3 border-b border-foreground/5 pb-1.5 text-muted-foreground">
              <div className="flex items-center gap-1.5">
                <Kanban className="w-3.5 h-3.5 text-primary" />
                <span className="font-semibold text-foreground">Chronos Workspace</span>
              </div>
              <span className="text-emerald-400">⚡ 12 active leads</span>
            </div>

            {/* Kanban Columns */}
            <div className="grid grid-cols-3 gap-2 flex-1">
              {/* Column 1 */}
              <div className="bg-foreground/[0.02] border border-foreground/5 p-1 rounded flex flex-col gap-1.5">
                <span className="text-[8px] uppercase tracking-wider text-muted-foreground">To Do</span>
                <div className="bg-background border border-foreground/10 p-1.5 rounded shadow-sm text-[8px] text-muted-foreground">
                  File Attachment Fix
                </div>
              </div>
              {/* Column 2 */}
              <div className="bg-foreground/[0.02] border border-foreground/5 p-1 rounded flex flex-col gap-1.5">
                <span className="text-[8px] uppercase tracking-wider text-muted-foreground">Doing</span>
                <div className="bg-gradient-to-r from-blue-500/10 to-indigo-500/10 border border-blue-500/20 p-1.5 rounded shadow-sm text-[8px] text-foreground font-medium relative overflow-hidden">
                  <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-blue-500" />
                  n8n Webhook
                </div>
              </div>
              {/* Column 3 */}
              <div className="bg-foreground/[0.02] border border-foreground/5 p-1 rounded flex flex-col gap-1.5">
                <span className="text-[8px] uppercase tracking-wider text-muted-foreground">Done</span>
                <div className="bg-background border border-foreground/5 p-1.5 rounded text-[8px] text-muted-foreground line-through opacity-50">
                  Sprint Planning
                </div>
              </div>
            </div>
          </div>
        );

      case 'aperio':
        return (
          <div className="w-full h-36 bg-foreground/[0.03] border border-foreground/5 rounded-lg overflow-hidden flex items-center justify-between p-4 font-mono text-[10px]">
            {/* Left side circular progress chart */}
            <div className="flex flex-col items-center gap-1.5 w-1/3">
              <div className="relative w-16 h-16 rounded-full border-4 border-foreground/5 border-t-emerald-500 flex items-center justify-center animate-spin-slow">
                <span className="font-semibold text-foreground text-xs">98%</span>
              </div>
              <span className="text-[8px] text-muted-foreground uppercase text-center font-semibold">ESG Rating</span>
            </div>

            {/* Right side active logs */}
            <div className="w-2/3 pl-4 flex flex-col gap-2 justify-center border-l border-foreground/5 h-full">
              <div className="flex items-center gap-2">
                <Activity className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
                <span className="font-semibold text-foreground">TraceFlow Blockchain</span>
              </div>
              <div className="space-y-1.5">
                <div className="flex justify-between text-[8px] text-muted-foreground border-b border-foreground/5 pb-1">
                  <span>Batch: #BATT-889</span>
                  <span className="text-emerald-400">VERIFIED</span>
                </div>
                <div className="flex justify-between text-[8px] text-muted-foreground">
                  <span>Recycler ID: 228x</span>
                  <span>Carbon: -12.4t</span>
                </div>
              </div>
            </div>
          </div>
        );

      case 'toolshelf':
        return (
          <div className="w-full h-36 bg-foreground/[0.03] border border-foreground/5 rounded-lg overflow-hidden flex flex-col justify-between p-3.5 font-mono text-[9px]">
            {/* Search Box Mock */}
            <div className="relative w-full">
              <div className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3 h-3 text-muted-foreground flex items-center justify-center">
                <Search className="w-2.5 h-2.5" />
              </div>
              <div className="w-full bg-foreground/5 border border-foreground/10 rounded px-7 py-1 text-[8px] text-muted-foreground">
                Search 142 tools...
              </div>
            </div>

            <span className="text-[8px] text-muted-foreground uppercase tracking-widest mt-2 block font-semibold">Curated Developer Utilities</span>

            {/* Simulated Tool Tags Shelf */}
            <div className="grid grid-cols-2 gap-2 mt-2">
              <div className="bg-background border border-foreground/10 hover:border-accent/30 p-2 rounded flex items-center justify-between group/tool transition-colors">
                <div className="flex items-center gap-1.5">
                  <Wrench className="w-3 h-3 text-amber-500" />
                  <span className="font-medium text-foreground">JWT Debugger</span>
                </div>
                <span className="text-[7px] bg-foreground/5 px-1 py-0.2 rounded text-muted-foreground">Auth</span>
              </div>
              <div className="bg-background border border-foreground/10 hover:border-accent/30 p-2 rounded flex items-center justify-between group/tool transition-colors">
                <div className="flex items-center gap-1.5">
                  <Wrench className="w-3 h-3 text-indigo-500" />
                  <span className="font-medium text-foreground">Regex Live</span>
                </div>
                <span className="text-[7px] bg-foreground/5 px-1 py-0.2 rounded text-muted-foreground">Dev</span>
              </div>
            </div>
          </div>
        );

      case 'vcet-nsdc-portal':
        return (
          <div className="w-full h-36 bg-foreground/[0.03] border border-foreground/5 rounded-lg overflow-hidden flex flex-col justify-between p-4 font-mono text-[10px]">
            {/* Top header */}
            <div className="flex items-center justify-between border-b border-foreground/5 pb-2 text-[9px] text-muted-foreground">
              <div className="flex items-center gap-1.5">
                <GraduationCap className="w-4 h-4 text-indigo-400" />
                <span className="font-semibold text-foreground">NSDC Operations Hub</span>
              </div>
              <span className="bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 px-1.5 py-0.2 rounded">College chapter</span>
            </div>

            {/* Simulated registration card */}
            <div className="my-auto bg-background/50 border border-foreground/5 rounded p-2 flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-indigo-500/10 text-indigo-400 flex items-center justify-center font-sans font-bold">
                SP
              </div>
              <div className="flex-1 min-w-0 space-y-1">
                <div className="text-[9px] font-semibold truncate text-foreground">Suraj Phirke</div>
                <div className="text-[8px] text-muted-foreground truncate">Role: Administrator</div>
              </div>
              <div className="text-right">
                <span className="text-[8px] bg-green-500/10 text-green-400 border border-green-500/20 px-1.5 py-0.5 rounded font-semibold uppercase">Verified</span>
              </div>
            </div>
          </div>
        );

      case 'techblitz-2026':
        return (
          <div className="w-full h-36 bg-background border border-foreground/5 rounded-lg overflow-hidden flex flex-col justify-between p-3.5 font-mono text-[9px] relative group-hover:border-red-500/20 transition-colors">
            {/* Cyberpunk manga border */}
            <div className="absolute top-0 right-0 w-12 h-12 bg-red-600/10 border-l border-b border-red-500/20 flex items-center justify-center text-red-500 font-bold text-[8px] uppercase tracking-wider">
              Manga
            </div>

            <div className="flex items-center gap-1.5 border-b border-foreground/5 pb-1.5 text-muted-foreground">
              <Trophy className="w-3.5 h-3.5 text-red-500" />
              <span className="font-semibold text-red-500 uppercase tracking-widest">TechBlitz // 26</span>
            </div>

            {/* Simulated Leaderboard rankings */}
            <div className="my-auto space-y-1.5">
              <div className="flex items-center justify-between bg-red-500/5 border border-red-500/10 p-1.5 rounded">
                <div className="flex items-center gap-1.5">
                  <span className="font-bold text-red-500">#1</span>
                  <span className="text-foreground truncate font-semibold">Team Scythe</span>
                </div>
                <span className="font-bold text-red-500">98 / 100</span>
              </div>
              <div className="flex items-center justify-between bg-foreground/[0.02] border border-foreground/5 p-1.5 rounded">
                <div className="flex items-center gap-1.5">
                  <span className="text-muted-foreground">#2</span>
                  <span className="text-muted-foreground truncate">Team Cybernet</span>
                </div>
                <span className="text-muted-foreground">94 / 100</span>
              </div>
            </div>
          </div>
        );

      case 'hugs-and-mugs':
        return (
          <div className="w-full h-36 bg-amber-950/5 border border-amber-950/10 dark:border-amber-500/10 rounded-lg overflow-hidden flex flex-col justify-between p-3.5 font-mono text-[9px] relative transition-colors">
            <div className="flex items-center justify-between border-b border-foreground/5 pb-1.5 text-amber-900 dark:text-amber-200">
              <span className="font-semibold text-xs tracking-tight">Hugs & Mugs Café</span>
              <span className="text-[7px] bg-amber-500/10 text-amber-700 dark:text-amber-300 px-1 rounded">Open till 11 PM</span>
            </div>
            
            {/* Mock Café Menu Items */}
            <div className="my-auto space-y-1 text-amber-800 dark:text-amber-300">
              <div className="flex justify-between border-b border-foreground/5 pb-0.5">
                <span>☕ Artisan Espresso</span>
                <span className="font-semibold">₹180</span>
              </div>
              <div className="flex justify-between border-b border-foreground/5 pb-0.5">
                <span>🍕 Margherita Sourdough</span>
                <span className="font-semibold">₹320</span>
              </div>
            </div>

            <div className="bg-amber-900 text-amber-100 text-center py-1 rounded text-[8px] font-semibold tracking-wider uppercase dark:bg-amber-700">
              Online Ordering Active
            </div>
          </div>
        );

      case 'dhimahi-banquet':
        return (
          <div className="w-full h-36 bg-amber-500/[0.03] border border-amber-500/10 rounded-lg overflow-hidden flex flex-col justify-between p-3.5 font-mono text-[9px] relative transition-colors">
            {/* Elegant Header */}
            <div className="flex items-center justify-between border-b border-amber-500/15 pb-1.5 text-amber-600 dark:text-amber-400">
              <span className="font-serif font-bold text-xs tracking-wide">Dhimahi Venue</span>
              <span className="text-[8px] text-amber-500">★ 4.2 Rating</span>
            </div>

            {/* Simulated Venue Details */}
            <div className="my-auto space-y-1.5 text-muted-foreground">
              <div className="flex items-center justify-between text-[8px]">
                <span>Capacity:</span>
                <span className="font-bold text-foreground">Up to 500 Guests</span>
              </div>
              <div className="flex items-center justify-between text-[8px]">
                <span>Location:</span>
                <span className="text-foreground text-[8px]">Virar West, Mumbai</span>
              </div>
            </div>

            <div className="border border-amber-500/30 text-amber-500 text-center py-1 rounded text-[8px] font-semibold uppercase tracking-widest bg-amber-500/5">
              Book a Tour
            </div>
          </div>
        );

      default:
        return (
          <div className="w-full h-36 bg-foreground/5 rounded-lg flex items-center justify-center border border-foreground/5">
            <span className="text-xs text-muted-foreground font-mono">Mockup Preview</span>
          </div>
        );
    }
  };

  return (
    <section className="py-32 bg-background min-h-screen relative overflow-hidden">
      {/* Background gradients for premium styling */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full filter blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full filter blur-[150px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 lg:px-12 relative z-10">
        {/* Header Section */}
        <div className="mb-20 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-3 py-1 border border-foreground/10 rounded-full bg-foreground/5 mb-6">
            <Sparkles className="w-3.5 h-3.5 text-muted-foreground" />
            <span className="text-xs text-muted-foreground font-mono">Our Selected Engagements</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-display tracking-tight mb-6">
            Transformative <br />
            <span className="text-muted-foreground">Digital Products</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-xl leading-relaxed">
            A curated look at our selected client engagements. From high-performance enterprise dashboards to fast, offline-first mobile apps, we design and engineer with absolute depth.
          </p>
        </div>

        {/* Filter and Search Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-foreground/10 mb-12">
          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-5 py-2.5 rounded-full text-xs font-mono transition-all duration-300 ${
                  selectedCategory === category
                    ? 'bg-foreground text-background font-medium'
                    : 'bg-foreground/5 text-muted-foreground border border-foreground/10 hover:bg-foreground/10'
                }`}
              >
                {category === 'All' ? 'All Work' : `${category}s`}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative max-w-sm w-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search projects or tags..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-foreground/5 border border-foreground/10 rounded-full pl-11 pr-5 py-2.5 text-xs font-mono focus:outline-none focus:border-foreground/30 transition-all text-foreground placeholder:text-muted-foreground"
            />
          </div>
        </div>

        {/* Projects Grid */}
        {filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                onClick={(e) => {
                  const target = e.target as HTMLElement;
                  if (target.closest('.no-card-click')) {
                    return;
                  }
                  router.push(`/projects/${project.slug}`);
                }}
                className="group border border-foreground/10 p-6 hover:border-foreground/20 hover:bg-foreground/[0.01] transition-all duration-500 rounded-xl relative overflow-hidden flex flex-col justify-between gap-6 bg-background/30 backdrop-blur-sm cursor-pointer"
              >
                {/* Micro-animation hover background */}
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/[0.02] via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

                <div className="space-y-5">
                  {/* Visual mockup slot */}
                  {renderProjectMockup(project.slug)}

                  <div>
                    {/* Project Header */}
                    <div className="flex items-center justify-between gap-4 mb-3">
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded border border-foreground/5 text-muted-foreground bg-foreground/[0.01]">
                        {project.type}
                      </span>
                      <span className="text-xs font-mono text-muted-foreground">
                        {project.year}
                      </span>
                    </div>

                    {/* Project Title */}
                    <h3 className="text-xl font-semibold mb-2 group-hover:text-muted-foreground transition-colors duration-300">
                      {project.title}
                    </h3>

                    {/* Project Description */}
                    <p className="text-muted-foreground text-xs leading-relaxed mb-4 line-clamp-3">
                      {project.description}
                    </p>
                  </div>

                  {/* Project Tags */}
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.slice(0, 4).map((tag) => (
                      <span
                        key={tag}
                        className="text-[9px] font-mono px-2 py-0.5 border border-foreground/10 text-muted-foreground bg-foreground/[0.01] rounded"
                      >
                        {tag}
                      </span>
                    ))}
                    {project.tags.length > 4 && (
                      <span className="text-[9px] font-mono px-1.5 py-0.5 text-muted-foreground font-semibold">
                        +{project.tags.length - 4}
                      </span>
                    )}
                  </div>
                </div>

                {/* Direct Action Link Buttons */}
                <div className="pt-4 border-t border-foreground/5 space-y-3">
                  {/* Live Demo Link */}
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="no-card-click inline-flex items-center justify-center gap-1.5 bg-foreground text-background w-full py-2.5 rounded-lg text-[10px] font-mono font-bold hover:bg-foreground/90 transition-colors"
                  >
                    Live Demo
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>

                  {/* Case Study Detailed Link */}
                  <Link
                    href={`/projects/${project.slug}`}
                    className="flex items-center justify-between text-[10px] font-mono text-muted-foreground hover:text-foreground group/link transition-colors pt-1"
                  >
                    <span>Read Case Study</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/link:translate-x-1" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 border border-dashed border-foreground/10 rounded-lg">
            <p className="text-muted-foreground font-mono text-sm">
              No projects found matching &ldquo;{searchQuery}&rdquo;.
            </p>
          </div>
        )}

        {/* CTA Card */}
        <div className="mt-24 text-center py-16 border border-dashed border-foreground/10 rounded-lg bg-foreground/[0.01]">
          <h3 className="text-2xl font-medium mb-4">Have an ambitious project in mind?</h3>
          <p className="text-muted-foreground text-sm max-w-md mx-auto mb-8 leading-relaxed">
            Let&apos;s build something exceptional. Connect directly with our senior engineering team to discuss your goals.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-foreground text-background px-6 py-3 rounded-full text-xs font-mono font-medium hover:bg-foreground/90 transition-colors group"
          >
            Start a project
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
