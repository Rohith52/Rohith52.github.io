/* eslint-disable @next/next/no-img-element */
import BlurFade from "@/components/magicui/blur-fade";
import { FlickeringGrid } from "@/components/magicui/flickering-grid";
import { DATA } from "@/data/resume";
import { ArrowDown, ArrowUpRight, Github, Mail, MapPin } from "lucide-react";
import Link from "next/link";

const D = 0.05;

function Kicker({ index, label }: { index: string; label: string }) {
  return (
    <div className="mb-10 flex items-center gap-4 font-mono text-xs tracking-[0.3em] uppercase">
      <span className="text-brand">{index}</span>
      <span>{label}</span>
      <span className="h-px flex-1 bg-border" />
    </div>
  );
}

function Marquee({ items }: { items: string[] }) {
  const row = [...items, ...items, ...items, ...items];
  return (
    <div
      className="marquee overflow-hidden border-y border-border bg-[#0d0d10] py-4"
      aria-hidden
    >
      <div className="marquee-track flex w-max items-center gap-8 pr-8 whitespace-nowrap">
        {row.map((item, i) => (
          <span
            key={i}
            className="flex items-center gap-8 text-2xl font-bold tracking-tight uppercase sm:text-3xl"
          >
            <span
              style={
                i % 2 === 1
                  ? { WebkitTextStroke: "1.5px currentColor", color: "transparent" }
                  : undefined
              }
            >
              {item}
            </span>
            <span className="text-brand">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

function ProjectVisual({ index }: { index: number }) {
  if (index === 0) {
    return (
      <img
        src="https://raw.githubusercontent.com/Rohith52/ask-your-warehouse/main/docs/demo-revenue-by-category.png"
        alt="Ask-Your-Warehouse demo chart: revenue by category"
        className="h-full w-full bg-white object-contain transition-transform duration-500 group-hover:scale-[1.03]"
      />
    );
  }
  if (index === 1) {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#101014] p-8 transition-transform duration-500 group-hover:scale-[1.03] sm:p-12"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(255,255,255,0.14) 1.5px, transparent 1.5px)",
          backgroundSize: "26px 26px",
        }}>
        <div className="space-y-3 opacity-70">
          {[92, 78, 86, 64, 82, 52].map((w, i) => (
            <div
              key={i}
              className={`h-2.5 rounded-full ${i === 2 ? "bg-brand" : "bg-white/25"}`}
              style={{ width: `${w}%` }}
            />
          ))}
        </div>
        <div>
          <p className="font-mono text-xs tracking-[0.3em] text-brand uppercase">
            handbook.pdf — page 14
          </p>
          <p className="mt-3 text-6xl font-bold tracking-tighter text-white uppercase sm:text-7xl">
            Ask the
            <br />
            <span className="text-brand">documents.</span>
          </p>
        </div>
      </div>
    );
  }
  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#101014] p-8 transition-transform duration-500 group-hover:scale-[1.03] sm:p-12"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(255,255,255,0.14) 1.5px, transparent 1.5px)",
          backgroundSize: "26px 26px",
        }}>
      <div className="flex flex-wrap items-center gap-3 font-mono text-xs sm:text-sm">
        {["raw orders", "clean", "model", "warehouse"].map((step, i) => (
          <span key={step} className="flex items-center gap-3">
            <span
              className={`rounded-lg border px-3 py-2 ${
                i === 3
                  ? "border-brand bg-brand/10 font-bold text-brand"
                  : "border-white/30 text-white"
              }`}
            >
              {step}
            </span>
            {i < 3 && <span className="text-brand">→</span>}
          </span>
        ))}
      </div>
      <p className="text-6xl font-bold tracking-tighter text-white uppercase sm:text-7xl">
        Messy in.
        <br />
        <span className="text-brand">Queryable out.</span>
      </p>
    </div>
  );
}

const SKILL_GROUPS = [
  {
    title: "Pipelines",
    note: "Move it, schedule it, stream it",
    skills: ["Python", "Spark / PySpark", "Airflow", "Kafka", "dbt"],
    span: "sm:col-span-3",
  },
  {
    title: "Warehouse",
    note: "Where the answers live",
    skills: ["SQL", "Snowflake", "Databricks", "AWS", "Azure"],
    span: "sm:col-span-3",
  },
  {
    title: "GenAI",
    note: "AI that shows its sources",
    skills: ["Amazon Bedrock", "LangChain", "RAG", "FAISS", "pgvector"],
    span: "sm:col-span-4",
  },
  {
    title: "BI",
    note: "Numbers people can read",
    skills: ["Power BI", "Tableau"],
    span: "sm:col-span-2",
  },
];

