import Link from "next/link";
import { FlickeringGrid } from "@/components/magicui/flickering-grid";
import { DATA } from "@/data/resume";

export default function ContactSection() {
  return (
    <div className="border border-border hover:border-brand transition-colors rounded-3xl p-10 relative overflow-hidden bg-card/40">
      <div className="absolute top-4 bg-brand z-10 rounded-full px-4 py-1 left-1/2 -translate-x-1/2">
        <span className="text-brand-foreground font-mono text-xs font-bold tracking-widest uppercase">05 / Contact</span>
      </div>
      <div className="absolute inset-0 top-0 left-0 right-0 h-1/2 rounded-xl overflow-hidden">
        <FlickeringGrid
          className="h-full w-full"
          squareSize={3}
          gridGap={4}
          flickerChance={0.18}
          maxOpacity={0.3}
          color="var(--brand)"
          style={{
            maskImage: "linear-gradient(to bottom, black, transparent)",
            WebkitMaskImage: "linear-gradient(to bottom, black, transparent)",
          }}
        />
      </div>
      <div className="relative flex flex-col items-center gap-4 text-center">
        <h2 className="mt-6 text-5xl font-bold tracking-tighter sm:text-6xl">
          Get in Touch<span className="text-brand">.</span>
        </h2>
        <p className="mx-auto max-w-lg text-muted-foreground text-balance">
          Email is the best way to reach me:{" "}
          <Link
            href={`mailto:${DATA.contact.email}`}
            className="font-semibold text-brand hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm"
          >
            {DATA.contact.email}
          </Link>
          . I am also on{" "}
          <Link
            href={DATA.contact.social.LinkedIn.url}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-brand hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm"
          >
            LinkedIn
          </Link>
          , and my code is on{" "}
          <Link
            href={DATA.contact.social.GitHub.url}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-brand hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm"
          >
            GitHub
          </Link>
          .
        </p>
      </div>
    </div>
  );
}

