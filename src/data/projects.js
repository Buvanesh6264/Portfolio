// Plain data only (no JSX or asset imports): vite.config.ts also reads this file
// to generate a static page for each project at build time.
// Optional screenshots for a project page: put the files in public/screens/ and add
//   images: [{ title: "Dashboard", src: "/screens/dashboard.webp" }],
export const projectTypes = ["All", "Client Work", "Personal"];

export const projects = [
  {
    slug: "nbfc-microfinance-erp",
    title: "Multi-Company NBFC & Microfinance ERP",
    type: "Client Work",
    images: [
      { title: "Dashboard", src: "/screens/mfi-dashboard.webp" },
      { title: "Gold stock", src: "/screens/mfi-gold.webp" },
      { title: "Loan product", src: "/screens/mfi-loanproduct.webp" },
      { title: "Roles", src: "/screens/mfi-roles.webp" },
      { title: "Insurance", src: "/screens/mfi-insurance.webp" },
    ],
    summary:
      "One lending platform, customised for several finance companies: group, product and gold loans, collections, accounting, HR and payroll in a single system.",
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Redis"],
    overview:
      "A complete operations system for finance companies that lend to groups of members through branches. It follows a loan from the first member visit to the final repayment, and keeps the accounts, staff and reports in step along the way.",
    problem:
      "Each finance company runs its own branches, loan products, approval levels and branding, but the core lending work is the same. Maintaining a separate product for each would mean fixing every bug many times. Money also moves daily through field staff, so every step has to be checked and traceable.",
    flow: [
      { title: "Enrol", text: "A field officer enrols the member with KYC documents, photos and a co-applicant." },
      { title: "Verify", text: "Branch and area managers review the member. The number of approval levels is configurable." },
      { title: "Approve loan", text: "The application passes through staged approval, with field assessment checks before release." },
      { title: "Disburse", text: "The branch pays out the loan, and the repayment schedule and accounting entries are created." },
      { title: "Collect", text: "Field staff record repayments. They reach the accounts only after a manager approves them." },
      { title: "Close the day", text: "The branch clears its end-of-day checklist and locks the date before moving to the next one." },
    ],
    modules: [
      { title: "Product loans", text: "Mobile and product loans sold through partner shops: shop and member approval, disbursement, collections, pre-closure, and phone lock requests that need approval." },
      { title: "Mortgage gold loans", text: "Ornaments recorded by karat, net weight and photo, with daily rates, schemes and interest slabs. Covers gold hubs, bank pledge, custody tracking, return and auction." },
      { title: "HR and payroll", text: "Monthly payroll built from salary components, paid days and loss of pay, with a preview before the bulk run, payslips, history and revert. Staff loan and salary advance recoveries are linked to it." },
      { title: "Attendance and field tracking", text: "Face-verified punch in and out within an allowed radius, shifts, holidays, leave, permissions, regularization and live tracking of field staff." },
      { title: "Employee lifecycle", text: "Onboarding, documents, confirmation, promotion, increment, transfer, performance reviews, claims, exit clearance and final settlement." },
      { title: "Group loans", text: "Member enrolment with KYC, centers and groups, staged approval, disbursement, repayment schedules, renewal and closure." },
      { title: "Collections", text: "Demand sheets, bulk and single collection, arrears, advance and early closure." },
      { title: "Accounting", text: "Chart of accounts, receipts, payments, contra and journal vouchers, day book, bank day book, profit and loss, and balance sheet." },
      { title: "Credit bureau check", text: "CRIF High Mark reports are pulled for a member before lending, with a log of every check and an export file for bureau reporting." },
      { title: "Super Admin control", text: "One panel above all companies: create a company, set its plan and limits, switch modules and features on or off, and follow payments, health, traffic, updates and backups." },
      { title: "Branches and roles", text: "Region, division, area, branch, center and group, with each user's data limited to the branches they are allowed to see." },
      { title: "Reports", text: "Demand, portfolio, collection, gold, HR, accounting and management reports with Excel and PDF export." },
    ],
    highlights: [
      { title: "Payroll tied to attendance", text: "Paid days and loss of pay feed the salary, components can follow a percentage with a ceiling, and the whole month can be previewed before it is run. A wrong run can be reverted." },
      { title: "Every gold item is traceable", text: "Each ornament has its own weight, value, photos and custody status, so its place is known from branch to hub to bank and back to the customer." },
      { title: "One product, many companies", text: "Each company has its own database, and the Super Admin decides which modules it gets, so a new company does not need a new codebase." },
      { title: "Maker-checker everywhere", text: "Collections recorded by field staff need a manager's approval before they count. Early closures and refunds follow the same rule." },
      { title: "End-of-day locking", text: "Each branch works on its own business date. Pending approvals or a missing cash count stop the day from closing, so past figures cannot shift quietly." },
      { title: "Accounting that posts itself", text: "Disbursements and collections create their own ledger entries, with markers that prevent the same entry from posting twice." },
      { title: "Permissions as data", text: "Admins build roles from page and button permissions, with branch scope and field masking, without a code change." },
    ],
    contribution:
      "I work across the stack on this as part of the team. My work includes the mortgage gold loan module (schemes, collections, bank pledge, auction and reports), product loan flows (loan tracker, edit requests, shop transfers, pre-closure), staff loans, salary advances and travel claims, accounting reports such as profit and loss, balance sheet and bank day book, end-of-day reports, and the admin control panel.",
  },
  {
    slug: "highmark-credit-gateway",
    title: "High Mark Credit Report Gateway",
    type: "Client Work",
    images: [
      { title: "Dashboard", src: "/screens/hm-dashboard.webp" },
      { title: "Customers", src: "/screens/hm-customers.webp" },
      { title: "Reports", src: "/screens/hm-reports.webp" },
      { title: "API docs", src: "/screens/hm-api.webp" },
    ],
    summary:
      "An API gateway and admin panel for CRIF High Mark credit reports: lenders call one simple API, and usage is billed from a prepaid wallet.",
    technologies: ["Fastify", "TypeScript", "React", "Prisma", "MySQL"],
    overview:
      "The gateway sits between lending software and the CRIF High Mark credit bureau. It checks each request, fetches the report, charges the customer's wallet and stores the result, while an admin panel controls customers, keys, prices and payments.",
    problem:
      "The bureau's own format is strict and detailed, and every report costs money. Connecting each lending system directly would repeat the same work, spread the credentials around and make it hard to see who used what.",
    flow: [
      { title: "Request", text: "The lending system sends the borrower's details and consent with its API key." },
      { title: "Check", text: "The key, wallet balance and required details are checked before the bureau is contacted." },
      { title: "Fetch", text: "The request is converted to the bureau's format, and the reply back to a simple one." },
      { title: "Charge", text: "The wallet is charged only when a report or a clear no-record answer comes back." },
      { title: "Store", text: "The report is saved in the same step as the charge, so the two always match." },
    ],
    modules: [
      { title: "Credit report API", text: "One endpoint to fetch a report, plus wallet balance and recent reports for each customer." },
      { title: "Customers and API keys", text: "Create customers, issue keys and see each one's usage." },
      { title: "Prepaid wallet", text: "Payments, receipts, a running ledger and customer statements." },
      { title: "Reports", text: "Every report pulled, with filters, a detail view and CSV export." },
      { title: "Settings", text: "Pricing, admin users, a bureau connection check and a test pull." },
    ],
    highlights: [
      { title: "No double charging", text: "Repeating a request with the same reference returns the stored report free, and a failed bureau call is never charged." },
      { title: "Balances that stay correct", text: "The customer's balance is locked while it changes, so requests arriving together cannot overspend the wallet." },
      { title: "Sensitive details protected", text: "Aadhaar numbers are stored masked." },
    ],
  },
  {
    slug: "b2b-service-platform",
    title: "B2B Service Platform",
    type: "Client Work",
    images: [
      { title: "Dashboard", src: "/screens/b2b-dashboard.webp" },
      { title: "Orders", src: "/screens/b2b-orders.webp" },
      { title: "Products", src: "/screens/b2b-products.webp" },
      { title: "Supplier workload", src: "/screens/b2b-allocation.webp" },
    ],
    summary:
      "A B2B supply platform with an admin panel, two mobile apps and a public website, connecting hotels, suppliers and delivery agents from order to payment.",
    technologies: ["React", "TypeScript", "Flutter", "Fastify", "MySQL", "MQTT"],
    website: "https://innex.in/",
    overview:
      "The platform coordinates the daily supply of fresh food to hotels, such as chicken, eggs, fish, mutton, fruits and vegetables. Hotels order, the system splits each order across suppliers, and delivery agents take it straight from supplier to hotel with no warehouse in between.",
    problem:
      "Fresh stock has short deadlines, one supplier may not cover a whole order, and three different parties need to know what happens next. Payment is cash or credit, so what each hotel owes and what each supplier is due must always be exact.",
    flow: [
      { title: "Order", text: "A hotel picks products and a delivery date. Cutoff times decide which dates are possible." },
      { title: "Allocate", text: "The system proposes nearby suppliers, and the admin can split one order between several." },
      { title: "Prepare", text: "Each supplier approves its share, prepares it and marks it ready for pickup." },
      { title: "Deliver", text: "An agent collects from each supplier, then sees the hotel's details and heads there." },
      { title: "Confirm", text: "The hotel shares a one-time code to prove the delivery was received." },
      { title: "Settle", text: "Cash or credit is recorded, and hotel, supplier and agent balances update." },
    ],
    modules: [
      { title: "Admin panel", text: "Orders, supplier allocation, approvals, pricing, offers, payments, live tracking, employees with role permissions, website content and reports." },
      { title: "Hotel mobile app", text: "Flutter app for hotels: browse by category, see offers, order for a delivery date, save addresses on a map and follow orders and the ledger." },
      { title: "Delivery agent app", text: "Flutter app for agents: assigned orders, pickup and delivery steps, live location, bills, credit and delivery history." },
      { title: "Public website", text: "Introduces the service to hotels with the product catalogue, how ordering works, common questions and hotel registration." },
      { title: "Hotel web portal", text: "District-based catalogue, quantity pricing, orders, cancellations, payments and ledger in the browser." },
      { title: "Supplier portal", text: "Assigned shares, preparation, own cost slabs, invoices and payments." },
      { title: "Ledgers and credit", text: "Hotel dues, supplier payables, agent cash in hand and credit terms." },
      { title: "Branches and districts", text: "Each branch covers its own districts, with branch-level staff, ledgers and tracking." },
    ],
    highlights: [
      { title: "Split allocation", text: "One product line can be shared between suppliers at different costs, and a refused share can be given to someone else." },
      { title: "Quantity-based prices", text: "Prices and supplier costs change by quantity slab, so the margin is visible while allocating." },
      { title: "Orders that move branches", text: "A branch that cannot fulfil an order can ask to divert it. Head office approves and the other branch accepts before it moves." },
      { title: "Live updates with limits", text: "MQTT pushes order and delivery events, and each user can only subscribe to their own topics." },
    ],
    contribution:
      "I contributed as part of the team, mainly to the React web app and its backend: order cancellation with approval, supplier requirements and products, roles and permissions, database changes and automated tests.",
  },
  {
    slug: "laundry-management",
    title: "Laundry Management System",
    type: "Client Work",
    images: [
      { title: "Dashboard", src: "/screens/laundry-dashboard.webp" },
      { title: "Orders", src: "/screens/laundry-orders.webp" },
      { title: "Revenue", src: "/screens/laundry-revenue.webp" },
    ],
    summary:
      "Runs a laundry business from doorstep pickup to delivery, with map-based pickups, GST billing and bills sent on WhatsApp.",
    technologies: ["React", "TypeScript", "Fastify", "MySQL", "Google Maps"],
    overview:
      "An order management system for a laundry service. Staff create orders at the counter or from a pickup, follow each one through its stages, and send the customer a bill without printing anything.",
    problem:
      "Laundry is not priced one way. Clothes may be charged by weight or by piece, while carpets are charged by area. Add pickups across town, discounts and GST, and manual billing quickly goes wrong.",
    flow: [
      { title: "Pickup", text: "Customer locations appear on a map so staff can see where to collect from." },
      { title: "Create order", text: "Choose the service and items, by weight, piece or square feet." },
      { title: "Bill", text: "Discount, CGST and SGST are worked out before the order is confirmed." },
      { title: "Notify", text: "The customer receives the order PDF on WhatsApp." },
      { title: "Track", text: "Each status change is kept in the order history, with the staff involved." },
      { title: "Deliver", text: "The order is handed over and the payment is recorded." },
    ],
    modules: [
      { title: "Orders", text: "Estimate, review, status updates and full order history." },
      { title: "Pickup and delivery", text: "Customer addresses on Google Maps, with pickup and delivery staff." },
      { title: "Products and services", text: "Service types, per-kg and area-based prices, and Excel upload." },
      { title: "Customer login", text: "Customers sign in with a one-time code and can request a pickup." },
      { title: "Admin", text: "Staff, roles and permissions, payments, dashboard and customer reports." },
    ],
    highlights: [
      { title: "Bills that send themselves", text: "Creating an order generates its PDF and sends it to the customer's WhatsApp." },
      { title: "Area-based pricing", text: "Carpets are measured and priced by square feet inside the same order as regular clothes." },
    ],
    contribution:
      "I worked on both the React app and the API: order creation, tax and discount logic, square-feet pricing, pickup maps, WhatsApp PDF bills and the website API.",
  },
  {
    slug: "chit-fund-management",
    title: "Chit Fund Management",
    type: "Client Work",
    images: [
      { title: "Dashboard", src: "/screens/chit-dashboard.webp" },
      { title: "Auctions", src: "/screens/chit-auction.webp" },
      { title: "Schemes", src: "/screens/chit-schemes.webp" },
    ],
    summary:
      "Runs chit schemes end to end: groups, monthly auctions, agent collections, settlements and a daily cash book.",
    technologies: ["React", "TypeScript", "Fastify", "MySQL", "Sequelize"],
    overview:
      "In a chit fund, a group of members pays in every month and one member takes the pot, often by bidding for it. This system manages those groups, the auctions and the money collected.",
    problem:
      "Every auction changes what the remaining members owe. Doing that by hand, along with commission, tax and collections by several agents, is slow and easy to get wrong.",
    flow: [
      { title: "Create scheme", text: "Set the amount, duration, member count and type: fixed, draw or auction." },
      { title: "Form group", text: "Add members, nominees, a foreman and collection agents." },
      { title: "Run auction", text: "Record bids from eligible members and choose the winner." },
      { title: "Apply dues", text: "The result is applied to what members pay for that instalment." },
      { title: "Settle and close", text: "Pay the winner, take in agent cash and close the day book." },
    ],
    modules: [
      { title: "Auctions", text: "Schedules, bid history, winner selection, commission and GST." },
      { title: "Collections", text: "Agent-wise collection with promise-to-pay follow-ups." },
      { title: "Day book", text: "Live cash balance per branch, with daily closing." },
      { title: "Reports", text: "Demand, daily collection, agent, customer and auditor export." },
    ],
    highlights: [
      { title: "Controlled reopening", text: "A closed day can be reopened only through an approved request, and a scheduled job closes it again when the time runs out." },
      { title: "Agent cash visibility", text: "Cash still held by agents is shown separately, so a branch knows what has actually reached the counter." },
    ],
    contribution: "I worked on this full-stack as part of the team, across the React screens and the Fastify APIs.",
  },
  {
    slug: "parcel-logistics",
    title: "Parcel Logistics System",
    type: "Client Work",
    images: [
      { title: "Dashboard", src: "/screens/sms-dashboard.webp" },
      { title: "Delivery", src: "/screens/sms-delivery.webp" },
      { title: "Profit and loss", src: "/screens/sms-profit.webp" },
    ],
    summary:
      "Books parcels, plans trips with vehicles and crew, tracks delivery status and works out profit for each day.",
    technologies: ["React", "TypeScript", "Fastify", "MySQL", "Sequelize"],
    overview:
      "An operations system for a parcel transport business, covering the booking counter, the vehicles on the road and the accounts at the end of the day.",
    problem:
      "A parcel can be paid by the sender or the receiver, in parts, while it moves between centers. Trips, loading staff wages and expenses all affect whether a day made money.",
    flow: [
      { title: "Book", text: "Record sender, receiver, packages and who pays." },
      { title: "Plan trip", text: "Pick from the available bookings, vehicles, drivers and loadmen." },
      { title: "Move", text: "Status goes from pickup to transit to out for delivery, with a timeline." },
      { title: "Deliver and collect", text: "Take full or part payment by cash, UPI, card or bank." },
      { title: "Review", text: "Check profit and loss for the day or any date range." },
    ],
    modules: [
      { title: "Bookings and trips", text: "Packages, vehicles, drivers and a timeline for each booking." },
      { title: "Customer payments", text: "Pending balances, part payments and one payment across many bookings." },
      { title: "Loadman salary", text: "Wages for the pickup and drop work done on packages." },
      { title: "Expenses and reports", text: "Expenses, opening balances, trip, package and profit reports." },
    ],
    highlights: [
      { title: "Bulk settlement", text: "Regular customers can clear many bookings with a single payment." },
      { title: "Availability-aware planning", text: "The trip screen offers only the vehicles, drivers and loadmen who are available." },
    ],
    contribution: "I worked on this full-stack as part of the team, across the React screens and the Fastify APIs.",
  },
  {
    slug: "isp-billing-portal",
    title: "ISP Billing & Recharge Portal",
    type: "Client Work",
    images: [
      { title: "Dashboard", src: "/screens/isp-dashboard.webp" },
      { title: "Plans", src: "/screens/isp-plans.webp" },
      { title: "Customers", src: "/screens/isp-customers.webp" },
    ],
    summary:
      "Lets internet customers view plans, recharge online and download invoices, synced with the provider's network system.",
    technologies: ["React", "TypeScript", "Fastify", "MySQL", "Razorpay"],
    overview:
      "A self-service portal and admin panel for an internet service provider. Customers pay online, and their plan details stay in step with the network system that controls the connection.",
    problem:
      "Payments and internet access live in two different systems. If they disagree, a customer who has paid can still be offline.",
    flow: [
      { title: "Sync", text: "Customers and plans are brought in from the network system." },
      { title: "Choose", text: "The customer picks a bandwidth or data plan." },
      { title: "Pay", text: "Checkout runs through Razorpay, and the server verifies the payment." },
      { title: "Update", text: "The payment is passed on to the network system." },
      { title: "Invoice", text: "A PDF invoice is generated and kept in the payment history." },
    ],
    modules: [
      { title: "Customer portal", text: "Plans, bills, payment history and invoices." },
      { title: "Admin panel", text: "Users, plans, transactions, banners and reports." },
      { title: "Reminders", text: "Payment reminders with configurable settings." },
    ],
    highlights: [
      { title: "Webhook-backed payments", text: "Razorpay also notifies the server directly, so a closed browser tab does not lose a payment." },
    ],
    contribution: "I worked on this full-stack as part of the team, across the React screens and the Fastify APIs.",
  },
  {
    slug: "ai-smart-finance-assistant",
    title: "AI Smart Finance Assistant",
    type: "Personal",
    summary:
      "A personal finance app that logs expenses by voice or receipt photo and uses AI to explain and forecast your spending.",
    technologies: ["Next.js", "TypeScript", "MongoDB", "Groq AI", "Tesseract.js"],
    overview:
      "My own project for managing everyday money: expenses, subscriptions, loans, savings goals and investments, with an AI assistant that answers questions using your own data.",
    problem:
      "Most people stop tracking expenses because typing each one is tedious, and a list of numbers does not tell them what to change.",
    flow: [
      { title: "Capture", text: "Add an expense in a couple of taps, by voice, or by photographing a receipt." },
      { title: "Read", text: "Text recognition in the browser picks out the amount and category." },
      { title: "Check", text: "Unusual expenses are flagged as they are saved." },
      { title: "Understand", text: "The AI summarises trends, forecasts the month and suggests savings." },
    ],
    modules: [
      { title: "AI insights", text: "Health score, forecast, savings tips, budget advice and a chatbot." },
      { title: "Money tracking", text: "Subscriptions, payments, loans, investments and who owes whom." },
      { title: "Goals and badges", text: "Savings targets with rewards for staying on budget." },
    ],
    highlights: [
      { title: "Receipts read on the device", text: "Text recognition runs in the browser, so no paid scanning service is needed." },
      { title: "Voice without a service", text: "Voice entry uses the browser's built-in speech support." },
    ],
    contribution: "A personal project, designed and built by me.",
  },
  {
    slug: "realtime-chat-app",
    title: "Real-Time Chat App",
    type: "Personal",
    summary:
      "A messaging app with voice notes, stories and groups, plus AI that transcribes voice messages and translates chats.",
    technologies: ["React", "Node.js", "Socket.io", "MongoDB", "Groq AI"],
    overview:
      "A Telegram-style chat app with text, photos, PDFs, voice messages, reactions, group chats and stories that disappear after 24 hours.",
    problem:
      "Chat looks simple until you handle delivery, read receipts, privacy and media together. I built this to learn how those parts fit.",
    flow: [
      { title: "Connect", text: "Sign up with a phone number and add friends." },
      { title: "Send", text: "Messages arrive instantly over Socket.io, with unread counts and read receipts." },
      { title: "Transcribe", text: "Voice notes are turned into text shortly after sending." },
      { title: "Translate", text: "A message can be translated on request, and the result is saved for next time." },
    ],
    modules: [
      { title: "Messaging", text: "One-to-one and group chats, reactions, editing and deleting." },
      { title: "Stories", text: "Photo stories that remove themselves after 24 hours." },
      { title: "Privacy", text: "Choose who sees your profile, last seen and online status, and block users." },
    ],
    highlights: [
      { title: "Privacy checked on the server", text: "Hidden details are never sent to the other person's browser at all." },
      { title: "Private media links", text: "Files open through temporary signed links instead of public addresses." },
    ],
    contribution: "A personal project, designed and built by me.",
  },
  {
    slug: "anime-page",
    title: "Anime Page",
    type: "Personal",
    summary: "Full-stack Anime info app with trailers, characters, and watchlist functionality.",
    technologies: ["MERN Stack", "JWT", "MongoDB"],
    githubLink: "https://github.com/Buvanesh6264/MYANIMEREACTPAGE",
    overview:
      "A MERN stack app for anime fans to look up a series, watch its trailer, read about the characters and keep a personal watchlist.",
    modules: [
      { title: "Anime details", text: "Information, trailers and characters for each series." },
      { title: "Watchlist", text: "Signed-in users can save the series they want to follow." },
      { title: "Sign-in", text: "Accounts are protected with JWT authentication." },
    ],
  },
];

export const getProject = (slug) => projects.find((p) => p.slug === slug);
