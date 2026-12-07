const email = "ravitejanb@gmail.com";

export const siteConfig = {
  name: "Raviteja NB",
  title: "Raviteja NB — NIFTY Stream and v8",
  bio: [
    "I enjoy solving problems and following financial markets.",
    "I built NIFTY Stream to study market microstructure by tracking live order-book depth, imbalances, and price moves.",
    "I’m currently developing v8, an iPad tutor where students can work through JEE math problems by hand, check their answers, and get explanations when they’re stuck.",
  ],
  demos: {
    stream: {
      title: "NIFTY Stream",
      chain8Url: "https://chain8.org/",
      description:
        "Watch live Level 30 order books for all 50 NIFTY equities. Raw capture supports deterministic replay, and Prometheus tracks feed health.",
      live: "https://trade.chain8.org/data",
      request: `mailto:${email}?subject=Chain8%20NIFTY%20Stream%20demo%20request`,
    },
    v8: {
      title: "v8 / AI Mathematics Tutor",
      status: "In development",
      description:
        "Write out JEE math solutions on iPad, check answers automatically, and ask for AI explanations grounded in 686 reviewed records.",
      request: `mailto:${email}?subject=v8%20demo%20request`,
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
