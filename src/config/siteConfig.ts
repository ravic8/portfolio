type CaseStudy = {
  slug: string;
  title: string;
  sections: { title: string; body: string }[];
};

type Experience = {
  company: string;
  website?: string;
  role: string;
  period: string;
  highlights: string[];
  caseStudy: CaseStudy;
};

const email = "ravitejanb@gmail.com";

export const siteConfig = {
  name: "Raviteja NB",
  role: "Intelligent AI Systems Engineer",
  title: "Raviteja NB — Intelligent AI Systems Engineer",
  bio: "I enjoy solving math problems and following markets. I built v8 to help students practice and NIFTY Stream to explore live order books.",
  location: "Hyderabad, India (IST)",
  availability: "Open to remote",
  email,
  phone: "+91 99405 99597",
  links: {
    github: "https://github.com/ravic8",
    linkedin: "https://www.linkedin.com/in/raviteja-n-b-aab389119/",
    resume: "/Raviteja_NB_AI_Systems_Engineer.pdf",
  },
  demos: {
    v8: {
      title: "v8 / AI Mathematics Tutor",
      description:
        "Write out JEE math solutions on iPad, check answers automatically, and ask for AI explanations grounded in 686 reviewed records.",
      request: `mailto:${email}?subject=v8%20demo%20request`,
    },
    stream: {
      title: "NIFTY Stream",
      company: "Chain8",
      companyUrl: "https://chain8.org/",
      description:
        "Watch live Level 30 order books for all 50 NIFTY equities. Raw capture supports deterministic replay, and Prometheus tracks feed health.",
      live: "https://trade.chain8.org/data",
      request: `mailto:${email}?subject=Chain8%20NIFTY%20Stream%20demo%20request`,
    },
  },
  education: {
    school: "IIT Madras",
    degrees: "Bachelor’s and master’s degrees, 2016",
    achievement: "WorldQuant BRAIN IQC 2024",
    result: "Stage 2, top 20% globally",
    url: "https://www.worldquant.com/brain/",
  },
  skills: [
    {
      title: "AI & backend",
      items: [
        "Python", "FastAPI", "LangGraph", "MCP", "RAG", "Qdrant", "Langfuse",
        "OpenTelemetry", "MLflow", "LightGBM",
      ],
    },
    {
      title: "Data & infrastructure",
      items: [
        "C++20", "SQL", "PySpark", "Kafka", "Flink", "ClickHouse", "QuestDB",
        "Redshift", "AWS (S3, Glue, Lambda, Step Functions)", "Airflow",
        "Prometheus", "Docker", "GitHub Actions",
      ],
    },
  ],
};

