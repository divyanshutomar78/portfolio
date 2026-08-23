/** Bid Management case study — copy from Medium image slides + live dashboard screenshots */

export const bidImg = {
  /** Live dashboard captures from planify-bid-management */
  sellRequests: "/projects/planify-bid/dash-sell-requests.png",
  buyRequests: "/projects/planify-bid/dash-buy-requests.png",
  tradeBook: "/projects/planify-bid/dash-trade-book.png",
  expiredBids: "/projects/planify-bid/dash-expired-bids.png",
  boughtBook: "/projects/planify-bid/dash-bought-book.png",
  margin: "/projects/planify-bid/dash-margin.png",
  marginStock: "/projects/planify-bid/dash-margin-stock.png",
  inventory: "/projects/planify-bid/dash-inventory.png",
  fulfillmentBuy: "/projects/planify-bid/dash-fulfillment-buy.png",
  fulfillmentSell: "/projects/planify-bid/dash-fulfillment-sell.png",
  fulfillmentBuy2: "/projects/planify-bid/dash-fulfillment-buy-2.png",
};

export const planifyBidCaseStudy = {
  href: "/planify-bid-management",
  documentTitle: "Bid Management · Divyanshu Tomar",
  title: "Bid Management",
  dek: "How I designed a system which increased productivity by 1011.1% and decreased decision making time by 90%",
  medium: {
    label: "Read on Medium",
    href: "https://medium.com/@divyanshutomar78/bid-management-case-study-3387a7a3125b",
  },
  prototype: {
    label: "View live dashboard",
    href: "https://divyanshutomar78.github.io/planify-bid-management/",
  },
  meta: [
    { label: "Role", value: "Sole UX/UI Designer" },
    { label: "Product", value: "Planify · Admin bidding" },
    { label: "Published", value: "Dec 2024" },
  ],
  overview:
    "The Planify bidding system was introduced to improve stock trading by allowing investors to place bids at specific prices, rather than only buying or selling at the price shown on the website, which was updated daily. When a bid’s criteria matched market conditions, the admin would approve the bid. I was assigned to work on the admin approval part of this system.",
  role: {
    heading: "1.0 My role",
    paragraphs: [
      "As the sole designer responsible for this project, I led the UX and UI design process from start to finish. I engaged with and conducted interviews with key stakeholders, including the CEO and the procurement team, to understand their needs and expectations for the system. I created user flows to map out key actions and collaborated with the team to brainstorm ideas and discuss potential design solutions.",
      "I then created a high-level solution, focusing on the main features and structure of the system. Afterward, I designed detailed wireframes and prototypes for each screen and interaction within the system. Finally, I tested both the high-level and in-depth solutions with the team and key stakeholders to gather feedback and refine the design.",
    ],
    processFlow: {
      label: "Design process",
      steps: [
        { label: "Stakeholder interviews" },
        { label: "User flows" },
        { label: "High-level solution" },
        { label: "Wireframes & UI" },
        { label: "Stakeholder testing" },
      ],
    },
  },
  problem: {
    heading: "1.1 The problem",
    body: "Planify needed a robust bid management system to centralize bid tracking, improve decision-making, and ensure seamless fulfillment of bids whenever the required stocks were available — whether in Planify’s inventory, with other sellers, or dealers. This system would need to handle real-time market responsiveness, provide clear categorization, and prioritize bids based on profitability and margin.",
    challenges: [
      {
        title: "Bid tracking & organization",
        body: "Without a clear system, admins struggled to monitor who was placing bids, distinguish between buy and sell requests, and track bid timestamps and duration.",
      },
      {
        title: "Profit calculation & bid evaluation",
        body: "Determining the profitability of individual bids and deciding if fulfillment aligned with Planify’s goals (different minimum margin percentages for different stocks) was complex and time-consuming.",
      },
      {
        title: "Historical data gaps",
        body: "There was no reliable way to maintain a record of completed trades or expired bids, limiting visibility into past transactions and outcomes.",
      },
      {
        title: "Categorization needs",
        body: "Admins needed tools to categorize and sort bids for faster evaluation and to prioritize high-value opportunities.",
      },
      {
        title: "Inventory matching",
        body: "Matching inventory to bids required significant manual effort, especially when fulfillment could involve stock from Planify, external dealers, or a combination of both.",
      },
      {
        title: "Real-time market responsiveness",
        body: "With stock prices fluctuating daily, admins needed to ensure timely fulfillment of bids based on market conditions.",
      },
    ],
  },
  persona: {
    heading: "1.2 User persona",
    intro:
      "This persona was created after conducting a one-on-one user interview with Anil. The insights gathered from this interview helped me gain an understanding of his daily tasks, challenges, and goals.",
    name: "Anil Sharma",
    role: "Works in Planify’s procurement team",
    age: "25",
    location: "Gurgaon",
    blurb:
      "Anil is responsible for procuring shares to maintain inventory, determining share prices, and setting optimal prices for selling shares to investors and channel partners.",
    dayFlow: {
      label: "Anil’s day before the system",
      steps: [
        { label: "Open sheets" },
        { label: "Find bids" },
        { label: "Calc margin" },
        { label: "Chase inventory" },
        { label: "Approve manually" },
      ],
    },
    challenges: [
      {
        title: "Lack of organization",
        body: "Anil currently relies on manually sifting through spreadsheets, calculating prices, and tracking active bids. This is time-consuming and prone to error.",
      },
      {
        title: "Bid status tracking",
        body: "Difficult to monitor the statuses of bids, fulfill requests, and ensure timely actions on high-priority bids.",
      },
      {
        title: "Lack of real-time data",
        body: "Anil struggles with not having access to real-time data when making decisions about share prices.",
      },
      {
        title: "Adapting to new systems",
        body: "Without experience using a structured bid management dashboard, Anil is concerned about adapting to a new system.",
      },
    ],
    goals: [
      "Quickly assess bid profitability",
      "Compare prices and make data-driven decisions",
      "Improve response times to high-value opportunities",
    ],
    needs:
      "A structured dashboard that enables him to monitor and track bids, assess bid profitability, compare prices, reduce errors, and make his role more manageable.",
  },
  research: {
    heading: "1.3 User research",
    body: "I took an iterative approach, collaborating closely with Planify’s CEO and Anil. Through multiple discussions and feedback sessions, I gained a deeper understanding of the admin’s needs and the business goals, ensuring the design was aligned with both.",
    loopFlow: {
      label: "Research loop",
      steps: [
        { label: "Interview Anil" },
        { label: "Align with CEO" },
        { label: "Sketch solution" },
        { label: "Review & revise" },
      ],
    },
  },
  hmw: {
    heading: "1.4 How might we",
    items: [
      "How might we create a system that allows admins to easily monitor, categorize, and organize buy and sell bids while tracking timestamps and durations for better visibility?",
      "How might we provide admins with access to a comprehensive history of completed trades and expired bids to improve decision-making and identify trends?",
      "How might we equip admins with tools to categorize and prioritize bids effectively, ensuring high-value opportunities are addressed first?",
      "How might we enable admins to quickly and accurately evaluate the profitability of bids while considering different margin requirements for various stocks?",
      "How might we ensure admins can respond quickly to fluctuating stock prices by providing real-time updates and tools for timely bid fulfillment?",
      "How might we simplify the process of matching bids to inventory by integrating internal stock availability and external seller options into a single interface?",
    ],
  },
  highLevel: {
    heading: "2.0 High-level solution",
    body: "To address the challenges faced by Planify’s admin team, I began with a high-level approach, dividing the solution into key workflows such as Buy Requests, Sell Requests, Margin Management, Trade Book, Bought Book, Expired Bids, and the Fulfillment Screen. Each section could address specific challenges faced by admins while ensuring scalability and efficiency.",
    moduleMap: {
      label: "System map",
      items: [
        { label: "Buy Requests", children: ["Buy fulfillment"] },
        { label: "Sell Requests", children: ["Sell fulfillment"] },
        { label: "Margin", children: ["Price rules by role"] },
        { label: "Bought Book", children: ["Future commitments"] },
        { label: "Trade Book", children: ["Completed trades"] },
        { label: "Expired Bids", children: ["Missed opportunities"] },
      ],
    },
    pillars: [
      {
        title: "Buy and sell requests",
        body: "The dashboard could separate buy and sell workflows into dedicated tabs, providing clarity and reducing operational complexity. Buy Requests would show bids to purchase stocks with requested shares, bid prices, and expiration times. Sell Requests would focus on managing bids to sell stocks, helping admins compare ask prices and prioritize high-value opportunities.",
      },
      {
        title: "Margin management",
        body: "A dedicated Margin tab could enable admins to dynamically adjust stock prices based on market conditions and user roles. Customizable pricing structures would allow margins tailored to categories such as Angel Investors or dealers — optimizing profitability while staying competitive.",
      },
      {
        title: "Fulfillment screen",
        body: "A detailed Fulfillment Screen where admins manage bid completion: review seller offers with ask prices, quantities, and margins; see Planify inventory for hybrid fulfillment; and use a real-time summary panel for stocks selected, remaining stocks, and aggregated margins.",
      },
    ],
  },
  flows: {
    heading: "2.1 Detailed user flows",
    intro:
      "Based on the proposed solution, the following user flows represent the primary actions admins take within the dashboard: fulfilling a buying bid, fulfilling a selling bid, and completing fulfillment using multiple sources.",
    buying: {
      title: "Fulfilling a buying bid",
      visual: {
        label: "Buying bid flow",
        steps: [
          { label: "Buy Requests" },
          { label: "Select bid", note: "Filter by margin / urgency" },
          { label: "Fulfillment" },
          { label: "Choose source" },
          { label: "Confirm" },
          { label: "Trade Book" },
        ],
      },
      sourceBranch: {
        label: "Fulfillment sources",
        before: [{ label: "Open bid" }],
        branches: [
          { label: "External seller", note: "Dealer or investor ask" },
          { label: "Planify inventory", note: "Internal stock" },
          { label: "Combine sources", note: "Hybrid allocation" },
          { label: "Bought Book", note: "Commit for later" },
        ],
        after: [{ label: "Confirm" }, { label: "Trade Book" }],
      },
      steps: [
        {
          title: "Access the Buy Requests tab",
          body: "Navigate to Buy Requests to view all active buy bids.",
        },
        {
          title: "Select a bid",
          body: "Filter or sort bids based on margin, bid price, urgency, or expiration time.",
        },
        {
          title: "Open the Fulfillment Screen",
          body: "Review available sellers, Planify’s internal inventory, and a Bought Book entry option for future commitments.",
        },
        {
          title: "Choose fulfillment method(s)",
          body: "Fulfill from an external dealer or investor; from Planify’s inventory; combine both sources; or create a Bought Book entry when immediate fulfillment is not possible.",
        },
        {
          title: "Complete the fulfillment",
          body: "Confirm the transaction. The completed bid is logged in the Trade Book.",
        },
      ],
      methods: [
        {
          title: "External dealer or investor",
          body: "Select shares from sellers listed with ask price, margin, and quantity. Allocate from one seller or split across many to maximize profitability.",
        },
        {
          title: "Planify inventory",
          body: "Use internal stock partially or entirely, checking availability and corresponding margins.",
        },
        {
          title: "Combine sources",
          body: "For example, fulfill 70% from external sellers and 30% from inventory. Track blended margin and profit in the Summary Panel.",
        },
        {
          title: "Bought Book entry",
          body: "If stocks are insufficient, log a future purchase commitment so high-priority bids are honored once supply arrives.",
        },
      ],
    },
    selling: {
      title: "Fulfilling a selling bid",
      visual: {
        label: "Selling bid flow",
        steps: [
          { label: "Sell Requests" },
          { label: "Select bid" },
          { label: "Review details" },
          { label: "Allocate", note: "Buyer match or inventory" },
          { label: "Confirm" },
          { label: "Trade Book" },
        ],
      },
      steps: [
        {
          title: "Access the Sell Requests tab",
          body: "Dedicated sell workflow keeps buy and sell work separate and focused.",
        },
        {
          title: "Select a bid",
          body: "Filter or search by price, profitability, or expiration time.",
        },
        {
          title: "Review bid details",
          body: "Open the Fulfillment Screen with buyers and internal inventory details.",
        },
        {
          title: "Allocate stocks",
          body: "Match to a buying bid, or add stocks to Planify’s internal inventory.",
        },
        {
          title: "Finalize the fulfillment",
          body: "Confirm the transaction to log it in the Trade Book.",
        },
      ],
    },
  },
  deepDive: {
    heading: "3.0 Revisiting the solution",
    body: "This phase went deeper into each section of the system — reimagining how the admin would interact with various elements to improve efficiency and clarity. The dashboard was divided into Buy Requests, Sell Requests, Trade Book, Expired Bids, Bought Book, and Margin.",
    tabs: [
      {
        title: "Buy & Sell Requests",
        body: "Admins switch between tabs to work on one fulfillment type at a time, reducing confusion.",
      },
      {
        title: "Trade Book",
        body: "A record of all fulfilled bids for a transparent, traceable history of transactions.",
      },
      {
        title: "Expired Bids",
        body: "Lists expired bids so admins can analyze missed opportunities and refine strategy.",
      },
      {
        title: "Bought Book",
        body: "Future purchase commitments when a high-priority bid cannot be fulfilled immediately.",
      },
      {
        title: "Margin",
        body: "Set market prices dynamically for roles or user groups. Defining profit structures — complex enough to warrant its own case study.",
      },
    ],
    tableColumns: {
      heading: "Detailed bid information table",
      body: "Each request tab displayed bid data in a detailed table. Key columns included:",
      items: [
        {
          title: "User details",
          body: "Investor name and role (e.g. Angel Investor) to identify who placed the bid.",
        },
        {
          title: "Order type",
          body: "Lot, open order, or block — clarifying format and requirements.",
        },
        {
          title: "Shares and lot size",
          body: "Requested shares and minimum lot size for scale and constraints.",
        },
        {
          title: "Pending time",
          body: "Countdown to expiration so admins can prioritize bids nearing expiry.",
        },
        {
          title: "Market price & bid price",
          body: "Market Price is set via the Margin Screen and can vary by role. Bid Price is what the investor is willing to pay.",
        },
        {
          title: "Margin & total profit",
          body: "Margin as a percentage; Total Profit in rupees (profit per share × shares) for prioritizing high-value bids.",
        },
      ],
    },
    fulfillment: {
      heading: "Take action & fulfillment workflow",
      body: "Each bid row featured a Take Action button into a fulfillment screen with:",
      visual: {
        label: "Take action path",
        steps: [
          { label: "Bid table" },
          { label: "Take" },
          { label: "Allocate sources" },
          { label: "Summary panel" },
          { label: "Approve" },
          { label: "Trade Book" },
        ],
      },
      items: [
        {
          title: "Seller bids",
          body: "All available seller bids for the stock — name, role, quantity, ask, margin, profit — with quantity inputs to maximize profit.",
        },
        {
          title: "Planify inventory",
          body: "Internal stock for hybrid fulfillment alongside external sellers.",
        },
        {
          title: "Bought Book entry",
          body: "Commit to a future purchase when inventory or sellers are insufficient.",
        },
      ],
    },
    summary: {
      heading: "Real-time summary panel",
      body: "A right-side Summary Panel updated as the admin entered quantities:",
      visual: {
        label: "Summary live loop",
        steps: [
          { label: "Enter quantity" },
          { label: "Stocks selected" },
          { label: "Remaining" },
          { label: "Blended margin" },
          { label: "Approve" },
        ],
      },
      items: [
        { title: "Stocks needed", body: "Total shares required to complete the bid." },
        {
          title: "Stock selected",
          body: "Running total chosen across sellers and inventory.",
        },
        {
          title: "Remaining stocks",
          body: "Difference between required and selected.",
        },
        {
          title: "Margin & profit",
          body: "Blended / weighted-average margin and total profit across mixed sources, then Approve to log the bid in the Trade Book.",
        },
      ],
    },
    filters: {
      heading: "Search and filter options",
      body: "Given the high volume of bids, the dashboard included robust search and filters:",
      visual: {
        label: "Decision path",
        steps: [
          { label: "Scan table" },
          { label: "Filter / sort" },
          { label: "Compare margin" },
          { label: "Prioritize" },
          { label: "Take action" },
        ],
      },
      items: [
        { title: "Margin", body: "Sort by profit margin for the best opportunities." },
        { title: "Total profit", body: "Rank by expected rupee profit." },
        {
          title: "Bid & market price",
          body: "Filter on favorable price points.",
        },
        {
          title: "Pending time",
          body: "Act first on bids nearing expiration.",
        },
      ],
    },
  },
  ia: {
    heading: "3.1 Information architecture",
    body: "The system was divided into multiple pages, each serving a specific purpose, designed to be intuitive and scalable.",
    diagram: {
      label: "Information architecture",
      root: {
        label: "Planify Admin Dashboard",
        children: [
          {
            label: "Buy Requests",
            children: [{ label: "Buy Fulfillment" }],
          },
          {
            label: "Sell Requests",
            children: [{ label: "Sell Fulfillment" }],
          },
          { label: "Trade Book" },
          { label: "Expired Bids" },
          { label: "Bought Book" },
          { label: "Margin" },
          { label: "Inventory" },
        ],
      },
    },
    sitemap: {
      label: "Page inventory",
      items: [
        { label: "Buy Requests", children: ["Buy Fulfillment"] },
        { label: "Sell Requests", children: ["Sell Fulfillment"] },
        { label: "Margin" },
        { label: "Bought Book" },
        { label: "Trade Book" },
        { label: "Fulfillment" },
        { label: "Expired Bids" },
      ],
    },
    tree: [
      "Buy Requests → Buy Fulfillment",
      "Sell Requests → Sell Fulfillment",
      "Margin",
      "Bought Book",
      "Trade Book",
      "Fulfillment",
      "Expired Bids",
    ],
    features: [
      {
        title: "Tab-based navigation",
        body: "Key sections organized into tabs for seamless switching, reducing cognitive load.",
      },
      {
        title: "Categorized data",
        body: "Each page focuses on a single task or data set, ensuring clarity.",
      },
      {
        title: "Dynamic data panels",
        body: "Real-time updates on margins, profits, and inventory.",
      },
      {
        title: "Scalability",
        body: "Pagination, filtering, and sorting for large volumes.",
      },
    ],
    workflow:
      "Pages like Buy Requests and Sell Requests include detailed bid tables organized left-to-right to mirror the admin’s decision-making process. Action buttons like Take Action and Approve guide users to the next step.",
    rowFlow: {
      label: "Table reading order",
      steps: [
        { label: "User" },
        { label: "Stock" },
        { label: "Shares" },
        { label: "Prices" },
        { label: "Margin / profit" },
        { label: "Take" },
      ],
    },
    feedback: [
      "The Download CSV option was added after the sales team asked to export bid data for external analysis and reporting.",
      "Based on input from sales members, we introduced additional columns to enhance bid visibility and analysis — tuning the system to Planify’s real workflows.",
    ],
  },
  tables: {
    heading: "3.2 Rationale for using tables",
    body: "Tables were chosen as the primary format for bid data because of their efficiency, readability, and familiarity. Given the data-heavy nature of the dashboard, they supported quick scanning, comparisons, and decision-making.",
    items: [
      {
        title: "Efficient organization of large data sets",
        body: "User details, stock information, timestamps, and metrics sit in a clean grid — one place, without multiple screens or excessive scrolling.",
      },
      {
        title: "Ease of scanning and comparison",
        body: "Read across a row for one bid; down a column to compare margin or total profit across many.",
      },
      {
        title: "Advanced data interactions",
        body: "Sorting, filtering, and pagination keep large volumes responsive and clutter-free.",
      },
      {
        title: "Scalability",
        body: "As bid volume grows, pagination and the ability to add or reorder columns avoid a full redesign.",
      },
      {
        title: "Visual hierarchy",
        body: "Bold headers, alternating row colors, and clear column dividers draw attention to margin and total profit without losing uniformity.",
      },
    ],
  },
  ui: {
    heading: "4.0 UI design",
    body: "The live dashboard is the shipped design — aligned with Planify’s brand (primary action purple #7924BD), with tabbed navigation across Sell Request, Buy Requests, Trade Book, Expired Bids, Bought Book, Fulfillment, and Margin.",
    tabs: [
      {
        id: "sell",
        src: bidImg.sellRequests,
        label: "Sell Request",
        note: "Seller bids with margin, total profit, pending time, and Take Action into fulfillment.",
      },
      {
        id: "buy",
        src: bidImg.buyRequests,
        label: "Buy Requests",
        note: "Incoming buy bids sorted by profitability — pending timers highlight urgency.",
      },
      {
        id: "fulfill-buy",
        src: bidImg.fulfillmentBuy,
        label: "Fulfillment",
        note: "Seller bids + Planify inventory + summary panel (shares needed, blended cost, margin) and Bought Book commitment.",
      },
      {
        id: "fulfill-sell",
        src: bidImg.fulfillmentSell,
        label: "Fulfillment · sell",
        note: "Allocate sell-side volume against buyer demand or inventory.",
      },
      {
        id: "trade",
        src: bidImg.tradeBook,
        label: "Trade Book",
        note: "Completed trades with status, margin, profit, and invoice download.",
      },
      {
        id: "margin",
        src: bidImg.margin,
        label: "Margin",
        note: "Inventory price, group selling, CP margin/price, and volume rules per stock.",
      },
      {
        id: "margin-stock",
        src: bidImg.marginStock,
        label: "Stock margin rules",
        note: "Per-stock pricing and volume-based margin rules.",
      },
      {
        id: "expired",
        src: bidImg.expiredBids,
        label: "Expired Bids",
        note: "Missed opportunities for post-mortems and strategy.",
      },
      {
        id: "bought",
        src: bidImg.boughtBook,
        label: "Bought Book",
        note: "Future purchase commitments when inventory isn’t ready yet.",
      },
      {
        id: "inventory",
        src: bidImg.inventory,
        label: "Inventory",
        note: "Lots with bought price and purchase date for hybrid fulfillment.",
      },
    ],
    hierarchy: {
      heading: "Data organization and hierarchy",
      body: "Given the complexity of the data, specific principles kept the interface usable despite density:",
      items: [
        {
          title: "Column grouping",
          body: "Related columns sit together — user details first, then stock information, order type, and financial metrics.",
        },
        {
          title: "Hierarchy and emphasis",
          body: "Margin and Total Profit sit prominently toward the end of each row for quick prioritization.",
        },
        {
          title: "Whitespace",
          body: "Generous spacing around cells keeps dense data distinguishable without feeling cramped.",
        },
        {
          title: "Icons and labels",
          body: "Icons used sparingly — Lot and stock icons as visual shorthand next to order types and quantities.",
        },
      ],
    },
  },
  outcomes: {
    heading: "5.0 Outcomes",
    body: "After shipping, the same operator could clear far more volume with less time per decision.",
    timeFlow: {
      label: "Time per bid",
      steps: [
        { label: "Before", note: "8–10 minutes · spreadsheets" },
        { label: "After", note: "<1 minute · dashboard" },
      ],
    },
    capacityFlow: {
      label: "Daily capacity",
      steps: [
        { label: "54 bids", note: "Old throughput" },
        { label: "600 bids", note: "New throughput" },
      ],
    },
    items: [
      {
        title: "1. Time saved",
        body: "By reducing the processing time from 8–10 minutes per bid to under 1 minute, the system enables a single user to handle up to 600 bids daily. This streamlines the process, improves efficiency, and increases capacity.",
      },
      {
        title: "2. Productivity increase",
        body: "Previously, a user could handle only 54 bids in the time it now takes to handle 600. The productivity increase of 1011.1% highlights the improvement in managing more bids in the same time frame.",
        calc: {
          label: "Calculation",
          lines: [
            "Old Bids Handled = 54 bids",
            "New Bids Handled = 600 bids (since each bid now takes 1 minute)",
            "Productivity increase = ((New Bids − Old Bids) / Old Bids) × 100",
          ],
          result: "which is equal to 1011.1%",
        },
      },
      {
        title: "3. Decrease in decision-making time",
        body: "Previously each decision took 10 minutes. With the new system, each decision takes 1 minute — a 90% decrease — enabling faster, data-driven decisions.",
        calc: {
          label: "Calculation",
          lines: [
            "Old time taken = 10 mins",
            "Now = 1 min",
            "Decrease in decision making time = ((Old − New) / Old) × 100",
          ],
          result: "which is equal to 90%",
        },
      },
    ],
  },
  stats: [
    { value: "1011.1%", label: "Productivity increase" },
    { value: "90%", label: "Decrease in decision-making time" },
    { value: "<1 min", label: "Per bid (was 8–10 min)" },
    { value: "600", label: "Bids handled daily" },
  ],
};

export const planifyBidMediaIds = [
  "bid-cs-overview-sell",
  "bid-cs-overview-buy",
  "bid-cs-flow-fulfill-buy",
  "bid-cs-flow-fulfill-sell",
  "bid-cs-sell",
  "bid-cs-buy",
  "bid-cs-fulfill-buy",
  "bid-cs-fulfill-sell",
  "bid-cs-trade",
  "bid-cs-margin",
  "bid-cs-margin-stock",
  "bid-cs-expired",
  "bid-cs-bought",
  "bid-cs-inventory",
] as const;