export default function Page() {
  return (
    <main className="relative overflow-x-clip">
      <section className="relative flex min-h-svh flex-col px-5 pt-6 pb-10 sm:px-10 lg:px-16">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <FlickeringGrid
            className="h-full w-full"
            squareSize={3}
            gridGap={5}
            flickerChance={0.15}
            maxOpacity={0.16}
            color="var(--brand)"
            style={{
              maskImage:
                "radial-gradient(ellipse 90% 70% at 50% 0%, black, transparent)",
              WebkitMaskImage:
                "radial-gradient(ellipse 90% 70% at 50% 0%, black, transparent)",
            }}
          />
        </div>
        <header className="relative flex items-center justify-between font-mono text-xs tracking-[0.25em] uppercase">
          <span className="text-base font-bold tracking-normal normal-case">
            Rohith<span className="text-brand">.</span>Sanga
          </span>
          <nav className="hidden gap-8 sm:flex">
            <a href="#work" className="hover:text-brand">Work</a>
            <a href="#skills" className="hover:text-brand">Skills</a>
            <a href="#about" className="hover:text-brand">About</a>
            <a href="#contact" className="hover:text-brand">Contact</a>
          </nav>
          <span className="flex items-center gap-1.5">
            <MapPin className="size-3.5 text-brand" aria-hidden />
            Denton, Texas
          </span>
        </header>
        <div className="relative mt-auto">
          <BlurFade delay={D}>
            <div className="mb-6 flex flex-wrap items-end justify-between gap-6">
              <p className="max-w-md text-lg text-muted-foreground sm:text-xl">
                {DATA.description}
              </p>
              <div className="flex size-24 flex-none items-center justify-center rounded-full border-2 border-brand bg-card text-3xl font-bold sm:size-32 sm:text-4xl">
                RS<span className="text-brand">.</span>
              </div>
            </div>
          </BlurFade>
          <BlurFade delay={D * 2}>
            <h1 className="leading-[0.82] font-bold tracking-[-0.03em] uppercase">
              <span className="block text-[16.5vw]">Rohith</span>
              <span className="block text-[16.5vw] text-brand">Sanga</span>
            </h1>
          </BlurFade>
          <BlurFade delay={D * 3}>
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5 font-mono text-xs tracking-[0.25em] uppercase sm:text-sm">
              <span>
                Data Engineering <span className="text-brand">×</span> GenAI
              </span>
              <a href="#work" className="flex items-center gap-2 hover:text-brand">
                Scroll <ArrowDown className="size-4 animate-bounce" aria-hidden />
              </a>
            </div>
          </BlurFade>
        </div>
      </section>

      <Marquee
        items={["Data Engineering", "GenAI", "Pipelines", "Warehouses", "RAG", "Text-to-SQL"]}
      />

      <section id="work" className="px-5 py-24 sm:px-10 lg:px-16">
        <Kicker index="01" label="Selected work" />
        <BlurFade inView>
          <h2 className="mb-16 text-6xl font-bold tracking-tighter uppercase sm:text-8xl">
            Things I<span className="text-brand">’</span>ve built
          </h2>
        </BlurFade>
        <div className="space-y-20">
          {DATA.projects.map((project, i) => (
            <BlurFade key={project.title} inView delay={D}>
              <article className="group grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
                <Link
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`block overflow-hidden rounded-3xl border border-border transition-colors hover:border-brand lg:col-span-7 ${
                    i % 2 === 1 ? "lg:order-2" : ""
                  }`}
                >
                  <div className="aspect-[4/3]">
                    <ProjectVisual index={i} />
                  </div>
                </Link>
                <div className={`lg:col-span-5 ${i % 2 === 1 ? "lg:order-1" : ""}`}>
                  <p className="font-mono text-sm text-brand">
                    /0{i + 1}
                    {project.dates ? ` — ${project.dates}` : ""}
                  </p>
                  <h3 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
                    {project.title}
                  </h3>
                  <p className="mt-5 max-w-lg text-lg leading-relaxed text-muted-foreground">
                    {project.description}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-border px-3.5 py-1.5 font-mono text-xs transition-colors group-hover:border-brand/60"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <Link
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-black transition-all hover:scale-105 hover:bg-brand hover:text-white"
                  >
                    <Github className="size-4" aria-hidden />
                    View on GitHub
                    <ArrowUpRight className="size-4" aria-hidden />
                  </Link>
                </div>
              </article>
            </BlurFade>
          ))}
        </div>
      </section>

      <Marquee items={DATA.skills.map((s) => s.name)} />

      <section id="skills" className="px-5 py-24 sm:px-10 lg:px-16">
        <Kicker index="02" label="Skills" />
        <BlurFade inView>
          <h2 className="mb-16 text-6xl font-bold tracking-tighter uppercase sm:text-8xl">
            What I reach for
          </h2>
        </BlurFade>
        <div className="grid gap-4 sm:grid-cols-6">
          {SKILL_GROUPS.map((group, i) => (
            <BlurFade key={group.title} inView delay={D * i} className={group.span}>
              <div className="group h-full rounded-3xl border border-border bg-card p-8 transition-all duration-300 hover:-translate-y-1 hover:border-brand">
                <p className="font-mono text-xs tracking-[0.3em] text-brand uppercase">
                  /0{i + 1}
                </p>
                <h3 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
                  {group.title}
                </h3>
                <p className="mt-1 text-muted-foreground">{group.note}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-border px-4 py-2 font-medium transition-colors group-hover:border-brand/50 hover:bg-brand hover:text-white"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </BlurFade>
          ))}
        </div>
      </section>

      <section id="about" className="px-5 py-24 sm:px-10 lg:px-16">
        <Kicker index="03" label="About" />
        <BlurFade inView>
          <p className="max-w-6xl text-3xl leading-snug font-medium tracking-tight sm:text-5xl">
            I finished my MS at the{" "}
            University of North Texas in
            2024. Most of my work is two problems: getting messy data into a
            shape people can trust, and
            making it usable for someone who doesn’t write SQL. That’s why my
            projects always <span className="text-brand">show their sources</span>{" "}
            instead of just giving an answer.
          </p>
        </BlurFade>
      </section>

      <section className="px-5 pb-24 sm:px-10 lg:px-16">
        <Kicker index="04" label="Education & certifications" />
        <div>
          {DATA.education.map((item, i) => (
            <BlurFade key={item.school} inView delay={D * i}>
              <div className="group flex flex-wrap items-baseline justify-between gap-2 border-t border-border py-7 transition-colors last:border-b hover:bg-card/60">
                <h3 className="text-3xl font-bold tracking-tight transition-colors group-hover:text-brand sm:text-5xl">
                  {item.school}
                </h3>
                <p className="font-mono text-sm tracking-widest text-muted-foreground uppercase">
                  {item.degree}
                  {item.end ? ` — ${item.end}` : ""}
                </p>
              </div>
            </BlurFade>
          ))}
        </div>
      </section>

      <section id="contact" className="relative overflow-hidden px-5 pt-24 pb-32 sm:px-10 lg:px-16">
        <div className="pointer-events-none absolute inset-0">
          <FlickeringGrid
            className="h-full w-full"
            squareSize={3}
            gridGap={5}
            flickerChance={0.12}
            maxOpacity={0.13}
            color="var(--brand)"
            style={{
              maskImage: "linear-gradient(to top, black, transparent)",
              WebkitMaskImage: "linear-gradient(to top, black, transparent)",
            }}
          />
        </div>
        <div className="relative">
          <Kicker index="05" label="Contact" />
          <BlurFade inView>
            <h2 className="leading-[0.85] font-bold tracking-[-0.03em] uppercase">
              <span className="block text-[13vw]">Let’s talk</span>
              <span className="block text-[13vw]">data<span className="text-brand">.</span></span>
            </h2>
          </BlurFade>
          <BlurFade inView delay={D * 2}>
            <div className="mt-12 flex flex-wrap gap-4">
              <a
                href={`mailto:${DATA.contact.email}`}
                className="inline-flex items-center gap-2.5 rounded-full bg-white px-7 py-4 text-lg font-semibold text-black transition-all hover:scale-105 hover:bg-brand hover:text-white"
              >
                <Mail className="size-5" aria-hidden />
                {DATA.contact.email}
              </a>
              <a
                href="https://github.com/Rohith52"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-full border border-border px-7 py-4 text-lg font-semibold transition-colors hover:border-brand hover:text-brand"
              >
                <Github className="size-5" aria-hidden />
                github.com/Rohith52
              </a>
            </div>
            <p className="mt-16 flex flex-wrap justify-between gap-3 border-t border-border pt-6 font-mono text-xs tracking-[0.25em] text-muted-foreground uppercase">
              <span>© 2026 Rohith Sanga</span>
              <span>Denton, Texas</span>
              <span>Data Engineering × GenAI</span>
            </p>
          </BlurFade>
        </div>
      </section>
    </main>
  );
}
