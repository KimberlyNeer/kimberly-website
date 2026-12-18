/* =====================================================================
   CASE STUDIES
   ---------------------------------------------------------------------
   Each case study is one { ... } block in the list below.
   To add a new one: copy templates/new-case-study.js, paste it at the
   TOP of this list, and fill it in. It will appear automatically on the
   Work page, the home page (if featured: true) and at
   case-study.html?id=your-slug

   The three below are DRAFT EXAMPLES that show the structure.
   Replace the details and numbers with your own real work, then set
   draft: false. Keep client names anonymous unless you have permission.

   Body blocks you can use (see README.md for the full list):
     "A plain paragraph"
     { h2: "Section heading" }
     { list: ["point one", "point two"] }
     { quote: "A quotation", by: "Name, Title" }
     { callout: "A highlighted insight" }
     { metrics: [{ value: "+40%", label: "What it measures" }] }
   ===================================================================== */

window.CASE_STUDIES = [
  {
    slug: "founder-led-to-repeatable-sales",
    draft: true,
    featured: true,
    title: "From founder-led sales to a repeatable revenue motion",
    summary:
      "A Series A B2B software company had strong early customers but no repeatable way to win more. The constraint wasn't headcount — it was focus.",
    client: "Series A B2B SaaS company",
    industry: "B2B software",
    stage: "Series A",
    role: "Embedded GTM lead",
    timeframe: "6 months",
    tags: ["Sales", "Strategy", "Operations"],
    metrics: [
      { value: "+XX%", label: "Win rate on qualified opportunities" },
      { value: "XX days", label: "Reduction in average sales cycle" },
      { value: "X.Xx", label: "Pipeline coverage of quarterly target" }
    ],
    body: [
      { h2: "Context" },
      "The founders had closed the company's first customers personally. Growth had slowed after the first sales hires joined, and the board's instinct was to hire more sellers.",
      { h2: "Diagnosis" },
      "Looking closely at closed-won and closed-lost deals showed that nearly all of the fastest, largest wins came from one narrow customer profile. The new team was spreading effort across every inbound lead, and the message changed depending on who delivered it.",
      { callout: "The constraint wasn't capacity. It was focus: the team was selling to everyone, so it wasn't winning anyone consistently." },
      { h2: "Strategy" },
      { list: [
        "Narrowed the ideal customer profile to the segment with the best win rates and retention",
        "Rebuilt the core narrative around the problem that segment felt most acutely",
        "Paused a planned hiring wave until the motion was proven repeatable"
      ] },
      { h2: "What we built" },
      { list: [
        "A documented sales playbook with stage definitions and exit criteria",
        "A qualification framework the whole team used the same way",
        "A weekly pipeline review focused on leading indicators",
        "An onboarding plan that got new sellers productive faster"
      ] },
      { h2: "Results" },
      "Within two quarters the team was winning more of the right deals, faster — and the founders could step out of most sales cycles. Hiring resumed against a motion that was proven to work.",
      { h2: "What I'd tell another founder" },
      "Before adding sellers, make sure you can explain exactly why your best customers bought. If you can't, more people will only scale the confusion."
    ]
  },

  {
    slug: "partnerships-as-a-revenue-channel",
    draft: true,
    featured: true,
    title: "Turning partnerships into a measurable revenue channel",
    summary:
      "A growth-stage company had a dozen signed partners and almost no partner-sourced revenue. We rebuilt the program around shared economics and clear ownership.",
    client: "Growth-stage technology company",
    industry: "Technology",
    stage: "Growth stage",
    role: "Partnerships strategy & build",
    timeframe: "9 months",
    tags: ["Partnerships", "Business development"],
    metrics: [
      { value: "XX%", label: "Share of new revenue sourced by partners" },
      { value: "X", label: "Partners producing consistent pipeline" },
      { value: "+XX%", label: "Larger average deal on partner-influenced deals" }
    ],
    body: [
      { h2: "Context" },
      "Partnerships had been signed opportunistically. Each looked promising on paper, but none had an owner, a joint plan or a reason for the partner's team to prioritize the relationship.",
      { h2: "Diagnosis" },
      "A review of every partner relationship showed the same gaps: no shared economics, no enablement for the partner's sellers and no way to track partner influence on deals.",
      { callout: "A partnership without shared incentives and a clear owner is a logo on a slide." },
      { h2: "Strategy" },
      { list: [
        "Tiered partners by strategic fit and real revenue potential",
        "Concentrated effort on the few partners with overlapping customers",
        "Designed incentives that rewarded the partner's sellers, not just the partner company"
      ] },
      { h2: "What we built" },
      { list: [
        "A partner program with clear tiers, benefits and expectations",
        "Joint business plans with quarterly targets",
        "Partner enablement materials and a co-selling process",
        "Attribution in the CRM so partner impact was finally visible"
      ] },
      { h2: "Results" },
      "Partnerships moved from a side project to a channel leadership could plan around, with a small number of partners producing consistent, measurable pipeline.",
      { h2: "What I'd tell another founder" },
      "Sign fewer partnerships and invest more in each one. Three partners who actively sell with you are worth more than thirty who don't."
    ]
  },

  {
    slug: "commercial-operating-rhythm",
    draft: true,
    featured: false,
    title: "Rebuilding the commercial operating rhythm of an established business",
    summary:
      "An established company with solid revenue had lost visibility into its pipeline. Forecasts missed and teams argued about the numbers. We rebuilt the cadence and the data beneath it.",
    client: "Established services business",
    industry: "Professional services",
    stage: "Established",
    role: "Revenue operations advisor",
    timeframe: "4 months",
    tags: ["Operations", "Sales"],
    metrics: [
      { value: "±X%", label: "Forecast accuracy" },
      { value: "X hrs", label: "Weekly reporting time saved" },
      { value: "1", label: "Shared source of truth for pipeline" }
    ],
    body: [
      { h2: "Context" },
      "Leadership meetings were spent reconciling different versions of the same numbers. Forecasts were based on optimism more than evidence, and the team couldn't see problems until the quarter was over.",
      { h2: "Diagnosis" },
      "Pipeline stages meant different things to different people, data entry was inconsistent and there was no shared definition of a qualified opportunity.",
      { h2: "What we built" },
      { list: [
        "Shared definitions for every pipeline stage and key metric",
        "A cleaned and restructured CRM with required fields that mattered",
        "A weekly, monthly and quarterly operating cadence with clear owners",
        "A small dashboard of leading indicators leadership reviewed every week"
      ] },
      { h2: "Results" },
      "Leadership meetings shifted from debating the numbers to acting on them, and the forecast became something the business could plan around.",
      { h2: "What I'd tell another CEO" },
      "If your team argues about the numbers, the problem isn't the people. It's the definitions. Fix those first."
    ]
  }
];
