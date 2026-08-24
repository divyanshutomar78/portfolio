/**
 * All site copy, links, and media live here.
 *
 * To change a photo later:
 * 1. Put the file in public/projects/<project-id>/
 * 2. Replace the `src` string below with "/projects/<project-id>/your-file.jpg"
 */

import { planifyImg, planifyVid } from "./planify";
import { bidImg } from "./planifyBid";

export type MediaItem =
  | { type: "image"; src: string; dark?: boolean }
  | { type: "video"; src: string; poster?: string; full?: boolean }
  | {
      type: "sequence";
      frames: string[];
      intervalMs?: number;
      contain?: boolean;
      dark?: boolean;
    };

export type Project = {
  id: string;
  title: string;
  description: string;
  tags: string;
  dates: string;
  media: MediaItem[];
  caseStudies?: { href: string; label: string; external?: boolean }[];
};

export const site = {
  name: "Divyanshu Tomar",
  title: "Divyanshu Tomar · Design @ SITA",
  emailDisplay: "Divyanshu Tomar — divyanshutomar78@gmail.com",
  nav: {
    twitter: { label: "Twitter", href: "https://x.com/div_designs" },
    about: { label: "About / Contact", href: "/about-contact" },
    work: { label: "Work", href: "/" },
  },
  social: [
    { label: "Twitter", href: "https://x.com/div_designs" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/divyanshutomar78" },
  ],
  hero: {
    body: "Hi, I'm Divyanshu — a product designer at SITA. I work on design systems and complex aviation products.",
    bodyMore:
      "Before this I shipped websites and product experiences at a fintech. I take messy, high-stakes problems and turn them into systems teams can actually ship.",
    sign: "–Divyanshu",
  },
  about: {
    photo: "/projects/about/me.jpg",
    paragraphs: [
      "My name is Divyanshu Tomar. I’m a product designer focused on complex workflows — the kind where data, decisions, and edge cases pile up and people need clarity more than decoration. I care about research, systems thinking, and shipping work that holds up once real operators touch it.",
      "Right now I design at SITA on aviation products and a tokenised design system used across the suite. Before that I was at Planify, where I redesigned investor onboarding (moving signup conversion from 2.81% to 8.44%, with a peak of 10.32%) and built the admin bid management system that lifted productivity by over 10× and cut decision-making time by about 90%.",
      "I write about UX process, design tokens, and stakeholder research on Medium. If you’d like to say hi, send me a note at divyanshutomar78@gmail.com",
    ],
    sign: "-Divyanshu",
    awardsTitle: "Writing",
    awards: [
      {
        label: "Bid Management Case Study",
        href: "https://medium.com/@divyanshutomar78/bid-management-case-study-3387a7a3125b",
      },
      {
        label: "Planify Onboarding Case Study",
        href: "https://medium.com/@divyanshutomar78/planify-onboarding-casestudy-f2c652b32ab3",
      },
      {
        label: "Design Tokens 101",
        href: "https://medium.com/@divyanshutomar78/design-tokens-101-0a386c507e4b",
      },
    ],
    interviewsTitle: "Elsewhere",
    interviews: [
      {
        label: "Medium",
        href: "https://medium.com/@divyanshutomar78",
      },
      {
        label: "Dribbble",
        href: "https://dribbble.com/divyanshutomar78",
      },
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/divyanshutomar78",
      },
      {
        label: "Twitter / X",
        href: "https://x.com/div_designs",
      },
    ],
  },
  projects: [
    {
      id: "sita",
      title: "SITA",
      description:
        "I started at SITA in March 2025. For the first 5–6 months I worked on Safety Cube, shipping UX features with one other designer and a team of developers. Then I moved to the design system team to design a tokenised design system that served the entire suite of products, alongside work on two other products: eWAS+ and Mission Watch.",
      tags: "Design System / Product Design / GitHub / Figma Plugin / AI / Etc.",
      dates: "March 2025 – Current",
      media: [
        { type: "image", src: "/projects/sita/frame-1.png" },
        { type: "image", src: "/projects/sita/frame-3.png" },
        {
          type: "video",
          src: "/projects/sita/variables.mp4",
          full: true,
        },
        { type: "image", src: "/projects/sita/frame-2.png" },
        {
          type: "video",
          src: "/projects/sita/all-pages.mp4",
          full: true,
        },
        {
          type: "video",
          src: "/projects/sita/action-menu.mp4",
          poster: "/projects/sita/frame-1.png",
          full: true,
        },
        {
          type: "video",
          src: "/projects/sita/showing-product.mp4",
          full: true,
        },
        { type: "image", src: "/projects/sita/frame-4.png" },
      ],
    },
    {
      id: "planify",
      title: "Planify",
      description:
        "Planify is a product-based fintech startup. I worked on their app, website, dashboard, onboarding, KYC, and more — shipping over 50 features across a tenure of more than a year.",
      tags: "Onboarding / Product Design / Investment / KYC / Etc.",
      dates: "Jan 2024 – March 2025",
      caseStudies: [
        { href: "/planify-onboarding", label: "View case study" },
        { href: "/planify-bid-management", label: "View case study 2" },
      ],
      media: [
        { type: "image", src: bidImg.sellRequests },
        {
          type: "video",
          src: planifyVid.bid,
          poster: planifyVid.bidPoster,
          full: true,
        },
        {
          type: "sequence",
          frames: planifyImg.kycFrames,
          intervalMs: 1600,
          contain: true,
        },
        { type: "image", src: bidImg.buyRequests },
        {
          type: "video",
          src: planifyVid.research,
          poster: planifyImg.metricsPoster,
          full: true,
        },
        {
          type: "sequence",
          frames: planifyImg.sidebarFrames,
          intervalMs: 2200,
          contain: true,
        },
        { type: "image", src: bidImg.fulfillmentBuy },
        { type: "image", src: bidImg.tradeBook },
        { type: "image", src: bidImg.margin },
        { type: "video", src: planifyVid.prototype, full: true },
        { type: "image", src: bidImg.inventory },
        {
          type: "sequence",
          frames: planifyImg.callFrames,
          intervalMs: 1200,
          contain: true,
        },
        { type: "image", src: planifyImg.originalLogin },
        { type: "image", src: planifyImg.finalLogin },
      ],
    },
    {
      id: "metaminds",
      title: "Metaminds",
      description:
        "Metaminds is up next. I'll add the real writeup, dates, and project shots here.",
      tags: "Website Design / Icons / UI / Dashboards",
      dates: "May 2023 – Jan 2024",
      media: [
        { type: "image", src: "/projects/metaminds/aside.png" },
        { type: "image", src: "/projects/metaminds/central-hq.png" },
        {
          type: "video",
          src: "/projects/metaminds/conductor-build.mp4",
          poster: "/projects/metaminds/conductor-build-poster.png",
          full: true,
        },
        { type: "image", src: "/projects/metaminds/billow.png" },
        { type: "image", src: "/projects/metaminds/doanyai.png" },
        { type: "image", src: "/projects/metaminds/norma.png" },
        { type: "image", src: "/projects/metaminds/oqoqo.png" },
        {
          type: "video",
          src: "/projects/metaminds/displace-agency.mp4",
          poster: "/projects/metaminds/displace-agency-poster.png",
          full: true,
        },
        { type: "image", src: "/projects/metaminds/unmoth.png" },
        { type: "image", src: "/projects/metaminds/primora.png" },
        { type: "image", src: "/projects/metaminds/pool-money.png" },
        { type: "image", src: "/projects/metaminds/sprout-store.png" },
        { type: "image", src: "/projects/metaminds/tesoro.png" },
        { type: "image", src: "/projects/metaminds/on-energy.png" },
        { type: "image", src: "/projects/metaminds/lumnea.png" },
      ],
    },
  ] satisfies Project[],
};

export const allMediaIds = site.projects.flatMap((project) =>
  project.media.map((_, index) => `${project.id}-${index}`),
);
