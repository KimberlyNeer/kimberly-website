/* =====================================================================
   SITE CONTENT — Kimberly Neer
   ---------------------------------------------------------------------
   This file holds the words on the website. Edit text here; you never
   need to touch the HTML, CSS or JavaScript to change copy.

   Formatting you can use inside any text:
     **bold text**          -> bold
     *italic text*          -> italic
     [link text](page.html) -> a link
   ===================================================================== */

window.SITE = {
  name: "Kimberly Neer",
  role: "Go-to-market strategist & business operator",

  // >>> REPLACE these with your real details <<<
  email: "neerkim@gmail.com",
  linkedin: "https://www.linkedin.com/in/kimberly-neer/",
  // Put a photo at assets/images/kimberly.jpg and set: photo: "assets/images/kimberly.jpg"
  photo: "",

  // While true, case studies and articles marked draft: true are shown
  // with a small "Draft" label. Set to false to hide drafts from the site.
  showDrafts: true,

  nav: [
    { label: "Approach", href: "approach.html", page: "approach" },
    { label: "Work", href: "work.html", page: "work" },
    { label: "Insights", href: "insights.html", page: "insights" },
    { label: "About", href: "about.html", page: "about" }
  ],

  footerNote:
    "Go-to-market strategy, partnerships and commercial operations for founders, CEOs and the investors behind them.",

  /* ------------------------------- HOME ------------------------------- */
  home: {
    eyebrow: "Go-to-market strategy & operations",
    headline: "Growth is a system. I design and build the ones that *scale*.",
    intro:
      "I'm a go-to-market strategist and operator with 10+ years across sales, business development, partnerships and operations. I help founders, CEOs and the investors behind them find what is actually limiting growth — and build the commercial engine to fix it.",
    primaryCta: { label: "Read the case studies", href: "work.html" },
    secondaryCta: { label: "How I diagnose growth", href: "approach.html" },

    diagnostic: {
      title: "The GTM diagnostic",
      caption: "Six layers I assess before recommending anything",
      layers: [
        "Market & ideal customer",
        "Positioning & narrative",
        "Pipeline generation",
        "Sales motion & conversion",
        "Partnerships & channels",
        "Operating rhythm & data"
      ]
    },

    disciplines: [
      { title: "Sales", text: "Building motions that convert — from founder-led selling to a team that can run without the founder." },
      { title: "Business development", text: "Opening new markets, segments and revenue lines with evidence, not hope." },
      { title: "Partnerships", text: "Structuring channel and strategic partnerships that produce revenue, not press releases." },
      { title: "Operations", text: "Installing the cadence, metrics and systems that keep growth predictable." }
    ],

    methodIntro: {
      eyebrow: "How I think",
      title: "Diagnosis before prescription.",
      text: "Most growth problems are misdiagnosed. A company hires more sellers when the real constraint is positioning, or launches a partnership when the sales motion can't yet absorb the leads. My work starts by finding the true constraint."
    },
    method: [
      { step: "01", title: "Diagnose", text: "Find the real constraint using data, customer conversations and a close look at how revenue actually moves today." },
      { step: "02", title: "Design", text: "Build a focused strategy: who to sell to, what to say, which channels to prioritize and what to stop doing." },
      { step: "03", title: "Build", text: "Turn the strategy into working systems — playbooks, pipeline, partner programs, dashboards and team rhythms." },
      { step: "04", title: "Measure", text: "Define the few metrics that matter, review them on a cadence and adjust quickly as evidence comes in." }
    ],

    audiences: {
      eyebrow: "Who I work with",
      title: "Trusted by the people responsible for growth.",
      items: [
        { title: "Investors", text: "An experienced operator to bring into portfolio companies when growth stalls or a go-to-market motion needs to be built." },
        { title: "Startup founders", text: "The move from founder-led sales to a repeatable motion — without hiring ahead of the evidence." },
        { title: "CEOs & leadership teams", text: "A clear diagnosis, a prioritized strategy and an operating cadence your team can run." },
        { title: "Established businesses", text: "New markets, new channels and partnerships that reach revenue the core business can't reach alone." },
        { title: "Early-stage operators", text: "A thinking partner for the commercial decisions that set the trajectory of a young company." },
        { title: "Strategic partners", text: "Partnership structures with shared economics and clear ownership, designed to perform." }
      ]
    },

    workIntro: {
      eyebrow: "Selected work",
      title: "Problems diagnosed, systems built, results measured."
    },
    insightsIntro: {
      eyebrow: "Insights",
      title: "Notes from the go-to-market journal."
    },

    closing: {
      title: "Working through a growth problem?",
      text: "Whether you're a founder, an executive or an investor thinking about a portfolio company, I'm glad to compare notes.",
      cta: { label: "Start a conversation", href: "contact.html" }
    }
  },

  /* ----------------------------- APPROACH ----------------------------- */
  approach: {
    eyebrow: "Approach",
    title: "How I diagnose, design and build go-to-market systems.",
    intro:
      "Good strategy is mostly the discipline of seeing clearly. Before recommending anything, I work to understand how revenue actually moves through a business — where it starts, where it stalls and what the team believes versus what the data shows.",

    phases: [
      {
        step: "01",
        title: "Diagnose",
        summary: "Find the true constraint on growth.",
        questions: [
          "Where does revenue actually come from today — and is that repeatable?",
          "Which customers win fastest, stay longest and expand most?",
          "Where in the funnel does momentum consistently break?",
          "What does the team believe that the data doesn't support?"
        ],
        outputs: ["Constraint map", "Customer and pipeline analysis", "Prioritized findings"]
      },
      {
        step: "02",
        title: "Design",
        summary: "Make the few decisions that matter most.",
        questions: [
          "Who exactly should we sell to first, and who should we stop chasing?",
          "What do we say that a competitor can't credibly say?",
          "Which channels deserve investment now, and which can wait?",
          "What would we need to believe for this plan to work?"
        ],
        outputs: ["Go-to-market strategy", "Ideal customer profile", "Channel and partnership priorities"]
      },
      {
        step: "03",
        title: "Build",
        summary: "Turn strategy into systems a team can run.",
        questions: [
          "What does a great week look like for each role?",
          "Which process steps can be standardized, and which need judgment?",
          "What tools and data does the team need to execute without friction?",
          "How will a new hire learn this in their first 30 days?"
        ],
        outputs: ["Sales and partner playbooks", "Pipeline and CRM structure", "Hiring and onboarding plan"]
      },
      {
        step: "04",
        title: "Measure",
        summary: "Run the business on evidence.",
        questions: [
          "Which leading indicators predict revenue three months out?",
          "How often should each metric be reviewed, and by whom?",
          "What threshold tells us to change course?",
          "What did we learn this quarter that changes the plan?"
        ],
        outputs: ["Metrics framework", "Operating cadence", "Quarterly review rhythm"]
      }
    ],

    principlesTitle: "Principles I work by",
    principles: [
      { title: "Evidence over enthusiasm", text: "Conviction matters, but plans should be built on what customers do, not what we hope they'll do." },
      { title: "Focus is a strategy", text: "The fastest path to growth is usually fewer segments, fewer channels and fewer priorities — executed well." },
      { title: "Systems outlast heroics", text: "If growth depends on one exceptional person, it isn't a system yet. I build for repeatability." },
      { title: "Partnerships need economics", text: "A partnership without shared incentives and a clear owner is a logo on a slide. I design for both." },
      { title: "Measure what predicts", text: "Lagging metrics tell you what happened. I prioritize the leading indicators that let a team act early." }
    ],

    engagementsTitle: "How engagements typically take shape",
    engagements: [
      { title: "Diagnostic sprint", text: "A focused assessment of the go-to-market engine with clear, prioritized recommendations." },
      { title: "Embedded operator", text: "Hands-on leadership to build or rebuild a sales, partnerships or revenue operations function." },
      { title: "Strategic advisor", text: "An ongoing thinking partner for founders, CEOs and investors on commercial decisions." }
    ]
  },

  /* ------------------------------- ABOUT ------------------------------ */
  about: {
    eyebrow: "About",
    title: "An operator who thinks like a strategist — and a strategist who builds.",
    lead:
      "For more than ten years I've worked where strategy meets execution: in sales, business development, partnerships and operations. That range is the point. Growth problems rarely sit neatly inside one function, and neither do their solutions.",
    body: [
      "I'm drawn to the moment when a company has proven something is working but can't yet explain *why* — or repeat it on purpose. That's where careful diagnosis and well-built systems change the trajectory of a business.",
      "My work has spanned early-stage startups finding their first repeatable motion, growth-stage companies opening new channels, and established businesses looking for revenue beyond their core. Across all of them, the pattern is the same: get clear on the real constraint, make a small number of sharp decisions, then build the operating system that lets a team execute without heroics.",
      "I'm building this site as a working journal — a place to show how I think about go-to-market problems, the systems I build to solve them and the results they produce."
    ],
    // >>> Add your real career highlights here (companies, roles, years) <<<
    highlightsTitle: "Areas of depth",
    highlights: [
      { label: "Sales", text: "Founder-led to team-led sales, pipeline design, deal strategy and sales leadership." },
      { label: "Business development", text: "New market entry, segment expansion and new revenue lines." },
      { label: "Partnerships", text: "Channel, referral, technology and strategic alliance programs." },
      { label: "Operations", text: "Revenue operations, metrics, forecasting and operating cadence." }
    ],
    valuesTitle: "What people can expect",
    values: [
      "Direct, well-reasoned recommendations",
      "Comfort moving between the board deck and the CRM",
      "Respect for the team already doing the work",
      "Clear measures of success, agreed up front"
    ]
  },

  /* ------------------------------ CONTACT ----------------------------- */
  contact: {
    eyebrow: "Contact",
    title: "Let's compare notes.",
    intro:
      "I'm always interested in conversations with founders, executives, investors and potential partners working through a go-to-market question.",
    helpfulTitle: "Helpful to include",
    helpful: [
      "A sentence on the company and its stage",
      "The growth question you're working through",
      "What a good outcome would look like",
      "Your timing"
    ]
  }
};
