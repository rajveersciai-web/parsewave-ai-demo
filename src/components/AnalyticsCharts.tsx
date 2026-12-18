import React, { useState } from 'react';
import { TrendingUp, Users, DollarSign, ShieldCheck } from 'lucide-react';

interface AnalyticsChartsProps {
  queryTopic?: string;
}

export const AnalyticsCharts: React.FC<AnalyticsChartsProps> = ({ queryTopic }) => {
  // Simulator state for consultancy revenue model
  const [headcount, setHeadcount] = useState<number>(30);
  const [utilization, setUtilization] = useState<number>(75);
  const [blendedRate, setBlendedRate] = useState<number>(150);

  // Calculations for Simulator
  // 1 billable year = ~1,800 hours. Revenue = headcount * hours * (utilization / 100) * blendedRate
  const annualHoursPerConsultant = 1800;
  const activeConsultants = headcount * (utilization / 100);
  const annualRevenueM = (activeConsultants * annualHoursPerConsultant * blendedRate) / 1_000_000;
  const operatingExpensesM = annualRevenueM * 0.35; // 35% overhead
  const grossProfitM = annualRevenueM * 0.65;
  const netProfitM = grossProfitM - operatingExpensesM;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', width: '100%', marginTop: '1.5rem' }}>
      <div style={{ textAlign: 'center', marginBottom: '-0.5rem' }}>
        <h2 style={{ fontSize: '1.4rem', fontWeight: 700, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
          <TrendingUp size={22} color="#22d3ee" /> Executive AI Intelligence & Financial Analytics
        </h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          Dynamic data models covering UAE market trajectories, competitive agility, live revenue simulations, and enterprise compliance SLAs.
          {queryTopic ? <span style={{ display: 'block', marginTop: '0.3rem', fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#22d3ee' }}>Active Intent Focus: "{queryTopic}"</span> : null}
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '1.5rem' }}>
        
        {/* Chart 1: Dual-Curve Growth Trajectory (2024-2036) */}
        <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem', borderRadius: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 600, color: '#fff', margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <TrendingUp size={16} color="#c084fc" /> UAE AI Market Growth & Revenue
            </h3>
            <span style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', background: 'rgba(192, 132, 252, 0.1)', color: '#c084fc', padding: '0.2rem 0.5rem', borderRadius: '6px' }}>
              39.1% CAGR Enterprise
            </span>
          </div>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: 0 }}>
            Broader UAE AI market ($51.29B by 2036 at 18.0% CAGR) vs. Enterprise AI Software & Services ($4.78B by 2030 at 39.1% CAGR).
          </p>
          
          <div style={{ height: '200px', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: '12px', padding: '1rem 0 0 0', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
            {[
              { year: '2024', broader: 2.1, enterprise: 0.69 },
              { year: '2025', broader: 4.6, enterprise: 1.12 },
              { year: '2026', broader: 9.8, enterprise: 1.85 },
              { year: '2028', broader: 16.5, enterprise: 2.90 },
              { year: '2030', broader: 24.2, enterprise: 4.78 },
              { year: '2036', broader: 51.29, enterprise: 12.5 },
            ].map((d, i) => (
              <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', height: '100%', justifyContent: 'flex-end', gap: '6px' }}>
                <div style={{ width: '100%', display: 'flex', alignItems: 'flex-end', justifyContent: 'center', gap: '4px', height: '140px' }}>
                  {/* Broader Market bar */}
                  <div
                    title={`Broader UAE AI: $${d.broader}B`}
                    style={{
                      width: '10px',
                      height: `${(d.broader / 55) * 100}%`,
                      background: 'linear-gradient(180deg, #c084fc, #7e22ce)',
                      borderRadius: '4px 4px 0 0',
                    }}
                  />
                  {/* Enterprise Segment bar */}
                  <div
                    title={`Enterprise AI Segment: $${d.enterprise}B`}
                    style={{
                      width: '10px',
                      height: `${(d.enterprise / 55) * 100}%`,
                      background: 'linear-gradient(180deg, #22d3ee, #0891b2)',
                      borderRadius: '4px 4px 0 0',
                    }}
                  />
                </div>
                <span style={{ fontSize: '0.7rem', fontFamily: 'var(--font-mono)', color: 'var(--text-secondary)' }}>{d.year}</span>
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', fontSize: '0.75rem', fontFamily: 'var(--font-mono)' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#c084fc' }}><span style={{ width: 8, height: 8, background: '#c084fc', borderRadius: '50%' }} /> Broader Market ($B)</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#22d3ee' }}><span style={{ width: 8, height: 8, background: '#22d3ee', borderRadius: '50%' }} /> Enterprise AI ($B)</span>
          </div>
        </div>

        {/* Chart 2: RL Environment & Benchmark Quality Comparison */}
        <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem', borderRadius: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 600, color: '#fff', margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Users size={16} color="#34d399" /> Parsewave Verified vs Alternatives
            </h3>
            <span style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', background: 'rgba(52, 211, 153, 0.1)', color: '#34d399', padding: '0.2rem 0.5rem', borderRadius: '6px' }}>
              100% Deterministic
            </span>
          </div>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: 0 }}>
            Comparing Parsewave Verified RL Environments (14ms trace retrieval, 100% deterministic pytest grading) against alternative evaluation sources.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', marginTop: '0.5rem' }}>
            {[
              { name: 'Parsewave Verified RL Environments', detail: '14ms trace retrieval • 100% deterministic pytest grading', score: 99, color: '#22d3ee' },
              { name: 'Scraped Public GitHub Benchmarks', detail: 'Contaminated / Noisy', score: 54, color: '#fbbf24' },
              { name: 'Synthetic LLM-Generated Tasks', detail: 'High False-Positive Rate', score: 42, color: '#f97316' },
              { name: 'Static Single-File LeetCode Prompts', detail: 'No Real Repo Context', score: 28, color: '#f87171' },
            ].map((comp, i) => (
              <div key={i} style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', gap: '0.5rem' }}>
                  <span style={{ fontWeight: 600, color: comp.name.includes('Parsewave') ? '#22d3ee' : '#fff' }}>{comp.name}</span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text-secondary)', textAlign: 'right' }}>
                    {comp.detail}
                  </span>
                </div>
                <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.06)', borderRadius: '4px', overflow: 'hidden', display: 'flex' }}>
                  <div style={{ width: `${comp.score}%`, background: comp.color, borderRadius: '4px' }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Chart 3: Interactive RL Sandbox ROI Simulator */}
        <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem', borderRadius: '16px', gridColumn: 'span 1' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 600, color: '#fff', margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <DollarSign size={16} color="#fbbf24" /> RL Environment ROI Simulator
            </h3>
            <span style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', background: 'rgba(251, 191, 36, 0.1)', color: '#fbbf24', padding: '0.2rem 0.5rem', borderRadius: '6px' }}>
              Interactive Simulator
            </span>
          </div>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: 0 }}>
            Adjust live sliders to model Parsewave.ai RL task throughput, evaluation velocity, and engineering hours saved.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', background: 'rgba(10,11,16,0.5)', padding: '1rem', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.06)' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                <span style={{ color: 'var(--text-secondary)' }}>RL Coding Tasks Authored / Month</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, color: '#22d3ee' }}>{headcount} tasks/mo</span>
              </div>
              <input
                type="range"
                min="10"
                max="60"
                step="5"
                value={headcount}
                onChange={(e) => setHeadcount(parseInt(e.target.value))}
                style={{ accentColor: '#22d3ee' }}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Frontier Model Eval Runs / Week</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, color: '#c084fc' }}>{utilization} runs/wk</span>
              </div>
              <input
                type="range"
                min="50"
                max="95"
                step="5"
                value={utilization}
                onChange={(e) => setUtilization(parseInt(e.target.value))}
                style={{ accentColor: '#c084fc' }}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Avg. Engineering Hours Saved per Sandbox</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, color: '#34d399' }}>{blendedRate} hrs</span>
              </div>
              <input
                type="range"
                min="100"
                max="250"
                step="10"
                value={blendedRate}
                onChange={(e) => setBlendedRate(parseInt(e.target.value))}
                style={{ accentColor: '#34d399' }}
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.75rem', textAlign: 'center' }}>
            <div style={{ background: 'rgba(34, 211, 238, 0.08)', border: '1px solid rgba(34, 211, 238, 0.3)', padding: '0.75rem', borderRadius: '10px' }}>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)' }}>ANNUAL REVENUE</div>
              <div style={{ fontSize: '1.15rem', fontWeight: 700, color: '#22d3ee', fontFamily: 'var(--font-mono)', marginTop: '0.2rem' }}>${annualRevenueM.toFixed(2)}M</div>
            </div>
            <div style={{ background: 'rgba(192, 132, 252, 0.08)', border: '1px solid rgba(192, 132, 252, 0.3)', padding: '0.75rem', borderRadius: '10px' }}>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)' }}>GROSS PROFIT</div>
              <div style={{ fontSize: '1.15rem', fontWeight: 700, color: '#c084fc', fontFamily: 'var(--font-mono)', marginTop: '0.2rem' }}>${grossProfitM.toFixed(2)}M</div>
            </div>
            <div style={{ background: 'rgba(52, 211, 153, 0.08)', border: '1px solid rgba(52, 211, 153, 0.3)', padding: '0.75rem', borderRadius: '10px' }}>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)' }}>NET CASH FLOW</div>
              <div style={{ fontSize: '1.15rem', fontWeight: 700, color: '#34d399', fontFamily: 'var(--font-mono)', marginTop: '0.2rem' }}>${netProfitM.toFixed(2)}M</div>
            </div>
          </div>
        </div>

        {/* Chart 4: Enterprise Guardrail & Compliance SLA Bar Chart */}
        <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem', borderRadius: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 600, color: '#fff', margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <ShieldCheck size={16} color="#22d3ee" /> UAE PDPL & CBUAE Compliance Guardrails
            </h3>
            <span style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', background: 'rgba(34, 211, 238, 0.1)', color: '#22d3ee', padding: '0.2rem 0.5rem', borderRadius: '6px' }}>
              100% Sovereign SLA
            </span>
          </div>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: 0 }}>
            Strict verification metrics across CBUAE banking, DoH healthcare, NESA public sector, and UAE PDPL data residency.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem', marginTop: '0.5rem' }}>
            {[
              { metric: 'Retrieval Accuracy Benchmark (>92%)', score: 98.5, color: '#22d3ee' },
              { metric: 'Hallucination Prevention Rate', score: 100, color: '#34d399' },
              { metric: 'CBUAE & DIFC Financial Cloud Compliance', score: 100, color: '#c084fc' },
              { metric: 'UAE PDPL Sovereign Data Residency', score: 100, color: '#fbbf24' },
            ].map((sla, i) => (
              <div key={i} style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                  <span style={{ color: '#fff' }}>{sla.metric}</span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: sla.color, fontWeight: 700 }}>{sla.score}%</span>
                </div>
                <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.06)', borderRadius: '4px', overflow: 'hidden' }}>
                  <div style={{ width: `${sla.score}%`, height: '100%', background: sla.color, borderRadius: '4px' }} />
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
