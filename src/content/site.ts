/**
 * All site copy, links, and media live here.
 *
 * To change a photo later:
 * 1. Put the file in public/projects/<project-id>/
 * 2. Replace the `src` string below with "/projects/<project-id>/your-file.jpg"
 *
 * Current image/video URLs point at the ryry.io CDN so the template
 * looks identical. Swap them for your own assets before you publish.
 */

import { planifyImg, planifyVid } from "./planify";
import { bidImg } from "./planifyBid";

const CDN = "https://cdn.prod.website-files.com/57cfb23b904ea6421ee1b8ea/";
const CDN2 = "https://cdn.prod.website-files.com/62e5ba690e35f8b0082536e7/";

function img(file: string) {
  return `${CDN}${file}`;
}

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
    { label: "Instagram", href: "https://www.instagram.com/ryanmiyoshi/" },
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
        { type: "image", src: bidImg.fulfillmentBuy },
        {
          type: "sequence",
          frames: planifyImg.sidebarFrames,
          intervalMs: 2200,
          contain: true,
        },
        { type: "image", src: bidImg.tradeBook },
        { type: "image", src: bidImg.margin },
        { type: "video", src: planifyVid.prototype, full: true },
        {
          type: "sequence",
          frames: planifyImg.callFrames,
          intervalMs: 1200,
          contain: true,
        },
        { type: "image", src: bidImg.inventory },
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
      dates: "",
      media: [
        { type: "image", src: "/projects/metaminds/linear.png" },
        { type: "image", src: "/projects/metaminds/stripe.png" },
        {
          type: "video",
          src: "/projects/metaminds/saas-ui-1.mp4",
          poster: "/projects/metaminds/saas-ui-1-poster.png",
          full: true,
        },
        { type: "image", src: "/projects/metaminds/attio.png" },
        { type: "image", src: "/projects/metaminds/figma.png" },
        { type: "image", src: "/projects/metaminds/framer.png" },
        { type: "image", src: "/projects/metaminds/raycast.png" },
        {
          type: "video",
          src: "/projects/metaminds/saas-ui-3.mp4",
          poster: "/projects/metaminds/saas-ui-3-poster.png",
          full: true,
        },
        { type: "image", src: "/projects/metaminds/notion.png" },
        { type: "image", src: "/projects/metaminds/vercel.png" },
        { type: "image", src: "/projects/metaminds/loom.png" },
        { type: "image", src: "/projects/metaminds/intercom.png" },
        { type: "image", src: "/projects/metaminds/datadog.png" },
        { type: "image", src: "/projects/metaminds/webflow.png" },
        { type: "image", src: "/projects/metaminds/arc.png" },
      ],
    },
    {
      id: "archive-scraps",
      title: "Archive & Scraps",
      description: "Some truly random stuff.",
      tags: "Type Design / Illustration / Branding / 3D / Etc.",
      dates: "2010 – 2022",
      media: [
        { type: "image", src: img("657596d0b4b3de864775ef27_roadway.png") },
        { type: "image", src: img("657596d0f22229e900313c68_roadway-1.png") },
        { type: "image", src: img("607d0ae49205e07e8c674d81_art64.png") },
        { type: "image", src: img("62887a78c80173386b2505fd_ryry-regular.png") },
        { type: "image", src: img("609f43de40136528d608bd61_one.jpg") },
        { type: "image", src: img("609f43de8458753f976f387c_two.jpg") },
        { type: "image", src: img("63f6859c47b99f722c3bd7fc_2020.gif") },
        {
          type: "image",
          src: img("6084a565db95580f0bf875cd_Untitled_Artwork-9.png"),
        },
        { type: "image", src: img("607cb63211006fe37b1b80c2_rebrand.gif") },
        { type: "image", src: `${CDN2}62e5ba690e35f80b7a253a5f_dd_preview.jpg` },
        { type: "image", src: `${CDN2}62e5ba690e35f873a0253a7e_cube.jpg` },
        { type: "image", src: img("63cb9f941fe6f520464973e3_yoko.jpg") },
        { type: "image", src: img("63f68680cfc033761eca83ea_Untitled-2.png") },
        { type: "image", src: img("6084a56627241edc0c3d98f5_r2-webflow-2b.png") },
        { type: "image", src: img("63cb9a6bb627335d1b0edeb4_billboard.jpg") },
      ],
    },
  ] satisfies Project[],
};

export const allMediaIds = site.projects.flatMap((project) =>
  project.media.map((_, index) => `${project.id}-${index}`),
);
