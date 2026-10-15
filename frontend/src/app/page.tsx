import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Brain,
  FileSearch,
  FlaskConical,
  Network,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "Research Copilot",
    description:
      "Ask complex biomedical research questions and get structured, source-backed answers.",
  },
  {
    icon: BookOpen,
    title: "Literature Intelligence",
    description:
      "Search and analyze scientific papers, abstracts, authors, journals and evidence.",
  },
  {
    icon: FlaskConical,
    title: "Drug Intelligence",
    description:
      "Explore drugs, mechanisms, targets, indications and related research.",
  },
  {
    icon: Network,
    title: "Connected Research",
    description:
      "Connect drugs, targets, diseases, papers and clinical trials in one workflow.",
  },
  {
    icon: FileSearch,
    title: "PDF Research",
    description:
      "Upload research papers and ask questions directly against your documents.",
  },
  {
    icon: ShieldCheck,
    title: "Evidence First",
    description:
      "Trace important claims back to supporting sources, limitations and contradictory evidence.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-slate-950">
      <nav className="border-b border-slate-200">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Link href="/" className="text-2xl font-bold tracking-tight">
            EvidNex<span className="text-slate-500"> AI</span>
          </Link>

          <div className="hidden items-center gap-8 md:flex">
            <a href="#features" className="text-sm text-slate-600 hover:text-slate-950">
              Features
            </a>
            <a href="#workflow" className="text-sm text-slate-600 hover:text-slate-950">
              How it works
            </a>
            <a href="#pricing" className="text-sm text-slate-600 hover:text-slate-950">
              Pricing
            </a>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="hidden rounded-lg px-4 py-2 text-sm font-medium hover:bg-slate-100 sm:block"
            >
              Login
            </Link>

            <Link
              href="/register"
              className="rounded-lg bg-slate-950 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800"
            >
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-6 pb-24 pt-24 lg:pt-32">
          <div className="mx-auto max-w-4xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm text-slate-600">
              <Sparkles className="h-4 w-4" />
              AI-powered biomedical research intelligence
            </div>

            <h1 className="text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
              From evidence to
              <span className="block text-slate-500">
                research intelligence.
              </span>
            </h1>

            <p className="mx-auto mt-7 max-w-2xl text-lg leading-8 text-slate-600">
              EvidNex AI helps biomedical researchers discover scientific
              evidence, analyze literature, connect drugs and targets, explore
              clinical trials, and create source-backed research reports.
            </p>

            <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="/register"
                className="inline-flex items-center gap-2 rounded-xl bg-slate-950 px-6 py-3.5 font-medium text-white hover:bg-slate-800"
              >
                Start Researching
                <ArrowRight className="h-4 w-4" />
              </Link>

              <a
                href="#features"
                className="rounded-xl border border-slate-300 px-6 py-3.5 font-medium hover:bg-slate-50"
              >
                Explore Features
              </a>
            </div>
          </div>

          <div className="mx-auto mt-20 max-w-5xl rounded-2xl border border-slate-200 bg-slate-50 p-3 shadow-xl">
            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <div className="flex items-center gap-3 border-b border-slate-200 pb-5">
                <div className="rounded-lg bg-slate-950 p-2 text-white">
                  <Brain className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-semibold">Research Copilot</p>
                  <p className="text-sm text-slate-500">
                    Evidence-backed biomedical research
                  </p>
                </div>
              </div>

              <div className="py-8">
                <p className="text-sm font-medium text-slate-500">
                  Research question
                </p>

                <p className="mt-3 text-lg font-medium">
                  What are the latest therapeutic approaches for Alzheimer&apos;s
                  disease?
                </p>

                <div className="mt-8 grid gap-4 md:grid-cols-3">
                  <div className="rounded-xl border border-slate-200 p-5">
                    <p className="text-sm text-slate-500">Papers found</p>
                    <p className="mt-2 text-3xl font-bold">248</p>
                  </div>

                  <div className="rounded-xl border border-slate-200 p-5">
                    <p className="text-sm text-slate-500">Evidence points</p>
                    <p className="mt-2 text-3xl font-bold">76</p>
                  </div>

                  <div className="rounded-xl border border-slate-200 p-5">
                    <p className="text-sm text-slate-500">Clinical trials</p>
                    <p className="mt-2 text-3xl font-bold">34</p>
                  </div>
                </div>

                <div className="mt-5 rounded-xl bg-slate-50 p-5">
                  <p className="text-sm font-semibold">Evidence summary</p>
                  <p className="mt-2 leading-7 text-slate-600">
                    Research suggests multiple therapeutic approaches are being
                    investigated, including disease-modifying therapies,
                    immunotherapies and approaches targeting pathological
                    mechanisms.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="border-t border-slate-200">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-slate-500">
              Research intelligence
            </p>

            <h2 className="mt-3 text-4xl font-bold tracking-tight">
              Everything researchers need in one workspace.
            </h2>

            <p className="mt-5 text-lg leading-8 text-slate-600">
              Move from a research question to evidence, analysis and a
              structured report without jumping between disconnected tools.
            </p>
          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.title}
                  className="rounded-2xl border border-slate-200 p-7 transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="inline-flex rounded-xl bg-slate-950 p-3 text-white">
                    <Icon className="h-5 w-5" />
                  </div>

                  <h3 className="mt-5 text-xl font-semibold">
                    {feature.title}
                  </h3>

                  <p className="mt-3 leading-7 text-slate-600">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="workflow" className="bg-slate-50">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-slate-500">
              How it works
            </p>

            <h2 className="mt-3 text-4xl font-bold">
              Research without the information overload.
            </h2>
          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-4">
            {[
              ["01", "Ask", "Start with a biomedical research question."],
              ["02", "Discover", "Find relevant papers, drugs and trials."],
              ["03", "Verify", "Trace claims back to scientific evidence."],
              ["04", "Report", "Turn your findings into a structured report."],
            ].map(([number, title, description]) => (
              <div key={number} className="rounded-2xl bg-white p-7">
                <span className="text-sm font-semibold text-slate-400">
                  {number}
                </span>

                <h3 className="mt-4 text-xl font-semibold">{title}</h3>

                <p className="mt-3 leading-7 text-slate-600">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="pricing" className="border-t border-slate-200">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-slate-500">
              Pricing
            </p>

            <h2 className="mt-3 text-4xl font-bold">
              Start researching for free.
            </h2>

            <p className="mt-5 text-slate-600">
              Upgrade when you need more research capacity and advanced
              intelligence.
            </p>
          </div>

          <div className="mx-auto mt-14 grid max-w-5xl gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 p-7">
              <h3 className="text-xl font-semibold">Free</h3>
              <p className="mt-3 text-3xl font-bold">₹0</p>
              <p className="mt-3 text-slate-600">
                Explore EvidNex and start your research.
              </p>
            </div>

            <div className="rounded-2xl border-2 border-slate-950 p-7">
              <h3 className="text-xl font-semibold">Researcher</h3>
              <p className="mt-3 text-3xl font-bold">
                ₹1,499
                <span className="text-sm font-normal text-slate-500">
                  /month
                </span>
              </p>
              <p className="mt-3 text-slate-600">
                Advanced research tools for individual researchers.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 p-7">
              <h3 className="text-xl font-semibold">Pro</h3>
              <p className="mt-3 text-3xl font-bold">
                ₹4,999
                <span className="text-sm font-normal text-slate-500">
                  /month
                </span>
              </p>
              <p className="mt-3 text-slate-600">
                Higher limits, monitoring and advanced research workflows.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-950 text-white">
        <div className="mx-auto max-w-5xl px-6 py-24 text-center">
          <h2 className="text-4xl font-bold">
            Turn scientific evidence into research intelligence.
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-slate-300">
            Build your next research workflow with EvidNex AI.
          </p>

          <Link
            href="/register"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 font-medium text-slate-950 hover:bg-slate-100"
          >
            Get Started
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <footer className="border-t border-slate-800 bg-slate-950 px-6 py-8 text-center text-sm text-slate-400">
        © 2026 EvidNex AI. From evidence to research intelligence.
      </footer>
    </main>
  );
}