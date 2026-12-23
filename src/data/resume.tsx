import { Icons } from "@/components/icons";
import { HomeIcon } from "lucide-react";
import { Python } from "@/components/ui/svgs/python";

export const DATA = {
  name: "Rohith Sanga",
  initials: "RS",
  url: "https://rohith52.github.io",
  location: "Denton, Texas",
  locationLink: "https://www.google.com/maps/place/Denton,+TX",
  description:
    "I build pipelines, then small AI tools on top — so people can ask in plain English and see where the answer came from.",
  summary:
    "MS from the University of North Texas (2024). I work on two problems: getting messy data into a shape people can trust, and making it usable for someone who doesn't write SQL. That's why my projects pair pipelines with text-to-SQL and RAG — and always show their sources. Power BI and AWS GenAI certified; studying for Microsoft DP-700 now.",
  avatarUrl: "", // TODO: profile reference image is solid black; add a real photo at /me.jpg and set this
  skills: [
    { name: "SQL", icon: undefined },
    { name: "Python", icon: Python },
    { name: "Spark / PySpark", icon: undefined },
    { name: "dbt", icon: undefined },
    { name: "Airflow", icon: undefined },
    { name: "Snowflake", icon: undefined },
    { name: "Kafka", icon: undefined },
    { name: "Databricks", icon: undefined },
    { name: "AWS", icon: undefined },
    { name: "Azure", icon: undefined },
    { name: "Power BI", icon: undefined },
    { name: "Tableau", icon: undefined },
    { name: "Amazon Bedrock", icon: undefined },
    { name: "LangChain", icon: undefined },
    { name: "RAG", icon: undefined },
    { name: "FAISS", icon: undefined },
    { name: "pgvector", icon: undefined },
  ],
  navbar: [{ href: "/", icon: HomeIcon, label: "Home" }],
  contact: {
    email: "rohithsanga99@gmail.com",
    tel: "",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/Rohith52",
        icon: Icons.github,
        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/rohith-sanga/",
        icon: Icons.linkedin,
        navbar: true,
      },
      email: {
        name: "Send Email",
        url: "mailto:rohithsanga99@gmail.com",
        icon: Icons.email,
        navbar: true,
      },
    },
  },
  education: [
    {
      school: "University of North Texas",
      href: "https://www.unt.edu",
      degree: "MS",
      logoUrl: "",
      start: "",
      end: "2024",
    },
    {
      school: "Power BI",
      href: "",
      degree: "Certified",
      logoUrl: "",
      start: "",
      end: "",
    },
    {
      school: "AWS GenAI",
      href: "",
      degree: "Certified",
      logoUrl: "",
      start: "",
      end: "",
    },
    {
      school: "Microsoft DP-700",
      href: "",
      degree: "Fabric Data Engineer, studying now",
      logoUrl: "",
      start: "",
      end: "In progress",
    },
  ],
  projects: [
    {
      title: "Ask-Your-Warehouse",
      href: "https://github.com/Rohith52/ask-your-warehouse",
      dates: "Dec 2026",
      active: true,
      description:
        "People wait days for a simple number because only analysts write SQL. Ask in English: it builds governed, read-only SQL from a semantic layer, runs it on DuckDB (18,000 synthetic orders), and shows the answer, chart, exact SQL, and source tables. Unclear question? It refuses instead of guessing. 28 tests, no API key needed.",
      technologies: ["Python", "DuckDB", "SQL", "Semantic layer", "Streamlit"],
      links: [
        {
          type: "Source",
          href: "https://github.com/Rohith52/ask-your-warehouse",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "https://raw.githubusercontent.com/Rohith52/ask-your-warehouse/main/docs/demo-revenue-by-category.png",
      video: "",
    },
    {
      title: "Multimodal RAG Intelligence Engine",
      href: "https://github.com/Rohith52/multimodal-rag-intelligence-engine",
      dates: "",
      active: true,
      description:
        "Searching PDFs gives you pages, not answers. Ask across all of them at once and get the answer with the source file and page attached — check it yourself, don't take the model's word for it.",
      technologies: ["LangChain", "FAISS", "pgvector", "Amazon Bedrock", "RAG"],
      links: [
        {
          type: "Source",
          href: "https://github.com/Rohith52/multimodal-rag-intelligence-engine",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video: "",
    },
    {
      title: "E-Commerce ETL Pipeline",
      href: "https://github.com/Rohith52/ecommerce-etl-pipeline",
      dates: "",
      active: true,
      description:
        "Raw order data is messy, late, and full of duplicates. This cleans it, models it, and loads a warehouse you can actually query for sales and customer questions.",
      technologies: ["Python", "SQL", "ETL", "Data modeling"],
      links: [
        {
          type: "Source",
          href: "https://github.com/Rohith52/ecommerce-etl-pipeline",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video: "",
    },
  ],
} as const;
