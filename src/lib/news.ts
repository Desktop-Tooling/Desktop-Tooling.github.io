export type NewsPost = {
  slug: string
  title: string
  date: string
  summary: string
  paragraphs: string[]
}

export const newsPosts: NewsPost[] = [
  {
    slug: "screen-snap-screenshot-markup",
    title: "Screen Snapper captures and marks up the screen",
    date: "2026-12-31",
    summary:
      "A Windows screenshot tool joins the catalog with Draw and Hold shapes and on-image text.",
    paragraphs: [
      "Screen Snapper captures a rectangle, window, full screen, or freeform region, then opens an editor. Pen, highlighter, eraser, shapes, crop, and a Text tool stay on the image, so a short label does not need Paint.",
      "Draw a line with Pen, keep the button down, and hold still. The stroke becomes a clean line, arrow, rectangle, or oval with handles you can drag. Ctrl+Shift+S starts a snap. The inbox Win+Shift+S shortcut stays with Snipping Tool.",
      "Docs live on the Desktop Tooling hub. Windows installers publish on GitHub Releases.",
    ],
  },
  {
    slug: "os-utilities-catalog-opens",
    title: "OS utilities catalog opens",
    date: "2026-08-18",
    summary:
      "Explorer helpers, shell extensions, theming, launchers, and windowing tools now share a GitHub organization and a GitHub Pages hub.",
    paragraphs: [
      "A cluster of Windows and desktop utilities that had lived on a personal GitHub account now share a public catalog. The first wave includes an activity-map launcher, SVG thumbnail handlers, an Explorer thumbcache command, a dark-mode scheduler, a Nikon webcam bridge, and a desktop assistant.",
      "The split is practical. Interaction-design experiments stay at HCI Nerdz. Shells and CLIs stay at OpenShellOrg. Developer-machine tooling stays at Dev-Centr. Desktop Tooling is the remaining bucket: things that sit on the OS desktop.",
      "The public site and docs hub publish on GitHub Pages. There is no custom domain in this bootstrap.",
    ],
  },
]

export function getNews(slug: string): NewsPost | undefined {
  const resolved = slug === "snip-screenshot-markup" ? "screen-snap-screenshot-markup" : slug
  return newsPosts.find((post) => post.slug === resolved)
}
