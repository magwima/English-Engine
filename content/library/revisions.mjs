/* Revisions to the 24 B1/B2 classes, in the style of the teacher's own decks (Dec 2026):
   - goals: the "Today: by the end of this class, you can…" slide
   - reading: model answers to the reading questions, which move from the long homework into the class
     (students answer them on a slide and see the model answer after they check)
   - short: the answer key for the short homework (one per gap; "a / b" = either is right). Students see it only after handing in.
   The build script (build-library-seed.mjs) merges these into b1.mjs and b2.mjs. Order = class order. */

export const B1 = [
/* 1 procrastination */ {
  goals: ["talk about deadlines and work habits with phrases like put off and get round to", "understand a short case study about a team that stopped leaving things until the last minute", "explain why people procrastinate – and argue the other side", "tell the story of your most stressful deadline"],
  reading: ["Any rule, with a reason – for example: 'just do the first two minutes', because starting is the hardest part and people usually continue.", "Mostly because of feelings, not time management: when a task is boring, difficult or a little scary, we look for something more pleasant to feel better for a few minutes."],
  short: ["deadline", "distraction", "procrastinate", "put off", "snowed under / overwhelmed", "break down", "prioritise", "got round to / get round to", "last-minute", "overwhelmed"] },
/* 2 habits */ {
  goals: ["talk about habits and routines with phrases like stick to, give up and take up", "understand how an app like Duolingo builds habits", "debate whether apps help us learn or just keep us hooked", "plan your own 30-day challenge"],
  reading: ["Streaks, reminders (from the owl, Duo) and very short lessons.", "That it helps people learn words but not hold real conversations – and some users protect their streak without really learning."],
  short: ["reminder", "routine / habit", "take up", "stick to", "give up", "motivation", "streak", "consistent", "reward", "habit"] },
/* 3 sleep */ {
  goals: ["talk about sleep and energy with words like nap, alert and sleep-deprived", "understand why sleep matters for memory, health and decisions at work", "give advice with You should…, Why don't you… and If I were you…", "debate whether companies should care how much we sleep"],
  reading: ["It sorts the day's information and moves important memories into long-term storage. Sleep also helps to control hunger and mood.", "Phones in the bedroom, late emails, long commutes – and the idea that sleeping less shows you work hard."],
  short: ["oversleep", "nap", "sleep on it", "night owl", "sleep-deprived", "jet lag", "recharge", "alert", "insomnia", "memory"] },
/* 4 languages */ {
  goals: ["talk about learning English with phrases like pick up, get by and brush up on", "understand the story of an adult who became confident in English at work", "say what works for you as a learner, and argue the other side", "make your own English plan for the next month"],
  reading: ["She listened every day (podcasts, series with English subtitles), she wrote down useful phrases from work in a notebook and used them the same week, and she joined a weekly speaking class.", "That people need to understand her, not hear perfect grammar: clear communication matters more than having no mistakes."],
  short: ["fluent", "accent", "pick up", "get by", "progress", "mistakes", "brush up on", "confident", "immerse yourself", "native speaker"] },
/* 5 stress */ {
  goals: ["talk about pressure at work with words like workload, cope with and burnout", "understand the difference between helpful and harmful stress", "give advice to a stressed friend or colleague", "tell the story of a stressful situation that ended well"],
  reading: ["Their bodies reacted in the same way, but Kasia saw the stress as a threat and panicked, while Radu saw it as energy, made a plan and asked for help.", "When it never stops: long hours every week, no sleep, no support and no control. This can lead to burnout."],
  short: ["workload", "burnout", "anxious", "calm down", "under pressure", "cope with", "challenge", "support", "switch off", "pressure"] },
/* 6 office */ {
  goals: ["talk about where and how you work with words like commute, hybrid and face-to-face", "understand the return-to-office debate, with Amazon as a case study", "negotiate a compromise between a manager and an employee", "describe your ideal working week"],
  reading: ["Amazon said it is easier to learn, work together and keep a strong culture when people are in the same place.", "Offices help with training new people, solving problems quickly, building trust and small conversations that lead to ideas. Home working helps with focused tasks (fewer interruptions) and saves commuting time."],
  short: ["commute", "hybrid", "focus / concentrate", "interruptions", "face-to-face", "flexible", "touch base", "same page", "productivity", "remote"] },
/* 7 money */ {
  goals: ["talk about money with words like budget, afford and pay rise", "understand why saving is hard and how schemes like PPK work", "debate whether saving for a pension should be compulsory", "tell the story of your best or worst money decision"],
  reading: ["We give more value to things we can have now than to things we can have later – a new phone this week feels more real than a comfortable life in 2060.", "People are put into the scheme automatically and must actively opt out. Most people don't change the default, because saying no takes effort."],
  short: ["save up", "pension / retirement", "automatic", "impulse buy", "interest", "afford", "opt out", "pay rise", "budget", "retirement"] },
/* 8 happiness */ {
  goals: ["talk about teams and managers with words like feedback, trust and speak up", "understand what Google learned about great teams", "give specific, positive feedback in English", "describe the best team you've been part of"],
  reading: ["Feeling safe in a team to take risks, ask questions, admit mistakes and disagree without being embarrassed or punished (plus an example from your work).", "Who was in the team: the same education, being friends outside work, introverts or extroverts, or having a strong leader."],
  short: ["feedback", "speak up", "positive", "grateful", "blame", "take a risk", "trust", "engaged", "praise", "well-being / wellbeing"] },
/* 9 phones */ {
  goals: ["talk about digital habits with words like screen time, notifications and unplug", "understand research about phones, attention and conversation", "debate phones in meetings – and argue the other side", "set yourself a phone rule for the next week"],
  reading: ["People say the conversation feels less close and less meaningful, even if nobody uses the phone. It can also reduce concentration.", "Ignoring someone to look at your phone – for example, checking messages while a friend is talking to you at dinner."],
  short: ["screen time", "notifications", "scroll", "keep in touch", "phubbing", "concentrate", "addicted", "lonely", "unplug", "multitask"] },
/* 10 start-ups */ {
  goals: ["talk about new businesses with words like founder, investor and funding", "understand the Airbnb story and why timing mattered", "pitch a start-up idea in 60 seconds", "ask and answer investors' questions"],
  reading: ["During a big design conference, when all the hotels were full, they put three air mattresses on their floor, made a simple website and offered 'air bed and breakfast'. Three guests came.", "There was a financial crisis: many people needed extra money and travellers wanted cheaper places to stay. Smartphones, online payments and reviews were also becoming normal."],
  short: ["founders", "business model", "investors", "launch", "turned down", "fail", "funding", "customers", "timing", "start-up"] },
/* 11 home */ {
  goals: ["talk about moving and travelling with phrases like settle in, get used to and homesick", "understand a story about living in a new city or country", "describe your hometown to a foreigner", "say what 'home' means to you"],
  reading: ["Andrei moved to another country and culture, and Ola moved to the capital in her own country – but both left the place where everybody knew them and had to start again.", "The people you love, plus the places where you became who you are. He has two homes."],
  short: ["homesick", "settle in", "hometown", "broaden your horizons", "move abroad", "get used to", "expat", "roots", "culture shock", "belong"] },
/* 12 moving */ {
  goals: ["talk about health at work with words like posture, stretch and sedentary", "understand why walking meetings are becoming popular", "plan a healthier office with a group", "look back at the course and choose what you'll keep doing"],
  reading: ["At least 150 minutes of moderate activity a week (about 20 minutes a day), and less time sitting.", "For presentations, detailed numbers, meetings with more than three or four people, in heavy rain, or where there are no parks."],
  short: ["back pain", "step count", "energy", "fresh air", "sedentary", "standing desk", "posture", "walking meeting", "stretch", "get into shape"] },
];

