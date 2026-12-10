/**
 * What the diagrams say: decision-log **#60** (the Ink Orbit diagram
 * language) and **#61** (visuals may carry labels, sample names, sample
 * numbers and generic tool names; supersedes #30's no-text rule and
 * Rule 4.3 as applied to visuals).
 *
 * **Everything here is inside a visual, and about NextSketch's work.**
 * The names, figures and tool names are samples of the jobs the site
 * describes, drawn the way the owner-supplied "Ink Orbit Features"
 * reference draws its own (labels, sample people, sample numbers). None
 * of it is a claim about a client, a result or an integration, and
 * nothing outside the visuals reads from this file: site copy still
 * states only real facts (Rule 4.3). The reference's own sample content
 * (its placeholder brand, its sample copy) does not ship.
 *
 * **V4 (decision-log #91, V4 unit 07): the six What we do diagrams on
 * Home are the V4 Home board's close-ups, word for word**, their
 * accessible names included (from the board's markup): intake triage,
 * marketing automation (new), weekly reporting, quotes and proposals,
 * document and data entry, product support, drawn for law firms and real
 * estate teams with sample names and figures, never a real client (#61).
 * The process map is the Home board's too (#90). The rest, the dormant
 * build-from-scratch and finish-what-someone-started diagrams, are the
 * builder's DRAFT of 2026-10-15. No caption outside a visual reads from
 * here, so editing a string moves nothing but the diagram it sits in.
 *
 * `label` on each diagram is what assistive tech hears: the diagram's
 * root is `role="img"` (or `role="group"` where it has controls) and
 * this is its accessible name, so every sample string inside it is
 * read once, as a sentence, rather than as a list of fragments.
 *
 * Mono labels are written in sentence case and set uppercase in CSS,
 * the way every mono micro-label on the site is. Decision-log #19 binds
 * every string (no em dashes); Rule 3.2's gate scans this file.
 */

/** Words every before-and-after diagram shares. */
export const DIAGRAM_WORDS = {
  before: "Before",
  after: "After",
  agent: "Agent",
  /** The hub's label where the job is an automation (#91, the board's). */
  automation: "Automation",
} as const;

/**
 * The Why section's visual: a process being mapped (#55's body copy).
 * Since #90 (V4 unit 06, Process mapping) its accessible name and the
 * legend's by-hand line are the V4 Home board's ("the work we take off
 * your plate", not "where an agent goes", since the map leads to any of
 * the three steps), and the last step is `done`: its tag is drawn in
 * the done colour, as on the board (call O8; #80, green marks done
 * states in visuals).
 */
export const PROCESS_MAP = {
  label:
    "A process map of one request, from inbox to done, in six steps. Three of them are repeated by hand: reading and sorting the request, finding the customer, and drafting the reply. Those three are marked as the work we take off your plate. Pricing the job stays with a person.",
  title: "Process map",
  route: "One request, inbox to done",
  legend: {
    request: "The request",
    byHand: "Repeated by hand: what we take off your plate",
  },
  steps: [
    { name: "Request comes in", tag: "Start", byHand: false },
    {
      name: "Read and sort it",
      tag: "By hand",
      detail: "30 a day",
      byHand: true,
    },
    {
      name: "Find the customer",
      tag: "By hand",
      detail: "30 a day",
      byHand: true,
    },
    { name: "Price the job", tag: "A person", byHand: false },
    {
      name: "Draft the reply",
      tag: "By hand",
      detail: "25 a day",
      byHand: true,
    },
    { name: "Reply sent", tag: "Done", byHand: false, done: true },
  ],
} as const;

/**
 * What we do (#01) on Home, item 01 (decision-log #91, V4 unit 07): intake
 * triage at a law firm. Overnight, four ways in (calls, texts, web forms,
 * email), each met by the automation; every morning, four lanes. It
 * replaces the agentic page's email triage (#57, #60), a crowded inbox.
 * The V4 Home board's close-up, word for word.
 */
