const IMG = "https://framerusercontent.com/images/";
const VID = "https://framerusercontent.com/assets/";
const LOCAL = "/projects/planify";

export const planifyImg = {
  originalLogin: `${IMG}QpHxRtHIxvWz5UDrR8RWHJDltT8.png`,
  signupFlow: `${IMG}8kbn5uQ8xHn8aSjOjbwYkTz28k.png`,
  moneycontrol: `${IMG}3hoKS0CFzTKilozB84QFugt1oQ.png`,
  flipkart: `${IMG}ABCjkvnIYjtN5oDOkdbEllM6sA.png`,
  slack: `${IMG}6m0umK7IPGHRMb0JIDUTc1DpPk.png`,
  wireframeA: `${IMG}Dacy9B3QPciuwRrALSy8euam0.png`,
  wireframeB: `${IMG}0Ai7OyGiST0aX6XlnpNV1B4rLO4.png`,
  wireframeC: `${IMG}Jc1ebjTunhCKWMypuXWgGOaAEQ.png`,
  wireframeD: `${IMG}L37GSnzRO1pfgIQITdLR51nkVrE.png`,
  wireframeE: `${IMG}2AWMuP2n3KWfm4SkLWy3OgpJ1HY.png`,
  grid: `${IMG}U5eWSoWgMn7wpzDsUd3NRLGMhQg.png`,
  finalLogin: `${IMG}PxVmBrIFyxsMTFqNPjjPLILvI44.png`,
  finalPhone: `${IMG}SrF0RXy0yEYw10eJxyOr0uWjIo.png`,
  finalPin: `${IMG}k6xaHiOFiemxtknODzr8em7poKU.png`,
  metricsPoster: `${IMG}5ILRvlYXf72kHSVHqpa3snGzjU.jpg`,
  /** Homepage Recent Work slideshow */
  recentVci: `${IMG}urCAyrS0PdyPca9xDwZEqQG35Y.png`,
  recentDuplicates: `${IMG}MsZ8NhehhcC7X3sQifUB4ycFIQ.png`,
  /** Homepage Case Studies · Planify product gallery */
  recentFulfillment: `${IMG}HIP7sZT3R54liRrpGzZf8Cricc.png`,
  recentStockDetails: `${IMG}xrjEgdfIgxE0uG7yKBmMAPaE.png`,
  recentInventory: `${IMG}Pj8NK4OGfdwyi2apqujBpKdhwI.png`,
  recentBids: `${IMG}qw20oVnfK72exb9SeVOim9Q2Y0.png`,
  /** Local assets from Media/Planify — folders define sequence order */
  kycFrames: [1, 2, 3, 4, 5, 6, 7, 8, 9].map(
    (n) => `${LOCAL}/kyc/wireframe-${n}.png`,
  ),
  sidebarFrames: [
    `${LOCAL}/sidebar/phone-call.png`,
    `${LOCAL}/sidebar/email-thread.png`,
    `${LOCAL}/sidebar/notes.png`,
  ],
  callFrames: [4, 5, 6, 7].map((n) => `${LOCAL}/call/frame-${n}.png`),
};

export const planifyVid = {
  original: `${VID}RmgDt2TWIeAeY7Ll7zvvfpN9B9g.mp4`,
  research: `${VID}NQWr8J3CmcJ2Fp2kOdjudt3Bc.mp4`,
  prototype: `${VID}8Lc4okqULreJilcjWaR4rwKsWw.mp4`,
  final: `${VID}JNWh56KR6QFohTA47M2oxyhJkVU.mp4`,
  bid: `${LOCAL}/bid.mp4?v=2`,
  bidPoster: `${LOCAL}/bid-poster.png`,
};

