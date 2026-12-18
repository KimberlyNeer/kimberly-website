# Kimberly Neer — Personal Website

A fast, accessible personal website built with plain HTML, CSS and JavaScript, hosted free on GitHub Pages. No frameworks, databases, build tools or paid services.

## How the site is organized

```
kimberly-website/
├── index.html            Home
├── approach.html         How I diagnose, design, build and measure
├── work.html             All case studies (with filters)
├── case-study.html       Template for every case study
├── insights.html         All articles (with filters)
├── article.html          Template for every article
├── about.html            About
├── contact.html          Contact
├── 404.html              "Page not found"
│
├── content/              ← THE WORDS. Edit these to change the site.
│   ├── site-content.js   Home, Approach, About, Contact copy + email/LinkedIn
│   ├── case-studies.js   Every case study
│   └── articles.js       Every article
│
├── css/styles.css        ← THE LOOK. Colors and fonts are at the top.
├── js/site.js            ← THE ENGINE. Builds pages from the content files.
├── templates/            Copy-and-paste starters for new case studies and articles
├── assets/               Favicon, sharing image, photos (assets/images/)
├── sitemap.xml, robots.txt, .nojekyll
```

Content, styling and functionality are fully separate: you can rewrite every word without touching design or code.

## Common updates

**Change text anywhere** → edit `content/site-content.js`.

**Add your email and LinkedIn** → near the top of `content/site-content.js`.

**Add your photo** → save it as `assets/images/kimberly.jpg` (portrait, about 960×1200px), then set `photo: "assets/images/kimberly.jpg"` in `content/site-content.js`.

**Add a case study** → copy the block in `templates/new-case-study.js`, paste it at the top of the list in `content/case-studies.js`, fill it in. It appears on the Work page automatically at `case-study.html?id=your-slug`.

**Add an article** → same idea with `templates/new-article.js` and `content/articles.js`.

**Hide drafts** → set `showDrafts: false` in `content/site-content.js`. Anything marked `draft: true` disappears.

**After adding a case study or article**, add its address to `sitemap.xml` so search engines find it.

### Formatting inside text
- `**bold**` → **bold**
- `*italic*` → *italic*
- `[link text](https://example.com)` → a link

### Body blocks for case studies and articles
| Write this | You get |
|---|---|
| `"A sentence."` | A paragraph |
| `{ h2: "Heading" }` | Section heading |
| `{ h3: "Subheading" }` | Smaller heading |
| `{ list: ["a", "b"] }` | Bullet list |
| `{ numbered: ["a", "b"] }` | Numbered list |
| `{ quote: "Text", by: "Name" }` | Pull quote |
| `{ callout: "Text" }` | Highlighted "Key insight" box |
| `{ metrics: [{ value: "+40%", label: "Win rate" }] }` | Row of result numbers |
| `{ image: "assets/images/chart.png", alt: "Describe it", caption: "Optional" }` | Image |

## Publishing on GitHub Pages (one time)

1. On github.com, create a new **public** repository named `kimberly-website`.
2. Upload everything inside this folder (Add file → Upload files), then commit.
3. Go to **Settings → Pages**. Under "Build and deployment", choose **Deploy from a branch**, branch **main**, folder **/ (root)**, then Save.
4. After a minute or two the site is live at `https://YOUR-USERNAME.github.io/kimberly-website/`.
5. Replace `YOUR-GITHUB-USERNAME` in `sitemap.xml` and `robots.txt` with your username.

Updating later: edit a file on github.com (pencil icon) and commit; the site refreshes within a minute or two.

**Custom domain (optional):** Settings → Pages → Custom domain. The domain itself is purchased from a registrar; GitHub Pages hosting stays free.

## Previewing on your computer
Double-click `index.html` to open it in a browser. Everything works locally, no server needed.

## Brand
| Color | Hex | Use |
|---|---|---|
| Charcoal grey | `#30363D` | Text, buttons, footer |
| Medium grey | `#818A94` | Decorative details and numerals |
| Light grey | `#E8ECF0` | Dividers, quiet backgrounds |
| Baby blue | `#B5D8F2` | Washes, gradients, highlights |
| Aqua | `#64D8D2` | Accents, rules, emphasis |
| Off-white | `#F8FAFC` | Page background |
| White | `#FFFFFF` | Cards and panels |

Two darker shades are derived for small text so it stays readable (WCAG AA): `#5A636D` (grey text) and `#167A75` (aqua links).

Fonts: **Newsreader** (editorial serif headlines) and **Manrope** (clean sans-serif body), loaded free from Google Fonts.

## Accessibility, speed and search
- Semantic HTML, skip link, keyboard-friendly menu, visible focus states, reduced-motion support, AA contrast.
- No frameworks; one stylesheet and one small script. Fonts load with `display=swap`.
- Page titles, descriptions, social sharing image, structured data (Person), sitemap and robots file.