export const INTAKE_TRIAGE = {
  label:
    "Intake triage at a law firm. Overnight, messages come in four ways: calls, texts, web forms and email, and the automation is there at each one. Every morning they are sorted into four lanes: 2 urgent ones flagged for a lawyer, a court notice and a new injury case; 6 new cases and 27 client messages with their replies drafted; and 13 newsletters and promotions archived.",
  in: { kicker: "Coming in", title: "Overnight" },
  out: { kicker: "Every morning", title: "Sorted" },
  /** The four ways in, top to bottom. `icon` picks the glyph. */
  channels: [
    { icon: "phone", name: "Calls", sample: "Missed: Dana Ruiz" },
    { icon: "text", name: "Texts", sample: "Can we move my consult?" },
    { icon: "form", name: "Web forms", sample: "New inquiry: custody" },
    { icon: "mail", name: "Email", sample: "Hearing moved to Friday" },
  ],
  /**
   * The four lanes, top to bottom. `icons` are the channels the lane's
   * sample came in by; `draft` marks the replies drafted; the urgent
   * lane is the diagram's one coral emphasis.
   */
  lanes: [
    { label: "Urgent", count: "2", icons: ["mail", "phone"], sample: "Court date, injury case", urgent: true },
    { label: "New cases", count: "6", icons: ["form", "phone"], sample: "Custody, estate plan", draft: true },
    { label: "Clients", count: "27", icons: ["text", "mail"], sample: "Reschedules, updates", draft: true },
    { label: "Archived", count: "13", icons: ["mail"], sample: "Newsletters, promos" },
  ],
  draftTag: "Draft",
} as const;

/**
 * What we do, item 02 (#91): marketing automation for a real estate
 * team, new in V4. One new listing and six jobs done by hand become four
 * drafts scheduled for approval; replies go to intake triage (the
 * diagram's one coral emphasis). The V4 Home board's close-up.
 */
export const MARKETING_AUTOMATION = {
  label:
    "Marketing automation for a real estate team, before and after. Before: one new listing and six things to do by hand, from social posts to the buyer email and the open house invite. After: an automation has drafted the posts, the email to 214 buyers and the invite, and scheduled them for approval. Replies go straight to intake triage.",
  before: {
    title: "1 new listing",
    group: { label: "To do by hand", count: "6" },
    rows: [
      { name: "Instagram post", note: "Write it, pick the photos" },
      { name: "Facebook post", note: "Write it again" },
      { name: "Buyer email", note: "Find the list, write it" },
      { name: "Open house invite", note: "Design it, send it" },
      { name: "Website", note: "Add the listing" },
      { name: "Replies", note: "Answer each one by hand" },
    ],
  },
  after: {
    title: "Scheduled",
    group: { label: "Ready to approve", count: "4" },
    rows: [
      { name: "Instagram post", note: "Thu 9:00" },
      { name: "Facebook post", note: "Thu 9:00" },
      { name: "Email to 214 buyers", note: "Thu 10:00" },
      { name: "Open house invite", note: "Sat 1:00 to 3:00" },
    ],
    replies: { name: "Replies", note: "Go straight to intake triage" },
    draftTag: "Draft",
  },
} as const;

/**
 * What we do, item 03 (#91): weekly reporting. The week's report
 * putting itself together on Monday morning, drawn in the product-build
 * composition (`ProductBuildDiagram`) the dormant build-from-scratch
 * diagram uses: two automations at work inside it, the trends chart
 * still being drawn, and a timeline at Monday 7:50. It replaces #57's
 * four tools and one delivered report. The V4 Home board's close-up.
 */
export const WEEKLY_REPORT = {
  label:
    "Weekly reporting: the week's report putting itself together on Monday morning, with no one building it. Two automations work inside it, one pulling the week's numbers and one writing the summary, while the trends chart is still being drawn. A timeline runs from pull to chart to write to send, and it is 7:50 on Monday.",
  window: "Weekly report",
  progress: "Week 42",
  modules: {
    list: "This week",
    chart: "Trends",
    assistant: "Summary",
  },
  agents: ["Pulls numbers", "Writes summary"],
  building: "Drawing",
  phases: ["Pull", "Chart", "Write", "Send"],
  today: "Mon 7:50",
} as const;

/**
 * What we do, item 04 (#91): quotes and proposals at a law firm. A
 * client's request becomes a drafted quote, routed to an attorney (the
 * diagram's one coral emphasis). It reworks the agentic page's quoting
 * and intake (#57, #60) for the board's law firm. The V4 Home board's
 * close-up.
 */
export const QUOTES_PROPOSALS = {
  label:
    "Quotes and proposals at a law firm, before and after. Before: a client asks in their own words what a will and trust would cost, with their house moved into the trust before May. After: an agent has pulled out the details, drafted quote Q-1042 for $2,750, and routed it to attorney Maya Kim to approve.",
  before: {
    title: "New request",
    from: "Ana Reyes",
    initials: "AR",
    /** The message, with the details the agent pulls out marked. */
    message: [
      { text: "Hi! What would " },
      { text: "a will and trust", detail: true },
      { text: " cost us? We want " },
      { text: "our house", detail: true },
      { text: " in the trust " },
      { text: "before May", detail: true },
      { text: ". Thanks!" },
    ],
    attachment: "deed.pdf",
  },
  after: {
    title: "Draft quote",
    number: "Q-1042",
    status: "Draft",
    lines: [
      { item: "Will and trust, 2 people", amount: "$2,400" },
      { item: "Deed into the trust", amount: "$350" },
    ],
    totalLabel: "Total",
    total: "$2,750",
    routedLabel: "Routed to",
    person: "Maya Kim",
    role: "Attorney",
    initials: "MK",
  },
} as const;

