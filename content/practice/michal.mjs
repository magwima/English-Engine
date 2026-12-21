/* Practice for Korczak Michał (Telbridge) — B2, works in telecoms; wants fluency and new vocabulary. */
export const studentId = "bviLIpYyWerX_BDD";
export const items = [
{
  id: "pr-michal-g1", kind: "grammar", title: "Talking about the future of tech",
  intro: "will, going to, the present continuous, the future continuous and the future perfect.",
  content: { items: [
    { q: "Look at these numbers — the network ___ crash if traffic keeps growing like this.", options: ["will", "is going to", "is"], answer: 1, why: "A prediction based on evidence you can see now: going to." },
    { q: "I ___ the engineers at 3 p.m. tomorrow; it's in my calendar.", options: ["meet", "am meeting", "will meet"], answer: 1, why: "A fixed arrangement with a time and other people: present continuous." },
    { q: "By 2030, most homes ___ (switch) to fibre.", answer: ["will have switched"], why: "Completed before a future point ('by 2030'): future perfect — will have + past participle." },
    { q: "This time next week, we ___ (test) the new antennas in Gdańsk.", answer: ["will be testing"], why: "An action in progress at a specific future time: future continuous." },
    { q: "The update ___ at midnight, according to the release schedule.", options: ["starts", "will have started", "is starting to"], answer: 0, why: "Timetables and schedules use the present simple: the update starts at midnight." },
    { q: "Don't worry, I ___ call the customer back right now.", options: ["'ll", "'m going to", "'m calling"], answer: 0, why: "A decision made at the moment of speaking: will." },
    { q: "Experts think 6G ___ (probably / not / arrive) before 2030.", answer: ["probably won't arrive", "will probably not arrive"], why: "'Probably' goes after will but before won't: will probably arrive / probably won't arrive." },
    { q: "When the new tower ___ ready, coverage will improve.", options: ["will be", "is", "is going to be"], answer: 1, why: "After time words like when, as soon as, until — use the present simple, even about the future." },
  ] },
},
{
  id: "pr-michal-g2", kind: "grammar", title: "What it must be: modals of deduction",
  intro: "Troubleshooting English: must, might, can't — about now and about the past.",
  content: { items: [
    { q: "The light on the router is red. There ___ be a problem with the connection.", options: ["must", "can't", "should"], answer: 0, why: "Strong certainty based on evidence: must be." },
    { q: "That ___ be the cable — we replaced it this morning.", options: ["must", "can't", "might"], answer: 1, why: "You're sure it's NOT true: can't be (not 'mustn't be')." },
    { q: "I'm not sure why it's slow. It ___ be the Wi-Fi, or it could be the server.", options: ["must", "might", "can't"], answer: 1, why: "Possible but not certain: might / could / may." },
    { q: "The customer didn't receive the code. She ___ (type) the wrong email address.", answer: ["must have typed", "might have typed", "may have typed", "could have typed"], why: "Deductions about the past: modal + have + past participle (must have typed = I'm almost sure)." },
    { q: "He ___ (see) the alert — he was on holiday all week.", answer: ["can't have seen", "couldn't have seen"], why: "Certain it didn't happen in the past: can't have / couldn't have + past participle." },
    { q: "The system ___ restarted overnight; the logs show a gap at 2 a.m.", options: ["must have", "must be", "can't have"], answer: 0, why: "The evidence (a gap in the logs) makes you sure: must have restarted." },
    { q: "You ___ have told me the deadline had moved! I worked all weekend.", options: ["must", "should", "can't"], answer: 1, why: "Criticism about the past: should have + past participle (it was the right thing to do, but you didn't)." },
    { q: "They ___ be testing the backup line — the main one looks fine.", options: ["might", "must have", "can't have"], answer: 0, why: "A guess about something happening now: might be + -ing." },
  ] },
},
{
  id: "pr-michal-g3", kind: "grammar", title: "Explaining technology: relative clauses",
  intro: "who, which, that, where, whose — and when you can leave them out.",
  content: { items: [
    { q: "A router is a device ___ sends data between networks.", options: ["who", "which", "where"], answer: 1, why: "For things: which or that." },
    { q: "The engineer ___ fixed the outage got a bonus.", options: ["which", "who", "whose"], answer: 1, why: "For people: who or that." },
    { q: "This is the data centre ___ all our servers are kept.", options: ["which", "where", "that"], answer: 1, why: "For places, meaning 'in which': where." },
    { q: "The client ___ contract ends in March wants a discount.", options: ["who", "whose", "which"], answer: 1, why: "Possession (the client's contract): whose." },
    { q: "Our CEO, ___ joined in 2020, wants to expand into Ukraine.", options: ["that", "who", "which"], answer: 1, why: "Extra information between commas (non-defining): who or which, never 'that'." },
    { q: "The tower ___ we installed last year has already paid for itself. (Type the word, or 'nothing' if it can be left out.)", answer: ["nothing", "that", "which", "-", "—"], why: "When the relative pronoun is the object (we installed IT), you can leave it out: the tower we installed. 'That' and 'which' are also correct." },
    { q: "5G uses higher frequencies, ___ means signals don't travel as far.", options: ["that", "which", "what"], answer: 1, why: "', which' can refer to the whole previous idea. 'That' can't be used after a comma." },
    { q: "The reason ___ the call dropped is still unclear.", options: ["why", "which", "where"], answer: 0, why: "the reason why…" },
  ] },
},
{
  id: "pr-michal-w1", kind: "writing", title: "Status update: an outage explained to customers",
  intro: "Clear, calm, honest — no jargon.",
  content: {
    prompt: "Part of your network went down for four hours yesterday evening. Write the update that will go on the website and to customers by email: what happened, who was affected, what you did, and what happens next.",
    points: ["A clear headline and a one-sentence summary", "What happened and who was affected — in plain words", "What the team did to fix it", "What you're doing so it doesn't happen again", "An apology and what customers can do (e.g. compensation, contact)"],
    phrases: ["We're sorry for the disruption…", "At around 7 p.m.,…", "Our engineers identified…", "Service was fully restored at…", "To prevent this from happening again,…", "If you're still experiencing problems,…"],
    min: 160, max: 230,
  },
},
{
  id: "pr-michal-w2", kind: "writing", title: "A proposal to improve one thing at work",
  intro: "Persuade your manager with a problem, a solution and the benefits.",
  content: {
    prompt: "Think of one thing at your company that wastes time or money: a process, a tool, a meeting. Write a short proposal to your manager to change it.",
    points: ["The problem, with a number if possible", "Your solution — how it would work", "The benefits (time, money, customers, team)", "The risks and how you'd reduce them", "What you need: budget, people, time"],
    phrases: ["At the moment,…", "I'd like to propose…", "This would allow us to…", "One possible concern is…", "I'd be happy to lead a trial…"],
    min: 180, max: 250,
  },
},
{
  id: "pr-michal-w3", kind: "writing", title: "Opinion: should children have smartphones?",
  intro: "A topic everyone has an opinion about — make yours convincing.",
  content: {
    prompt: "Some schools and countries are banning smartphones for children under 14. Is this a good idea? Write your opinion — you can use what you know from working in telecoms.",
    points: ["Your opinion first", "Two reasons, with examples", "The strongest argument against you", "Your answer to that argument and a conclusion"],
    phrases: ["It seems to me that…", "There's growing evidence that…", "Critics would argue that…", "That may be true, but…", "On balance,…"],
    min: 180, max: 250,
  },
},
{
  id: "pr-michal-s1", kind: "speaking", title: "How does my phone get a signal?",
  intro: "Explain your world to someone who isn't an engineer.",
  content: {
    prompt: "Your neighbour asks: 'How does a phone call actually get from my phone to my mother's phone in another city?' Explain it simply, step by step.",
    points: ["The phone and the nearest mast", "What happens in the network", "How it reaches the other phone", "Why calls sometimes drop"],
    phrases: ["Basically,…", "It's a bit like…", "From there,…", "which means that…", "That's why sometimes…"],
    seconds: 150,
  },
},
{
  id: "pr-michal-s2", kind: "speaking", title: "A problem I solved at work",
  intro: "Use modals of deduction: it must have been…, it can't have been…",
  content: {
    prompt: "Talk about a technical or work problem you once solved. Walk us through it like a detective: what you noticed, what you thought it might be, what it couldn't be, and what it turned out to be.",
    points: ["The problem and how you found out about it", "Your first ideas (it might be… / it could be…)", "What you ruled out (it couldn't have been…)", "The real cause and the fix"],
    phrases: ["At first we thought it might be…", "It couldn't have been…, because…", "It must have…", "It turned out that…", "Since then, we've…"],
    seconds: 150,
  },
},
{
  id: "pr-michal-s3", kind: "speaking", title: "Telecoms in 2035",
  intro: "Predictions with will, might, could, will have + -ed.",
  content: {
    prompt: "What will telecoms and the internet look like in 2035? Make three predictions — one you're sure about, one you think is likely, and one that's a wild guess.",
    points: ["A sure prediction (will / will definitely)", "A likely one (will probably / is likely to)", "A wild guess (might / could)", "One thing you hope won't change"],
    phrases: ["By 2035, we'll have…", "I'm convinced that…", "There's a good chance that…", "It wouldn't surprise me if…", "I really hope that…"],
    seconds: 120,
  },
},
];
