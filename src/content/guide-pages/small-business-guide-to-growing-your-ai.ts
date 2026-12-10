import type { GuideText } from "./types";

/**
 * **The Small Business Guide to Growing Your AI**, as a page
 * (decision-log #95, V4 unit 10). The words are the PDF's
 * (`/guides/small-business-guide-to-growing-your-ai.pdf`, 14 pages),
 * word for word and in its order (Nate, Dec 10).
 *
 * - **The PDF's text is a recognised-text layer** over each page's
 *   picture. It reads cleanly, so the words came from it; it carries no
 *   bold or italic, so the emphasis (the bold lead-ins, the table's bold
 *   column) was read off the page pictures. Curly quotes became
 *   straight, as on the Guides page.
 * - **Left out, print only:** the cover page (its title, line and read
 *   time are the hero) and each page's footer ("Next Sketch · Growing
 *   Your AI" and the page number).
 * - **The open part** (Nate's call, Dec 10): a strict count of running
 *   paragraphs would open pages 2 to 6, so the "11 to 40" line counts as
 *   the third paragraph and the box follows it, opening about as much as
 *   the other two guides do.
 * - **Pictures:** Asha's originals from the project folder's `Guide 2\`,
 *   installed byte-identical. Their alt text is builder DRAFT.
 * - **The three flowcharts** (pages 7, 9 and 11) are rebuilt as
 *   diagrams with real text (Nate's call, Dec 10). Their words exist only
 *   in the pictures (the recognised text skips them), so they were read
 *   off them; build note 56 lists every one.
 */
const PICTURES = "/guides/small-business-guide-to-growing-your-ai";

