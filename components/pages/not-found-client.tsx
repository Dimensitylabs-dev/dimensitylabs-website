'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { 
  Home, 
  ArrowRight, 
  Sparkles, 
  Terminal, 
  Compass, 
  Radio, 
  RotateCcw, 
  Shuffle, 
  Copy, 
  Check, 
  Activity, 
  Cpu, 
  Layers, 
  CornerDownLeft,
  ExternalLink
} from 'lucide-react';
import { Navigation } from '@/components/landing/navigation';
import { FooterSection } from '@/components/landing/footer-section';
import { Button } from '@/components/ui/button';

// Particle system for interactive dimensional warp canvas
interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  baseAlpha: number;
  color: string;
}

const SECTORS = [
  { name: 'Projects & Work', path: '/projects', desc: 'Case studies, telemetry & live builds', icon: Layers },
  { name: 'Capabilities', path: '/services', desc: 'Full-stack, AI integration & systems', icon: Cpu },
  { name: 'Studio Story', path: '/about', desc: 'Our ethos, senior team & genesis', icon: Compass },
  { name: 'Pricing & Tiers', path: '/pricing', desc: 'Transparent investment models', icon: Activity },
  { name: 'Careers', path: '/careers', desc: 'Engineering & design positions', icon: Radio },
  { name: 'Direct Dispatch', path: '/contact', desc: 'Book a call with engineering leads', icon: ArrowRight },
];

