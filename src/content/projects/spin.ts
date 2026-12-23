import type { Project } from "./types";

export const spin: Project = {
  slug: "spin",
  name: "Spin",
  headline: "Spin: shared laundry without the wait",
  summary: "One booking system across a phone, the washing machine and the hallway, so residents stop queueing for a free drum.",
  accent: "blue",
  year: "2026",
  timeline: "Sep to Oct 2026",
  domain: "Shared living",
  role: "Research, interface design, branding",
  sample: true,
  hero: { alt: "Drawing of a shirt turning inside a washing machine drum", art: "drum" },
  links: [],
  sections: [
    {
      id: "problem",
      name: "The problem",
      title: "Nobody knows when a machine is free",
      intro: "Shared laundry rooms run on guesswork. Residents carry a full basket down three floors to find out whether there is space.",
      blocks: [
        {
          type: "table",
          columns: ["What people use", "Cost to set up", "Shows a free machine", "Holds your turn"],
          highlight: 3,
          rows: [
            { name: "Paper sheet", kind: "Taped to the door", cells: ["Free", false, true] },
            { name: "Group chat", kind: "One per floor", cells: ["Free", true, false] },
            { name: "Coin timer", kind: "On each machine", cells: ["Low", true, false] },
            { name: "Smart plug", kind: "Added later", cells: ["Low", true, false] },
            { name: "Building app", kind: "Run by the landlord", cells: ["High", true, true] },
          ],
          note: "Compared by watching five shared laundry rooms for a week.",
        },
        { type: "text", paragraphs: ["The sheet holds a turn but nobody trusts it. The chat shows what is free but nobody can claim it. The one tool that does both needs a landlord to buy it for the whole building."] },
      ],
    },
    {
      id: "research",
      name: "Research",
      title: "What a week in the laundry room showed",
      intro: "We sat in the room, asked people what they were waiting for, and then surveyed the rest of the building.",
      blocks: [
        {
          type: "gallery",
          caption: "Research photos",
          pictures: [
            { alt: "Two residents talking about their laundry routine", art: "interview" },
            { alt: "A row of four washing machines with one running", art: "room" },
            { alt: "Residents waiting beside a machine", art: "queue" },
            { alt: "Sticky notes sorted into groups", art: "notes" },
            { alt: "The paper sign-up sheet on the laundry room door", art: "wall" },
          ],
        },
        {
          type: "stats",
          items: [
            { value: 62, suffix: "%", label: "walked down and found nothing free" },
            { value: 41, suffix: "%", label: "have had their washing moved by someone else" },
            { value: 18, suffix: "%", label: "use the paper sheet every time" },
            { value: 3, label: "trips to finish one load, on average" },
          ],
          note: "Survey of 48 residents.",
        },
        {
          type: "personas",
          intro: "Two people shaped most decisions.",
          people: [
            {
              name: "Meera", age: 21, about: "Second-year student, third floor", tags: ["Always on her phone", "Plans late"],
              wants: ["Wash between classes", "Know before she walks down", "Share a load with a friend"],
              struggles: ["Machines taken at night", "Sheets nobody follows"],
              needs: ["Live status", "A turn that is really held", "A nudge when it is done"],
            },
            {
              name: "Joseph", age: 58, about: "Caretaker, ground floor", tags: ["No new apps", "Keeps the peace"],
              wants: ["Fewer arguments", "Fewer knocks on his door"],
              struggles: ["Settling who was first", "Machines left full overnight"],
              needs: ["One place everyone can see", "Nothing to install", "Big, plain text"],
            },
          ],
        },
      ],
    },
    {
      id: "insights",
      name: "Insights",
      title: "People wanted certainty more than speed",
      intro: "Most would happily wait an hour if they knew it was an hour. We turned each frustration into something to design for.",
      blocks: [
        {
          type: "flip",
          hint: "Select a card to see what we did about it",
          cards: [
            { need: "Knowing first", problem: "You only learn it is full once you are standing there", opportunity: "Show live status where people already are" },
            { need: "A fair turn", problem: "A name on paper can be crossed out", opportunity: "Hold the machine until its owner arrives" },
            { need: "Something for everyone", problem: "Older residents and guests skip the app", opportunity: "Put the same information on the wall" },
            { need: "Letting go", problem: "Finished loads sit there and block the next person", opportunity: "Remind the owner, then tell the next in line" },
          ],
        },
        { type: "callout", label: "How might we", text: "let a whole building share six machines without anyone standing guard over theirs?" },
      ],
    },
    {
      id: "solution",
      name: "The solution",
      title: "One turn, visible in three places",
      intro: "Spin shows the same booking on a phone, on the machine and in the hallway. Each place has a single job.",
      blocks: [
        {
          type: "touchpoints",
          items: [
            { name: "Phone", title: "Book and be reminded", text: "Pick a free machine, hold it for ten minutes, and get a nudge when the load is done.", picture: { alt: "A phone showing a booking", art: "phone" } },
            { name: "Machine", title: "Check in and start", text: "The display shows whose turn it is. Tap your key fob and the drum unlocks.", picture: { alt: "The display on a washing machine", art: "display" } },
            { name: "Hallway", title: "See it at a glance", text: "A board by the stairs lists every machine, so nobody needs a phone to join in.", picture: { alt: "A status board on a wall", art: "wall" } },
          ],
        },
        {
          type: "screens",
          tabs: [
            {
              name: "Phone", text: "Everything a resident does, from finding a machine to collecting a load.",
              screens: [
                { name: "Machines", note: "What is free right now", screen: "machines" },
                { name: "Book", note: "Hold one for ten minutes", screen: "book" },
                { name: "Running", note: "Time left, not a spinner", screen: "running" },
                { name: "Done", note: "Hand over to the next person", screen: "done" },
              ],
            },
            { name: "Machine", text: "Readable from two metres away, with one action on screen.", screens: [{ name: "Check-in", note: "Whose turn it is", screen: "panel" }] },
            { name: "Hallway", text: "No interaction at all. It only has to be right.", screens: [{ name: "Status board", note: "All six machines", screen: "board" }] },
          ],
        },
        {
          type: "brand",
          wordmark: "spin",
          typeface: { name: "Inter", styles: "Medium, Semibold, Bold" },
          main: [{ name: "Water", hex: "#36C5F0" }, { name: "Foam", hex: "#A4E5F8" }, { name: "Drum", hex: "#111212" }],
          states: [{ name: "Free", hex: "#2FBC81" }, { name: "Held", hex: "#ECB22E" }, { name: "Overdue", hex: "#E01E5A" }],
        },
        { type: "pair", pictures: [{ alt: "Launch poster for Spin", art: "poster" }, { alt: "Spin billboard above a street", art: "billboard" }] },
      ],
    },
    {
      id: "impact",
      name: "Impact",
      title: "From guarding a machine to forgetting about it",
      intro: "Walk through one load, step by step, to see what changes.",
      blocks: [
        {
          type: "stages", before: "Without Spin", after: "With Spin",
          items: [
            { name: "Check", before: "Walk down three floors to look", after: "Glance at the phone or the hallway board" },
            { name: "Claim", before: "Leave a basket on the lid and hope", after: "Hold the machine for ten minutes" },
            { name: "Start", before: "Find the right coins", after: "Tap the key fob" },
            { name: "Wait", before: "Come back twice to check", after: "See the time left from anywhere" },
            { name: "Collect", before: "Find your clothes on the floor", after: "Get a reminder before the next person does" },
          ],
        },
        { type: "callout", label: "What I learned", text: "The hallway board mattered more than the app. Trust came from everyone seeing the same thing." },
        { type: "text", paragraphs: ["Designing for Joseph kept the whole system honest. If a feature only worked for people with the app, it was not finished."] },
      ],
    },
  ],
};
