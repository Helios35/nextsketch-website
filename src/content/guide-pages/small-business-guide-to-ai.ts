import type { GuideText } from "./types";

/**
 * **The Small Business Guide to AI**, as a page (decision-log #95, V4
 * unit 10). The words are the PDF's (`/guides/small-business-guide-to-
 * ai.pdf`, 13 pages), word for word and in its order (Nate, Dec 10).
 * This PDF carries real text, so every word here was taken from its text
 * layer; its emphasis (the bold lead-ins) is the PDF's own.
 *
 * - **The title block** (title, the italic line, "A Next Sketch guide ·
 *   About a 10-minute read") is the hero, as the V4 guide page board
 *   draws it; the board adds "13 pages".
 * - **The open part** is the board's: the first three paragraphs (D18).
 * - **Left out, print only:** each page's running header, "Page n of
 *   13", and the table's header row repeated on page 8.
 * - **Pictures:** the ten illustrations embedded in the PDF, installed
 *   byte-identical (no originals are in the project folder). Their alt
 *   text is builder DRAFT.
 * - **The three flowcharts** (pages 7, 9 and 11) are rebuilt as
 *   diagrams with real text (Nate's call, Dec 10). Their words exist only
 *   in the pictures, so they were read off them; build note 56 lists
 *   every one.
 *
 * Read wrong, kept as written (listed for Nate): "Five agents most
 * businesses start with" heads a picture of six labelled agents; "etc.."
 * has two full stops; "a tool (Software)" capitalises Software.
 */
const PICTURES = "/guides/small-business-guide-to-ai";