export function NotFoundClient() {
  const router = useRouter();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  // Mouse telemetry state
  const [mousePos, setMousePos] = useState({ x: 0, y: 0, normX: 0, normY: 0 });
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [isPulsing, setIsPulsing] = useState(false);
  const [copiedLog, setCopiedLog] = useState(false);
  const [activeTab, setActiveTab] = useState<'terminal' | 'sectors'>('terminal');
  const [pulseCount, setPulseCount] = useState(0);

  // Dynamic terminal logs
  const [terminalLogs, setTerminalLogs] = useState<string[]>([
    'INIT_KERNEL: Loading Dimensity multi-dimensional route registry...',
    'SECTOR_SCAN: Querying path at current vector coordinates...',
    '[!] ANOMALY_DETECTED: Error code 404 — Coordinate outside known space-time.',
    'DIAGNOSTIC: Quantum reality anchor uncoupled from active manifold.',
    'RECOMMENDATION: Initiate warp to primary nexus (/) or calibrate trajectory.',
  ]);

  // Handle mouse move for parallax & telemetry
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      const normX = (e.clientX / innerWidth) * 2 - 1;
      const normY = (e.clientY / innerHeight) * 2 - 1;
      setMousePos({
        x: Math.round(e.clientX),
        y: Math.round(e.clientY),
        normX: Number(normX.toFixed(3)),
        normY: Number(normY.toFixed(3)),
      });
      setTilt({
        rx: Number((-normY * 12).toFixed(2)),
        ry: Number((normX * 12).toFixed(2)),
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Background Canvas: Dimensional Warp & Star Constellation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Generate particles
    const particleCount = Math.min(100, Math.floor((width * height) / 14000));
    const particles: Particle[] = [];
    const colors = ['#818cf8', '#c084fc', '#38bdf8', '#e2e8f0'];

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        size: Math.random() * 2 + 0.8,
        alpha: Math.random() * 0.6 + 0.2,
        baseAlpha: Math.random() * 0.5 + 0.2,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }

    let frame = 0;
    const render = () => {
      frame++;
      ctx.clearRect(0, 0, width, height);

      // Subtle radial ambient glow in center
      const grad = ctx.createRadialGradient(
        width / 2,
        height / 2.2,
        20,
        width / 2,
        height / 2.2,
        width * 0.6
      );
      grad.addColorStop(0, 'rgba(129, 140, 248, 0.07)');
      grad.addColorStop(0.5, 'rgba(192, 132, 252, 0.03)');
      grad.addColorStop(1, 'rgba(10, 10, 18, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      // Draw subtle spatial grid lines
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.02)';
      ctx.lineWidth = 1;
      const gridSize = 80;
      const offsetX = (frame * 0.2) % gridSize;
      const offsetY = (frame * 0.2) % gridSize;

      for (let x = offsetX; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = offsetY; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Update & render particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        // Mouse proximity interaction
        const dx = p.x - mousePos.x;
        const dy = p.y - mousePos.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        let currentAlpha = p.baseAlpha;

        if (dist < 180) {
          currentAlpha = Math.min(1, p.baseAlpha + (1 - dist / 180) * 0.5);
          p.x += (dx / dist) * 0.6;
          p.y += (dy / dist) * 0.6;
        }

        ctx.fillStyle = p.color;
        ctx.globalAlpha = currentAlpha;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();

        // Connect nearby particles with subtle filament lines
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dist2 = Math.hypot(p.x - p2.x, p.y - p2.y);
          if (dist2 < 90) {
            ctx.strokeStyle = p.color;
            ctx.globalAlpha = (1 - dist2 / 90) * 0.15;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      }

      ctx.globalAlpha = 1;
      animationId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationId);
    };
  }, [mousePos.x, mousePos.y]);

  // Interactive Quantum Pulse action when clicking DL core logo
  const triggerQuantumPulse = useCallback(() => {
    setIsPulsing(true);
    setPulseCount((c) => c + 1);

    // Synthesize subtle modern audio tone using Web Audio API if allowed
    try {
      const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioContextClass) {
        const audioCtx = new AudioContextClass();
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(440, audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(880, audioCtx.currentTime + 0.25);
        gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.35);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.35);
      }
    } catch {
      // Audio playback restrictions or muted
    }

    const newEntry = `[${new Date().toLocaleTimeString()}] QUANTUM_CALIBRATION #${pulseCount + 1}: Manifold stabilization pulse emitted.`;
    setTerminalLogs((prev) => [...prev.slice(-6), newEntry]);

    setTimeout(() => {
      setIsPulsing(false);
    }, 1200);
  }, [pulseCount]);

  // Random Quantum Leap button
  const handleRandomJump = () => {
    const destinations = ['/projects', '/services', '/about', '/pricing', '/careers', '/contact'];
    const randomDest = destinations[Math.floor(Math.random() * destinations.length)];
    router.push(randomDest);
  };

  // Copy diagnostic log
  const handleCopyLog = () => {
    const logText = [
      'DIMENSITY LABS — SECTOR 404 DIAGNOSTIC TELEMETRY',
      `Timestamp: ${new Date().toISOString()}`,
      `Coordinate Vector: [X: ${mousePos.x}, Y: ${mousePos.y}]`,
      `Normalized Shift: [${mousePos.normX}, ${mousePos.normY}]`,
      `Quantum Calibration Pulses: ${pulseCount}`,
      'Logs:',
      ...terminalLogs,
    ].join('\n');

    navigator.clipboard.writeText(logText);
    setCopiedLog(true);
    setTimeout(() => setCopiedLog(false), 2000);
  };

  return (
    <div className="relative min-h-screen bg-background text-foreground flex flex-col overflow-x-hidden selection:bg-indigo-500/30">
      <Navigation />

      {/* Dynamic Background Canvas */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none z-0 opacity-80"
      />

      {/* Ambient background glow flares */}
      <div className="fixed top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-gradient-to-tr from-indigo-500/10 via-purple-500/15 to-transparent rounded-full blur-3xl pointer-events-none z-0" />
      <div className="fixed bottom-10 right-10 w-[400px] h-[400px] bg-blue-500/5 rounded-full blur-3xl pointer-events-none z-0" />

      {/* Main Content Arena */}
      <main id="main-content" className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 pt-32 pb-20 max-w-6xl mx-auto w-full">
        
        {/* Top Telemetry HUD Badge */}
        <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-foreground/[0.04] border border-foreground/10 backdrop-blur-md text-[11px] font-mono text-muted-foreground mb-8 animate-in fade-in slide-in-from-top-4 duration-700">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
          </span>
          <span className="text-red-400 font-semibold tracking-wider uppercase">Anomaly 404</span>
          <span className="text-foreground/20">|</span>
          <span className="text-foreground/80 hidden sm:inline">SECTOR: NULL_VOID</span>
          <span className="text-foreground/20 hidden sm:inline">|</span>
          <span className="text-foreground/60 hidden md:inline">
            VEC: [{mousePos.normX}, {mousePos.normY}]
          </span>
        </div>

        {/* Central 4 [DL Logo] 4 Focal Monument */}
        <div
          ref={containerRef}
          className="relative flex items-center justify-center gap-3 sm:gap-6 md:gap-10 my-4 select-none"
          style={{
            perspective: 1000,
          }}
        >
          {/* Left "4" */}
          <div 
            className="font-display text-8xl sm:text-9xl md:text-[13rem] lg:text-[16rem] font-bold tracking-tighter text-foreground/90 transition-transform duration-300 ease-out"
            style={{
              transform: `rotateY(${tilt.ry * 0.6}deg) rotateX(${tilt.rx * 0.6}deg)`,
              textShadow: '0 20px 50px rgba(0,0,0,0.5)',
            }}
          >
            4
          </div>

          {/* Center: The Dimensity Labs Geometric "D." Logo Reactor Core */}
          <div
            className="relative flex items-center justify-center group cursor-pointer"
            onClick={triggerQuantumPulse}
            style={{
              transform: `rotateY(${tilt.ry}deg) rotateX(${tilt.rx}deg) translateZ(30px)`,
              transition: 'transform 0.15s ease-out',
            }}
            title="Click to fire reality calibration pulse"
          >
            {/* Outer Orbital Ring with ticks */}
            <div 
              className={`absolute w-36 h-36 sm:w-44 sm:h-44 md:w-56 md:h-56 rounded-full border border-dashed border-indigo-400/30 transition-all duration-700 ${
                isPulsing ? 'scale-125 border-indigo-400 ring-8 ring-indigo-500/20' : 'group-hover:border-indigo-400/60'
              }`}
              style={{
                animation: 'spin 25s linear infinite',
              }}
            />

            {/* Middle Rotating HUD ring */}
            <div 
              className="absolute w-32 h-32 sm:w-38 sm:h-38 md:w-48 md:h-48 rounded-full border border-purple-400/20"
              style={{
                animation: 'spin 15s linear infinite reverse',
              }}
            >
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-indigo-400 rounded-full shadow-[0_0_8px_#818cf8]" />
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-purple-400 rounded-full shadow-[0_0_8px_#c084fc]" />
            </div>

            {/* Glowing Core Reactor housing */}
            <div className="relative w-24 h-24 sm:w-32 sm:h-32 md:w-40 md:h-40 rounded-3xl bg-card/90 border border-foreground/15 shadow-2xl backdrop-blur-xl flex items-center justify-center p-3.5 sm:p-5 md:p-6 overflow-hidden transition-all duration-500 group-hover:scale-105 group-hover:border-indigo-400/50 group-hover:shadow-[0_0_40px_rgba(129,140,248,0.25)]">
              {/* Internal ambient radial glow */}
              <div className="absolute inset-0 bg-gradient-to-tr from-indigo-600/20 via-transparent to-purple-600/20 pointer-events-none" />

              {/* The Signature Dimensity Labs Geometric "D." SVG Mark */}
              <svg 
                className={`w-full h-full text-foreground transition-transform duration-500 ${
                  isPulsing ? 'scale-90 rotate-12' : 'group-hover:scale-105'
                }`}
                viewBox="0 0 180 180" 
                fill="none" 
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Background base */}
                <rect width="180" height="180" rx="32" fill="currentColor" fillOpacity="0.04" />

                {/* Full D Shape */}
                <path
                  d="M 36 20 L 88 20 A 70 70 0 1 1 88 160 L 20 160 L 20 36 Q 20 20 36 20 Z"
                  fill="currentColor"
                  className="transition-colors duration-300 group-hover:fill-indigo-400"
                />

                {/* Vertical gap (cross) */}
                <rect x="85" y="16" width="6" height="148" fill="var(--color-card, #0a0a12)" />

                {/* Horizontal gap (cross) */}
                <rect x="16" y="87" width="148" height="6" fill="var(--color-card, #0a0a12)" />

                {/* Circle cutout in bottom-left quadrant */}
                <circle cx="54" cy="123" r="27" fill="var(--color-card, #0a0a12)" />

                {/* The Signature Period Dot ("D.") */}
                <circle 
                  cx="145" 
                  cy="143" 
                  r="12" 
                  fill="currentColor"
                  className="transition-colors duration-300 group-hover:fill-purple-300"
                />
              </svg>

              {/* Shockwave Pulse Effect on Click */}
              {isPulsing && (
                <div className="absolute inset-0 rounded-3xl border-2 border-indigo-400 animate-ping pointer-events-none" />
              )}
            </div>

            {/* Floating click tooltip */}
            <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap text-[10px] font-mono tracking-widest text-muted-foreground uppercase opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
              Click Core to Calibrate
            </div>
          </div>

          {/* Right "4" */}
          <div 
            className="font-display text-8xl sm:text-9xl md:text-[13rem] lg:text-[16rem] font-bold tracking-tighter text-foreground/90 transition-transform duration-300 ease-out"
            style={{
              transform: `rotateY(${tilt.ry * 0.6}deg) rotateX(${tilt.rx * 0.6}deg)`,
              textShadow: '0 20px 50px rgba(0,0,0,0.5)',
            }}
          >
            4
          </div>
        </div>

        {/* Narrative & Explanatory Copy */}
        <div className="text-center max-w-xl mx-auto space-y-4 px-4 mt-6">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-foreground">
            Dimensional Drift Detected
          </h1>
          <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
            The coordinate vector you requested does not exist within our registered timeline. The page may have been decommissioned, relocated across dimensional space, or never materialized.
          </p>
        </div>

        {/* Action Controls / Portals */}
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mt-8 w-full max-w-md">
          <Link href="/" className="flex-1 min-w-[150px]">
            <Button 
              size="lg" 
              className="w-full h-11 rounded-full bg-foreground text-background hover:bg-foreground/90 font-medium text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-foreground/5 transition-all group"
            >
              <Home className="w-4 h-4 transition-transform group-hover:-translate-y-0.5" />
              Return to Nucleus
            </Button>
          </Link>

          <Link href="/projects" className="flex-1 min-w-[150px]">
            <Button 
              variant="outline" 
              size="lg" 
              className="w-full h-11 rounded-full border-foreground/15 hover:border-foreground/30 font-medium text-xs sm:text-sm flex items-center justify-center gap-2 backdrop-blur-sm"
            >
              <Layers className="w-4 h-4 text-indigo-400" />
              Explore Work
            </Button>
          </Link>

          <Button 
            variant="ghost" 
            size="lg" 
            onClick={handleRandomJump}
            className="w-full sm:w-auto h-11 rounded-full text-muted-foreground hover:text-foreground font-mono text-xs flex items-center justify-center gap-2 border border-foreground/10 hover:border-foreground/20"
            title="Random Quantum Leap to an active route"
          >
            <Shuffle className="w-3.5 h-3.5" />
            Random Quantum Jump
          </Button>
        </div>

        {/* Interactive Diagnostics & Sector Telemetry Deck */}
        <div className="w-full max-w-2xl mt-14 rounded-xl border border-foreground/10 bg-card/60 backdrop-blur-xl overflow-hidden shadow-2xl">
          {/* Deck Header Tabs */}
          <div className="flex items-center justify-between border-b border-foreground/10 px-4 py-2.5 bg-foreground/[0.02]">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setActiveTab('terminal')}
                className={`flex items-center gap-1.5 px-3 py-1 rounded text-xs font-mono transition-colors ${
                  activeTab === 'terminal' 
                    ? 'bg-foreground/10 text-foreground font-medium' 
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                <Terminal className="w-3.5 h-3.5 text-indigo-400" />
                Live Kernel Logs
              </button>
              <button
                onClick={() => setActiveTab('sectors')}
                className={`flex items-center gap-1.5 px-3 py-1 rounded text-xs font-mono transition-colors ${
                  activeTab === 'sectors' 
                    ? 'bg-foreground/10 text-foreground font-medium' 
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                <Compass className="w-3.5 h-3.5 text-purple-400" />
                Valid Waypoints ({SECTORS.length})
              </button>
            </div>

            <div className="flex items-center gap-2">
              {activeTab === 'terminal' && (
                <button
                  onClick={handleCopyLog}
                  className="flex items-center gap-1 text-[11px] font-mono text-muted-foreground hover:text-foreground px-2 py-1 rounded hover:bg-foreground/5 transition-colors"
                  title="Copy incident report"
                >
                  {copiedLog ? (
                    <>
                      <Check className="w-3 h-3 text-green-400" />
                      <span className="text-green-400">Captured</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      <span>Copy Log</span>
                    </>
                  )}
                </button>
              )}
              <div className="flex items-center gap-1.5 pl-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-[10px] font-mono text-muted-foreground">DL_CORE: READY</span>
              </div>
            </div>
          </div>

          {/* Tab 1: Terminal Diagnostics */}
          {activeTab === 'terminal' && (
            <div className="p-4 font-mono text-xs space-y-2 bg-black/40 min-h-[160px] flex flex-col justify-between">
              <div className="space-y-1.5 overflow-y-auto max-h-48 text-[11px] text-muted-foreground">
                {terminalLogs.map((log, idx) => (
                  <div key={idx} className="flex items-start gap-2 leading-relaxed">
                    <span className="text-indigo-400/70 select-none">&gt;</span>
                    <span className={log.includes('ANOMALY') ? 'text-red-400 font-semibold' : log.includes('CALIBRATION') ? 'text-emerald-400' : ''}>
                      {log}
                    </span>
                  </div>
                ))}
              </div>

              <div className="pt-2 border-t border-foreground/5 flex items-center justify-between text-[10px] text-muted-foreground">
                <div className="flex items-center gap-2">
                  <CornerDownLeft className="w-3 h-3 text-indigo-400" />
                  <span>Interactive Terminal</span>
                </div>
                <button
                  onClick={triggerQuantumPulse}
                  className="text-indigo-400 hover:text-indigo-300 transition-colors underline underline-offset-2"
                >
                  Send Quantum Calibration Ping
                </button>
              </div>
            </div>
          )}

          {/* Tab 2: Valid Waypoints Grid */}
          {activeTab === 'sectors' && (
            <div className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-2 bg-black/40">
              {SECTORS.map((sector) => {
                const IconComponent = sector.icon;
                return (
                  <Link
                    key={sector.path}
                    href={sector.path}
                    className="p-2.5 rounded-lg border border-foreground/5 hover:border-foreground/15 bg-card/40 hover:bg-card/80 transition-all flex items-start gap-3 group"
                  >
                    <div className="w-8 h-8 rounded-md bg-foreground/[0.04] border border-foreground/10 flex items-center justify-center text-muted-foreground group-hover:text-foreground group-hover:border-indigo-400/40 transition-colors">
                      <IconComponent className="w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-semibold text-foreground flex items-center justify-between">
                        <span>{sector.name}</span>
                        <ArrowRight className="w-3 h-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-muted-foreground" />
                      </div>
                      <div className="text-[10px] text-muted-foreground truncate">{sector.desc}</div>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </div>

        {/* Subtle coordinate status footer */}
        <div className="mt-8 flex items-center gap-4 text-[11px] font-mono text-muted-foreground/60">
          <span>DIMENSITY LABS™ 2026</span>
          <span>•</span>
          <span>PROTOCOL: RFC_7231_404</span>
          <span>•</span>
          <span>STATUS: MANIFOLD_STABLE</span>
        </div>

      </main>

      <FooterSection />
    </div>
  );
}
