import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

export const metadata = {
  title: 'Guide · Orbit',
  description: 'How to use Orbit',
};

export default function Guide() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-200">
      <header className="flex items-center justify-between border-b border-slate-800/50 px-4 py-2">
        <div className="flex items-center gap-2">
          <span className="text-lg font-semibold text-slate-100 tracking-tight">Orbit</span>
        </div>
        <Link
          href="/"
          className="flex items-center gap-1.5 rounded-lg border border-slate-700/50 bg-slate-800/50 px-3 py-2 text-xs text-slate-400 transition-colors hover:text-slate-200 hover:border-slate-600"
        >
          Open app <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </header>

      <main className="mx-auto max-w-2xl px-6 py-12 sm:py-16">
        <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">User Guide</h1>
        <p className="mt-3 text-lg text-slate-400">Explore connections between people and companies</p>

        <div className="mt-8 space-y-4 text-[15px] leading-relaxed text-slate-300">
          <h2 className="text-xl font-semibold text-white mt-10">Getting started</h2>
          <p>Type a person&apos;s name or a company into the search box and press Enter. Orbit queries a language model to find professional connections and builds a graph around your starting point.</p>

          <h2 className="text-xl font-semibold text-white mt-10">Navigating the graph</h2>
          <ul className="list-disc ml-6 space-y-2">
            <li><strong>Click a node</strong> to expand it — the graph grows outward, revealing that person&apos;s companies or that company&apos;s people.</li>
            <li><strong>Drag nodes</strong> to rearrange the layout.</li>
            <li><strong>Zoom</strong> with your scroll wheel or trackpad pinch gesture.</li>
            <li><strong>Pan</strong> by dragging the background.</li>
          </ul>

          <h2 className="text-xl font-semibold text-white mt-10">People vs. companies</h2>
          <p>Search for a person and Orbit maps the organizations in their professional orbit. Search for a company and it surfaces the people around it. Each result becomes a node you can wander through, following careers from one company to the next.</p>

          <h2 className="text-xl font-semibold text-white mt-10">How it works</h2>
          <p>Like Constellations, the graph is built on the fly from live language-model queries rather than a fixed database. Web results from DuckDuckGo fill in details and company logos. Each exploration is unique.</p>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-5 border-t border-slate-800/50 pt-6 text-sm">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-4 py-2.5 font-semibold text-slate-900 transition-colors hover:bg-white"
          >
            Open Orbit <ArrowUpRight className="h-4 w-4" />
          </Link>
          <Link href="/about" className="text-slate-400 transition-colors hover:text-slate-200">About</Link>
        </div>
      </main>
    </div>
  );
}