export const SMALL_BUSINESS_GUIDE_TEXT: GuideText = {
  subtitle:
    "How we fit AI into a business, and what it hands back to you: hours, money and fewer dropped balls.",
  accentPhrase: "AI",
  /** DRAFT. */
  searchTitle: "The Small Business Guide to AI, Free Guide | NextSketch",
  /** DRAFT. */
  searchDescription:
    "How we fit AI into a business, and what it hands back to you: hours, money and fewer dropped balls. A free guide for small business owners.",
  blocks: [
    {
      type: "picture",
      picture: {
        src: `${PICTURES}/p01-agents-at-work.jpg`,
        width: 1800,
        height: 1007,
        alt: "A shop owner sips coffee at her desk while small robots answer the phone, carry paperwork, check the laptop and fill in the calendar.",
      },
    },
    { type: "section", heading: "Building software isn't the hard part anymore" },
    {
      type: "p",
      text: "For years, software was slow and expensive to build. So software companies built one product for thousands of businesses, and every business bent itself to fit it.",
    },
    {
      type: "p",
      text: "You know how that goes. You pay every month for features you never use. Your data sits in someone else's system. And your team still copies the same info from one program into another.",
    },
    {
      type: "p",
      text: "That's changing. AI now builds software fast and cheap. **Building isn't the hard part anymore. Knowing what to build is.**",
    },
    { type: "gate" },
    {
      type: "p",
      text: "**It also means you don't have to rent forever.** If you want, what we build is yours to own: the tools, the platform and your data. The rest of this guide shows how we get there.",
    },
    { type: "section", heading: "Where your time and money leak" },
    {
      type: "p",
      text: "Every business works the same basic way. Work comes in (a call, an email, an order), moves between people and programs, and goes out as a finished job and an invoice.",
    },
    {
      type: "p",
      text: "Most of the waste isn't inside the steps. It's **between** them:",
    },
    {
      type: "list",
      style: "bullet",
      items: [
        "**Gaps:** the follow-up nobody remembered to send.",
        "**Handoffs:** the new lead that sat in someone's inbox all weekend.",
        "**Retyping:** the same customer info typed into three different programs.",
      ],
    },
    {
      type: "p",
      text: "One at a time, these leaks look small. Added up, they're not. **Quick math:** if someone on your team spends one hour a day retyping info, that's about 250 hours a year. At $25 an hour, that's over $6,000 spent on copy and paste.",
    },
    {
      type: "picture",
      picture: {
        src: `${PICTURES}/p02-where-work-leaks.jpg`,
        width: 1800,
        height: 1007,
        alt: "The owner thinks it over as a job moves from a phone call to a laptop, a stack of papers and a folder, with loose papers dropping out between the steps.",
      },
    },
    { type: "section", heading: "How we fit AI into a business" },
    {
      type: "p",
      text: "We do it in four steps. The first two are about finding the money. The last two are about getting it back.",
    },
    { type: "subheading", text: "1. Map how work moves" },
    {
      type: "p",
      text: "We start by drawing how work actually moves through your business. Every map has four parts:",
    },
    {
      type: "list",
      style: "bullet",
      items: [
        "**People:** who does the work.",
        "**Steps:** what happens, in what order.",
        "**Tools:** the programs the work runs through, like email, your calendar, invoicing and your customer list.",
        "**Paperwork:** the forms, quotes, invoices and records the work leaves behind.",
      ],
    },
    {
      type: "p",
      text: "Then we zoom in, the way a mechanic looks at a car, then the engine, then one part of the engine. We keep going until every piece of work has **one clear job and one owner.**",
    },
    {
      type: "picture",
      picture: {
        src: `${PICTURES}/p03-mapping-the-work.jpg`,
        width: 1800,
        height: 1007,
        alt: "The owner and a colleague draw a map of how her work moves, step by step, on a big sheet of paper, with a small robot helping.",
      },
    },
    { type: "subheading", text: "2. Find the leaks" },
    {
      type: "p",
      text: "Once the map is detailed, the leaks show up on their own. They're almost always in the same places: slow handoffs, steps nobody owns, and info typed in twice.",
    },
    {
      type: "p",
      text: "We put a rough price on each one: hours lost a week, jobs missed, money waiting to be collected. Then we start with the leak that costs you the most.",
    },
    { type: "subheading", text: "3. Hand that job to an agent" },
    {
      type: "p",
      text: "The old fix for a leak was a new button, screen or report. But a button just sits there. Someone still has to remember to click it.",
    },
    {
      type: "p",
      text: "The new fix is an agent: AI that actually does the job, start to finish. **A button waits for someone to click it. An agent does the work.**",
    },
    {
      type: "picture",
      picture: {
        src: `${PICTURES}/p04-button-or-agent.jpg`,
        width: 1800,
        height: 1007,
        alt: "Two desks side by side. On the first, a big button on the screen gathers cobwebs beside a pile of paper. On the second, a robot carries the finished job to the owner at the door.",
      },
    },
    { type: "subheading", text: "4. Keep it tuned" },
    {
      type: "p",
      text: "Your business doesn't stand still. You add a service, hire someone, change how you quote. We check in every month and adjust the agent so it keeps up.",
    },
    { type: "section", heading: "Automations vs. agents: what's the difference?" },
    {
      type: "p",
      text: "You'll hear both words. Here's the simple version: **an automation is a train on a track. An agent can steer.**",
    },
    {
      type: "picture",
      picture: {
        src: `${PICTURES}/p05-train-or-agent.jpg`,
        width: 1800,
        height: 1007,
        alt: "A steam train runs into a box left on its track, while a small robot in a cart steers around another box on its own path.",
      },
    },
    {
      type: "p",
      text: 'An automation does the same steps every time. "When a form comes in, add it to the spreadsheet and send the welcome email." It\'s great for simple jobs, until something unexpected lands on the track.',
    },
    {
      type: "p",
      text: "An agent handles jobs that need some judgment. It reads the message, figures out what the person wants, looks up their info, does the task and asks you when it's not sure.",
    },
    {
      type: "table",
      head: ["", "Automation", "Agent"],
      rows: [
        ["Best for", "Simple jobs that are the same every time", "Jobs that need a bit of judgment"],
        [
          "When something unexpected happens",
          "Stops, or does the wrong thing",
          "Figures it out, or asks you",
        ],
        [
          "Example",
          "Sends a receipt when an invoice is paid",
          "Reads a customer's email, finds their order and drafts the reply",
        ],
      ],
    },
    {
      type: "p",
      text: "We use both. Automations handle the simple stuff, and agents take the jobs where judgment matters.",
    },
    { type: "section", heading: "What's inside an agent" },
    {
      type: "picture",
      picture: {
        src: `${PICTURES}/p06-inside-an-agent.jpg`,
        width: 1800,
        height: 1017,
        alt: "A small robot at the centre, linked to five drawings labelled Brain, Routine, Memory, Tools and Rules.",
      },
    },
    {
      type: "p",
      text: "Think of an agent like a new hire who's great at one job. Every agent we build has the same five parts:",
    },
    {
      type: "list",
      style: "bullet",
      items: [
        "**Brain:** the AI that thinks and decides what to do next.",
        "**Routine:** how it works a job. Something kicks it off, it does the work, checks its rules and notes what happened. It repeats until the job is done or handed to you.",
        "**Memory:** what it knows about your business, plus the history of every customer it's helped.",
        "**Tools:** the programs it uses, like your calendar, email or invoicing. It works with what you already have.",
        "**Rules:** your limits. What needs your OK, what it never does, and when to stop and ask a person.",
      ],
    },
    {
      type: "diagram",
      diagram: {
        kind: "flow",
        title: "How an agent works a job",
        rows: [
          {
            kind: "box",
            box: { kicker: "Start · Phone or inbox", text: "A call, form or email comes in" },
          },
          {
            kind: "box",
            box: { kicker: "Think · The AI brain", text: "Reads the job, picks the next step" },
          },
          {
            kind: "box",
            box: { kicker: "Act · Your tools", text: "Books, texts or fills a form" },
          },
          {
            kind: "decision",
            text: "Within your rules?",
            kicker: "Check · Its rulebook",
            side: {
              label: "No, or unsure",
              brand: true,
              box: {
                text: "Hands it to a person",
                sub: "Rings you or your team with the details so far",
                brand: true,
              },
            },
          },
          {
            kind: "box",
            box: { kicker: "Save · Memory and log", text: "Writes down what happened" },
            side: {
              box: { text: "Job done", sub: "Logged, and you get a summary" },
            },
          },
        ],
        links: [undefined, undefined, undefined, { label: "Yes" }],
        loop: { side: "left", from: 4, to: 1, label: "Not done yet: back for the next step" },
      },
    },
    {
      type: "p",
      text: "Every job runs through this loop. If the agent is unsure, or a rule says stop, it hands the job to a person instead of guessing.",
    },
    {
      type: "p",
      text: "The five parts never change. What goes into them is all about you. Here's what we set up for the Intake agent, the one that answers new customers:",
    },
    {
      type: "table",
      head: ["What we set up", "Example: the Intake agent"],
      rows: [
        ["What starts it", "A new call, web form or text from someone who isn't a customer yet"],
        [
          "What it needs to know",
          "Your services, the area you serve, your hours and the questions people always ask",
        ],
        [
          "Its steps",
          "Says it's an AI, asks your questions, confirms name and number, then books the job or passes it on",
        ],
        ["Tools it uses", "Your phone line, calendar, customer list, email and text"],
        [
          "What it hands you",
          "A filled-in intake form, a short call summary and a booked appointment",
        ],
        ["Its rules", "No promises it can't keep, and urgent calls go straight to a person"],
        ["How we know it's working", "Calls answered, jobs booked, calls missed"],
      ],
    },
    { type: "section", heading: "A Tuesday, before and after" },
    {
      type: "p",
      text: "Here's what the Intake agent looks like in a typical service business.",
    },
    {
      type: "picture",
      picture: {
        src: `${PICTURES}/p08-a-tuesday.jpg`,
        width: 1800,
        height: 1007,
        alt: "Before: the owner is up a ladder painting, her phone ringing in her pocket, sticky notes on the wall. After: on the same ladder she reads a text while a robot answers the phone and books the job on a calendar.",
      },
    },
    {
      type: "p",
      text: "**Before.** You're up on a ladder when the phone rings. It goes to voicemail. You call back at 6 p.m., and they've already hired someone else. The calls that do get through end up on sticky notes, then get typed into your calendar, then into your customer list.",
    },
    {
      type: "p",
      text: '**After.** The agent answers on the first ring, day or night. It asks your questions, books an open slot and texts the customer a confirmation. You get a quick text: "New job booked, Thursday at 10." The details are already in your calendar and customer list.',
    },
    {
      type: "diagram",
      diagram: {
        kind: "flow",
        title: "The Intake agent: one call becomes a booked job",
        rows: [
          { kind: "box", box: { kicker: "Start · Your phone line", text: "Phone rings" } },
          {
            kind: "box",
            box: {
              kicker: "Intake agent",
              text: "Answers, says it's an AI, asks your questions, confirms name and number",
            },
          },
          {
            kind: "decision",
            text: "Urgent?",
            side: {
              label: "Yes",
              box: { text: "Straight to a person", sub: "Rings you, or whoever is on call" },
            },
          },
          {
            kind: "decision",
            text: "A job you take?",
            side: { label: "No", box: { text: "A polite no" } },
          },
          {
            kind: "box",
            box: { kicker: "Intake agent · Your calendar", text: "Finds an open slot" },
            side: { box: { text: "No slot fits?", sub: "Offers the next openings" } },
          },
          {
            kind: "box",
            box: {
              kicker: "Intake agent · Your customer list",
              text: "Books it, texts the customer, updates your customer list",
              brand: true,
            },
          },
          {
            kind: "box",
            box: {
              kicker: "You · Your phone and inbox",
              text: 'A "New job booked" text and a summary',
              sub: "You call back only if needed",
            },
          },
        ],
        links: [undefined, undefined, { label: "No" }, { label: "Yes" }, { brand: true }],
      },
    },
    {
      type: "p",
      text: "Every step runs in the tools you already use. You only step in when the agent hands something to a person.",
    },
    {
      type: "p",
      text: "**What that's worth.** Say you miss five calls a week, and just one of them would have become a $400 job. That's about $400 a week, or more than $20,000 a year, you stop losing to voicemail. Plus the evenings you're not spending on callbacks and data entry.",
    },
    { type: "section", heading: "Five agents most businesses start with" },
    {
      type: "picture",
      picture: {
        src: `${PICTURES}/p10-five-agents.jpg`,
        width: 1800,
        height: 1007,
        alt: "The owner stands with her arms crossed beside a row of robots, each wearing a sign: Intake, Documents, Follow-ups, Scheduling, Research and Security.",
      },
    },
    { type: "section", heading: "Software that fits you, not the other way around" },
    {
      type: "p",
      text: "Old software asked you to change how you work. We build around how you already work.",
    },
    {
      type: "p",
      text: "Sometimes that means agents working inside the platforms you have now (your CRM, email, project management platform etc..). Sometimes it means a tool (Software) built just for you: a customer portal, a dashboard your team runs the day from, or one system that ties your calls, paperwork and follow-ups together.",
    },
    { type: "p", text: "Either way, it's built around you:" },
    {
      type: "list",
      style: "bullet",
      items: [
        "**Your steps, in your order.** The agent follows the process your team already trusts.",
        "**Your tools stay.** We connect to what you already pay for and only build what's missing.",
        "**Your rules.** You decide what needs your OK and what never leaves the business.",
        "**Your words.** Agents use your templates, your wording and your answers to the questions customers always ask.",
        "**Yours to own, if you want it.** The tools, the platform and your data can live in accounts you own, not ours.",
      ],
    },
    {
      type: "diagram",
      diagram: {
        kind: "system",
        title: "Where everything lives",
        above: [
          {
            box: {
              kicker: "Your customers",
              text: "Call, text, email or fill a form, any hour. Answered by the agents.",
            },
            link: "requests in, answers out",
          },
          {
            box: {
              kicker: "Your team",
              text: "Sees everything that came in, approves drafts, picks up handoffs.",
            },
            link: "drafts in, OKs back",
          },
          {
            box: {
              kicker: "You",
              text: "A short daily summary, your OK on the big calls, a monthly review with us.",
            },
            link: "summaries, OKs",
          },
        ],
        system: {
          kicker: "The agent system",
          text: "Built for you, yours to own if you want",
          parts: [
            { title: "Agents", text: "intake, documents, follow-ups, scheduling" },
            { title: "Memory", text: "your business know-how and customer history" },
            { title: "Rules and log", text: "your limits, plus a record of every action taken" },
          ],
        },
        below: [
          {
            box: {
              kicker: "Tools you already use",
              text: "Calendar, customer list, email and phone, invoicing. You keep what already works.",
            },
            link: "reads and writes through connectors",
          },
          {
            box: {
              kicker: "Optional",
              text: "A custom tool: a portal or dashboard, built for you and yours to own",
              dashed: true,
            },
            link: "runs on it",
          },
        ],
      },
    },
    {
      type: "p",
      text: "The agents work inside the tools you already pay for. A custom tool only gets built when your business needs one.",
    },
    { type: "section", heading: "It gets better, not older" },
    {
      type: "p",
      text: "Most software is at its best the day you buy it. Then your business changes and the software doesn't, or it changes in ways nobody asked for. Ours works the other way around:",
    },
    {
      type: "list",
      style: "number",
      items: [
        "**Everything gets logged.** Each agent keeps a record of what it did and when it handed off to a person.",
        "**We review it with you every month.** What the agents handled, where they got stuck, what customers keep asking for.",
        "**We tune what's there.** Change a step, tighten a rule, teach it something new.",
        "**We add what's next.** When the review turns up a new leak, it gets its own agent.",
      ],
    },
    {
      type: "picture",
      picture: {
        src: `${PICTURES}/p12-better-every-month.jpg`,
        width: 1800,
        height: 1007,
        alt: "Four scenes in a circle joined by arrows: mapping the work, the robots at work, reviewing the results together, and tuning a robot.",
      },
    },
    {
      type: "p",
      text: "New service, new hire, new way of quoting? We update the map, and the agents keep up.",
    },
    { type: "section", heading: "You stay in charge" },
    {
      type: "p",
      text: "Agents do the busywork. You make the calls. Every agent has clear limits and hands off to a person when something is urgent, unclear or outside its rules.",
    },
    { type: "section", heading: "Try this: map one job this week" },
    {
      type: "p",
      text: "Pick one job that eats your week, like answering new customer calls, writing quotes or chasing invoices. Then answer these:",
    },
    {
      type: "list",
      style: "check",
      items: [
        "What starts it? A call, an email, a form, a walk-in?",
        "Who touches it, and in what order?",
        "Which programs does it pass through?",
        "What paperwork does it leave behind?",
        "Where does it wait, get dropped or get typed in twice?",
        "How many hours a week does it take?",
      ],
    },
    {
      type: "p",
      text: "Now multiply those hours by what that person's time costs you. That's what this one job costs you every week. It's probably your first agent.",
    },
    { type: "section", heading: "Want help with the rest?" },
    {
      type: "picture",
      picture: {
        src: `${PICTURES}/p13-want-help.jpg`,
        width: 1800,
        height: 1007,
        alt: "The owner smiles over her coffee at a screen showing her agents at work and a rising chart.",
      },
    },
    {
      type: "p",
      text: "We'll map your business with you, find the biggest leaks and show you what an agent would hand back in hours and dollars. **Start a conversation at [hello@nextsketch.com](mailto:hello@nextsketch.com).**",
    },
  ],
};
