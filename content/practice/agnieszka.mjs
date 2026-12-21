/* Practice for Michalecka Agnieszka — B2, works in marketing; wants fluency and new vocabulary. */
export const studentId = "a1NkdA1KR2cyYiOn";
export const items = [
{
  id: "pr-agnieszka-g1", kind: "grammar", title: "Making it sound better: comparatives and modifiers",
  intro: "far better, slightly cheaper, by far the best — the grammar of persuasive copy.",
  content: { items: [
    { q: "Our new formula is ___ better than the old one.", options: ["much", "very", "more"], answer: 0, why: "To make a comparative stronger: much / far / a lot better. Never 'very better'." },
    { q: "This is ___ the most popular product in our range.", options: ["by far", "much", "very"], answer: 0, why: "To make a superlative stronger: by far the most…" },
    { q: "The premium version is only ___ more expensive.", options: ["slightly", "far", "by far"], answer: 0, why: "A small difference: slightly / a little / a bit more expensive." },
    { q: "It's not ___ expensive ___ our competitor's product.", options: ["as / as", "so / than", "more / as"], answer: 0, why: "not as + adjective + as." },
    { q: "The ___ you order, the ___ you save.", options: ["more / more", "most / most", "more / most"], answer: 0, why: "The + comparative…, the + comparative: the more…, the more…" },
    { q: "This campaign was ___ (successful) than last year's.", answer: ["more successful", "much more successful", "far more successful"], why: "Long adjectives: more + adjective." },
    { q: "Our app is easier ___ use than ever before.", options: ["to", "for", "of"], answer: 0, why: "adjective + to + verb: easy to use, quick to install." },
    { q: "It's the ___ (good) value on the market.", answer: ["best"], why: "Irregular: good — better — the best." },
  ] },
},
{
  id: "pr-agnieszka-g2", kind: "grammar", title: "-ing or to? Verbs marketers use every day",
  intro: "recommend doing, aim to do, avoid doing — the pattern changes with the verb.",
  content: { items: [
    { q: "We recommend ___ the campaign in early spring.", options: ["to launch", "launching", "launch"], answer: 1, why: "recommend + -ing (or recommend that we launch). Never 'recommend to launch'." },
    { q: "Our goal is ___ brand awareness by 20%.", options: ["increasing", "to increase", "increase"], answer: 1, why: "After 'goal is', 'aim is', 'plan is': to + verb." },
    { q: "Try to avoid ___ too many hashtags.", answer: ["using"], why: "avoid + -ing." },
    { q: "The client refused ___ (pay) for extra revisions.", answer: ["to pay"], why: "refuse + to + verb." },
    { q: "I'm looking forward to ___ (hear) your feedback.", answer: ["hearing"], why: "'to' here is a preposition, so it's followed by -ing: look forward to hearing." },
    { q: "We stopped ___ ads on that platform because the results were poor.", options: ["to run", "running"], answer: 1, why: "stop + -ing = we no longer do it. (stop + to = stop in order to do something else.)" },
    { q: "Don't forget ___ the logo before you send the file.", options: ["to check", "checking"], answer: 0, why: "forget + to = forget to do something in the future." },
    { q: "It's worth ___ (test) two versions of the headline.", answer: ["testing"], why: "It's worth + -ing." },
  ] },
},
{
  id: "pr-agnieszka-g3", kind: "grammar", title: "What customers said: reported speech",
  intro: "Turning survey answers and client comments into a report.",
  content: { items: [
    { q: "\"I love the new packaging.\" → She said she ___ the new packaging.", options: ["loves", "loved", "has loved"], answer: 1, why: "One step back in tense: love → loved (you can keep 'loves' if it's still true, but 'loved' is the standard choice)." },
    { q: "\"We'll order again next month.\" → They said they ___ order again the following month.", answer: ["would"], why: "will → would; next month → the following month." },
    { q: "\"Have you seen our new ad?\" → He asked me if I ___ their new ad.", answer: ["had seen"], why: "Reported questions: if / whether + statement word order; present perfect → past perfect." },
    { q: "\"Where can I buy it?\" → A customer asked where ___.", options: ["could she buy it", "she could buy it", "she can buy it?"], answer: 1, why: "Reported questions use normal word order and no question mark: where she could buy it." },
    { q: "\"Please send me the brief.\" → The client asked me ___ the brief.", options: ["to send", "sending", "that I send"], answer: 0, why: "Reported requests: ask someone + to + verb." },
    { q: "\"Don't change the colours.\" → She told us ___ the colours.", answer: ["not to change"], why: "Negative requests and orders: tell someone + not to + verb." },
    { q: "Many respondents ___ that the price was too high.", options: ["said", "told", "told us"], answer: 0, why: "say (that)… / tell SOMEONE (that)… 'Told' needs an object: told us, told me." },
    { q: "The manager suggested ___ a discount code.", options: ["to offer", "offering", "us to offer"], answer: 1, why: "suggest + -ing, or suggest that we offer. Not 'suggest to offer' or 'suggest us to'." },
  ] },
},
{
  id: "pr-agnieszka-w1", kind: "writing", title: "Launch post for a new product",
  intro: "Short sentences, strong verbs, one clear call to action.",
  content: {
    prompt: "Write a social media launch post (or short web text) for a new product — real from your work, or invented: a reusable coffee cup, a language app, a smart bike lock… Make people want it.",
    points: ["A hook in the first line", "The problem it solves", "Three benefits (not features!)", "Proof: a number, a quote, a result", "A clear call to action"],
    phrases: ["Tired of…?", "Meet…", "It's never been easier to…", "Designed for people who…", "Try it today", "far better / by far the…"],
    min: 120, max: 200,
  },
},
{
  id: "pr-agnieszka-w2", kind: "writing", title: "Campaign results email to your manager",
  intro: "Numbers, reported customer comments and a recommendation.",
  content: {
    prompt: "A three-month campaign has just ended. Write an email to your manager summarising the results: what worked, what didn't, what customers said, and what you recommend for next quarter.",
    points: ["Headline result first", "What worked — with numbers", "What didn't work — honestly", "What customers said (reported speech)", "Your recommendation"],
    phrases: ["Overall, the campaign…", "Engagement rose by…", "Fell short of our target…", "Several customers mentioned that…", "Going forward, I'd recommend…"],
    min: 180, max: 250,
  },
},
{
  id: "pr-agnieszka-w3", kind: "writing", title: "Opinion: is influencer marketing worth the money?",
  intro: "Use your own experience — and be fair to the other side.",
  content: {
    prompt: "Many brands spend a large part of their budget on influencers. Is it worth it? Write your opinion with examples.",
    points: ["Your answer in one clear sentence", "Two reasons with examples", "When it works and when it doesn't", "A conclusion and a tip for small companies"],
    phrases: ["In my experience,…", "The key question is…", "It depends largely on…", "That said,…", "My advice would be to…"],
    min: 180, max: 250,
  },
},
{
  id: "pr-agnieszka-s1", kind: "speaking", title: "The 90-second pitch",
  intro: "Imagine you're in a lift with an investor. Go!",
  content: {
    prompt: "Pitch a product or service you believe in (from work or your own idea) in about ninety seconds. Make the listener want to know more.",
    points: ["Who it's for and their problem", "What it is — in one sentence", "Why it's better than the alternatives", "A memorable final line"],
    phrases: ["Imagine…", "What if you could…?", "Unlike…", "It's the only…", "So, here's my question:…"],
    seconds: 90,
  },
},
{
  id: "pr-agnieszka-s2", kind: "speaking", title: "A brand I admire",
  intro: "Describe and explain — use comparatives and strong adjectives.",
  content: {
    prompt: "Talk about a brand you really admire (any industry). What do they do better than their competitors, and what could other companies learn from them?",
    points: ["Which brand and how you discovered it", "What makes their marketing special", "Compare them with a competitor", "One lesson for your own work"],
    phrases: ["What I love about them is…", "They're far more … than…", "Whereas most brands…, they…", "It's no coincidence that…", "If I could copy one thing, it would be…"],
    seconds: 120,
  },
},
{
  id: "pr-agnieszka-s3", kind: "speaking", title: "The campaign that flopped",
  intro: "Real or invented — tell it like a story, and end with the lesson.",
  content: {
    prompt: "Tell the story of a campaign that didn't work (yours, a famous one, or invented). What was the idea, what went wrong, and what would you do differently?",
    points: ["The idea and the expectations", "What actually happened", "Why it went wrong", "What you'd do differently"],
    phrases: ["On paper, it looked…", "We'd expected…", "Instead,…", "Looking back, the problem was…", "Next time, I'd…"],
    seconds: 150,
  },
},
];
