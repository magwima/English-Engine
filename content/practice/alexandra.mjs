/* Practice for Alexandra Vasile — B2, works in accounting, loves travelling, wants fluency, new vocabulary and to understand English like a native.
   kind grammar: options + answer (index) or answer (typed: a string or a list of accepted answers); why = the explanation shown after checking. */
export const studentId = "fyAFjNC6Ntjy_q0b";
export const items = [
{
  id: "pr-alexandra-g1", kind: "grammar", title: "Telling travel stories: narrative tenses",
  intro: "Past simple, past continuous and past perfect — the three tenses that make a story sound natural.",
  content: { items: [
    { q: "When we finally got to the hotel, we realised we ___ our passports at the airport café.", options: ["left", "had left", "were leaving"], answer: 1, why: "Leaving the passports happened before realising, so we use the past perfect: had left." },
    { q: "It ___ heavily when our plane landed in Lisbon.", options: ["rained", "was raining", "had rained"], answer: 1, why: "The rain was in progress at the moment the plane landed: past continuous." },
    { q: "We ___ (walk) along the beach when we saw the dolphins.", answer: ["were walking"], why: "A longer action in progress (were walking) interrupted by a short one (saw)." },
    { q: "By the time we arrived, the museum ___ (already / close).", answer: ["had already closed"], why: "'By the time' + an earlier finished action: past perfect. 'Already' goes between had and the past participle." },
    { q: "I ___ never ___ such a blue sea before I went to Greece.", options: ["have / seen", "had / seen", "did / see"], answer: 1, why: "Experience up to a point in the past: had never seen … before." },
    { q: "She was exhausted because she ___ all night.", options: ["had been travelling", "travelled", "has travelled"], answer: 0, why: "A longer action continuing up to a past moment, explaining a result: past perfect continuous." },
    { q: "While I ___ the bill, my friend booked a taxi.", options: ["paid", "was paying", "had paid"], answer: 1, why: "Two actions happening at the same time in the past: 'while' + past continuous." },
    { q: "We missed the ferry, so we ___ (spend) the night in a tiny village.", answer: ["spent"], why: "A simple, finished event in the sequence of the story: past simple." },
  ] },
},
{
  id: "pr-alexandra-g2", kind: "grammar", title: "Money decisions: conditionals",
  intro: "First, second, third and mixed conditionals — talking about real plans, imaginary situations and regrets.",
  content: { items: [
    { q: "If the client ___ the invoice by Friday, we'll send a reminder.", options: ["doesn't pay", "won't pay", "didn't pay"], answer: 0, why: "First conditional: if + present simple, will + verb. Never 'will' after 'if' here." },
    { q: "If I ___ (have) more free time, I would travel every month.", answer: ["had"], why: "Second conditional, an imaginary present: if + past simple, would + verb." },
    { q: "If we had checked the figures, we ___ the mistake.", options: ["would notice", "would have noticed", "had noticed"], answer: 1, why: "Third conditional, an imaginary past: if + past perfect, would have + past participle." },
    { q: "If I had studied finance in London, I ___ (live) there now.", answer: ["would be living", "would live", "'d be living", "'d live"], why: "Mixed conditional: an imaginary past (had studied) with a present result (would live / would be living now)." },
    { q: "___ you need any help with the report, just let me know.", options: ["Should", "Would", "Had"], answer: 0, why: "'Should you need…' is a formal way of saying 'If you need…' — very common in business emails." },
    { q: "Unless the budget ___ approved, we can't hire anyone new.", options: ["is", "isn't", "won't be"], answer: 0, why: "'Unless' already means 'if not', so the verb stays positive: unless it is approved." },
    { q: "If she weren't so careful with numbers, she ___ such a good accountant.", options: ["wouldn't be", "won't be", "wouldn't have been"], answer: 0, why: "Second conditional about a general, present situation: wouldn't be." },
    { q: "I wish I ___ (book) the flight earlier — it's twice the price now.", answer: ["had booked", "'d booked"], why: "A regret about the past: wish + past perfect." },
  ] },
},
{
  id: "pr-alexandra-g3", kind: "grammar", title: "Sounding professional: the passive and reporting verbs",
  intro: "How reports and formal emails talk about results without saying who did what.",
  content: { items: [
    { q: "The annual accounts ___ by an external auditor every spring.", options: ["check", "are checked", "are checking"], answer: 1, why: "A regular process where the doer is less important: present simple passive (are checked)." },
    { q: "The invoice ___ (send) yesterday, so the client should receive it today.", answer: ["was sent"], why: "Past simple passive: was / were + past participle." },
    { q: "New software ___ installed next month.", options: ["will be", "will have", "is being"], answer: 0, why: "Future passive: will be + past participle." },
    { q: "The figures ___ (still / review) at the moment.", answer: ["are still being reviewed"], why: "Present continuous passive: are being + past participle, for something happening now." },
    { q: "It is expected ___ profits will rise next year.", options: ["that", "to", "what"], answer: 0, why: "Reporting structure: It is expected / said / believed that + clause." },
    { q: "Profits are expected ___ by 5% next year.", options: ["rising", "to rise", "that rise"], answer: 1, why: "The other reporting structure: Subject + is expected / said + to + verb." },
    { q: "The mistake ___ before the report was published.", options: ["had been corrected", "has been corrected", "was correcting"], answer: 0, why: "Past perfect passive: had been + past participle, for an action before another past action." },
    { q: "The company is said ___ (make) a loss last year.", answer: ["to have made"], why: "When the reported action is earlier than the reporting, use to have + past participle." },
  ] },
},
{
  id: "pr-alexandra-w1", kind: "writing", title: "An email to a client about a late payment",
  intro: "Firm but friendly — the most useful email an accountant can write well.",
  content: {
    prompt: "A long-standing client hasn't paid an invoice that was due three weeks ago. Write an email to your contact there. Remind them politely, give the details, offer help in case there is a problem, and say what will happen next if the invoice stays unpaid.",
    points: ["Open politely and say why you are writing", "Give the invoice number, amount and due date", "Offer help: maybe the invoice went to the wrong person", "Say clearly what happens next — and when", "Finish on a friendly, professional note"],
    phrases: ["I'm writing regarding…", "According to our records…", "It may be that…", "Should you have any questions…", "We would appreciate it if…", "I look forward to hearing from you."],
    min: 150, max: 220,
  },
},
{
  id: "pr-alexandra-w2", kind: "writing", title: "A travel story: the place that surprised me",
  intro: "Use narrative tenses and lots of describing words — make the reader feel they were there.",
  content: {
    prompt: "Write a short blog post about a place that was completely different from what you expected — better, worse, or just strange. Tell the story of your visit, and what you learnt from it.",
    points: ["Set the scene: where, when, who you were with, what you expected", "Tell what happened, in order (use past continuous and past perfect)", "Describe one moment in detail: sounds, smells, people", "End with what surprised you most and what you'd tell other travellers"],
    phrases: ["I'd always imagined that…", "To my surprise…", "It turned out that…", "What struck me most was…", "Looking back,…", "If I went again, I'd…"],
    min: 200, max: 280,
  },
},
{
  id: "pr-alexandra-w3", kind: "writing", title: "Opinion: is cash disappearing?",
  intro: "A clear opinion, two good reasons, and one fair point for the other side.",
  content: {
    prompt: "Some people say that in ten years we won't use cash at all. Do you agree? Write an opinion piece. Use your own experience — at work and when you travel.",
    points: ["Give your opinion in the first two sentences", "Reason 1, with an example", "Reason 2, with an example", "One argument for the other side — and why you still disagree (or partly agree)", "A short conclusion"],
    phrases: ["In my view,…", "There's no doubt that…", "Take … for example.", "Admittedly,…", "Even so,…", "All things considered,…"],
    min: 200, max: 280,
  },
},
{
  id: "pr-alexandra-s1", kind: "speaking", title: "Explain it simply: profit or cash?",
  intro: "Can you explain something from your job to someone who knows nothing about it?",
  content: {
    prompt: "A friend has just started a small business. They think that because they made a profit, they have plenty of money. Explain to them the difference between profit and cash flow — simply, with an everyday example.",
    points: ["Start with a simple definition of each", "Give one everyday example (a café, a shop, a freelancer)", "Explain why a business can be profitable but still run out of money", "Give your friend one piece of advice"],
    phrases: ["Think of it like this…", "In other words,…", "The thing is,…", "That's why…", "If I were you, I'd…"],
    seconds: 150,
  },
},
{
  id: "pr-alexandra-s2", kind: "speaking", title: "My best trip, told like a story",
  intro: "Speak for two minutes without notes — just the points below.",
  content: {
    prompt: "Tell the story of the best trip you've ever been on. Don't just list places — tell it like a story, with a beginning, a high point and an end.",
    points: ["Where and when, and why you went", "Something that went wrong (or nearly did)", "The best moment — describe it in detail", "How you felt at the end, and would you go back?"],
    phrases: ["It all started when…", "We'd been planning it for…", "Just as we were…", "The highlight was…", "I'll never forget…"],
    seconds: 150,
  },
},
{
  id: "pr-alexandra-s3", kind: "speaking", title: "Native-speaker phrases in action",
  intro: "Use at least five of the phrases below, naturally — not as a list.",
  content: {
    prompt: "Talk about a week when everything went wrong at work — real or imagined: a deadline, a mistake in the numbers, a difficult client. How did you cope, and how did it end?",
    points: ["What went wrong first", "How things got worse", "What you did to fix it", "What you learnt"],
    phrases: ["to be up to my eyes in work", "to go back to square one", "it was the last straw", "to keep my head above water", "to get to the bottom of it", "in the end, it all worked out"],
    seconds: 150,
  },
},
];
