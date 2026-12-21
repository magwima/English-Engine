/* Practice for Justyna Morawska — B2, works in HR, loves travelling. Teacher's note: make sure she fixes the small errors;
   she gets closer to fluency once the small errors are addressed. So: articles, prepositions, tenses, agreement, and self-checking. */
export const studentId = "ZkwbVrSkmZnOgaa3";
export const items = [
{
  id: "pr-justyna-g1", kind: "grammar", title: "The small words: a, an, the or nothing",
  intro: "Articles are the most common small error for Polish speakers. Eight quick ones from HR life.",
  content: { items: [
    { q: "We're looking for ___ experienced HR assistant.", options: ["a", "an", "the", "— (nothing)"], answer: 1, why: "'Experienced' starts with a vowel sound, so: an. It's one of many, not a specific one, so not 'the'." },
    { q: "___ candidate we interviewed yesterday was excellent.", options: ["A", "The", "— (nothing)"], answer: 1, why: "We know which candidate: the one we interviewed yesterday. Specific = the." },
    { q: "She works in ___ human resources.", options: ["the", "a", "— (nothing)"], answer: 2, why: "Names of departments and fields used generally take no article: in human resources, in marketing." },
    { q: "Could you send me ___ CV you mentioned?", options: ["a", "the", "— (nothing)"], answer: 1, why: "'You mentioned' makes it specific: the CV." },
    { q: "___ employees usually prefer flexible hours. (all employees in general)", options: ["The", "— (nothing)"], answer: 1, why: "Plural nouns used in general take no article: Employees prefer… (not The employees, unless you mean a specific group)." },
    { q: "I'm going on ___ holiday to ___ Croatia next week.", options: ["a / the", "— / —", "the / —"], answer: 1, why: "'Go on holiday' has no article, and most country names have none: Croatia, Poland, Italy." },
    { q: "She's ___ best recruiter in our team.", options: ["a", "the", "— (nothing)"], answer: 1, why: "Superlatives always take 'the': the best, the most experienced." },
    { q: "He's got ___ interview at ___ ten o'clock.", options: ["an / —", "a / the", "the / —"], answer: 0, why: "An interview (one, not specific, vowel sound). Times take no article: at ten o'clock." },
  ] },
},
{
  id: "pr-justyna-g2", kind: "grammar", title: "Prepositions that trip people up",
  intro: "One small word can change the meaning — or just sound 'not quite right'. Type the missing preposition.",
  content: { items: [
    { q: "She applied ___ the position of HR coordinator.", answer: ["for"], why: "apply FOR a job / position (but apply TO a company)." },
    { q: "He's responsible ___ onboarding new staff.", answer: ["for"], why: "responsible FOR something." },
    { q: "It depends ___ the budget.", answer: ["on"], why: "depend ON (never 'depend from' — a very common error for Polish speakers, from 'zależy od')." },
    { q: "We discussed ___ the new holiday policy. (type 'nothing' if no preposition is needed)", answer: ["nothing", "-", "—", "none"], why: "discuss something — no preposition. 'Discuss about' is wrong (but 'talk about' is right)." },
    { q: "I'm really good ___ remembering names.", answer: ["at"], why: "good AT something / doing something." },
    { q: "The meeting is ___ Monday ___ 9 a.m.", options: ["on / at", "in / at", "at / on"], answer: 0, why: "ON days and dates, AT times." },
    { q: "She's been working here ___ 2019.", options: ["since", "for", "from"], answer: 0, why: "SINCE + a point in time (2019, Monday); FOR + a period (five years)." },
    { q: "Congratulations ___ your promotion!", answer: ["on"], why: "congratulations ON something." },
  ] },
},
{
  id: "pr-justyna-g3", kind: "grammar", title: "Present perfect or past simple?",
  intro: "The difference between 'I worked' and 'I have worked' — and the little extra -s that goes missing.",
  content: { items: [
    { q: "I ___ in HR for eight years, and I still love it.", options: ["worked", "have worked", "work"], answer: 1, why: "Started in the past and still true now: present perfect (have worked)." },
    { q: "I ___ my first job in 2016.", options: ["have started", "started", "had started"], answer: 1, why: "A finished time (in 2016) always takes the past simple." },
    { q: "___ you ever ___ to Japan?", options: ["Did / go", "Have / been", "Were / going"], answer: 1, why: "Life experience, no specific time: Have you ever been…?" },
    { q: "We ___ (hire) three new people last month.", answer: ["hired"], why: "'Last month' is finished time: past simple." },
    { q: "We ___ (already / hire) three new people this month.", answer: ["have already hired", "'ve already hired"], why: "'This month' isn't finished, and 'already' fits the present perfect." },
    { q: "She ___ (work) from home on Fridays.", answer: ["works"], why: "Third person singular in the present simple needs -s: she works. A tiny ending — but people notice when it's missing!" },
    { q: "Everyone in the team ___ a laptop.", options: ["have", "has"], answer: 1, why: "'Everyone', 'everybody', 'each' take a singular verb: everyone has." },
    { q: "The news ___ good: the new policy was approved.", options: ["is", "are"], answer: 0, why: "'News' is uncountable and singular in English: the news is good." },
  ] },
},
{
  id: "pr-justyna-w1", kind: "writing", title: "Feedback email after a probation period",
  intro: "Clear, kind and precise — then check every article and every -s before you send it.",
  content: {
    prompt: "A new employee is finishing their three-month probation period. They are doing well, but there are two areas to improve. Write the email you would send them to confirm they've passed and to give balanced feedback.",
    points: ["Congratulate them and confirm the result", "Two specific things they do well", "Two things to work on, phrased constructively", "Next steps: a meeting, training, goals", "Before you send: check a / an / the, prepositions, and every he/she + -s"],
    phrases: ["I'm pleased to confirm that…", "You've shown real strength in…", "One area to focus on is…", "It would be great to see…", "Let's meet to discuss…"],
    min: 160, max: 230,
  },
},
{
  id: "pr-justyna-w2", kind: "writing", title: "Recommend a city to a colleague",
  intro: "Friendly and informal — but still no small errors!",
  content: {
    prompt: "A colleague from another country is going to visit a city you know well, for a long weekend. Write them a message with your best tips: where to stay, what to eat, what to see — and what to avoid.",
    points: ["A warm opening", "Where to stay and how to get around", "Two or three things they really must do", "One thing to avoid (a tourist trap!)", "Self-check: articles with places (the Vistula, — Kraków, the old town)"],
    phrases: ["You're going to love it!", "If I were you, I'd…", "Don't miss…", "It's well worth…", "Whatever you do, don't…", "Have a great trip!"],
    min: 150, max: 220,
  },
},
{
  id: "pr-justyna-w3", kind: "writing", title: "Opinion: should job adverts show the salary?",
  intro: "An HR topic with strong opinions on both sides.",
  content: {
    prompt: "In some countries, job adverts must show the salary. Should this be the rule in Poland too? Write your opinion, using your experience in HR.",
    points: ["Your opinion in the first sentence", "Two reasons, each with an example from HR", "What the other side would say", "Your conclusion", "Self-check: present perfect vs past simple, and 'since' / 'for'"],
    phrases: ["From an HR point of view,…", "One major advantage is…", "On the other hand,…", "It's often argued that…", "To sum up,…"],
    min: 180, max: 250,
  },
},
{
  id: "pr-justyna-s1", kind: "speaking", title: "Walk me through your onboarding",
  intro: "Speak slowly and carefully. Small words matter more than speed.",
  content: {
    prompt: "Explain to a new manager how onboarding works in your company (or how it should work): the first day, the first week and the first month.",
    points: ["Before day one: what's prepared", "The first day — step by step", "The first week and the first month", "One thing you'd like to improve"],
    phrases: ["First of all,…", "Once they've…", "After that,…", "By the end of the first month,…", "What I'd really like to change is…"],
    seconds: 150,
  },
},
{
  id: "pr-justyna-s2", kind: "speaking", title: "A difficult conversation (no names!)",
  intro: "Use past tenses carefully: past simple for events, past perfect for what happened before.",
  content: {
    prompt: "Tell the story of a difficult conversation you once had at work — giving bad news, solving a conflict, or saying no. Don't use real names. How did you prepare, what happened, and what did you learn?",
    points: ["The situation and why it was difficult", "How you prepared", "What was said — and how the other person reacted", "What you'd do the same or differently next time"],
    phrases: ["I knew I had to…", "I'd been dreading it because…", "To my surprise, …", "In hindsight,…", "The lesson I took from it was…"],
    seconds: 150,
  },
},
{
  id: "pr-justyna-s3", kind: "speaking", title: "The trip that didn't go to plan",
  intro: "Relax, enjoy the story — then listen back and count your articles.",
  content: {
    prompt: "Talk about a trip where something didn't go to plan: a missed flight, bad weather, a lost bag, a wrong hotel. What happened and how did it end?",
    points: ["Where you were going and what the plan was", "What went wrong", "How you solved it (or didn't!)", "Would you laugh about it now?"],
    phrases: ["We were supposed to…", "Unfortunately,…", "As if that wasn't enough,…", "Luckily,…", "Now I can laugh about it, but…"],
    seconds: 120,
  },
},
];
