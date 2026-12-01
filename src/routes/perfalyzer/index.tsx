import { Meta, Title } from "@solidjs/meta"
import { A } from "@solidjs/router"
import { onCleanup, onMount } from "solid-js"
import { Button } from "~/components/ui/button"
import { DOCS_URL, SITE_NAME, SITE_URL } from "~/lib/utils"

const REPO_URL = "https://github.com/Desktop-Tooling/perfalyzer"
const RELEASES_URL = "https://github.com/Desktop-Tooling/perfalyzer/releases/latest"
const PERFALYZER_DOCS_URL = `${DOCS_URL}/perfalyzer/`

const SOFTWARE_JSON_LD = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Perfalyzer",
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "Windows 10, Windows 11, Linux, macOS",
  softwareVersion: "0.1.0",
  url: `${SITE_URL}/perfalyzer`,
  downloadUrl: RELEASES_URL,
  codeRepository: REPO_URL,
  license: "https://opensource.org/licenses/MIT",
  author: {
    "@type": "Organization",
    name: SITE_NAME,
    url: SITE_URL,
  },
  description:
    "Frame-timing lag and hitch analyzer plus Vanguard-safe Windows display diagnostics. Detects visual stutters in screen recordings, compares PresentMon CSVs A/B, and audits common capture/overlay and VRR culprits.",
})

type WebMcpContext = {
  registerTool?: (tool: {
    name: string
    description: string
    inputSchema?: Record<string, unknown>
    execute: (input?: Record<string, unknown>) => unknown
  }) => (() => void) | void
}