/**
 * What we do, item 05 (#91): document and data entry for a real estate
 * team. A pile of transaction files becomes the transaction system's
 * rows, each checked in the done colour (call O8), with nothing retyped
 * (the diagram's one coral emphasis). Reworked from the agentic page's
 * accounting example (#57, #60). The V4 Home board's close-up.
 */
export const DOCUMENT_ENTRY = {
  label:
    "Document and data entry for a real estate team, before and after. Before: a pile of 23 files, purchase agreements, inspections, addenda and earnest money receipts. After: an agent has read them and filled in the transaction system, property, price and closing date, with nothing retyped by hand.",
  before: {
    title: "23 files",
    files: ["Addendum 2.pdf", "Inspection.pdf", "Earnest money.jpg", "Purchase agreement.pdf"],
  },
  after: {
    title: "Transactions",
    columns: ["Property", "Price", "Closing"],
    rows: [
      ["12 Oak Ln", "$425,000", "Nov 30"],
      ["88 Pine Ct", "$612,500", "Dec 4"],
      ["5 Lake Dr", "$389,900", "Dec 9"],
      ["310 Elm St", "$299,000", "Dec 12"],
    ],
    entered: "23 entered",
    retyped: "0 retyped",
  },
} as const;

/** `/services/product#new-product`: a product taking shape, agents inside. */
export const BUILD_FROM_SCRATCH = {
  label:
    "Build from scratch: a new product taking shape. Its sign-in, navigation and request list are built, its reports screen is still being drawn, and two agents work inside it, one sorting requests and one drafting replies. A timeline runs from map to build to validate to live, at week 5 of 8.",
  window: "Your product",
  progress: "Week 5 of 8",
  modules: {
    list: "Requests",
    chart: "Reports",
    assistant: "Replies",
  },
  agents: ["Sorts requests", "Drafts replies"],
  building: "Building",
  phases: ["Map", "Build", "Validate", "Live"],
  today: "Today",
} as const;

/** `/services/product#product-completion`: half built, assessed, finished. */
export const FINISH_STARTED = {
  label:
    "Finish what someone started: a half-built product being assessed. A written assessment marks what to keep, what to fix and what is missing: keep sign-in and hosting, fix payments, build the admin and the tests. A progress bar runs from 70% built to launch.",
  window: "Their product",
  modules: {
    signIn: "Sign-in",
    payments: "Payments",
    admin: "Admin",
    tests: "Tests",
  },
  assessment: {
    title: "Assessment",
    items: [
      { area: "Sign-in", verdict: "Keep", state: "keep" },
      { area: "Hosting", verdict: "Keep", state: "keep" },
      { area: "Payments", verdict: "Fix", state: "fix" },
      { area: "Admin", verdict: "Missing", state: "missing" },
      { area: "Tests", verdict: "Missing", state: "missing" },
    ],
  },
  built: "70% built",
  launch: "Launch",
} as const;

/**
 * What we do, item 06 (#91): product support for a law firm's client
 * portal after launch. Its load time, watched live: one spike (slow
 * uploads, the diagram's one coral emphasis) caught and fixed, the
 * done states in the done colour (call O8), and three tiles under the
 * chart. It reworks AI Product Development's ongoing support chart (#53,
 * #60, #75), and its weekly-users scrubber retires. The V4 Home board's
 * close-up.
 */
export const PRODUCT_SUPPORT = {
  label:
    "Product support for a law firm's client portal after launch. An agent watches its load time live. One spike, slow uploads, was caught and fixed, and since the fix pages load in 0.8 seconds instead of 2.4. Under the chart: uptime is 99.98%, with one bar per day and the slow day marked; there are no errors today; and 4 updates shipped this month.",
  title: "Client portal",
  live: "Live",
  loadTime: { label: "Load time", value: "2.4s" },
  spike: "Slow uploads",
  fixed: "Fixed",
  now: { label: "Now", value: "0.8s" },
  uptime: { label: "Uptime", value: "99.98%" },
  tiles: [
    { label: "Today", value: "0 errors" },
    { label: "This month", value: "4 updates" },
  ],
  /** One uptime bar per day, the slow day marked (0-based). */
  days: 20,
  slowDay: 7,
} as const;
