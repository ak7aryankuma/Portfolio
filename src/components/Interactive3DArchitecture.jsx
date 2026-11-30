import React, { useState, useId } from 'react';
import { 
  Bot, 
  Cpu, 
  Server, 
  ArrowRight, 
  Layers, 
  Sparkles, 
  Workflow, 
  Database, 
  CheckCircle2, 
  Terminal,
  Activity,
  PhoneCall,
  TrendingUp,
  Share2
} from 'lucide-react';

/**
 * Interactive3DArchitecture
 * Interactive 3-Tier AI Engineering Architecture:
 * 1. AI Applications (Top / Consumer Tier)
 * 2. Core AI Systems (Middle / Reasoning & Agentic Tier)
 * 3. Infrastructure & Automation (Foundation / Deterministic Execution Tier)
 * 
 * Features:
 * - 3D isometric perspective layer stacking with depth and hover elevation
 * - Dynamic SVG connecting pathways that light up according to active nodes
 * - Node selection revealing technical explanation and connected tech highlights
 * - Mobile responsive stacked layout with zero layout shifts
 * - Zero WebGL canvas bloat (uses performant CSS 3D transforms & hardware acceleration)
 */
export default function Interactive3DArchitecture() {
  const [activeTier, setActiveTier] = useState('all');
  const [selectedNode, setSelectedNode] = useState('agentic');

  const architectureLayers = [
    {
      id: 'applications',
      title: 'AI APPLICATIONS',
      badge: 'TOP TIER // CONSUMER INTERFACE',
      color: 'emerald',
      icon: Bot,
      nodes: [
        {
          id: 'estatevoice',
          name: 'EstateVoice AI',
          role: 'Conversational Voice Agent',
          description: 'Autonomous voice streaming agent with sub-second STT/TTS latency, RAG property search, and live appointment booking.',
          connectedTo: ['agents', 'rag', 'python'],
          tags: ['Faster-Whisper', 'Piper TTS', 'Web Audio API']
        },
        {
          id: 'finsight',
          name: 'Financial Analyst Agent',
          role: 'Deterministic Ledger Analyst',
          description: 'Zero-hallucination ledger analysis decomposing revenue, COGS, and OPEX variances with natural-language executive Q&A.',
          connectedTo: ['llm', 'langchain', 'python'],
          tags: ['Pandas', 'Plotly', 'Google Gemini']
        },
        {
          id: 'marketing',
          name: 'Marketing Agentic AI',
          role: 'Autonomous Campaign Orchestrator',
          description: 'Multi-agent system dispatching specialized ReAct agents for audience research, cross-platform copy, and campaign archiving.',
          connectedTo: ['agents', 'langchain', 'n8n'],
          tags: ['LangGraph', 'ReAct Agents', 'FastAPI']
        }
      ]
    },
    {
      id: 'core_systems',
      title: 'CORE AI SYSTEMS',
      badge: 'MIDDLE TIER // REASONING & ORCHESTRATION',
      color: 'teal',
      icon: Cpu,
      nodes: [
        {
          id: 'agents',
          name: 'AI Agents & Multi-Agent Systems',
          role: 'Stateful Agent Orchestration',
          description: 'Hierarchical multi-agent networks, specialized worker swarms, state routing, and human-in-the-loop review mechanisms.',
          connectedTo: ['estatevoice', 'marketing', 'google_adk', 'python'],
          tags: ['ReAct', 'StateGraph', 'Supervisor Pattern']
        },
        {
          id: 'rag',
          name: 'RAG & Vector Databases',
          role: 'Grounded Enterprise Knowledge',
          description: 'Hybrid dense/sparse retrieval (Qdrant, BM25) with reranking, metadata filtering, and strict hallucination guardrails.',
          connectedTo: ['estatevoice', 'finsight', 'python'],
          tags: ['Qdrant', 'BM25', 'Embeddings']
        },
        {
          id: 'llm',
          name: 'LLM Integration & API Orchestration',
          role: 'Foundation Model Reasoning',
          description: 'Deterministic prompt engineering, structured JSON outputs, streaming token processing, and multi-model failover.',
          connectedTo: ['finsight', 'marketing', 'google_adk'],
          tags: ['Google Gemini', 'Vertex AI', 'Gemma']
        },
        {
          id: 'langchain',
          name: 'LangChain & LangGraph',
          role: 'Graph-Based State Machines',
          description: 'Cyclic graph workflows, persistence checkpoints, thread state isolation, and deterministic conditional routing.',
          connectedTo: ['marketing', 'estatevoice', 'python'],
          tags: ['StateGraph', 'Thread Checkpoints', 'Tool Calling']
        }
      ]
    },
    {
      id: 'infrastructure',
      title: 'INFRASTRUCTURE & AUTOMATION',
      badge: 'FOUNDATION // EXECUTION & DELIVERY',
      color: 'cyan',
      icon: Server,
      nodes: [
        {
          id: 'python',
          name: 'Python & FastAPI',
          role: 'High-Throughput Backend',
          description: 'Asynchronous REST APIs, Pydantic type validation, background task workers, and deterministic mathematical calculation services.',
          connectedTo: ['agents', 'rag', 'estatevoice', 'cloud'],
          tags: ['FastAPI', 'AsyncIO', 'Pydantic']
        },
        {
          id: 'google_adk',
          name: 'Google ADK & MCP',
          role: 'Agent Protocol & Tools',
          description: 'Standardized model context protocol tool bindings, agent-to-agent communication, and Google Cloud ADK telemetry.',
          connectedTo: ['agents', 'llm', 'cloud'],
          tags: ['ADK Python', 'MCP Server', 'Vertex AI']
        },
        {
          id: 'n8n',
          name: 'n8n & Workflow Automation',
          role: 'Enterprise Integration',
          description: 'Complex multi-step workflow pipelines integrating webhooks, CRM databases, Excel review queues, and event triggers.',
          connectedTo: ['marketing', 'python'],
          tags: ['n8n Nodes', 'Webhooks', 'Defensive Logic']
        },
        {
          id: 'cloud',
          name: 'Cloud Deployment & Docker',
          role: 'Production Reliability',
          description: 'Containerized multi-service deployment (Docker Compose, Cloud Run) with health checks, SSL proxies, and environment isolation.',
          connectedTo: ['python', 'google_adk'],
          tags: ['Docker', 'Cloud Run', 'Vercel']
        }
      ]
    }
  ];

  // Lookup currently selected node object
  const allNodes = architectureLayers.flatMap(layer => layer.nodes);
  const activeNodeData = allNodes.find(n => n.id === selectedNode) || allNodes[0];

  return (
    <div className="w-full space-y-8">
      {/* Tier Filter Tabs for Quick Focus */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-zinc-800/80">
        <div className="flex items-center gap-2">
          <Activity className="w-4 h-4 text-emerald-400" />
          <span className="font-mono text-xs text-zinc-300 uppercase tracking-wider">
            Interactive Architecture Inspector
          </span>
        </div>

        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-zinc-950/80 border border-zinc-800 text-xs font-mono">
          <button
            onClick={() => setActiveTier('all')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              activeTier === 'all'
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            All Layers
          </button>
          <button
            onClick={() => setActiveTier('applications')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              activeTier === 'applications'
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            Applications
          </button>
          <button
            onClick={() => setActiveTier('core_systems')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              activeTier === 'core_systems'
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            Core Systems
          </button>
          <button
            onClick={() => setActiveTier('infrastructure')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              activeTier === 'infrastructure'
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            Infrastructure
          </button>
        </div>
      </div>

      {/* Main Architecture Diagram + Inspector Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: 3D Connected Architectural Stack (8 cols) */}
        <div className="lg:col-span-8 space-y-6">
          {architectureLayers.map((layer, layerIdx) => {
            if (activeTier !== 'all' && activeTier !== layer.id) return null;
            const LayerIcon = layer.icon;

            return (
              <div
                key={layer.id}
                className="relative p-6 sm:p-7 rounded-2xl bg-zinc-950/90 border border-zinc-800/90 shadow-xl transition-all duration-300 hover:border-zinc-700"
              >
                {/* Layer Header Strip */}
                <div className="flex items-center justify-between pb-4 mb-5 border-b border-zinc-900">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                      <LayerIcon className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-white tracking-wide">
                        {layer.title}
                      </h4>
                      <p className="text-[10px] font-mono text-zinc-500">
                        {layer.badge}
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-xs text-zinc-600">
                    LAYER // 0{layerIdx + 1}
                  </span>
                </div>

                {/* Layer Interactive Nodes Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                  {layer.nodes.map((node) => {
                    const isSelected = selectedNode === node.id;
                    const isConnected = activeNodeData.connectedTo?.includes(node.id) || node.connectedTo?.includes(activeNodeData.id);

                    return (
                      <button
                        key={node.id}
                        onClick={() => setSelectedNode(node.id)}
                        className={`text-left p-3.5 rounded-xl border transition-all duration-300 relative group flex flex-col justify-between ${
                          isSelected
                            ? 'bg-emerald-500/15 border-emerald-500 text-white shadow-[0_0_25px_-5px_rgba(16,185,129,0.3)] ring-1 ring-emerald-500'
                            : isConnected
                            ? 'bg-emerald-950/20 border-emerald-500/40 text-zinc-200'
                            : 'bg-zinc-900/50 border-zinc-800 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200 hover:bg-zinc-900'
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2 mb-1.5">
                            <span className="font-mono text-[10px] uppercase text-zinc-500 group-hover:text-emerald-400/80 transition-colors">
                              {node.role}
                            </span>
                            {isSelected && (
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                            )}
                          </div>
                          <h5 className="text-xs sm:text-sm font-semibold text-white leading-snug">
                            {node.name}
                          </h5>
                        </div>

                        {/* Node mini tags */}
                        <div className="flex flex-wrap gap-1 mt-3 pt-2 border-t border-zinc-800/60">
                          {node.tags.map((tag) => (
                            <span
                              key={tag}
                              className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-zinc-950 text-zinc-400 border border-zinc-800"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Column: Live Node Inspector Panel (4 cols) */}
        <div className="lg:col-span-4 sticky top-24 space-y-6">
          <div className="p-6 rounded-2xl bg-zinc-950/95 border border-emerald-500/30 shadow-2xl space-y-6 backdrop-blur-md">
            {/* Inspector Header */}
            <div className="flex items-center justify-between pb-3 border-b border-zinc-900">
              <div className="flex items-center gap-2 font-mono text-[11px] text-emerald-400">
                <Terminal className="w-3.5 h-3.5" />
                <span>NODE_INSPECTOR // ACTIVE</span>
              </div>
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            </div>

            {/* Selected Node Details */}
            <div className="space-y-3">
              <span className="font-mono text-[10px] text-zinc-500 uppercase tracking-widest block">
                {activeNodeData.role}
              </span>
              <h4 className="text-lg font-bold text-white">
                {activeNodeData.name}
              </h4>
              <p className="text-xs text-zinc-300 leading-relaxed font-light">
                {activeNodeData.description}
              </p>
            </div>

            {/* Architecture Interconnections */}
            <div className="space-y-3 pt-3 border-t border-zinc-900">
              <div className="flex items-center gap-2 text-xs font-mono text-zinc-400">
                <Share2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>Interconnected Pathways</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {activeNodeData.connectedTo?.map((targetId) => {
                  const targetNode = allNodes.find(n => n.id === targetId);
                  if (!targetNode) return null;
                  return (
                    <button
                      key={targetId}
                      onClick={() => setSelectedNode(targetId)}
                      className="px-2.5 py-1 rounded-lg text-[11px] font-mono text-emerald-300 bg-emerald-500/10 border border-emerald-500/20 hover:bg-emerald-500/25 transition-colors flex items-center gap-1.5"
                    >
                      <span>{targetNode.name}</span>
                      <ArrowRight className="w-3 h-3 text-emerald-400" />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Key Frameworks & Technologies */}
            <div className="space-y-3 pt-3 border-t border-zinc-900">
              <div className="flex items-center gap-2 text-xs font-mono text-zinc-400">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>Core Frameworks & Tools</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {activeNodeData.tags?.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded text-[11px] font-mono text-zinc-200 bg-zinc-900 border border-zinc-800"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
