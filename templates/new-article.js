/* =====================================================================
   TEMPLATE — NEW ARTICLE
   Copy everything between the lines, paste it at the top of the list in
   content/articles.js (right after "window.ARTICLES = ["),
   fill it in, and keep the comma at the end.
   ===================================================================== */

// ---------- copy from here ----------
  {
    slug: "short-name-with-dashes",          // used in the web address; lowercase, no spaces
    draft: false,
    featured: false,
    title: "Article headline",
    dek: "One-sentence summary shown under the headline and on cards.",
    date: "2027-01-15",                       // YYYY-MM-DD; newest articles appear first
    category: "Strategy",                     // used for the filter buttons on the Insights page
    body: [
      "Opening paragraph.",
      { h2: "A section heading" },
      "A paragraph. You can use **bold**, *italic* and [links](https://example.com).",
      { list: ["A bullet point", "Another bullet point"] },
      { quote: "A memorable line.", by: "Optional attribution" },
      { callout: "A key insight, highlighted." },
      "Closing paragraph."
    ]
  },
// ---------- copy to here ----------
