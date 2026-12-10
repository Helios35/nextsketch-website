import type { GuideText } from "./types";

/**
 * **The Small Business Guide to Keeping AI in Check**, as a page
 * (decision-log #95, V4 unit 10). The words are the PDF's
 * (`/guides/small-business-guide-to-keeping-ai-in-check.pdf`, 14 pages),
 * word for word and in its order (Nate, Dec 10).
 *
 * - **The PDF's text is a recognised-text layer** over each page's
 *   picture. It reads cleanly, so the words came from it; it carries no
 *   bold or italic, so the emphasis (the bold lead-ins, the table's bold
 *   columns) was read off the page pictures. Curly quotes became
 *   straight, as on the Guides page.
 * - **Left out, print only:** the cover page (its title, line and read
 *   time are the hero) and each page's footer ("Next Sketch · Keeping AI
 *   in Check" and the page number).
 * - **The open part** runs to the third paragraph, "An agent is AI that
 *   can take a step on its own..." (D18), so the two card rows between
 *   the second and third paragraphs come along with them.
 * - **Pictures:** Asha's originals from the project folder's `Guide 2\`,
 *   installed byte-identical. Their alt text is builder DRAFT.
 * - **The three flowcharts** (pages 8, 10 and 11) are rebuilt as
 *   diagrams with real text (Nate's call, Dec 10). Their words exist only
 *   in the pictures (the recognised text skips them), so they were read
 *   off them; build note 56 lists every one.
 */
const PICTURES = "/guides/small-business-guide-to-keeping-ai-in-check";

