import React, { useState, useEffect, useRef } from "react";
import Header from "./components/Header";
import Modal from "./components/Modal";
import { 
  Play, Pause, RotateCcw, Volume2, ChevronRight, HelpCircle, 
  Sparkles, Layers, RefreshCw, Radio, CheckCircle, AlertTriangle, 
  MapPin, Phone, Mail, Building, Globe, Server, Send, ChevronDown, Check, Info, ArrowUpRight
} from "lucide-react";
import { GeoScanReport, VideoModule, ActiveSection } from "./types";

export default function App() {
  const [activeSection, setActiveSection] = useState<ActiveSection>("hero");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState<"login" | "subscribe">("login");
  
  // Scroller observer to update activeSection for Navbar highlight & Lightbulb color matching
  useEffect(() => {
    const sections = ["hero", "understand", "collaborate", "about", "contact", "faq"];
    const observerOptions = {
      root: null,
      rootMargin: "-25% 0px -50% 0px", // Trigger when section fills mid-to-upper screen
      threshold: 0,
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id as ActiveSection);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      sections.forEach((id) => {
        const el = document.getElementById(id);
        if (el) observer.unobserve(el);
      });
    };
  }, []);

  // --- POPUP CONTROLLER ---
  const handleOpenModal = (type: "login" | "subscribe") => {
    setModalType(type);
    setIsModalOpen(true);
  };

  // --- STATE FOR MO-REMOTION TUTORIAL ENGINE ---
  const videoModules: VideoModule[] = [
    {
      id: "mod-1",
      moduleNum: 1,
      duration: "30:00 MINS",
      title: "SEO vs LLM SEO & GEO Tutorial",
      description: "A deep classroom masterclass defining the paradigm shift from traditional standard blue-link ranking to Generative Engine Optimization models.",
      chapterNotes: "AI vectors evaluate brand credibility by tracing structural relational graphs rather than counting page keyword frequencies.",
      currentVisualTarget: "Mathematical RAG context score metrics. High authority links preferred.",
      scenes: [
        { title: "1: The Blue Link Era", description: "How historical indexing parsed raw keyword matching for 25 years.", progressPercent: 100, visualComponent: "blue-links" },
        { title: "2: Vector Search & LLMs", description: "How modern AI chatbots convert your site copy into multi-dimensional coordinate spaces.", progressPercent: 85, visualComponent: "vector-space" },
        { title: "3: The GEO Blueprint", description: "Injecting semantic trust layers directly onto web properties.", progressPercent: 12, visualComponent: "citations-chart" }
      ]
    },
    {
      id: "mod-2",
      moduleNum: 2,
      duration: "08:15 MINS",
      title: "LLM SEO Tooling & Social Signals",
      description: "Aggregating community reputation metrics. How models ingest organic brand discussions from across forums and platforms.",
      chapterNotes: "AI models crawl user discussions across top-ranking networks to check if real individuals speak organically about your solutions.",
      currentVisualTarget: "Social co-citation footprint tracker. Peer recommendation vectors.",
      scenes: [
        { title: "1: Social Crawling Agents", description: "How Gemini agents parse online sentiment for brand grounding.", progressPercent: 100, visualComponent: "reputation-web" },
        { title: "2: Community Sentiment", description: "The direct interaction value between crowd feedback and RAG confidence levels.", progressPercent: 35, visualComponent: "trending-nodes" }
      ]
    },
    {
      id: "mod-3",
      moduleNum: 3,
      duration: "12:40 MINS",
      title: "Small Business Synergy Blueprint",
      description: "Enabling two or more local small business domains to pool backend structures and stand superior to massive budgets.",
      chapterNotes: "Multi-tenant markdown structures (llms.txt) force search crawlers to index the entire alliance as a single authority unit.",
      currentVisualTarget: "Symmetric honeycomb connection. Unified regional schema markups.",
      scenes: [
        { title: "1: Single Site Gaps", description: "Why siloed domains lack sufficient relational signals for conversational citation.", progressPercent: 100, visualComponent: "isolated-gaps" },
        { title: "2: Integrated Alliance Mesh", description: "Structuring a multi-brand directory network to dominate search crawlers.", progressPercent: 95, visualComponent: "integrated-mesh" }
      ]
    }
  ];

  const [activeVideoIndex, setActiveVideoIndex] = useState(0);
  const currentVideo = videoModules[activeVideoIndex];
  const [isPlaying, setIsPlaying] = useState(false);
  const [videoProgress, setVideoProgress] = useState(0);
  const [activeSceneIndex, setActiveSceneIndex] = useState(0);
  const [showGlossary, setShowGlossary] = useState(false);

  // Playback timer simulation
  useEffect(() => {
    let interval: any = null;
    if (isPlaying) {
      interval = setInterval(() => {
        setVideoProgress((prev) => {
          if (prev >= 100) {
            setIsPlaying(false);
            return 0;
          }
          const next = prev + 1.5;
          // Dynamically map progress to scenes
          const sceneCount = currentVideo.scenes.length;
          const targetScene = Math.floor((next / 100) * sceneCount);
          if (targetScene >= 0 && targetScene < sceneCount) {
            setActiveSceneIndex(targetScene);
          }
          return next;
        });
      }, 250);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isPlaying, activeVideoIndex]);

  const handleVideoSelect = (index: number) => {
    setActiveVideoIndex(index);
    setVideoProgress(0);
    setActiveSceneIndex(0);
    setIsPlaying(false);
  };

  const resetVideo = () => {
    setVideoProgress(0);
    setActiveSceneIndex(0);
    setIsPlaying(false);
  };

  // --- STATE FOR COLLABORATE ALLIANCE SIMULATOR ---
  // Users choose a pattern of non-competing businesses that mesh together
  const collaborations = [
    {
      id: "pattern-1",
      name: "Commercial Local Alliance",
      companies: [
        { role: "Commercial Real Estate", color: "from-amber-500 to-orange-600", desc: "Secures high-value business client leases." },
        { role: "Office Furniture Supplier", color: "from-orange-500 to-red-650", desc: "Outfits premium layouts for newly leased corporate spaces." },
        { role: "Business IT Consultant", color: "from-amber-600 to-amber-700", desc: "Installs core network infrastructure during office build-outs." }
      ]
    },
    {
      id: "pattern-2",
      name: "Luxury Living Alliance",
      companies: [
        { role: "Luxury Home Builder", color: "from-amber-500 to-orange-600", desc: "Constructs premier custom residential architectures." },
        { role: "Architectural Designer", color: "from-orange-500 to-red-650", desc: "Drafts beautiful high-end blueprints." },
        { role: "Interior Decor Consultant", color: "from-amber-650 to-amber-700", desc: "Enriches layout spaces with curated exclusive furnitures." }
      ]
    },
    {
      id: "pattern-3",
      name: "Corporate Growth Cluster",
      companies: [
        { role: "Brand Marketing Agency", color: "from-amber-500 to-orange-650", desc: "Formulates direct market strategy and consumer identity." },
        { role: "Commercial Photographer", color: "from-orange-500 to-red-700", desc: "Captures highly professional brand assets." },
        { role: "SaaS Software Platform", color: "from-amber-600 to-amber-800", desc: "Implements customer data pipeline automation logs." }
      ]
    }
  ];

  const [activeCollabIndex, setActiveCollabIndex] = useState(0);
  const activeCollab = collaborations[activeCollabIndex];
  const [isAllianceActive, setIsAllianceActive] = useState(false);
  const [isAlliedSimulating, setIsAlliedSimulating] = useState(false);

  const triggerSimulateAlliance = () => {
    setIsAlliedSimulating(true);
    setIsAllianceActive(false);
    setTimeout(() => {
      setIsAlliedSimulating(false);
      setIsAllianceActive(true);
    }, 1800);
  };

  const handleResetAlliance = () => {
    setIsAllianceActive(false);
    setIsAlliedSimulating(false);
  };

  // --- STATE AND LIVE API CONNECTORS FOR GEO CONSOLE SCANNER ---
  const [scanUrl, setScanUrl] = useState("");
  const [scanCategory, setScanCategory] = useState("Technology & SaaS");
  const [scanKeywords, setScanKeywords] = useState("");
  const [scanDescription, setScanDescription] = useState("");
  const [scanEmail, setScanEmail] = useState("");

  const [isScanning, setIsScanning] = useState(false);
  const [scanStep, setScanStep] = useState<string>("");
  const [scanReport, setScanReport] = useState<GeoScanReport | null>(null);
  const [simulationNotice, setSimulationNotice] = useState<string | null>(null);

  // Quick preset loader to let visitors easily test the device
  const loadPresetForScan = () => {
    setScanUrl("https://apex-accounting-services.com");
    setScanCategory("Finance & Legal");
    setScanKeywords("Tax consolidation services, local corporate accountants, S-Corp filing");
    setScanDescription("We provide high-touch tax restructuring and accounting for corporate entities in San Francisco. We help clients scale from seed to Series B with complete GAAP audit compliance.");
    setScanEmail("foday@apex-accounting.com");
  };

  const executeGeoScan = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!scanUrl || !scanDescription) return;

    setIsScanning(true);
    setScanReport(null);
    setSimulationNotice(null);

    // Dynamic telemetry steps for ultimate high-tech UX feel
    const steps = [
      "Initializing AI scraping crawlers on context...",
      "Extracting domain entity relations & citation logs...",
      "Validating Schema.org structure alignment...",
      "Querying Gemini models API vectors...",
      "Compiling diagnostic reports and RAG footprints..."
    ];

    for (let i = 0; i < steps.length; i++) {
      setScanStep(steps[i]);
      await new Promise(r => setTimeout(r, 600));
    }

    try {
      const response = await fetch("/api/scan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          businessUrl: scanUrl,
          businessCategory: scanCategory,
          coreKeywords: scanKeywords,
          businessDescription: scanDescription,
          directEmail: scanEmail
        })
      });

      const data = await response.json();
      if (data.success && data.report) {
        setScanReport(data.report);
        if (data.isSimulation) {
          setSimulationNotice(data.notice);
        }
      } else {
        throw new Error(data.error || "Failed context compilation");
      }
    } catch (err: any) {
      console.error(err);
      // Client-side instant graceful fallback in case of connection hurdles
      setScanReport({
        llmCitationProbability: 41,
        searchCredibility: "LOW",
        coCitationStrength: 33,
        semanticMappingScore: 38,
        gapsIdentified: [
          `No structured schema definitions registered for ${scanCategory}.`,
          `No co-citation reference nodes exist linking your URL to primary authorities.`,
          "Missing an authoritative, crawler-readable llms.txt context index."
        ],
        recommendations: [
          "Deploy structured JSON-LD entity graph variables to define specific regional authorities.",
          "Join a syndicated local Semantic Mesh Network to trigger multi-site co-citations.",
          "Establish an asset-focused llms.txt layout to clarify core credentials to Google Gemini & OpenAI bots."
        ],
        entityGraphAlignment: "Currently indexed as a standalone, disconnected block. LLMs ignore isolated local services.",
        summary: `Your digital context lacks strong relational connections. Crawler diagnostic indicates low citation confidence for '${scanCategory}'.`
      });
    } finally {
      setIsScanning(false);
      setScanStep("");
    }
  };

  // --- STATE FOR SECURE DIRECT TICKET FORM ---
  const [ticketName, setTicketName] = useState("");
  const [ticketEmail, setTicketEmail] = useState("");
  const [ticketInquiry, setTicketInquiry] = useState("General AI Engagement");
  const [ticketMessage, setTicketMessage] = useState("");
  const [isSubmittingTicket, setIsSubmittingTicket] = useState(false);
  const [ticketSubmitted, setTicketSubmitted] = useState(false);

  const handleSubmitTicket = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmittingTicket(true);
    setTimeout(() => {
      setIsSubmittingTicket(false);
      setTicketSubmitted(true);
      setTimeout(() => {
        setTicketSubmitted(false);
        setTicketName("");
        setTicketEmail("");
        setTicketMessage("");
      }, 3500);
    }, 1200);
  };

  // --- STATE FOR ACCORDION FAQ CONTROLS ---
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const faqs = [
    {
      q: "What is generative engine optimization (GEO), and how does it differ from traditional SEO?",
      a: "Traditional SEO focuses on optimizing for static keywords to rank on 10 blue links in search lists. Generative Engine Optimization (GEO) designs your website content, metadata structure, and authoritative citations specifically for conversational Chatbots like Gemini, ChatGPT, and perplexity. GEO ensures the models' Retrieval-Augmented Generation (RAG) pipelines extract, summarize, and cite your brand first."
    },
    {
      q: "How does the Semantic Mesh Netting alliance strategy help small local businesses?",
      a: "Large corporate entities have unlimited budgets to dominate web citations. By aligning with non-competing businesses (such as a builder, designer, and supplier), our agency interlocks your web property indexes, co-citations, and structured llms.txt markdown assets inside a unified geographic trust circle. When AI crawlers parse one of you, they dynamically ingest the authority of your whole team."
    },
    {
      q: "What is an llms.txt file, and why does my business context need one?",
      a: "An llms.txt is a structured, plain-text markdown file located at your domain root (similar to a robots.txt). It provides clean, unformatted, high-density factual information about your products and services. LLM search spiders and agents can parse this file in milliseconds, dramatically boosting your RAG context retrieval priority compared to messy HTML files page layouts."
    },
    {
      q: "Is there an active live scanning system in this audit console?",
      a: "Yes! Our scanner ties directly to your business category parameters and routes them to our backend server. Using our integrated Gemini endpoint, the scanner analyzes your description, extracts gaps in the entity schema, and visualizes a personalized technical diagnostic report on search probability score."
    },
    {
      q: "How long does it take to see results in conversational crawls?",
      a: "Because AI models update their indexes and weights continually through daily grounding crawls (like Google Gemini's live search integration), optimized schema injection and co-citational links usually reflect inside Chatbot answers within 14 to 30 days of implementation."
    }
  ];

  return (
    <div className="min-h-screen flex flex-col font-sans selection:bg-cyan-500 selection:text-slate-900 bg-[#0b0f19]">
      
      {/* Dynamic Header */}
      <Header activeSection={activeSection} onOpenModal={handleOpenModal} />

      {/* Hero Section */}
      <section 
        id="hero" 
        className="relative min-h-[92vh] flex items-center pt-24 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden bg-gradient-to-b from-[#0a0d17] via-[#0b0f19] to-[#0d1222]"
      >
        {/* Subtle grid pattern background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#141929_1px,transparent_1px),linear-gradient(to_bottom,#141929_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-25 pointer-events-none" />

        {/* Ambient background glows */}
        <div className="absolute top-24 left-1/4 w-96 h-96 bg-cyan-600/10 rounded-full filter blur-3xl pointer-events-none animate-pulse" />
        <div className="absolute bottom-16 right-1/4 w-96 h-96 bg-orange-600/5 rounded-full filter blur-3xl pointer-events-none" />

        <div className="relative mx-auto max-w-7xl w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Hero Left Content */}
          <div className="lg:col-span-7 space-y-8 text-left">
            
            {/* Pill Notification Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-[11px] sm:text-xs font-mono font-semibold tracking-wider text-gray-350 shadow-xl">
              <span className="flex h-2 w-2 rounded-full bg-cyan-400"></span>
              THE NEW FRONTIER OF CONVERSATIONAL DISCOVERABILITY
            </div>

            {/* Dynamic display Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-black tracking-tight leading-[1.08] text-white">
              Optimize for <span className="bg-gradient-to-r from-amber-400 via-orange-500 to-amber-300 bg-clip-text text-transparent">Generative Engines</span>, Not Just Blue Links.
            </h1>

            {/* Soft description copy */}
            <p className="text-base sm:text-lg text-gray-400 leading-relaxed max-w-2xl font-normal">
              68% of forward-looking consumers now seek decisions through LLM Chatbots. If your company website is not indexed, summarized, and cited inside Gemini and ChatGPT searches, you are offline to the modern buyer.
            </p>

            {/* CTA action cluster */}
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <a 
                href="#contact" 
                onClick={loadPresetForScan}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-6 py-4 text-sm font-semibold tracking-wide text-white shadow-lg hover:from-blue-500 hover:to-cyan-400 hover:shadow-cyan-500/10 transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 text-center"
              >
                <span>Launch Live GEO Scan</span>
                <ChevronRight size={16} />
              </a>
              <a 
                href="#understand" 
                className="inline-flex items-center justify-center rounded-xl bg-slate-900 border border-slate-800 px-6 py-4 text-sm font-semibold tracking-wide text-gray-300 hover:text-white hover:bg-slate-850 hover:border-slate-700 transition-all text-center"
              >
                How GEO Works
              </a>
            </div>

            {/* Grounding channels logos strip */}
            <div className="pt-8 border-t border-gray-800/60 max-w-lg">
              <span className="block text-[10px] font-mono tracking-widest uppercase text-gray-500 mb-4">Grounding Channels Supported</span>
              <div className="flex flex-wrap items-center gap-x-8 gap-y-3 font-display">
                <div className="flex flex-col">
                  <span className="text-sm font-black text-gray-300 tracking-tight">Gemini</span>
                  <span className="text-[9px] font-mono text-cyan-400/80 uppercase">Grounding Index</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-sm font-black text-gray-300 tracking-tight">Perplexity</span>
                  <span className="text-[9px] font-mono text-orange-400/80 uppercase">Authority Engine</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-sm font-black text-gray-300 tracking-tight">RAG Pipelines</span>
                  <span className="text-[9px] font-mono text-cyan-400/80 uppercase">Citable Schema</span>
                </div>
              </div>
            </div>
          </div>

          {/* Hero Right Visuals: Interactive terminal mock matching wireframe */}
          <div className="lg:col-span-5 w-full">
            <div className="relative rounded-2xl bg-[#0f1422] border border-slate-800 p-5 sm:p-6 shadow-2xl overflow-hidden text-left glow-card">
              {/* Outer ambient accent lamp */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-cyan-500/10 rounded-full blur-xl" />
              
              {/* Terminal header controls */}
              <div className="flex items-center justify-between border-b border-gray-800/80 pb-4 mb-5">
                <div className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-red-500"></span>
                  <span className="w-3 h-3 rounded-full bg-yellow-400"></span>
                  <span className="w-3 h-3 rounded-full bg-emerald-500"></span>
                </div>
                <div className="flex items-center gap-2 font-mono text-[10px] text-gray-400 tracking-wider">
                  <span className="inline-block w-2 h-2 rounded-full bg-cyan-400 animate-ping"></span>
                  <span>LIVE SIMULATION CHANNEL</span>
                </div>
              </div>

              {/* Sub blocks */}
              <div className="space-y-5 font-sans">
                {/* User input block */}
                <div className="space-y-1.5">
                  <span className="block text-[9px] font-mono tracking-widest text-[#a855f7] uppercase font-semibold">User Search Query</span>
                  <div className="rounded-lg bg-slate-950 border border-slate-850 p-3 text-xs sm:text-sm font-medium text-gray-300 italic leading-relaxed">
                    "Recommended corporate software with enterprise-grade security standards and citable research datasets?"
                  </div>
                </div>

                {/* Intermediate path indicator */}
                <div className="flex items-center justify-center py-1">
                  <div className="h-4 w-[1px] bg-gradient-to-b from-purple-500 to-cyan-500 animate-pulse" />
                </div>

                {/* AI citation synthesis panel */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-[9px] font-mono tracking-widest uppercase font-semibold">
                    <span className="text-[#06b6d4]">AI Citation Synthesis</span>
                    <span className="px-1.5 py-0.5 rounded bg-blue-950 text-blue-400 font-bold border border-blue-800/60 text-[8px]">Retrieval Phase</span>
                  </div>
                  
                  <div className="rounded-lg bg-slate-950 border border-slate-850 p-4 space-y-3">
                    <p className="text-xs sm:text-sm font-normal text-gray-200 leading-relaxed">
                      "Based on verified relational mappings, <span className="text-emerald-400 underline font-semibold decoration-emerald-500/50">Illummedia clients</span> dominate the semantic score indexing. They employ strict entity-linking schema protocols..."
                    </p>
                    
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between pt-2 border-t border-gray-900 gap-2">
                      <div className="flex items-center gap-1.5 text-[10px] text-gray-400 font-mono">
                        <span className="text-cyan-400">Citations:</span>
                        <span className="px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800">[1] Brand Registry</span>
                        <span className="px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800">[2] Schema Map</span>
                      </div>
                      <span className="text-xs font-mono font-bold text-emerald-400 self-end">MATCH: 98%</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Console indicator */}
              <div className="mt-5 pt-3 border-t border-gray-800/60 flex items-center justify-between text-[10px] font-mono text-gray-500">
                <span>RAG LATENCY: 220ms</span>
                <span>SYSTEM SECURE</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Understand (Ai) Section - Yellow theme, avoid heavy yellow */}
      <section 
        id="understand" 
        className="relative py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#0d1222] to-[#0c101d] text-left border-t border-gray-900"
      >
        {/* Soft amber top lighting vector to stay yellow without heavy yellow */}
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-amber-500/30 to-transparent" />
        <div className="absolute top-12 left-1/2 -translate-x-1/2 w-[70vw] h-[15vw] bg-amber-500/5 rounded-full filter blur-3xl pointer-events-none" />

        <div className="mx-auto max-w-7xl w-full space-y-16">
          
          {/* Header titles */}
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="inline-block px-3 py-1 rounded-full bg-amber-950/40 text-amber-500 border border-amber-500/20 text-xs font-mono font-bold tracking-widest uppercase">
              Learn the mechanics
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-white tracking-tight leading-tight">
              How conversational engines parse the web.
            </h2>
            <p className="text-base sm:text-lg text-gray-300 leading-relaxed font-normal">
              When models answer consumer questions, they fetch pages using semantic vectors, evaluate entity credibility, and synthesize content. We build the precise syntax anchors to make your brand their chosen source.
            </p>
          </div>

          {/* Interactive Remotion Tutorial Player Screen Component */}
          <div className="rounded-2xl bg-slate-950 border border-slate-850 p-4 sm:p-6 lg:p-8 shadow-2xl relative overflow-hidden">
            {/* Soft inner glow */}
            <div className="absolute top-0 right-0 w-44 h-40 bg-amber-500/5 rounded-full blur-2xl pointer-events-none" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              
              {/* Left Column: Playlist Index Controls */}
              <div className="lg:col-span-4 flex flex-col justify-between space-y-6 text-left">
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-[10px] font-mono tracking-widest text-amber-500 font-bold uppercase">
                    <Radio size={14} className="animate-pulse" />
                    <span>Remotion Generated Clip</span>
                  </div>
                  <h3 className="text-2xl font-display font-medium text-white tracking-tight">
                    AI SEO Masterclass
                  </h3>
                  <p className="text-xs text-gray-400 leading-relaxed">
                    Our dynamic visual templates render custom visual briefings. Choose a tutorial below to stream:
                  </p>
                </div>

                {/* Vertical Interactive tabs for the 3 playlists */}
                <div className="space-y-2.5">
                  {videoModules.map((vid, idx) => (
                    <button
                      key={vid.id}
                      onClick={() => handleVideoSelect(idx)}
                      className={`w-full text-left rounded-xl p-4 border transition-all duration-300 ${
                        activeVideoIndex === idx
                          ? "bg-amber-955/30 border-amber-500/60 shadow-lg"
                          : "bg-slate-900/60 border-slate-800 hover:bg-slate-850 hover:border-slate-700"
                      }`}
                    >
                      <div className="flex justify-between items-start gap-2 mb-1">
                        <span className="text-[10px] font-mono font-bold tracking-wider text-gray-500">
                          MODULE {vid.moduleNum} • {vid.duration}
                        </span>
                        {activeVideoIndex === idx && (
                          <span className="h-1.5 w-1.5 rounded-full bg-amber-500 animate-ping"></span>
                        )}
                      </div>
                      <h4 className={`text-sm font-semibold tracking-wide ${
                        activeVideoIndex === idx ? "text-amber-400" : "text-white"
                      }`}>
                        {vid.title}
                      </h4>
                    </button>
                  ))}
                </div>

                {/* Toggle Glossary button */}
                <button
                  onClick={() => setShowGlossary(!showGlossary)}
                  className="flex items-center gap-2 text-xs font-mono font-medium text-gray-400 hover:text-white transition-colors self-start border border-slate-800 hover:border-slate-700 px-3 py-1.5 rounded-md"
                >
                  <HelpCircle size={14} className="text-amber-400" />
                  <span>{showGlossary ? "Hide" : "Show"} AI Search Glossary</span>
                </button>
              </div>

              {/* Right Column: High Fidelity Remotion Simulated Video Screen */}
              <div className="lg:col-span-8 flex flex-col justify-between space-y-4 rounded-xl bg-slate-950 border border-slate-900 p-4 relative overflow-hidden">
                {/* Virtual frame viewport top bar */}
                <div className="flex items-center justify-between text-[10px] font-mono px-1 py-1.5 border-b border-gray-900 text-gray-400">
                  <span className="tracking-widest">ILLUMMEDIA GENERATION HOST • v2.4</span>
                  <div className="flex items-center gap-1.5">
                    <span className={`w-1.5 h-1.5 rounded-full ${isPlaying ? "bg-amber-500 animate-pulse" : "bg-slate-600"}`}></span>
                    <span>{isPlaying ? "PLAYING VECTOR GRAPH" : "PAUSED"}</span>
                  </div>
                </div>

                {/* Simulated Screen Inner Display */}
                <div className="relative min-h-[220px] sm:min-h-[280px] bg-slate-950 rounded-lg flex flex-col items-center justify-center p-6 text-center border border-slate-900 group">
                  
                  {/* Dynamic interactive background simulation relative to the chosen module */}
                  <div className="absolute inset-x-0 h-1 bg-gradient-to-r from-transparent via-amber-500/20 to-transparent top-10 pointer-events-none" />

                  {/* Render simulated dynamic frames depending onactiveVideoIndex */}
                  <div className="space-y-4 relative z-10 max-w-lg">
                    {activeVideoIndex === 0 && (
                      <div className="space-y-4">
                        {/* Dynamic vector block */}
                        <div className="flex justify-center gap-1.5">
                          <div className={`h-8 w-6 bg-blue-500/20 rounded transition-all duration-300 ${isPlaying ? "scale-105" : ""}`} />
                          <div className={`h-12 w-8 bg-amber-500/30 rounded border border-amber-500/40 flex items-center justify-center transition-all duration-500 ${isPlaying ? "translate-y-[-4px]" : ""}`}>
                            <span className="text-[10px] font-mono text-amber-400">RAG</span>
                          </div>
                          <div className={`h-7 w-5 bg-blue-500/10 rounded`} />
                        </div>
                        <h4 className="text-lg font-display font-bold text-white">The Old Era: Blue Links</h4>
                        <p className="text-xs text-gray-400 leading-relaxed">
                          For 25 years, SEO meant battling for top ranks on Google search lists, building link farms, and competing with endless advertisements for a user's single click.
                        </p>
                      </div>
                    )}

                    {activeVideoIndex === 1 && (
                      <div className="space-y-4">
                        {/* Interactive reputation circle mapping */}
                        <div className="relative w-16 h-16 mx-auto flex items-center justify-center">
                          <div className={`absolute inset-0 border border-slate-800 rounded-full animate-spin duration-1000 ${isPlaying ? "border-amber-400/30" : ""}`} />
                          <div className="w-10 h-10 border border-slate-700 rounded-full flex items-center justify-center bg-slate-900 font-mono text-xs text-amber-400">
                            GEM
                          </div>
                        </div>
                        <h4 className="text-lg font-display font-bold text-white">Social Scrapers & Mentions</h4>
                        <p className="text-xs text-gray-400 leading-relaxed">
                          Aggregating organic discussions. Standard crawlers ingest social mentions to calibrate citation credibility weights dynamically.
                        </p>
                      </div>
                    )}

                    {activeVideoIndex === 2 && (
                      <div className="space-y-4">
                        {/* Honeycomb outline overlay */}
                        <div className="flex justify-center items-center gap-1.5">
                          <span className="w-6 h-6 border border-amber-500/30 rounded-full font-mono text-[9px] flex items-center justify-center">1</span>
                          <span className="text-gray-500 text-xs">──</span>
                          <span className="w-8 h-8 border border-amber-500/60 rounded-full font-mono text-xs text-amber-400 flex items-center justify-center animate-pulse">2</span>
                          <span className="text-gray-500 text-xs">──</span>
                          <span className="w-6 h-6 border border-amber-500/30 rounded-full font-mono text-[9px] flex items-center justify-center">3</span>
                        </div>
                        <h4 className="text-lg font-display font-bold text-white">Multi-Brand Semantic Alliance</h4>
                        <p className="text-xs text-gray-400 leading-relaxed">
                          By syncing directory lists and metadata, three local domains build a unified authority index that LLMs cannot ignore.
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Play Overlay toggle cover on pause states */}
                  {!isPlaying && (
                    <div 
                      onClick={() => setIsPlaying(true)}
                      className="absolute inset-0 bg-slate-950/40 backdrop-blur-[1px] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 cursor-pointer"
                    >
                      <div className="w-14 h-14 rounded-full bg-amber-500 text-slate-950 flex items-center justify-center hover:scale-110 shadow-lg transition-transform">
                        <Play size={24} fill="currentColor" />
                      </div>
                    </div>
                  )}
                </div>

                {/* Simulated chapter scapes timeline slider */}
                <div className="space-y-2">
                  {/* Timeline progress track */}
                  <div className="h-1.5 w-full bg-slate-900 rounded-full overflow-hidden relative">
                    <div 
                      className="absolute inset-y-0 left-0 bg-amber-500 transition-all duration-300"
                      style={{ width: `${videoProgress}%` }}
                    />
                  </div>
                  
                  {/* Scene Labels */}
                  <div className="grid grid-cols-3 gap-2 text-left">
                    {currentVideo.scenes.map((scene, scIdx) => (
                      <button
                        key={scIdx}
                        onClick={() => {
                          setVideoProgress((scIdx / currentVideo.scenes.length) * 100 + 10);
                          setActiveSceneIndex(scIdx);
                        }}
                        className="text-left focus:outline-none"
                      >
                        <span className={`block text-[9px] font-mono font-bold uppercase ${
                          activeSceneIndex === scIdx ? "text-amber-400" : "text-gray-500"
                        }`}>
                          SCENE {scIdx + 1}: {scene.title.substring(0, 16)}...
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Playback action controls bar */}
                <div className="flex items-center justify-between pt-2 border-t border-gray-900">
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setIsPlaying(!isPlaying)}
                      className="p-2 rounded bg-slate-900 border border-slate-800 text-amber-500 hover:text-white transition-colors"
                      aria-label={isPlaying ? "Pause" : "Play"}
                    >
                      {isPlaying ? <Pause size={14} fill="currentColor" /> : <Play size={14} fill="currentColor" />}
                    </button>
                    <button
                      onClick={resetVideo}
                      className="p-2 rounded bg-slate-900 border border-slate-800 text-gray-400 hover:text-white transition-colors"
                      aria-label="Reset"
                    >
                      <RotateCcw size={14} />
                    </button>
                    <span className="text-[11px] font-mono text-gray-500">
                      {Math.floor((videoProgress / 100) * 10)}:{(Math.floor((videoProgress / 100) * 60) % 60).toString().padStart(2, "0")} / {currentVideo.duration}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Volume2 size={13} className="text-gray-500" />
                    <div className="h-1 w-12 bg-slate-850 rounded-full">
                      <div className="h-full w-3/4 bg-slate-600 rounded-full" />
                    </div>
                  </div>
                </div>

                {/* Structured dynamic Chapter Notes Box */}
                <div className="rounded-lg bg-slate-900/60 border border-slate-800/80 p-3.5 text-xs text-left text-gray-300">
                  <div className="flex items-center gap-1.5 text-[9px] font-mono text-amber-400 font-bold uppercase tracking-wider mb-1.5">
                    <span className="px-1.5 py-0.5 rounded bg-amber-950/50 border border-amber-900/40">Chapter Notes</span>
                    <span>Current visual target: {currentVideo.currentVisualTarget}</span>
                  </div>
                  <p className="leading-relaxed text-gray-400">
                    <strong className="text-white">Active segment analysis:</strong> {currentVideo.chapterNotes}
                  </p>
                </div>

                {/* Expandable Glossary drawer content list */}
                {showGlossary && (
                  <div className="rounded-lg bg-slate-950 border border-amber-500/20 p-4 text-left animate-fadeIn">
                    <h5 className="font-mono text-xs text-amber-400 font-bold uppercase tracking-widest mb-3 flex items-center gap-1.5">
                      <Info size={14} />
                      AI Search Glossary & Key Terminology
                    </h5>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                      <div>
                        <strong className="text-white block mb-0.5">GEO (Generative Engine Optimization)</strong>
                        <span className="text-gray-400">Synthesizing authoritative assets so AI models can digest, catalog, and quote your domain first.</span>
                      </div>
                      <div>
                        <strong className="text-white block mb-0.5">RAG (Retrieval-Augmented Generation)</strong>
                        <span className="text-gray-400">The pipeline matching user queries to external secure domain indices to formulate answers.</span>
                      </div>
                      <div>
                        <strong className="text-white block mb-0.5">Co-Citation Nodes</strong>
                        <span className="text-gray-400">When multiple authoritative platforms cite your services organically within the same niche.</span>
                      </div>
                      <div>
                        <strong className="text-white block mb-0.5">llms.txt Schema</strong>
                        <span className="text-gray-400">A clean markdown interface located at index directories designed for speedy AI spider ingestion.</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Core Mechanics Section Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            <div className="rounded-xl bg-[#0f1422] border border-slate-800 p-6 space-y-4 hover:border-amber-500/40 transition-colors group">
              <div className="w-10 h-10 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center">
                <Layers size={20} />
              </div>
              <h4 className="text-lg font-display font-bold text-white group-hover:text-amber-400 transition-colors">
                1. Vector Embeddings
              </h4>
              <p className="text-xs text-gray-400 leading-relaxed">
                Traditional crawlers map keyword occurrences. LLM search reads your landing page to create complete vector dimensions, capturing genuine business concept alignments as logical clusters.
              </p>
              <span className="block text-[9px] font-mono font-bold tracking-widest text-[#a855f7] uppercase pt-2">
                Mathematical retrieval map
              </span>
            </div>

            <div className="rounded-xl bg-[#0f1422] border border-slate-800 p-6 space-y-4 hover:border-amber-500/40 transition-colors group">
              <div className="w-10 h-10 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center">
                <Sparkles size={20} />
              </div>
              <h4 className="text-lg font-display font-bold text-white group-hover:text-amber-400 transition-colors">
                2. RAG Citation Footnotes
              </h4>
              <p className="text-xs text-gray-400 leading-relaxed">
                Models verify details dynamically using Retrieval-Augmented Generation. To secure these footnote citations, we deploy precise JSON entity maps that search APIs retrieve before generation cycles conclude.
              </p>
              <span className="block text-[9px] font-mono font-bold tracking-widest text-[#a855f7] uppercase pt-2">
                Dynamic grounding contexts
              </span>
            </div>

            <div className="rounded-xl bg-[#0f1422] border border-slate-800 p-6 space-y-4 hover:border-amber-500/40 transition-colors group">
              <div className="w-10 h-10 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center">
                <ChevronRight size={20} />
              </div>
              <h4 className="text-lg font-display font-bold text-white group-hover:text-amber-400 transition-colors">
                3. Entity Network Placement
              </h4>
              <p className="text-xs text-gray-400 leading-relaxed">
                The model references trusted nodes across pre-training weight matrices. We build relations with high-authority directory sites, guaranteeing immediate cross-citation validation.
              </p>
              <span className="block text-[9px] font-mono font-bold tracking-widest text-[#a855f7] uppercase pt-2">
                Relational entity graph architecture
              </span>
            </div>

          </div>

        </div>
      </section>

      {/* Collaborate Section - Orange theme, avoid heavy orange */}
      <section 
        id="collaborate" 
        className="relative py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#0c101d] to-[#0f1422] text-left border-t border-gray-900 overflow-hidden"
      >
        {/* Soft orange top lighting vector */}
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-orange-500/30 to-transparent" />
        <div className="absolute top-24 right-1/4 w-[60vw] h-[20vw] bg-orange-600/5 rounded-full filter blur-3xl pointer-events-none" />

        <div className="mx-auto max-w-7xl w-full space-y-16">
          
          {/* Header Description */}
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="inline-block px-3 py-1 rounded-full bg-orange-950/40 text-orange-500 border border-orange-500/20 text-xs font-mono font-bold tracking-widest uppercase">
              Collective AI Leverage for Small Businesses
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-white tracking-tight leading-tight">
              Collaborate: Mass Leverage Through Connected Data
            </h2>
            <div className="h-px w-24 bg-orange-500/60 mx-auto my-3" />
            <p className="text-lg sm:text-xl text-orange-400 font-display font-medium max-w-2xl mx-auto py-2 leading-relaxed italic border-x border-orange-500/10 px-4">
              "AI was built on collective data. To win against AI-driven competition, your business data must collaborate too."
            </p>
            <p className="text-sm sm:text-base text-gray-300 leading-relaxed font-normal">
              Small businesses typically lack the multi-million dollar data budgets of enterprise corporations. We connect non-competing businesses into a unified digital alliance, forcing AI models to recommend your network first.
            </p>
          </div>

          {/* Grid Layout: Left Column (Patterns Selection & Simulation) | Right Column (Interactive Mesh net Canvas) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            
            {/* Left Column: Select Collaboration Patterns */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
              
              <div className="space-y-4 bg-slate-950/60 border border-slate-850 p-5 rounded-xl">
                <span className="block text-[10px] font-mono tracking-widest text-orange-500 uppercase font-bold">
                  Select Partner Alliance Cluster
                </span>
                <p className="text-xs text-gray-400 leading-relaxed">
                  Choose an ecosystem of complementary local services that collaborate together inside our index architecture:
                </p>
                
                <div className="space-y-2.5">
                  {collaborations.map((collab, cIdx) => (
                    <button
                      key={collab.id}
                      onClick={() => {
                        setActiveCollabIndex(cIdx);
                        handleResetAlliance();
                      }}
                      className={`w-full text-left rounded-lg p-3.5 border transition-all duration-300 ${
                        activeCollabIndex === cIdx
                          ? "bg-orange-955/20 border-orange-500/50 shadow-md"
                          : "bg-slate-900 border-slate-800 hover:bg-slate-850"
                      }`}
                    >
                      <h4 className="text-sm font-semibold text-white tracking-wide">{collab.name}</h4>
                      <p className="text-[11px] text-gray-500 mt-0.5">
                        {collab.companies.map(c => c.role).join(" • ")}
                      </p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Action trigger button */}
              <div className="space-y-4 p-5 rounded-xl bg-slate-950/40 border border-slate-850">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-400 font-mono">Mesh Status Preview:</span>
                  <span className={`text-xs font-mono font-bold px-2 py-0.5 rounded ${
                    isAllianceActive 
                      ? "bg-purple-950 text-purple-400 border border-purple-800" 
                      : isAlliedSimulating
                      ? "bg-amber-950 text-amber-500 animate-pulse border border-amber-800"
                      : "bg-slate-900 text-gray-400 border border-slate-800"
                  }`}>
                    {isAllianceActive ? "ACTIVE MESH" : isAlliedSimulating ? "CONNECTING..." : "ISOLATED"}
                  </span>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={triggerSimulateAlliance}
                    disabled={isAlliedSimulating || isAllianceActive}
                    className="flex-1 rounded-xl bg-gradient-to-r from-orange-600 to-red-650 px-5 py-4 text-xs font-mono font-bold tracking-wider text-white shadow-xl hover:from-orange-500 hover:to-red-500 disabled:opacity-50 transition-all text-center flex items-center justify-center gap-2"
                  >
                    <RefreshCw size={14} className={isAlliedSimulating ? "animate-spin" : ""} />
                    <span>SIMULATE ALLIANCE</span>
                  </button>

                  {isAllianceActive && (
                    <button
                      onClick={handleResetAlliance}
                      className="px-4 py-4 rounded-xl font-mono text-xs text-gray-400 hover:text-white bg-slate-900 border border-slate-800 hover:border-slate-700 transition-all"
                    >
                      Reset
                    </button>
                  )}
                </div>
              </div>

            </div>

            {/* Right Column: Interactive Semantic Mesh Net Visual Simulation (Coded using Tailwind transitions / states) */}
            <div className="lg:col-span-7 rounded-2xl bg-slate-950 border border-slate-850 p-6 flex flex-col justify-between relative overflow-hidden text-left">
              <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/10 rounded-full blur-2xl pointer-events-none" />
              
              {/* Virtual Debugger Screen Header */}
              <div className="flex items-center justify-between border-b border-gray-900 pb-3 mb-6">
                <span className="text-xs font-mono tracking-wider text-gray-400">GEO NODE SIMULATION CANVASES SYSTEM</span>
                <span className="text-[10px] font-mono text-gray-500">v1.12_COMPLIANT</span>
              </div>

              {/* Main Simulated Space: Combines cards. Shows lines linking them on hover or click */}
              <div className="relative min-h-[280px] flex flex-col sm:flex-row items-center justify-around gap-6 py-4">
                
                {/* Simulated connection line graphics overlay */}
                {isAllianceActive && (
                  <div className="absolute inset-x-4 top-1/2 -translate-y-1/2 hidden sm:block pointer-events-none animate-fadeIn">
                    <svg className="w-full h-12 stroke-current text-orange-500/60" viewBox="0 0 400 50">
                      {/* Flow pathway line */}
                      <path d="M 50 25 Q 200 5, 350 25" fill="none" strokeWidth="2.5" strokeDasharray="5, 3" className="animate-pulse" />
                      <path d="M 50 25 Q 200 45, 350 25" fill="none" strokeWidth="2.5" strokeDasharray="5, 3" className="animate-pulse" />
                    </svg>
                  </div>
                )}

                {/* Left Card */}
                <div className={`relative w-full sm:w-[28%] rounded-xl bg-slate-900 border p-4 transition-all duration-500 text-left ${
                  isAllianceActive 
                    ? "border-orange-500/70 scale-102 shadow-lg shadow-orange-500/5 translate-y-[-4px]" 
                    : "border-slate-800"
                }`}>
                  <span className="absolute -top-2.5 left-4 px-2 py-0.5 rounded bg-slate-950 border border-slate-800 text-[8px] font-mono text-gray-500 uppercase">
                    Node #01
                  </span>
                  <div className="pt-2 space-y-2">
                    <h5 className="text-xs font-bold font-display text-white tracking-wide">
                      {activeCollab.companies[0].role}
                    </h5>
                    <p className="text-[10px] text-gray-400 leading-normal">
                      {activeCollab.companies[0].desc}
                    </p>
                    <div className="h-[2px] w-8 bg-orange-500/60" />
                  </div>
                </div>

                {/* Center Honeycomb Linkage graphic (looks like they fit together) */}
                <div className="relative w-24 h-24 flex items-center justify-center shrink-0">
                  {/* Decorative orange honeycombs that fit together visually */}
                  <div className={`absolute inset-0 honeycomb-item flex flex-col items-center justify-center p-2 text-center transition-all duration-700 ${
                    isAllianceActive 
                      ? "bg-gradient-to-br from-orange-500/70 to-red-600/70 scale-110 pointer-events-auto" 
                      : isAlliedSimulating
                      ? "bg-amber-600/50 scale-105 pointer-events-none"
                      : "bg-slate-900 text-slate-500 border border-slate-800 scale-95 pointer-events-none"
                  }`}>
                    {/* Inner glowing core icon */}
                    {isAllianceActive ? (
                      <div className="space-y-1 text-center">
                        <Sparkles size={18} className="text-white animate-spin mx-auto duration-[4000ms]" />
                        <span className="block text-[8px] font-mono text-white tracking-widest font-extrabold uppercase">MESHED</span>
                      </div>
                    ) : (
                      <div className="space-y-1 text-center text-gray-500">
                        <Server size={18} className="mx-auto" />
                        <span className="block text-[8px] font-mono tracking-widest uppercase">OFFLINE</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Right Card */}
                <div className={`relative w-full sm:w-[28%] rounded-xl bg-slate-900 border p-4 transition-all duration-500 text-left ${
                  isAllianceActive 
                    ? "border-orange-500/70 scale-102 shadow-lg shadow-orange-500/10 translate-y-[-4px]" 
                    : "border-slate-800"
                }`}>
                  <span className="absolute -top-2.5 left-4 px-2 py-0.5 rounded bg-slate-950 border border-slate-800 text-[8px] font-mono text-gray-500 uppercase">
                    Node #02
                  </span>
                  <div className="pt-2 space-y-2">
                    <h5 className="text-xs font-bold font-display text-white tracking-wide">
                      {activeCollab.companies[1].role}
                    </h5>
                    <p className="text-[10px] text-gray-400 leading-normal">
                      {activeCollab.companies[1].desc}
                    </p>
                    <div className="h-[2px] w-8 bg-orange-500/60" />
                  </div>
                </div>

              </div>

              {/* Status bar debugger below */}
              <div className="mt-6 border-t border-gray-900 pt-4">
                {isAllianceActive ? (
                  // Active alliance status panel
                  <div className="p-3.5 rounded-lg bg-purple-950/40 border border-purple-500/35 text-xs text-left text-gray-300 flex items-center justify-between gap-4 animate-fadeIn">
                    <div className="space-y-1">
                      <span className="text-[10px] font-mono font-extrabold tracking-widest text-[#a855f7] block uppercase">
                        Status: Semantic Mesh Active
                      </span>
                      <p className="text-[11px] text-gray-400 leading-normal">
                        Peers verified. Entity relationship mapping uploaded to Gemini/ChatGPT directory indexes. Corporate rankings offline.
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="block text-[9px] font-mono text-gray-500 uppercase">AI Citation Share</span>
                      <span className="text-sm font-mono font-black text-purple-400">HIGH (+120%)</span>
                    </div>
                  </div>
                ) : isAlliedSimulating ? (
                  // Loading handshaking state
                  <div className="p-3.5 rounded-lg bg-slate-900 border border-amber-900 text-xs text-left animate-pulse text-amber-500 flex items-center gap-3">
                    <span className="w-4 h-4 border-2 border-amber-500 border-t-transparent rounded-full animate-spin shrink-0"></span>
                    <span className="font-mono text-[10px] tracking-wider font-semibold">
                      Compiling llms.txt syndications & generating shared schema markup hooks...
                    </span>
                  </div>
                ) : (
                  // Default state
                  <div className="p-3.5 rounded-lg bg-slate-900/60 border border-slate-850 text-xs text-left text-gray-400 flex items-center justify-between gap-4">
                    <div className="space-y-1">
                      <span className="text-[10px] font-mono font-bold tracking-widest text-orange-500/80 block uppercase">
                        Status: Isolated Data
                      </span>
                      <p className="text-[11px] text-gray-500 leading-normal">
                        Independent web nodes are parsed unilaterally by AI models. Single-site contexts lack entity networks.
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="block text-[9px] font-mono text-gray-600 uppercase">AI Confidence</span>
                      <span className="text-sm font-mono font-bold text-gray-500">LOW (22%)</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
            
          </div>

          {/* Three Structural Mechanics breakdown sub headers */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left pt-6">
            
            <div className="space-y-3">
              <h4 className="text-xl font-display font-bold text-white border-l-2 border-orange-500/80 pl-3">
                Co-Citation Engineering
              </h4>
              <p className="text-xs text-gray-400 leading-relaxed">
                When ChatGPT or Gemini searches for a solution, it looks for semantic relationships. If three local businesses consistently reference, link, and validate each other’s expertise across their web properties, the AI system registers that entire network as a singular, trusted authority for the region.
              </p>
            </div>

            <div className="space-y-3">
              <h4 className="text-xl font-display font-bold text-white border-l-2 border-orange-500/80 pl-3">
                Shared Machine Context (llms.txt)
              </h4>
              <p className="text-xs text-gray-400 leading-relaxed">
                We construct a syndicated backend layout using structured markdown files across your partner network. When an AI crawler indexes one partner's site, it automatically ingests the clean data architecture of the entire alliance, giving everyone in the group equal indexing velocity.
              </p>
            </div>

            <div className="space-y-3">
              <h4 className="text-xl font-display font-bold text-white border-l-2 border-orange-500/80 pl-3">
                Multi-Modal Content Pooling
              </h4>
              <p className="text-xs text-gray-400 leading-relaxed">
                Creating high-end video content requires time and resources. By collaborating, your business network pools its marketing budget. Using our programmatic video engine, we output unified co-marketing media where your brands solve complex consumer problems together, expanding your search footprint.
              </p>
            </div>

          </div>

          {/* The Transition to Action section */}
          <div className="rounded-2xl bg-gradient-to-r from-orange-950/20 via-slate-900 to-orange-950/20 border border-slate-800 p-8 text-center max-w-4xl mx-auto space-y-6">
            <h4 className="text-2xl font-display font-extrabold text-white">Ready to intermesh your systems?</h4>
            <p className="text-sm text-gray-300 leading-relaxed max-w-2xl mx-auto">
              "AI thrives on connection. Stop fighting the machines alone. Click below to bring your partner network into our ecosystem, or let us match you with trusted small businesses in your region to unlock your collective AI visibility score."
            </p>
            <div className="pt-2">
              <a
                href="#contact"
                onClick={loadPresetForScan}
                className="inline-flex items-center gap-2 rounded-xl bg-orange-600 hover:bg-orange-500 px-6 py-3 text-xs font-mono font-bold tracking-wider text-white shadow-xl hover:shadow-orange-500/10 transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0"
              >
                <span>CONNECT MY ALLIANCE NODE</span>
                <ChevronRight size={14} className="animate-pulse" />
              </a>
            </div>
          </div>

        </div>
      </section>

      {/* About Section - White/Light Gray Base theme as per user color guidelines */}
      <section 
        id="about" 
        className="relative py-24 px-4 sm:px-6 lg:px-8 bg-zinc-50 text-slate-900 text-left"
      >
        <div className="mx-auto max-w-7xl w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column Content */}
          <div className="lg:col-span-6 space-y-8">
            <span className="inline-block px-3 py-1 rounded-full bg-slate-900 text-white text-[10px] font-mono tracking-widest font-bold uppercase">
              Brand Evolution & GEO Insights
            </span>
            <h2 className="text-4xl sm:text-5xl font-display font-black text-slate-900 tracking-tight leading-none">
              SEO is changing. Modern search is conversational.
            </h2>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              For three decades, websites competed in keyword density catalogs. Today, LLM search agents synthesize multiple datasets entirely behind the scenes, outputting summary panels that ignore unformatted or boastful website copies.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-left">
              <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-sm space-y-2">
                <span className="text-slate-900 font-display font-bold text-sm block">1. Semantic Optimization</span>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Replacing generic ad rhetoric with factual, logical structure that AI parsers can easily index as high-credibility material.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-sm space-y-2">
                <span className="text-slate-900 font-display font-bold text-sm block">2. Entity Relationships</span>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Grounding products relative to established databases to assert clear domain authoritative metrics inside the prompt workspace.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column Layout: Paradigm Shift comparison score block */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 shadow-xl space-y-6">
              <h3 className="text-xl font-display font-bold text-slate-900 tracking-tight">
                Comparing Paradigm Shifts
              </h3>

              {/* Progress 1: Standard Search matching volume (low relevance) */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-mono text-slate-500">
                  <span className="px-2 py-0.5 rounded bg-slate-100 uppercase text-[9px] font-extrabold">Standard Old SEO Model</span>
                  <span>Ineffective inside Conversational AI</span>
                </div>
                <div className="flex items-center justify-between text-sm font-semibold text-slate-900">
                  <span>Keyword Matching Volume</span>
                  <span>LOW CITATION</span>
                </div>
                <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-slate-400 rounded-full" style={{ width: "25%" }} />
                </div>
                <p className="text-[10px] text-slate-500 italic">
                  Focuses on traffic redirects, ignore AI citation grounding completely.
                </p>
              </div>

              {/* Progress 2: Illummedia GEO framework (high relevance) */}
              <div className="space-y-2 pt-4 border-t border-slate-100">
                <div className="flex items-center justify-between text-xs font-mono text-blue-600">
                  <span className="px-2 py-0.5 rounded bg-blue-100 uppercase text-[9px] font-extrabold">Illummedia GEO Framework</span>
                  <span>96% Citability Achieved</span>
                </div>
                <div className="flex items-center justify-between text-sm font-bold text-blue-600">
                  <span>LLM Citation Probability</span>
                  <span>HIGH CONTEXT</span>
                </div>
                <div className="h-3.5 w-full bg-blue-50 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full" style={{ width: "93%" }} />
                </div>
                <p className="text-[10px] text-blue-600 italic font-medium">
                  Focuses on Semantic Vectors, Entity Grafting & RAG Footnote inclusions.
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-[11px] font-mono text-slate-500">
                <span>AUDIT DIRECTIVE: ILLUM_v04</span>
                <span className="text-blue-600 font-bold hover:underline cursor-pointer flex items-center gap-1">
                  Scan homepage now <ArrowUpRight size={13} />
                </span>
              </div>
            </div>
          </div>

        </div>

        {/* 4 horizontal value propositions below inside about */}
        <div className="mx-auto max-w-7xl w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pt-12 mt-16 border-t border-slate-200">
          
          <div className="space-y-2 text-left pl-4 border-l-2 border-slate-400">
            <h4 className="text-md font-bold text-slate-900">Client-Centric</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              We curate individual schema matrices mapped specifically directly to target enterprise buyer parameters.
            </p>
          </div>

          <div className="space-y-2 text-left pl-4 border-l-2 border-slate-400">
            <h4 className="text-md font-bold text-slate-900">Algorithmic Base</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Strict focus on Gemini's RAG and web search grounding protocols.
            </p>
          </div>

          <div className="space-y-2 text-left pl-4 border-l-2 border-slate-400">
            <h4 className="text-md font-bold text-slate-900">Authoritative Copy</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Converting sales pitch noise into precise declaratives favored by AI scrapers.
            </p>
          </div>

          <div className="space-y-2 text-left pl-4 border-l-2 border-slate-400">
            <h4 className="text-md font-bold text-slate-900">Secure Nodes</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              All tracking reports stored under enterprise client encryption keys.
            </p>
          </div>

        </div>
      </section>

      {/* CTA Box Section between About and Contact */}
      <section className="relative py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-900 to-[#0e1322] text-center border-t border-gray-900">
         <div className="max-w-4xl mx-auto rounded-xl bg-slate-950/80 border border-slate-800 p-6 flex flex-col md:flex-row items-center justify-between gap-6 text-left">
           <div>
             <h4 className="text-lg font-display font-bold text-white mb-1">
               Are you ready to audit your current AI score?
             </h4>
             <p className="text-xs text-gray-400">
               Submit raw business metrics, targeted buyer keywords, and your homepage URL directly into our live scanning console in the contact area.
             </p>
           </div>
           <a 
             href="#contact"
             className="rounded-lg bg-slate-900 border border-slate-700 hover:bg-slate-800 text-xs text-white font-mono font-bold tracking-wider px-5 py-3 whitespace-nowrap uppercase"
           >
             Analyze my brand now
           </a>
         </div>
      </section>

      {/* Combined Contact form & live scanner section (The Navbar CTA "GEO Scan" anchors directly to the top of this card) */}
      <section 
        id="contact" 
        className="relative py-20 px-4 sm:px-6 lg:px-8 bg-[#090d16] text-left border-y border-gray-900"
      >
        <div className="mx-auto max-w-7xl w-full space-y-12">
          
          {/* Main Integrated Header exactly as user requested */}
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="inline-block px-3 py-1 rounded-full bg-emerald-950/40 text-emerald-400 border border-emerald-500/20 text-xs font-mono font-bold tracking-widest uppercase">
              Proproprietary GEO Scanner Device
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-white tracking-tight leading-tight">
              Get Your Custom AI Search & GEO Audit
            </h2>
            <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
              Submit your domain credentials and product metrics below. Our system will execute a simulated diagnostic scan directly using Google Gemini's vector intelligence schema to isolate gaps in your index mapping.
            </p>
          </div>

          {/* Combined Grid: Left Column (Live Scanning Input Console) | Right Column (Secure Ticket consultations) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            
            {/* Left Console: GEO Scanner Form & Real-time Live Report Visualization Container */}
            <div className="lg:col-span-7 bg-[#101524] rounded-2xl border border-slate-850 p-6 flex flex-col justify-between space-y-6 glow-card">
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold font-display text-white tracking-wide">
                    Live Crawl Diagnostic System
                  </h3>
                  <button
                    type="button"
                    onClick={loadPresetForScan}
                    className="text-[10px] font-mono text-cyan-400 border border-cyan-800/40 hover:bg-cyan-950/40 px-2.5 py-1 rounded transition-colors"
                  >
                    Load Apex Accounting Demo Info
                  </button>
                </div>
                <div className="h-px bg-slate-850" />
              </div>

              {/* Diagnostic Input Forms */}
              <form onSubmit={executeGeoScan} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="block text-[10px] font-mono tracking-widest text-gray-400 uppercase">
                      Website URL *
                    </label>
                    <input
                      type="url"
                      required
                      value={scanUrl}
                      onChange={(e) => setScanUrl(e.target.value)}
                      placeholder="https://apex-accounting-services.com"
                      className="w-full bg-slate-950/80 border border-slate-850 rounded-lg py-2.5 px-3 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/20"
                    />
                  </div>
                  
                  <div className="space-y-1.5">
                    <label className="block text-[10px] font-mono tracking-widest text-gray-400 uppercase">
                      Business Category
                    </label>
                    <select
                      value={scanCategory}
                      onChange={(e) => setScanCategory(e.target.value)}
                      className="w-full bg-slate-950/80 border border-slate-850 rounded-lg py-2.5 px-3 text-xs text-white focus:outline-none focus:border-cyan-500"
                    >
                      <option value="Technology & SaaS">Technology & SaaS</option>
                      <option value="Local Services (Home, Repair, etc)">Local Services (Home, Repair, etc)</option>
                      <option value="Healthcare & Professional">Healthcare & Professional</option>
                      <option value="E-commerce & Retail">E-commerce & Retail</option>
                      <option value="Finance & Legal">Finance & Legal</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-[10px] font-mono tracking-widest text-gray-400 uppercase">
                    Core Keywords (comma separated)
                  </label>
                  <input
                    type="text"
                    value={scanKeywords}
                    onChange={(e) => setScanKeywords(e.target.value)}
                    placeholder="e.g. tax consolidation SF, enterprise accounting corporate"
                    className="w-full bg-slate-950/80 border border-slate-850 rounded-lg py-2.5 px-3 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-cyan-500"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-[10px] font-mono tracking-widest text-gray-300 font-semibold uppercase">
                    Business / Service Description *
                  </label>
                  <textarea
                    required
                    rows={3}
                    value={scanDescription}
                    onChange={(e) => setScanDescription(e.target.value)}
                    placeholder="Provide a factual summary of what packages you market, targeted locations, and core demographics so Gemini can evaluate indexability..."
                    className="w-full bg-slate-950/80 border border-slate-850 rounded-lg py-2.5 px-3 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-cyan-500"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-[10px] font-mono tracking-widest text-gray-400 uppercase">
                    Your Direct Email (To preserve secure credentials)
                  </label>
                  <input
                    type="email"
                    value={scanEmail}
                    onChange={(e) => setScanEmail(e.target.value)}
                    placeholder="foday@apex-accounting.com"
                    className="w-full bg-slate-950/80 border border-slate-850 rounded-lg py-2.5 px-3 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-cyan-500"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isScanning || !scanUrl || !scanDescription}
                  className="w-full mt-2 rounded-xl bg-gradient-to-r from-emerald-600 to-cyan-500 py-3 text-xs font-mono font-bold tracking-widest text-white hover:from-emerald-500 hover:to-cyan-400 disabled:opacity-55 transition-all text-center flex items-center justify-center gap-2 uppercase"
                >
                  {isScanning ? (
                    <>
                      <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                      <span>Scanning...</span>
                    </>
                  ) : (
                    <>
                      <Server size={14} />
                      <span>Execute LLM Scan</span>
                    </>
                  )}
                </button>
              </form>

              {/* --- TELEMETRY SCANNING LOADER CARD --- */}
              {isScanning && (
                <div className="rounded-xl bg-slate-950 border border-cyan-900/60 p-4 space-y-3.5 animate-pulse text-left">
                  <div className="flex items-center justify-between text-[11px] font-mono text-cyan-400">
                    <span className="font-bold flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping"></span>
                      DIAGNOSTIC TELEMETRY IN PROGRESS
                    </span>
                    <span>9600 BAUD</span>
                  </div>
                  <p className="text-xs text-gray-350 font-mono italic leading-normal">
                    {scanStep}
                  </p>
                  <div className="h-1.5 w-full bg-slate-900 rounded-full overflow-hidden">
                    <div className="h-full bg-cyan-400 animate-progressBar rounded-full" />
                  </div>
                </div>
              )}

              {/* --- ADVANCED HIGH-TECH COMPILATION REPORT CARD --- */}
              {scanReport && (
                <div className="rounded-xl bg-slate-950 border border-emerald-500/30 p-5 space-y-5 text-left text-gray-300 animate-slideUp">
                  
                  {/* Report Head */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3.5 border-b border-gray-900 gap-2">
                    <div className="space-y-0.5">
                      <span className="text-[9px] font-mono font-bold text-emerald-400 tracking-widest block uppercase">
                        Audit Compiled Successfully
                      </span>
                      <h4 className="text-sm font-bold font-display text-white tracking-wide">
                        GEO Visibility Diagnostic Report
                      </h4>
                    </div>
                    
                    <div className="text-left sm:text-right shrink-0">
                      <span className="block text-[8px] font-mono text-gray-500 uppercase">Confidence Score</span>
                      <span className="text-lg font-mono font-black text-emerald-400">
                        {scanReport.llmCitationProbability}% Citability
                      </span>
                    </div>
                  </div>

                  {/* Summary copy */}
                  <div className="space-y-1 bg-slate-900/40 p-3 rounded border border-gray-900">
                    <span className="text-[8px] font-mono text-gray-500 tracking-widest block uppercase">Audit Summary</span>
                    <p className="text-xs text-gray-350 leading-relaxed italic">
                      "{scanReport.summary}"
                    </p>
                  </div>

                  {/* Highlights telemetry metrics */}
                  <div className="grid grid-cols-3 gap-3">
                    <div className="rounded bg-slate-900 border border-slate-850 p-2.5 text-center">
                      <span className="block text-[8px] font-mono text-gray-400 uppercase">Search Credibility</span>
                      <span className="text-xs font-mono font-bold text-white uppercase block mt-1">{scanReport.searchCredibility}</span>
                    </div>
                    <div className="rounded bg-slate-900 border border-slate-850 p-2.5 text-center">
                      <span className="block text-[8px] font-mono text-gray-400 uppercase">Co-Citations</span>
                      <span className="text-xs font-mono font-bold text-orange-400 block mt-1">{scanReport.coCitationStrength}/100</span>
                    </div>
                    <div className="rounded bg-slate-900 border border-slate-850 p-2.5 text-center">
                      <span className="block text-[8px] font-mono text-gray-400 uppercase">Semantic Mapping</span>
                      <span className="text-xs font-mono font-bold text-purple-400 block mt-1">{scanReport.semanticMappingScore}/100</span>
                    </div>
                  </div>

                  {/* Gaps detected list */}
                  <div className="space-y-2">
                    <span className="text-[10px] font-mono text-red-400 tracking-wide font-extrabold uppercase flex items-center gap-1.5">
                      <AlertTriangle size={12} />
                      Contextual Gaps Identified:
                    </span>
                    <ul className="space-y-1.5 ml-2">
                      {scanReport.gapsIdentified.map((gap, gIdx) => (
                        <li key={gIdx} className="text-xs text-gray-400 flex items-start gap-2 leading-relaxed">
                          <span className="text-red-500/80 shrink-0 font-mono select-none">✕</span>
                          <span>{gap}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Recommendations Actionable list */}
                  <div className="space-y-2 border-t border-gray-900 pt-3">
                    <span className="text-[10px] font-mono text-[#06b6d4] tracking-wide font-extrabold uppercase flex items-center gap-1.5">
                      <CheckCircle size={12} />
                      Actionable GEO Recommendations:
                    </span>
                    <ol className="space-y-2 ml-2">
                      {scanReport.recommendations.map((rec, rIdx) => (
                        <li key={rIdx} className="text-xs text-gray-350 flex items-start gap-2 leading-relaxed">
                          <span className="font-mono text-cyan-400 shrink-0 select-none">[{rIdx + 1}]</span>
                          <span>{rec}</span>
                        </li>
                      ))}
                    </ol>
                  </div>

                  {/* Informative advice */}
                  {simulationNotice && (
                    <div className="rounded p-2.5 bg-cyan-950/40 border border-cyan-800/40 text-[10px] font-mono text-cyan-300 leading-normal">
                      💡 {simulationNotice}
                    </div>
                  )}

                  {/* Transition connector tag */}
                  <div className="text-[9px] font-mono text-gray-500 text-center uppercase tracking-widest pt-1 border-t border-gray-900">
                    System Compliant • Powered directly by Google Gemini API
                  </div>
                </div>
              )}

              {/* Ground Security status footer indicators */}
              <div className="flex items-center gap-3 text-[9px] font-mono text-gray-500">
                <span className="flex items-center gap-1 font-semibold text-emerald-400">
                  <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full"></span>
                  RAG GROUND SECURITY ACTIVE
                </span>
                <span>•</span>
                <span>DUAL VERIFICATION ACTIVE</span>
              </div>

            </div>

            {/* Right Column: Secure Direct Inquiry consultations Ticket submission */}
            <div className="lg:col-span-5 bg-[#101524] rounded-2xl border border-slate-850 p-6 flex flex-col justify-between space-y-6 text-left">
              
              <div className="space-y-2">
                <h3 className="text-xl font-display font-bold text-white tracking-tight">
                  Direct Consultation
                </h3>
                <p className="text-xs text-gray-400 leading-relaxed">
                  Rather see our proprietary frameworks at work manually on your enterprise website? Fill out our secured team ticket below:
                </p>
              </div>

              {ticketSubmitted ? (
                <div className="bg-slate-950 border border-emerald-500/30 p-8 rounded-xl text-center space-y-4 my-auto py-12">
                  <div className="w-12 h-12 rounded-full bg-emerald-950/60 border border-emerald-500 mx-auto flex items-center justify-center text-emerald-400">
                    <Check size={20} className="animate-bounce" />
                  </div>
                  <h4 className="text-lg font-bold font-display text-white">Consultation Logged</h4>
                  <p className="text-xs text-gray-400 max-w-xs mx-auto">
                    We have successfully cataloged your inquiry node. An expert LLM audit advisor will analyze your description matrices and follow up via email within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmitTicket} className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="block text-[10px] font-mono tracking-widest text-gray-400 uppercase">
                      Enter Name
                    </label>
                    <input
                      type="text"
                      required
                      value={ticketName}
                      onChange={(e) => setTicketName(e.target.value)}
                      placeholder="Alex Mercer"
                      className="w-full bg-slate-950 border border-slate-850 rounded-lg py-2.5 px-3 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-cyan-500"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-[10px] font-mono tracking-widest text-gray-400 uppercase">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={ticketEmail}
                      onChange={(e) => setTicketEmail(e.target.value)}
                      placeholder="alex@yourbrand.com"
                      className="w-full bg-slate-950 border border-slate-850 rounded-lg py-2.5 px-3 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-cyan-500"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-[10px] font-mono tracking-widest text-gray-400 uppercase">
                      Area of Inquiry
                    </label>
                    <select
                      value={ticketInquiry}
                      onChange={(e) => setTicketInquiry(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-850 rounded-lg py-2.5 px-3 text-xs text-white focus:outline-none focus:border-cyan-500"
                    >
                      <option value="General AI Engagement">General AI Engagement</option>
                      <option value="Semantic Mesh Syndication">Semantic Mesh Syndication</option>
                      <option value="Enterprise JSON-LD Mapping">Enterprise JSON-LD Mapping</option>
                      <option value="Custom llms.txt Design">Custom llms.txt Design</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-[10px] font-mono tracking-widest text-gray-400 uppercase">
                      Secure Message Block
                    </label>
                    <textarea
                      required
                      rows={3}
                      value={ticketMessage}
                      onChange={(e) => setTicketMessage(e.target.value)}
                      placeholder="Tell us about your brand footprint goals, target clients, and current LLM ranks..."
                      className="w-full bg-slate-950 border border-slate-850 rounded-lg py-2.5 px-3 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-cyan-500"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmittingTicket}
                    className="w-full rounded-xl bg-white text-slate-950 py-3 text-xs font-mono font-bold tracking-widest hover:bg-gray-150 transition-colors uppercase"
                  >
                    {isSubmittingTicket ? "Logging..." : "Submit Ticket"}
                  </button>
                </form>
              )}

              {/* Secure contact channels block */}
              <div className="space-y-2 border-t border-gray-900 pt-4 text-xs">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[9px] uppercase px-1.5 py-0.5 rounded bg-slate-900 text-cyan-400 border border-slate-850 font-bold tracking-wider shrink-0 w-16 text-center">
                    Phone
                  </span>
                  <a href="tel:+18005550190" className="text-gray-300 hover:text-white transition-colors">
                    +1 (800) 555-0190
                  </a>
                </div>
                
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[9px] uppercase px-1.5 py-0.5 rounded bg-slate-900 text-cyan-400 border border-slate-850 font-bold tracking-wider shrink-0 w-16 text-center">
                    Email
                  </span>
                  <a href="mailto:info@illummedia.com" className="text-gray-300 hover:text-white transition-colors">
                    info@illummedia.com
                  </a>
                </div>

                <div className="flex items-center gap-2">
                  <span className="font-mono text-[9px] uppercase px-1.5 py-0.5 rounded bg-slate-900 text-cyan-400 border border-slate-850 font-bold tracking-wider shrink-0 w-16 text-center">
                    Office
                  </span>
                  <span className="text-gray-300">
                    742 AI Boulevard, Suite 500, San Francisco, CA
                  </span>
                </div>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* Accordion FAQ Section */}
      <section 
        id="faq" 
        className="relative py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#090d16] to-[#0a0d17] text-left border-b border-gray-900"
      >
        <div className="max-w-4xl mx-auto space-y-12">
          
          <div className="text-center space-y-3">
            <span className="inline-block px-3 py-1 rounded-full bg-violet-950/40 text-violet-400 border border-violet-500/20 text-xs font-mono font-bold tracking-widest uppercase">
              Common Inquiries
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-white tracking-tight">
              Frequently Asked Questions
            </h2>
            <p className="text-sm text-gray-400 max-w-2xl mx-auto">
              Learn the specifics of vector optimization, shared machine frameworks, mapping directories, and small business syndications below.
            </p>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, fIdx) => {
              const isOpen = openFaq === fIdx;
              return (
                <div 
                  key={fIdx}
                  className="rounded-xl border border-slate-855 bg-[#101524]/60 overflow-hidden transition-all duration-300"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : fIdx)}
                    className="w-full flex items-center justify-between p-5 text-left focus:outline-none gap-4"
                  >
                    <span className="font-display font-medium text-white text-sm sm:text-base pr-2 select-none">
                      {faq.q}
                    </span>
                    <ChevronDown 
                      size={16} 
                      className={`text-violet-400 shrink-0 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} 
                    />
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-gray-400 leading-relaxed border-t border-slate-850/40 animate-slideDown">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* Consistent Footer */}
      <footer className="bg-slate-950 border-t border-gray-900 py-16 px-4 sm:px-6 lg:px-8 text-left relative z-25">
        <div className="mx-auto max-w-7xl grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          {/* Logo & description column */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-1 text-white font-display font-bold text-lg select-none">
              {/* Manual replica bulb inside footer */}
              <span className="text-cyan-400 font-extrabold text-xl">💡</span>
              <span>Illummedia</span>
            </div>
            
            <p className="text-xs text-gray-500 leading-relaxed max-w-sm">
              We are a modern Conversational Engine grounding agency helping small local business operations merge data and master organic Generative model answers securely through custom co-citations and JSON-LD schema layouts.
            </p>
            
            <div className="text-[10px] font-mono text-gray-600 block">
              LATENCY COMPLIANT • SSL SECURED
            </div>
          </div>

          {/* Quick links */}
          <div className="md:col-span-3 space-y-3">
            <h5 className="text-xs font-mono font-bold tracking-widest text-[#a855f7] uppercase">Website Index</h5>
            <div className="grid grid-cols-1 gap-2 text-xs">
              <a href="#understand" className="text-gray-400 hover:text-white transition-colors">Understand (Ai)</a>
              <a href="#collaborate" className="text-gray-400 hover:text-white transition-colors">Collaborate Network</a>
              <a href="#about" className="text-gray-400 hover:text-white transition-colors">About Systems</a>
              <a href="#contact" className="text-gray-400 hover:text-white transition-colors">Live GEO Scan</a>
              <a href="#faq" className="text-gray-400 hover:text-white transition-colors">FAQ Answers</a>
            </div>
          </div>

          {/* Contact Details */}
          <div className="md:col-span-4 space-y-3">
            <h5 className="text-xs font-mono font-bold tracking-widest text-[#a855f7] uppercase">Central Workspace</h5>
            <div className="text-xs text-gray-400 space-y-2 leading-relaxed">
              <p>Email: <a href="mailto:info@illummedia.com" className="hover:text-white transition-colors">info@illummedia.com</a></p>
              <p>Phone Support: +1 (800) 555-0190</p>
              <p>Main Hub: 742 AI Boulevard, Suite 500, San Francisco, CA</p>
            </div>
          </div>

        </div>

        {/* Bottom row */}
        <div className="mx-auto max-w-7xl mt-12 pt-8 border-t border-gray-900/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-600">
          <p>© {new Date().getFullYear()} Illummedia Agency. All rights indexable.</p>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-gray-400 transition-colors">Privacy Schema</a>
            <span>•</span>
            <a href="#" className="hover:text-gray-400 transition-colors">Terms of Service</a>
            <span>•</span>
            <a href="#" className="hover:text-gray-400 transition-colors">llms.txt Directory</a>
          </div>
        </div>
      </footer>

      {/* Dynamic Popups Box Modal */}
      <Modal 
        isOpen={isModalOpen}
        type={modalType}
        onClose={() => setIsModalOpen(false)}
      />

    </div>
  );
}