export const experience: Experience[] = [
  {
    company: "Seleccion Consulting",
    website: "https://www.seleccionconsulting.ai/",
    role: "Full Stack Engineer, AI/ML & Data Platform",
    period: "Feb 2026 – Present",
    highlights: [
      "Designed multi-tenant SAP workflows with 18 LangGraph tools and human approvals for scope and RICEFW.",
      "Built hybrid RAG with chunking, metadata filters, and MMR. It scored 85% retrieval precision and 70% recall.",
      "Automated 5 Teams workflows via MCP. Shipped Planner and knowledge-base apps to 300+ staff across 30+ projects.",
      "Built a Claude Skill for repository-aware code analysis and QA deployments.",
      "Added Langfuse and OpenTelemetry tracing, Entra ID SSO, role-based access, and tenant-scoped retrieval.",
      "Cut CI/CD time from 10–15 to 2–4 minutes. Automated 90% of release gates with audit trails supporting SOC 2 Type II controls.",
    ],
    caseStudy: {
      slug: "sap-delivery-intelligence",
      title: "SAP Delivery Intelligence Platform",
      sections: [
        {
          title: "SAP project workflows",
          body: "I designed a shared platform for SAP delivery teams. I broke work on project scope and RICEFW deliverables into LangGraph tools, with approval steps so consultants could review outputs before moving the workflow forward. I connected Teams workflows through MCP and shipped Planner and knowledge-base apps for use across projects.",
        },
        {
          title: "Document retrieval and access",
          body: "I built hybrid retrieval with document chunking, metadata filters, and maximal marginal relevance to reduce redundant results. I scoped retrieval by tenant and added Entra ID single sign-on and role-based access. Langfuse and OpenTelemetry traces made it possible to inspect what each workflow retrieved and how it ran.",
        },
        {
          title: "Evaluation and releases",
          body: "The retrieval evaluation reached 85% precision and 70% recall. The Planner and knowledge-base apps reached 300+ staff across 30+ projects. I built a Claude Skill for code analysis and QA deployments, shortened CI/CD runs from 10–15 minutes to 2–4 minutes, and automated 90% of release gates with audit trails supporting SOC 2 Type II controls.",
        },
      ],
    },
  },
  {
    company: "QTRAMS IT Solutions",
    website: "https://www.qtrams.com/",
    role: "Data Engineer, Real-Time Streaming & Analytics",
    period: "Feb 2025 – Jan 2026",
    highlights: [
      "Designed Kafka and Flink ingestion for 12.5M+ events per day from 150K+ dispensers at 30K+ stations, peaking at roughly 2,000 events per second. Checkpoints, deterministic keys, and dead-letter recovery supported 99.95% uptime and under 1.5 seconds of data freshness.",
      "Designed a 10+ TB ClickHouse warehouse processing approximately 4.5B rows per year. Used ReplacingMergeTree, materialized views, ZSTD compression, and Airflow backfills to halve query latency, bring p95 under 400 ms, and reduce storage by 60%.",
      "Built role-scoped, read-only MCP and LangGraph diagnostics that cut mean diagnosis time by 60% and reached 75% precision and recall.",
      "Deployed LightGBM and ARIMA forecasts via MLflow, reaching 5% or lower mean absolute percentage error at more than 80% of roughly 150 sites.",
    ],
    caseStudy: {
      slug: "telemetry-intelligence",
      title: "Real-Time Fuel Dispenser Telemetry",
      sections: [
        {
          title: "Recoverable streaming ingestion",
          body: "I designed a Kafka and Flink pipeline to ingest live data from fuel dispensers. Flink checkpointing supported resumption after interruptions. Deterministic event keys gave reprocessed events a consistent identity, and a dead-letter path made failed records recoverable. At 12.5M+ events per day, the platform supported 99.95% ingestion uptime and data freshness under 1.5 seconds.",
        },
        {
          title: "Operational analytics",
          body: "I designed the ClickHouse warehouse with ReplacingMergeTree for deduplication, materialized views for dashboard queries, and ZSTD for storage efficiency. I used Airflow to backfill historical data. The resulting warehouse handled 10+ TB, halved query latency to under 400 ms at p95, and used 60% less storage.",
        },
        {
          title: "Diagnostics and forecasting",
          body: "I gave operators read-only, role-scoped MCP tools and LangGraph workflows for investigating incidents. The diagnostics reached 75% precision and recall and reduced mean diagnosis time by 60%. I deployed LightGBM and ARIMA models via MLflow, reaching 5% or lower mean absolute percentage error at more than 80% of roughly 150 sites.",
        },
      ],
    },
  },
  {
    company: "Chain8",
    website: "https://chain8.org/",
    role: "Founding Engineer, Market Data & Systems Infrastructure",
    period: "Apr 2024 – Jan 2025",
    highlights: [
      "Built a C++20 gateway with Boost.Beast, TLS and WebSockets, and Protobuf for Level 30 order books across all 50 NIFTY equities. Used bounded queues, checksummed raw capture, and separate fan-out for snapshots and coalesced updates.",
      "Built spread detection against a 1,000-second weighted median. Later benchmarks recorded 0.226 ms p50 and 0.514 ms p99 detection latency.",
      "Moved rate-limited alerts off the capture path through a SQLite outbox. End-to-end alert delivery reached 6.764 seconds p99.",
      "Audited 151.8M+ observations in later validation using resumable Python and QuestDB replay with WAL deduplication. Added Prometheus histograms, gap audits after reconnects and power loss, and GCC and Clang CI.",
    ],
    caseStudy: {
      slug: "nifty-stream",
      title: "NIFTY Stream Market Data Infrastructure",
      sections: [
        {
          title: "Live order-book capture",
          body: "As founding engineer, I built the C++20 gateway for live Level 30 order books across all 50 NIFTY equities. Bounded queues limited how much data could build up in memory. I recorded checksummed raw messages for replay and separated the delivery of complete snapshots from coalesced updates over WebSockets.",
        },
        {
          title: "Spread detection and alert delivery",
          body: "I compared live spreads against a weighted median over a 1,000-second window. A durable SQLite outbox let the gateway enqueue notifications while an independent delivery process handled downstream rate limits. Later benchmarks recorded 0.226 ms p50 and 0.514 ms p99 for detection. End-to-end alert delivery reached 6.764 seconds p99.",
        },
        {
          title: "Replay and reliability",
          body: "I built a resumable replay pipeline with Python and QuestDB and used write-ahead log deduplication to handle repeated records. Later validation audited more than 151.8M observations. I added Prometheus latency histograms, gap audits after reconnects and power loss, and continuous integration for GCC and Clang.",
        },
      ],
    },
  },
  {
    company: "NSK Software Solutions",
    website: "https://nsks.in/",
    role: "Data Engineer",
    period: "Jan 2022 – Mar 2024",
    highlights: [
      "Migrated 40+ TB and 10B+ rows from SQL Server to Redshift RA3 with checksum reconciliation.",
      "Built AWS and PySpark pipelines processing 150+ GB per day across 200+ tables. Cut data-source onboarding from 3 weeks to 4 days.",
      "Tuned Redshift distribution, sort keys, AZ64 compression, and workload management. Cut BI p95 latency from 45 seconds to under 15 seconds and costs by 30%.",
      "Built multi-tenant AWS pipelines for AeroParts Now to synchronize inventory and pricing across ERP systems, marketplaces, and storefronts.",
      "Automated request-for-quote validation and routing with Airflow and SNS.",
    ],
    caseStudy: {
      slug: "nsk-data-engineering",
      title: "Cloud Data Migration and AeroParts Now",
      sections: [
        {
          title: "SQL Server to Redshift migration",
          body: "I migrated more than 40 TB and 10 billion rows from SQL Server to Amazon Redshift RA3. Checksum reconciliation verified the transfer. I built reusable AWS and PySpark ingestion for more than 200 tables, so new sources could be onboarded in four days instead of three weeks.",
        },
        {
          title: "Warehouse performance",
          body: "I tuned how Redshift distributed and sorted data, applied AZ64 compression, and adjusted workload management for BI workloads. The changes brought p95 query latency from 45 seconds to under 15 seconds and reduced costs by 30%.",
        },
        {
          title: "AeroParts Now",
          body: "I built multi-tenant AWS pipelines to synchronize aviation parts inventory and pricing across ERP systems, marketplaces, and storefronts. I also used Airflow and SNS to validate incoming request-for-quote lines and route them for quoting. Project estimates were 50+ pipelines, 500K+ SKUs, and 1.5M+ updates per day with under two minutes of data freshness. The quote workflow estimates were 50K+ lines per day and a 45% reduction in quoting time.",
        },
      ],
    },
  },
  {
    company: "Coal India Limited",
    role: "Assistant Manager, Industrial Operations",
    period: "Aug 2016 – Nov 2021",
    highlights: [],
    caseStudy: {
      slug: "coal-india-operations",
      title: "Mine Operations Planning and Procurement",
      sections: [
        {
          title: "Production planning",
          body: "I led mine production planning and capacity estimation. I used production, maintenance, and downtime records to analyze how heavy equipment was being used and bring equipment availability into planning decisions.",
        },
        {
          title: "Procurement and tendering",
          body: "I managed procurement across operations, maintenance, vendors, and administration. I helped move tendering online so those groups could coordinate purchases through an electronic process, shortening the purchasing cycle.",
        },
      ],
    },
  },
];
