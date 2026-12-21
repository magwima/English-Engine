/* Practice for Fortuna Dorota — A2, works in health and safety; wants fluency and new vocabulary. Short sentences, everyday work English. */
export const studentId = "Yrelsj--85OMWqAz";
export const items = [
{
  id: "pr-dorota-g1", kind: "grammar", title: "My working day: present simple or continuous?",
  intro: "What you do every day, and what you are doing now.",
  content: { items: [
    { q: "I ___ safety checks every morning.", options: ["do", "am doing", "does"], answer: 0, why: "Every morning = a routine: present simple (I do)." },
    { q: "Look! That worker ___ a helmet.", options: ["doesn't wear", "isn't wearing", "not wear"], answer: 1, why: "Something happening now: present continuous (isn't wearing)." },
    { q: "She ___ (work) in the warehouse on Mondays.", answer: ["works"], why: "He / she / it + present simple: add -s (works)." },
    { q: "We ___ (check) the fire exits at the moment.", answer: ["are checking", "'re checking"], why: "At the moment = now: are + -ing." },
    { q: "___ you usually start work at 7?", options: ["Do", "Are", "Does"], answer: 0, why: "Questions in the present simple with I / you / we / they: Do…?" },
    { q: "He never ___ the safety meeting.", options: ["miss", "misses", "is missing"], answer: 1, why: "'Never' shows a habit: present simple, he misses." },
    { q: "Today I ___ in the office because it's raining.", options: ["work", "am working"], answer: 1, why: "Today only, not a routine: present continuous." },
    { q: "The alarm ___ (ring) every Friday at 11 for a test.", answer: ["rings"], why: "A regular event: present simple, it rings." },
  ] },
},
{
  id: "pr-dorota-g2", kind: "grammar", title: "Safety rules: must, have to, mustn't, don't have to",
  intro: "The most important words for a health and safety job.",
  content: { items: [
    { q: "You ___ wear safety glasses in the workshop. It's the rule.", options: ["must", "mustn't", "don't have to"], answer: 0, why: "A rule — it's necessary: must / have to." },
    { q: "You ___ smoke near the gas tanks. It's dangerous!", options: ["don't have to", "mustn't", "have to"], answer: 1, why: "It's not allowed: mustn't." },
    { q: "Visitors ___ wear boots in the office — only in the factory.", options: ["mustn't", "don't have to", "must"], answer: 1, why: "It's not necessary (but it's OK if they do): don't have to." },
    { q: "Everyone ___ (have to) do the fire training once a year.", answer: ["has to"], why: "Everyone = he / she: has to." },
    { q: "You ___ run in the corridors. Walk, please.", options: ["mustn't", "don't have to"], answer: 0, why: "It's forbidden: mustn't." },
    { q: "Yesterday I ___ (have to) write three accident reports.", answer: ["had to"], why: "Past of must / have to: had to." },
    { q: "___ we wear gloves for this job?", options: ["Must", "Do we have to", "Have we to"], answer: 1, why: "Questions: Do I / we have to…? ('Must we…?' is possible but very formal.)" },
    { q: "You ___ tell your manager about every accident, even a small one.", options: ["must", "mustn't"], answer: 0, why: "It's necessary: must." },
  ] },
},
{
  id: "pr-dorota-g3", kind: "grammar", title: "What happened? Past simple for reports",
  intro: "Irregular verbs you need when you talk about an accident or an incident.",
  content: { items: [
    { q: "A worker ___ (fall) from a ladder yesterday.", answer: ["fell"], why: "fall → fell (irregular)." },
    { q: "He ___ (hurt) his arm, but not badly.", answer: ["hurt"], why: "hurt → hurt (the same in the past)." },
    { q: "We ___ (call) the first-aid team immediately.", answer: ["called"], why: "Regular verb: call → called." },
    { q: "I ___ (write) the report in the afternoon.", answer: ["wrote"], why: "write → wrote." },
    { q: "The ladder ___ broken.", options: ["was", "were", "is"], answer: 0, why: "Past of 'is' with one thing: was." },
    { q: "___ anyone see the accident?", options: ["Did", "Was", "Does"], answer: 0, why: "Past simple questions: Did + subject + verb (did anyone see)." },
    { q: "No, nobody ___ it.", options: ["saw", "didn't see", "seen"], answer: 0, why: "'Nobody' is already negative, so the verb is positive: nobody saw." },
    { q: "After the accident, we ___ (buy) new ladders.", answer: ["bought"], why: "buy → bought." },
  ] },
},
{
  id: "pr-dorota-w1", kind: "writing", title: "Five safety rules for a new worker",
  intro: "Short and clear. Use must, mustn't and don't have to.",
  content: {
    prompt: "A new person is starting work at your company on Monday. Write a short message with the five most important safety rules, and why they are important.",
    points: ["Say hello and welcome them", "Five rules (must / mustn't / have to)", "One reason for each rule", "Say who to ask for help"],
    phrases: ["Welcome to…", "You must always…", "You mustn't…", "You don't have to…, but…", "because…", "If you have a question, ask…"],
    min: 70, max: 130,
  },
},
{
  id: "pr-dorota-w2", kind: "writing", title: "A short accident report",
  intro: "Past simple only. Who, what, where, when — and what you did.",
  content: {
    prompt: "Imagine there was a small accident at work yesterday (not serious!). Write a short report email to your manager.",
    points: ["When and where it happened", "What happened (past simple)", "Was anyone hurt?", "What you did after the accident", "What we must change"],
    phrases: ["Yesterday at about…", "A worker…", "Luckily,…", "We immediately…", "In the future, we must…"],
    min: 70, max: 130,
  },
},
{
  id: "pr-dorota-w3", kind: "writing", title: "My typical working day",
  intro: "Present simple, time words and new job vocabulary.",
  content: {
    prompt: "Describe a typical working day for you, from morning to evening. What do you do, who do you meet, what do you like and not like?",
    points: ["When you start and how you get to work", "Three things you do every day", "What you like about your job", "What you don't like", "What you do after work"],
    phrases: ["I usually…", "First,…", "After that,…", "In the afternoon,…", "My favourite part is…", "I don't like… because…"],
    min: 80, max: 140,
  },
},
{
  id: "pr-dorota-s1", kind: "speaking", title: "This is my job",
  intro: "Speak for one minute. Don't worry about mistakes — just keep talking.",
  content: {
    prompt: "Tell me about your job: where you work, what you do, and why health and safety is important there.",
    points: ["Where you work", "What you do every day", "One example of a danger at work", "Why you like (or don't like) your job"],
    phrases: ["I work at / for…", "I'm responsible for…", "Every day I…", "For example,…", "I like it because…"],
    seconds: 75,
  },
},
{
  id: "pr-dorota-s2", kind: "speaking", title: "Explain the rules",
  intro: "Imagine you are talking to a visitor in your workplace.",
  content: {
    prompt: "A visitor is coming to your workplace. Explain the safety rules to them: what they must wear, what they mustn't do, and what to do if the alarm rings.",
    points: ["What to wear", "Two things they mustn't do", "Where to go if the alarm rings", "Who to ask for help"],
    phrases: ["Before you go in, you must…", "Please don't…", "If you hear the alarm,…", "The exit is…", "If you need help,…"],
    seconds: 90,
  },
},
{
  id: "pr-dorota-s3", kind: "speaking", title: "My last weekend",
  intro: "Past simple — speak slowly and clearly.",
  content: {
    prompt: "Tell me about your last weekend. What did you do, where did you go, who did you see, and what was the best part?",
    points: ["Saturday", "Sunday", "Who you were with", "The best part"],
    phrases: ["On Saturday morning, I…", "Then we went…", "In the evening,…", "The best part was…", "It was really…"],
    seconds: 75,
  },
},
];
