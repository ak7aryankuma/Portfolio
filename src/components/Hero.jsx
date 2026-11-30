import React, { lazy, Suspense } from 'react';
import { ArrowDown, Mail, FileText, Sparkles } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';

// Lazy load the 3D Canvas component for optimal initial paint performance
const AICoreCanvas = lazy(() => import('./AICoreCanvas'));

export default function Hero() {
  return (
    <section className="relative pt-28 pb-16 md:pt-36 md:pb-28 lg:pt-40 lg:pb-32 overflow-hidden border-b border-zinc-900">
      {/* Subtle background ambient gradients */}
      <div className="absolute top-1/4 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-emerald-500/5 blur-[120px] rounded-full pointer-events-none -z-10" />

      {/* Atmospheric Soft Light Behind 3D Core */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-emerald-500/5 blur-[140px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column: Existing Hero Content (7 cols on desktop) */}
          <div className="lg:col-span-7 space-y-8 z-10">
            {/* Live Status Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-mono text-xs">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>AUTONOMOUS SYSTEMS // MULTI-AGENT ARCHITECTURES</span>
            </div>

            {/* Large Headline */}
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-7xl xl:text-8xl font-bold tracking-tight text-white leading-[1.05]">
                Aryan Kumar
              </h1>
              <p className="text-xl sm:text-2xl md:text-3xl font-light text-zinc-400 leading-snug">
                AI Engineer focused on <span className="text-zinc-100 font-medium">agentic AI</span>, LLM applications, multi-agent systems, RAG, and intelligent business automation.
              </p>
            </div>

            {/* Key Metric Pills */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-3 border-y border-zinc-900/90 font-mono text-xs">
              <div>
                <span className="block text-zinc-500 text-[11px]">ARCHITECTURE</span>
                <span className="text-zinc-200 font-semibold text-sm">Google ADK & Python</span>
              </div>
              <div>
                <span className="block text-zinc-500 text-[11px]">DATA STUDIED</span>
                <span className="text-emerald-400 font-semibold text-sm">$10.67M+ Revenue</span>
              </div>
              <div>
                <span className="block text-zinc-500 text-[11px]">CREDENTIALS</span>
                <span className="text-zinc-200 font-semibold text-sm">Google, Cisco, IIM</span>
              </div>
              <div>
                <span className="block text-zinc-500 text-[11px]">VERIFIABILITY</span>
                <span className="text-zinc-200 font-semibold text-sm">Audit Traceable</span>
              </div>
            </div>

            {/* Action CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#work"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold text-zinc-950 bg-emerald-400 hover:bg-emerald-300 transition-all shadow-lg hover:shadow-emerald-500/20"
              >
                <span>Explore Selected Work</span>
                <ArrowDown className="w-4 h-4" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-medium text-zinc-200 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 hover:border-zinc-700 transition-colors"
              >
                <Mail className="w-4 h-4 text-zinc-400" />
                <span>Get in Touch</span>
              </a>

              <a
                href="/assets/Aryan_Kumar_Resume.pdf"
                download="Aryan_Kumar_Resume.pdf"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-medium text-zinc-400 hover:text-white hover:bg-zinc-900/60 transition-colors"
              >
                <FileText className="w-4 h-4 text-emerald-400" />
                <span>Download CV</span>
              </a>
            </div>

            {/* Verified Social Links */}
            <div className="flex items-center gap-6 pt-4 text-zinc-500 text-xs font-mono">
              <a 
                href="https://github.com/ak7aryankuma" 
                target="_blank" 
                rel="noreferrer"
                className="hover:text-zinc-200 transition-colors flex items-center gap-1.5"
              >
                <GithubIcon className="w-3.5 h-3.5" />
                <span>github.com/ak7aryankuma</span>
              </a>
              <a 
                href="https://www.linkedin.com/in/aryan-kumar-b355222aa/" 
                target="_blank" 
                rel="noreferrer"
                className="hover:text-zinc-200 transition-colors flex items-center gap-1.5"
              >
                <LinkedinIcon className="w-3.5 h-3.5" />
                <span>linkedin.com/in/aryan-kumar</span>
              </a>
            </div>
          </div>

          {/* Right Column: Interactive 3D AI Engineering Core (5 cols on desktop) */}
          <div className="lg:col-span-5 relative w-full h-[400px] sm:h-[460px] lg:h-[580px] flex items-center justify-center">
            {/* Subtle technical HUD corner markers */}
            <div className="absolute top-2 right-4 font-mono text-[10px] text-zinc-600 flex items-center gap-1.5 select-none pointer-events-none">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400/80 animate-ping" />
              <span>CORE_NODE // ACTIVE</span>
            </div>
            <div className="absolute bottom-2 right-4 font-mono text-[10px] text-zinc-600 select-none pointer-events-none">
              SYNAPSE_FPS: 60 · INTERACTIVE
            </div>

            {/* 3D Canvas with Suspense Fallback */}
            <Suspense
              fallback={
                <div className="w-full h-full flex items-center justify-center">
                  <div className="w-24 h-24 rounded-full border border-emerald-500/20 border-t-emerald-400 animate-spin" />
                </div>
              }
            >
              <AICoreCanvas />
            </Suspense>
          </div>
        </div>
      </div>
    </section>
  );
}
