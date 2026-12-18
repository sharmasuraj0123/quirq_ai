import type { Metadata } from "next";
import Link from "next/link";
import { QuirqLogo } from "@/components/ui/quirq-logo";
import { StructuredData } from "@/components/structured-data";
import { PERSON_URL, SITE_IDENTITY, SITE_URL, XO_URL } from "@/lib/site-identity";

export const metadata: Metadata = {
  title: "About quirq and XO Labs",
  description: "quirq is XO Labs' research and measurement concept for verified AI work. Learn how it relates to XO Space and read the research.",
  alternates: { canonical: `${SITE_URL}/about` },
  openGraph: { url: `${SITE_URL}/about` },
};

export default function About() {
  return (
    <article className="mx-auto w-full max-w-[760px] px-5 pt-24 sm:px-8 sm:pt-28">
      <StructuredData data={SITE_IDENTITY} />
      <QuirqLogo className="h-12 w-auto" />
      <h1 className="mt-8 text-[clamp(30px,4.4vw,50px)] font-semibold leading-tight tracking-tight">About quirq</h1>
      <p className="mt-6 text-lg leading-relaxed text-dim">quirq is a research and measurement concept developed by XO Labs: a proposed unit of verified, owner-valued AI work.</p>
      <section className="mt-12 space-y-5 text-base leading-relaxed text-dim">
        <h2 className="text-2xl font-semibold text-ink">XO, spaces and quirq</h2>
        <p>XO is the product identity. XO Space helps people set up and manage work from inside existing agent sessions, including Claude Code and Codex. A space is the environment where that work happens.</p>
        <p>quirq is the measurement concept. The research asks how to account for delivered work using an owner-defined outcome, a budget, captured state and verification. It distinguishes the cost of running an agent from the value of its result.</p>
        <p>The public whitepaper is a research proposal. Its claims and experiments have different evidence levels; publication does not establish quirq as an industry standard.</p>
      </section>
      <section className="mt-12 space-y-5 text-base leading-relaxed text-dim">
        <h2 className="text-2xl font-semibold text-ink">Research by XO Labs</h2>
        <p>XO Labs develops XO Space and researches how to measure AI agent work. The whitepaper, <cite>quirq: a unit of work for intelligence</cite>, is authored by <a className="underline underline-offset-4" href={`${PERSON_URL}/`}>Suraj Sharma</a>, the co-founder and CEO of XO Labs.</p>
        <p><Link className="underline underline-offset-4" href="/whitepaper">Read the whitepaper</Link> or explore the <Link className="underline underline-offset-4" href="/research">research notes and experiments</Link>.</p>
        <p><a className="underline underline-offset-4" href={`${XO_URL}/about`}>About XO Labs</a> · <a className="underline underline-offset-4" href="https://docs.xo.builders">XO documentation</a></p>
      </section>
      <section className="mt-12 space-y-5 text-base leading-relaxed text-dim">
        <h2 className="text-2xl font-semibold text-ink">Official profiles and contact</h2>
        <p>The company LinkedIn profile uses the name quirq; its earlier XO Builders address redirects to the same profile.</p>
        <ul className="list-disc space-y-3 pl-5">
          <li><a className="underline underline-offset-4" href="https://www.linkedin.com/company/quirqai">XO Labs on LinkedIn, under quirq</a></li>
          <li><a className="underline underline-offset-4" href="https://github.com/quirq-ai">Open source on GitHub</a></li>
          <li><a className="underline underline-offset-4" href="https://x.com/quirq_ai">quirq on X</a> · <a className="underline underline-offset-4" href="https://x.com/xo_builders">XO on X</a></li>
        </ul>
        <p>Research questions and corrections: <a className="underline underline-offset-4" href="mailto:suraj@xo.builders">suraj@xo.builders</a>.</p>
      </section>
    </article>
  );
}
