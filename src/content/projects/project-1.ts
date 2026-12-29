import type { Project, Shot } from "./types";

/** A screen from public/projects/project-1/screens. */
const screen = (file: string, alt: string, caption: string, more: Partial<Shot> = {}): Shot =>
  ({ src: `/projects/project-1/screens/${file}.webp`, alt, caption, art: "placeholder", ...more });
const large = (file: string) => `/projects/project-1/screens/${file}-large.webp`;

export const project1: Project = {
  slug: "project-1",
  /* Shown on the cards and in the browser tab. The headline is the large heading in the case study. */
  name: "Maropost: From Free Trial to First Purchase",
  headline: "Maropost: From Free Trial to First Purchase",
  summary: "Redesigning the first steps, so a small business can try the product and buy it without waiting on a sales call.",
  accent: "blue",
  year: "2026",
  timeline: "2026. Launched in June, new signup live in December.",
  domain: "B2B SaaS for marketing, commerce and service",
  tag: "B2B SaaS",
  role: "Sole UX Designer: research, flows, interface design and prototypes",
  hero: {
    alt: "Four Maropost screens: the free trial form, the subscription plans with an order summary, the trial countdown and the security prompt",
    art: "placeholder",
    clear: true,
  },
  links: [
    { label: "See the solution", href: "#solution" },
    { label: "See the impact", href: "#impact" },
  ],
  sections: [
    {
      id: "story",
      name: "The short version",
      opening: true,
      title: "Someone starts a free trial. Nine steps later, they still haven’t seen the product.",
      blocks: [
        {
          type: "cards",
          columns: 3,
          plain: true,
          items: [
            { title: "The problem", text: "Only about 1 in 4 people who signed up reached the product. The steps weren’t wrong. They just came before people had seen any value." },
            { title: "What I did", text: "I kept the one check that mattered, a verified email, and moved security to after purchase. Then I designed a simpler first task and first purchase." },
            { title: "What changed", text: "Signup now takes three steps. Customers can buy several products in one go, and set up security after they pay." },
          ],
        },
      ],
    },
    {
      id: "problem",
      name: "The problem",
      title: "A free trial that asked for everything before showing anything",
      intro: "Maropost wanted small businesses to try and buy on their own. But they had to fill in, verify and set up a lot first.",
      blocks: [
        {
          type: "steps",
          title: "Before: nine steps",
          columns: 5,
          items: [
            { name: "Fill in the form", tag: { text: "Shortened", on: true }, shot: screen("before-1-form", "Fill in the form", "Before, step 1 of 9: fill in the form.") },
            { name: "Open the welcome email", tag: { text: "Kept", on: true }, shot: screen("before-2-welcome-email", "Open the welcome email", "Before, step 2 of 9: open the welcome email.") },
            { name: "Verify again on a second screen", tag: { text: "Removed" }, shot: screen("before-3-verify-again", "Verify again on a second screen", "Before, step 3 of 9: verify again on a second screen.") },
            { name: "Set up two-step sign-in", tag: { text: "After purchase" }, shot: screen("before-4-two-step-sign-in", "Set up two-step sign-in", "Before, step 4 of 9: set up two-step sign-in.") },
            { name: "Set a password", tag: { text: "Kept", on: true }, shot: screen("before-5-password", "Set a password", "Before, step 5 of 9: set a password.") },
            { name: "Fill in a profile", tag: { text: "Removed" }, shot: screen("before-6-profile", "Fill in a profile", "Before, step 6 of 9: fill in a profile.") },
            { name: "Save backup codes", tag: { text: "After purchase" }, shot: screen("before-7-backup-codes", "Save backup codes", "Before, step 7 of 9: save backup codes.") },
            { name: "Click back to the app", tag: { text: "Removed" }, shot: screen("before-8-back-to-app", "Click back to the app", "Before, step 8 of 9: click back to the app.") },
            { name: "Log in again", tag: { text: "Removed" }, shot: screen("before-9-log-in-again", "Log in again", "Before, step 9 of 9: log in again.") },
          ],
          note: "Recorded in September 2026, with private details hidden. It took almost four minutes.",
        },
        {
          type: "steps",
          title: "Now: three steps",
          columns: 3,
          now: true,
          items: [
            { name: "Fill in the form", text: "Three fields instead of six.", shot: screen("now-1-form", "Fill in the form", "Now, step 1 of 3: a shorter form.") },
            { name: "Verify your email", text: "One email, one button.", shot: screen("now-2-verify-email", "Verify your email", "Now, step 2 of 3: verify your email.") },
            { name: "Set a password", text: "Then you’re signed in and inside the product.", shot: screen("now-3-password", "Set a password", "Now, step 3 of 3: set a password.") },
          ],
        },
        {
          type: "funnel",
          title: "About 1 in 4 people who signed up reached the product",
          text: "The biggest drop came after the email. Half of the people who opened it never finished their profile, one of the steps the new design removes.",
          bars: [
            { name: "Submitted the trial form", percent: 100 },
            { name: "Were sent the activation email", percent: 84 },
            { name: "Opened it", percent: 60 },
            { name: "Finished their profile", percent: 30 },
            { name: "Reached the product", percent: 26 },
          ],
          note: "First weeks after launch, June to July 2026. Source: Amplitude. Fewer than 50 signups, so this shows a direction, not a precise rate.",
        },
        { type: "text", paragraphs: ["After signup came a checklist of 16 tasks. And people could only buy one product at a time."] },
      ],
    },
    {
      id: "research",
      name: "Research",
      title: "The steps weren’t wrong, they came at the wrong time",
      intro: "There were no user interviews. I used signup data from Amplitude, trial feedback from our teams, notes from customer calls and a review of the old signup. Four needs stood out.",
      blocks: [
        {
          type: "cards",
          columns: 2,
          items: [
            { title: "I have to set up security before I’ve seen anything", then: "Ask once they’re a paying customer" },
            { title: "I’ve already told you my name and company", then: "Ask once, and only for what the trial needs" },
            { title: "There are 16 tasks, and I don’t know which one matters", then: "Let people pick one product and start there" },
            { title: "I want two products, but I can only buy one at a time", then: "One page, one total, one payment" },
          ],
        },
      ],
    },
    {
      id: "solution",
      name: "The solution",
      title: "Show the product first, ask for the rest later",
      intro: "Three decisions shaped the new journey.",
      blocks: [
        { type: "heading", title: "Decision 1: how far to cut signup", text: "Our product manager brought me the problem. Four solutions were proposed, and one was finalised. I led the decision from the design side." },
        { type: "heading", small: true, title: "The four solutions proposed" },
        {
          type: "cards",
          columns: 2,
          items: [
            {
              tag: { text: "Not chosen" }, title: "1. No checks at all", text: "Email and password on the form, then straight in.",
              points: [{ name: "For", text: "The fastest way into the product." }, { name: "Against", text: "Risky for passwords, and lets in fake emails." }],
            },
            {
              tag: { text: "Finalised", on: true }, picked: true, title: "2. Verified email and password", text: "A short form, one email to verify, then a password.",
              points: [{ name: "For", text: "Removes most steps, and still proves the email is real." }, { name: "Against", text: "People still have to open one email." }],
            },
            {
              tag: { text: "Not chosen" }, title: "3. Only drop security set-up", text: "Keep today’s signup, without two-step sign-in and backup codes.",
              points: [{ name: "For", text: "The least effort and the lowest risk." }, { name: "Against", text: "The long profile form stays, so little improves." }],
            },
            {
              tag: { text: "Better for later" }, title: "4. Build our own form", text: "Replace the marketing form with one inside the product.",
              points: [{ name: "For", text: "Full control over every step." }, { name: "Against", text: "A much bigger project." }],
            },
          ],
        },
        {
          type: "text",
          paragraphs: [
            { lead: "Why option 2 was finalised.", text: "It kept the one check that mattered. Product and engineering wrote down why the other three wouldn’t work, and leadership backed option 2." },
            { lead: "When to ask for security.", text: "I compared HubSpot, Shopify, Salesforce and GitHub. None of them ask during payment, so we ask at the next sign-in after paying." },
          ],
        },
        { type: "heading", title: "Decision 2: what to show first", text: "I explored three versions of the first screen after signup." },
        {
          type: "cards",
          columns: 3,
          items: [
            {
              tag: { text: "Version 1" }, title: "Pick a product", text: "All five cards looked the same, so they were hard to tell apart.",
              shot: screen("onboarding-version-1", "Version 1: five plain product cards", "Version 1: choose a product. Every card has the same icon and time estimate.", { large: large("onboarding-version-1"), focus: "60% 0" }),
            },
            {
              tag: { text: "Dropped" }, title: "A chat assistant", text: "Helpful, but it gave trial users too much access, which would have affected the business.",
              shot: screen("onboarding-chat", "Chat assistant version with a guided conversation beside the cards", "The chat assistant I dropped: a guided conversation beside the product cards.", { large: large("onboarding-chat"), focus: "100% 0" }),
            },
            {
              tag: { text: "Version 2", on: true }, picked: true, title: "Clearer product cards", text: "Each product now shows a preview, a goal, the number of tasks and how long it takes.",
              shot: screen("onboarding-version-2", "Version 2: three product cards with previews", "Version 2: a preview, task count, goal and time estimate on each card.", { large: large("onboarding-version-2"), focus: "60% 0" }),
            },
          ],
          note: "The onboarding start screen, version by version",
        },
        { type: "heading", title: "Decision 3: how to make buying simple", text: "Show the whole cost first, and ask for security after. All three screens are live." },
        {
          type: "cards",
          columns: 3,
          items: [
            {
              title: "Before the trial ends", text: "The days left are always visible, with a direct route to plans.",
              shot: screen("trial-countdown", "Trial countdown with a button to view plans", "The trial countdown shows the days left, with a direct route to plans.", { focus: "60% 0" }),
            },
            {
              title: "Several products, one payment", text: "Every plan sits on one page with one total. Chargebee handles the payment.",
              shot: screen("plans-two-products", "Plans for two products with one order summary", "Plans for two products, one order summary and one total.", { focus: "60% 0" }),
            },
            {
              title: "Security after purchase", text: "The prompt says why it’s needed and how long it takes.",
              shot: screen("security-after-purchase", "Security set-up prompt shown after purchase", "Security set-up appears once the customer is on a paid plan. It says why, and how long it takes.", { focus: "50% 0" }),
            },
          ],
          note: "Small details may differ from the released screens",
        },
      ],
    },
    {
      id: "beyond",
      name: "Beyond the trial",
      title: "The same idea, later in the journey",
      intro: "I also designed what happens after the first purchase. Cancellation shows it best.",
      blocks: [
        {
          type: "cards",
          columns: 1,
          items: [
            {
              tag: { text: "First version, September 2026" }, text: "To take a request back, people had to contact support.",
              shot: screen("cancel-first-version", "First version: cancellation requested, with no way to undo it", "The first version: a clear status, but no way to undo it.", { ratio: 1576 / 169 }),
            },
            {
              tag: { text: "Live since November 2026", on: true }, picked: true, text: "Now they can withdraw it themselves.",
              shot: screen("cancel-with-withdraw", "New version: cancellation requested, with a withdraw button", "The current version: the same status, with a way back.", { ratio: 984 / 172 }),
            },
          ],
        },
        {
          type: "cards",
          columns: 3,
          plain: true,
          items: [
            { tag: { text: "Ready to build" }, text: { lead: "Downgrade.", text: "Ask from the plans page, and undo it before it starts." } },
            { tag: { text: "Designed" }, text: { lead: "Failed payments.", text: "A week of full access, with a prompt to retry or update the card." } },
            { tag: { text: "Designed" }, text: { lead: "Plan limits.", text: "A message only when an action is blocked, not on every visit." } },
          ],
        },
      ],
    },
    {
      id: "impact",
      name: "Impact",
      title: "From nine steps to three, and straight into the product",
      intro: "People can now sign up and buy without a sales call.",
      blocks: [
        {
          type: "table",
          columns: ["Moment", "Before", "After", "Status"],
          highlight: 2,
          rows: [
            { name: "Sign up", cells: ["Nine steps", "Three steps", "Live"] },
            { name: "Security", cells: ["Set up before a password", "The next sign-in after paying", "Live"] },
            { name: "Buying", cells: ["One product per checkout", "Several products, one payment", "Live"] },
            { name: "First task", cells: ["One checklist, 16 tasks", "One product, 4 to 8 tasks", "Designed"], quiet: true },
          ],
        },
        { type: "text", paragraphs: ["The new signup went live in December 2026, so it’s too early for results. The number to beat is 26% of signups reaching the product."] },
        { type: "callout", label: "Key learning", text: "Timing is a design decision. The same step can feel like protection or like a barrier, depending on when you ask." },
        { type: "text", paragraphs: ["Next, I would test the new onboarding with real trial users, and check the journey on mobile and for accessibility."] },
      ],
    },
  ],
  closing: { title: "Thanks for reading", name: "Mishthi Negi, UX Designer", note: "Screens are design mockups with demo data." },
};
