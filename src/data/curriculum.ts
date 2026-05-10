export interface Lesson {
  id: string;
  title: string;
  duration: string;
  content: string;
  keyTakeaways: string[];
  exercise?: string;
}

export interface Module {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  lessons: Lesson[];
}

export const curriculum: Module[] = [
  {
    id: "module-1",
    title: "Understanding the BDR Role",
    description: "What it actually means to be a BDR, how the role fits into sales, and what Axiamatic expects from you.",
    icon: "🎯",
    color: "from-blue-500 to-blue-700",
    lessons: [
      {
        id: "1-1",
        title: "What Is a BDR and Why It Matters",
        duration: "8 min",
        content: `A Business Development Representative (BDR) is the engine of outbound sales. Your job is to generate qualified pipeline — to find companies that could benefit from Axiamatic, reach out to the right people, spark their interest, and book a meeting for an Account Executive (AE) to close.

**BDR vs SDR: What's the Difference?**
You'll hear both terms. At most companies:
- BDRs focus on outbound — you go hunt for new business from companies that haven't raised their hand yet.
- SDRs (Sales Development Reps) often handle inbound — responding to leads who already showed interest.

At Axiamatic, as a BDR you're going outbound. That means cold outreach: cold calls, cold emails, LinkedIn messages. You're creating demand, not just responding to it. This is harder but more valuable — and it pays more as you advance.

**Where You Fit in the Sales Machine**
The sales funnel has stages:
1. Awareness (marketing generates)
2. Interest → YOU live here. You create it through outreach.
3. Qualified Meeting → You book it.
4. Demo/Discovery → AE runs it.
5. Proposal → AE builds it.
6. Close → AE closes it.
7. Customer Success → keeps them renewing.

Your success metric is simple: booked meetings that show up and are qualified. Not just meetings — qualified meetings. An AE's time is expensive, and you're protecting it.

**The BDR-to-AE Promotion Path**
Most AEs started as BDRs. If you hit quota consistently for 12–18 months, Axiamatic will almost certainly promote you to Account Executive — where the real money is. Think of this as your paid sales school. You're getting paid to learn one of the highest-leverage skills in business.

**The Reality Check**
This job is hard. You will face rejection every single day. 95% of people won't respond to your first email. People will hang up on you mid-sentence. That's normal. The BDRs who succeed aren't the ones who never get rejected — they're the ones who understand that rejection is just part of the volume game, stay consistent, and keep improving their craft.`,
        keyTakeaways: [
          "Your job is to generate qualified meetings for AEs — not to close deals.",
          "BDRs do outbound (you go find the prospect), SDRs often do inbound (they come to you).",
          "Your promotion path runs directly through this role — hitting quota = path to AE.",
          "Rejection is normal and expected. Volume + refinement = success.",
        ],
        exercise: "Write down in your own words what you would say if someone at a party asked 'so what do you do?' — explain your BDR role in 2-3 sentences like a human, not a job description.",
      },
      {
        id: "1-2",
        title: "Know Your Product: Axiamatic Deep Dive",
        duration: "12 min",
        content: `You cannot sell what you don't understand. Enterprise buyers are sophisticated — they will ask hard questions. You need to know Axiamatic well enough to hold an intelligent conversation and explain the value simply.

**What Axiamatic Does (Plain English)**
Axiamatic is AI software that helps large companies manage complex digital transformation programs — things like replacing their entire ERP system (SAP, Oracle), consolidating CRMs, or overhauling their supply chain. These projects cost tens of millions of dollars and regularly fail or go massively over budget.

Axiamatic's platform acts like an AI co-pilot for the entire transformation program. It:
- Continuously monitors all the data, documents, meetings, and project signals
- Builds a real-time "digital twin" of the whole program
- Detects risks before they become disasters (cost overruns, missed deadlines, team misalignment)
- Gives role-specific guidance to executives, PMO leads, and change managers on what to do next

**The Three Core Capabilities**
1. Living Context Graph — ingests data from 250+ enterprise systems (Jira, SharePoint, SAP, Salesforce, ServiceNow, etc.) and maps all decisions, dependencies, and risks in real time.
2. Transformation Agents — AI agents that detect "translation loss" (when intent gets lost as plans become reality), cross-team drift, and change resistance among employees.
3. Playbooks — role-specific AI-generated action plans that route the right fix to the right person at the right time.

**Who Buys It**
Axiamatic's buyers are large enterprises (typically 5,000+ employees) undergoing major IT or business transformation. Decision makers include:
- CIOs and CTOs (Chief Information/Technology Officers)
- VPs of IT or Digital Transformation
- PMO (Project Management Office) Directors
- Systems Integrators (SI partners like Deloitte, Accenture, IBM) who deliver the transformations for clients

**The Pain They Solve**
The classic problem: A company spends $50M+ on a SAP implementation. Two years in, it's over budget, behind schedule, and key stakeholders are resisting the change. By the time leadership sees the red flags in a status report, it's too late to fix them cheaply. Axiamatic catches those signals months earlier.

**Key Stats to Remember**
- Cuts cost and timeline of transformations by up to 50%
- Delivers programs 4 months faster on average
- Customers expand within 12 months (sticky product)

**The Competitive Angle**
When prospects ask "what makes you different?" — the answer is that Axiamatic is AI-native from the ground up, not a bolt-on feature to existing project management software. It integrates across the whole ecosystem and compounds value across programs (each new program benefits from what was learned on previous ones).`,
        keyTakeaways: [
          "Axiamatic = AI for de-risking large enterprise IT transformations (ERP, CRM, supply chain).",
          "Core value prop: catch problems months earlier, cut cost/timeline by up to 50%.",
          "Buyers are CIOs, VPs of IT, PMO Directors, and Systems Integrators at large enterprises.",
          "The platform ingests 250+ enterprise systems and builds a real-time digital twin of the program.",
          "Key differentiator: AI-native, not bolt-on. Compounds value across programs.",
        ],
        exercise: "Practice explaining Axiamatic in 30 seconds without using the word 'AI' or 'platform.' Focus purely on the pain you solve and the outcome you deliver. Say it out loud three times.",
      },
      {
        id: "1-3",
        title: "Your Ideal Customer Profile (ICP)",
        duration: "10 min",
        content: `Not every company is a good fit for Axiamatic. As a BDR, one of your most critical skills is learning to quickly identify who is a good prospect and who isn't. Chasing the wrong people wastes time and kills your quota. 

**Axiamatic's Ideal Customer Profile**

Company characteristics:
- Enterprise size: 5,000+ employees (mid-market at minimum, ideally large enterprise)
- Industries: Manufacturing, Financial Services, Healthcare, Retail/CPG, Energy, Government/Public Sector
- Currently running or planning a major digital transformation (ERP migration, CRM overhaul, supply chain transformation)
- Has experienced failed or troubled transformation projects in the past (massive buying trigger)
- Has a dedicated PMO or transformation office
- Budget of $1M+ for transformation initiatives

Person characteristics (your buyers and champions):
- CIO / CTO — ultimate economic buyer, signs the check
- VP of IT / VP Digital Transformation — operational owner, often the day-to-day champion
- PMO Director / Program Director — feels the pain most acutely, often your best champion
- Systems Integrators (Accenture, Deloitte, IBM, Infosys, Wipro) — they run the transformations and can be both a buyer and a referral channel

**Trigger Events — When to Strike**
The best time to reach a prospect is when something just happened that makes Axiamatic relevant. Watch for:
- Company just announced an ERP or CRM implementation (press release, LinkedIn announcement)
- Company hired a new CIO or VP of IT (new leaders want quick wins)
- Company just went through a failed transformation (news article, earnings call mention)
- M&A activity (mergers require massive systems integration)
- Company announced major headcount growth or restructuring
- Systems Integrator partner just won a new engagement

**Building Your Prospect List**
Use these signals on LinkedIn, news alerts, and your CRM to prioritize who to reach out to. A warm trigger beats a cold approach every time.

**Disqualification Criteria**
Don't waste time on:
- Companies under 1,000 employees (too small, no budget)
- Companies with no active transformation initiative
- Companies where your contact has no budget authority or influence
- Companies already deep into a transformation with a competing tool locked in

The faster you can disqualify a bad fit, the more time you have for good ones.`,
        keyTakeaways: [
          "Your ICP: large enterprises (5,000+ employees) running ERP, CRM, or supply chain transformations.",
          "Key buyers: CIOs, VPs of IT, PMO Directors, and Systems Integrators.",
          "Trigger events dramatically increase your conversion rate — look for new CIOs, announced projects, M&A.",
          "Disqualify fast. Time spent on bad fits is time stolen from good ones.",
        ],
        exercise: "Go to LinkedIn and find 3 companies that match the ICP. For each one, write: the company name, why they're a good fit, and who the best contact would be (name and title).",
      },
    ],
  },
  {
    id: "module-2",
    title: "Prospecting & Lead Generation",
    description: "How to build a pipeline full of qualified prospects using LinkedIn, intent data, and smart research.",
    icon: "🔍",
    color: "from-purple-500 to-purple-700",
    lessons: [
      {
        id: "2-1",
        title: "Building Prospect Lists That Convert",
        duration: "10 min",
        content: `Your pipeline is only as good as your prospect list. Garbage in, garbage out. The best BDRs spend serious time building targeted, researched lists before they ever reach out.

**LinkedIn Sales Navigator (Your Primary Tool)**
Sales Nav is the gold standard for B2B prospecting. Key filters you'll use:
- Company headcount: 5,000+ employees
- Industry: Manufacturing, Financial Services, Healthcare, Retail, Energy
- Seniority: Director, VP, C-level
- Function: IT, Information Technology, Operations, Strategy
- Keywords: "ERP," "SAP," "Oracle," "digital transformation," "PMO," "CIO"
- Geography: Start with your territory (US, or specific regions)

Pro tip: Use the "Posted on LinkedIn in past 30 days" filter to find active users — people who post are far more likely to respond.

**Account-First vs. Person-First Prospecting**
Two approaches:
1. Account-First: Identify the right companies first, then find contacts inside them. Better for strategic accounts where you want full penetration.
2. Person-First: Search for people with the right title at companies of the right size. Faster for volume prospecting.

Use both. For named accounts (strategic targets), go account-first. For volume outreach, go person-first.

**Building Your Research Stack**
Beyond LinkedIn:
- Google News Alerts: Set alerts for "SAP implementation," "ERP transformation," "digital transformation" + your target industries
- 6sense or Bombora (if your company has it): Intent data showing which companies are researching your topic
- Crunchbase: For funding rounds and company growth signals
- LinkedIn company pages: Watch for executive hires, company announcements
- G2 reviews: See which companies are evaluating competing tools

**Enriching Contact Data**
Once you find a prospect:
- Use Apollo.io or ZoomInfo (if your company has it) to find email addresses and direct phone numbers
- Verify emails with Hunter.io if needed
- Note their recent LinkedIn activity — what they post about tells you what they care about

**Quality Over Quantity**
A list of 50 well-researched, well-fit prospects will outperform a list of 500 random companies every time. Before you add someone to your outreach sequence, be able to answer:
1. Why is this company a fit for Axiamatic?
2. Why is this person the right contact?
3. What is their likely pain or trigger right now?`,
        keyTakeaways: [
          "LinkedIn Sales Navigator is your primary prospecting tool — master the filters.",
          "Use trigger events (new CIO, announced SAP project) to prioritize outreach order.",
          "Enrich contacts with Apollo or ZoomInfo for emails and direct dials.",
          "Research before you reach out — personalization starts with good intel.",
          "50 targeted prospects > 500 random ones.",
        ],
        exercise: "Build a list of 10 qualified prospects right now using LinkedIn (free version or Sales Nav). For each, note: company name, contact name/title, why they're a fit, and one piece of personalization you'd use in outreach.",
      },
      {
        id: "2-2",
        title: "Using LinkedIn for Warm Outreach",
        duration: "9 min",
        content: `LinkedIn is the highest-converting channel for enterprise B2B sales. Unlike email, it has built-in credibility — people can see your profile, your company, mutual connections. Here's how to use it strategically.

**Optimize Your Profile First**
Before you reach out to anyone, your LinkedIn profile needs to look like a professional who works at a credible company. You're not asking people to trust you — you're asking them to trust Axiamatic.

Checklist:
- Professional headshot (smile, good lighting)
- Headline: Not just "BDR at Axiamatic" — write something value-forward: "Helping enterprises de-risk digital transformations | Axiamatic"
- Summary: 3-4 sentences about the problem you solve, not your resume
- Update work history with Axiamatic
- Connect with Axiamatic colleagues so your network looks legit

**The LinkedIn Connection + Message Strategy**
Step 1: Follow their company page and their personal profile first. LinkedIn shows them you viewed their profile — that's a warm signal.

Step 2: Engage with their content before connecting. Like a post, leave a thoughtful comment. This makes your connection request feel less cold.

Step 3: Send a connection request with a personalized note (300 char limit). DO NOT pitch in the connection request.

Example connection note:
"Hi [Name] — saw your post on SAP S/4HANA migrations. We help enterprises like [Company] catch transformation risks months earlier. Would love to connect and learn more about what you're working on."

Step 4: Once they accept, wait 1-2 days, then send your first message. Keep it short, curious, and relevant — not a pitch deck dump.

**The Right Tone for LinkedIn Messages**
Enterprise buyers are busy. They get hundreds of requests. The messages that work:
- Reference something specific about them or their company
- Lead with a question or insight, not a feature list
- Are under 5 sentences
- Have a clear, low-friction ask (15-minute chat, not "can we schedule a full demo?")

What NOT to do:
- Don't pitch in your connection request
- Don't send "just following up" messages three times in a row
- Don't send a wall of text
- Don't be sycophantic ("I've been following your incredible work...")

**InMail (if you have Sales Nav)**
InMail goes to prospects even without connecting first. Use it for high-priority targets. Keep the same principles: specific, short, value-focused, clear ask.`,
        keyTakeaways: [
          "Optimize your LinkedIn profile before you prospect — it's your digital handshake.",
          "Engage before connecting — view profile, comment on posts — to warm up the outreach.",
          "Never pitch in a connection request. Connect first, build rapport, then message.",
          "Keep LinkedIn messages short, specific, and end with a low-friction ask.",
        ],
        exercise: "Rewrite your LinkedIn headline and 'About' section to reflect your role at Axiamatic, focusing on the value you bring rather than your job title.",
      },
      {
        id: "2-3",
        title: "Intent Data and Trigger-Based Outreach",
        duration: "8 min",
        content: `The best salespeople don't spray and pray — they reach out when the timing is right. Intent data and trigger events are your edge.

**What Is Intent Data?**
Intent data tells you which companies are actively researching topics related to your product right now. If 15 people at a company have been Googling "ERP transformation failure," "SAP migration risk," or "digital transformation PMO" in the last 30 days — that company is in-market. They haven't raised their hand yet, but they're thinking about it.

Tools for intent data:
- 6sense: Industry standard for enterprise intent data
- Bombora: Another leading source
- G2 Buyer Intent: See who is comparing your category on G2
- LinkedIn: Company follows and engagement signals

If Axiamatic has 6sense or Bombora, use it every day to prioritize your outreach list.

**Types of Trigger Events (and How to Find Them)**

New Executive Hire:
A new CIO or VP of IT is one of the best triggers. New leaders want to make their mark in the first 90 days. They're evaluating tools. They don't have existing vendor loyalty.
How to find: Set up LinkedIn alerts on target accounts, watch for "new job" notifications.

Announced Transformation Project:
If a company issues a press release saying they're implementing SAP S/4HANA or consolidating their CRM — that's a hot lead. They're already spending the money. The question is whether they have the right support.
How to find: Google News alerts for "SAP implementation," "Oracle ERP," "Salesforce implementation" + company names.

M&A Activity:
Mergers and acquisitions almost always require massive systems integration work — two companies with different ERPs, CRMs, and processes need to align. This is a perfect Axiamatic use case.
How to find: Crunchbase, deal news, Google alerts.

Earnings Call Mentions:
Public companies discuss strategic initiatives in quarterly earnings calls. If a CEO mentions "digital transformation" or "ERP modernization" — that's a buying signal.
How to find: Motley Fool earnings summaries, Seeking Alpha, direct SEC filings.

Failed Transformation News:
If a company publicly acknowledges a troubled or failed IT project, they are extremely receptive to tools that prevent it from happening again. Lead with empathy and a solution.

**Putting It Together: The Trigger-Based Outreach Template**
"Hi [Name], saw that [Company] just [trigger event]. Companies going through [ERP/CRM/supply chain transformation] often find that [specific pain] becomes a major risk 6-12 months in. We help PMO teams like yours catch those risks before they compound. Worth a 15-minute conversation to share what we're seeing?"`,
        keyTakeaways: [
          "Intent data (6sense, Bombora) shows you who is in-market before they raise their hand.",
          "Trigger events (new CIO hire, announced ERP project, M&A) dramatically increase response rates.",
          "Set up Google Alerts and LinkedIn notifications for your target accounts.",
          "Lead with the trigger in your outreach — it shows you did your homework.",
        ],
        exercise: "Set up 3 Google Alerts right now: 'SAP S/4HANA implementation', 'ERP transformation enterprise', and 'digital transformation PMO'. Check them daily and find one real trigger event this week.",
      },
    ],
  },
  {
    id: "module-3",
    title: "Cold Calling Mastery",
    description: "How to pick up the phone, get past gatekeepers, and book meetings from cold calls.",
    icon: "📞",
    color: "from-green-500 to-green-700",
    lessons: [
      {
        id: "3-1",
        title: "The Psychology of Cold Calling",
        duration: "10 min",
        content: `Most people are terrified of cold calling. That's your competitive advantage. The BDRs who embrace the phone will always outperform the ones hiding behind email.

**Why Cold Calling Still Works**
Email inboxes are overflowing. LinkedIn messages get ignored. But when a real human voice comes through the phone — even briefly — it creates a connection that text cannot. Cold calling works best for:
- Getting to senior executives who have gatekeepers managing their email
- Standing out in a sea of automated email sequences
- Quick disqualification (you know in 60 seconds vs. 3 weeks of email follow-up)
- Booking same-day or next-day meetings

**The Fear Factor**
The reason most BDRs hate cold calling is fear of rejection. But here's the reframe: every "no" moves you closer to a "yes." If your connect rate is 10% (industry standard), that means you need to make 10 calls to get 1 conversation. If your conversation-to-meeting rate is 20%, you need 50 calls to book a meeting. That's math, not rejection.

Don't take it personally. The prospect isn't rejecting you — they're rejecting an interruption at an inconvenient time. That's not about you.

**The Right Mindset: Curious, Not Desperate**
The biggest mistake new BDRs make: they sound like they're selling. The best cold callers sound curious — like they genuinely want to understand the prospect's situation and determine if there's a fit.

The difference:
- Selling: "Hi, I'm calling to tell you about Axiamatic's AI platform that—"
- Curious: "Hi, I was hoping to get 30 seconds. I work with PMO teams running ERP migrations and I'm trying to understand if the risks you're managing are similar to what I'm hearing across the industry. Am I catching you at an okay time?"

One sounds like a pitch. One sounds like a conversation. Which would you rather be on?

**Power Hours**
The best times to cold call (when executives actually pick up):
- Tuesday–Thursday 8–9am and 4:30–6pm in their timezone
- Avoid Monday mornings and Friday afternoons
- Avoid lunch hours (11am–1pm)

Block 2-3 hour "power hours" in your calendar dedicated only to calls. No email. No Slack. Just calls.`,
        keyTakeaways: [
          "Cold calling works — it creates human connection that email can't.",
          "Rejection is statistical, not personal. Know your numbers and work them.",
          "Sound curious, not salesy. You're trying to understand, not pitch.",
          "Call Tuesday–Thursday, early morning or late afternoon in the prospect's timezone.",
          "Block dedicated call time. Distractions kill call volume.",
        ],
        exercise: "Make 10 cold calls this week. Before each one, say out loud: 'This isn't about me — I'm genuinely trying to help them.' Track: calls made, conversations had, objections received.",
      },
      {
        id: "3-2",
        title: "The Cold Call Framework",
        duration: "12 min",
        content: `Great cold calls follow a structure. Not a script you read robotically — a framework you internalize so it sounds natural.

**The OPENER (0-10 seconds)**
You have 7 seconds before someone decides to hang up. Your opener must:
1. State your name and company
2. Give a reason they should keep listening
3. Ask permission to continue

Bad opener: "Hi, my name is George from Axiamatic, we're an AI platform that helps companies with digital transformation and I was wondering if—"

Good opener: "Hi [Name], this is George from Axiamatic. I'll be quick — I work with CIOs running SAP implementations, and I'm reaching out because your team at [Company] matches exactly the profile of companies we're helping avoid cost overruns. Did I catch you at a bad time?"

Counterintuitively, asking "Did I catch you at a bad time?" gets more "no, what's this about?" responses than "Is now a good time?" (which almost always gets "actually yes, it is a bad time").

**THE HOOK (10-30 seconds)**
If they give you the go-ahead, deliver your hook. This is one sentence: the problem you solve + a result you've created.

"We help enterprises running large-scale ERP or CRM transformations catch program risks 3-6 months earlier than they otherwise would — which typically means their programs deliver on time and on budget. That's what we're doing for companies like [reference customer in their industry]."

**THE QUESTION (30-45 seconds)**
Don't pitch more. Ask a question that gets them talking about their reality.

"Is [Company] currently running any major transformation programs — ERP, CRM, supply chain?"

If yes — you have a live prospect. Ask more.
If no — "Is that something on the roadmap in the next 12 months?" Or gracefully disqualify.

**HANDLING INTEREST: The SPIN Questions**
If they're running a transformation, dig deeper with SPIN-style questions:
- Situation: "What system are you migrating from/to? How big is the program?"
- Problem: "What's been the biggest challenge managing the complexity?"
- Implication: "What happens to the business if the program runs 6 months late?"
- Need-Payoff: "If you could catch those risks 3 months earlier, what would that be worth to the program?"

**THE ASK**
Don't ask for too much. Your goal is one thing: a meeting.

"Based on what you've shared, I think it's worth 20 minutes to show you exactly how we're helping [similar company] — would [day] or [day] work for a quick call?"

**THE VOICEMAIL (when they don't pick up)**
Keep it under 20 seconds:
"[Name], this is George from Axiamatic — we help enterprises running SAP and Oracle implementations catch program risks before they compound. I'll send you a quick email, but would love to connect. You can reach me at [number]. Talk soon."

Then follow up with an email immediately.`,
        keyTakeaways: [
          "Use the framework: Opener → Hook → Question → SPIN → Ask.",
          "'Did I catch you at a bad time?' outperforms 'Is now a good time?'",
          "Your hook is one sentence: problem + result. Don't feature dump.",
          "Ask questions, not a monologue. The prospect talking = a good call.",
          "Always leave a voicemail and immediately follow up with email.",
        ],
        exercise: "Write out your personalized cold call script for Axiamatic using this framework. Then record yourself saying it out loud and listen back. Do you sound like you're reading? Or like you're having a conversation?",
      },
      {
        id: "3-3",
        title: "Objection Handling on Cold Calls",
        duration: "11 min",
        content: `Every objection you hear on a cold call is a gift — it means they're still on the phone. A hang-up is not an objection. Here are the most common objections and how to handle them.

**"Send me an email"**
This is the most common brush-off. It's usually not a real objection — it's a polite way of ending the call.

Don't give up: "Absolutely, I'll send that over. Quick question before I do — just so I can make the email relevant: is your team currently running any enterprise transformation programs, or is that something on the roadmap?"

You're not ignoring their request. You're qualifying before you do the work. If they give you a real answer, you have a real conversation. If they say "just send the email," send it and follow up.

**"We're not interested"**
Validate + pivot: "Totally fair — you get a hundred of these calls. Can I ask just one question? Are you running any major ERP or CRM implementations right now, or is that not on your plate?"

If they say no: "Got it — I'll leave you alone. If that ever changes or you know someone inside who's running one, I'd appreciate an intro."

If they say yes: "Oh interesting — that's exactly where we add value. What's been the biggest challenge so far managing the program?"

**"We already have a tool for that"**
Don't panic — this is actually great news. They're aware of the category.

"That's helpful to know. Can I ask which one? The reason I ask — most tools we run into are project management or risk frameworks that were built before AI. What we do is different: we integrate across all of your systems and generate real-time risk detection automatically, without your team having to do manual reporting. Is that something your current tool does?"

**"We don't have budget right now"**
"I hear you — budget is always a factor. When does your next budget cycle open up? And in the meantime, would it be worth a 20-minute conversation just to see if there's even a fit, so you're ready when budget opens?"

**"I'm not the right person"**
Gold: "Who would be the right person? Is it someone on the PMO side, or more on the IT leadership side?" Get the referral.

**The Objection-Handling Formula: ACA**
- Acknowledge: Show you heard them. Don't argue.
- Clarify: Ask a question to understand the real objection.
- Answer: Address the real concern with evidence or a pivot.

Never debate. Never get defensive. Stay curious.`,
        keyTakeaways: [
          "'Send me an email' = qualify before you comply.",
          "Use ACA: Acknowledge, Clarify, Answer — never argue.",
          "'We have a tool' = a warm lead who knows the category. Differentiate.",
          "'Not the right person' = ask for the right person. Always get the referral.",
          "Objections mean they're still on the phone. Stay calm and curious.",
        ],
        exercise: "Pair with a friend or practice in the mirror. Have them throw these objections at you one by one. Practice responding until you don't hesitate. Time yourself — you should be able to respond within 3 seconds.",
      },
    ],
  },
  {
    id: "module-4",
    title: "Cold Email Mastery",
    description: "Write cold emails that actually get replies from busy enterprise executives.",
    icon: "✉️",
    color: "from-orange-500 to-orange-700",
    lessons: [
      {
        id: "4-1",
        title: "The Anatomy of a Great Cold Email",
        duration: "10 min",
        content: `Cold email is the highest-volume outreach channel for BDRs. You'll send hundreds of emails, so even small improvements in your reply rate have massive impact. Understanding what makes an email work is critical.

**The Four Elements That Determine Open and Reply Rates**

1. Subject Line (determines if they open it)
2. First Line (determines if they keep reading)
3. Body (delivers the value and context)
4. Call to Action (tells them exactly what to do next)

**Subject Lines That Work**
Your subject line has one job: get the email opened. Keep it under 7 words. Make it feel personal, not like a mass email.

What works:
- "[Company Name]'s ERP transformation" — ultra-specific, they know you researched them
- "Quick question about [Program/Initiative]"
- "Saw you're running [SAP/Oracle] implementation"
- "[Mutual connection] suggested I reach out"
- "Risk I'm seeing in [Company]'s transformation"

What doesn't work:
- "Exciting opportunity for [Company]"
- "Reaching out to connect"
- "Following up on my last email" (as a subject)
- Anything with "synergy," "leverage," "circle back"

**The First Line**
If your first line is "My name is George and I work at Axiamatic," you've lost them. Start with them, not you.

"Saw [Company] just announced their SAP S/4HANA migration last month — programs at that scale typically surface 3-5 major risk clusters in the first 90 days."

This line tells the prospect: you know who they are, you did research, you have relevant insight. They want to keep reading.

**The Body (3-5 sentences max)**
After your attention-grabbing opener, deliver your value briefly:
- The problem/pain (1 sentence)
- What Axiamatic does about it (1-2 sentences)
- A proof point or social proof (1 sentence)

"We work with program teams at companies like [similar company] to detect translation loss and cross-stream drift before they compound into budget and timeline overruns. Our AI ingests signals from across your transformation ecosystem and surfaces risks 3-6 months earlier than manual status reporting. [Reference customer] reduced their program timeline by 4 months using Axiamatic."

**The Call to Action (CTA)**
Make it specific and low-friction. Never ask for "a 30-minute discovery call" in the first email — that's too much commitment from someone who doesn't know you yet.

Better CTAs:
- "Is [specific day] or [specific day] open for a 15-minute chat?"
- "Would it make sense to connect on this?"
- "Worth a quick call to see if this is even relevant?"

**Keep It Short**
The ideal cold email is 75-125 words. If it takes more than 15 seconds to read, it's too long. Executives get hundreds of emails a day. Respect their time.`,
        keyTakeaways: [
          "Subject line = one job: get it opened. Keep it under 7 words, ultra-specific.",
          "First line = start with them, not you. Reference something specific.",
          "Body = 3-5 sentences max. Pain, solution, proof.",
          "CTA = specific and low-friction. Ask for 15 minutes, not a full demo.",
          "Total email = 75-125 words. Shorter is almost always better.",
        ],
        exercise: "Write a cold email to a fictional CIO at a manufacturing company that just announced an SAP implementation. Use everything from this lesson. Then cut 30% of the words without losing the message.",
      },
      {
        id: "4-2",
        title: "Email Sequences and Follow-Up Strategy",
        duration: "9 min",
        content: `Most replies don't come from the first email. Studies consistently show that 80% of sales happen after 5+ follow-ups, but most salespeople give up after 1-2 attempts. Your follow-up sequence is where deals are won.

**The Multi-Touch Sequence**
A standard cold email sequence runs 6-8 touches over 2-3 weeks:

Touch 1 (Day 1): Cold email — personalized, specific to their situation
Touch 2 (Day 3): Cold call — reference the email you sent
Touch 3 (Day 5): Email follow-up — different angle, new piece of value
Touch 4 (Day 7): LinkedIn message — brief, acknowledge they may have missed your email
Touch 5 (Day 10): Email — share a relevant piece of content (case study, article)
Touch 6 (Day 14): Call — try a different time of day
Touch 7 (Day 17): Email — "the breakup email"

**The Breakup Email**
This is counterintuitively one of the highest-reply emails in the sequence. You're signaling you'll stop reaching out, which triggers people who were meaning to respond.

"[Name] — I've tried reaching out a few times and haven't heard back. I'll assume the timing isn't right. If that changes, or if ERP transformation risk ever becomes a priority, I hope you'll think of Axiamatic. Wishing you a successful program."

Replies you'll get: "Sorry, been slammed — let's find time" or "Not relevant for us — but connect with [other person]."

**Each Follow-Up = New Value**
Never send a "just following up to see if you got my last email." That's lazy and annoying. Each touch should deliver something new:
- Touch 1: Personalized insight about their situation
- Touch 3: A relevant stat or industry trend
- Touch 5: A case study from a similar company
- Touch 7: The breakup

**Timing Is Everything**
Send emails Tuesday–Thursday, 7-9am or 1-3pm in the prospect's local time. Avoid Monday morning (inbox backlog) and Friday afternoon (checked out).

**Personalization at Scale**
You can't write 100% custom emails for 500 prospects. The trick is variable personalization — a template with custom first lines. The first line is always unique to each person. The rest can be templated.

Use tools like Outreach.io, Salesloft, or HubSpot Sequences to automate the cadence while keeping personalization in place. Your manager will show you which one Axiamatic uses.`,
        keyTakeaways: [
          "80% of replies come after 5+ touches — don't give up after 1-2.",
          "Each follow-up delivers NEW value, never 'just checking in.'",
          "The breakup email is one of the highest-converting emails in your sequence.",
          "Personalize only the first line at scale — the rest can be templated.",
          "Use your team's sequencing tool (Outreach, Salesloft, HubSpot) to automate cadence.",
        ],
        exercise: "Write a full 5-touch email sequence for a VP of IT at a financial services company that's consolidating from multiple CRM systems. Each email should be different in angle and value delivered.",
      },
    ],
  },
  {
    id: "module-5",
    title: "Discovery Calls",
    description: "How to run a discovery call that qualifies the prospect and sets up the AE for success.",
    icon: "🔎",
    color: "from-teal-500 to-teal-700",
    lessons: [
      {
        id: "5-1",
        title: "Running a World-Class Discovery Call",
        duration: "13 min",
        content: `When a prospect agrees to a discovery call, it's your job to run it. Not the AE (yet). Your job is to qualify them, uncover their pain, and set up the AE with gold-quality notes so they can close.

**The Purpose of Discovery**
Discovery is NOT a demo. You're not showing Axiamatic — you're asking questions and listening. The goal:
1. Qualify: are they a real fit? Right company, right pain, right timing, right person?
2. Understand: what is their specific situation, pain, and desired outcome?
3. Create urgency: help them articulate why this matters now
4. Book the AE call: with a clear agenda and mutual commitment

**Before the Call: Prep**
Spend 15-20 minutes researching:
- Their company's transformation initiatives (press releases, LinkedIn posts, news)
- Their LinkedIn profile — tenure, background, what they post about
- Your CRM — any previous touches, what they responded to
- Similar customer stories at Axiamatic you can reference

Have your MEDDIC (qualification framework) checklist ready.

**The MEDDIC Qualification Framework**
MEDDIC is the gold standard for enterprise sales qualification:

M — Metrics: What measurable outcome does the prospect need? ("reduce program timeline by X%," "avoid cost overruns of $Y")
E — Economic Buyer: Have you identified who signs the check? Is this person in the conversation?
D — Decision Criteria: What criteria will they use to choose a solution? ("must integrate with SAP," "must have executive dashboard")
D — Decision Process: How do they make buying decisions? Who is involved? What are the steps?
I — Identify Pain: What is the specific, quantified problem they're experiencing?
C — Champion: Is there someone inside the company who will advocate for Axiamatic internally?

Your discovery call should answer as many of these as possible.

**The Call Structure**

Opening (2 min): Set the agenda
"Thanks for making time, [Name]. I want to make sure this is valuable for you. My plan is to learn more about your current situation, share a bit about how we're helping similar teams, and figure out if there's a reason to keep the conversation going. Does that work for you?"

Situation Questions (5-8 min): Understand their world
- "Can you give me the lay of the land on your transformation program — what are you migrating from and to, how big is the program, where are you in the timeline?"
- "Who's involved in managing the program — is there a dedicated PMO?"

Problem Questions (8-10 min): Surface the pain
- "What's been the biggest challenge managing complexity across workstreams?"
- "Where do you see the most risk in the program right now?"
- "Have you had experiences on past programs where issues surfaced too late?"

Implication Questions (3-5 min): Make the pain feel real
- "What happens to the business if the program runs 6 months late?"
- "What's the cost of a budget overrun at this scale?"

Need-Payoff (2-3 min): Let them articulate the value
- "If you could catch those risks 3 months earlier — what would that be worth?"

The Handoff: Book the AE meeting
"Based on what you've shared, I think there's a really compelling reason for you to see the platform in action. Let me bring in [AE Name] who works specifically with [industry] companies running [ERP/CRM] implementations. Would [date/time] work for a 30-minute deeper dive?"

**Call Etiquette**
- Take notes throughout. Your AE needs them.
- Don't talk more than 40% of the time. Listen.
- Silence is okay. Don't fill every pause with talking.
- If they go off topic, bring them back: "That's really helpful — can I ask one more question on the risk side?"`,
        keyTakeaways: [
          "Discovery is NOT a demo. Ask questions and listen.",
          "Use MEDDIC to qualify: Metrics, Economic Buyer, Decision Criteria, Decision Process, Pain, Champion.",
          "Prep for 15-20 minutes before every call — research their specific situation.",
          "Listen 60%+ of the time. Silence is your friend.",
          "End every call by booking the next step with the AE.",
        ],
        exercise: "Role-play a 10-minute discovery call with a friend. They play a VP of IT at a manufacturing company running an SAP migration. You run the call using the structure above. Record it and review: How much did you talk vs. listen?",
      },
    ],
  },
  {
    id: "module-6",
    title: "CRM & Sales Tools",
    description: "Master the tools every BDR needs: CRM hygiene, sequencing tools, and your tech stack.",
    icon: "🛠️",
    color: "from-yellow-500 to-yellow-700",
    lessons: [
      {
        id: "6-1",
        title: "CRM Mastery: Salesforce & HubSpot",
        duration: "11 min",
        content: `Your CRM is your single source of truth. How you use it determines how your manager sees your performance — and how promotable you are.

**Why CRM Hygiene Is Non-Negotiable**
Sloppy CRM data costs everyone money. When your AE takes over an account, they need to see: every email sent, every call made, every conversation, every piece of intelligence gathered. If it's not in the CRM, it didn't happen.

More importantly: your pipeline is tracked in the CRM. If you're hitting quota but your CRM is empty, leadership won't see it. Always log your activity.

**Salesforce Basics for BDRs**

Key objects you'll use:
- Leads: Raw, unqualified contacts. You prospect from here.
- Contacts: People associated with Accounts (qualified).
- Accounts: The companies you're targeting.
- Opportunities: Qualified deals — created after a meeting is booked.
- Tasks/Activities: Log every call, email, LinkedIn touch here.

Critical fields to fill:
- Lead Source (how did this lead come in?)
- Industry, Company Size
- Last Contact Date
- Next Step (what's the next action and when?)
- Notes from calls and emails

**The Golden Rule: Log Before You Move On**
After every call — even a voicemail — log it in Salesforce immediately. Note: who you spoke to, what was said, the outcome, and the next step.

After every email sequence activation, make sure it's linked to the correct contact in Salesforce.

**HubSpot Sequences**
If Axiamatic uses HubSpot:
- Create sequences for each persona (CIO sequence, PMO Director sequence, VP IT sequence)
- Enroll contacts in sequences as you research and qualify them
- Monitor open rates and reply rates to see which emails perform best
- Pause or unenroll contacts immediately if they reply or book a meeting

**Reporting: Know Your Numbers**
Pull a weekly report on:
- Calls made this week
- Emails sent this week
- New contacts added to sequences
- Meetings booked (your primary metric)
- Conversion rates at each stage

If your numbers are low, you can fix them. If you don't know your numbers, you can't improve. Your manager will review these with you in 1:1s.

**Other Tools in Your Stack**
- LinkedIn Sales Navigator: Prospecting and research
- Apollo.io or ZoomInfo: Contact data enrichment (emails and direct dials)
- Outreach or Salesloft: Email sequencing and call logging
- Gong or Chorus: Call recording and AI analysis (learn from every call)
- Loom: Send personalized video messages to stand out in email`,
        keyTakeaways: [
          "Log every activity in Salesforce immediately — if it's not logged, it didn't happen.",
          "Know the Salesforce objects: Leads, Contacts, Accounts, Opportunities, Activities.",
          "Fill all critical fields: Industry, Company Size, Last Contact Date, Next Step.",
          "Use Gong/Chorus to review your own calls and improve.",
          "Pull weekly performance reports and know your numbers by heart.",
        ],
        exercise: "Log into Salesforce (or your company's CRM on Day 1). Find 5 existing Leads. Check their activity history. What's missing? What would you add if you were taking over the outreach?",
      },
    ],
  },
  {
    id: "module-7",
    title: "Metrics, Mindset & Daily Routine",
    description: "The habits, KPIs, and mental frameworks that separate top BDRs from average ones.",
    icon: "📊",
    color: "from-red-500 to-red-700",
    lessons: [
      {
        id: "7-1",
        title: "Your BDR Metrics and KPIs",
        duration: "9 min",
        content: `You can't manage what you don't measure. Top BDRs track their numbers obsessively — not to stress about them, but to diagnose problems and improve.

**The Core BDR Metrics**

Activity Metrics (inputs you control):
- Calls per day: Industry benchmark = 50-80 for a pure cold call BDR; 30-50 is realistic for enterprise BDRs doing research-heavy outreach
- Emails per day: 50-100 personalized emails (with sequences doing the heavy lifting)
- LinkedIn touches per day: 10-20
- New accounts researched per week: 20-30

Pipeline Metrics (outputs of your activity):
- Connect Rate: % of calls where someone picks up (typical: 5-15%)
- Conversation Rate: % of connects that become real conversations (typical: 60-80%)
- Meeting Booking Rate: % of conversations that become booked meetings (typical: 15-25%)
- Show Rate: % of booked meetings that actually show up (target: 80%+)
- Qualified Meeting Rate: % of meetings that AE marks as qualified (target: 70%+)

Ultimately: Quota for most enterprise BDRs = 8-15 qualified meetings per month.

**Working Backward From Quota**
If quota = 10 qualified meetings/month:
- Assume 80% show rate → need 12.5 meetings booked
- Assume 20% conversation-to-meeting rate → need 62 conversations
- Assume 10% connect rate → need 620 calls
- That's 31 calls per working day

This is why call volume matters. The math is unforgiving but clear.

**Quality vs. Quantity**
As you get better, your conversion rates improve. A seasoned BDR might have a 30% conversation-to-meeting rate vs. a new BDR's 15%. That means they need half the volume to hit the same quota. Improvement is worth more than hustle.

**Leading vs. Lagging Indicators**
Lagging: Meetings booked (you can't change last week's number)
Leading: Calls made today (you can change this right now)

When you're behind on meetings, check your leading indicators first. Did you hit your call volume? Did you add enough new prospects? The solution is almost always in your inputs.

**Weekly Self-Review Template**
Every Friday, 10 minutes:
1. Meetings booked this week: __
2. Calls made: __ (target: __)
3. Emails sent: __ (target: __)
4. Connect rate: __ %
5. Top objection heard: __
6. What I'll do differently next week: __`,
        keyTakeaways: [
          "Track: calls/day, connect rate, conversation rate, meeting booking rate, show rate.",
          "Work backward from quota to know exactly how many calls you need to make.",
          "Focus on leading indicators (calls today) when lagging indicators (meetings) are low.",
          "Do a weekly self-review every Friday — diagnose before your manager has to.",
          "Improving your conversion rate is worth more long-term than grinding more volume.",
        ],
        exercise: "Set up a personal tracking spreadsheet with: Date, Calls Made, Emails Sent, Connects, Conversations, Meetings Booked. Fill it in every day for 2 weeks and calculate your conversion rates at each stage.",
      },
      {
        id: "7-2",
        title: "Building a Winning Daily Routine",
        duration: "8 min",
        content: `Top BDRs are consistent, not spectacular. They don't have magic days where everything clicks — they have boring, repeatable routines that compound over time.

**The Ideal BDR Day**

7:30-8:00am — Prep
- Review your CRM for any replies or out-of-office responses from overnight
- Check your Google Alerts for trigger events
- Pull your call list for the morning power hour

8:00-10:00am — Morning Power Hour (calls)
This is your prime calling window. Executives are in the office, haven't hit their afternoon wall yet. Do NOTHING but calls during this block. No email, no Slack, no LinkedIn. Just the phone.

10:00-11:30am — Email and LinkedIn Outreach
- Add new prospects to sequences
- Personalize first lines on today's email batch
- Respond to LinkedIn messages
- Send any follow-up emails to morning call voicemails

11:30am-12:00pm — CRM Update and Research
- Log all morning activity
- Research afternoon call targets

12:00-1:00pm — Lunch (actually take it)

1:00-2:30pm — Research and Prospecting
- Build tomorrow's call list
- Identify trigger events and new accounts
- Enrich contact data with Apollo/ZoomInfo

2:30-4:00pm — Afternoon Call Block
Second best calling window. Energy is lower, so attack it before the afternoon slump hits.

4:00-5:00pm — Admin, Follow-ups, Planning
- Log afternoon calls in CRM
- Send follow-up emails from afternoon calls
- Review tomorrow's calendar and prepare for any discovery calls
- Weekly Friday: do your self-review

**Protecting Your Energy**
BDR is a mental endurance sport. You need energy to sound confident and engaged on call 40 of the day. Things that protect your energy:
- Real lunch break away from your desk
- Exercise before work or during lunch
- Batch your admin tasks (don't let CRM updates interrupt call blocks)
- Celebrate small wins — every booked meeting is a win

**The 2-Week Commit**
Every new routine feels uncomfortable. Commit to following this structure exactly for 2 weeks before deciding it doesn't work. Most BDRs abandon a routine after 3 days. The ones who stick it out for 2 weeks start to see the results compound.`,
        keyTakeaways: [
          "Call in blocks — morning 8-10am and afternoon 2:30-4pm are the best windows.",
          "No Slack, no email, no distractions during power hour. Just calls.",
          "Batch your CRM updates and admin — don't let them interrupt your outreach time.",
          "Take a real lunch break — energy management is performance management.",
          "Commit to any new routine for 2 full weeks before evaluating it.",
        ],
        exercise: "Block your calendar for next week right now with: Morning Call Block (8-10am), Afternoon Call Block (2:30-4pm), Research Block (1-2:30pm). Treat these like meetings you can't cancel.",
      },
      {
        id: "7-3",
        title: "Sales Mindset: Resilience and Long-Term Thinking",
        duration: "8 min",
        content: `The BDR role will test your resilience more than almost any job you'll have. Understanding the mental game is just as important as the tactical playbook.

**The Rejection Is Information Mindset**
Every "no" has information in it. If everyone says "we don't have budget right now," that tells you something about your messaging or ICP. If everyone says "we already have a tool," you need a better differentiation story. If everyone hangs up, your opener needs work.

Stop counting rejections and start categorizing them. Your goal is to find the pattern so you can improve.

**Identity vs. Results**
Your identity as a person is NOT your booking rate for this week. This is one of the biggest traps new salespeople fall into — they confuse a bad week with being bad at the job.

A bad week is data. It's not character. The best salespeople in the world have bad weeks. They write down what happened, adjust, and move forward.

**The Compound Effect in Sales**
Every call you make, every email you send, every discovery call you run makes you better at the next one. In month 1, you'll be clunky and awkward. By month 3, you'll have heard every objection dozens of times and have an instinctive response. By month 6, your conversion rates will have improved dramatically — not because you're working harder, but because you've compounded your skill.

Trust the process. Show up every day. The results will come.

**Managing Your Manager**
Your manager wants to see:
1. Consistent activity (call volume, emails, LinkedIn touches)
2. Pipeline growth (new accounts added, meetings booked)
3. Coachability (can you take feedback and change?)

The BDRs who get promoted aren't always the top performers. They're the ones who are consistent, coachable, and professional. Show up, do the work, ask for feedback, implement it.

**When It Gets Hard**
Every BDR hits a wall around month 2-3 where the novelty wears off and the grind feels real. Here's what to do:
- Talk to your manager or a senior BDR — everyone goes through this
- Look at your conversion rate improvements from month 1 — celebrate the progress
- Set a 30-day goal that's in your control (calls made, emails sent) not outcomes
- Remember why you started: this is your paid sales education and your path to AE

You came from personal training. You already know how to push through physical and mental discomfort. That resilience is your edge.`,
        keyTakeaways: [
          "Rejection = information to improve your approach, not judgment on your character.",
          "Separate your identity from your weekly results. A bad week is data, not destiny.",
          "Trust the compound effect — skills build invisibly, then suddenly.",
          "Managers promote consistent, coachable BDRs — not just top performers.",
          "Your PT background = resilience advantage. You know how to grind.",
        ],
        exercise: "Write down your 'why' for pursuing this career change. What does becoming a great AE in 18 months look like? What does it mean for your life? Read it every Monday morning before your first call.",
      },
    ],
  },
];

export function getTotalLessons(): number {
  return curriculum.reduce((acc, module) => acc + module.lessons.length, 0);
}

export function getLessonById(moduleId: string, lessonId: string): Lesson | undefined {
  const module = curriculum.find((m) => m.id === moduleId);
  return module?.lessons.find((l) => l.id === lessonId);
}

export function getModuleById(moduleId: string): Module | undefined {
  return curriculum.find((m) => m.id === moduleId);
}