export default function PerfalyzerPage() {
  onMount(() => {
    const mc = (document as unknown as { modelContext?: WebMcpContext }).modelContext
    if (!mc?.registerTool) return
    const unsub = mc.registerTool({
      name: "get-perfalyzer-overview",
      description: "Return Perfalyzer download links, documentation URL, and primary CLI commands.",
      inputSchema: { type: "object", properties: {} },
      execute: () => ({
        name: "Perfalyzer",
        version: "0.1.0",
        homepage: `${SITE_URL}/perfalyzer`,
        docs: PERFALYZER_DOCS_URL,
        releases: RELEASES_URL,
        repository: REPO_URL,
        cliCommands: [
          "perfalyzer analyze clip.mp4 --fps-game 144 --markdown",
          "perfalyzer presentmon baseline.csv --compare with-overlay.csv",
          "perfalyzer diagnose",
          "perfalyzer doctor",
        ],
      }),
    })
    onCleanup(() => {
      if (typeof unsub === "function") unsub()
    })
  })

  return (
    <main class="container py-14">
      <Title>Perfalyzer · {SITE_NAME}</Title>
      <Meta
        name="description"
        content="Frame-timing lag and hitch analyzer plus Vanguard-safe Windows display diagnostics (D/LDC2 engine + Tauri v2 desktop GUI)."
      />
      <script type="application/ld+json" innerHTML={SOFTWARE_JSON_LD} />

      <div class="mx-auto max-w-4xl">
        <p class="text-sm text-muted-foreground">
          <A href="/" class="no-underline hover:underline">
            {SITE_NAME}
          </A>{" "}
          / Perfalyzer
        </p>

        <section class="mt-4">
          <div class="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground">
            <span>v0.1.0</span>
            <span>·</span>
            <span>Windows NSIS &amp; MSI Installer</span>
            <span>·</span>
            <span>Vanguard-Safe User Mode</span>
          </div>

          <h1 class="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
            Find the frame hitches your FPS counter hides
          </h1>
          <p class="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            In-game counters can stay pinned at 144 FPS while gameplay visibly freezes, stutters, or
            feels mushy from capture hooks, FreeSync/VRR drops, or DWM composition switches.
            Perfalyzer turns screen recordings, PresentMon logs, and live Windows checks into hard
            evidence.
          </p>

          <div class="mt-7 flex flex-wrap items-center gap-3">
            <a href={RELEASES_URL} rel="noreferrer" target="_blank">
              <Button>Download Windows Installer (v0.1.0)</Button>
            </a>
            <a href={PERFALYZER_DOCS_URL} rel="external">
              <Button variant="outline">Read the docs</Button>
            </a>
            <a href={REPO_URL} rel="noreferrer" target="_blank">
              <Button variant="ghost">GitHub Repository</Button>
            </a>
          </div>
        </section>

        <section class="mt-12 grid gap-4 sm:grid-cols-3">
          <article class="rounded-lg border border-border bg-card p-5">
            <h2 class="text-base font-semibold">Recording Hitch Detector</h2>
            <p class="mt-2 text-sm leading-relaxed text-muted-foreground">
              Separates recorder drops (<code>ffprobe</code> PTS gaps) from real game freezes hidden
              inside CFR 60 fps clips using streaming <code>ffmpeg</code> → D motion-gated duplicate
              detection — zero temp files, zero menu false positives.
            </p>
          </article>

          <article class="rounded-lg border border-border bg-card p-5">
            <h2 class="text-base font-semibold">PresentMon A/B Proof</h2>
            <p class="mt-2 text-sm leading-relaxed text-muted-foreground">
              Parses PresentMon v1/v2 CSV captures for 1% / 0.1% lows and flags{" "}
              <code>Hardware: Independent Flip</code> → <code>Composed: Flip</code> regressions so
              you can prove overlay or capture-hook impact side-by-side.
            </p>
          </article>

          <article class="rounded-lg border border-border bg-card p-5">
            <h2 class="text-base font-semibold">Vanguard-Safe Diagnostics</h2>
            <p class="mt-2 text-sm leading-relaxed text-muted-foreground">
              Pure user-mode Windows checks — zero kernel drivers, zero DLL injection, zero{" "}
              <code>OpenProcess</code> handles to games. Audits overlays, Game DVR, MPO, multi-monitor
              VRR caps, storage cache minifilters, and 30-day <code>WHEA-Logger</code> events.
            </p>
          </article>
        </section>

        <section class="mt-12">
          <h2 class="text-xl font-semibold tracking-tight">How Perfalyzer works</h2>
          <p class="mt-2 text-sm text-muted-foreground">
            Native LLVM-compiled D libraries power both the interactive Tauri v2 desktop app and the
            scriptable <code>perfalyzer</code> CLI (registered cleanly in <code>~/.local/bin</code>{" "}
            without mutating Windows <code>PATH</code>).
          </p>
          <figure class="mt-4 overflow-hidden rounded-lg border border-border bg-card p-3">
            <img
              src="/perfalyzer-pipeline.svg"
              alt="Perfalyzer pipeline from screen recordings, PresentMon CSV logs, and live Windows diagnostics through native D libraries to the Tauri GUI and CLI"
              width={920}
              height={340}
              class="h-auto w-full"
            />
          </figure>
        </section>

        <section class="mt-12 rounded-lg border border-border bg-card p-6">
          <h2 class="text-lg font-semibold tracking-tight">Quick CLI examples</h2>
          <p class="mt-1 text-sm text-muted-foreground">
            The Windows NSIS installer bundles the GUI and registers the CLI shim automatically.
          </p>
          <pre class="mt-4 overflow-x-auto rounded-md border border-border bg-background p-4 text-xs leading-relaxed">
            <code>{`# Verify ffprobe/ffmpeg auto-discovery (including WinGet packages)
perfalyzer doctor

# Analyze a 60 fps recording of a 144 Hz game and export a Markdown report
perfalyzer analyze clip.mp4 --fps-game 144 --markdown --out evidence.md

# Compare PresentMon captures (e.g. capture overlay OFF vs. ON)
perfalyzer presentmon baseline.csv --compare with-overlay.csv

# Run Vanguard-safe live Windows culprit diagnostics
perfalyzer diagnose`}</code>
          </pre>
        </section>
      </div>
    </main>
  )
}