export const GROWING_YOUR_AI_TEXT: GuideText = {
  subtitle: "How to go from one helpful AI tool to AI that runs through your whole business.",
  accentPhrase: "Growing Your AI",
  /** DRAFT. */
  searchTitle: "The Small Business Guide to Growing Your AI, Free Guide | NextSketch",
  /** DRAFT. */
  searchDescription:
    "How to go from one helpful AI tool to AI that runs through your whole business: why AI stalls, how we grow an agent, and a quick way to grade yours.",
  blocks: [
    {
      type: "section",
      label: "01 · Executive summary",
      heading: "Most small businesses use AI. Few run on it.",
    },
    {
      type: "bars",
      rows: [
        { label: "Use AI in some way", figure: "76%", value: 76 },
        {
          label: "Have it fully built into how the business runs",
          figure: "14%",
          value: 14,
          brand: true,
        },
        { label: "Want help getting there", figure: "73%", value: 73 },
      ],
      source: "Goldman Sachs survey of 1,256 small business owners, March 2026",
    },
    {
      type: "p",
      text: "That gap is where the payoff sits. A chatbot that writes emails saves minutes. An agent built into your intake, follow-ups and scheduling saves hours every week, and it gets better the longer it runs.",
    },
    {
      type: "cards",
      label: "Inside this guide",
      columns: 3,
      numbered: "plain",
      items: [
        { body: 'Why AI stalls at "helpful tool"' },
        { body: "How to grow one working agent into AI that runs the business" },
        { body: "The four jobs every agent needs, and a quick way to grade yours" },
      ],
    },
    {
      type: "section",
      label: "02 · The shift",
      heading: "A tool you open vs. AI in the work",
    },
    {
      type: "p",
      text: "You've probably tried AI already. Maybe it writes your emails or sums up long documents. Good. That's a start.",
    },
    {
      type: "compare",
      before: {
        label: "A tool you open",
        items: [
          "Waits for you to remember it",
          "You copy what it made into your other tools",
          "Stops when you stop",
        ],
        note: "Helpful, but it's one more thing to do.",
      },
      after: {
        label: "AI built into the work",
        items: [
          "Picks up the 9 p.m. message",
          "Follows up on Thursday's quote",
          "Keeps your calendar full while you're out",
        ],
        note: "Works whether or not you're watching.",
      },
    },
    {
      type: "stat",
      figure: "11 to 40",
      text: "hours a month: what most small business owners using AI say it saves them (Thryv, 2026). The setup around the AI decides which end you land on.",
    },
    { type: "gate" },
    {
      type: "quote",
      text: "Trying AI is easy. Building your business around it is the real work.",
    },
    {
      type: "section",
      label: "03 · Where it stalls",
      heading: 'Five reasons AI gets stuck at "helpful tool"',
    },
    {
      type: "cards",
      columns: 2,
      numbered: "brand",
      items: [
        {
          title: "Easy stuff only",
          body: 'It answers "what are your hours?" but can\'t book the appointment.',
        },
        {
          title: "Two ways of working",
          body: "Leads come in through the agent, then someone retypes them into the CRM.",
        },
        {
          title: "Nobody owns it",
          body: "Set up once, never checked. It still quotes last year's prices.",
        },
        {
          title: "Clumsy handoffs",
          body: "When a person takes over, the client has to start from scratch.",
        },
        {
          title: "No idea if it pays",
          body: "Nobody counts the hours it saves, so nobody knows whether to grow it.",
        },
      ],
    },
    {
      type: "math",
      label: "Quick math",
      figures: [
        { figure: "20 a week", text: "harder questions still sent to you" },
        { figure: "10 min", text: "each to handle" },
        { figure: "$4,000+", text: "a year of time, at $25 an hour" },
      ],
      note: "That's over 3 hours a week, about 170 hours a year, still landing on your desk.",
    },
    { type: "section", label: "04 · The method", heading: "How we grow an agent" },
    {
      type: "process",
      items: [
        {
          title: "Start with one win you can count",
          text: "One busy job where the time saved is easy to see, like answering new leads.",
        },
        {
          title: "Let the agent go first, a person behind it",
          text: "The agent answers first. A person steps in for tricky, high-stakes moments.",
        },
        {
          title: "Make handoffs smooth",
          text: "The agent passes the whole story along. Nobody asks the client to repeat themselves.",
        },
        {
          title: "Build it into the work, not beside it",
          text: "It works inside your CRM, email and calendar, so nobody retypes anything.",
        },
        {
          title: "Keep what it knows up to date",
          text: "Prices, policies and answers live in one place, with one owner.",
        },
        {
          title: "Improve it on a schedule",
          text: "Every month: find where it got stuck, fix it, test the fix, turn it on.",
        },
      ],
    },
    {
      type: "quote",
      text: "The agent clears the pile, so your people can do the work only they can do.",
    },
    {
      type: "section",
      label: "05 · Added on vs. built in",
      heading: "Same AI, very different results",
    },
    {
      type: "p",
      text: "Picture a bike with a motor taped to the frame. It goes faster, until a bump knocks the motor loose. Now picture a bike built with the motor inside. Same motor, but it's part of the bike.",
    },
    {
      type: "quote",
      text: "AI that's added on helps a little. AI that's built in changes how the whole business runs.",
    },
    {
      type: "table",
      head: ["", "Added on", "Built in"],
      rows: [
        ["Who answers first", "Whoever sees it first", "The agent, right away, day or night"],
        ["When a person takes over", "The client starts over", "The person gets the whole story"],
        ["Who keeps it working", "Nobody, really", "One named owner, checked monthly"],
      ],
      strong: [0, 2],
      emphasis: 2,
    },
    {
      type: "picture",
      picture: {
        src: `${PICTURES}/p06-built-in.png`,
        width: 1344,
        height: 752,
        alt: "The owner smiles over her coffee at her desk while three small robots pass a note along to one holding a gear.",
      },
    },
    {
      type: "section",
      label: "06 · What a growing agent needs",
      heading: "Five things keep an agent getting better",
    },
    {
      type: "cards",
      columns: 5,
      items: [
        { title: "Answers it can trust", body: "Prices, policies and FAQs, current, in one place" },
        { title: "Your voice", body: "How you talk to clients, and words you never use" },
        { title: "Handoff rules", body: "Exactly when it stops and brings in a person" },
        { title: "An owner", body: "One person on your team who checks on it" },
        { title: "A scorecard", body: "Leads answered, hours saved, a few numbers" },
      ],
    },
    {
      type: "diagram",
      diagram: {
        kind: "flow",
        title: "The improvement loop",
        rows: [
          { kind: "box", box: { kicker: "Step 1 · Teach", text: "Teach it what it got stuck on" } },
          { kind: "box", box: { kicker: "Step 2 · Test", text: "Test it on real examples" } },
          { kind: "box", box: { kicker: "Step 3 · Turn on", text: "Turn the update on" } },
          {
            kind: "box",
            box: { kicker: "Step 4 · Check", text: "Check how it did, with you", brand: true },
          },
        ],
        loop: { side: "right", from: 3, to: 0, label: "Every month" },
      },
    },
    {
      type: "caption",
      text: "Every month the agent goes around this loop once. What it got stuck on becomes what we teach it next.",
    },
    {
      type: "section",
      label: "07 · What we set up",
      heading: "Rules for the Intake agent at a real estate office",
    },
    {
      type: "table",
      head: ["Rule type", "In your words"],
      rows: [
        [
          "How it talks",
          '"Plain, friendly words. Say help, not facilitate. Use the client\'s first name."',
        ],
        [
          "When it's unclear",
          '"If someone sends one or two words, ask what they need before answering."',
        ],
        [
          "Hand off now",
          '"Anyone ready to make an offer, upset, or asking about a contract goes to a person right away."',
        ],
      ],
      strong: [0],
    },
    {
      type: "section",
      label: "08 · A day, before and after",
      heading: "Same evening, two ways",
    },
    {
      type: "compare",
      before: {
        label: "Before",
        text: "You're showing a house when a buyer messages at 6 p.m. about another listing. Your chatbot answers the basics, then says someone will get back to you. You call the next morning. They've booked with someone else.",
      },
      after: {
        label: "After",
        text: "The Intake agent answers in a minute, asks two questions and books a Saturday showing. The buyer says they're ready to offer, so the agent hands off to you with the whole story. You call back between showings.",
      },
    },
    {
      type: "section",
      label: "08 · A day, before and after",
      heading: "The agent handles the back and forth. You step in for the part that needs you.",
    },
    {
      type: "diagram",
      diagram: {
        kind: "flow",
        title: "The same evening, after",
        rows: [
          {
            kind: "box",
            box: { kicker: "6 p.m. · Message", text: "A buyer asks about a listing" },
          },
          {
            kind: "box",
            box: { kicker: "Intake agent · Right away", text: "Answers and asks two questions" },
          },
          {
            kind: "box",
            box: { kicker: "Calendar · Booked", text: "Saturday showing on your calendar" },
          },
          { kind: "decision", text: "Ready to offer?" },
          {
            kind: "fork",
            branches: [
              {
                label: "No",
                box: { kicker: "Agent · Keeps going", text: "Sends listing details" },
              },
              {
                label: "Yes",
                brand: true,
                box: { kicker: "Handoff · You", text: "You get the whole story", brand: true },
              },
            ],
          },
        ],
      },
    },
    {
      type: "worth",
      label: "What that's worth",
      items: [
        {
          figure: "12 a year",
          text: "Say you lose one lead a month because nobody answered fast enough.",
        },
        {
          figure: "1 in 4",
          text: "Say one in four of those would have closed. That's 3 deals.",
        },
        { figure: "$6,000", text: "Say an average deal earns you this much." },
      ],
      total: { figure: "About $18,000", text: "a year back from faster answers" },
    },
    {
      type: "section",
      label: "09 · Four jobs every agent needs",
      heading: "You don't hire four people. We do these jobs with you.",
    },
    {
      type: "picture",
      picture: {
        src: `${PICTURES}/p10-four-jobs.png`,
        width: 1344,
        height: 752,
        alt: "The owner stands with her arms crossed beside four robots wearing signs: Coach, Librarian, Voice and Connector.",
      },
    },
    {
      type: "cards",
      columns: 2,
      numbered: "brand",
      items: [
        {
          title: "The coach",
          body: "Watches how the agent is doing each week and decides what to fix first.",
        },
        {
          title: "The librarian",
          body: "Keeps your prices, policies and answers current, so it never works from old info.",
        },
        {
          title: "The voice",
          body: "Makes sure the agent sounds like you and hands off at the right moments.",
        },
        {
          title: "The connector",
          body: "Hooks the agent into your tools so it can do things, not just answer.",
        },
      ],
    },
    {
      type: "section",
      label: "10 · Built around you",
      heading: "Agents fit your business, not the other way around",
    },
    {
      type: "list",
      style: "bullet",
      items: [
        "**Your steps.** Agents fit the way your business already runs.",
        "**Your tools stay.** Agents work inside the platforms you have now (your CRM, email, calendar, project management platform).",
        "**Your rules.** What's off limits in your field goes in from day one.",
        "**Your words.** The agent talks the way you talk to clients.",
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
          kicker: "Handoff · A person",
          text: "You step in with the whole story",
          brand: true,
        },
        note: "Each line is a key. No line, no access.",
      },
    },
    {
      type: "caption",
      text: "The agents work inside the tools you already have, and every handoff lands with a person.",
    },
    {
      type: "section",
      label: "11 · It gets better, not older",
      heading: "Grow without your costs climbing",
    },
    {
      type: "steps",
      items: [
        { title: "Everything is logged", text: "What came in, what it did, where it handed off." },
        { title: "Monthly review", text: "We go over the scorecard with you." },
        { title: "We tune it", text: "New answers, better wording, smoother handoffs." },
        { title: "We add the next one", text: "A follow-up or scheduling agent, once it pays off." },
      ],
    },
    {
      type: "p",
      text: "As you grow, more work goes to the agents instead of to new hires, so your costs stop climbing every time you get busier.",
    },
    {
      type: "picture",
      picture: {
        src: `${PICTURES}/p12-grow.png`,
        width: 1344,
        height: 752,
        alt: "The owner and a colleague go over a checklist and a rising bar chart, three small robots beside them, a dashed loop drawn around the table.",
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
    { type: "section", label: "12 · Try this", heading: "Grade the AI you have now" },
    {
      type: "p",
      text: "Pick the AI tool your business leans on most. Give it one point for every yes.",
    },
    {
      type: "list",
      style: "check",
      boxed: true,
      items: [
        "Does it answer first, before a person has to?",
        "Can it finish the job, not just reply (book, update, send)?",
        "When a person takes over, do they get the whole story?",
        "Is one person on your team responsible for it?",
        "Were its prices and answers updated in the last month?",
        "Do you know roughly how many hours it saved you last month?",
      ],
    },
    {
      type: "score",
      label: "Your score",
      items: [
        { figure: "0 to 2", text: "A tool you open, not part of how you work" },
        { figure: "3 to 4", text: "It helps, but it's leaving hours on the table" },
        { figure: "5 to 6", text: "It's built in. Time to add the next agent." },
      ],
    },
    {
      type: "p",
      text: 'Whatever you scored, your lowest "no" is the place to start.',
    },
    {
      type: "picture",
      picture: {
        src: `${PICTURES}/p14-want-help.png`,
        width: 1344,
        height: 752,
        alt: "The owner relaxes in her chair with coffee and her phone while four small robots pass notes along a dashed path, the last one holding up a finished task.",
      },
    },
    { type: "section", label: "What's next", heading: "Want help with the rest?" },
    {
      type: "p",
      text: "We'll map how your business runs, build agents into the work, and coach them with you every month so they keep getting better.",
    },
    { type: "contact", label: "Start a conversation", email: "hello@nextsketch.com" },
    {
      type: "sources",
      label: "Sources",
      items: [
        "Goldman Sachs 10,000 Small Businesses Voices survey, March 2026: 1,256 owners; 76% use AI, 14% have it fully built into core operations, 73% want more help.",
        "Thryv, AI and Small Business Adoption Report, 2026: most small business AI users report saving 11 to 40 hours a month.",
        'Dollar and hour figures marked "Say" are examples, not client results.',
      ],
    },
  ],
};
