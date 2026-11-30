import React, { useRef, useState, useEffect, lazy, Suspense } from 'react';
import { 
  ChevronLeft, 
  ChevronRight, 
  ArrowUpRight, 
  Play, 
  Sparkles, 
  BarChart3, 
  FileText
} from 'lucide-react';
import { GithubIcon } from './Icons';
import Project3DCard from './Project3DCard';

const ProjectDetailModal = lazy(() => import('./ProjectDetailModal'));

export default function SelectedWork({ onOpenLightbox }) {
  const trackRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedProject, setSelectedProject] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const projects = [
    {
      index: '01',
      tag: 'MULTI-AGENT SYSTEMS // CAMPAIGN AUTOMATION',
      category: 'Multi-Agent AI',
      title: 'Marketing Agentic AI',
      subtitle: 'Autonomous Multi-Agent Marketing Workspace & Campaign Engine',
      status: 'Functional System',
      statusColor: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
      cardSummary: 'Autonomous multi-agent workspace powered by LangGraph and Google Gemini for audience research, cross-platform campaign planning, and automated asset generation.',
      overview: 'Marketing Agentic AI is an autonomous marketing intelligence workspace and campaign orchestrator. It dispatches specialized ReAct sub-agents (Complaints, Content/Posting, Funnel, Audience Research) coordinated via LangGraph state machines and Google Gemini to research target audiences, draft multi-channel copy, and export complete production campaigns.',
      businessProblem: 'Marketing and growth teams spend extensive hours manually conducting audience research, drafting platform-tailored copy for multiple channels (LinkedIn, Instagram, X/Twitter, Email, Blog), handling user complaints, and formatting multi-asset campaign packages without unified oversight.',
      solutionImpact: 'Engineered a private-by-default multi-agent marketing engine featuring a 3D toroidal neural connectome command center. Coordinates specialized ReAct sub-agents to analyze audience segments, generate platform-formatted copy, manage lead funnels, and export campaigns into structured ZIP, Markdown, and CSV archives.',
      howItWorks: [
        'Dispatch user intent through an orchestrator routing queries to specialized sub-agents (Complaints, Content, Funnel, Audience).',
        'Execute SSRF-guarded website analysis and CRM segment processing to establish durable brand and audience personas.',
        'Synthesize tailored, platform-formatted marketing copy across LinkedIn, Instagram, X/Twitter, Email, and Blogs via Google Gemini.',
        'Enable live editing, copy-to-clipboard, and multi-format campaign packaging into structured ZIP, Markdown, or CSV archives.',
        'Monitor real-time system metrics, latency percentiles, and agent state in an interactive 3D command center.'
      ],
      architecture: 'Multi-agent ReAct orchestration built on LangGraph, Google Gemini API, FastAPI backend, and React 19 / TypeScript / Three.js 3D command center, with local JSON persistence and strict SSRF and prompt injection defenses.',
      highlights: [
        'Multi-agent ReAct routing: specialized Complaints, Content/Posting, Funnel, and Audience Research agents',
        '3D toroidal neural connectome command center built with React 19, TypeScript, and Three.js',
        'Cross-platform content generation: LinkedIn, Instagram, X/Twitter, Facebook, Email, and Blog',
        'Automated multi-format campaign exporter: structured ZIP archives, Markdown, JSON, and CSV',
        'Enterprise security controls: SSRF protection, path traversal sanitization, and PII isolation'
      ],
      techStack: ['Python', 'LangGraph', 'Google Gemini', 'FastAPI', 'React 19', 'TypeScript', 'Three.js', 'Docker', 'ReAct Agents'],
      videoSrc: '/assets/projects/project-06/demo-video.mp4',
      coverSrc: '/assets/projects/project-06/cover.jpg',
      githubUrl: 'https://github.com/ak7aryankuma/Marketing-Agentic-AI',
      liveUrl: null,
    },
    {
      index: '02',
      tag: 'VOICE AI AGENT // REAL-TIME CALL STREAMING',
      category: 'Voice AI Agent',
      title: 'EstateVoice AI',
      subtitle: 'Autonomous Real Estate Voice Calling & Lead Booking Agent',
      status: 'Functional System',
      statusColor: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
      cardSummary: 'Real-time conversational voice calling agent that conducts two-way spoken phone calls, queries live property inventories, and books viewing appointments.',
      overview: 'EstateVoice AI is a local-first conversational voice agent and website chatbot engineered for autonomous real estate lead qualification, property discovery, appointment scheduling, and grounded policy Q&A. Operates with sub-second speech processing and $0 recurring API spend using local neural models.',
      businessProblem: 'Real estate agencies lose high-intent buyer and tenant leads when inquiries arrive after hours or stall in manual queues for routine pricing and availability checks. Commercial voice platforms carry steep per-minute telephony and token costs while transmitting private lead data to third-party cloud APIs.',
      solutionImpact: 'Engineered a local-first conversational voice engine that captures browser audio, transcribes speech with Faster-Whisper, performs hybrid vector/BM25 property matching across 32 Dubai listings, and streams natural spoken answers via Piper neural synthesis with automated viewing conflict resolution.',
      howItWorks: [
        'Capture microphone audio via Web Audio API and stream live 16 kHz WAV audio buffers.',
        'Transcribe speech locally with Faster-Whisper (tiny.en) and normalize spoken numbers into clean phone records.',
        'Run multi-turn conversational state machines with LangGraph thread checkpoints and live stage telemetry.',
        'Execute hybrid vector and BM25 property discovery with a 4-tier evidence gate and regulatory safety checks.',
        'Synthesize natural voice responses via Piper neural TTS while updating the dual-panel AI control room.',
        'Validate schedule availability, resolve viewing buffers, and persist confirmed appointments to local SQLite storage.'
      ],
      architecture: 'Event-driven streaming voice architecture combining Faster-Whisper STT, LangGraph conversational state machines, Piper neural speech synthesis, hybrid Qdrant/BM25 retrieval, and local SQLite persistence with a real-time dual-panel interface (AI Control Room + Interactive Phone Call).',
      highlights: [
        'Real-time two-way voice calling with live waveform animations and sub-second speech turnarounds',
        'Stateful dual-panel interface with real-time stage telemetry (Listening → Understanding → Searching → Responding)',
        'Hybrid property discovery across 32 Dubai residential and commercial listings (EV-001–EV-032)',
        'Conflict-free viewing appointment scheduler with phone verification and SQLite persistence',
        'Transparent 0–100 lead scoring across 7 qualification dimensions with regulatory safety gates'
      ],
      techStack: ['Python', 'FastAPI', 'LangGraph', 'Faster-Whisper', 'Piper TTS', 'Web Audio API', 'SQLite', 'Qdrant / BM25', 'Docker'],
      videoSrc: '/assets/projects/project-05/demo-video.mp4',
      coverSrc: '/assets/projects/project-05/cover.jpg',
      githubUrl: 'https://github.com/ak7aryankuma/AI_Calling_Agent',
      liveUrl: null,
    },
    {
      index: '03',
      tag: 'AGENTIC WORKFLOWS // HUMAN-IN-THE-LOOP',
      category: 'Agentic AI',
      title: 'AI-Powered E-Commerce Support Automation',
      subtitle: 'Intelligent Query Triage & Risk-Gated Human Review System',
      status: 'Functional System',
      statusColor: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
      cardSummary: 'Automates routine customer inquiries with local LLM reasoning while routing high-risk refund and complaint cases to a human review queue.',
      overview: 'An AI-powered e-commerce support system that automates repetitive customer inquiries (order status, tracking, delivery delays) while identifying sensitive cases (refund requests, damaged items, customer complaints) that require human judgment. Combines deterministic order verification with local LLM reasoning to ensure customer responses remain strictly grounded in transactional facts.',
      businessProblem: 'E-commerce support teams handle repetitive questions about order status, delivery delays, refunds, damaged products, and complaints. Each request requires someone to understand the issue, check order information, and decide what to do next. Handling these manually creates major operational bottlenecks, while unconstrained LLMs risk hallucinations or automatically executing risky financial transactions without human oversight.',
      solutionImpact: 'Engineered an autonomous workflow that automates the initial investigation and draft preparation without removing human judgment from sensitive decisions. Connects intelligent agents with real business processes, delivering consistent, verifiable responses grounded in live transactional order data.',
      howItWorks: [
        'Understand incoming customer messages and classify intent.',
        'Retrieve relevant order information through a Python FastAPI service.',
        'Generate grounded customer-response drafts for suitable routine cases.',
        'Identify potentially sensitive requests (refunds, escalations) and route them for human review.',
        'Validate AI-generated decisions via a defensive JavaScript normalization node before taking workflow actions.',
        'Maintain an Excel-based queue of cases awaiting supervisor inspection and approval.'
      ],
      architecture: 'Orchestrated via n8n with local Gemma LLM inference (LM Studio) and a Python FastAPI backend service. Features a JavaScript defensive normalization node that validates the model\'s structured decision before routing sensitive tickets into an Excel-backed human review queue.',
      highlights: [
        'Automated order lookup & query investigation via FastAPI REST service',
        'Gemma LLM grounded in real-time order records to draft accurate customer replies',
        'Defensive JavaScript normalization node preventing ungrounded model output',
        'Human-in-the-loop risk routing: routes refund requests and complaints to review branch',
        'Maintains structured Excel review queue for supervisor audit and approval'
      ],
      techStack: ['n8n', 'Python', 'FastAPI', 'Gemma (Local LLM)', 'LM Studio', 'Excel Queue', 'Docker', 'Google Antigravity'],
      videoSrc: '/assets/projects/project-04/demo-video.mp4',
      coverSrc: '/assets/projects/project-04/cover.png',
      pdfUrl: '/assets/projects/project-04/ecommerce-support-architecture.pdf',
      githubUrl: 'https://github.com/ak7aryankuma/E-commerce-Automation',
      liveUrl: null,
    },
    {
      index: '04',
      tag: 'DOCUMENT INTELLIGENCE // AUDIT AUTOMATION',
      category: 'Audit Agent',
      title: 'AI Invoice Audit Agent',
      subtitle: 'Autonomous Document Processing & Risk Verification',
      status: 'Live & Deployed',
      statusColor: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
      description: 'Built to eliminate manual auditing overhead by automating invoice document analysis, line-item verification, and consistency auditing. Applies internal audit controls directly into an automated agent workflow, extracting unstructured invoice entities and flagging suspicious discrepancies.',
      cardSummary: 'Extracts unstructured invoice data, audits tax totals and purchase order consistency, and routes suspicious line items for human review.',
      overview: 'Built to eliminate manual auditing overhead by automating invoice document analysis, line-item verification, and consistency auditing. Applies internal audit controls directly into an automated agent workflow, extracting unstructured invoice entities and flagging suspicious discrepancies.',
      businessProblem: 'Internal audit and accounts payable teams drown in manual paperwork, checking tax percentages, line items, and PO alignments. Humans suffer fatigue leading to undetected invoice fraud, duplicate billing, and rate discrepancies.',
      solutionImpact: 'Implements systematic statutory audit controls automatically. Parses unstructured scanned invoices, performs mathematical verification on tax and totals, cross-checks against PO benchmarks, and routes anomalous or fraudulent items to an auditor queue.',
      howItWorks: [
        'Ingest scanned invoice documents across PDF and image formats.',
        'Extract header entities, vendor metadata, line items, and tax rates using advanced prompt engineering.',
        'Perform deterministic arithmetic reconciliation across unit price, quantity, tax, and net totals.',
        'Evaluate risk thresholds; auto-approve compliant documents and flag anomalies for human review.'
      ],
      architecture: 'Employs advanced Google Prompting & GenAI principles to parse complex invoice layouts, cross-validate purchase orders, and route high-risk anomalies directly to human reviewers.',
      highlights: [
        'Automated line-item data extraction from unstructured invoices',
        'Cross-checks calculations, tax totals, and purchase order consistency',
        'Human-in-the-loop risk routing for flagged anomalies and suspicious rates',
        'Structured audit insights for rapid executive finance approval'
      ],
      techStack: ['Python', 'Generative AI', 'Prompt Engineering', 'Streamlit', 'Document AI', 'Workflow Automation'],
      videoSrc: '/assets/projects/project-02/demo-video.mp4',
      coverSrc: '/assets/projects/project-02/cover.jpg',
      githubUrl: 'https://github.com/ak7aryankuma/AI_INVOICE_AUDIT_AGENT',
      liveUrl: 'https://aiinvoiceauditagent.streamlit.app/',
    },
    {
      index: '05',
      tag: 'FINANCIAL INTELLIGENCE // AGENTIC WORKFLOW',
      category: 'Financial Agent',
      title: 'FinSight AI',
      subtitle: 'Financial & Business Performance Analyst Agent',
      status: 'Live & Deployed',
      statusColor: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
      description: 'An AI-powered Financial & Business Performance Analyst designed to automate the end-to-end analytical workflow. It digests raw multi-format Excel/CSV ledgers, computes verified KPIs, and decomposes financial variances down to root drivers (Revenue, COGS, and OPEX) while offering conversational natural-language Q&A.',
      cardSummary: 'Autonomous financial analyst agent that ingests raw ledgers, computes deterministic KPIs, and decomposes revenue/cost variances with natural language Q&A.',
      overview: 'An AI-powered Financial & Business Performance Analyst designed to automate the end-to-end analytical workflow. It digests raw multi-format Excel/CSV ledgers, computes verified KPIs, and decomposes financial variances down to root drivers (Revenue, COGS, and OPEX) while offering conversational natural-language Q&A.',
      businessProblem: 'Corporate finance analysts spend 60%+ of their time manually consolidating multi-sheet ledgers, recalculating variance formulas, and troubleshooting formatting errors. Standard LLMs hallucinate calculations when fed raw numbers, making them unusable for audited enterprise accounting.',
      solutionImpact: 'FinSight AI pairs deterministic mathematical code with generative LLM synthesis. Numbers are calculated strictly with zero hallucination via Python (Pandas/NumPy), while Gemini generates high-level executive strategic commentary and answers ad-hoc questions.',
      howItWorks: [
        'Upload multi-format CSV or Excel ledgers with automated schema detection.',
        'Deterministic audit engine calculates exact period-over-period KPIs.',
        'Mathematical variance decomposition isolates revenue, COGS, and OPEX drivers.',
        'Interactive Plotly charts and visual waterfall decompositions generated automatically.',
        'Conversational natural-language Q&A interface grounded exclusively in computed figures.'
      ],
      architecture: 'Combines deterministic Python calculations (Pandas, NumPy) with generative intelligence (Google ADK, Gemini) to eliminate hallucinated numbers while preserving strategic reasoning.',
      highlights: [
        'Automated data-quality audits and raw ledger ingestion',
        'Mathematical variance decomposition (identifying revenue & cost drivers)',
        'Conversational Q&A: "Which region performed best?", "What caused profitability shifts?"',
        'Management-ready executive reports and variance charts'
      ],
      techStack: ['Python', 'Google ADK', 'Gemini', 'Streamlit', 'Pandas', 'NumPy', 'Plotly'],
      videoSrc: '/assets/projects/project-01/demo-video.mp4',
      coverSrc: '/assets/projects/project-01/cover.jpg',
      githubUrl: 'https://github.com/ak7aryankuma/FinancialAnalystAgent',
      liveUrl: 'https://financialanalystagent-klgoappyzrpeq8z2vsz47ey.streamlit.app/',
    },
    {
      index: '06',
      tag: 'FULL-STACK // MULTI-LLM ASSISTED',
      category: 'Full-Stack AI',
      title: 'FinZen AI',
      subtitle: 'AI-Powered Personal Finance & Budgeting Manager',
      status: 'Functional Prototype',
      statusColor: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
      cardSummary: 'Full-stack wealth management application integrating dual-LLM intelligence (Claude & ChatGPT) for automated expense tracking and savings advice.',
      overview: 'A full-stack personal finance application designed to make personal wealth management insightful and automated. Integrates dual-LLM intelligence (Claude & ChatGPT) to generate custom spending recommendations, track categorical expenses, and guide long-term savings targets.',
      businessProblem: 'Managing personal finances across multiple bank accounts and spending categories is tedious. Traditional budgeting tools present static charts without personalized behavioral guidance on how to optimize expenses.',
      solutionImpact: 'FinZen AI combines full-stack tracking with dual-LLM automated analysis, providing real-time categorical expense tracking, multi-LLM financial insights, and interactive savings goal calculators.',
      howItWorks: [
        'Record and manage daily transactions across customized budget categories.',
        'Store and aggregate user financial data using Express and MongoDB backend APIs.',
        'Synthesize personalized financial insights and recommendations via dual Claude & ChatGPT API queries.',
        'Deliver interactive visualizations and progress tracking across web and mobile viewports.'
      ],
      architecture: 'MERN-stack application paired with multi-LLM API integrations. Leverages AI-assisted engineering methodologies to accelerate development, automated debugging, and architectural scaffolding.',
      highlights: [
        'Real-time categorical expense tracking & income monitoring',
        'Multi-LLM financial insights synthesizing Claude & ChatGPT analyses',
        'Interactive financial goal calculators & progress tracking',
        'Responsive multi-device dashboards for web and mobile'
      ],
      techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS', 'Chart.js', 'Claude API', 'OpenAI'],
      coverSrc: '/assets/projects/project-03/cover.png',
      githubUrl: 'https://github.com/ak7aryankuma/FenZenAI',
      liveUrl: null,
    }
  ];

  const checkScroll = () => {
    if (!trackRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = trackRef.current;
    const maxScroll = scrollWidth - clientWidth;

    setCanScrollLeft(scrollLeft > 15);
    setCanScrollRight(scrollLeft < maxScroll - 15);

    const cards = trackRef.current.children;
    if (cards && cards.length > 0) {
      const cardWidth = cards[0].offsetWidth;
      const gap = 24; // gap-6
      const currentIndex = Math.min(
        projects.length - 1,
        Math.max(0, Math.round(scrollLeft / (cardWidth + gap)))
      );
      setActiveIndex(currentIndex);
    }
  };

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    track.addEventListener('scroll', checkScroll, { passive: true });
    window.addEventListener('resize', checkScroll);
    checkScroll();
    return () => {
      track.removeEventListener('scroll', checkScroll);
      window.removeEventListener('resize', checkScroll);
    };
  }, [projects.length]);

  const scrollNext = () => {
    if (!trackRef.current) return;
    const cards = trackRef.current.children;
    const cardWidth = cards[0]?.offsetWidth || 380;
    trackRef.current.scrollBy({ left: cardWidth + 24, behavior: 'smooth' });
  };

  const scrollPrev = () => {
    if (!trackRef.current) return;
    const cards = trackRef.current.children;
    const cardWidth = cards[0]?.offsetWidth || 380;
    trackRef.current.scrollBy({ left: -(cardWidth + 24), behavior: 'smooth' });
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowRight') {
      scrollNext();
    } else if (e.key === 'ArrowLeft') {
      scrollPrev();
    }
  };

  const handleOpenProject = (project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  return (
    <section id="work" className="py-24 md:py-32 border-b border-zinc-900 bg-[#09090b] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header with Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6 pb-8 border-b border-zinc-900">
          <div>
            <div className="flex items-center gap-2 font-mono text-xs text-emerald-400 mb-3 tracking-widest uppercase">
              <span>01</span>
              <span className="text-zinc-600">//</span>
              <span>SELECTED WORK</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white">
              Autonomous Systems & Intelligence
            </h2>
            <p className="mt-3 text-sm sm:text-base text-zinc-400 max-w-xl font-normal leading-relaxed">
              Engineered for deterministic math, automated data auditing, and human-in-the-loop operational safety. Browse horizontally and select any project to explore its architecture.
            </p>
          </div>

          {/* Navigation Controls & Counter */}
          <div className="flex items-center justify-between md:justify-end gap-4 shrink-0 pt-2 md:pt-0">
            {/* Project Index Counter */}
            <div className="flex items-center gap-1.5 font-mono text-xs text-zinc-400 bg-zinc-900/60 border border-zinc-800 px-3.5 py-2 rounded-xl">
              <span className="text-emerald-400 font-semibold">{String(activeIndex + 1).padStart(2, '0')}</span>
              <span className="text-zinc-600">/</span>
              <span>{String(projects.length).padStart(2, '0')}</span>
              <span className="text-[10px] text-zinc-500 uppercase tracking-wider ml-1 hidden sm:inline">PROJECTS</span>
            </div>

            {/* Prev / Next Buttons */}
            <div className="flex items-center gap-2">
              <button
                onClick={scrollPrev}
                disabled={!canScrollLeft}
                aria-label="Previous project"
                className={`p-2.5 sm:p-3 rounded-xl border transition-all ${
                  canScrollLeft
                    ? 'bg-zinc-900 border-zinc-700 text-zinc-200 hover:text-white hover:border-emerald-500/50 hover:bg-zinc-800 active:scale-95'
                    : 'bg-zinc-950/60 border-zinc-900 text-zinc-600 cursor-not-allowed opacity-40'
                }`}
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={scrollNext}
                disabled={!canScrollRight}
                aria-label="Next project"
                className={`p-2.5 sm:p-3 rounded-xl border transition-all ${
                  canScrollRight
                    ? 'bg-zinc-900 border-zinc-700 text-zinc-200 hover:text-white hover:border-emerald-500/50 hover:bg-zinc-800 active:scale-95'
                    : 'bg-zinc-950/60 border-zinc-900 text-zinc-600 cursor-not-allowed opacity-40'
                }`}
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Horizontally Swipeable Project Gallery Track */}
        <div className="relative -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8">
          <div
            ref={trackRef}
            onKeyDown={handleKeyDown}
            tabIndex={0}
            role="region"
            aria-label="Horizontally scrollable projects gallery"
            className="flex gap-6 overflow-x-auto snap-x snap-mandatory py-4 no-scrollbar focus:outline-none focus-visible:ring-1 focus-visible:ring-emerald-500 rounded-2xl"
            style={{ scrollSnapType: 'x mandatory' }}
          >
            {projects.map((project, idx) => {
              const isFeatured = idx < 3; // Elevate top 3 projects
              return (
                <div
                  key={project.index}
                  className="w-[84vw] sm:w-[380px] lg:w-[calc(33.333%-1rem)] min-w-[300px] sm:min-w-[360px] lg:max-w-[420px] shrink-0 snap-start snap-always flex-1"
                >
                  <Project3DCard
                    isFeatured={isFeatured}
                    onClick={() => handleOpenProject(project)}
                    className="h-full bg-[#111114]"
                  >
                    {/* Top Media Preview Container */}
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-zinc-950 border-b border-zinc-800/80">
                      <img
                        src={project.coverSrc}
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out will-change-transform"
                        loading="lazy"
                      />

                      {/* Gradient vignette */}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#111114] via-transparent to-black/40" />

                      {/* Floating Badges with 3D Depth */}
                      <div className="absolute top-3 inset-x-3 flex items-center justify-between gap-2 z-10">
                        <span className="font-mono text-[10px] px-2 py-0.5 rounded-md bg-zinc-950/85 text-zinc-200 border border-zinc-800 backdrop-blur-md shadow-sm">
                          {project.index} // {project.category}
                        </span>
                        {isFeatured ? (
                          <span className="flex items-center gap-1 font-mono text-[9px] px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 backdrop-blur-md">
                            <Sparkles className="w-2.5 h-2.5 text-emerald-400" />
                            <span>FEATURED</span>
                          </span>
                        ) : (
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-mono border backdrop-blur-md ${project.statusColor}`}>
                            {project.status}
                          </span>
                        )}
                      </div>

                      {/* Video/Preview Icon Indicator on Media */}
                      <div className="absolute bottom-3 right-3 z-10">
                        {project.videoSrc ? (
                          <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-zinc-950/90 text-[10px] font-mono text-zinc-300 border border-zinc-800 backdrop-blur-md group-hover:text-emerald-400 group-hover:border-emerald-500/40 transition-colors shadow-sm">
                            <Play className="w-3 h-3 fill-current text-emerald-400" />
                            <span>VIDEO DEMO</span>
                          </span>
                        ) : project.dashboards ? (
                          <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-zinc-950/90 text-[10px] font-mono text-zinc-300 border border-zinc-800 backdrop-blur-md group-hover:text-emerald-400 group-hover:border-emerald-500/40 transition-colors shadow-sm">
                            <BarChart3 className="w-3 h-3 text-emerald-400" />
                            <span>DASHBOARDS</span>
                          </span>
                        ) : null}
                      </div>
                    </div>

                    {/* Card Content */}
                    <div className="p-5 sm:p-6 flex flex-col justify-between flex-1 space-y-4">
                      <div className="space-y-2">
                        <div className="font-mono text-[10px] text-zinc-500 uppercase tracking-wider line-clamp-1">
                          {project.tag}
                        </div>

                        <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-emerald-400 transition-colors line-clamp-1">
                          {project.title}
                        </h3>

                        <p className="text-xs font-mono text-emerald-400/80 line-clamp-1">
                          {project.subtitle}
                        </p>

                        <p className="text-xs text-zinc-400 leading-relaxed line-clamp-2 pt-1 font-light">
                          {project.cardSummary}
                        </p>
                      </div>

                      {/* Card Bottom Meta & CTA */}
                      <div className="space-y-4 pt-2">
                        {/* Tech Pills (Show top 3) */}
                        <div className="flex flex-wrap gap-1.5">
                          {project.techStack.slice(0, 3).map((tech) => (
                            <span
                              key={tech}
                              className="px-2 py-0.5 rounded text-[10px] font-mono text-zinc-400 bg-zinc-900 border border-zinc-800"
                            >
                              {tech}
                            </span>
                          ))}
                          {project.techStack.length > 3 && (
                            <span className="px-1.5 py-0.5 rounded text-[10px] font-mono text-zinc-500 bg-zinc-900 border border-zinc-800">
                              +{project.techStack.length - 3}
                            </span>
                          )}
                        </div>

                        {/* Action Bar */}
                        <div className="pt-3 border-t border-zinc-800/80 flex items-center justify-between text-xs font-mono">
                          <span className="text-emerald-400 group-hover:text-emerald-300 font-semibold flex items-center gap-1 transition-colors">
                            <span>EXPLORE PROJECT</span>
                            <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                          </span>

                          {/* Direct External Links Quick Buttons */}
                          <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
                            {project.liveUrl && (
                              <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="p-1.5 rounded-md text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
                                title="Launch Live Application"
                              >
                                <ArrowUpRight className="w-3.5 h-3.5 text-emerald-400" />
                              </a>
                            )}
                            {project.githubUrl && (
                              <a
                                href={project.githubUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="p-1.5 rounded-md text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
                                title="View GitHub Repository"
                              >
                                <GithubIcon className="w-3.5 h-3.5" />
                              </a>
                            )}
                            {project.pdfUrl && (
                              <a
                                href={project.pdfUrl}
                                target="_blank"
                                rel="noreferrer"
                                download="ecommerce-support-architecture.pdf"
                                className="p-1.5 rounded-md text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
                                title="Download Architecture Spec PDF"
                              >
                                <FileText className="w-3.5 h-3.5 text-emerald-400" />
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </Project3DCard>
                </div>
              );
            })}
          </div>
        </div>

        {/* Dynamic Progress Line & Discoverability Footer */}
        <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          {/* Subtle Progress Bar */}
          <div className="flex-1 max-w-md h-1 bg-zinc-900 rounded-full overflow-hidden border border-zinc-800/60">
            <div
              className="h-full bg-emerald-400 rounded-full transition-all duration-300 ease-out"
              style={{
                width: `${Math.max(16, ((activeIndex + 1) / projects.length) * 100)}%`
              }}
            />
          </div>

          {/* Swipe / Navigation Hint */}
          <div className="flex items-center gap-3 text-xs font-mono text-zinc-500">
            <span className="hidden sm:inline">Use arrows, trackpad swipe, or keys (←/→) to navigate</span>
            <span className="sm:hidden">Swipe horizontally to discover all {projects.length} projects</span>
          </div>
        </div>
      </div>

      {/* Interactive Project Detail Modal */}
      {isModalOpen && (
        <Suspense fallback={null}>
          <ProjectDetailModal
            project={selectedProject}
            isOpen={isModalOpen}
            onClose={handleCloseModal}
            onOpenLightbox={onOpenLightbox}
          />
        </Suspense>
      )}
    </section>
  );
}
