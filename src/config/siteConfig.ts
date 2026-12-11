const email = "ravitejanb@gmail.com";

export const siteConfig = {
  name: "Raviteja NB",
  email,
  title: "Raviteja NB — Agentic AI & Data Engineering",
  description:
    "Raviteja NB builds agentic AI systems and real-time data platforms, with a focus on data engineering and APIs. Explore Chain8’s Lens and Stream and the v8 math tutor.",
  intro:
    "I’m Raviteja NB, a full-stack engineer and IIT Madras graduate. I focus on data engineering and APIs, from collecting live data to building the tools agents use.",
  products: {
    lens: {
      name: "Lens",
      category: "Agentic market research",
      description:
        "Ask a question about a past Nifty session and get a chart you can trace back to the data. Explore price, volume, and order-book depth, or compare the same time window across sessions.",
      engineering: "A FastAPI agent calls MCP tools that query one-second Parquet data.",
      url: "https://lens.chain8.org/",
    },
    stream: {
      name: "Stream",
      category: "Live market data & replay",
      description:
        "Watch live prices and order-book depth for Nifty 50 stocks, replay recorded sessions, and use Daily Candles to explore NSE prices, volume, breadth, and movers.",
      engineering: "A C++ feed handler writes checksummed recordings for replay. A separate daily pipeline ingests official NSE data.",
      url: "https://stream.chain8.org/",
    },
  },
  currentProject: {
    name: "v8",
    description:
      "I’m building an iPad tutor where students can work through JEE math problems by hand, check their answers, and get explanations when they’re stuck.",
    walkthrough: `mailto:${email}?subject=v8%20demo%20request`,
  },
  experience: [
    {
      company: "Selección Consulting",
      description:
        "I build AI tools that help SAP consultants find information in project documents and prepare drafts for review and approval. I also make it easier for teams to trace where an AI workflow failed.",
    },
    {
      company: "QTRAMS",
      description:
        "I designed ML pipelines to collect live data from fuel dispensers and ClickHouse analytics to help operators spot issues and trace their causes.",
    },
    {
      company: "Chain8",
      role: "Co-founder & founding engineer",
      description:
        "I built NIFTY Stream and use it to study live order books, track depth and imbalances, and follow price moves.",
    },
  ],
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
  interests: [
    "Math and coding problems", "Financial markets", "How LLMs work",
    "Operating systems", "Design", "Travel", "Books", "Movies",
  ],
};
