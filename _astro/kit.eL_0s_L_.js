import{n as e}from"./color-mode.DNsIwwxu.js";import{C as t,Et as n,x as r}from"./references.Dl41ZSG0.js";import{b as i,o as a,v as o}from"./catalog.BP2oIq3G.js";import{l as s,t as c,u as l}from"./render-site.BOwVJouk.js";import{r as u,s as d}from"./browser.EQND2Cfn.js";import{t as f}from"./global.DJOw4snE.js";var p=`/* Soundings. Edit colors.day and colors.night in theme.json to paint the site
   and its picker card. SSB sets --ink, --accent, --paper, --site-bg, --soft,
   --muted, --line and --control-border before this stylesheet. The author can
   pin either palette. Use these properties even for artwork and details. */
:root {
  --serif: Georgia, 'Times New Roman', serif;
  --theme-measure: 66ch;
  --theme-width: 76rem;
  --theme-gutter: clamp(1rem, 4vw, 3rem);
  font-family: system-ui, sans-serif;
  color: var(--ink);
}
html { background-color: var(--site-bg); }
.shell:not(.split-page-shell):not(.html-page-shell) {
  max-width: var(--theme-width);
  padding-inline: var(--theme-gutter);
}
/* Keep fixed chrome on the same rail as the spread when SSB measures it. */
.shell:not(.html-page-shell)[data-fixed-ready] > :is(.site-header, .site-footer) {
  inset-inline: max(var(--theme-gutter), calc((100% - var(--theme-width)) / 2 + var(--theme-gutter)));
}
.site-header { border-block-end: .25rem double var(--ink); }
.wordmark { font-family: var(--serif); letter-spacing: -.03em; }
.site-nav :is(a:hover, summary:hover), .site-nav [aria-current="page"] { color: var(--accent); }
.theme-content { min-width: 0; }
.theme-spread { display: grid; gap: 1.25rem; }
.theme-margin { font: .875rem/1.5 system-ui, sans-serif; }
.theme-return, .theme-outline a { color: var(--accent); text-underline-offset: .22em; }
.theme-return { display: inline-block; padding-block: .5em; }
.theme-outline summary { cursor: pointer; font-weight: 650; padding-block: .5em; }
.theme-outline ol { list-style: decimal; padding-inline-start: 1.4em; }
.theme-outline li { margin-block: .5em; }
.theme-outline [aria-current="location"] { text-decoration-thickness: .2em; font-weight: bold; }

/* The reader's margin occupies its own column from the first paint. The
   outline can wake up later without changing the width of a line of prose. */
@media (min-width: 64rem) {
  .shell:is([data-page-kind="post"], [data-page-format="markdown"]) .theme-spread {
    grid-template-columns: minmax(0, 1fr) minmax(11rem, 14rem);
    gap: var(--theme-gutter);
  }
  .shell:is([data-page-kind="post"], [data-page-format="markdown"]) .theme-margin {
    align-self: start;
    margin-block-start: 3rem;
    border-inline-start: 1px solid var(--line);
    padding-inline-start: 1.25rem;
  }
}
/* The author controls document chrome. Standalone builder pages also bypass
   theme.html completely. Scope article treatments and avoid sizing their rows. */
.html-page-shell .theme-margin { display: none; }
.shell:not(.split-page-shell) .article:not(.layout-article) { max-width: var(--theme-measure); }
.intro h1, .article h1 { font-family: var(--serif); letter-spacing: -.04em; text-wrap: balance; }
.intro h1 { font-size: clamp(2.7rem, 7vw, 5.6rem); }
.article .dek { font-size: clamp(1.1rem, 2vw, 1.4rem); }
.prose { line-height: 1.75; }
.prose blockquote { border-inline-start: .2rem solid var(--accent); }
.prose a:not(.media-access), .tag { color: var(--accent); }
.prose :is(h2, h3)[id] { scroll-margin-block-start: 1rem; }

/* An archive with wide editorial bands. Its grid becomes a single reading
   column on a phone. SSB's real links and time elements remain in DOM order. */
.post-list { border-block-start: 2px solid var(--ink); }
.post-card { grid-template-columns: minmax(6rem, 9rem) minmax(0, 1fr) auto; }
.post-card h2 { font-family: var(--serif); }
@media (max-width: 40rem) {
  .post-card { grid-template-columns: minmax(0, 1fr); gap: .5rem; }
  .post-card .arrow { justify-self: start; } /* Still a link when title copy is disabled. */
}
.gallery-item { border: 1px solid var(--line); background: var(--paper); }
.gallery-item figcaption { padding: 1rem; }
.folder-index[data-layout="grid"] .folder-index-item { border-block-start: .2rem solid var(--accent); }
.site-footer { border-block-start: .25rem double var(--ink); }
:focus-visible { outline: 3px solid var(--accent); outline-offset: 3px; }
@media (prefers-reduced-motion: no-preference) {
  .theme-outline a { transition: color 120ms ease; }
}
@media print {
  :root { --ink: #111; --muted: #333; --accent: #222; --paper: #fff; --site-bg: #fff; }
  .shell .theme-spread { display: block; }
  .theme-margin { display: none; }
  .shell .article { max-width: none; }
}
`,m=`<!-- SSB inserts this fragment inside the public .shell. Keep the header and
     footer as direct children so the author's fixed-header/footer choices work.
     The two custom slots and the background can expand to an empty string. -->
{{header}}
{{before}}

<!-- Ordinary reading pages use a spread with a narrow margin for the reader's
     tools. Main contains the complete generated article, archive or gallery.
     Give the spread a different structure for a different design. -->
<div class="theme-spread">
  <div class="theme-content">
    {{main}}
  </div>
  <div class="theme-margin" lang="en">
    <!-- A native link works in print-friendly, script-free and enhanced views.
         The optional outline uses the real heading IDs already in the article.
         Localize these two labels if the primary audience reads another language. -->
    <nav class="theme-outline" aria-labelledby="theme-outline-label" hidden>
      <details open>
        <summary id="theme-outline-label">On this page</summary>
        <ol></ol>
      </details>
    </nav>
    <a class="theme-return" href="#main">Back to content <span aria-hidden="true">↑</span></a>
  </div>
</div>

{{after}}
{{footer}}
{{background}}
`,h=`// Reader enhancement for the starter's margin. SSB calls this function body
// after rendering the shell. root is the shell Element, base is the site
// prefix and signal is aborted when SSB detaches this shell or the page hides.
// No imports or DOMContentLoaded handler are needed. Returning early is valid.
const outline = root.querySelector('.theme-outline');
const article = root.querySelector('main .article > .prose');
if (!outline || !article) return;

const headings = Array.from(article.querySelectorAll(':scope > h2[id]'));
if (headings.length < 2) return;

const list = outline.querySelector('ol');
const links = new Map();
for (const heading of headings) {
  // SSB adds a permalink control to headings. Exclude its accessible label
  // from the outline. Reading textContent also preserves inline emphasis text.
  const label = heading.cloneNode(true);
  label.querySelectorAll('.section-link').forEach(link => link.remove());
  const link = document.createElement('a');
  link.textContent = label.textContent.trim();
  link.href = '#' + encodeURIComponent(heading.id);
  const item = document.createElement('li');
  item.append(link);
  list.append(item);
  links.set(heading.id, link);
}
outline.hidden = false;

// Reflect the section the reader jumped to. These are real fragment links:
// keyboard navigation, address-bar sharing and Back all use browser behavior.
// Scrolling alone does not rewrite the URL or add entries to browser history.
function markDestination() {
  let id;
  try { id = decodeURIComponent(location.hash.slice(1)); } catch { return; }
  for (const [headingId, link] of links) {
    if (headingId === id) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}
markDestination();
window.addEventListener('hashchange', markDestination, { signal });
// For your own enhancements, bind listeners to signal too. Disconnect custom
// observers and cancel pending animation frames on abort. Keep article text,
// media, primary navigation and links usable before any enhancement runs.
`,g=`// This module also runs in the standalone theme kit. Keep it dependency-free.
/** @param {import('./catalog').Palette} palette
 *  @param {'light' | 'dark'} scheme */
function rule(palette, scheme) {
  const { paper, ink, accent, background = paper } = palette;
  const mix = (/** @type {number} */ percent) =>
    \`color-mix(in srgb,var(--ink) \${percent}%,var(--paper))\`;
  return (
    \`:root{color-scheme:\${scheme};--ink:\${ink};--accent:\${accent};--paper:\${paper};--site-bg:\${background};\` +
    \`--soft:\${palette.soft ?? mix(9)};--muted:\${palette.muted ?? mix(78)};\` +
    \`--line:\${palette.line ?? mix(28)};--control-border:\${palette.border ?? accent}}\`
  );
}

/** @param {import('./catalog').Palettes} colors
 *  @param {'light' | 'dark' | 'auto'} [mode] */
export function paletteCss(colors, mode = 'auto', baseDay = false) {
  const day = baseDay ? '' : rule(colors.day, 'light');
  if (mode === 'light') return day;
  const night = rule(colors.night, 'dark');
  if (mode === 'dark') return \`@media screen{\${night}}\`;
  return day + \`@media screen and (prefers-color-scheme:dark){\${night}}\`;
}

/** @param {string} css */
export function themeLayer(css) {
  if (!css) return '';
  return \`@layer ssb-theme{\${css}.shell.split-page-shell{max-width:none;padding:0;border:0}.split-page-shell .article.layout-article{max-width:none;padding:0;margin:0}}\`;
}

/** @param {string} template
 * @param {Record<string, string>} slots */
export function fillThemeSlots(template, slots) {
  return template.replace(
    /{{(main|header|footer|before|after|background|title|base)}}/g,
    (_, key) => slots[key],
  );
}
`,_=`{
  "formatVersion": 1,
  "name": "Soundings",
  "description": "An editorial field journal with a reading margin and an ink-on-paper palette.",
  "colors": {
    "day": {
      "paper": "#fffdf7",
      "ink": "#232d3a",
      "accent": "#92422a",
      "background": "#fbf6e9",
      "soft": "#efe7d7",
      "muted": "#505e68",
      "line": "#c3b8a6",
      "border": "#786f61"
    },
    "night": {
      "paper": "#1d2c3a",
      "ink": "#f5ecd9",
      "accent": "#ffb28a",
      "background": "#121e29",
      "soft": "#273948",
      "muted": "#b1c3cd",
      "line": "#425762",
      "border": "#90a7b4"
    }
  }
}
`,v=`# Design a reader theme for Stupid Simple Blogging

## For the site owner

Attach this ZIP to your model and describe the site you want in your own words. For example: **“Make my family recipe blog feel like a box of handwritten recipe cards. I read on my phone while cooking. Give me back an SSB theme ZIP.”** Upload the returned ZIP in **Configuration → Appearance**, select its card and open the preview. Those are all the steps. If you want a revision, send the returned ZIP to the model and describe the change.

## For the model opening this ZIP

Deliver one uploadable ZIP containing the four completed root files. Take a one-sentence request as sufficient direction to design the whole system. Use the owner’s stated priorities; choose the remaining details yourself. Open guide/site-profile.json to see the author’s current layout choices, guide/surface-map.md for the rendering contract, and guide/design-recipes.md for worked examples. The owner can go straight from your answer to SSB’s upload control. Put your instructions and reasoning in the reply. Deliver real files inside the ZIP. Make the theme complete on its first render with system fonts, CSS and embedded HTML artwork. Use external assets only if the owner explicitly supplied them; provide a complete visual fallback. Never make installing a font, creating an account or editing a file a prerequisite for the design.

Every theme has two versions in Appearance. Normal uses theme.html and theme.css. Advanced adds theme.js to exactly that layout. Make the Normal design complete and give Advanced a reader interaction specific to the brief. For example, a recipe site can turn ingredient lists into a cooking checklist, while a portfolio can offer a contact sheet. A brand-new selection starts in Normal. Both versions must read well with JavaScript disabled. Use \`.shell[data-theme-variant="advanced"]\` for styling enhanced controls, and create JS-dependent controls only when they work.

SSB publishes a static HTML document at each public address. One theme can give the homepage the feel of a record sleeve, turn the archive into a newspaper and leave a long article as quiet as a paperback. You control the layout around the content, its typography, colour, imagery, responsive behaviour and optional interactions. SSB supplies the author's actual writing, media, navigation and links on every request, including the first visit with JavaScript off.

Start by reading the four editable files. Together they implement **Soundings**, a working field-journal theme. Its wide article spread reserves a margin for section links. Its archive uses ruled bands, the gallery has captioned plates, and its folder cards have coloured edges. Resize the post from desktop to phone and try a section link with the keyboard. Replace the entire visual idea if the owner's brief calls for it.

## An optional brief for a designer who wants more direction

One sentence works; the prompts below are for people who enjoy art direction. The reference pages contain fictional material that SSB rendered for the kit. To tailor a design to a real site, also supply examples the owner chooses to share. A front page screenshot, a typical long article, one challenging page and a few representative image aspect ratios are more useful than adjectives alone.

Copy and fill in this prompt:

> Design an SSB reader theme called [name] for [people] who come here to [task]. The site mostly contains [content types]. The signature page is [page, slug or homepage]; when someone lands there they should notice [specific content] first. A typical article is [length], and the archive has [density]. Use [type, materials, imagery, colour references] because [reason]. On phones, prioritize [action or content]. Keep [existing identity, navigation, reader controls, languages]. For motion, [one interaction worth enhancing, or none]. My examples and asset paths are [list]. Make a concrete choice wherever I left a detail open.
>
> Read guide/surface-map.md and inspect guide/samples.json before choosing selectors. Use guide/design-recipes.md for construction ideas. Produce complete theme.json, theme.html, theme.css and theme.js. Give the theme distinct day and night palettes. Check both with and without JavaScript. Include all six structural slots. Make the design legible with the script disabled. Use the provided content rather than inventing destinations, logos or quotations. If an asset is missing, make the layout work without it and tell me the exact file I can supply. Return an uploadable ZIP. Tell me which views you actually inspected and any checks you could not run.

## How to divide the work

| File | Design decisions it owns |
| --- | --- |
| theme.json | Name (up to 80 characters), optional description (up to 160) and the two palettes used in the picker and on the site. |
| theme.html | Reading order and arrangement of the generated header, content, footer and optional slots. Add semantic wrappers, asides, disclosures and ordinary links here. A single template serves all ordinary reading pages. |
| theme.css | The visual system, type scale, breakpoints, layout, component states, print treatment and any motion. The base CSS shipped in guide/base.css is the actual reader stylesheet you build on. |
| theme.js | A plain JavaScript function body. Add an enhancement to markup that already works. The starter builds a heading outline with native deep links and updates the current link on browser Back or Forward. An empty file is valid. |
| guide/site-profile.json | A compact description of the current site’s structure: homepage presentation, published content mix, navigation, gallery and layout choices. It contains no authored text or media. |
| guide/preview.html | Double-click to explore Soundings without installing tools. |
| guide/surface-map.md | Placeholder contract, page types, actual CSS selectors, author overrides and boundaries of the engine. |
| guide/design-recipes.md | Worked directions for editorial, gallery, documentation and personal sites, with adaptation and verification notes. |
| guide/samples.json | Complete generated landmarks for eleven fictional pages. Inspect a post, nested folder, gallery item or empty search form before styling it. These are reference inputs; editing them changes only the local sketch. |
| guide/presentation.mjs | The same palette and layout functions SSB uses when rendering. Keep this file beside the local sketch server. |
| guide/preview.mjs | Optional local sketch server. Uses the Node standard library and reads the four files from the extracted ZIP. |

## Design for daylight and night

Set \`colors.day\` and \`colors.night\` in the same theme.json. Give each a distinct mood. Soundings uses parchment and rust in daylight, then deep blue and apricot after dark. Each palette takes six-digit hex colours.

| JSON key | CSS property | Purpose |
| --- | --- | --- |
| paper | --paper | Cards, menus and reading surfaces |
| ink | --ink | Primary text |
| accent | --accent | Links and keyboard focus |
| background | --site-bg | Page behind the content. Defaults to paper. |
| muted | --muted | Dates, captions and supporting text |
| soft | --soft | Code blocks and subtle fills |
| line | --line | Dividers |
| border | --control-border | Form controls. Defaults to accent. |

Supply at least \`paper\`, \`ink\` and \`accent\` for each palette. SSB mixes ink with paper for omitted muted, soft and line colours. Aim for at least 4.5:1 contrast for body text, small links and captions against every surface they touch. Inspect focus outlines against adjacent colours at 3:1 or better.

SSB sets these properties before theme.css. Use \`color: var(--ink)\` and \`background: var(--paper)\` to follow the active palette. Let SSB choose the mode. A second media query or hard-coded colour in theme.css can defeat an owner's Day or Night selection. You can tint extra surfaces with \`color-mix(in srgb, var(--accent) 12%, var(--paper))\`. Use \`currentColor\` for SVG strokes.

## See the result away from SSB

Double-click **guide/preview.html** to browse the worked example offline. Its page, width, colour and theme version controls show how one design responds to different kinds of reading. A designer adapting the files can also run the live sketch server:

1. Extract the ZIP. With Node 18 or newer, run \`node guide/preview.mjs\` in the extracted directory. Open a printed address in a browser. The server uses a free local port. To pick a port, append its number to the command.
2. Edit the root theme files and refresh. The server reads your latest palettes, HTML, CSS and JS on each request. Try the post at \`/blog/tide-tables/\`, a folder at \`/walks/\` and the item at \`/gallery/items/tides/\`. Append \`?mode=light\` or \`?mode=dark\` to pin a palette. Try \`?mode=dark&variant=advanced\` to run theme.js at night. Follow the article outline, resize the window, switch off JavaScript and inspect print preview.
3. The sketch includes SSB's static markup, base stylesheet and the theme lifecycle arguments. SSB's own search enhancement, media controls, authenticated Local/Live switch, user assets and fixed-header measurement run in the real site. Check those, plus deployment under a path prefix, in SSB. With no Node available, the JSON samples are still readable and the **Configuration → Appearance → Preview** drawer runs the theme.

## Ship a theme

Keep the four theme files together at the root of a ZIP, or together inside one enclosing folder. The supplied README and guide can travel back with them. Each theme source can be up to 200 KB; the ZIP limit is 1 MB. Include fonts and images through the site's asset library as described in the surface map. SSB validates the manifest, HTML slots, CSS and JavaScript syntax before it creates a card. A successful import checks the file contract; inspect the actual design in the drawer.

**formatVersion** is the ZIP reader's contract. Keep it at 1. Older ZIPs that call this field **version** are still readable. SSB identifies an installed theme by its trimmed, case-insensitive name. Re-upload “Soundings” to update that card. To keep two designs side by side, give the second one a distinct name, such as “Soundings at Night”. Save copies of the ZIP if you need a revision history.

Choose **Upload theme ZIP**, select its card and open **Preview**. Publish when the result is ready for readers.
`,y=`# SSB's public design surface

## The document you inherit

The static document has an HTML element with the article's language and direction, a document head, a skip link to #main, and a div.shell. Your template fills that shell. SSB writes the title, canonical URL, social metadata, structured data and discovery files separately. Editing the theme does not change route definitions, which posts are published, gallery membership, menu destinations, SEO settings or the admin interface. Change those in Configuration or Content. Generic theme code can therefore travel between sites with different names, URLs and content.

The HTML file is a fragment. Structural placeholders are inserted as pre-rendered HTML. Write each of these exact spellings **once in a visible text position**. An occurrence inside an HTML comment also counts toward the duplicate check. Place the placeholders between elements, never inside attributes.

| Slot | Contents and placement |
| --- | --- |
| {{header}} | header.site-header with the linked .wordmark, an optional .mark and optional nav.site-nav. Put the slot directly in the shell to retain SSB's fixed-header positioning. |
| {{before}} | Optional aside.custom-before holding the author's enabled “before content” HTML. Place it before the main reading block. With no customization the slot is empty. |
| {{main}} | The complete main#main landmark, including the relevant article or listing. Supply wrappers outside it. The skip link must still land on this exact id. |
| {{after}} | Optional aside.custom-after. A site owner may put related information here. Let an empty slot collapse naturally. |
| {{footer}} | Optional footer.site-footer. A simple footer contains text and links; a builder footer contains .footer-grid. Keep it directly in the shell for fixed-footer support. |
| {{background}} | Optional background widget and data for an authored canvas. Plain colours and gradients come through CSS. Place the slot outside clipping, transformed or hidden containers. |

Two optional substitutions can repeat. **{{title}}** inserts escaped site-name text, including on an individual post. The post's title is already inside main. **{{base}}** inserts the deployment prefix with a trailing slash, e.g. / or /notebook/. There are no loops, conditionals or post-data expressions in the template. Designs that need a custom homepage hero or entirely different content can use an authored page as the homepage, then target its shell in CSS.

Write scripts and styles in the JS and CSS files. HTML validation excludes script, style, html, head, body, main, base, iframe, object, embed and template elements, inline event handlers and script URLs in the fragment. Native details/summary, semantic wrappers, SVG ornament and links are useful building blocks. Give purely decorative graphics aria-hidden="true". Authored full HTML pages and interactive snippets have their own frames and editing workflows.

## Choose the correct page

Use the attributes on the same .shell element. These describe the resolved page even under a repository prefix or renamed built-in routes.

| Selector | What exists there |
| --- | --- |
| .shell[data-home] | The actual homepage. Combine with a kind to distinguish an article-like homepage, the post index or an empty site. |
| [data-page-kind="archive"] | Home post index or blog archive, including pagination. .intro, .section-heading, .post-list, .post-card, time, h2 > a, .tags and .pagination. Optional copy and dates can be absent. |
| [data-page-kind="post"] | .article, h1, optional .dek, .article-meta, .cover, the .prose reading body and optional tags. .back-link is the author's configured return destination. |
| [data-page-kind="page"] | Ordinary pages and folder index pages. data-page-slug is the logical slug (e.g. walks/jetty), and data-page-format is markdown, layout, html or pdf. Published posts also expose their slug. |
| [data-page-kind="tags"], [data-page-kind="tag"] | All topics in .topic-list, or a single topic with an archive list and pagination. Use the rendered links to respect renames and disabled routes. |
| [data-page-kind="gallery"] | #gallery, .gallery-types, .gallery-tags, .gallery-toolbar, .gallery-grid and figure.gallery-item. Type/tag browsing has real links. data-gallery-view on #gallery is grid, list or carousel. A carousel starts with readable static items. |
| [data-page-kind="gallery-item"] | article.gallery-detail has the media, optional transcript and tags, and .media-usage with links back to writing that uses the item. Figure titles and usage links serve different purposes. |
| [data-page-kind="search"] | .visitor-search holds enhanced search. #browse and .browse-index contain the static paginated index. A hidden form is revealed by SSB when search is ready. |
| [data-page-kind="empty"], [data-page-kind="redirect"], [data-page-kind="not-found"] | Empty site notice, a real link to a redirect destination, or a missing-page explanation. Keep short pages legible without relying on the presence of an article or a footer. |

A standalone multicolumn page uses .shell.split-page-shell. SSB preserves its author-controlled columns and omits the theme HTML wrapper. Theme CSS still applies and Advanced can also run theme.js; scope ordinary spread rules to the right surface and test for your elements before using them. A full HTML or PDF page uses .html-page-shell, with .document-reading outside the embedded document and optional header/footer. Outer CSS can style the reading copy, .html-page-frame or .pdf-page-frame box. The document inside has its own styling boundary.

## Selectors to use inside a page

| Feature | Useful targets and behaviour to preserve |
| --- | --- |
| Navigation | .site-nav a[aria-current="page"], details.menu-group > summary and .menu-children. Authors can give individual links or groups a class or id. Target an agreed class for a special treatment. Keep native disclosure on keyboards and touch. |
| Writing | .article .prose, blockquote, pre > code, tables, lists and heading permalink .section-link. Preserve IDs, link targets and the focusable permalink. Inline font choices use [data-ssb-font]. |
| Page builder | .page-layout-row owns --layout-columns; .page-layout-column holds author-selected widths. [data-pinned] belongs to the standalone layout. Restyle spacing or rules without imposing a universal column count. |
| HTML snippets | .html-snippet wraps authored fragment content. .interactive-snippet contains .snippet-reading and details.snippet-interactive. Preserve its accessible reading alternative and activation controls. |
| Single image or gallery in writing | .media-collection, .collection-items, figure.collection-item, .media-image, figcaption. .media-access is conditional on the author's original-download choice. Preserve intrinsic sizes, alt text, native video controls and captions. Keep your adornments out of the overlay's corner. |
| Folder or docs index | nav.folder-index[data-folder="walks"][data-layout="grid"] or [data-layout="list"]. .folder-index-items contains .folder-index-item with data-kind="folder" or "page", .folder-index-link and optional .folder-index-description. .folder-index-empty is its own state. .page-breadcrumbs supplies the trail. A folder landing page can also contain ordinary authored content. |
| Footer builder | .site-footer-grid .footer-grid, .footer-block, [data-footer-id], .footer-text, .footer-image. Honour the blocks' chosen coordinates, alignment and responsive fallback. |
| Previous/next and optional controls | .pagination a[rel="prev"], .pagination a[rel="next"], .gallery-views [aria-pressed="true"]. An edge of a collection can have just one link. Preserve [hidden], [disabled], focus indicators and .sr-only text. |

## Paint, assets and overrides

Ordinary CSS declarations cascade through SSB base → theme → configured background → configured typography → unlayered author Custom Code. SSB wraps theme.css in the theme layer. Start with :root variables --ink, --muted, --accent, --paper, --site-bg, --soft, --line, --control-border and --serif. Set the inherited color and font-family as well for a cohesive surface. For heading typography use var(--serif) when the global font picker should control it. Keep the shell transparent where the global or per-page background should show through. A background on an opaque full-width wrapper can cover the configured canvas even when the cascade works. Avoid !important in a theme; important declarations reverse layer order.

Upload editorial images through Media. Upload fonts or attachments through Other files. Use the actual site-root path SSB gives you. For example, if /files/harbour.woff2 exists, use @font-face with src: url("/files/harbour.woff2") format("woff2") and font-display: swap. Provide a system fallback for missing files. CSS url() paths starting with / receive the deployment prefix. HTTPS URLs are supported; CSS @import and relative URLs such as ../fonts/book.woff2 are rejected. For an ordinary static template attribute (href, src, poster or action), SSB prefixes a site-root path once. In JavaScript build your own asset URL from base + 'files/harbour.woff2'. Avoid hard-coded /blog/, /gallery/ and filenames you guessed. Prefer the generated navigation or a URL explicitly supplied by the owner. Built-in route renaming and prefixing a literal asset path solve different problems.

## Reader colours

The shell's \`data-color-mode\` is the owner's preference. The values are \`auto\` (follow the browser), \`light\` (Day) or \`dark\` (Night). Both theme versions get matching CSS variables from theme.json, including when scripts are disabled. For an interactive illustration read the computed variables from the shell, so a pinned choice wins. In auto mode redraw on a \`prefers-color-scheme\` change. Use the supplied abort signal for the listener.

## The JavaScript contract

Normal uses the same HTML and CSS as Advanced. In Advanced, theme.js is a strict, synchronous function body. SSB supplies (root, signal, base), in that order. No export, imports, top-level await or manual bootstrapping is required. root is the mounted .shell; inspect root.dataset.pageKind and query inside it. base is a string like '/journal/'. The HTML exists before your code runs; media dimensions may still change. Custom Code JavaScript runs after the theme. Both sources can act on the resulting DOM.

Switching Local/Live can replace the shell without reloading. signal aborts when its shell is removed or on pagehide. Pass { signal } to addEventListener, disconnect observers, clear timers and cancel queued frames on abort. Example for an optional visual accent:

    const marker = root.querySelector('.my-marker');
    if (marker && 'IntersectionObserver' in window) {
      const observer = new IntersectionObserver(([entry]) => {
        marker.classList.toggle('in-view', entry.isIntersecting);
      });
      observer.observe(marker);
      signal.addEventListener('abort', () => observer.disconnect(), { once: true });
    }

The Appearance preview uses an opaque frame. Storage, the parent editor, external requests and permissions are poor dependencies for reader features. Public themes run in the reading document. Keep private tokens, API keys and analytics credentials out of these files. SSB emits the reading text, links and metadata statically; let search engines and assistive technology see the same content a reader gets before scripts run.
`,b=`# From a one-line wish to a distinctive site

The owner should be able to say what they love and hand back the result. Treat the brief as a design problem. Pick three recognizable decisions you can see on a phone screenshot in greyscale, such as an archive's composition, the headline silhouette and the rhythm between sections. Then choose colour. Let the authored words and photographs supply the subject matter.

## “My grandmother's recipe box, but I cook with one hand”

Make the folder landing page a set of tabbed recipe cards. Give just the existing folder links a top rule, vary its shape for folders and individual recipes, and let long dish names wrap. On the recipe itself, pull the ingredients and instructions apart typographically using real headings and lists. A 19–21 px reading size and generous line-height help when the phone is lying on a counter. A script can add checkboxes to explicitly identified ingredient lists; the actual ingredients and quantities must already be readable. Do not assume every unordered list contains ingredients. If the content has no suitable marker, leave lists alone or ask the owner to put the ingredient block in a named wrapper.

    .folder-index[data-folder="recipes"] .folder-index-items {
      display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 15rem), 1fr));
      gap: 1rem; padding: 0; list-style: none;
    }
    .folder-index[data-folder="recipes"] .folder-index-item {
      background: var(--paper); padding: 1rem; border-block-start: .3rem solid var(--accent);
    }
    .folder-index [data-kind="folder"] .folder-index-link { font-weight: 700; }

Use the site's real folder slug if the owner supplied it. For a portable design use .folder-index alone. A long recipe, a folder with no children and a page containing an ordinary shopping list should all read well.

## “A photo exhibition with a quiet catalogue”

Use a wide gallery with varied negative space. Let the individual item page offer a generous image, a small caption, transcript if present and the existing “Appears in” section. An artist shouldn't have to crop a portrait into a landscape for either view. Give grid-only styling to the grid selector; leave the author's list and carousel modes available.

    #gallery[data-gallery-view="grid"] .gallery-grid {
      grid-template-columns: repeat(auto-fit, minmax(min(100%, 18rem), 1fr));
      align-items: start; gap: clamp(1rem, 4vw, 3rem);
    }
    .gallery-detail .media-image img { width: 100%; height: auto; object-fit: contain; }
    .gallery-detail .media-usage { border-block-start: 1px solid var(--line); }

Try an image with no caption, a three-line title, one video and an item used in several posts. Keep colour out of the image itself. Don't place exhibition numbering over the original-download button or make a thumbnail the only route to its item page.

## “A little newspaper with a loud front page”

Use a double masthead rule, an oversized first headline and a dense, readable back catalogue. Style the first archive card the engine actually emits. This automatically follows pagination and the author's newest post. To give only the homepage this treatment, combine data-home and data-page-kind.

    .shell[data-home][data-page-kind="archive"] .post-card:first-child h2 {
      font-size: clamp(2.3rem, 6vw, 5.5rem); line-height: 1.04;
    }
    @media (min-width: 54rem) {
      [data-page-kind="archive"] .post-list { display: grid; grid-template-columns: repeat(2, minmax(0,1fr)); }
      [data-page-kind="archive"] .post-card { display: block; padding: 1.5rem; }
      [data-page-kind="archive"] .post-card:first-child { grid-column: 1 / -1; }
    }

If the homepage is an authored page, design that page's hero separately. Check how a seven-word headline, a missing description and a single post change the composition. For an underground gig poster variation, trade the hairline for a heavy border, a condensed title and saturated spot colour; keep the same link structure and a quieter article measure.

## “A pocket manual with chapter tabs and a reading margin”

Style .page-breadcrumbs as a compact trail and .folder-index as the chapter list. On wide screens use the spare measure alongside a long article for optional tools. On phones return the tools to DOM order. The provided theme.html and theme.js work together: the template holds the nav, JavaScript adds links only when real headings have existing IDs. The body remains printable without the outline. Never generate an empty link from disabled copy or guess a target by slugifying its title again.

For a multilingual manual, use logical properties (margin-inline-start, border-inline-end), set lang on added labels or use the owner's language, and let code samples scroll horizontally. Try an RTL page, a very long breadcrumb and a one-heading chapter. Verify that keyboard focus follows a sensible sequence through the header, article and tools.

## “My landing page should feel like a record sleeve”

Ask what actually belongs on the cover: the owner's existing portrait, a short introduction, a press photo or just type. Use .shell[data-home] and the real page's content. A grid with one constrained biography column and one generous image column can be built in the page builder; the theme can give that page unique type and colour without applying cover-page proportions to every article.

    .shell[data-home][data-page-kind="page"] .dek { font-size: clamp(1.25rem, 3vw, 2.75rem); }
    .shell[data-page-slug="about"] .prose img { border-radius: .25rem; }

A standalone page already owns its scroll and column ratios. Keep its content in author order when it stacks. If no portrait was supplied, make a type-led cover that is complete on its own, and tell the owner where a later portrait will fit.

## Make original artwork without another upload

A model can draw an original motif directly in the HTML template. Imagine a tide diagram for a field journal, a stitched rule for a family archive or a sheet-music stave for a composer. Derive its colour from the theme, let it shrink with the screen and reserve its space on the first render. This tiny tidal mark can sit between the header and the spread:

    <svg class="tide-mark" viewBox="0 0 160 24" width="160" height="24" fill="none"
         stroke="currentColor" stroke-width="2" aria-hidden="true" focusable="false">
      <path d="M0 16 Q20 0 40 12 T80 12 T120 12 T160 12" />
      <path d="M0 20 Q24 8 48 17 T96 17 T144 17" opacity=".55" />
    </svg>

    .tide-mark { display: block; max-width: 100%; color: var(--accent); }
    .shell:not([data-home]) .tide-mark { display: none; }

For a printmaker's site, a repeating-linear-gradient on the border of a figure can suggest a registration grid. Keep the texture off the text. For a planetarium, paint a static sky first with radial gradients, then optionally animate a few points while reduced motion is off. Keep ornamental media outside the reading order. An image that explains the subject belongs in authored content with its own description. These approaches all travel inside the four theme files.

## Before handing back the ZIP

- Open an archive, an article and the owner's priority surface. A reader should be able to tell which page they are on without consulting its address. Check the longest actual headline or an intentionally long sample.
- Read the same article at a narrow phone width and at 200% zoom. Follow the skip link and the complete menu using the keyboard. Make sure the active link and focus ring remain visible on every surface.
- Check Day, Night and Follow browser in the sketchbook. Change the browser setting while reading. Check captions, time stamps, links, selected controls, keyboard focus and inline illustrations against both palettes.
- Disable theme JavaScript. Verify that reading, primary navigation, folder indexes and links to gallery items still work. In SSB, also check with the browser's JavaScript disabled. Keep essential words out of CSS-generated content.
- Print an article. Check that the title, prose, images, captions and links fit; optional controls can drop away. For animation, test reduced motion and avoid moving a large block of text on first paint.
- Use the owner's actual background, site font, footer and gallery choices where available. Keep HTML data attributes and IDs used by engine controls. Test colour contrast on the actual background behind text, including buttons, tags and focus outlines.
- Reopen the final ZIP. Check that theme.json parses as JSON, all four source files exist and the HTML contains exactly one visible instance of each structural slot. Leave CSS and JavaScript as plain text. Deliver the ZIP itself, with a short note naming any actual external asset the owner needs.
`,x=`<!doctype html>
<html lang="en">
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Theme sketchbook · SSB</title>
<style>
  *{box-sizing:border-box}body{margin:0;background:#eaece5;color:#1e302a;font:1rem/1.5 system-ui,sans-serif}
  header{max-width:90rem;margin:auto;padding:1rem clamp(1rem,3vw,3rem)}h1{font:normal clamp(1.6rem,3vw,2.2rem)/1.2 Georgia,serif;margin:0 0 .8rem}
  .tools{display:flex;gap:.7rem 1.25rem;align-items:end;flex-wrap:wrap}.field{display:grid;gap:.2rem;font-size:.85rem}
  select{background:#fffef9;color:inherit;border:1px solid #66766a;padding:.5rem .8rem;border-radius:.35rem;font:inherit}

  :focus-visible{outline:3px solid #005c4d;outline-offset:3px}
  #status{margin:.65rem 0 0;font-size:.85rem}iframe{display:block;width:100%;height:72vh;min-height:24rem;border:1px solid #89988a;margin:auto;background:white}
  @media(max-width:36rem){header{padding:.75rem}.tools{gap:.5rem}iframe{height:64vh}}
</style>
<header><h1>Theme sketchbook</h1>
<div class="tools">
<label class="field">Example page<select id="route"></select></label>
<label class="field">Width<select id="size"><option value="100%">Full width</option><option value="768px">Tablet · 768 px</option><option value="390px">Phone · 390 px</option><option value="320px">Narrow · 320 px</option></select></label>
<label class="field">Reader colours<select id="mode"><option value="auto">Follow browser</option><option value="light">Day</option><option value="dark">Night</option></select></label>
<label class="field">Theme version<select id="variant"><option value="normal">Normal</option><option value="advanced">Advanced</option></select></label>

</div><p id="status" role="status">Soundings · fictional sample content. Try your returned ZIP in SSB’s Appearance preview.</p>
</header>
<iframe title="Sample reader page" sandbox="allow-scripts"></iframe>
<script type="application/json" id="kit-data">@@KIT_DATA@@<\/script>
<script>
  const mode = document.getElementById('mode');
  const kit = JSON.parse(document.getElementById('kit-data').textContent);
  const frame = document.querySelector('iframe'), route = document.getElementById('route');
  const variant = document.getElementById('variant'), status = document.getElementById('status');
  const names = {'/':'Home · archive','/blog/tide-tables/':'Post · tide tables','/walks/':'Folder index','/walks/jetty/':'Page · a short walk','/lookout/':'Standalone split page','/tags/':'All topics','/tags/coast/':'Topic archive','/gallery/':'Gallery','/gallery/items/tides/':'Gallery item','/search/':'Search and browse','/404/':'Missing page'};
  for (const path of Object.keys(kit.pages)) route.add(new Option(names[path] || path, path));
  route.value = '/blog/tide-tables/';
  const escape = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[char]);
  // Keep the containing sketchbook outside the theme's origin. Everything the
  // preview needs is embedded; native links within a page retain their targets.
  function openSampleLinks() {
    document.addEventListener('click', event => {
      const link = event.target instanceof Element && event.target.closest('a[href^="/"]');
      if (!link) return;
      event.preventDefault();
      parent.postMessage({ sketchPath: link.getAttribute('href') }, '*');
    });
  }
  function draw() {
    const page = kit.pages[route.value];
    const attrs = Object.entries({ ...page.attributes, 'data-theme':'custom', 'data-color-mode':mode.value, 'data-theme-variant':variant.value }).map(([key, value]) => key + '="' + escape(value) + '"').join(' ');
    const style = (kit.css + '\\n' + kit.styles[mode.value]).replace(/<\\/style/gi, '<\\\\/style');
    const js = '(function(root,signal,base){\\n"use strict";\\n' + kit.js + '\\n})(document.querySelector(".shell"),controller.signal,"/");';
    const lifecycle = 'const controller = new AbortController(); window.addEventListener("pagehide", () => controller.abort(), { once: true });';
    const script = [kit.fragments, '(' + openSampleLinks.toString() + ')();', lifecycle, variant.value === 'advanced' ? js : '']
      .join('\\n').replace(/<\\/script/gi, '<\\\\/script');
    const policy = "default-src 'none'; img-src data:; style-src 'unsafe-inline'; script-src 'unsafe-inline'; form-action 'none'; base-uri 'none'";
    frame.srcdoc = '<!doctype html><html lang="'+escape(page.language)+'" dir="'+escape(page.direction)+'"><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="'+policy+'"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+escape(page.title)+'</title><style>'+style+'</style></head><body><a class="skip-link" href="#main">Skip to content</a><div '+attrs+'>'+page.body+'</div><script>'+script+'<\\/script></body></html>';
  }
  window.addEventListener('message', event => {
    if(event.source !== frame.contentWindow || typeof event.data?.sketchPath !== 'string') return;
    const path = event.data.sketchPath.split('#')[0];
    if(Object.hasOwn(kit.pages, path)) { route.value = path; draw(); }
    else status.textContent = 'This link leads outside the sample pages. Use the page picker to keep exploring.';
  });
  route.addEventListener('change', draw);
  mode.addEventListener('change', draw);
  variant.addEventListener('change', draw);
  document.getElementById('size').addEventListener('change', event => { frame.style.maxWidth = event.target.value; });
  draw();
<\/script>
</html>
`,S=`// Run with Node 18+ from anywhere: node guide/preview.mjs
// A loopback-only sketchbook for the four theme files. No npm install or build.
// The path table contains real SSB-generated HTML for an invented site.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';

const { paletteCss, themeLayer, fillThemeSlots } = await import(new URL('presentation.mjs', import.meta.url).href);
const read = path => readFile(new URL(path, import.meta.url), 'utf8');
const pages = JSON.parse(await read('samples.json'));
const escape = value => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
const server = createServer(async (request, response) => {
  const send = (type, text, code = 200) => {
    response.writeHead(code, { 'Content-Type': type + '; charset=utf-8', 'Cache-Control': 'no-store' });
    response.end(text);
  };
  try {
    const url = new URL(request.url, 'http://localhost');
    const requested = url.searchParams.get('mode');
    const mode = ['light', 'dark'].includes(requested) ? requested : 'auto';
    const path = url.pathname, advanced = url.searchParams.get('variant') === 'advanced';
    if (path === '/kit-base.css') return send('text/css', await read('base.css'));
    if (path === '/kit-theme.css') {
      const { colors } = JSON.parse(await read('../theme.json'));
      const palette = colors?.day && colors?.night ? paletteCss(colors, mode) : '';
      return send('text/css', themeLayer(palette + await read('../theme.css')));
    }
    if (path === '/kit-theme.js') {
      const js = await read('../theme.js');
      return send('text/javascript', 'const controller = new AbortController();\\nwindow.addEventListener("pagehide", () => controller.abort(), { once: true });\\n(function(root,signal,base){\\n"use strict";\\n' + js + '\\n})(document.querySelector(".shell"),controller.signal,"/");');
    }
    const page = Object.hasOwn(pages, path) ? pages[path] : pages['/404/'];
    const template = page.attributes.class.includes('split-page-shell') ? '' : await read('../theme.html');
    const slots = { ...page.parts, base: '/', title: escape(page.siteTitle) };
    const body = template.trim() ? fillThemeSlots(template, slots) : Object.values(page.parts).join('');
    const attrs = Object.entries({ ...page.attributes, 'data-theme': 'custom', 'data-color-mode': mode, 'data-theme-variant': advanced ? 'advanced' : 'normal' }).map(([key, value]) => key + '="' + escape(value) + '"').join(' ');
    send('text/html', '<!doctype html><html lang="' + escape(page.language) + '" dir="' + escape(page.direction) + '"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>' + escape(page.title) + '</title><link rel="stylesheet" href="/kit-base.css"><link rel="stylesheet" href="/kit-theme.css?mode=' + mode + '"></head><body><a class="skip-link" href="#main">Skip to content</a><div ' + attrs + '>' + body + '</div>' + (advanced ? '<script type="module" src="/kit-theme.js"><\/script>' : '') + '</body></html>', page === pages['/404/'] ? 404 : 200);
  } catch (error) {
    send('text/plain', error.message, 500);
  }
});
server.listen(Number(process.argv[2] ?? 0), '127.0.0.1', () => {
  const origin = 'http://127.0.0.1:' + server.address().port;
  console.log('Edit the theme files, then refresh. Stop with Ctrl+C.');
  for (const path of Object.keys(pages)) console.log(origin + path);
});
`,C=`// An anchor in a srcdoc iframe resolves relative to the containing page. Keep
// heading links and the skip link in the preview's own document and history.
document.addEventListener('click', (event) => {
  if (
    event.defaultPrevented ||
    event.button !== 0 ||
    event.ctrlKey ||
    event.metaKey ||
    event.shiftKey ||
    event.altKey
  )
    return;
  const link = event.target instanceof Element && event.target.closest('a[href^="#"]');
  if (!link || link.hasAttribute('download') || (link.target && link.target !== '_self')) return;
  const hash = link.getAttribute('href');
  if (!hash || hash === '#') return;
  event.preventDefault();
  if (location.hash !== hash) {
    location.hash = hash;
    return;
  }
  try {
    document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView();
  } catch {
    /* A malformed authored fragment has no matching element. */
  }
});
`,w=`Soundings Journal`,T={kind:`posts`,path:`src/content/posts/tide-tables.md`,data:{title:`How to read a tide table`,slug:`tide-tables`,description:`A pocket guide to a changing shoreline.`,tags:[`coast`],date:`2025-04-18`,draft:!1},body:`A folded notebook is enough for a morning by the water.

## Read the marks

Start with the height above the harbour datum.

> The numbers describe the water, not the weather.

## Find a crossing

| Place | Depth |
| --- | --- |
| North jetty | 2.3 m |
| South steps | 0.8 m |

![A sketch of two tidal curves](/media/tide-study.png)

## Leave a record

Date each observation and [keep it with your walks](/walks/).`},E={kind:`pages`,path:`src/content/pages/walks/jetty.md`,data:{title:`The north jetty`,slug:`walks/jetty`,description:`A short walk at low tide.`,draft:!1},body:`Follow the open path along the sea wall.

## Arrival

Start at the harbour.

## Return

Follow the same path back.`},D={kind:`pages`,path:`src/content/pages/lookout.md`,data:{title:`The lookout`,slug:`lookout`,description:`A field station above the harbour.`,format:`layout`,draft:!1},body:r({version:3,presentation:{kind:`split`},rows:[{id:`spread`,columns:[{id:`station`,width:2,pinned:!0,body:`# The lookout

A field station above the harbour.`},{id:`view`,width:3,body:`## From the balcony

Follow the channels to the incoming tide.`}]}]})},O={revision:``,tree:``,paths:new Set,hosting:{mode:`configured`},settings:{title:w,description:`An illustrated coastal notebook.`,author:`Mira Lane`,social:[],navigation:[{label:`Journal`,href:`/`},{label:`Walks`,href:`/walks/`},{label:`Gallery`,href:`/gallery/`},{label:`Search`,href:`/search/`}],pageFolders:[`walks`],branding:{showLogo:!1}},entries:[T,E,D],customizations:{version:1,items:[]},media:{version:1,items:[{id:`tides`,type:`image`,source:`/media/tide-study.png`,alt:`Two overlapping tidal curves`,title:`Tide study`,caption:`Two tidal cycles at the north jetty.`,transcript:``,tags:[`coast`],published:!0,gallery:!0}]}},k=new Map([[`/media/tide-study.png`,`data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20640%20320%22%3E%3Crect%20width%3D%22640%22%20height%3D%22320%22%20fill%3D%22%23efe7d7%22%2F%3E%3Cg%20fill%3D%22none%22%20stroke-width%3D%228%22%3E%3Cpath%20stroke%3D%22%23286274%22%20d%3D%22M0%20195Q80%2020%20160%20160T320%20160T480%20160T640%20160%22%2F%3E%3Cpath%20stroke%3D%22%2392422a%22%20d%3D%22M0%20200Q100%2070%20200%20175T400%20175T600%20175T800%20175%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E`]]),A=[`/`,`/blog/tide-tables/`,`/walks/`,`/walks/jetty/`,`/lookout/`,`/tags/`,`/tags/coast/`,`/gallery/`,`/gallery/items/tides/`,`/search/`,`/404/`];function j(){return Object.fromEntries(A.map(e=>{let t=c(O,e,`/`,{assets:k}),[n]=o(t.html).childNodes,r={header:``,before:``,main:``,after:``,footer:``,background:``};for(let e of n.childNodes)`tagName`in e&&e.tagName in r&&(r[e.tagName]=i(e));return[e,{siteTitle:w,title:t.title,language:t.language,direction:t.direction,attributes:Object.fromEntries(n.attrs.map(e=>[e.name,e.value])),parts:r}]}))}var M={"theme.html":m,"theme.js":h,"theme.css":p};function N(e){let r=e?.settings??{},i=n(r),a=e?.entries.filter(e=>!e.data.draft&&!e.data.trashed)??[],o=r.homepage,s=o?.mode===`page`?a.find(e=>e.kind===`pages`&&e.data.slug===o.slug):void 0,c=s?.kind===`pages`?s.data.format??`markdown`:o?.mode===`page`?`page`:`archive`;if(s?.kind===`pages`&&s.data.format===`layout`)try{t(s.body).presentation&&(c=`standalone split`)}catch{}return{colorMode:r.theme?.mode??`auto`,homepage:r.homepage?.mode??`blog`,homepagePresentation:c,publishedPostCount:a.filter(e=>e.kind===`posts`).length,publishedPageFormats:[...new Set(a.flatMap(e=>e.kind===`pages`?[e.data.format??`markdown`]:[]))],navigation:r.navigation?.some(e=>e.children?.length)?`nested`:`flat`,fixedHeader:r.layout?.fixedHeader??!1,fixedFooter:r.layout?.fixedFooter??!1,footerMode:r.footer?.mode??`simple`,showLogo:r.branding?.showLogo!==!1,galleryView:i.view,readerCanSwitchGalleryViews:i.allowViewSwitch,hasPageFolders:!!r.pageFolders?.length,siteFontOverride:!!(r.font&&r.font!=="default"),backgroundType:r.background?.type??`default`,language:r.language??`en`,direction:r.direction??`auto`}}function P(t){let n=j(),r={"theme.json":_,...M},{formatVersion:i,...o}=JSON.parse(_),c={...a.parse(o),html:m,css:p,js:h},w=Object.fromEntries([void 0,...e].map(e=>[e??`auto`,s({id:`custom`,variant:`normal`,custom:c,mode:e},`/`,new Map).css])),T=Object.fromEntries(Object.entries(n).map(([e,t])=>{let{parts:n,siteTitle:r,...i}=t,a=t.attributes.class.includes(`split-page-shell`)?``:m;return[e,{...i,body:l(a,n,r,`/`)}]})),E=JSON.stringify({pages:T,css:f,styles:w,js:h,fragments:C}).replace(/</g,`\\u003c`),D={...r,"README.md":v,"guide/surface-map.md":y,"guide/design-recipes.md":b,"guide/site-profile.json":JSON.stringify(N(t),null,2),"guide/samples.json":JSON.stringify(n,null,2),"guide/base.css":f,"guide/preview.html":x.replace(`@@KIT_DATA@@`,()=>E),"guide/preview.mjs":S,"guide/presentation.mjs":g};return d(Object.fromEntries(Object.entries(D).map(([e,t])=>[e,u(t)])))}export{P as starterThemeZip};