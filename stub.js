/**
 * StudyForge Local Demo Stub
 *
 * Used automatically whenever `STUDYFORGE_CONFIG.proxyUrl` is empty.
 * Produces well-formed sample study guides matching the exact JSON contract
 * expected from the live Cloudflare Worker + OpenRouter proxy.
 *
 * No network requests are made and no user input is stored.
 */
(function attachStudyForgeStub() {
  const SAMPLE_PROMPTS = [
    {
      id: "biology",
      label: "Biology lab report",
      prompt:
        "AP Biology Homework: Write a 2-page lab analysis comparing aerobic cellular respiration and anaerobic fermentation in yeast. Explain how ATP yield differs between the two pathways, identify where each stage occurs inside the cell, and interpret why CO2 production slowed down after 20 minutes in our sealed test tube."
    },
    {
      id: "history",
      label: "History essay prompt",
      prompt:
        "World History Essay (800 words): Evaluate the extent to which the First Industrial Revolution (1760–1840) transformed daily working life in Britain. Use at least two primary sources to compare pre-industrial cottage labor with factory work, and address both economic growth and social costs."
    },
    {
      id: "calculus",
      label: "Calculus optimization",
      prompt:
        "Calculus 1 Problem Set #4: A farmer has 240 meters of fencing and wants to enclose a rectangular pasture beside a straight river (no fence needed along the river). Find the dimensions that maximize the enclosed area, justify that your answer is a global maximum using the derivative test, and state the maximum area."
    }
  ];

  const PRESET_GUIDES = {
    biology: {
      title: "Aerobic Respiration vs. Anaerobic Fermentation in Yeast",
      breakdown: {
        summary:
          "Your teacher wants you to connect cellular biochemistry to real lab observations. Instead of just reciting textbook steps, you need to compare how yeast makes energy with oxygen versus without oxygen, locate each stage in the cell, and explain the experimental slowdown in CO2 production using biological cause-and-effect.",
        steps: [
          "Compare the total ATP produced by aerobic respiration (~30–32 ATP per glucose) against alcoholic fermentation (2 ATP per glucose).",
          "Map each stage to its cellular location: glycolysis and fermentation in the cytoplasm; pyruvate oxidation, citric acid cycle, and oxidative phosphorylation in the mitochondria.",
          "Explain the 20-minute CO2 drop in the sealed tube by pointing to limiting factors such as depleted glucose, oxygen exhaustion, or ethanol buildup inhibiting yeast enzymes.",
          "Tie every claim back to your measured lab data in a clear two-page structure (intro, pathway comparison, data interpretation, conclusion)."
        ],
        tip:
          "Don't skip why fermentation happens at all—yeast doesn't ferment just to make ethanol; it does it to regenerate NAD+ so glycolysis can keep producing a small amount of ATP."
      },
      concepts: [
        {
          name: "Glycolysis",
          explanation:
            "The first step of breaking down one 6-carbon glucose into two 3-carbon pyruvate molecules in the cytoplasm, yielding a net 2 ATP and 2 NADH.",
          whyItMatters:
            "It is shared by both aerobic respiration and anaerobic fermentation, and it works without oxygen."
        },
        {
          name: "Oxidative Phosphorylation",
          explanation:
            "The inner mitochondrial membrane process where electrons from NADH and FADH2 drive the electron transport chain and ATP synthase, using oxygen as the final electron acceptor.",
          whyItMatters:
            "This single stage generates the vast majority of ATP in aerobic respiration and explains why oxygen dramatically increases energy yield."
        },
        {
          name: "Alcoholic Fermentation & NAD+ Regeneration",
          explanation:
            "Without oxygen, yeast converts pyruvate into ethanol and CO2 in the cytoplasm, oxidizing NADH back into NAD+.",
          whyItMatters:
            "Without regenerated NAD+, glycolysis stalls completely and the cell cannot produce even 2 ATP."
        },
        {
          name: "Limiting Factors in a Closed System",
          explanation:
            "In a sealed test tube, substrates like glucose get used up while metabolic byproducts like ethanol and dissolved CO2 accumulate.",
          whyItMatters:
            "This directly explains why your CO2 bubble rate or pressure curve flattens out after 20 minutes."
        }
      ],
      questions: [
        {
          question:
            "Why does aerobic cellular respiration produce roughly 15 times more ATP per glucose molecule than yeast fermentation?",
          answer:
            "Because oxygen allows the cell to complete the citric acid cycle and oxidative phosphorylation in the mitochondria.",
          explanation:
            "Fermentation stops after glycolysis (net 2 ATP), whereas aerobic respiration harvests electrons in the electron transport chain to produce about 30–32 ATP."
        },
        {
          question:
            "Where inside a eukaryotic yeast cell does glycolysis occur, and where does the citric acid cycle occur?",
          answer:
            "Glycolysis occurs in the cytoplasm (cytosol), and the citric acid cycle occurs in the mitochondrial matrix.",
          explanation:
            "Because glycolysis requires no membrane-bound organelles, it operates under both aerobic and anaerobic conditions."
        },
        {
          question:
            "What is the main biochemical purpose of converting pyruvate into ethanol during anaerobic fermentation?",
          answer:
            "To oxidize NADH back into NAD+ so glycolysis can continue running.",
          explanation:
            "Fermentation itself produces zero additional ATP; its job is keeping the NAD+ supply open for glycolysis."
        },
        {
          question:
            "In a sealed test tube with yeast and sugar water, what are two likely reasons CO2 output slowed down after 20 minutes?",
          answer:
            "Available glucose was depleted, and rising ethanol (or lowered pH) began inhibiting yeast metabolic activity.",
          explanation:
            "In a closed system, reactant exhaustion and toxic product accumulation both reduce enzyme reaction rates."
        },
        {
          question:
            "If you repeated the yeast experiment with oxygen bubbled continuously into the flask, how would ATP yield per glucose change?",
          answer:
            "ATP yield per glucose would rise sharply because yeast could shift from fermentation toward aerobic respiration.",
          explanation:
            "With oxygen acting as the final electron acceptor, yeast extracts far more energy from each glucose molecule."
        }
      ]
    },

    history: {
      title: "The First Industrial Revolution & British Working Life",
      breakdown: {
        summary:
          "This essay asks you to make an evidence-based argument—not a one-sided summary—about how much daily work changed in Britain between 1760 and 1840. 'Evaluate the extent' means taking a clear thesis stance while weighing both sides: rising industrial output alongside harsh changes to workers' autonomy, hours, and living conditions.",
        steps: [
          "Write a focused thesis stating how dramatically factory industrialization reshaped daily labor compared with rural cottage work, while noting what stayed similar or varied by region.",
          "Compare task-oriented cottage industry rhythms (flexible family schedules at home) against clock-disciplined factory shifts (fixed bells, supervision, division of labor).",
          "Integrate at least two primary sources—such as parliamentary Sadler Report testimonies or textile mill rules—analyzing who wrote them and why.",
          "Balance economic gains (cheaper textiles, wages, urbanization) against social costs (child labor, hazardous machinery, overcrowded industrial towns) within ~800 words."
        ],
        tip:
          "Quote short phrases from your primary sources rather than pasting huge block quotes—at 800 words, your own historical analysis should do the heavy lifting."
      },
      concepts: [
        {
          name: "Cottage Industry (Putting-Out System)",
          explanation:
            "Pre-industrial production where merchant capitalists supplied raw wool or cotton to rural households who spun and wove goods at home.",
          whyItMatters:
            "It provides your baseline for comparing how workers controlled their own pace and family routines before factories."
        },
        {
          name: "Factory System & Clock Discipline",
          explanation:
            "Centralizing powered machines (like water frames and steam-driven looms) under one roof where workers followed strict shift schedules and overseer rules.",
          whyItMatters:
            "Replacing natural/seasonal rhythms with clock time was one of the deepest shifts in everyday human life."
        },
        {
          name: "Primary Source Corroboration",
          explanation:
            "Using firsthand documents from 1760–1840 (worker testimonies, mill ledgers, parliamentary inquiries) while considering each author's perspective.",
          whyItMatters:
            "Your prompt explicitly requires at least two primary sources to back up your argument."
        },
        {
          name: "Economic Growth vs. Social Cost",
          explanation:
            "Industrialization surged British textile productivity and national wealth while simultaneously producing dangerous working conditions, child labor, and urban squalor.",
          whyItMatters:
            "Addressing both sides earns full credit on 'evaluate the extent' rubrics by showing historical nuance."
        }
      ],
      questions: [
        {
          question:
            "What does the prompt command 'evaluate the extent to which' require your thesis to do?",
          answer:
            "State a clear judgment about how much change occurred, rather than simply listing facts or saying 'things changed.'",
          explanation:
            "Strong historical theses qualify the degree of transformation (for example, 'fundamentally transformed work schedules and autonomy, though household labor persisted in some trades')."
        },
        {
          question:
            "How did a worker's control over time differ between the cottage industry and a textile factory?",
          answer:
            "Cottage workers followed flexible, task-oriented schedules at home, while factory workers obeyed rigid shift bells and overseers.",
          explanation:
            "Industrial machinery ran continuously, forcing human labor to synchronize with the pace of steam and water power."
        },
        {
          question:
            "Why are parliamentary investigations like the 1832 Sadler Report valuable—and what should you watch out for when citing them?",
          answer:
            "They preserve firsthand worker testimony on factory conditions, though investigators had reform goals that shaped which witnesses they called.",
          explanation:
            "Noting a source's purpose or point of view strengthens primary-source analysis."
        },
        {
          question:
            "Name one major economic benefit and one major social cost of Britain's First Industrial Revolution.",
          answer:
            "Benefit: dramatic increases in textile output and lower consumer prices; Cost: grueling 12–16 hour shifts, child labor, and unhealthy urban crowding.",
          explanation:
            "Pairing both sides directly fulfills the prompt's requirement to weigh economic growth alongside social consequences."
        },
        {
          question:
            "Why did early textile factories disproportionately employ women and children?",
          answer:
            "Mill owners could pay them lower wages than adult men, and mechanized looms required less physical strength than traditional handlooms.",
          explanation:
            "This labor shift reshaped family roles and sparked early British factory reform laws."
        }
      ]
    },

    calculus: {
      title: "Maximizing Enclosed Area with a Fencing Constraint",
      breakdown: {
        summary:
          "This is a classic single-variable calculus optimization problem. You are given a fixed resource (240 m of fence for three sides of a rectangle) and asked to find the dimensions that maximize area, then prove mathematically—not just guess—that your critical point gives the absolute largest area possible.",
        steps: [
          "Sketch the rectangle against the river and label the two sides perpendicular to the river as x and the side parallel to the river as y.",
          "Write the constraint equation (2x + y = 240) and solve for y in terms of x: y = 240 - 2x, with domain 0 < x < 120.",
          "Substitute y into the area formula A(x) = x · y = 240x - 2x², take the derivative A'(x) = 240 - 4x, and set A'(x) = 0 to find x = 60 m.",
          "Verify a global maximum using the Second Derivative Test (A''(x) = -4 < 0 everywhere) or First Derivative sign chart, then compute y = 120 m and maximum area A = 7,200 m²."
        ],
        tip:
          "Always double-check whether the problem says 'beside a river'—using 2x + 2y = 240 instead of 2x + y = 240 is the #1 mistake students make on this exact question."
      },
      concepts: [
        {
          name: "Constraint vs. Objective Function",
          explanation:
            "The constraint expresses your fixed limit (2x + y = 240), while the objective function is the quantity you want to maximize or minimize (Area A = xy).",
          whyItMatters:
            "Using the constraint eliminates one variable so you can differentiate a single-variable function A(x)."
        },
        {
          name: "Feasible Domain",
          explanation:
            "The physically meaningful values of the variable—here lengths must be positive, so 0 < x < 120.",
          whyItMatters:
            "Knowing the domain guarantees your solution makes physical sense and lets you check boundary behavior (A = 0 at both endpoints)."
        },
        {
          name: "Critical Point (A'(x) = 0)",
          explanation:
            "An interior point where the first derivative equals zero (horizontal tangent) or is undefined.",
          whyItMatters:
            "Local extrema of differentiable functions can only occur at critical points, narrowing infinitely many rectangles down to one candidate: x = 60."
        },
        {
          name: "Second Derivative Test for Global Maximum",
          explanation:
            "Checking the sign of A''(x); since A''(x) = -4 < 0 for all x, the area parabola is concave down everywhere.",
          whyItMatters:
            "Finding A'(x) = 0 alone doesn't prove you have a maximum—the prompt specifically asks you to justify it with a derivative test."
        }
      ],
      questions: [
        {
          question:
            "Why is the fencing constraint 2x + y = 240 instead of 2x + 2y = 240?",
          answer:
            "Because the straight river forms one side of the rectangle, so only three sides require fencing.",
          explanation:
            "Two sides of length x run perpendicular to the river, and one side of length y runs parallel to it."
        },
        {
          question:
            "After substituting y = 240 - 2x into A = xy, what is the simplified function A(x) and its first derivative A'(x)?",
          answer:
            "A(x) = 240x - 2x², and A'(x) = 240 - 4x.",
          explanation:
            "Applying the power rule term-by-term turns 240x into 240 and -2x² into -4x."
        },
        {
          question:
            "What dimensions maximize the pasture's area, and what is that maximum area?",
          answer:
            "60 meters (perpendicular to the river) by 120 meters (parallel to the river), giving a maximum area of 7,200 m².",
          explanation:
            "Setting 240 - 4x = 0 gives x = 60, then y = 240 - 2(60) = 120, and A = 60 × 120 = 7,200 m²."
        },
        {
          question:
            "How does the Second Derivative Test prove x = 60 gives a global maximum rather than a minimum?",
          answer:
            "A''(x) = -4, which is negative for all x, so A(x) is concave down everywhere and its single critical point must be the global maximum.",
          explanation:
            "You can also confirm with the First Derivative Test: A'(x) > 0 for x < 60 and A'(x) < 0 for x > 60."
        },
        {
          question:
            "Why isn't the optimal shape a square (80 m × 80 m) in this problem?",
          answer:
            "Because one side is 'free' along the river, allocating more fencing parallel to the river gives a bigger area than an 80 × 80 square (7,200 m² vs. 6,400 m²).",
          explanation:
            "In three-sided river fencing problems, the optimal rectangle always has length parallel to the river equal to twice the perpendicular width (y = 2x)."
        }
      ]
    }
  };

  function detectPreset(rawPrompt) {
    const text = rawPrompt.toLowerCase();

    const bioScore = ["respiration", "fermentation", "yeast", "atp", "mitochondri", "glycolysis", "co2"].filter(
      (kw) => text.includes(kw)
    ).length;
    if (bioScore >= 2) return PRESET_GUIDES.biology;

    const histScore = ["industrial revolution", "cottage", "factory", "britain", "1760", "primary source"].filter(
      (kw) => text.includes(kw)
    ).length;
    if (histScore >= 2) return PRESET_GUIDES.history;

    const calcScore = ["fencing", "pasture", "river", "maximize", "derivative", "optimization", "240"].filter(
      (kw) => text.includes(kw)
    ).length;
    if (calcScore >= 2) return PRESET_GUIDES.calculus;

    return null;
  }

  function extractTopicTitle(rawPrompt) {
    const cleaned = rawPrompt.replace(/\s+/g, " ").trim();
    const firstSentence = cleaned.split(/(?<=[.!?])\s+/)[0] || cleaned;
    const withoutPrefix = firstSentence.replace(/^(homework|assignment|essay|lab|topic|prompt)\s*[:#-]\s*/i, "");
    if (withoutPrefix.length <= 64) {
      return withoutPrefix.replace(/[.!?]+$/, "");
    }
    return `${withoutPrefix.slice(0, 61).trimEnd()}…`;
  }

  function extractKeywords(rawPrompt) {
    const stopWords = new Set([
      "about", "after", "again", "against", "between", "could", "explain", "first",
      "from", "have", "homework", "assignment", "into", "more", "most", "need",
      "other", "over", "page", "pages", "paper", "problem", "prompt", "question",
      "should", "some", "study", "that", "their", "them", "then", "there", "these",
      "they", "this", "through", "topic", "under", "using", "what", "when", "where",
      "which", "while", "with", "within", "words", "would", "write", "your"
    ]);

    const words = (rawPrompt.match(/[A-Za-z][A-Za-z0-9'-]{3,}/g) || [])
      .map((w) => w.toLowerCase())
      .filter((w) => !stopWords.has(w));

    const unique = [];
    for (const word of words) {
      if (!unique.includes(word)) unique.push(word);
      if (unique.length === 4) break;
    }

    return unique.length > 0 ? unique : ["core topic", "key evidence", "main method", "final synthesis"];
  }

  function titleCase(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
  }

  function buildGenericDemoGuide(rawPrompt) {
    const title = extractTopicTitle(rawPrompt);
    const keywords = extractKeywords(rawPrompt);
    const primaryFocus = keywords.slice(0, 3).join(", ");

    return {
      title,
      breakdown: {
        summary: `In plain language, this assignment asks you to show clear understanding of "${title}" rather than just repeating definitions. You'll want to identify the core question, connect key ideas around ${primaryFocus}, and support your conclusion with concrete reasoning or examples. (Note: Demo Mode is active—connect the Cloudflare Worker proxy to generate live AI analysis tailored to every detail of your prompt.)`,
        steps: [
          "Underline every action verb in your prompt (e.g., compare, explain, solve, evaluate) so you don't miss a required part.",
          `Draft a concise overview defining the main terms involved (${primaryFocus}) in your own words.`,
          "Work through the core argument, calculation, or explanation step by step, backing up each claim with evidence from class notes or readings.",
          "Re-read the original prompt at the end as a checklist to confirm every sub-question and formatting requirement is answered."
        ],
        tip:
          "Before writing or solving, try explaining what the prompt wants in one spoken sentence—if that sentence is fuzzy, break the prompt into smaller numbered sub-tasks first."
      },
      concepts: [
        {
          name: `Core Idea: ${titleCase(keywords[0])}`,
          explanation:
            `The foundational concept or term anchoring your prompt around "${keywords[0]}". Make sure you can define it accurately without copying textbook phrasing verbatim.`,
          whyItMatters:
            "Establishing this foundation early makes the rest of your explanation or solution easier to follow."
        },
        {
          name: `Key Connection: ${titleCase(keywords[1] || "Cause & Effect")}`,
          explanation:
            `How "${keywords[1] || "this idea"}" interacts with other parts of the problem—what drives it, limits it, or changes when conditions shift.`,
          whyItMatters:
            "Instructors look for relationships between concepts, not isolated facts."
        },
        {
          name: `Evidence & Justification (${titleCase(keywords[2] || "Proof")})`,
          explanation:
            "Specific examples, data points, quotes, or intermediate math steps that prove your reasoning holds up.",
          whyItMatters:
            "Showing your work or citing evidence is usually where most rubric points are earned."
        },
        {
          name: "Prompt Alignment & Synthesis",
          explanation:
            "Tying your individual points back into a direct answer to the assignment's central question.",
          whyItMatters:
            "A well-written answer can still lose credit if it drifts away from what the prompt specifically asked."
        }
      ],
      questions: [
        {
          question: `In one sentence, what is the single main question or task behind "${title}"?`,
          answer:
            "Identify the central action verb and target outcome stated in your prompt, stripped of extra background wording.",
          explanation:
            "Translating the prompt into one plain-English goal prevents you from wandering off-topic."
        },
        {
          question: `How would you define "${keywords[0]}" in plain language to a classmate who missed lecture?`,
          answer:
            `State what "${keywords[0]}" does, give one concrete example, and note why it matters to the assignment.`,
          explanation:
            "If you can explain a concept simply with an example, you genuinely understand it."
        },
        {
          question: `What relationship connects "${keywords[0]}" and "${keywords[1] || "the main outcome"}" in this topic?`,
          answer:
            "Describe the cause-and-effect, contrast, or mathematical link between them rather than defining each in isolation.",
          explanation:
            "Most exam and homework prompts test how two concepts influence one another."
        },
        {
          question:
            "What concrete evidence, worked step, or real example best supports your main answer?",
          answer:
            "Pick one verifiable piece of evidence—a primary source, lab measurement, theorem, or calculation—and state explicitly how it proves your point.",
          explanation:
            "Connecting evidence back to your claim turns a summary into a strong academic answer."
        },
        {
          question:
            "What is the easiest mistake or missed requirement to check for before turning this assignment in?",
          answer:
            "Missing a secondary part of the prompt (such as justifying an answer, comparing both sides, or stating units/sources).",
          explanation:
            "Turning the prompt into a quick final checklist catches avoidable point deductions."
        }
      ]
    };
  }

  /**
   * Simulates an asynchronous study-guide call in Demo Mode.
   * @param {string} prompt
   * @returns {Promise<object>}
   */
  function generate(prompt) {
    return new Promise((resolve) => {
      const preset = detectPreset(prompt);
      const result = preset
        ? JSON.parse(JSON.stringify(preset))
        : buildGenericDemoGuide(prompt);

      // Brief simulated latency so loading feedback feels natural and testable
      window.setTimeout(() => {
        resolve(result);
      }, 420);
    });
  }

  window.STUDYFORGE_SAMPLES = SAMPLE_PROMPTS;
  window.STUDYFORGE_STUB = Object.freeze({ generate });
})();
