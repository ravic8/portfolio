const email = "ravitejanb@gmail.com";

export const siteConfig = {
  name: "Raviteja NB",
  email,
  linkedin: "https://www.linkedin.com/in/raviteja-n-b-aab389119/",
  title: "Raviteja NB — Agentic AI & Data Engineering",
  description:
    "Raviteja NB builds agentic AI systems and real-time data platforms, with a focus on data engineering and APIs. Explore Chain8’s Lens and Stream and the v8 math tutor.",
  intro:
    "I’m Raviteja NB, an IIT Madras graduate and the founding engineer behind Chain8’s Stream and Lens. At Selección Consulting, I build agentic AI tools for enterprise SAP systems, and I have built real-time data platforms from live Nifty order books to ML pipelines for fuel dispensers. I’m now building v8, an iPad tutor for JEE maths.",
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
      "I am currently building v8, an iPad tutor where students can work through JEE math problems by hand, check their answers, and get explanations when they are stuck.",
    walkthrough: `mailto:${email}?subject=v8%20demo%20request`,
  },
  experience: [
    {
      company: "Selección Consulting",
      website: "https://www.seleccionconsulting.ai/",
      description:
        "I build AI tools that help SAP consultants find information in project documents and prepare drafts they can review and approve. I also build tools that make it easier for teams to see where an AI workflow went wrong.",
    },
    {
      company: "QTRAMS",
      website: "https://www.qtrams.com/",
      description:
        "I designed ML pipelines that collect live data from fuel dispensers, with ClickHouse analytics so operators can spot issues and find what caused them.",
    },
    {
      company: "Chain8",
      website: "https://chain8.org/",
      role: "Co-founder & founding engineer",
      description:
        "I co-founded Chain8 and built Stream and Lens as its founding engineer. I use Stream to study live order books and track depth, imbalances and price moves, and Lens to ask questions about past Nifty sessions.",
    },
    {
      company: "NSK Software Solutions",
      website: "https://nsks.in/",
      role: "Data Engineer",
      description:
        "I built AWS and PySpark pipelines to move data from SQL Server to Amazon Redshift. I used checksums to verify the migration and tuned Redshift for reporting. I also built pipelines to synchronize inventory and pricing for AeroParts Now.",
    },
    {
      company: "Coal India Limited",
      website: "https://www.coalindia.in/",
      role: "Assistant Manager, Industrial Operations",
      description:
        "I led mine production planning and used maintenance and downtime records to assess equipment availability. I managed industrial procurement and helped move tendering online.",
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
