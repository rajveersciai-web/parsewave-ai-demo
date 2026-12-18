import { useState, useEffect } from 'react';
import { SpatialCore } from './components/SpatialCore';
import { IntentConsole } from './components/IntentConsole';
import { SystemArchitecture } from './components/SystemArchitecture';
import { SupernovaSpace3D } from './components/SupernovaSpace3D';
import { LivingRagPipeline } from './components/LivingRagPipeline';
import { PipelineGuardians } from './components/PipelineGuardians';
import { AnalyticsCharts } from './components/AnalyticsCharts';
import { Box, Terminal, Layers, Sparkles, Compass } from 'lucide-react';
import './App.css';

export function App() {
  const [isExecutingQuery, setIsExecutingQuery] = useState<boolean>(false);
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [isHeaderVisible, setIsHeaderVisible] = useState<boolean>(true);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const progress = currentScrollY / maxScroll;
      setScrollProgress(progress);

      // Auto-hide header when scrolled down past 40px
      if (currentScrollY > 40) {
        setIsHeaderVisible(false);
      } else {
        setIsHeaderVisible(true);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleExecuteQuery = () => {
    setIsExecutingQuery(true);
    setTimeout(() => setIsExecutingQuery(false), 4500);
  };

  // Helper function to calculate zoom-in stage style (scale(0.6) opacity(0) -> scale(1) opacity(1))
  const getStageStyle = (startProg: number, endProg: number) => {
    const stageWidth = endProg - startProg;
    const relativeProgress = (scrollProgress - startProg) / stageWidth;
    const clamped = Math.max(0, Math.min(1, relativeProgress));
    
    // Scale from 0.7 to 1.0, opacity from 0 to 1 as you enter the stage
    const scale = 0.7 + clamped * 0.3;
    const opacity = clamped < 0.05 ? clamped * 20 : clamped > 0.95 ? (1 - clamped) * 20 : 1;

    return {
      transform: `scale(${scale})`,
      opacity: Math.max(0, Math.min(1, opacity)),
      transition: 'transform 0.2s ease-out, opacity 0.2s ease-out',
    };
  };

  return (
    <div className="app-root" style={{ position: 'relative', width: '100%', minHeight: '400vh' }}>
      {/* 3D GLSL Black Hole & Zoom Stages Background */}
      <SupernovaSpace3D />

      {/* 1. Transparent Auto-Hiding Header */}
      <nav
        className="navbar"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          height: '72px',
          background: 'transparent',
          backdropFilter: 'none',
          WebkitBackdropFilter: 'none',
          borderBottom: 'none',
          boxShadow: 'none',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 clamp(1.5rem, 4vw, 3.5rem)',
          zIndex: 1000,
          transform: isHeaderVisible ? 'translateY(0)' : 'translateY(-100%)',
          opacity: isHeaderVisible ? 1 : 0,
          transition: 'transform 0.4s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
        }}
      >
        <div className="nav-brand" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <div style={{
            width: 38,
            height: 38,
            borderRadius: 12,
            background: 'linear-gradient(135deg, #c084fc, #22d3ee)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#0a0b10',
            boxShadow: '0 0 25px rgba(192, 132, 252, 0.5)'
          }}>
            <Sparkles size={20} />
          </div>
          <span style={{ color: '#fff', fontWeight: 800, letterSpacing: '0.5px' }}>Parsewave.ai Studio</span>
        </div>

        <div className="nav-links" style={{ background: 'rgba(10, 11, 16, 0.4)', backdropFilter: 'blur(16px)', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.08)', padding: '0.4rem' }}>
          <a href="#stage1" className="nav-btn active">
            <Compass size={16} /> 1. Repo Sandbox Setup
          </a>
          <a href="#stage2" className="nav-btn">
            <Box size={16} /> 2. Multi-Step Debugging Trace
          </a>
          <a href="#stage3" className="nav-btn">
            <Terminal size={16} /> 3. Deterministic Pytest Grader
          </a>
          <a href="#stage4" className="nav-btn">
            <Layers size={16} /> 4. Frontier Model Benchmark
          </a>
        </div>

        <div className="nav-actions">
          <div className="status-indicator" style={{ background: 'rgba(34, 211, 238, 0.1)', color: '#22d3ee', border: '1px solid rgba(34, 211, 238, 0.3)' }}>
            <span className="status-dot" style={{ backgroundColor: '#22d3ee', boxShadow: '0 0 10px #22d3ee' }} />
            <span>Neural Grid Active</span>
          </div>
        </div>
      </nav>

      {/* Main Container with 4 Distinct Scroll-Zoom Stages */}
      <main className="main-container" style={{ position: 'relative', zIndex: 10, display: 'flex', flexDirection: 'column' }}>
        
        {/* STAGE 1 (0% - 25% Scroll): Full-Screen Black Hole Hero + Intent Console & Analytics Charts */}
        <section id="stage1" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '6rem 2rem 4rem', boxSizing: 'border-box' }}>
          <div style={getStageStyle(0.0, 0.28)}>
            <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(192, 132, 252, 0.15)', color: '#c084fc', padding: '0.5rem 1.25rem', borderRadius: '30px', border: '1px solid rgba(192, 132, 252, 0.4)', fontSize: '0.85rem', fontWeight: 600, marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
                <Sparkles size={14} /> Stage 01 • Gravitational Singularity & Enterprise AI Synthesis
              </div>
              <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: 800, color: '#fff', marginBottom: '1rem', lineHeight: 1.1, textShadow: '0 0 40px rgba(192,132,252,0.4)' }}>
                Parsewave.ai — Agentic Debugging Environments & Frontier RL Evaluation Studio
              </h1>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', maxWidth: '750px', margin: '0 auto', lineHeight: 1.6 }}>
                Deterministic terminal sandboxes, multi-file repository debugging tasks, verifiable reasoning traces, and automated private grading harnesses for frontier coding models.
              </p>
            </div>

            <IntentConsole onExecuteQuery={handleExecuteQuery} />
            
            <div style={{ marginTop: '2.5rem' }}>
              <AnalyticsCharts />
            </div>
          </div>
        </section>

        {/* STAGE 2 (25% - 50% Scroll): Cosmic Iris / Singularity Lens & Spatial 3D Glass Cubes Core */}
        <section id="stage2" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '6rem 2rem 4rem', boxSizing: 'border-box' }}>
          <div style={getStageStyle(0.25, 0.55)}>
            <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(34, 211, 238, 0.15)', color: '#22d3ee', padding: '0.5rem 1.25rem', borderRadius: '30px', border: '1px solid rgba(34, 211, 238, 0.4)', fontSize: '0.85rem', fontWeight: 600, marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
                <Box size={14} /> Stage 02 • Cosmic Iris Aperture & Spatial Architecture
              </div>
              <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3.2rem)', fontWeight: 800, color: '#fff', marginBottom: '1rem' }}>
                Deep Singularity Lens & Architectural Cubes
              </h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', maxWidth: '700px', margin: '0 auto', lineHeight: 1.6 }}>
                Zooming past the event horizon into the multi-dimensional spatial core. Encrypted enterprise nodes rotate in pristine mathematical harmony.
              </p>
            </div>

            <SpatialCore onNavigate={() => {}} />
          </div>
        </section>

        {/* STAGE 3 (50% - 75% Scroll): Living Behind-the-Scenes RAG Motion Pipeline */}
        <section id="stage3" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '6rem 2rem 4rem', boxSizing: 'border-box' }}>
          <div style={getStageStyle(0.52, 0.82)}>
            <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(56, 189, 248, 0.15)', color: '#38bdf8', padding: '0.5rem 1.25rem', borderRadius: '30px', border: '1px solid rgba(56, 189, 248, 0.4)', fontSize: '0.85rem', fontWeight: 600, marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
                <Terminal size={14} /> Stage 03 • Living Behind-the-Scenes RAG Motion Pipeline
              </div>
              <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3.2rem)', fontWeight: 800, color: '#fff', marginBottom: '1rem' }}>
                Active Motion Pipeline & Cute JSON Transit
              </h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', maxWidth: '700px', margin: '0 auto', lineHeight: 1.6 }}>
                Watch live query execution as cute living JSON payloads traverse glowing tracks from Browser through FastAPI, Pydantic validation, Gemini embeddings, and SQLite multi-tenant isolation.
              </p>
            </div>

            <LivingRagPipeline isExecuting={isExecutingQuery} />
          </div>
        </section>

        {/* STAGE 4 (75% - 100% Scroll): Wireframe Sphere & Living Pipeline Guardians */}
        <section id="stage4" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '6rem 2rem 6rem', boxSizing: 'border-box' }}>
          <div style={getStageStyle(0.78, 1.0)}>
            <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(74, 222, 128, 0.15)', color: '#4ade80', padding: '0.5rem 1.25rem', borderRadius: '30px', border: '1px solid rgba(74, 222, 128, 0.4)', fontSize: '0.85rem', fontWeight: 600, marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
                <Layers size={14} /> Stage 04 • Wireframe Sphere & Zero-Trust Guardians
              </div>
              <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3.2rem)', fontWeight: 800, color: '#fff', marginBottom: '1rem' }}>
                Zero-Trust Security & Token-Saving Guardians
              </h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', maxWidth: '700px', margin: '0 auto', lineHeight: 1.6 }}>
                Our 5 cute living file & shield guardians actively intercept prompt injection, audit SQL boundaries, and enforce fail-closed compliance across all enterprise tenants.
              </p>
            </div>

            <PipelineGuardians />

            <div style={{ marginTop: '3rem' }}>
              <SystemArchitecture />
            </div>
          </div>
        </section>

      </main>

      {/* Executive Attribution Footer */}
      <footer style={{
        position: 'relative',
        zIndex: 20,
        background: 'rgba(10, 11, 16, 0.9)',
        backdropFilter: 'blur(20px)',
        borderTop: '1px solid rgba(255, 255, 255, 0.08)',
        padding: '2.5rem 2rem',
        textAlign: 'center',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '1rem',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap', justifyContent: 'center' }}>
          <span style={{ color: '#fff', fontSize: '0.95rem', fontWeight: 600, fontFamily: 'var(--font-sans)' }}>
            Architected & Engineered by Rajveer Singh Sethi • Applied AI & Spatial Systems
          </span>
          <span style={{ color: 'var(--text-secondary)', fontSize: '0.90rem' }}>|</span>
          <a
            href="https://github.com/rajveersciai-web"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: '#22d3ee', textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500 }}
          >
            GitHub
          </a>
          <span style={{ color: 'var(--text-secondary)' }}>•</span>
          <a
            href="https://www.linkedin.com/in/rajveer-singh-sethi-073783438/"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: '#c084fc', textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500 }}
          >
            LinkedIn
          </a>
        </div>
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.4rem',
          background: 'rgba(34, 211, 238, 0.08)',
          border: '1px solid rgba(34, 211, 238, 0.25)',
          padding: '0.3rem 0.9rem',
          borderRadius: '20px',
          color: '#22d3ee',
          fontSize: '0.75rem',
          fontFamily: 'var(--font-mono)',
          letterSpacing: '0.5px',
          textTransform: 'uppercase',
        }}>
          Built exclusively for Parsewave.ai
        </div>
      </footer>
    </div>
  );
}

export default App;