export const planifyCaseStudy = {
  href: "/planify-onboarding",
  documentTitle: "Planify · Divyanshu Tomar",
  title: "Planify",
  dek: "How I moved Planify’s signup conversion from 2.81% to 8.44%, with a peak of 10.32%.",
  prototype: {
    label: "View prototype",
    href: "https://www.figma.com/proto/NBlsAMTqreR89uURYIBPF4/Portfolio-Showcase?page-id=0%3A1&node-id=1-23&viewport=461%2C331%2C0.06&t=ccB36LFur1lunUcm-1&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=1%3A23&show-proto-sidebar=1",
  },
  meta: [
    { label: "Role", value: "Lead UX/UI Designer" },
    {
      label: "Team",
      value: "2 frontend engineers, 1 backend engineer, 1 project manager",
    },
    { label: "Dates", value: "Jan 2024 – March 2025" },
  ],
  problem:
    "Planify was getting plenty of traffic, but the investor base was not growing with it. Signup conversion sat at 2.81%. People arrived curious and left before they had an account. The login and signup flow was the leak.",
  sections: {
    objectives: {
      heading: "1.0 Business objectives",
      body: "The job was to make login and signup shorter, clearer, and easier to finish. Success would show up in conversion, drop-off, time-on-step, and whether people actually used Google login once they could see it.",
      metrics: [
        {
          title: "Signup conversion",
          body: "Whether the new flow actually moved people from visit to account.",
        },
        {
          title: "Step drop-off",
          body: "Where people abandoned, especially around role selection and PIN setup.",
        },
        {
          title: "Time per step",
          body: "Whether each screen got faster than the original flow, not just prettier.",
        },
        {
          title: "Alternate login",
          body: "Whether Google and other shortcuts got used once they were visible.",
        },
      ],
    },
    originalFlow: {
      heading: "1.1 Original signup and login",
      body: "I watched 50+ Microsoft Clarity sessions of people trying to sign up. The original path asked for a role first — through a modal or the header dropdown — then email, Google, or WhatsApp, then verification, then a password and PIN. Role was a wall before anyone had a reason to care.",
    },
    research: {
      heading: "1.2 User research",
      body: "Before drawing screens I sat with seven people on the team who used the product the way investors do. The same frictions showed up over and over: role too early, Google login easy to miss, too many steps, and the feeling of starting over after logout.",
      quotes: [
        {
          quote:
            "After signing up as an employee, I expected my role to be remembered. Every time I logged in I had to select it again.",
          name: "Shubh",
        },
        {
          quote:
            "Choosing a role at the very beginning felt overwhelming. I didn’t know how it would change the experience.",
          name: "Akshat",
        },
        {
          quote:
            "Every step added more time, and I just wanted to get started. It felt unnecessarily complicated.",
          name: "Vishal",
        },
        {
          quote:
            "The Google and WhatsApp icons were too small. I didn’t even notice Google login at first.",
          name: "Shubham",
        },
        {
          quote:
            "There were moments where the page seemed to hang. It made me wonder if I should start over or leave.",
          name: "Yash",
        },
        {
          quote:
            "After logging out, I expected to return where I left off. Having to re-enter details was frustrating.",
          name: "Satyam",
        },
      ],
    },
    personas: {
      heading: "1.3 Personas",
      body: "The interviews turned into three people I kept on the desk while designing. They are not the whole market. They are the three ways the old flow failed.",
      items: [
        {
          name: "Meera Jain",
          role: "Small business owner · Delhi · 34",
          blurb:
            "Wants to be guided. Will not guess what a role means, and will not rush a decision that feels like it might lock her in.",
          goals: "Understand each step. Avoid a choice that bites her later.",
          needs: "Plain language on role. Progressive disclosure, not a quiz at the door.",
        },
        {
          name: "Arjun Sharma",
          role: "Financial analyst · Delhi · 29",
          blurb:
            "Works long hours in numbers. Treats extra screens as a tax. If it is slow, he leaves.",
          goals: "Sign up in as few steps as possible. Skip anything that feels ceremonial.",
          needs: "A short path and one obvious next action on every screen.",
        },
        {
          name: "Rohan Patel",
          role: "Digital marketer · Delhi · 23",
          blurb:
            "Moves fast and looks for the login he already knows. If Google is hidden, he will suffer through email and blame the product.",
          goals: "Get in with Google. Never pick a role twice.",
          needs: "A visible Google shortcut and one job per screen.",
        },
      ],
    },
    baseline: {
      heading: "1.4 Baseline metrics",
      body: "While the original flow was live, traffic was not the problem. Follow-through was.",
      stats: [
        { value: "683,000", label: "Page views" },
        { value: "66,000", label: "Unique visitors" },
        { value: "1,860", label: "Signups" },
        { value: "2.81%", label: "Conversion" },
      ],
    },
    competitors: {
      heading: "1.5 Competitor findings",
      body: "I looked at how finance and high-intent products handle the first minute. The pattern is simple: if the product is useful before login, a modal is fine. If the product starts after login, give it a page.",
      items: [
        {
          name: "Moneycontrol",
          note: "Login lives in a modal. Mobile or social first (Google, Facebook, Apple), then OTP, then the rest of the details.",
          src: planifyImg.moneycontrol,
        },
        {
          name: "Flipkart",
          note: "A dedicated login surface. Email or mobile in one field, auto-detected, then OTP.",
          src: planifyImg.flipkart,
        },
        {
          name: "Slack",
          note: "A quiet, dedicated page. Email first, then Google or Apple. Nothing else competes with the field.",
          src: planifyImg.slack,
        },
      ],
      analysis:
        "Planify’s useful work happens after login. Browsing is not the product. So the flow became a discrete page, not a modal you can dismiss and forget.",
    },
    findings: {
      heading: "2.0 Findings",
      body: "Research and competitor work collapsed into four things the redesign had to fix.",
      items: [
        {
          title: "Role too early",
          body: "Asking people to pick Angel Investor, Partner, or Contributor before they had an account made them stall. They did not know what the choice would change.",
        },
        {
          title: "Google was invisible",
          body: "The shortcut most people wanted was smaller than the legal copy. They took the long email path or left.",
        },
        {
          title: "Too many gates",
          body: "Role, email, OTP, password, PIN, role again. The account was not the goal. Surviving the form was.",
        },
        {
          title: "The product starts after login",
          body: "A dedicated page treats signup as the front door. A modal treats it as an interruption. Planify needed a front door.",
        },
      ],
    },
    strategies: {
      heading: "2.1 Strategies",
      body: "I kept a separate login page, with a light overlay on the marketing site so the ask was still obvious. Then I reordered the work.",
      items: [
        {
          title: "Credentials first",
          body: "Email or Google comes before personalization. Prove you are a person, then tell us who you are.",
        },
        {
          title: "Role at the end",
          body: "Role selection moved to the last step, after the account exists. It became a preference, not a password.",
        },
        {
          title: "Google at full size",
          body: "Google login sits next to email, same visual weight. WhatsApp is there if you want it. Neither is a footnote.",
        },
        {
          title: "Verify after identity",
          body: "OTP still happens. It happens after someone has committed an email, not as a maze in the middle of a role picker.",
        },
        {
          title: "Angel Investor, already chosen",
          body: "The last screen still asks for a role. Angel Investor is pre-selected, because that is who most people on Planify actually are.",
        },
      ],
    },
    flows: {
      heading: "2.2 Redefined user flow",
      body: "Signup and sign-in share the same first screen. The old flow branched too early. The new one collects the fewest facts, then splits only when it has to.",
    },
    wireframes: {
      heading: "2.3 Wireframes",
      body: "Low-fidelity screens went to the team before visual design. The argument was the sequence, not the illustration.",
    },
    system: {
      heading: "3.0 Design system",
      body: "I set layout grids and breakpoints so the same login could hold together from a phone to a wide desktop without a one-off layout for each step.",
      gridNote:
        "XS 4-column fluid · S 6-column · M–XL 12-column, 16px gutters.",
    },
    components: {
      heading: "3.1 Components",
      body: "Fields, OTP, buttons, and social login were built as reusable pieces so the flow could flex across breakpoints without redrawing every state.",
    },
    finals: {
      heading: "3.2 Final designs",
      body: "Once the sequence held up, I took it to high fidelity and a clickable prototype. The test was whether a new investor could get in without asking what to do next.",
    },
    impact: {
      heading: "4.0 Impact",
      body: "We shipped in phases over a month. After the new flow had been live for a month, I compared it to the month before.",
      stats: [
        { value: "8.44%", label: "Avg conversion, up from 2.81%" },
        { value: "10.32%", label: "Peak conversion in a day" },
        { value: "9s / 47s", label: "Avg time to login / signup" },
        { value: "28%", label: "Drop-off, down from 55%" },
        { value: "2.8×", label: "Google login usage" },
      ],
    },
  },
};

export const planifyMediaIds = [
  "planify-cs-original",
  "planify-cs-original-vid",
  "planify-cs-moneycontrol",
  "planify-cs-flipkart",
  "planify-cs-slack",
  "planify-cs-metrics-vid",
  "planify-cs-flow",
  "planify-cs-wire-a",
  "planify-cs-wire-b",
  "planify-cs-wire-c",
  "planify-cs-wire-d",
  "planify-cs-wire-e",
  "planify-cs-grid",
  "planify-cs-final-login",
  "planify-cs-final-phone",
  "planify-cs-final-pin",
  "planify-cs-final-vid",
  "planify-cs-proto-vid",
] as const;
