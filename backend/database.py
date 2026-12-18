import sqlite3
import json
import os
from typing import List, Dict, Any, Optional

DB_PATH = os.path.join(os.path.dirname(__file__), "spatial_studio.db")

def get_db_connection() -> sqlite3.Connection:
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn

def init_db() -> None:
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS knowledge_chunks (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            tenant_id TEXT NOT NULL,
            title TEXT NOT NULL,
            content TEXT NOT NULL,
            embedding TEXT,
            metadata TEXT
        )
    """)
    conn.commit()
    
    # Check if Parsewave.ai chunks exist, if not seed default enterprise chunks for Parsewave.ai and tenants
    cursor.execute("SELECT COUNT(*) as count FROM knowledge_chunks WHERE tenant_id = 'Parsewave.ai'")
    row = cursor.fetchone()
    if not row or row["count"] == 0:
        seed_chunks = [
            # Chunk 1: Company Profile & Financial Scale
            (
                "parsewave_rl_core",
                "Company Profile & Financial Scale",
                "Founded in 2023 in Abu Dhabi, UAE, Parsewave.ai is a privately held boutique Enterprise AI, Oracle Cloud ERP, and Digital Engineering consultancy. Operating with 11–50 senior specialists, Parsewave.ai generates an estimated $1.5M–$8.0M in annual revenue, achieving a benchmark of ~$100k–$200k per-consultant. The firm drives a 35% improvement in candidate deployment efficiency via automated onboarding and tracking systems.",
                json.dumps([0.15, 0.88, 0.32, 0.74]),
                json.dumps({"category": "company_profile", "tenant": "parsewave_rl_core"})
            ),
            # Chunk 2: Leadership & Operating Model
            (
                "parsewave_rl_core",
                "Leadership & Operating Model",
                "Unlike product-led AI vendors, Parsewave.ai operates as a boutique architecture-first systems integrator and engineering consultancy. Privately held with a lean structure and zero bloated C-suite overhead, Parsewave.ai relies exclusively on senior solution architects, principal engineers, and tight-knit delivery leads to ensure direct client access and rapid execution.",
                json.dumps([0.22, 0.79, 0.41, 0.68]),
                json.dumps({"category": "leadership", "tenant": "parsewave_rl_core"})
            ),
            # Chunk 3: UAE Broader AI Market Trajectory 2024–2036
            (
                "parsewave_rl_core",
                "UAE Broader AI Market Trajectory (2024–2036)",
                "The broader UAE AI market was valued at $4.60B in 2025, projected to reach $9.80B in 2026 and surge to $51.29B by 2036 at a robust 18.0% CAGR. This phenomenal expansion is propelled directly by the UAE National Strategy for Artificial Intelligence 2031, federal digital transformation initiatives, and mandatory sovereign cloud policies across government and critical infrastructure.",
                json.dumps([0.31, 0.62, 0.84, 0.45]),
                json.dumps({"category": "market_trajectory", "tenant": "parsewave_rl_core"})
            ),
            # Chunk 4: UAE Enterprise AI Software & Services Segment 2024–2030
            (
                "parsewave_rl_core",
                "UAE Enterprise AI Software & Services Segment (2024–2030)",
                "The specific UAE Enterprise AI software and services market is expanding at an extraordinary 39.1% CAGR—more than double the growth rate of the broader AI market—growing rapidly from $691.9M in 2024 to $4.78B by 2030. Enterprise demand is heavily concentrated in sovereign RAG, automated ERP workflows, and secure private LLM deployments.",
                json.dumps([0.28, 0.65, 0.81, 0.49]),
                json.dumps({"category": "enterprise_segment", "tenant": "parsewave_rl_core"})
            ),
            # Chunk 5: Competitive Battlecard — Core42 / G42
            (
                "parsewave_rl_core",
                "Competitive Battlecard: Core42 / G42",
                "Core42 (formed by merging G42 Cloud, Injazat, and G42 subsidiaries) employs 1,000+ staff and controls sovereign cloud infrastructure over Microsoft Azure, Alpa/K2 Think, and Stargate UAE compute. Parsewave.ai successfully competes against Core42 by offering fast-turnaround custom Oracle + AI middleware without multi-quarter conglomerate procurement cycles, bureaucratic vendor lock-in, or rigid platform silos.",
                json.dumps([0.41, 0.52, 0.68, 0.75]),
                json.dumps({"category": "competition", "rival": "core42", "tenant": "parsewave_rl_core"})
            ),
            # Chunk 6: Competitive Battlecard — e& enterprise & Injazat
            (
                "parsewave_rl_core",
                "Competitive Battlecard: e& enterprise & Injazat",
                "e& enterprise (formerly Etisalat Digital, 1,000+ staff) delivers OneCloud sovereign Oracle/OCI services targeting mega telecom and federal government contracts; Injazat focuses on large-scale digital transformation. Parsewave.ai routinely wins agile mid-to-large enterprise engagements by offering significantly lower overhead, direct senior architect access, and specialized AI systems integration without corporate bloat.",
                json.dumps([0.35, 0.58, 0.72, 0.63]),
                json.dumps({"category": "competition", "rival": "e_and_enterprise", "tenant": "parsewave_rl_core"})
            ),
            # Chunk 7: Competitive Battlecard — Saal.ai & Regional Mid-Market
            (
                "parsewave_rl_core",
                "Competitive Battlecard: Saal.ai & Regional Mid-Market",
                "Saal.ai (Abu Dhabi, 50–200 staff, backed by Abu Dhabi Capital Group) commercializes proprietary platforms including DigiXT, SovereignGPT, and Arabic NLP models. Regional mid-market competitors include TechGroupe (50–249 staff, ERP/CRM) and BDO UAE (250+ staff, advisory). Parsewave.ai differentiates itself through vendor-agnostic custom engineering wired directly into Oracle Cloud stacks.",
                json.dumps([0.38, 0.61, 0.69, 0.58]),
                json.dumps({"category": "competition", "rival": "saal_ai", "tenant": "parsewave_rl_core"})
            ),
            # Chunk 8: Competitive Battlecard — Global System Integrators & Talent Platforms
            (
                "parsewave_rl_core",
                "Competitive Battlecard: GSIs & Talent Platforms",
                "Parsewave.ai competes against Global System Integrators (Accenture, Deloitte, Capgemini, PwC) on delivery agility, responsiveness, and cost-efficiency, and against boutique AI staffing networks (Turing, Toptal, Andela) by pairing elite specialist AI talent augmentation with full architectural ownership and turnkey deployment guarantees.",
                json.dumps([0.25, 0.72, 0.55, 0.66]),
                json.dumps({"category": "competition", "rival": "gsis_and_platforms", "tenant": "parsewave_rl_core"})
            ),
            # Chunk 9: Oracle Cloud Infrastructure & Sovereign UAE Regions
            (
                "parsewave_rl_core",
                "Oracle Cloud Infrastructure & Sovereign UAE Regions",
                "Oracle operates dual UAE cloud regions (Dubai launched 2020, Abu Dhabi launched 2021), featuring the advanced Abu Dhabi OCI Supercluster (housing 4,000+ NVIDIA Blackwell GPUs), e& enterprise OneCloud integration, and dedicated air-gapped Sovereign Cloud regions specifically designed for defense, intelligence, and regulated financial workloads.",
                json.dumps([0.48, 0.75, 0.38, 0.52]),
                json.dumps({"category": "cloud_infrastructure", "partner": "oracle", "tenant": "parsewave_rl_core"})
            ),
            # Chunk 10: 3-Phase Architecture-First Delivery Workflow
            (
                "parsewave_rl_core",
                "3-Phase Architecture-First Delivery Workflow",
                "Parsewave.ai executes client engagements via a rigorous 3-phase methodology: Phase 1 — Comprehensive use-case & data readiness audit (legacy Oracle schema audit, API gateway design, RBAC mapping); Phase 2 — Pilot scoping & accuracy validation against real enterprise inputs before committing to full build; Phase 3 — Production handover with continuous monitoring, evaluation, and automated retraining loops.",
                json.dumps([0.19, 0.81, 0.44, 0.69]),
                json.dumps({"category": "delivery_workflow", "phases": 3, "tenant": "parsewave_rl_core"})
            ),
            # Chunk 11: Commercial SOW & Delivery Guarantees
            (
                "parsewave_rl_core",
                "Commercial SOW & Delivery Guarantees",
                "Parsewave.ai structures turnkey Statements of Work (SOW) as 12-week engagements: Weeks 1–4 Architecture & Data Readiness, Weeks 4–8 Sovereign AI Pipeline Build, and Weeks 9–12 Evaluation & Handover. Guarantees include >92% retrieval accuracy benchmark, named Lead Solution Architect lock-in, 100% client IP ownership, and a 15% milestone holdback tied strictly to 30-day post-launch SLA stability.",
                json.dumps([0.26, 0.68, 0.78, 0.51]),
                json.dumps({"category": "commercial_sow", "duration_weeks": 12, "tenant": "parsewave_rl_core"})
            ),
            # Chunk 12: Banking & Financial Services Compliance — CBUAE & DIFC/ADGM
            (
                "parsewave_rl_core",
                "Banking & Financial Services Compliance (CBUAE & DIFC/ADGM)",
                "Full adherence to Central Bank of the UAE (CBUAE) Outsourcing Regulations, Consumer Protection Standards, and Sovereign Financial Cloud mandates. Integrates read-only, threshold-gated Oracle Flexcube ERP ledger connections with immutable cryptographic audit trails for automated KYC/AML triage and financial risk reporting.",
                json.dumps([0.52, 0.45, 0.83, 0.61]),
                json.dumps({"category": "compliance", "domain": "banking", "tenant": "parsewave_rl_core"})
            ),
            # Chunk 13: Healthcare & Life Sciences Compliance — DoH Abu Dhabi & DHA Dubai
            (
                "parsewave_rl_core",
                "Healthcare & Life Sciences Compliance (DoH Abu Dhabi & DHA Dubai)",
                "Strict compliance with UAE Federal Law No. 2 of 2019 (ICT in Health Fields), Abu Dhabi Department of Health (DoH) Malaffi standards, HIPAA-equivalent PHI encryption at rest and in transit, HL7/FHIR Oracle Health (Cerner) interoperability, and zero-hallucination clinical safety guardrails mandating clinician sign-off on all AI-assisted insights.",
                json.dumps([0.44, 0.55, 0.79, 0.58]),
                json.dumps({"category": "compliance", "domain": "healthcare", "tenant": "parsewave_rl_core"})
            ),
            # Chunk 14: Public Sector & Sovereign Governance — NESA / SIA & UAE PDPL
            (
                "parsewave_rl_core",
                "Public Sector & Sovereign Governance (NESA/SIA & UAE PDPL)",
                "Deployment on certified UAE sovereign infrastructure (e& OneCloud / OCI Dedicated Region) operating under UAE Information Assurance (IA / NESA) controls, UAE Personal Data Protection Law (PDPL) data residency, bilingual Gulf/Modern Standard Arabic + English semantic retrieval, and NESA-compliant GraphQL middleware.",
                json.dumps([0.39, 0.64, 0.76, 0.53]),
                json.dumps({"category": "compliance", "domain": "public_sector", "tenant": "parsewave_rl_core"})
            ),
            # Chunk 15: Core Technical Capabilities & Solutions
            (
                "parsewave_rl_core",
                "Core Technical Capabilities & Solutions",
                "Parsewave.ai delivers five core technical pillars: (1) Generative AI & LLM Solutions (enterprise assistants grounded in private data); (2) Agentic AI Intelligent Automation (multi-step workflows with human-in-the-loop oversight); (3) Oracle Cloud & ERP Middleware Integration; (4) Data & Cloud Platform Engineering; and (5) Specialist AI & Data Talent Augmentation.",
                json.dumps([0.21, 0.86, 0.33, 0.72]),
                json.dumps({"category": "capabilities", "pillars": 5, "tenant": "parsewave_rl_core"})
            ),
            # Chunk 16: Strategic SWOT & Revenue Scaling Model
            (
                "parsewave_rl_core",
                "Strategic SWOT & Revenue Scaling Model",
                "Strengths include vendor-agnostic agility, zero lock-in, senior architect access, and low overhead. Key opportunities stem from the $4.78B UAE enterprise AI boom and Oracle Sovereign Cloud partner demand. The revenue model scales via turnkey AI/Oracle projects targeting ~$150k per consultant at ~75% billable utilization (e.g., 30 consultants modeling ~$4.5M–$6.5M in annual revenue).",
                json.dumps([0.33, 0.74, 0.65, 0.48]),
                json.dumps({"category": "swot_revenue", "tenant": "parsewave_rl_core"})
            )
        ]
        
        cursor.executemany("""
            INSERT INTO knowledge_chunks (tenant_id, title, content, embedding, metadata)
            VALUES (?, ?, ?, ?, ?)
        """, seed_chunks)
        conn.commit()
    conn.close()

def fetch_chunks_for_tenant(tenant_id: str) -> List[Dict[str, Any]]:
    conn = get_db_connection()
    cursor = conn.cursor()
    # Enforce strict row-level tenant isolation: WHERE tenant_id = ?
    cursor.execute("""
        SELECT id, tenant_id, title, content, embedding, metadata
        FROM knowledge_chunks
        WHERE tenant_id = ?
    """, (tenant_id.lower().strip(),))
    rows = cursor.fetchall()
    conn.close()
    
    results = []
    for r in rows:
        emb = []
        try:
            if r["embedding"]:
                emb = json.loads(r["embedding"])
        except Exception:
            emb = []
            
        meta = {}
        try:
            if r["metadata"]:
                meta = json.loads(r["metadata"])
        except Exception:
            meta = {}
            
        results.append({
            "chunk_id": r["id"],
            "tenant_id": r["tenant_id"],
            "title": r["title"],
            "content": r["content"],
            "embedding": emb,
            "metadata": meta
        })
    return results
