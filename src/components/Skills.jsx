import React, { useState } from 'react';
import { Bot, Database, BarChart2, Cpu, Layers } from 'lucide-react';
import Interactive3DArchitecture from './Interactive3DArchitecture';

export default function Skills() {
  const [viewMode, setViewMode] = useState('architecture'); // 'architecture' | 'matrix'

  const skillCategories = [
    {
      icon: Bot,
      category: 'AI & AGENTIC SYSTEMS',
      skills: [
        'AI Agents & Multi-Agent Systems',
        'Agentic AI Architecture',
        'LLM Application Development',
        'RAG & Vector Databases',
        'LangChain & LangGraph',
        'Google ADK & MCP',
        'AI Workflow Automation',
        'LLM Integration & API Orchestration',
        'Human-in-the-Loop AI Systems',
        'LLM Evaluation, Validation & Guardrails'
      ]
    },
    {
      icon: Database,
      category: 'PROGRAMMING & DATA ENGINEERING',
      skills: [
        'Python',
        'FastAPI',
        'SQL',
        'Data Pipelines & ETL/ELT',
        'API Development & Integration',
        'Docker & Containerization',
        'Cloud Deployment',
        'n8n Workflow Automation',
        'Git & GitHub',
        'Data Analysis & Automation'
      ]
    },
    {
      icon: BarChart2,
      category: 'ANALYTICS & FINANCIAL INTELLIGENCE',
      skills: [
        'Power BI & DAX',
        'Variance Analysis',
        'KPI Architecture & Reporting',
        'Financial Modeling',
        'Executive Dashboarding',
        'Driver Decomposition',
        'Trend & Seasonality Analysis',
        'A/B Testing'
      ]
    }
  ];

  return (
    <section id="skills" className="py-24 md:py-36 border-b border-zinc-900 bg-[#0d0d10]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6 pb-8 border-b border-zinc-800">
          <div>
            <div className="flex items-center gap-2 font-mono text-xs text-emerald-400 mb-3 tracking-widest uppercase">
              <span>03</span>
              <span className="text-zinc-600">//</span>
              <span>TECHNICAL COMPETENCY & ARCHITECTURE</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white">
              Skills & Engineering Stack
            </h2>
            <p className="mt-3 text-sm sm:text-base text-zinc-400 max-w-xl font-normal leading-relaxed">
              Explore the interconnected 3D architecture linking production AI applications, core agentic reasoning systems, and deterministic infrastructure.
            </p>
          </div>

          {/* View Toggle */}
          <div className="flex items-center gap-2 p-1 rounded-xl bg-zinc-950 border border-zinc-800 shrink-0">
            <button
              onClick={() => setViewMode('architecture')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-mono font-medium transition-all ${
                viewMode === 'architecture'
                  ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              <Cpu className="w-3.5 h-3.5" />
              <span>3D Architecture</span>
            </button>
            <button
              onClick={() => setViewMode('matrix')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-mono font-medium transition-all ${
                viewMode === 'matrix'
                  ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Full Stack Matrix</span>
            </button>
          </div>
        </div>

        {/* Dynamic Display: Interactive 3D Architecture vs Full Matrix */}
        {viewMode === 'architecture' ? (
          <Interactive3DArchitecture />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skillCategories.map((cat, idx) => {
              const Icon = cat.icon;
              const isSpan = idx === 2;
              return (
                <div
                  key={cat.category}
                  className={`p-6 sm:p-8 rounded-2xl bg-zinc-950/80 border border-zinc-800/80 shadow-xl space-y-6 flex flex-col justify-between hover:border-zinc-700/80 transition-colors ${
                    isSpan ? 'md:col-span-2 lg:col-span-1' : ''
                  }`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center gap-2.5 text-xs font-mono text-emerald-400">
                      <Icon className="w-4 h-4" />
                      <span className="tracking-wider uppercase">{cat.category}</span>
                    </div>
                    <div className="flex flex-wrap gap-2 pt-1">
                      {cat.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-3 py-1.5 rounded-lg text-xs font-mono text-zinc-300 bg-zinc-900/90 border border-zinc-800 hover:border-emerald-500/40 hover:text-white transition-colors"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="pt-4 border-t border-zinc-900 flex items-center justify-between text-[11px] font-mono text-zinc-500">
                    <span>{cat.skills.length} core capabilities</span>
                    <span className="text-emerald-400/80">Production Ready</span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