export const B2 = [
/* 1 why */ {
  goals: ["use 12 expressions for purpose and leadership, like walk the talk and trade-off", "analyse the Patagonia case and separate purpose from marketing", "debate whether business has a duty beyond profit – and defend the side you disagree with", "state your own professional 'why' in one sentence"],
  reading: ["Because on the biggest shopping day of the year a clothing company told people not to buy its jacket, and to buy less in general.", "The family transferred ownership to a trust and a non-profit, so profits not reinvested in the business now go to fighting climate change, not to the owners.", "Patagonia still sells clothes, uses resources and makes a profit; its products are expensive; a private company can make choices public companies can't; and many brands copy the 'purpose' story without changing anything (greenwashing)."],
  short: ["greenwashing", "mission statement", "bottom line", "counterintuitive", "brand loyalty", "shareholders", "trade-off", "lead by example", "stand for", "authentic", "walk the talk", "purpose-driven"] },
/* 2 motivation */ {
  goals: ["use words like incentive, autonomy and backfire to talk about motivation", "understand the research on rewards and creative work", "redesign a bonus scheme in a negotiation", "describe what motivates you, with examples"],
  reading: ["It had money, professional writers and editors, a powerful brand and a clear business model.", "They work for simple, routine tasks with a clear right answer; for creative tasks that need judgement, big rewards can narrow focus and reduce performance.", "Both gave people time and freedom (autonomy) to work on their own ideas, and good results came out of it."],
  short: ["incentive", "mastery", "backfired", "micromanages", "intrinsic", "game the system", "carrot and stick / carrot-and-stick", "extrinsic", "autonomy", "performance-related", "purpose", "go the extra mile"] },
/* 3 choice */ {
  goals: ["use words like range, opportunity cost and narrow down to talk about decisions", "understand the jam study and why later research is more complicated", "redesign a confusing product offer", "say whether you are a maximiser or a satisficer, with examples"],
  reading: ["More shoppers stopped at 24 jams, but only about 3% of them bought; with 6 jams, about 30% bought.", "Because we can always imagine that one of the options we didn't choose would have been better, and choice raises our expectations.", "Later studies got mixed results: choice seems to overwhelm us mainly when options are hard to compare, when we don't know what we want, or when we are tired."],
  short: ["satisficer", "narrow down", "opportunity cost", "decision fatigue", "private label / private-label", "maximiser", "overwhelming", "expectations", "replicate", "range", "paralysis", "regret"] },
/* 4 introverts */ {
  goals: ["use words like reserved, assertive and groupthink to talk about personality at work", "understand research on open-plan offices and brainstorming", "redesign an office and meetings for every personality", "describe your ideal working environment"],
  reading: ["After moving to open-plan offices, face-to-face interaction fell by around 70% and electronic communication went up.", "People who feel most alive and capable in quieter, less stimulating environments and need time alone to think and recharge. It's not the same as shy: many introverts are good speakers and leaders.", "People who work alone first and then share often produce more and better ideas than groups who brainstorm together from the start."],
  short: ["think on your feet", "dominate", "open-plan", "extrovert", "solitude", "brainstorm", "reserved", "groupthink", "assertive", "recharge", "introvert", "outgoing"] },
/* 5 speaking */ {
  goals: ["use words like pace, pitch and takeaway to talk about presenting", "analyse what made the 2007 iPhone launch work", "give a 90-second presentation with the rule of three and a pause for effect", "give useful feedback on someone's voice and structure"],
  reading: ["The rule of three, suspense, repetition, slow speech with pauses, and a lot of rehearsal.", "Because listeners can't go back and reread, so repetition helps them follow you; in writing it can look weak.", "Decide your one takeaway, use three parts, simple words, slow down, pause, and practise out loud – clear is more impressive than complicated."],
  short: ["takeaway", "filler words", "rehearse", "pace", "project", "captivate / engage", "rhetorical", "concise", "pitch", "engage / captivate", "pause for effect", "tone of voice"] },
/* 6 attention */ {
  goals: ["use words like consent, harvest and accountable to talk about data", "explain the Cambridge Analytica case clearly", "decide what is ethical use of customer data in your industry", "argue for and against the advertising business model"],
  reading: ["Facebook's rules at the time let apps collect information about users' friends, so the app gathered data from millions of people who never used it.", "Zuckerberg was questioned by Congress, Facebook's share price fell and it was fined $5 billion by the FTC in 2019; Cambridge Analytica closed in May 2018.", "Many services are free because users' attention and data are the product sold to advertisers, so algorithms are designed to keep us scrolling."],
  short: ["harvested", "whistleblower", "personal data", "regulator", "accountable", "algorithm", "consent", "targeted", "business model", "breach", "manipulate", "opt out"] },
/* 7 balance */ {
  goals: ["use words like entitled to, set boundaries and unwind to talk about work and free time", "compare right-to-disconnect laws in France and Portugal", "negotiate a team policy for messages after hours", "describe your own work–life balance and one change you'll make"],
  reading: ["France makes companies with 50+ employees negotiate rules; Portugal says employers with 10+ workers should not contact staff outside working hours (except in exceptional situations) and can be fined.", "International jobs work across time zones, some employees prefer flexibility, and the laws are hard to enforce.", "Because managers set the tone: if the boss emails at midnight, people feel they must reply."],
  short: ["legislation", "on call", "presenteeism", "entitled to", "always-on", "set boundaries", "overtime", "four-day week", "enforce", "unwind", "work–life balance / work-life balance", "wellbeing / well-being"] },
/* 8 single story */ {
  goals: ["use words like stereotype, nuance and misinterpret to talk about culture", "understand when cultural generalisations help and when they harm", "tell a richer story about your own country", "deal with a cultural misunderstanding at work"],
  reading: ["Because they are usually a shortcut our brains use to understand a complicated world, not an attempt to hurt people.", "They can help us avoid misunderstandings (for example about direct feedback or silence), but become dangerous when they are the only thing we see and we stop treating people as individuals.", "She told a different, more personal story: her grandmother's bakery, Gdańsk shipyard history and her brother's start-up."],
  short: ["challenge", "perception", "misinterpreted", "unconscious bias", "generalise", "stereotype", "direct", "break the ice", "cross-cultural", "narrative", "nuance", "prejudice"] },
/* 9 decisions */ {
  goals: ["use words like default, decoy and nudge to talk about decisions", "explain the decoy effect and the power of defaults", "design ethical nudges for your company", "recognise pricing tricks and resist them"],
  reading: ["Nobody chooses it, but it makes print + online at the same price look like a bargain, so more people choose the expensive bundle.", "The design of the form: in opt-out countries people are donors unless they say no, and most people keep the default.", "Would the company be happy to explain the design openly to the customer? If not, it's probably a trap."],
  short: ["decoy", "default", "nudge", "perceived value", "irrational", "framed", "anchor", "bias", "exploit", "subscription", "choice architecture", "opt-out"] },
/* 10 automation */ {
  goals: ["use words like automation, obsolete and reskill to talk about the future of work", "understand the Kodak case and the ATM paradox", "decide which jobs to automate in a strategy meeting", "describe how technology is changing your own job"],
  reading: ["A camera without film threatened the film business that made Kodak rich, so it protected that business and hoped the change would be slow.", "The number of tellers grew for decades: ATMs made branches cheaper, so banks opened more, and tellers moved to selling and building relationships with customers.", "Machines usually replace tasks, not whole jobs; they often complement human skills, and new jobs appear – though transitions can be painful."],
  short: ["replace", "disrupted", "reskill", "routine", "obsolete", "complement", "made redundant", "labour market", "adapt", "productivity", "breakthrough", "automation"] },
/* 11 failure */ {
  goals: ["use words like incumbent, pivot and cannibalise to talk about strategy", "analyse why Blockbuster missed Netflix", "run a 'pre-mortem' for your own company", "tell the story of a failure and what you learned"],
  reading: ["They found the idea amusing, they were protecting a profitable business with stores and late fees, and in 2000 almost nobody had fast internet at home.", "It started streaming films over the internet, knowing it would one day cannibalise its own DVD business.", "It's about timing and courage: the winner is not always the first, but the one willing to keep experimenting and to destroy its own business before someone else does."],
  short: ["cannibalise", "hindsight", "filed for bankruptcy", "revenue stream", "incumbent", "complacent", "original thinkers", "underestimated", "pivot", "procrastinate", "take the plunge", "first-mover advantage"] },
/* 12 trust */ {
  goals: ["use words like reputation, verify and leap of faith to talk about trust", "understand how BlaBlaCar builds trust between strangers", "design a sharing-economy service and explain how it builds trust", "look back at the course and say what you'll use at work"],
  reading: ["Its founder couldn't get a train home at Christmas 2003, noticed most cars on the motorway carried one person, and built a website for sharing car journeys (the company started in 2006).", "Verified phone numbers and emails, ID checks, photos, profiles, the Bla/BlaBla/BlaBlaBla chattiness level, and ratings and reviews after every trip.", "Trusting individuals directly through their digital reputation instead of through institutions. Weaknesses: fake reviews, unfair or biased ratings, lots of data collected, and unclear responsibility when things go wrong."],
  short: ["platform", "reputation", "fraud", "institutions", "transparency", "sharing economy", "verify", "leap of faith", "rating", "Peer-to-peer", "accountability", "trustworthy"] },
];
