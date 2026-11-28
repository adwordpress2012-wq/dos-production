import type { Metadata } from "next";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { DOS_WORKSPACE_LIVE_URL } from "../lib/dos-workspace";
import HeroWcScript from "../components/HeroWcScript";

const chatWidgetDocument = `<!doctype html>
<html lang="en-AU">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Micah chat demo</title>
  <style>body { margin: 0; }</style>
</head>
<body>
  <script src="https://widgets.leadconnectorhq.com/loader.js" data-resources-url="https://widgets.leadconnectorhq.com/chat-widget/loader.js" data-widget-id="6b010d9210f9c20b4de2edea"></script>
</body>
</html>`;

export const metadata: Metadata = {
  title: "DOS Workspace Demo",
  description:
    "Explore the DOS Workspace demo — enquiries, bookings and customer conversations in one premium business hub.",
};

export default function WorkspaceDemoPage() {
  return (
    <main className="relative flex min-h-screen flex-col bg-[var(--dos-forest-950)] pt-28 sm:pt-32">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-violet-500/15 to-transparent blur-3xl" />

      <div className="relative z-10 mx-auto w-full max-w-[1600px] flex-1 px-3 sm:px-4 pb-6 flex flex-col">
        <div
          className="flex items-center justify-center gap-2 rounded-xl border border-amber-400/25 bg-gradient-to-r from-amber-500/15 via-violet-600/20 to-fuchsia-600/15 px-4 py-2.5 text-center shadow-[0_0_40px_-12px_rgba(245,158,11,0.35)] backdrop-blur-md sm:gap-3"
          role="status"
        >
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-amber-300 shadow-[0_0_10px_2px_rgba(252,211,77,0.8)]" />
          <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-amber-100/95">
            Demo mode — Sample business workspace
          </span>
        </div>

        <section id="micah-demo" aria-labelledby="micah-demo-title" className="mt-4 scroll-mt-32 rounded-2xl border border-white/10 p-4 text-center">
          <h2 id="micah-demo-title" className="text-lg font-semibold text-white">Micah Voice and Chat Demo</h2>
          <p className="mt-1 text-sm text-ink-muted">
            Start a voice call below or choose a chat option in the demo panel.
          </p>
          <HeroWcScript />
        </section>

        <div className="mt-4 flex flex-1 min-h-0 flex-col overflow-hidden rounded-2xl border border-white/10 bg-[var(--dos-forest-950)] shadow-[0_0_60px_-20px_rgba(139,92,246,0.45)] ring-1 ring-violet-500/20">
          <iframe
            title="Micah chat demo"
            srcDoc={chatWidgetDocument}
            className="h-[610px] w-full border-0 bg-[var(--dos-forest-950)]"
          />
        </div>

        <div className="mt-4 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <a
            href={DOS_WORKSPACE_LIVE_URL}
            target="_blank"
            rel="noreferrer"
            className="btn-neon inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white"
          >
            Open Command Centre
            <ExternalLink className="h-4 w-4" />
          </a>
          <Link href="/pricing" className="btn-ghost rounded-xl px-5 py-2.5 text-sm font-medium text-white">
            View pricing
          </Link>
        </div>
      </div>
    </main>
  );
}
