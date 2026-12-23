/**
 * QUBITHRS SERVICE SPECIFICATION ENGINE
 * 5 Core Enterprise Divisions:
 * 01. Data Analytics & Business Intelligence (id: data-analytics)
 * 02. AI & Intelligent Automation (id: ai-automation)
 * 03. Software & Custom Web Development (id: software-web)
 * 04. Cloud & DevOps Engineering (id: cloud-devops)
 * 05. Cybersecurity & Digital Defense (id: cybersecurity-defense)
 *
 * 10-Section Master Architecture per Division:
 * 1. Hero - Large heading + description + dual CTAs
 * 2. Overview - Short introduction + 4 key delivery metrics
 * 3. What's Included - Exactly 10 comprehensive service cards
 * 4. Technologies - Technology logo & stack grid
 * 5. Capabilities - Technical feature grid
 * 6. Why Choose Us - Enterprise client benefits section
 * 7. Development Process - 7-step chronological timeline (Phase-based)
 * 8. Industries / Clients - Target client categories & verticals
 * 9. FAQs - Interactive accordion
 * 10. CTA - Final high-impact contact & project kickoff section
 *
 * Theme: QUBITHRS Monochromatic Obsidian Luxury (#000000, #FFFFFF, Slate #94A3B8)
 */

(function () {
  'use strict';

  // Master Service Specification Data Dictionary (All 5 Divisions)
  const SERVICES_SPEC_DATA = {
    'data-analytics': {
      id: 'data-analytics',
      divisionNumber: '01',
      badge: 'DIVISION 01 • DATA ANALYTICS & BI',
      title: 'Data Analytics & Business Intelligence',
      subtitle: 'Unified cloud data setup, automated ETL pipelines, and clean executive dashboards built to turn scattered business data into clear reporting.',
      overview: 'Our Data Analytics & BI division builds clean data warehouses, automated ETL pipelines, and interactive dashboards tailored to your KPIs. We connect your scattered databases, CRMs, and payment platforms into one reliable reporting layer so teams make decisions using consistent numbers.',
      metrics: [
        { label: 'Delivery Model', value: 'Milestone-Based' },
        { label: 'Architecture', value: 'Unified Data Setup' },
        { label: 'Pipeline Flow', value: 'Automated ETL Sync' },
        { label: 'Support Window', value: '30 Days' }
      ],
      whatsIncluded: [
        {
          num: '01',
          title: 'Executive KPI & Interactive Business Dashboards',
          desc: 'Custom reporting dashboards tracking revenue, customer acquisition, operational velocity, and profit margins clearly.',
          icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/></svg>'
        },
        {
          num: '02',
          title: 'Automated ETL & Data Pipeline Engineering',
          desc: 'Reliable ingestion pipelines connecting payment processors, CRMs, ERPs, and analytics platforms with validation checks and retry handling.',
          icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>'
        },
        {
          num: '03',
          title: 'Cloud Data Warehouse Modeling & Optimization',
          desc: 'Clean schema modeling in Snowflake, Google BigQuery, and PostgreSQL with proper indexing and query optimization.',
          icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/><path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3"/></svg>'
        },
        {
          num: '04',
          title: 'Event Streaming & Operational Telemetry',
          desc: 'ClickHouse, Kafka, and Redis pipelines built to stream user events, orders, and operational logs smoothly.',
          icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>'
        },
        {
          num: '05',
          title: 'Customer Cohort & Retention Analytics',
          desc: 'Practical behavioral segmentation, retention cohort tables, lifetime value (LTV) tracking, and churn trend signals.',
          icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>'
        },
        {
          num: '06',
          title: 'Cash Flow & Demand Forecasting Models',
          desc: 'Regression and time-series forecasting workflows helping teams estimate monthly revenue, inventory demand, and sales trends.',
          icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="20" x2="12" y2="10"/><line x1="18" y1="20" x2="18" y2="4"/><line x1="6" y1="20" x2="6" y2="16"/></svg>'
        },
        {
          num: '07',
          title: 'Multi-Source Data Cleaning & Harmonization',
          desc: 'Automated deduplication, format normalization, schema mapping, and validation rules turning messy exports into clean datasets.',
          icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="m9 12 2 2 4-4"/></svg>'
        },
        {
          num: '08',
          title: 'Scheduled Executive KPI Briefings',
          desc: 'Automated delivery of clean PDF summaries, Slack/Teams digests, and scheduled email snapshots for decision-makers.',
          icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>'
        },
        {
          num: '09',
          title: 'Embedded Analytics for SaaS & Client Portals',
          desc: 'Clean customer-facing charts integrated inside your web application with role-scoped tenant data isolation.',
          icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="M9 21V9"/></svg>'
        },
        {
          num: '10',
          title: 'Data Access Hygiene & Retention Controls',
          desc: 'Role-based table permissions, encrypted sensitive fields, structured data retention rules, and change logging.',
          icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>'
        }
      ],
      technologies: [
        { name: 'Python', category: 'Data Core', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 2c4 0 4 2 4 4v2h-4v1h6c2 0 4 2 4 4s-2 4-4 4h-2v-2h-4v-1h4V8H6C4 8 2 6 2 4s2-2 4-2h6z"/></svg>' },
        { name: 'SQL & dbt', category: 'Transformation', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect width="18" height="18" x="3" y="3" rx="3"/><path d="M7 10h10M7 14h6"/></svg>' },
        { name: 'PostgreSQL', category: 'Relational DB', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>' },
        { name: 'Snowflake', category: 'Warehouse', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>' },
        { name: 'Google BigQuery', category: 'Analytics Cloud', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polygon points="12 12 2 17 12 22 22 17 12 12"/></svg>' },
        { name: 'ClickHouse', category: 'Analytics DB', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><line x1="6" y1="20" x2="6" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="18" y1="20" x2="18" y2="14"/></svg>' },
        { name: 'Apache Airflow', category: 'Orchestration', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polygon points="12 2 19 8 19 16 12 22 5 16 5 8 12 2"/></svg>' },
        { name: 'Redis', category: 'In-Memory Cache', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polygon points="12 2 2 7 12 12 22 7 12 2"/></svg>' },
        { name: 'Apache Kafka', category: 'Event Bus', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="3"/><circle cx="5" cy="5" r="2"/><circle cx="19" cy="19" r="2"/></svg>' },
        { name: 'Next.js & D3', category: 'Visual UI', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="10"/><path d="M9 16.5V7.5l7 9V7.5"/></svg>' },
        { name: 'PowerBI / Metabase', category: 'BI Platform', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/></svg>' },
        { name: 'Docker', category: 'Deployment', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect width="4" height="3" x="4" y="9"/><rect width="4" height="3" x="10" y="9"/><path d="M2 13h20c0 4-4 7-10 7S2 17 2 13z"/></svg>' }
      ],
      capabilities: [
        {
          title: 'Fast Query Indexing & Summary Tables',
          desc: 'Warehouse partitioning, clean indexing, and pre-aggregated summary tables so analytical dashboards load smoothly.',
          icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/></svg>'
        },
        {
          title: 'Idempotent ETL Validation & Retries',
          desc: 'Repeatable ingestion pipelines with automated error queues and rollback controls so sync failures do not corrupt reporting tables.',
          icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>'
        },
        {
          title: 'Continuous Sync & Event Ingestion',
          desc: 'Scheduled and event-driven processors syncing orders, customer updates, and operational logs into reporting tables reliably.',
          icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>'
        },
        {
          title: 'Role-Based Row & Column Access Rules',
          desc: 'Structured permissions ensuring sensitive financial metrics and PII fields stay restricted by team role.',
          icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>'
        },
        {
          title: 'Automated KPI Threshold Alerts',
          desc: 'Scheduled checks that flag unexpected drops in revenue, payment failures, or operational bottlenecks early.',
          icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>'
        },
        {
          title: 'Clean Dashboard UX & Visual Clarity',
          desc: 'Minimalist dark dashboards designed with responsive charts, clear date filters, and zero visual clutter.',
          icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/></svg>'
        }
      ],
      whyChooseUs: [
        {
          title: '100% Full IP & Warehouse Ownership',
          desc: 'You own every SQL query, pipeline script, database schema, and dashboard repository with zero vendor lock-in.',
          icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>'
        },
        {
          title: 'Consistent Single Source of Truth',
          desc: 'We align conflicting metrics across sales, finance, and marketing using clear, tested transformation models.',
          icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>'
        },
        {
          title: '30-Day Post-Launch Support Window',
          desc: 'Includes 30 days of scoped handover support covering pipeline schedules, schema adjustments, and dashboard tuning.',
          icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>'
        },
        {
          title: 'Direct Senior Data Engineers',
          desc: 'Collaborate directly with engineers building your schemas and ETL code without layers of account managers.',
          icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>'
        },
        {
          title: 'Clear Milestone Progress Walkthroughs',
          desc: 'Loom screen recordings demonstrating data reconciliation checks, pipeline runs, and dashboard views at each milestone.',
          icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>'
        },
        {
          title: 'Transparent Milestone Pricing',
          desc: 'Scope-defined, milestone-based engagements with no hidden billable hours or unexpected surprises.',
          icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>'
        }
      ],
      processSteps: [
        {
          step: '01',
          title: 'Data Audit & Schema Discovery',
          duration: 'Phase 1',
          desc: 'Reviewing existing databases, APIs, CRM tools, and defining your core business KPI requirements.'
        },
        {
          step: '02',
          title: 'Warehouse Architecture Blueprint',
          duration: 'Phase 2',
          desc: 'Designing clean data models, pipeline schedules, transformation rules, and access permissions.'
        },
        {
          step: '03',
          title: 'Automated Ingestion Pipeline Build',
          duration: 'Phase 3',
          desc: 'Building custom ETL connectors, Airflow/dbt workflows, deduplication routines, and schema migrations.'
        },
        {
          step: '04',
          title: 'Interactive Dashboard & Chart UI Engineering',
          duration: 'Phase 4',
          desc: 'Building clean dashboards with responsive filters, drill-downs, CSV/PDF exports, and scheduled alerts.'
        },
        {
          step: '05',
          title: 'Data Reconciliation & QA Testing',
          duration: 'Phase 5',
          desc: 'Cross-checking dashboard numbers against raw source records and testing query speed on realistic dataset sizes.'
        },
        {
          step: '06',
          title: 'Production Deployment & Team Onboarding',
          duration: 'Phase 6',
          desc: 'Deploying to your cloud warehouse, validating scheduled sync jobs, and walking your team through the reports.'
        },
        {
          step: '07',
          title: 'Full IP Transfer & 30-Day Support Window',
          duration: 'Phase 7',
          desc: 'Transferring all query repositories, credentials, runbooks, and 30 days of scoped handover support.'
        }
      ],
      industries: [
        { title: 'FinTech & Digital Payments', desc: 'Transaction volume tracking, anomaly flags, payout reconciliation, and revenue reporting.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="20" height="14" x="2" y="5" rx="2"/></svg>' },
        { title: 'E-Commerce & Omnichannel Retail', desc: 'Multi-channel sales summaries, inventory turnover metrics, return rates, and customer LTV views.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14z"/></svg>' },
        { title: 'B2B SaaS & Digital Platforms', desc: 'MRR/ARR growth tracking, cohort churn tables, feature usage reports, and net retention metrics.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg>' },
        { title: 'Logistics & Supply Chain', desc: 'Fleet transit reporting, warehouse fulfillment bottlenecks, route cost tracking, and carrier logs.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="16" height="13" x="1" y="6" rx="2"/></svg>' },
        { title: 'Healthcare & Clinical Portals', desc: 'Patient census summaries, clinic capacity utilization, wait-time tracking, and structured reporting.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3z"/></svg>' },
        { title: 'Manufacturing & Industrial IoT', desc: 'Production output monitoring, machine downtime logs, defect rate tracking, and supply forecasting.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="18" height="18" x="3" y="3" rx="2"/></svg>' },
        { title: 'Real Estate & Property Portfolios', desc: 'Occupancy rate dashboards, rent collection tracking, maintenance expense breakdowns, and ROI summaries.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5z"/></svg>' },
        { title: 'Professional Services & Consulting', desc: 'Billable utilization metrics, project margin reports, resource allocation, and cash collection tracking.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="18" height="18" x="3" y="3" rx="2"/></svg>' }
      ],
      faqs: [
        { q: 'How do you verify warehouse reporting consistency?', a: 'We run reconciliation checks comparing aggregated warehouse metrics against raw source tables so mismatches between systems are spotted and fixed early.' },
        { q: 'Can we integrate data from multiple different platforms (e.g. Stripe, Shopify, ERP)?', a: 'Yes. We build unified ETL pipelines that pull from REST APIs, SQL databases, and webhooks into one organized warehouse schema.' },
        { q: 'Do we own the data warehouse and dashboard source code?', a: 'Yes, 100%. All SQL queries, dbt models, Airflow pipelines, and frontend dashboard repositories belong completely to your company.' },
        { q: 'How is project pricing and development structured?', a: 'We work on transparent, milestone-based sprints tied to clear deliverables (e.g. Data Audit, Pipeline Setup, Dashboard Build) agreed upon before starting.' },
        { q: 'Can the dashboards be embedded directly inside our existing web application?', a: 'Yes. We can build standalone executive portals or embed authenticated, role-scoped analytics views directly inside your SaaS or internal portal.' },
        { q: 'What post-launch support is included after deployment?', a: 'Projects include a 30-day scoped handover window covering pipeline health, schema tweaks, and query adjustments.' }
      ]
    },

    'ai-automation': {
      id: 'ai-automation',
      divisionNumber: '02',
      badge: 'DIVISION 02 • AI & AUTOMATION',
      title: 'AI & Intelligent Automation',
      subtitle: 'Practical AI copilots, private RAG document search, and automated business workflows built to reduce repetitive manual work.',
      overview: 'Our AI & Intelligent Automation division builds custom AI assistants, structured document extraction pipelines, and automated multi-step workflows integrated with your business tools. We connect language models securely with your company knowledge base so teams save time on repetitive tasks without unreliable hype.',
      metrics: [
        { label: 'Delivery Model', value: 'Milestone-Based' },
        { label: 'Architecture', value: 'Private RAG Setup' },
        { label: 'Output Control', value: 'Schema-Validated' },
        { label: 'Support Window', value: '30 Days' }
      ],
      whatsIncluded: [
        { num: '01', title: 'Custom AI Copilots & Task Assistants', desc: 'Guided AI assistants built around your internal SOPs, approvals, and external business tool APIs.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="18" height="18" x="3" y="3" rx="2"/></svg>' },
        { num: '02', title: 'Private RAG & Internal Knowledge Bots', desc: 'Semantic search over your internal documents, PDFs, manuals, and databases with clear source citations.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z"/></svg>' },
        { num: '03', title: 'Document, PDF & Invoice Parsing', desc: 'Automated document OCR, structured field extraction, and validation-checked accounting or CRM sync.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="20" height="14" x="2" y="5" rx="2"/></svg>' },
        { num: '04', title: 'WhatsApp, Telegram & Web Chat Assistants', desc: 'Automated customer service assistants that answer common FAQs, qualify leads, and route bookings cleanly.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>' },
        { num: '05', title: 'Automated Lead Enrichment & CRM Sync', desc: 'Organizing incoming website inquiries, categorizing buyer intent, and syncing updates cleanly into HubSpot or Salesforce.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/></svg>' },
        { num: '06', title: 'Streaming Conversational Web Interfaces', desc: 'Server-Sent Events (SSE) and WebSocket streaming chat UIs built for responsive answers and clean formatting.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/></svg>' },
        { num: '07', title: 'System Prompt Design & Output Validation', desc: 'Structured system prompts, prompt-injection guardrails, and Zod JSON schema checks for consistent outputs.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>' },
        { num: '08', title: 'Multi-Tool Webhooks & Workflow Sync', desc: 'Connecting AI workflows directly to Gmail, Slack, Stripe, Google Sheets, internal databases, and REST APIs.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="18" cy="18" r="3"/><circle cx="6" cy="6" r="3"/></svg>' },
        { num: '09', title: 'Voice Transcription & Guided Voice Flows', desc: 'Speech-to-text transcription (Whisper) and text-to-speech voice workflows integrated into support or intake apps.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/></svg>' },
        { num: '10', title: 'Token Logging, Fallbacks & Usage Limits', desc: 'Token usage tracking, rate-limit protection, backup model routing, and practical content safety filtering.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 3v18h18"/></svg>' }
      ],
      technologies: [
        { name: 'Python', category: 'AI Core', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 2c4 0 4 2 4 4v2h-4v1h6c2 0 4 2 4 4s-2 4-4 4h-2v-2h-4v-1h4V8H6C4 8 2 6 2 4s2-2 4-2h6z"/></svg>' },
        { name: 'LangChain', category: 'Agent Framework', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="6" cy="6" r="3"/><circle cx="18" cy="18" r="3"/><line x1="6" x2="18" y1="9" y2="15"/></svg>' },
        { name: 'OpenAI / Claude', category: 'Foundation LLM', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>' },
        { name: 'Pinecone / PgVector', category: 'Vector DB', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>' },
        { name: 'FastAPI', category: 'API Backend', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/></svg>' },
        { name: 'Next.js 15', category: 'Chat UI', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="10"/><path d="M9 16.5V7.5l7 9V7.5"/></svg>' },
        { name: 'Redis', category: 'Memory Cache', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polygon points="12 2 2 7 12 12 22 7 12 2"/></svg>' },
        { name: 'Docker', category: 'Deployment', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect width="4" height="3" x="4" y="9"/><rect width="4" height="3" x="10" y="9"/><path d="M2 13h20c0 4-4 7-10 7S2 17 2 13z"/></svg>' },
        { name: 'TypeScript', category: 'Validation', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect width="18" height="18" x="3" y="3" rx="3"/></svg>' },
        { name: 'Celery', category: 'Async Tasks', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polygon points="12 2 2 7 12 12 22 7 12 2"/></svg>' },
        { name: 'PostgreSQL', category: 'Relational Store', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><ellipse cx="12" cy="5" rx="9" ry="3"/></svg>' },
        { name: 'WebSockets', category: 'Streaming', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="10"/></svg>' }
      ],
      capabilities: [
        { title: 'Private API Routing & Data Hygiene', desc: 'Using enterprise API settings configured so your internal documents are kept separate from public training datasets.', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>' },
        { title: 'Hybrid RAG (Vector + Keyword Search)', desc: 'Combining vector similarity with keyword matching and rank fusion for more reliable document citations.', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" x2="16.65" y1="21" y2="16.65"/></svg>' },
        { title: 'Runtime Schema Guardrails (Zod)', desc: 'Runtime JSON Schema validation and automated format checks keeping structured AI responses predictable.', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>' },
        { title: 'Sliding-Window Conversational Memory', desc: 'Rolling conversation compaction that keeps active context focused without overflowing token budgets.', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>' },
        { title: 'Controlled SSE Response Streaming', desc: 'Server-Sent Events streaming with clean error handling and cancelable requests in the browser UI.', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/></svg>' },
        { title: 'Scoped Tool-Call Permissions', desc: 'Human-in-the-loop confirmations and explicit permission boundaries around sensitive CRM or database actions.', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="18" height="11" x="3" y="11" rx="2"/></svg>' }
      ],
      whyChooseUs: [
        { title: '100% IP & Custom Code Ownership', desc: 'All prompt pipelines, workflow code, and vector setups belong directly to your organization.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>' },
        { title: 'Privacy-First API Configuration', desc: 'Configured with private vector stores, scoped API keys, and clear data retention controls.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>' },
        { title: '30-Day Post-Launch Support Window', desc: 'Includes 30 days of scoped handover support covering prompt adjustments, webhook checks, and workflow tuning.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>' },
        { title: 'Cost-Aware Token & Model Routing', desc: 'Designed with response caching and right-sized model selection to keep your ongoing LLM API usage economical.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>' },
        { title: 'Clear Milestone Progress Walkthroughs', desc: 'Loom walkthroughs demonstrating live prompt tests, RAG retrieval quality, and integration progress.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>' },
        { title: 'Fixed Milestone Pricing', desc: 'Clear deliverables and milestone fees so you can deploy practical AI workflows without open-ended hourly billing.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>' }
      ],
      processSteps: [
        { step: '01', title: 'Workflow Review & Feasibility Audit', duration: 'Phase 1', desc: 'Reviewing your internal workflows, document formats, and identifying practical automation opportunities.' },
        { step: '02', title: 'Architecture & Model Selection', duration: 'Phase 2', desc: 'Selecting suitable foundation models, vector store schemas, RAG retrieval logic, and safety boundaries.' },
        { step: '03', title: 'Prompt Engineering & Sample Testing', duration: 'Phase 3', desc: 'Designing structured prompts, output schemas, and evaluating responses on your real sample documents.' },
        { step: '04', title: 'Tool Connectors & Interface Integration', duration: 'Phase 4', desc: 'Integrating CRM webhooks, databases, chat channels, and streaming frontend interfaces cleanly.' },
        { step: '05', title: 'Guardrail Checks & Edge-Case Review', duration: 'Phase 5', desc: 'Testing edge cases, prompt-injection boundaries, fallback paths, and citation formatting before launch.' },
        { step: '06', title: 'Production Rollout & Usage Monitoring', duration: 'Phase 6', desc: 'Deploying services with token logging, error fallbacks, and clean usage notifications.' },
        { step: '07', title: 'Handover & 30-Day Support Window', duration: 'Phase 7', desc: 'Transferring code and prompt repositories along with team documentation and 30 days of handover support.' }
      ],
      industries: [
        { title: 'Customer Support & Helpdesks', desc: 'Answering routine support FAQs clearly using verified help-center citations and escalation paths.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14z"/></svg>' },
        { title: 'Legal & Compliance Teams', desc: 'Contract clause extraction, summary drafting, NDA review checklists, and document search.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="18" height="18" x="3" y="3" rx="2"/></svg>' },
        { title: 'Real Estate & Brokerages', desc: 'Automated WhatsApp lead qualification, listing search matching, and viewing scheduling workflows.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5z"/></svg>' },
        { title: 'Finance & Accounting Teams', desc: 'Invoice field parsing, receipt OCR, structured export generation, and human-reviewed summaries.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="20" height="14" x="2" y="5" rx="2"/></svg>' },
        { title: 'Healthcare & Clinical Admin', desc: 'Intake form structuring, internal document sorting, and automated appointment confirmation flows.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3z"/></svg>' },
        { title: 'E-Commerce & Retail Brands', desc: 'Guided product finder assistants, FAQ helpers, and structured customer feedback summaries.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14z"/></svg>' },
        { title: 'Sales & Business Development', desc: 'Inbound lead summaries, CRM field updates, and draft follow-up workflows reviewed by reps.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/></svg>' },
        { title: 'Logistics & Dispatch Centers', desc: 'Dispatch status updates, document parsing for bills of lading, and structured alert notifications.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="16" height="13" x="1" y="6" rx="2"/></svg>' }
      ],
      faqs: [
        { q: 'Will our proprietary company data be used to train public AI models?', a: 'No. We configure commercial enterprise API tiers and private vector storage so your documents remain separated from public training datasets.' },
        { q: 'How do you reduce AI hallucinations in answers?', a: 'We use Retrieval-Augmented Generation (RAG) with source citations, tight system instructions, schema validation, and clear fallback responses when data is missing.' },
        { q: 'Can the AI workflow trigger actions in our CRM or database?', a: 'Yes. Through structured function calls and webhooks, workflows can create CRM entries or send notifications with confirmation safeguards where needed.' },
        { q: 'How is the AI workflow project structured?', a: 'We work in milestone phases (Review, Design, Prompt Testing, Integration, Rollout) with clear review checkpoints before moving to the next phase.' },
        { q: 'What recurring costs are involved after deployment?', a: 'You pay your own direct LLM API usage (OpenAI/Anthropic tokens) and hosting costs. We design prompts and caching to keep token spend sensible.' },
        { q: 'What support is included after launch?', a: 'Every build includes a 30-day scoped handover window covering prompt refinements and workflow checks, with optional ongoing retainers if needed.' }
      ]
    },

    'software-web': {
      id: 'software-web',
      divisionNumber: '03',
      badge: 'DIVISION 03 • ENTERPRISE ENGINEERING',
      title: 'Software & Custom Web Development',
      subtitle: 'We engineer high-performance web applications, enterprise portals, ERP systems, CRM solutions, and modern digital platforms tailored to your exact business operations.',
      overview: 'Our software engineering division builds production-grade web applications, corporate portals, and custom business platforms with low-latency performance, clean modular architecture, hardened security, and scalable cloud infrastructure.',
      metrics: [
        { label: 'Delivery Model', value: 'Milestone-Based' },
        { label: 'Code Ownership', value: 'Full IP Transfer' },
        { label: 'Performance', value: 'Fast Web Vitals' },
        { label: 'Support Window', value: '30 Days' }
      ],
      whatsIncluded: [
        {
          num: '01',
          title: 'Custom Web Applications & Client Portals',
          desc: 'Bespoke full-stack web platforms tailored to complex workflows, high-traffic operations, and fast, dependable interfaces.',
          icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="M9 21V9"/></svg>'
        },
        {
          num: '02',
          title: 'Enterprise ERP & Resource Planning',
          desc: 'Centralized institutional management software with departmental modules, inventory tracking, role-based workflows, and reporting.',
          icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>'
        },
        {
          num: '03',
          title: 'Custom CRM & Automated Sales Pipelines',
          desc: 'Complete lead capture systems, customer interaction history, automated sales follow-up pipelines, and deal forecasting.',
          icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>'
        },
        {
          num: '04',
          title: 'Headless E-Commerce Storefronts',
          desc: 'Fast storefronts with responsive catalog search, streamlined checkouts, multi-currency support, and inventory sync across warehouses.',
          icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>'
        },
        {
          num: '05',
          title: 'Cross-Platform Mobile Apps (iOS & Android)',
          desc: 'Native-performing mobile applications built with React Native and Flutter, featuring offline sync, push alerts, and biometrics.',
          icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/></svg>'
        },
        {
          num: '06',
          title: 'Billing, Invoicing & Automated Payments',
          desc: 'Multi-currency Stripe, Razorpay, and PayPal gateways, automated recurring invoices, tax calculations, and payment receipts.',
          icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="20" height="14" x="2" y="5" rx="2"/><line x1="2" x2="22" y1="10" y2="10"/></svg>'
        },
        {
          num: '07',
          title: 'Role-Based Access Control (RBAC) & SSO',
          desc: 'Granular permissions, OAuth2 / SAML Single Sign-On, multi-tenant security isolation, and enterprise audit logging.',
          icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>'
        },
        {
          num: '08',
          title: 'Interactive Dashboards & Live Analytics',
          desc: 'High-speed business data visualizations, custom KPI metrics, real-time activity feeds, and exportable PDF/Excel reports.',
          icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/></svg>'
        },
        {
          num: '09',
          title: 'Custom REST & GraphQL API Integration',
          desc: 'Secure, high-throughput backend APIs connecting your web application to third-party services, ERPs, and external platforms.',
          icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="18" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><path d="M13 6h3a2 2 0 0 1 2 2v7"/><line x1="6" x2="6" y1="9" y2="21"/></svg>'
        },
        {
          num: '10',
          title: 'Website Maintenance & Cloud Support',
          desc: 'Routine security patches, database optimizations, server health monitoring, automated daily backups, and ongoing maintenance.',
          icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>'
        }
      ],
      technologies: [
        { name: 'React 19', category: 'Frontend', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><ellipse cx="12" cy="12" rx="10" ry="4"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)"/></svg>' },
        { name: 'Next.js 15', category: 'Full-Stack', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="10"/><path d="M9 16.5V7.5l7 9V7.5"/></svg>' },
        { name: 'TypeScript', category: 'Language', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect width="18" height="18" x="3" y="3" rx="3"/></svg>' },
        { name: 'Node.js', category: 'Runtime', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="m12 2 9 5v10l-9 5-9-5V7z"/></svg>' },
        { name: 'Tailwind CSS', category: 'Styling', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 12c.5-2.5 2.5-4 5.5-4 4 0 5 3 7.5 3 2 0 3-1 3.5-2.5z"/></svg>' },
        { name: 'PostgreSQL', category: 'Database', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>' },
        { name: 'Redis', category: 'Caching', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polygon points="12 2 2 7 12 12 22 7 12 2"/></svg>' },
        { name: 'Docker', category: 'DevOps', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect width="4" height="3" x="4" y="9"/><rect width="4" height="3" x="10" y="9"/><path d="M2 13h20c0 4-4 7-10 7S2 17 2 13z"/></svg>' },
        { name: 'AWS Cloud', category: 'Infrastructure', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg>' },
        { name: 'GraphQL', category: 'API Protocol', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polygon points="12 2 21 7 21 17 12 22 3 17 3 7 12 2"/></svg>' },
        { name: 'Python', category: 'Backend/AI', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 2c4 0 4 2 4 4v2h-4v1h6c2 0 4 2 4 4s-2 4-4 4h-2v-2h-4v-1h4V8H6C4 8 2 6 2 4s2-2 4-2h6z"/></svg>' },
        { name: 'Prisma ORM', category: 'Data Modeling', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polygon points="4 20 12 4 20 20 4 20"/></svg>' }
      ],
      capabilities: [
        {
          title: 'Low-Latency Edge Performance & Core Web Vitals',
          desc: 'Bundle tree-shaking, Server-Side Rendering (SSR), and global CDN distribution engineered for fast page loads and Core Web Vitals.',
          icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/></svg>'
        },
        {
          title: 'Clean, Modular Software Architecture',
          desc: 'Strictly typed TypeScript codebases with clean component boundaries built for long-term maintainability.',
          icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>'
        },
        {
          title: 'Zero-Trust Application Security (OWASP Top 10)',
          desc: 'Parameterized queries, CSRF/XSS protection, strict Content Security Policies (CSP), and secure HttpOnly cookie session management.',
          icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>'
        },
        {
          title: 'Scalable Containerized Backends',
          desc: 'Containerized Docker services structured to handle growing concurrent user traffic smoothly without bottlenecks.',
          icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg>'
        },
        {
          title: 'Real-Time Data Sync & WebSockets',
          desc: 'Instant bi-directional communication for live notifications, collaborative edits, order tracking, and live chat engines.',
          icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>'
        },
        {
          title: 'Clean, Responsive Interface Engineering',
          desc: 'Precision minimalist design, responsive mobile layouts, tactile micro-interactions, and pristine typography.',
          icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>'
        }
      ],
      whyChooseUs: [
        {
          title: 'Full IP & Source Code Ownership',
          desc: 'All source code, database architectures, repositories, and design assets are transferred entirely to your organization upon final sign-off. Zero vendor lock-in.',
          icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>'
        },
        {
          title: 'Direct Senior Systems Engineers',
          desc: 'You collaborate directly with senior full-stack architects who write production code daily. No junior intermediaries or outsourced account managers.',
          icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>'
        },
        {
          title: '30-Day Post-Launch Support Window',
          desc: 'Every project includes 30 days of scoped handover support covering bug fixes, edge-case adjustments, and deployment stability.',
          icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>'
        },
        {
          title: 'Performance & Core Web Vitals Focus',
          desc: 'Engineered from line one for clean search engine indexability, fast mobile render speeds, and clear user conversion flows.',
          icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>'
        },
        {
          title: 'Clear Milestone Progress Walkthroughs',
          desc: 'Receive Loom video demos and Git commit summaries at each milestone, giving full visibility into engineering progress.',
          icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>'
        },
        {
          title: 'Transparent Milestone Pricing',
          desc: 'Fixed-scope, milestone-based contracts with clearly defined acceptance criteria. No hidden billable hours or unexpected scope creep.',
          icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>'
        }
      ],
      processSteps: [
        {
          step: '01',
          title: 'Discovery & Strategic Scoping',
          duration: 'Phase 1',
          desc: 'Technical requirements intake, stakeholder alignment, user flow mapping, and architectural scoping.'
        },
        {
          step: '02',
          title: 'Architecture Blueprint & Database Design',
          duration: 'Phase 2',
          desc: 'Relational database schema modeling, API contract definitions, cloud infrastructure topology, and security plan.'
        },
        {
          step: '03',
          title: 'High-Fidelity UI/UX & Design System',
          duration: 'Phase 3',
          desc: 'Interactive Figma design systems, component wireframes, responsive mobile layouts, and design sign-off.'
        },
        {
          step: '04',
          title: 'Agile Full-Stack Engineering',
          duration: 'Phase 4',
          desc: 'Sprint implementation of frontend views, backend APIs, database migrations, and structured Git commits.'
        },
        {
          step: '05',
          title: 'QA, Security & Performance Audit',
          duration: 'Phase 5',
          desc: 'Automated end-to-end testing, OWASP security checks, cross-browser validation, and speed tuning.'
        },
        {
          step: '06',
          title: 'Automated CI/CD & Production Launch',
          duration: 'Phase 6',
          desc: 'Production cloud setup, automated CI/CD workflow configuration, SSL verification, and domain mapping.'
        },
        {
          step: '07',
          title: 'Handover, Full IP Transfer & 30-Day Support',
          duration: 'Phase 7',
          desc: 'Repository transfer, admin walkthrough session, clear documentation, and 30 days of scoped handover support.'
        }
      ],
      industries: [
        { title: 'FinTech & Banking', desc: 'Secure payment portals, automated invoice workflows, ledger synchronizations, and compliance audit logging.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="20" height="14" x="2" y="5" rx="2"/></svg>' },
        { title: 'HealthTech & MedTech', desc: 'Encryption-ready patient portals, doctor appointment scheduling, telemedicine video engines, and medical record sync.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3z"/></svg>' },
        { title: 'E-Commerce & Omnichannel', desc: 'High-volume storefronts, multi-warehouse inventory management, 1-click checkout, and shipping carrier integrations.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14z"/></svg>' },
        { title: 'B2B SaaS & Tech Startups', desc: 'Multi-tenant cloud applications, automated recurring billing, organization workspaces, and developer API portals.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg>' },
        { title: 'Logistics & Supply Chain', desc: 'Real-time fleet tracking, automated warehouse dispatch dashboards, driver apps, and freight invoice management.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="16" height="13" x="1" y="6" rx="2"/></svg>' },
        { title: 'Real Estate & PropTech', desc: 'Interactive property catalogs, map-based search filters, virtual tour embeds, and CRM lead capture.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5z"/></svg>' },
        { title: 'Education & EdTech', desc: 'Scalable learning management systems (LMS), student portals, quiz engines, video streaming, and verifiable certificates.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/></svg>' },
        { title: 'Professional Services & Legal', desc: 'Encrypted document vaults, e-signature integrations, client collaboration portals, and automated retainer billing.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="18" height="18" x="3" y="3" rx="2"/></svg>' }
      ],
      faqs: [
        { q: 'How is the development timeline determined for custom web software?', a: 'Timelines are determined based on the specific architectural scope and features agreed upon during Discovery. We structure delivery into milestone sprints with concrete review deliverables.' },
        { q: 'Do we receive full ownership of the source code and intellectual property?', a: 'Yes. Upon final sign-off and milestone completion, all custom-authored source code, database schemas, design systems, and repositories are transferred to your company with zero vendor lock-in.' },
        { q: 'What modern technologies and frameworks do you use?', a: 'We engineer using modern, enterprise-proven stacks including React 19, Next.js 15, TypeScript, Node.js, Python, PostgreSQL, Redis, and Tailwind CSS, hosted on AWS, Cloudflare, or Vercel with clean modular architecture.' },
        { q: 'How is payment and project contracting structured?', a: 'We work on transparent, milestone-based terms tied to completed sprint deliverables. Formal contracts, NDAs, and international invoices are provided for every project.' },
        { q: 'Can you integrate with our existing database, ERP, or legacy backend?', a: 'Yes. Our engineering team reviews and integrates with existing SQL/NoSQL databases, ERPs (SAP, Odoo, custom), internal APIs, and third-party services carefully through staging first.' },
        { q: 'What post-launch support and maintenance is provided?', a: 'Every project includes a 30-day scoped handover window covering bug fixes and setup adjustments, plus optional ongoing maintenance packages for continuous updates and server care.' }
      ]
    },

    'cloud-devops': {
      id: 'cloud-devops',
      divisionNumber: '04',
      badge: 'DIVISION 04 • SCALABLE CLOUD & DEVOPS',
      title: 'Cloud & DevOps Engineering',
      subtitle: 'Scalable cloud setup, automated CI/CD pipelines, container orchestration, and dependable server reliability built for real-world production.',
      overview: 'Our Cloud & DevOps division delivers scalable cloud setup, automated CI/CD workflows, and server reliability tailored to your software systems. We replace error-prone manual deployments with repeatable pipelines, keep hosting spend practical, and configure clean health monitoring and automated backups.',
      metrics: [
        { label: 'Delivery Model', value: 'Milestone-Based' },
        { label: 'Architecture', value: 'Scalable Cloud Setup' },
        { label: 'Release Flow', value: 'Automated CI/CD' },
        { label: 'Core Standard', value: 'Server Reliability' }
      ],
      whatsIncluded: [
        { num: '01', title: 'Scalable Cloud Setup (AWS, GCP, Azure)', desc: 'Clean VPC networking, multi-zone setups, auto-scaling server groups, and properly isolated cloud environments.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg>' },
        { num: '02', title: 'Automated CI/CD Pipelines (GitHub Actions & GitLab)', desc: 'Automated test checks, Docker image builds, and smooth rolling deployments on every release.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>' },
        { num: '03', title: 'Containerization & Orchestration (Docker & Kubernetes)', desc: 'Packaging applications cleanly into Docker containers managed via Kubernetes, AWS ECS, or compose stacks.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="4" height="3" x="4" y="9"/><rect width="4" height="3" x="10" y="9"/><path d="M2 13h20c0 4-4 7-10 7S2 17 2 13z"/></svg>' },
        { num: '04', title: 'Infrastructure as Code (IaC via Terraform)', desc: 'Reproducible, version-controlled server and network definitions allowing consistent staging and production setups.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 2 7 12 12 22 7 12 2"/></svg>' },
        { num: '05', title: 'Database Replication, Pooling & Stability', desc: 'Managed PostgreSQL/MySQL setups with read replicas, health checks, PgBouncer pooling, and clean failover paths.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>' },
        { num: '06', title: 'Cloud Cost Audit & Resource Rightsizing', desc: 'Reviewing oversized servers, unused storage volumes, and idle resources so hosting stays aligned with real usage.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="20" x2="12" y2="10"/><line x1="18" y1="20" x2="18" y2="4"/><line x1="6" y1="20" x2="6" y2="16"/></svg>' },
        { num: '07', title: 'Caching & Edge CDN Setup (Cloudflare & Redis)', desc: 'Edge caching, HTTPS/TLS certificates, asset optimization, and fast Redis caching for responsive web loads.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/></svg>' },
        { num: '08', title: 'Server Health Monitoring, Logs & Alerts', desc: 'Configuring Grafana, Prometheus, Datadog, or Sentry dashboards with automated Slack and email server health alerts.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/></svg>' },
        { num: '09', title: 'Automated Daily Backups & Recovery Docs', desc: 'Scheduled encrypted backups, snapshot verification, and clear step-by-step restoration playbooks.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>' },
        { num: '10', title: 'IAM Access Hygiene & Secrets Management', desc: 'Least-privilege cloud IAM permissions, environment secrets vaults, private subnets, and clean firewall controls.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>' }
      ],
      technologies: [
        { name: 'AWS Cloud', category: 'Cloud Host', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg>' },
        { name: 'Google Cloud (GCP)', category: 'Cloud Host', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="10"/></svg>' },
        { name: 'Docker', category: 'Containers', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect width="4" height="3" x="4" y="9"/><rect width="4" height="3" x="10" y="9"/><path d="M2 13h20c0 4-4 7-10 7S2 17 2 13z"/></svg>' },
        { name: 'Kubernetes', category: 'Orchestration', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polygon points="12 2 21 7 21 17 12 22 3 17 3 7 12 2"/></svg>' },
        { name: 'Terraform', category: 'IaC Engine', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polygon points="12 2 2 7 12 12 22 7 12 2"/></svg>' },
        { name: 'GitHub Actions', category: 'CI/CD Pipeline', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>' },
        { name: 'Linux / Debian', category: 'Server OS', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="10"/></svg>' },
        { name: 'Nginx', category: 'Reverse Proxy', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polygon points="12 2 2 7 12 12 22 7 12 2"/></svg>' },
        { name: 'Cloudflare', category: 'Edge CDN & WAF', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg>' },
        { name: 'Prometheus / Grafana', category: 'Monitoring', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 3v18h18"/></svg>' },
        { name: 'Redis', category: 'Caching', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polygon points="12 2 2 7 12 12 22 7 12 2"/></svg>' },
        { name: 'PostgreSQL', category: 'Database Cluster', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><ellipse cx="12" cy="5" rx="9" ry="3"/></svg>' }
      ],
      capabilities: [
        { title: 'Elastic Horizontal Cloud Scaling', desc: 'Auto-scaling compute rules that add capacity when traffic rises and scale down smoothly during quieter periods.', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg>' },
        { title: 'Reliable Staged CI/CD Rollouts', desc: 'Automated test and health checks ensuring new containers pass verification before serving live traffic.', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>' },
        { title: 'Multi-Zone Server Reliability', desc: 'Redundant compute instances, load balancers, and database replicas configured to keep applications dependable.', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>' },
        { title: 'Reproducible Infrastructure via Terraform', desc: 'Servers, networks, DNS records, and firewall rules maintained cleanly in code, preventing configuration drift.', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 2 7 12 12 22 7 12 2"/></svg>' },
        { title: 'Clear Server Telemetry & Health Alerts', desc: 'CPU, memory, disk usage, and HTTP 5xx tracking wired to Slack or email so issues are spotted early.', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>' },
        { title: 'Clean Secrets & Environment Management', desc: 'Database credentials, private keys, and API tokens stored securely in environment managers rather than hardcoded in repos.', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="18" height="11" x="3" y="11" rx="2"/></svg>' }
      ],
      whyChooseUs: [
        { title: 'Full Infrastructure & Script Ownership', desc: 'All Terraform configs, Dockerfiles, and CI/CD pipelines stay directly in your company cloud account and Git repositories.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>' },
        { title: 'Built for Everyday Server Reliability', desc: 'Configured with health checks, automatic container restarts, and scheduled backups for predictable stability.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>' },
        { title: '30-Day Post-Launch Support Window', desc: 'Includes 30 days of scoped handover support covering CI/CD pipeline tweaks, monitoring tuning, and deployment guidance.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>' },
        { title: 'Practical Cost-Conscious Sizing', desc: 'We size instances and cloud storage sensibly from day one and clean up idle services to avoid unnecessary monthly bills.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>' },
        { title: 'Clear Milestone Progress Walkthroughs', desc: 'Screen walkthroughs and structured updates demonstrating server setups, pipeline runs, and backup verification.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>' },
        { title: 'Fixed Milestone-Based Sprints', desc: 'Transparent deliverable scopes with clearly defined milestones and zero unexpected hourly bills.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>' }
      ],
      processSteps: [
        { step: '01', title: 'Infrastructure & Hosting Review', duration: 'Phase 1', desc: 'Reviewing existing server architecture, security rules, unnecessary cloud spend, and scaling bottlenecks.' },
        { step: '02', title: 'Cloud Setup & IaC Blueprint', duration: 'Phase 2', desc: 'Designing VPC layout, container workflow, database backup plan, and clean Terraform configuration.' },
        { step: '03', title: 'Dockerization & Staging Environment Build', duration: 'Phase 3', desc: 'Standardizing Docker builds and setting up an isolated staging environment that mirrors production.' },
        { step: '04', title: 'Automated CI/CD Pipeline Implementation', duration: 'Phase 4', desc: 'Building GitHub Actions or GitLab CI workflows for automated tests, container builds, and deploys.' },
        { step: '05', title: 'Reliability & Backup Verification', duration: 'Phase 5', desc: 'Testing container restarts, scaling rules, and database restore steps before transitioning live traffic.' },
        { step: '06', title: 'Production Cutover & Health Monitoring', duration: 'Phase 6', desc: 'Completing DNS transition, enabling server health dashboards and alert notifications, and verifying live metrics.' },
        { step: '07', title: 'Handover, Runbooks & 30-Day Support (Scoped)', duration: 'Phase 7', desc: 'Delivering clear deployment runbooks, team walkthrough, full repository transfer, and 30-day handover support.' }
      ],
      industries: [
        { title: 'High-Scale B2B SaaS Platforms', desc: 'Scalable multi-tenant cloud environments, automated deployments, and dependable API hosting.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg>' },
        { title: 'FinTech & Financial Portals', desc: 'Private cloud networking, controlled access boundaries, and reliable encrypted database backups.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="20" height="14" x="2" y="5" rx="2"/></svg>' },
        { title: 'E-Commerce & Growing Stores', desc: 'Auto-scaling compute setups designed to handle seasonal promotions and growing customer traffic smoothly.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14z"/></svg>' },
        { title: 'HealthTech & Telemedicine Portals', desc: 'Encrypted cloud storage configurations, structured audit logging, and automated daily backups.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3z"/></svg>' },
        { title: 'Media Streaming & EdTech Video', desc: 'Cloudflare/CloudFront edge caching, smooth video segment delivery, and Redis concurrency caching.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/></svg>' },
        { title: 'Logistics & Tracking Systems', desc: 'Reliable backend server hosting and worker queues built for steady fleet updates and tracking feeds.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="16" height="13" x="1" y="6" rx="2"/></svg>' },
        { title: 'Enterprise Internal Tooling', desc: 'Private access gateways, controlled VPN/bastion access, and organized internal developer platforms.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="18" height="18" x="3" y="3" rx="2"/></svg>' },
        { title: 'Mobile App API Backends', desc: 'Scalable API hosting for web and mobile apps with edge TLS termination and Redis caching.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="14" height="20" x="5" y="2" rx="2"/></svg>' }
      ],
      faqs: [
        { q: 'Will setting up modern cloud infrastructure or containers cause downtime?', a: 'We prepare a separate staging setup first and transition DNS carefully once checks look clean, keeping disruption to a minimum.' },
        { q: 'Can you help reduce unnecessary AWS or Google Cloud hosting costs?', a: 'Yes. We audit existing instances, database sizing, and unused storage volumes to clean up waste and keep your monthly cloud bill aligned with real usage.' },
        { q: 'Do you configure automated CI/CD deployment pipelines?', a: 'Yes. We build clean workflows via GitHub Actions or GitLab CI so pushing updates runs automated checks and deploys smoothly.' },
        { q: 'Do we own all the Terraform code and cloud accounts?', a: 'Yes. Everything is set up inside your organization’s own AWS or GCP cloud account, and all Terraform configs and Dockerfiles belong to you.' },
        { q: 'How is the cloud engineering engagement structured?', a: 'We work on clear, fixed milestone phases (Review, Cloud Blueprint, CI/CD Setup, Rollout, 30-Day Support) with no open-ended hourly billing.' },
        { q: 'What post-launch support is provided after setup?', a: 'We include 30 days of scoped handover support covering deployment adjustments, server monitoring tweaks, and backup verification.' }
      ]
    },

    'cybersecurity-defense': {
      id: 'cybersecurity-defense',
      divisionNumber: '05',
      badge: 'DIVISION 05 • ZERO-TRUST SECURITY',
      title: 'Cybersecurity & Digital Defense',
      subtitle: 'Harden your web applications, APIs, and cloud servers with Zero-Trust access controls, OWASP security audits, and edge firewall protection.',
      overview: 'Our Cybersecurity & Digital Defense division helps protect web apps, APIs, and server setups against common exploits, misconfigurations, and unauthorized access. We review source code, patch OWASP Top 10 vulnerabilities, configure Cloudflare WAF rules, and enforce clean Zero-Trust permissions.',
      metrics: [
        { label: 'Delivery Model', value: 'Milestone-Based' },
        { label: 'Security Scope', value: 'OWASP Top 10' },
        { label: 'Architecture', value: 'Zero-Trust Access' },
        { label: 'Support Window', value: '30 Days' }
      ],
      whatsIncluded: [
        { num: '01', title: 'Web Application & API Vulnerability Audits', desc: 'Source code inspection and targeted testing against common OWASP Top 10 security flaws.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>' },
        { num: '02', title: 'Auth, RBAC & Logic Review', desc: 'Testing login flows, session handling, privilege boundaries, and API endpoints with actionable fix notes.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>' },
        { num: '03', title: 'SQL Injection & XSS Code Hardening', desc: 'Enforcing parameterized database queries, safe HTML escaping, CSP headers, and input validation schemas.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>' },
        { num: '04', title: 'Cloud Server & Firewall Hardening', desc: 'Locking down AWS, GCP, and Linux servers by closing unused ports, tightening SSH keys, and firewall rules.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg>' },
        { num: '05', title: 'HTTPS/TLS 1.3 & Transport Security', desc: 'Configuring modern TLS 1.3 certificates, HSTS headers, secure cookies, and encrypted data transport.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>' },
        { num: '06', title: 'Cloudflare WAF & API Rate Limiting', desc: 'Setting up Web Application Firewall (WAF) rules, bot filtering, and per-route request rate limiters.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>' },
        { num: '07', title: 'Identity & Access Hygiene (IAM & MFA)', desc: 'Implementing multi-factor checks, token rotation, and least-privilege admin permissions across accounts.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/></svg>' },
        { num: '08', title: 'Secrets Cleanup & Environment Vaults', desc: 'Removing exposed keys from repositories and moving sensitive credentials into managed secrets vaults.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="18" height="18" x="3" y="3" rx="2"/></svg>' },
        { num: '09', title: 'Compliance Technical Controls Prep', desc: 'Configuring audit logs, privacy deletion workflows, access policies, and technical checklists for compliance prep.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z"/></svg>' },
        { num: '10', title: 'Encrypted Backups & Restore Playbooks', desc: 'Scheduled database snapshots, off-site encrypted backup copies, and tested restoration steps.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><ellipse cx="12" cy="5" rx="9" ry="3"/></svg>' }
      ],
      technologies: [
        { name: 'Cloudflare WAF', category: 'Edge Defense', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg>' },
        { name: 'Linux / Debian', category: 'OS Hardening', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="10"/></svg>' },
        { name: 'OWASP ZAP', category: 'Scanner', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/></svg>' },
        { name: 'Burp Suite', category: 'Security Testing', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect width="18" height="18" x="3" y="3" rx="2"/></svg>' },
        { name: 'AWS IAM / Security', category: 'Cloud Access', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>' },
        { name: 'OpenSSL & TLS 1.3', category: 'Cryptography', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect width="18" height="11" x="3" y="11" rx="2"/></svg>' },
        { name: 'HashiCorp Vault', category: 'Secrets', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect width="18" height="18" x="3" y="3" rx="2"/></svg>' },
        { name: 'Docker Security', category: 'Containers', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect width="4" height="3" x="4" y="9"/></svg>' },
        { name: 'Nginx Headers', category: 'Reverse Proxy', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="10"/></svg>' },
        { name: 'PostgreSQL Security', category: 'Data Hygiene', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><ellipse cx="12" cy="5" rx="9" ry="3"/></svg>' },
        { name: 'Fail2ban', category: 'Host Defense', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>' },
        { name: 'Sentry', category: 'Error Monitoring', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="10"/></svg>' }
      ],
      capabilities: [
        { title: 'Zero-Trust Access Boundaries', desc: 'Sensitive endpoints require authenticated, authorized, role-checked requests rather than implicit network trust.', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>' },
        { title: 'OWASP Top 10 Input & Auth Hardening', desc: 'Targeted defenses against SQL injection, Cross-Site Scripting (XSS), Broken Access Control, and SSRF.', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>' },
        { title: 'Edge WAF & Traffic Rate Limiting', desc: 'Layer-7 firewall rules and per-IP rate limiters shielding login, signup, and public API routes from abuse.', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/></svg>' },
        { title: 'Structured Security Audit Logging', desc: 'Append-only logs capturing admin actions, sign-in attempts, and role permission changes cleanly.', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z"/></svg>' },
        { title: 'Encryption at Rest & TLS 1.3 in Transit', desc: 'Encrypted database storage configurations and modern TLS 1.3 security headers across web endpoints.', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="18" height="11" x="3" y="11" rx="2"/></svg>' },
        { title: 'Scheduled Backup & Restore Verification', desc: 'Routine backup checks and documented restoration steps so application data can be recovered reliably.', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><ellipse cx="12" cy="5" rx="9" ry="3"/></svg>' }
      ],
      whyChooseUs: [
        { title: 'Actionable Developer Fix Reports', desc: 'Clear, prioritized findings lists with practical code-level fixes rather than noisy raw scanner dumps.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>' },
        { title: 'Non-Disruptive Audit Workflow', desc: 'Scans are scheduled carefully and security patches are validated in staging before going to production.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>' },
        { title: '30-Day Post-Patch Support Window', desc: 'Includes 30 days of scoped handover support with follow-up checks on every issue patched by our team.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>' },
        { title: 'Proactive Risk Reduction', desc: 'Fixing weak auth checks, exposed secrets, and missing headers early is far simpler and safer than incident cleanup.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>' },
        { title: 'Clear Security Fix Walkthroughs', desc: 'Confidential Loom video debriefs explaining found issues clearly and showing how applied fixes work.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>' },
        { title: 'Fixed-Scope Milestone Pricing', desc: 'Transparent audit and remediation scopes with clear deliverables and zero surprise hourly fees.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>' }
      ],
      processSteps: [
        { step: '01', title: 'Scope & Attack Surface Mapping', duration: 'Phase 1', desc: 'Defining review boundaries, listing subdomains, open ports, third-party integrations, and API endpoints.' },
        { step: '02', title: 'Automated Security & Dependency Scanning', duration: 'Phase 2', desc: 'Running static code checks, dependency audits, and OWASP security scans across application layers.' },
        { step: '03', title: 'Manual Auth & Access Review', duration: 'Phase 3', desc: 'Reviewing authentication flows, role permissions, injection risks, and sensitive API routes manually.' },
        { step: '04', title: 'Prioritized Findings & Fix Plan', duration: 'Phase 4', desc: 'Delivering a concise summary and developer checklist ranked clearly by real risk severity.' },
        { step: '05', title: 'Code Patching & Server Hardening', duration: 'Phase 5', desc: 'Applying code patches, CSP/security headers, WAF rules, and stricter IAM access controls.' },
        { step: '06', title: 'Follow-Up Verification Re-Checks', duration: 'Phase 6', desc: 'Re-testing patched endpoints and payloads in staging and production to confirm issues are mitigated cleanly.' },
        { step: '07', title: 'Handover Docs & 30-Day Support (Scoped)', duration: 'Phase 7', desc: 'Delivering final remediation summary, security hygiene checklist, and 30 days of scoped handover support.' }
      ],
      industries: [
        { title: 'FinTech & Payment Portals', desc: 'Checkout flow hardening, API permission checks, and OWASP security testing for financial web apps.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="20" height="14" x="2" y="5" rx="2"/></svg>' },
        { title: 'Healthcare & Clinic Portals', desc: 'Access control reviews, encrypted storage setups, and patient portal security hardening.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3z"/></svg>' },
        { title: 'B2B SaaS & Enterprise Platforms', desc: 'Multi-tenant organization isolation audits, SSO review, and technical security prep checklists.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg>' },
        { title: 'E-Commerce & Online Stores', desc: 'Session protection, admin panel hardening, checkout security headers, and anti-bot rate limiting.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14z"/></svg>' },
        { title: 'Legal & Document Portals', desc: 'Private client document portals, scoped download links, and encrypted access workflows.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="18" height="18" x="3" y="3" rx="2"/></svg>' },
        { title: 'EdTech & Student Platforms', desc: 'Student data protection controls, exam portal anti-tamper checks, and Cloudflare bot protection.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/></svg>' },
        { title: 'Internal Operations Dashboards', desc: 'Private network access restrictions, admin MFA hardening, and audit logging setup.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/></svg>' },
        { title: 'Supply Chain & B2B Portals', desc: 'Partner portal authentication hardening, webhook signature verification, and backup checks.', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="16" height="13" x="1" y="6" rx="2"/></svg>' }
      ],
      faqs: [
        { q: 'Will a security audit disrupt our live business operations?', a: 'No. We coordinate scan windows with your team and test code patches in a staging environment first to keep live disruption minimal.' },
        { q: 'How is the security review and hardening structured?', a: 'We work in clear milestone phases (Scope, Scanning, Manual Review, Findings Report, Patching, Re-Check) and flag critical risks promptly when found.' },
        { q: 'What deliverables do we receive after the security review?', a: 'You receive a clear summary report of findings, developer fix instructions, applied code/server patches, and verification notes for each resolved item.' },
        { q: 'Do you also fix the vulnerabilities you find?', a: 'Yes. Rather than just handing over an automated checklist, our engineers help implement the code fixes, security headers, and server firewall rules directly.' },
        { q: 'Can this work help prepare our technical stack for compliance reviews?', a: 'Yes. We configure technical foundations like access controls, TLS encryption, audit logging, and backup documentation commonly reviewed in SOC2 or GDPR assessments.' },
        { q: 'What post-patch support is included after completion?', a: 'Every engagement includes a 30-day scoped handover window covering follow-up checks on patched routes and guidance on configuration changes.' }
      ]
    }
  };

  // 5 Master Division Keys in Exact Desired Order
  const DIVISION_KEYS = [
    'data-analytics',
    'ai-automation',
    'software-web',
    'cloud-devops',
    'cybersecurity-defense'
  ];

  const hasOwn = (obj, key) => Object.prototype.hasOwnProperty.call(obj, key);

  function initCleanSpecification() {
    const container = document.getElementById('service-detail-container');
    if (!container) return;

    const lockedDivision = container.getAttribute('data-division');
    if (lockedDivision && hasOwn(SERVICES_SPEC_DATA, lockedDivision)) {
      renderCleanService(lockedDivision, false);
      return;
    }

    const urlParams = new URLSearchParams(window.location.search);
    let serviceId = urlParams.get('id') || 'data-analytics';

    // Backwards compatibility mappings for older links
    const legacyRedirects = {
      'saas-cloud': 'cloud-devops',
      'mobile-apps': 'software-web',
      'api-integration': 'software-web'
    };
    if (hasOwn(legacyRedirects, serviceId)) {
      serviceId = legacyRedirects[serviceId];
    }

    if (!hasOwn(SERVICES_SPEC_DATA, serviceId)) {
      serviceId = 'data-analytics';
    }

    renderCleanService(serviceId, false);

    window.addEventListener('popstate', () => {
      const params = new URLSearchParams(window.location.search);
      let navId = params.get('id') || 'data-analytics';
      if (hasOwn(legacyRedirects, navId)) navId = legacyRedirects[navId];
      if (!hasOwn(SERVICES_SPEC_DATA, navId)) navId = 'data-analytics';
      renderCleanService(navId, false);
    });
  }

  function renderCleanService(serviceId, pushState = true) {
    const container = document.getElementById('service-detail-container');
    if (!container) return;

    const isStandalone = Boolean(container.getAttribute('data-division'));

    if (!hasOwn(SERVICES_SPEC_DATA, serviceId)) {
      serviceId = 'data-analytics';
    }

    const s = SERVICES_SPEC_DATA[serviceId];
    const scopeUrl = `scope.html?service=${encodeURIComponent(serviceId)}`;
    const drawerCTA = document.querySelector('.drawer-cta-btn');
    if (drawerCTA) drawerCTA.href = scopeUrl;
    const currIdx = DIVISION_KEYS.indexOf(serviceId);
    const prevIdx = (currIdx - 1 + DIVISION_KEYS.length) % DIVISION_KEYS.length;
    const nextIdx = (currIdx + 1) % DIVISION_KEYS.length;
    const prevKey = DIVISION_KEYS[prevIdx];
    const nextKey = DIVISION_KEYS[nextIdx];
    const prevSpec = SERVICES_SPEC_DATA[prevKey];
    const nextSpec = SERVICES_SPEC_DATA[nextKey];

    if (!isStandalone && pushState && window.location.search !== `?id=${serviceId}`) {
      window.history.pushState({ id: serviceId }, '', `service-detail.html?id=${serviceId}`);
    }

    document.title = `${s.title} | QUBITHRS Technology Solutions`;

    // Construct the 10-Section Architecture
    container.innerHTML = `
      <div class="clean-spec-wrapper">
        <!-- Top Back Nav & Division Controls -->
        <div class="clean-top-nav">
          <a href="index.html#division-${s.divisionNumber}" class="btn-back-services" aria-label="Back to services showcase">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"><path d="M19 12H5"/><path d="m12 19-7-7 7-7"/></svg>
            <span>All services</span>
          </a>

          ${isStandalone ? '' : `
          <div class="clean-pager-controls">
            <span class="clean-pager-indicator">${currIdx + 1} of ${DIVISION_KEYS.length}</span>
            <button type="button" class="clean-pager-btn" data-service-id="${prevKey}" title="Previous: ${prevSpec.title}" aria-label="Previous service">
              &larr; Prev
            </button>
            <button type="button" class="clean-pager-btn" data-service-id="${nextKey}" title="Next: ${nextSpec.title}" aria-label="Next service">
              Next &rarr;
            </button>
          </div>
          `}
        </div>

        <!-- ========================================================
             SECTION 1: HERO (Large heading + description + CTA)
             ======================================================== -->
        <section class="clean-hero-card" id="service-hero">
          <service-film division="${serviceId}"></service-film>
          <div class="clean-hero-badge">Division ${s.divisionNumber}</div>
          <h1 class="clean-hero-title">${s.title}</h1>
          <p class="clean-hero-subtitle">${s.subtitle}</p>
          <div class="clean-hero-actions">
            <a href="${scopeUrl}" class="btn-clean-primary">
              <span>Scope your project</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
            </a>
            <a href="#service-overview" class="btn-clean-ghost">
              <span>See details</span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"><path d="m6 9 6 6 6-6"/></svg>
            </a>
          </div>
        </section>

        <!-- ========================================================
             SECTION 2: OVERVIEW (Short introduction + key metrics)
             ======================================================== -->
        <section class="clean-block clean-overview-block" id="service-overview">
          <div class="clean-block-header">
            <h2 class="clean-block-title">Overview & Delivery Commitments</h2>
          </div>
          <div class="clean-overview-card">
            <p class="clean-overview-text">${s.overview}</p>
            <div class="clean-metrics-row">
              ${s.metrics.map(m => `
                <div class="clean-metric-item">
                  <span class="clean-metric-val">${m.value}</span>
                  <span class="clean-metric-lbl">${m.label}</span>
                </div>
              `).join('')}
            </div>
          </div>
        </section>

        <!-- ========================================================
             SECTION 3: WHAT'S INCLUDED (Exactly 10 Service Cards)
             ======================================================== -->
        <section class="clean-block" id="service-whats-included">
          <div class="clean-block-header">
            <h2 class="clean-block-title">What's Included in This Division</h2>
            <p class="clean-block-desc">A complete breakdown of the 10 core service modules engineered under this division.</p>
          </div>
          <div class="clean-cards-grid-10">
            ${s.whatsIncluded.map(item => `
              <div class="clean-feature-card">
                <div class="clean-feature-top">
                  <span class="clean-feature-num">${item.num}</span>
                  <span class="clean-feature-icon-wrap">${item.icon}</span>
                </div>
                <h3 class="clean-feature-title">${item.title}</h3>
                <p class="clean-feature-desc">${item.desc}</p>
              </div>
            `).join('')}
          </div>
        </section>

        <!-- ========================================================
             SECTION 4: TECHNOLOGIES (Technology Logo Grid)
             ======================================================== -->
        <section class="clean-block" id="service-technologies">
          <div class="clean-block-header">
            <h2 class="clean-block-title">Technologies & Frameworks</h2>
            <p class="clean-block-desc">Engineered exclusively with modern, battle-tested languages, databases, and cloud infrastructures.</p>
          </div>
          <div class="clean-tech-grid">
            ${s.technologies.map(t => `
              <div class="clean-tech-card">
                <div class="clean-tech-icon">${t.icon}</div>
                <div class="clean-tech-info">
                  <span class="clean-tech-name">${t.name}</span>
                  <span class="clean-tech-cat">${t.category}</span>
                </div>
              </div>
            `).join('')}
          </div>
        </section>

        <!-- ========================================================
             SECTION 5: CAPABILITIES (Feature Grid)
             ======================================================== -->
        <section class="clean-block" id="service-capabilities">
          <div class="clean-block-header">
            <h2 class="clean-block-title">Engineering Capabilities</h2>
            <p class="clean-block-desc">Built according to enterprise standards for high concurrency, zero-trust security, and horizontal scalability.</p>
          </div>
          <div class="clean-capabilities-grid">
            ${s.capabilities.map(cap => `
              <div class="clean-cap-card">
                <div class="clean-cap-icon-box">${cap.icon}</div>
                <h3 class="clean-cap-title">${cap.title}</h3>
                <p class="clean-cap-desc">${cap.desc}</p>
              </div>
            `).join('')}
          </div>
        </section>

        <!-- ========================================================
             SECTION 6: WHY CHOOSE US (Benefits Section)
             ======================================================== -->
        <section class="clean-block" id="service-why-choose-us">
          <div class="clean-block-header">
            <h2 class="clean-block-title">Why Choose QUBITHRS</h2>
            <p class="clean-block-desc">We eliminate agency bloat and deliver structured engineering quality with documented terms.</p>
          </div>
          <div class="clean-why-grid">
            ${s.whyChooseUs.map(benefit => `
              <div class="clean-why-card">
                <div class="clean-why-badge">
                  <span class="clean-why-icon">${benefit.icon}</span>
                </div>
                <h3 class="clean-why-title">${benefit.title}</h3>
                <p class="clean-why-desc">${benefit.desc}</p>
              </div>
            `).join('')}
          </div>
        </section>

        <!-- ========================================================
             SECTION 7: DEVELOPMENT PROCESS (7-Step Timeline)
             ======================================================== -->
        <section class="clean-block" id="service-process">
          <div class="clean-block-header">
            <h2 class="clean-block-title">7-Step Development Process</h2>
            <p class="clean-block-desc">A structured, transparent engineering methodology from kickoff to production handover.</p>
          </div>
          <div class="clean-timeline-track">
            ${s.processSteps.map((step, idx) => `
              <div class="clean-timeline-step">
                <div class="clean-step-indicator">
                  <span class="clean-step-num">${step.step}</span>
                  ${idx < s.processSteps.length - 1 ? '<span class="clean-step-line"></span>' : ''}
                </div>
                <div class="clean-step-content">
                  <div class="clean-step-meta">
                    <span class="clean-step-tag">Step ${step.step}</span>
                    <span class="clean-step-duration">${step.duration}</span>
                  </div>
                  <h3 class="clean-step-title">${step.title}</h3>
                  <p class="clean-step-desc">${step.desc}</p>
                </div>
              </div>
            `).join('')}
          </div>
        </section>

        <!-- ========================================================
             SECTION 8: INDUSTRIES / CLIENTS (Client Categories)
             ======================================================== -->
        <section class="clean-block" id="service-industries">
          <div class="clean-block-header">
            <h2 class="clean-block-title">Industries & Client Verticals</h2>
            <p class="clean-block-desc">Bespoke technical solutions tailored to the compliance and operational demands of distinct industries.</p>
          </div>
          <div class="clean-industries-grid">
            ${s.industries.map(ind => `
              <div class="clean-industry-card">
                <div class="clean-ind-icon-wrap">${ind.icon}</div>
                <h3 class="clean-ind-title">${ind.title}</h3>
                <p class="clean-ind-desc">${ind.desc}</p>
              </div>
            `).join('')}
          </div>
        </section>

        <!-- ========================================================
             SECTION 9: FAQS (Interactive Accordion)
             ======================================================== -->
        <section class="clean-block" id="service-faqs">
          <div class="clean-block-header">
            <h2 class="clean-block-title">Frequently Asked Questions</h2>
            <p class="clean-block-desc">Direct answers regarding timelines, intellectual property, pricing, and post-launch support.</p>
          </div>
          <div class="clean-faq-list">
            ${s.faqs.map((faq, i) => `
              <div class="clean-faq-item ${i === 0 ? 'open' : ''}">
                <button type="button" class="clean-faq-header" aria-expanded="${i === 0 ? 'true' : 'false'}">
                  <span class="clean-faq-question">${faq.q}</span>
                  <span class="clean-faq-toggle-icon">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
                  </span>
                </button>
                <div class="clean-faq-body">
                  <p class="clean-faq-answer">${faq.a}</p>
                </div>
              </div>
            `).join('')}
          </div>
        </section>

        <!-- ========================================================
             SECTION 10: CTA (Final Contact & Project Kickoff)
             ======================================================== -->
        <section class="clean-cta-box" id="service-cta">
          <div class="clean-cta-badge">Project Kickoff</div>
          <h2 class="clean-cta-title">Ready to engineer your solution?</h2>
          <p class="clean-cta-subtitle">
            Share your requirements with our engineering leads for a clear architectural outline, milestone plan, and scoped proposal within 1 business day.
          </p>
          <div class="clean-cta-actions">
            <a href="${scopeUrl}" class="btn-clean-primary">
              <span>Scope your project</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
            </a>
            <a href="mailto:qubithrs@gmail.com" class="clean-cta-email-btn">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
              <span>qubithrs@gmail.com</span>
            </a>
          </div>
          <div class="clean-cta-trust-row">
            <span class="clean-trust-pill">&bull; 1 business day response</span>
            <span class="clean-trust-pill">&bull; Full IP ownership transfer</span>
            <span class="clean-trust-pill">&bull; Milestone-based scope</span>
            <span class="clean-trust-pill">&bull; 30-day handover support</span>
          </div>
        </section>
      </div>
    `;

    // Division pager click handler
    const buttons = container.querySelectorAll('.clean-pager-btn');
    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        const targetId = btn.getAttribute('data-service-id');
        if (targetId && targetId !== serviceId) {
          renderCleanService(targetId, true);
        }
      });
    });

    // FAQs Accordion Interactive Toggle Handler
    const faqItems = container.querySelectorAll('.clean-faq-item');
    faqItems.forEach(item => {
      const header = item.querySelector('.clean-faq-header');
      if (header) {
        header.addEventListener('click', () => {
          const isOpen = item.classList.contains('open');
          faqItems.forEach(other => {
            other.classList.remove('open');
            const otherBtn = other.querySelector('.clean-faq-header');
            if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
          });
          if (!isOpen) {
            item.classList.add('open');
            header.setAttribute('aria-expanded', 'true');
          }
        });
      }
    });

    // Smooth scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Auto-init
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCleanSpecification);
  } else {
    initCleanSpecification();
  }

  window.initCleanSpecification = initCleanSpecification;
  window.renderCleanService = renderCleanService;
})();
