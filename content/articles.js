/* =====================================================================
   ARTICLES (Insights)
   ---------------------------------------------------------------------
   Each article is one { ... } block in the list below.
   To add a new one: copy templates/new-article.js, paste it at the TOP
   of this list and fill it in. It appears automatically on the Insights
   page, on the home page and at article.html?slug=your-slug

   Dates use the format "YYYY-MM-DD". Reading time is calculated for you.

   The articles below are DRAFTS written to match your positioning.
   Edit them into your own voice, then set draft: false.
   ===================================================================== */

window.ARTICLES = [
  {
    slug: "five-questions-before-your-next-sales-hire",
    draft: true,
    featured: true,
    title: "Five questions to answer before your next sales hire",
    dek: "Hiring sellers is the most common response to slowing growth — and often the most expensive misdiagnosis.",
    date: "2026-12-10",
    category: "Sales",
    body: [
      "When growth slows, the reflex is to add capacity. More sellers means more conversations, more conversations means more revenue. Sometimes that's right. Often it scales a motion that isn't working yet.",
      "Before approving the next sales hire, I ask leadership teams to answer five questions honestly.",
      { h2: "1. Can you explain exactly why your best customers bought?" },
      "Not in general terms — specifically. What problem were they trying to solve, what triggered the purchase and why did they choose you over doing nothing? If the answer varies depending on who you ask, a new seller will invent a sixth version.",
      { h2: "2. Is your win rate stable on a defined customer profile?" },
      "A blended win rate hides everything. Look at win rates for your best-fit segment on its own. If that number isn't consistent quarter to quarter, the motion isn't repeatable yet.",
      { h2: "3. Do you have enough qualified pipeline to feed another seller?" },
      "A new seller without pipeline spends months generating their own, often from the wrong accounts. Know where their first ninety days of opportunities will come from.",
      { h2: "4. Could a new hire learn your process from documentation?" },
      "If everything lives in the founder's head, the ramp will be long and the results inconsistent. A simple playbook — stages, exit criteria, qualification, talk tracks — pays for itself with the first hire.",
      { h2: "5. What will you measure in their first ninety days?" },
      "Revenue is a lagging indicator for a new seller. Agree on the leading indicators — meetings with best-fit accounts, opportunities created, stage progression — that tell you early whether the hire and the motion are working.",
      { callout: "If you can't answer these five questions, the next best investment probably isn't a seller. It's the system that seller will need to succeed." },
      "None of this argues against hiring. It argues for hiring into a motion that's ready for it — so each new person compounds growth instead of diluting it."
    ]
  },

  {
    slug: "partnerships-are-a-revenue-channel",
    draft: true,
    featured: true,
    title: "Partnerships are a revenue channel, not a press release",
    dek: "Why most partnership programs underperform, and the three design choices that change the outcome.",
    date: "2026-11-18",
    category: "Partnerships",
    body: [
      "Most companies can point to a slide full of partner logos. Far fewer can point to the revenue those partners produce. The gap almost always comes down to design, not effort.",
      { h2: "Start with overlap, not prestige" },
      "The best partners aren't the most impressive names. They're the ones who already serve your ideal customers and who look better to those customers by bringing you in. Map customer overlap before you map logos.",
      { h2: "Design the economics for the people doing the work" },
      "A partnership agreement is signed by executives but executed by individual sellers and account managers. If those people have no reason to bring you into a deal, they won't. Incentives, recognition and simple co-selling processes matter more than the contract.",
      { h2: "Give every partnership an owner and a plan" },
      "A partnership without an owner drifts. Each serious partner deserves a named owner on both sides, a joint plan with targets and a regular review. That structure is what turns intent into pipeline.",
      { quote: "Three partners who actively sell with you are worth more than thirty who don't." },
      { h2: "Make the impact visible" },
      "If partner influence isn't tracked in the CRM, partnerships will always lose budget debates to channels that can show their numbers. Attribution doesn't need to be perfect. It needs to exist.",
      "Partnerships can become one of the most efficient growth channels a company has. They just need to be built like a channel — with focus, economics, ownership and measurement."
    ]
  }
];