export const KEEPING_AI_IN_CHECK_TEXT: GuideText = {
  subtitle:
    "How to let AI agents do real work without risking your clients, your data or your good name.",
  accentPhrase: "Keeping AI in Check",
  /** DRAFT. */
  searchTitle: "The Small Business Guide to Keeping AI in Check, Free Guide | NextSketch",
  /** DRAFT. */
  searchDescription:
    "How to let AI agents do real work without risking your clients, your data or your good name: the eight risks, a plain fix for each, and six questions to answer first.",
  blocks: [
    {
      type: "section",
      label: "01 · Executive summary",
      heading: "Agents can do real work. A few clear rules keep it safe.",
    },
    {
      type: "p",
      text: "AI used to write things for you. Now it can do things for you: answer the phone, send the follow-up, book the job, update your files. That is where the hours come back. It is also why an agent needs a few clear rules before you hand it the keys.",
    },
    {
      type: "p",
      text: "Big companies spend real money keeping their agents in check. A small business needs the same protection, just simpler. You don't need a policy binder. You need to know what each agent can touch, when it has to ask a person, and who checks on it.",
    },
    {
      type: "cards",
      label: "Inside this guide",
      columns: 3,
      numbered: "plain",
      items: [
        { body: "The eight ways an agent can go wrong, and the plain fix for each" },
        { body: "The questions to answer before your first agent" },
        { body: "How we build agents that keep you in charge" },
      ],
    },
    {
      type: "cards",
      label: "The eight risks at a glance",
      columns: 4,
      numbered: "brand",
      items: [
        { title: "Security", body: "Who gets in" },
        { title: "Your data", body: "Where files go" },
        { title: "Rules", body: "Privacy, licensing" },
        { title: "Accuracy", body: "Sure, but wrong" },
        { title: "Responsibility", body: "Who owns it" },
        { title: "Brand", body: "What clients see" },
        { title: "Cost", body: "Bills that creep" },
        { title: "Tools", body: "Apps everywhere" },
      ],
    },
    { type: "section", label: "02 · The shift", heading: "AI used to write. Now it acts." },
    {
      type: "p",
      text: "An agent is AI that can take a step on its own, like a new hire who's great at one job. That changes who catches the mistakes.",
    },
    { type: "gate" },
    {
      type: "compare",
      before: {
        label: "Before · A chatbot",
        items: ["You ask it for words", "It writes a draft", "You check it, then hit send"],
        note: "You were the safety net.",
      },
      after: {
        label: "Now · An agent",
        items: [
          "It reads the new client email",
          "It checks your calendar",
          "It books the call and sends the reply",
        ],
        note: "Nobody checks it unless you put someone there.",
      },
    },
    {
      type: "p",
      text: "That's not a reason to avoid agents. It's a reason to set them up on purpose. The businesses getting the most from AI decided, up front, what each agent may do alone and what waits for a person.",
    },
    {
      type: "quote",
      text: 'The question used to be "is the answer right?" Now it\'s "what is it allowed to touch?"',
    },
    {
      type: "section",
      label: "03 · Where it can go wrong",
      heading: "Eight risks, in small business terms",
    },
    {
      type: "p",
      text: "Big companies plan for all eight. Each one has a plain fix you can use at any size.",
    },
    {
      type: "cards",
      columns: 2,
      numbered: "brand",
      items: [
        {
          title: "Security",
          body: "An agent with the keys to your email and files is a new door into your business.",
          fix: "Give each agent only the access its one job needs.",
        },
        {
          title: "Your data",
          body: "Client files can pass through outside AI companies, and some keep what you send them.",
          fix: "Use tools that don't keep or learn from your data. Own your setup if you want it.",
        },
        {
          title: "The rules you follow",
          body: "Client privacy for a law firm, fair housing for a brokerage. The rules still apply when an agent did the work.",
          fix: "Write your rules into the agent and keep a record of what it did.",
        },
        {
          title: "Accuracy",
          body: "An agent can be sure of a wrong answer, often from an old price list. In one 2026 survey, 57% of companies traced a confidently wrong agent answer to missing or messy business information.",
          fix: "Keep what it knows current. A person checks the risky steps.",
        },
      ],
    },
    { type: "section", label: "03 · Where it can go wrong", heading: "Four more to plan for" },
    {
      type: "cards",
      columns: 2,
      numbered: "brand",
      start: 5,
      items: [
        {
          title: "Who's responsible",
          body: 'An IBM training manual put it plainly in 1979: "A computer can never be held accountable." That\'s still true. You are.',
          fix: "Name one person who owns each agent.",
        },
        {
          title: "Your good name",
          body: "A wrong email or an off post can reach a client in seconds.",
          fix: "Anything a client or the public sees waits for a person's OK.",
        },
        {
          title: "Cost",
          body: "AI bills creep. Bain found companies used about 4.5 times more AI from late 2024 to late 2025, while the price only fell by half.",
          fix: "Watch the cost of each job. Use a cheaper AI for simple work.",
        },
        {
          title: "Too many tools",
          body: "Everyone signs up for their own AI app, and nobody knows where client info went.",
          fix: "One place where every agent lives, with one list of what each can reach.",
        },
      ],
    },
    {
      type: "math",
      label: "Quick math",
      figures: [
        { figure: "40 a week", text: "client follow-ups an agent sends" },
        { figure: "1 in 100", text: "goes out wrong" },
        { figure: "20 a year", text: "wrong emails landing with clients" },
      ],
      note: "Say a person approves the risky ones: about 10 minutes a day protects every client you have.",
    },
    { type: "section", label: "04 · The method", heading: "How we keep agents in check" },
    {
      type: "process",
      items: [
        {
          title: "Map the job first",
          text: "We look at how the work really runs: the people, the steps, the tools and the paperwork. Like a mechanic: the car, then the engine, then the one part acting up.",
        },
        {
          title: "Sort every step by how bad a mistake would be",
          text: "A draft is easy to undo. An email to a client or a payment is not. We mark which is which.",
        },
        {
          title: "Give each agent only the keys it needs",
          text: "The scheduling agent gets your calendar, not your bank account.",
        },
        {
          title: "Put a person at the risky steps",
          text: "Wherever a mistake would reach a client, move money or break a rule, the agent stops and asks.",
        },
        {
          title: "Keep a record of everything",
          text: "Every message, call and change gets logged, so you can see what the agent did and why.",
        },
      ],
    },
    { type: "quote", text: "The agent does the work. A person signs off where it counts." },
    { type: "section", label: "05 · Drafts vs. sends", heading: "Treat an agent like a new hire" },
    {
      type: "p",
      text: "On day one, you'd happily let a new hire sort the mail and write drafts. You wouldn't let them sign checks or email your biggest client alone. Not yet.",
    },
    {
      type: "quote",
      text: "An agent can draft anything. It only sends what you've said it can send.",
    },
    {
      type: "p",
      text: "The test is simple. If a mistake can be undone and stays inside your business, the agent runs it. If a client sees it, money moves, or a rule is on the line, a person says yes first.",
    },
    {
      type: "table",
      head: ["The step", "Can it be undone?", "Who does it"],
      rows: [
        ["Sort the inbox, draft replies", "Yes, and it stays inside", "The agent, on its own"],
        ["Book a call on your calendar", "Yes, easy to move", "The agent, and it tells you"],
        ["Email a client, send money, sign", "No, it's out the door", "The agent drafts, a person OKs it"],
      ],
      strong: [0, 2],
      marks: ["done", "muted", "brand"],
    },
    {
      type: "section",
      label: "06 · Inside the guardrails",
      heading: "Every agent we build comes with five guardrails",
    },
    {
      type: "cards",
      columns: 5,
      items: [
        { title: "Keys", body: "The short list of tools and files it can reach" },
        { title: "Rules", body: "What it must always and never do, in your words" },
        { title: "Checkpoints", body: "Where it stops and waits for a person" },
        { title: "Record", body: "A log of every message, call and change" },
        { title: "Owner", body: "The one person who checks on it" },
      ],
    },
    {
      type: "diagram",
      diagram: {
        kind: "flow",
        title: "The guardrail loop",
        rows: [
          { kind: "box", box: { kicker: "Start · New job", text: "A job comes in" } },
          { kind: "box", box: { kicker: "Rules · Check", text: "Agent checks its rules" } },
          { kind: "decision", text: "Risky step?" },
          {
            kind: "fork",
            branches: [
              { label: "No", box: { kicker: "Agent · On its own", text: "Agent does it" } },
              {
                label: "Yes, or unsure",
                brand: true,
                box: { kicker: "Checkpoint · A person", text: "A person says yes or no", brand: true },
              },
            ],
            merge: true,
          },
          { kind: "box", box: { kicker: "Record · Always", text: "Every step gets saved" } },
        ],
      },
    },
    {
      type: "caption",
      text: "Every job runs through this loop. If the agent is unsure, it hands the job to a person instead of guessing.",
    },
    {
      type: "section",
      label: "06 · Inside the guardrails",
      heading: "What we set up: the Intake agent at a small law firm",
    },
    {
      type: "table",
      head: ["Guardrail", "What it looks like"],
      rows: [
        ["Keys", "New emails, the contact form, your calendar. No case files."],
        ["Rules", "Says it's an AI. Never gives legal advice. Never promises an outcome."],
        ["Checkpoints", "A person OKs the first reply to every new client."],
        ["Record", "Every message and booking, saved where you can see it."],
        ["Owner", "The office manager, with a 10-minute check each morning."],
      ],
      strong: [0],
    },
    {
      type: "picture",
      picture: {
        src: `${PICTURES}/p09-the-keys.png`,
        width: 1344,
        height: 752,
        alt: "At her desk in a law office, the owner hands one key to a small blue robot while a green robot stands guard with a shield.",
      },
    },
    {
      type: "section",
      label: "07 · A day, before and after",
      heading: "Same Tuesday, two ways",
    },
    {
      type: "compare",
      before: {
        label: "Before",
        text: "Someone pasted a client's file into a free AI app. Someone else sent a follow-up with last month's prices. A lead emailed at 7 p.m. and nobody saw it until morning. You found out about all three by accident.",
      },
      after: {
        label: "After",
        text: "The Intake agent answered the 7 p.m. email in a minute, said it was an AI, and booked a call. It drafted three follow-ups from this month's prices and waited. You OK'd two over coffee and fixed one.",
      },
    },
    {
      type: "diagram",
      diagram: {
        kind: "flow",
        title: "The same Tuesday, after",
        rows: [
          {
            kind: "box",
            box: { kicker: "7 p.m. · New email", text: "A new lead writes in after hours" },
          },
          {
            kind: "box",
            box: { kicker: "Intake agent · Overnight", text: "Replies within a minute, books a call" },
          },
          {
            kind: "box",
            box: { kicker: "Drafts · Waiting", text: "Follow-ups drafted, not sent" },
          },
          {
            kind: "box",
            box: { kicker: "Morning · You", text: "You OK them over coffee", brand: true },
          },
          {
            kind: "box",
            box: { kicker: "Record · Always", text: "Every step saved where you can see it" },
          },
        ],
      },
    },
    {
      type: "worth",
      label: "What that's worth",
      items: [
        {
          figure: "$8,000 a year",
          text: "Say one wrong email or lost lead costs a $2,000 client, and guardrails save one a quarter.",
        },
        {
          figure: "$4,000 a year",
          text: "Say 2 people stop spending 20 minutes a day across three AI apps, at $25 an hour.",
        },
      ],
      total: { figure: "About $12,000", text: "a year, before you count the stress" },
    },
    {
      type: "section",
      label: "08 · Built around you",
      heading: "Agents fit your business, not the other way around",
    },
    {
      type: "list",
      style: "bullet",
      items: [
        "**Your steps.** Agents fit the way your business already runs.",
        "**Your tools stay.** Agents work inside the platforms you have now (your CRM, email, calendar, project management platform).",
        "**Your rules.** What's off limits in your field goes in from day one.",
        "**Your data stays yours.** We pick tools that don't keep or learn from your files.",
        "**Yours to own, if you want it.** Your tools, platform and data can live in a setup you own.",
      ],
    },
    {
      type: "diagram",
      diagram: {
        kind: "keys",
        title: "Where everything lives",
        agentKicker: "Agent",
        agents: ["Scheduling", "Intake", "Follow-ups"],
        toolKicker: "Your tool",
        tools: ["Calendar", "Email", "CRM"],
        keys: [
          [0, 0],
          [1, 0],
          [1, 1],
          [2, 1],
          [2, 2],
        ],
        person: {
          kicker: "Checkpoint · A person",
          text: "Anything risky waits for your OK",
          brand: true,
        },
        note: "Each line is a key. No line, no access.",
      },
    },
    {
      type: "caption",
      text: "Each agent reaches only the tools its job needs. Anything risky waits for your OK.",
    },
    {
      type: "section",
      label: "09 · It gets better, not older",
      heading: "Every month, a little sharper",
    },
    {
      type: "steps",
      items: [
        { title: "Everything is logged", text: "Nothing an agent does is a mystery." },
        { title: "We review it monthly", text: "What worked, what it got wrong, what it cost." },
        { title: "We tune what's there", text: "Including moving simple jobs to a cheaper AI." },
        { title: "We add what's next", text: "Once the first agent has earned your trust." },
      ],
    },
    {
      type: "picture",
      picture: {
        src: `${PICTURES}/p12-every-month.png`,
        width: 1344,
        height: 752,
        alt: "The owner and a colleague sketch a loop of three small robots in a notebook while the same three robots watch from the table.",
      },
    },
    {
      type: "cards",
      label: "You stay in charge",
      columns: 3,
      items: [
        { title: "Says it's an AI", body: "Every agent tells people up front." },
        { title: "Waits for your OK", body: "Anything risky pauses for a person." },
        { title: "Hands off when unsure", body: "Unsure or urgent goes straight to a person." },
      ],
    },
    {
      type: "section",
      label: "10 · Try this",
      heading: "Six questions before your first agent",
    },
    {
      type: "p",
      text: "Pick one job you'd like an agent to take off your plate. Sit down with whoever does it today and answer these together.",
    },
    {
      type: "list",
      style: "check",
      boxed: true,
      items: [
        "What exactly should the agent do in this job?",
        "What should it never do, no matter what?",
        "Which steps can it do alone, and which need a person's OK?",
        "Which tools and files does it need, and which should it never touch?",
        "Who on your team owns it and checks on it?",
        "If it got something wrong, how would you find out?",
      ],
    },
    {
      type: "quote",
      text: "Any step where a mistake reaches a client, moves money or bends a rule gets a person. Everything else is fair game.",
    },
    {
      type: "picture",
      picture: {
        src: `${PICTURES}/p14-want-help.png`,
        width: 1344,
        height: 752,
        alt: "The owner relaxes in her chair with coffee and her phone while small robots work at the desk and the filing cabinet, and one stands guard at the door.",
      },
    },
    { type: "section", label: "What's next", heading: "Want help with the rest?" },
    {
      type: "p",
      text: "We'll map how your business runs, build agents into the work with the right keys, rules and checkpoints, and check on them with you every month.",
    },
    { type: "contact", label: "Start a conversation", email: "hello@nextsketch.com" },
    {
      type: "sources",
      label: "Sources",
      items: [
        "VB Pulse survey of 101 companies, reported by VentureBeat, July 2026: 57% traced a confidently wrong agent answer to missing or messy business information.",
        'Bain & Company, "How Token Economics Will Change Opex," June 2026: AI use grew about 4.5 times from December 2024 to December 2025 while the price fell by half.',
        'IBM, "AI decision-making: Where do businesses draw the line?": the 1979 IBM training manual line on accountability.',
        'Dollar and hour figures marked "Say" are examples, not client results.',
      ],
    },
  ],
};
