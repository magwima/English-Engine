/* B2 (Upper-intermediate) course for the Psotek Classroom library: a syllabus and 12 full classes.
   Written for adult professionals (business, finance, marketing, telecom). Speaking comes first.
   All readings are original texts written for this course. Video links are TED talks found on ted.com (Dec 2026).
   Same short format as b1.mjs. Build the SQL with: node content/build-library-seed.mjs */

export const level = "B2";

export const syllabus = {
  intro: `Welcome to the B2 course. In 12 classes we look at the ideas behind business and modern life: leadership, motivation, choice, trust, ethics, culture, automation and failure. Many classes are built around real company stories – Patagonia, Netflix and Blockbuster, Facebook and Cambridge Analytica, Kodak, BlaBlaCar – and short talks by researchers and business thinkers.

Every class follows the same shape: warm-up questions, 12 key words and expressions, a case study or article, a talk with true/false and discussion questions, and a lot of speaking. You will debate, defend opinions you don't hold ("argue the opposite"), and tell stories from your own working life.

After each class there is a short task (10–15 minutes), a longer writing or research task (30–45 minutes), and a speaking task: record 2–3 answers on your phone, and your teacher sends you feedback.

The aim of B2: you can discuss complex topics with confidence, support your arguments with examples, disagree politely, and sound natural in meetings, negotiations and presentations.`,
  topics: [
    ["Start with why", "Purpose-driven leadership and the Patagonia story."],
    ["What really motivates us?", "Bonuses, autonomy and purpose – and why Wikipedia beat Encarta."],
    ["Too much choice", "The paradox of choice, the jam study and how Aldi sells less to sell more."],
    ["Quiet power", "Introverts at work, open-plan offices and how to get the best from every personality."],
    ["Speaking so people listen", "Voice, structure and the art of a great presentation."],
    ["Click here: the attention economy", "Data, advertising and the Cambridge Analytica scandal."],
    ["Work–life balance and the right to disconnect", "Who is responsible for our free time? Laws in France and Portugal."],
    ["The danger of a single story", "Stereotypes, national cultures and working across borders."],
    ["Are your decisions really yours?", "Defaults, decoys and pricing tricks."],
    ["Will a machine take my job?", "Automation, ATMs, Kodak and the future of work."],
    ["Fail fast or fail slow?", "Original thinkers, procrastination and how Blockbuster missed Netflix."],
    ["Trusting strangers", "The sharing economy, ratings and the business of trust."],
  ].map(([title, summary]) => ({ title, summary })),
};

export const classes = [
/* ---------------------------------------------------------------- 1 */
{
  title: "Start with why",
  topic: "Leadership · purpose · Patagonia case study",
  warmup: [
    "Why does your company exist – apart from making money? Can you say it in one sentence?",
    "Name a brand you are loyal to. Why do you keep buying from it?",
    "Would you accept a lower salary to work for a company whose values you share?",
    "Think of a leader you admire (in business, sport or politics). What makes people follow them?",
  ],
  vocab: [
    ["mission statement", "a short sentence describing a company's purpose", "Our mission statement is printed on every office wall."],
    ["purpose-driven", "guided by a clear reason beyond profit", "Younger employees want to work for purpose-driven companies."],
    ["brand loyalty", "customers' tendency to keep buying one brand", "Apple enjoys exceptional brand loyalty."],
    ["shareholder", "a person or organisation that owns part of a company", "The shareholders voted against the merger."],
    ["to stand for (something)", "to represent a value or idea", "What does our brand actually stand for?"],
    ["authentic", "real and true, not fake", "Customers can tell when a campaign isn't authentic."],
    ["greenwashing", "pretending to be more environmentally friendly than you are", "The company was accused of greenwashing."],
    ["counterintuitive", "the opposite of what you would expect", "It's counterintuitive, but the ad told people not to buy."],
    ["to inspire", "to make someone want to do something", "Great leaders inspire rather than control."],
    ["to walk the talk", "to act in line with what you say", "Many firms talk about sustainability, but few walk the talk."],
    ["trade-off", "a balance between two things you can't have together", "There's always a trade-off between growth and quality."],
    ["bottom line", "a company's profit; also the most important point", "Ethics can be good for the bottom line."],
  ],
  reading: { title: "Case study: the company that told customers not to buy", text: `On Black Friday 2011, the biggest shopping day of the American year, the outdoor clothing company Patagonia published a full-page advertisement in The New York Times. It showed one of its best-selling fleece jackets under a huge headline: "Don't Buy This Jacket."

The text explained the environmental cost of making the jacket – the water, the carbon emissions, the waste – and asked customers to think before they bought anything, including from Patagonia. Buy less, repair what you have, and sell or give away what you no longer need.

For many marketers it looked like madness. In reality, it was a perfect expression of what the company stood for. Patagonia was founded by Yvon Chouinard, a climber who started out making equipment for himself and his friends. Over the decades the business grew, but the founder's attitude stayed: products should be durable, and the company should take responsibility for its impact. It offered repairs, used recycled materials and gave a percentage of sales to environmental groups. In 2018 it changed its mission statement to a single sentence: "We're in business to save our home planet."

Then, in September 2022, Chouinard went further. He and his family transferred ownership of the company, worth around three billion dollars, to a specially created trust and a non-profit organisation. From now on, the profits not reinvested in the business would be used to fight climate change. "Earth is now our only shareholder," the announcement said.

Critics point out that Patagonia still sells clothes, uses resources and makes a profit, and that its products are expensive. Some argue that a privately owned company can afford choices that public companies, with shareholders demanding quarterly growth, cannot. Others warn that many brands have tried to copy the "purpose" story without changing anything – a practice known as greenwashing.

But the case raises a question every company faces: do customers buy what you make, or why you make it? And if your "why" is real, are you ready to accept the trade-offs?` },
  video: {
    url: "https://www.ted.com/talks/simon_sinek_how_great_leaders_inspire_action",
    title: "Simon Sinek, How great leaders inspire action (TED, 18 min)",
    trueFalse: [
      ["Sinek's 'golden circle' has three parts: why, how and what.", "T"],
      ["He says most companies communicate from the inside out, starting with why.", "F"],
      ["He uses Apple as an example of a company that starts with why.", "T"],
      ["He compares the Wright brothers with Samuel Pierpont Langley.", "T"],
      ["He says 'people buy what you do, not why you do it'.", "F"],
      ["He points out that Martin Luther King said 'I have a dream', not 'I have a plan'.", "T"],
    ],
    discussion: [
      "Is Sinek's idea true for B2B companies, banks or telecom operators – or only for consumer brands?",
      "What is the 'why' of your own team? Try to say it without mentioning products.",
      "Can a 'why' be manufactured by a marketing department? How would customers know?",
    ],
  },
  speaking: [
    "Debate: 'The only social responsibility of a business is to make a profit for its owners.'",
    "Argue the opposite: if you admire Patagonia, argue that its Black Friday ad was cynical marketing. If you are sceptical, defend it as genuine.",
    "Tell your own story: a time when you felt truly inspired by a manager, teacher or coach. What exactly did they do?",
    "Workshop: write a one-sentence 'why' for a real company you know (an employer, a bank, a mobile operator). Present it; your teacher says whether it sounds authentic or like greenwashing.",
  ],
  phrases: [
    ["to put your money where your mouth is", "to support your words with action or money", "If they care about the climate, they should put their money where their mouth is."],
    ["to buy into (an idea)", "to believe in and accept an idea", "The team didn't buy into the new strategy."],
    ["at the end of the day", "when everything is considered", "At the end of the day, customers want quality."],
    ["to rally the troops", "to motivate a group of people", "The CEO's email was meant to rally the troops after a bad quarter."],
    ["It's not what you say, it's what you do.", "actions matter more than words", "Values on a wall mean nothing – it's not what you say, it's what you do."],
    ["to lead by example", "to show others how to behave by doing it yourself", "She leads by example and is the first to arrive."],
  ],
  wrapup: "In 60 seconds: state your own professional 'why' – why you do the work you do – and give one example of how it shows in your daily work.",
  shortTask: {
    instructions: "Complete the sentences with the correct word or expression: mission statement, purpose-driven, brand loyalty, shareholders, stand for, authentic, greenwashing, counterintuitive, walk the talk, trade-off, bottom line, lead by example.",
    questions: [
      "Planting ten trees and calling yourself 'carbon neutral' is a classic case of ___.",
      "Our ___ is short enough to remember: 'connecting people who matter'.",
      "Cutting prices increased our ___ because volume went up.",
      "It seems ___, but fewer choices can increase sales.",
      "Customers stay with us because of strong ___.",
      "The ___ demanded higher dividends.",
      "There's always a ___ between speed and quality.",
      "Managers who expect punctuality should ___ and arrive on time.",
      "What does our company really ___?",
      "Her apology sounded ___ – people believed her.",
      "They talk about diversity, but do they ___?",
      "Graduates increasingly look for ___ employers.",
    ],
  },
  longTask: {
    instructions: "Choose a company you know well (your employer, a client, or a well-known brand in Poland or Romania). Research its mission statement and some of its recent decisions.",
    questions: [
      "Why was Patagonia's 2011 advertisement counterintuitive?",
      "What did Chouinard's 2022 decision change about who benefits from the company's profits?",
      "What are the main criticisms of 'purpose' marketing mentioned in the text?",
    ],
    writing: "Write a short analysis (for a business blog): 'Does [company] walk the talk?' Compare its stated purpose with what it actually does, and give your verdict.",
    minWords: 250,
  },
  speakingTask: { questions: [
    "What is the 'why' of the company you work for? Do you believe in it? Explain.",
    "Describe a brand you are loyal to and explain what keeps you loyal.",
    "Would you work for less money at a company with values you share? Give reasons and an example.",
  ] },
},
/* ---------------------------------------------------------------- 2 */
{
  title: "What really motivates us?",
  topic: "Motivation · management · incentives",
  warmup: [
    "What gets you out of bed on a Monday morning: money, people, the work itself, or fear?",
    "Have you ever received a bonus? Did it change how you worked?",
    "Describe a task you would happily do for free.",
    "Do salespeople and engineers need different kinds of motivation?",
  ],
  vocab: [
    ["incentive", "something that encourages you to do something", "The sales team gets a cash incentive for new contracts."],
    ["intrinsic motivation", "doing something because it is satisfying in itself", "Volunteers rely on intrinsic motivation."],
    ["extrinsic reward", "a reward from outside, such as money or prizes", "Extrinsic rewards work well for simple tasks."],
    ["autonomy", "freedom to make your own decisions", "Engineers value autonomy over their schedule."],
    ["mastery", "great skill or knowledge in something", "Learning a language is a journey towards mastery."],
    ["to micromanage", "to control every small detail of someone's work", "Nobody likes a boss who micromanages."],
    ["performance-related pay", "pay that depends on results", "Performance-related pay can encourage short-term thinking."],
    ["to backfire", "to have the opposite effect to what was intended", "The bonus scheme backfired – people stopped cooperating."],
    ["to game the system", "to use the rules unfairly to your advantage", "Targets encourage people to game the system."],
    ["sense of purpose", "a feeling that your work matters", "A sense of purpose keeps nurses going on long shifts."],
    ["carrot and stick", "rewards and punishments used to motivate", "The old carrot-and-stick approach doesn't work for creative jobs."],
    ["discretionary effort", "extra effort people choose to give", "Good managers earn discretionary effort; they can't demand it."],
  ],
  reading: { title: "Case study: two encyclopedias", text: `In the mid-1990s, if you had to bet on which encyclopedia would dominate the digital age, the choice seemed obvious. Microsoft launched Encarta in 1993. It had money, professional writers and editors, a powerful brand and a clear business model: people paid for it, first on CD-ROM and later online.

In 2001 a very different project appeared: Wikipedia. Anyone could write or edit an article. Nobody was paid. There were no managers in the traditional sense and no profit. Many experts thought it would collapse into chaos.

You know how the story ends. Microsoft closed Encarta in 2009. Wikipedia became one of the most visited websites in the world, with millions of articles in hundreds of languages, written by volunteers who do it in their free time.

The writer Daniel Pink uses this story to illustrate a gap between what science knows about motivation and what business often does. For simple, routine tasks with a clear right answer, "if you do this, then you get that" rewards work quite well. But for tasks that need creativity, judgement and problem solving, research has found that big financial rewards can narrow people's focus and even reduce performance.

What drives people in this kind of work? Pink suggests three things: autonomy, the desire to direct our own lives; mastery, the urge to get better at something that matters; and purpose, the feeling that we are part of something bigger than ourselves.

Some companies have experimented with this. The Australian software company Atlassian became known for giving engineers a day to work on anything they liked, as long as they showed the results afterwards – many product improvements came from these days. Google's famous "20% time" became part of company legend.

None of this means money is unimportant. People need to be paid fairly, so that money stops being the main topic. But the case raises a hard question for managers in sales-driven industries like finance or telecom: are your incentives buying effort – or quietly destroying it?` },
  video: {
    url: "https://www.ted.com/talks/dan_pink_the_puzzle_of_motivation",
    title: "Dan Pink, The puzzle of motivation (TED, 19 min)",
    trueFalse: [
      ["Pink describes an experiment called the candle problem.", "T"],
      ["In the experiment, people offered money solved the creative problem faster.", "F"],
      ["Pink says there is a mismatch between what science knows and what business does.", "T"],
      ["He names autonomy, mastery and purpose as key motivators.", "T"],
      ["He says Encarta beat Wikipedia because it paid its writers.", "F"],
      ["He mentions results-only work environments, where people can work when and where they want.", "T"],
    ],
    discussion: [
      "Pink's talk is from 2009. Is his message more or less true in the age of hybrid work?",
      "Is it possible to have autonomy in a bank, a call centre or a sales team? How?",
      "Have you seen a reward system backfire at work?",
    ],
  },
  speaking: [
    "Debate: 'Bonuses should be abolished for all non-sales roles.'",
    "Argue the opposite: defend strict targets and close supervision as the best way to get results.",
    "Tell your own story: the job, project or hobby where you felt most motivated. Which of autonomy, mastery and purpose was present?",
    "Role-play: you are an HR manager redesigning the bonus scheme for a 50-person telecom sales team. Your teacher is a sceptical sales director. Negotiate a new system.",
  ],
  phrases: [
    ["to go the extra mile", "to make more effort than expected", "She always goes the extra mile for her clients."],
    ["to be in it for the money", "to do something only to earn money", "He's not in it for the money – he loves teaching."],
    ["to be stuck in a rut", "to be in a boring situation that doesn't change", "I was stuck in a rut, so I changed jobs."],
    ["to have a free hand", "to have permission to do things your way", "The new manager gave us a free hand with the project."],
    ["What gets measured gets managed.", "people focus on what is counted", "What gets measured gets managed – so be careful what you measure."],
    ["to take ownership of (something)", "to accept responsibility for it", "I want everyone to take ownership of their results."],
  ],
  wrapup: "In 60 seconds: describe the ideal reward for your own job – it doesn't have to be money – and explain why it would work.",
  shortTask: {
    instructions: "Complete the sentences: incentive, intrinsic, extrinsic, autonomy, mastery, micromanages, performance-related, backfired, game the system, purpose, carrot and stick, go the extra mile.",
    questions: [
      "A good ___ for early payment is a 2% discount.",
      "Musicians practise for years in pursuit of ___.",
      "The new target ___: quality fell and complaints doubled.",
      "My boss ___ everything – he even checks my email subject lines.",
      "Children who read for pleasure show ___ motivation.",
      "Some staff learned to ___ by booking sales at the end of the month.",
      "The ___ approach may work in factories, but less in creative roles.",
      "Prizes and bonuses are examples of ___ rewards.",
      "Remote work gives people more ___ over their day.",
      "___ pay is common in investment banking.",
      "Our team has a strong sense of ___: we help small businesses grow.",
      "Customers remember staff who ___.",
    ],
  },
  longTask: {
    instructions: "Think about the reward and evaluation system in your current or last job.",
    questions: [
      "Why did experts expect Encarta to win?",
      "According to Pink, when do 'if–then' rewards work, and when do they fail?",
      "What do the Atlassian and Google examples have in common?",
    ],
    writing: "Write a proposal to your management: 'How we could motivate our team better'. Describe the current system, one problem it causes, and two concrete changes based on autonomy, mastery or purpose.",
    minWords: 250,
  },
  speakingTask: { questions: [
    "What motivates you most at work? Give a concrete example.",
    "Describe a reward or target system you have experienced. Did it work? Why or why not?",
    "If you were CEO, would you keep annual bonuses? Justify your answer.",
  ] },
},
/* ---------------------------------------------------------------- 3 */
{
  title: "Too much choice",
  topic: "Consumer behaviour · retail · decision-making",
  warmup: [
    "How long did it take you to choose your last phone, laptop or car? Did you enjoy the process?",
    "Do you like big shopping centres or small shops with a limited range?",
    "Netflix, Spotify, dating apps: does endless choice make you happier?",
    "Are you someone who looks for 'the best' or 'good enough'?",
  ],
  vocab: [
    ["range", "the set of products a shop sells", "Aldi has a much smaller range than a hypermarket."],
    ["overwhelming", "too much to deal with", "The menu was overwhelming – 120 dishes!"],
    ["decision fatigue", "tiredness from making too many decisions", "Decision fatigue makes us choose badly late in the day."],
    ["paralysis", "being unable to act", "Too many options can cause analysis paralysis."],
    ["regret", "a feeling of sadness about something you did or didn't do", "I bought it immediately and had no regrets."],
    ["maximiser", "a person who always looks for the best option", "As a maximiser, I read every review before buying."],
    ["satisficer", "a person who chooses the first option that is good enough", "Satisficers tend to be happier with their choices."],
    ["opportunity cost", "what you lose by choosing one option over another", "The opportunity cost of the MBA was two years' salary."],
    ["to narrow down", "to reduce the number of options", "We narrowed down the candidates to three."],
    ["private label", "products sold under a shop's own brand", "Private-label products are cheaper and often made by big brands."],
    ["to replicate (a study)", "to repeat it and get the same results", "Later researchers couldn't always replicate the findings."],
    ["expectations", "what you think will happen", "With low expectations, you are rarely disappointed."],
  ],
  reading: { title: "Six jams or twenty-four?", text: `In 2000, psychologists Sheena Iyengar and Mark Lepper published a study that became one of the most quoted in business. In an upmarket supermarket in California, they set up a tasting table with jams. Sometimes the table showed 24 varieties; at other times, only 6.

The large display attracted more attention: more shoppers stopped to look. But when it came to buying, the result was surprising. Of the people who stopped at the table with 24 jams, only about 3 per cent bought a jar. With 6 jams, around 30 per cent did. More choice brought more interest, but far fewer decisions.

The psychologist Barry Schwartz built on research like this in his book The Paradox of Choice. His argument: in rich societies we assume that more choice means more freedom, and more freedom means more happiness. But beyond a certain point, choice can produce paralysis, higher expectations and, after we decide, regret – because we can always imagine that one of the options we didn't choose would have been better.

Retailers have learned from this, whether they read the research or not. Discount supermarkets such as Aldi and Lidl, which have grown strongly across Europe, including in Poland and Romania, offer only a few thousand products, compared with tens of thousands in a big hypermarket. Often there is just one or two types of ketchup instead of twenty – frequently the store's own private label. Customers shop faster, the stores need less space, and suppliers sell huge volumes of fewer products, which keeps prices low.

However, the science is not as simple as the famous jam story. Later researchers tried to replicate the "too much choice" effect and got mixed results: sometimes it appeared, sometimes it didn't. Choice seems to overwhelm us mainly when the options are hard to compare, when we don't know what we want, or when we are tired.

So the real lesson for marketers may not be "offer less" but "help people choose": clear categories, good defaults, recommendations and honest comparisons.` },
  video: {
    url: "https://www.ted.com/talks/barry_schwartz_the_paradox_of_choice",
    title: "Barry Schwartz, The paradox of choice (TED, 20 min)",
    trueFalse: [
      ["Schwartz describes the huge number of salad dressings in his supermarket.", "T"],
      ["He says more choice always makes people more satisfied.", "F"],
      ["He tells a story about buying a pair of jeans.", "T"],
      ["He says that choice raises our expectations.", "T"],
      ["He jokes that the secret of happiness is low expectations.", "T"],
      ["He argues that choice is completely bad and we should have none.", "F"],
    ],
    discussion: [
      "Schwartz gave this talk in 2005, before smartphones and streaming. Are his ideas stronger or weaker today?",
      "In which areas of your life are you a maximiser? A satisficer?",
      "How many options should a bank or mobile operator offer its customers? Why?",
    ],
  },
  speaking: [
    "Debate: 'Companies should reduce their product range by half.'",
    "Argue the opposite: defend endless choice as a symbol of freedom and prosperity.",
    "Tell your own story: a decision you regretted because you had too many options – or one where you chose quickly and were happy.",
    "Consultancy task: a Polish/Romanian mobile operator has 27 different tariffs and customers are confused. Redesign the offer and present it to your teacher, the CEO.",
  ],
  phrases: [
    ["to be spoilt for choice", "to have too many good options", "In Kraków you're spoilt for choice for restaurants."],
    ["The grass is always greener on the other side.", "other options always look better", "I changed jobs, but the grass is always greener…"],
    ["to have second thoughts", "to start to doubt a decision", "I'm having second thoughts about the new car."],
    ["to keep your options open", "to avoid deciding too early", "Don't sign yet – keep your options open."],
    ["Less is more.", "simplicity is often better", "Our new menu has eight dishes. Less is more."],
    ["to weigh up the pros and cons", "to compare advantages and disadvantages", "Let's weigh up the pros and cons before we decide."],
  ],
  wrapup: "In 60 seconds: name one decision in your life you will simplify this month, and how.",
  shortTask: {
    instructions: "Complete the sentences: range, overwhelming, decision fatigue, paralysis, regret, maximiser, satisficer, opportunity cost, narrow down, private label, replicate, expectations.",
    questions: [
      "A ___ is happy with the first option that meets their needs.",
      "Let's ___ the list to three suppliers.",
      "The ___ of staying in my job is the start-up I didn't join.",
      "By 6 p.m. judges suffer from ___ and make harsher decisions.",
      "The shop's own ___ products cost 30% less.",
      "As a ___, I compared 40 hotels before booking.",
      "The choice of tariffs was ___.",
      "Low ___ mean fewer disappointments.",
      "Scientists failed to ___ the original study.",
      "We sell a narrow ___ of high-quality products.",
      "Analysis ___ stopped the team from launching anything.",
      "I don't ___ leaving the corporate world.",
    ],
  },
  longTask: {
    instructions: "Visit (online or in person) two shops selling the same kind of product – for example a discount supermarket and a hypermarket, or two mobile operators' websites. Count the options in one category.",
    questions: [
      "What were the results of the jam study?",
      "Why can more choice lead to regret, according to Schwartz?",
      "Why is the 'too much choice' idea more complicated than the jam story suggests?",
    ],
    writing: "Write a short report comparing the two shops' approach to choice: which is easier for customers, and what would you recommend each one changes?",
    minWords: 250,
  },
  speakingTask: { questions: [
    "Describe a recent purchase and how you made the decision.",
    "Are you a maximiser or a satisficer? Give examples from work and personal life.",
    "Do you think discount supermarkets will continue to grow? Why?",
  ] },
},
/* ---------------------------------------------------------------- 4 */
{
  title: "Quiet power",
  topic: "Personality · workplace design · introverts",
  warmup: [
    "After a long day with people, do you feel energised or exhausted?",
    "Where do you do your best thinking: alone or in a group?",
    "In meetings, are you usually the first or the last to speak?",
    "Was there a 'quiet kid' in your class at school? What happened to them?",
  ],
  vocab: [
    ["introvert", "a person who gets energy from being alone or in quiet settings", "As an introvert, I need time alone after a conference."],
    ["extrovert", "a person who gets energy from being with others", "Extroverts often enjoy networking events."],
    ["outgoing", "friendly and keen to meet people", "Our new sales manager is very outgoing."],
    ["reserved", "not showing feelings or opinions openly", "He's reserved but very warm when you know him."],
    ["open-plan office", "an office without walls or private rooms", "Open-plan offices are cheap but noisy."],
    ["to brainstorm", "to generate ideas as a group", "Let's brainstorm names for the product."],
    ["groupthink", "when a group agrees too quickly and stops thinking critically", "Groupthink led to the failed acquisition."],
    ["to recharge your batteries", "to rest and regain energy", "I recharge my batteries with a long walk alone."],
    ["to dominate (a conversation)", "to talk more than everybody else", "Two people dominated the whole meeting."],
    ["solitude", "being alone, often by choice", "Creative work often needs solitude."],
    ["assertive", "confident in expressing your views", "You need to be more assertive with clients."],
    ["to think on your feet", "to react and decide quickly", "Sales calls require you to think on your feet."],
  ],
  reading: { title: "When the walls came down", text: `For decades, companies have been knocking down walls. The open-plan office promised a new way of working: no more closed doors, fewer hierarchies, more spontaneous conversations and – the finance department noticed – much cheaper use of space.

But do open offices actually bring people together? In 2018, two Harvard researchers, Ethan Bernstein and Stephen Turban, decided to measure it. They studied employees at two large companies before and after they moved from traditional offices into open-plan spaces. Participants wore small sensors that recorded when they talked face to face, and the researchers also analysed email and messaging data.

The result was the opposite of what the architects had promised. After the move, face-to-face interaction fell by around 70 per cent. Electronic communication went up. People surrounded by colleagues, it seems, put on headphones, avoided eye contact and sent a message instead of having a conversation – because every conversation was now public.

The writer Susan Cain argues that modern workplaces and schools are often designed for extroverts. Group work, brainstorming sessions, open offices and the idea that the person who speaks first and loudest is the natural leader all reward one type of personality. Yet she estimates that between a third and a half of people are introverts – people who feel most alive and most capable in quieter, less stimulating environments. That does not mean they are shy or antisocial; many introverts are excellent speakers and leaders. It means they need time alone to think and to recharge.

Research on brainstorming supports some of her points. Studies have often found that people working alone first and then sharing produce more and better ideas than groups who brainstorm together from the start, partly because in groups people copy the first ideas they hear, and some people simply stay silent.

Many companies now design "activity-based" offices: open areas for collaboration, but also quiet zones, phone booths and small rooms where people can close the door. The best meetings, too, are changing: sending the agenda in advance, collecting written ideas before discussion, and asking quieter colleagues directly for their opinion.` },
  video: {
    url: "https://www.ted.com/talks/susan_cain_the_power_of_introverts",
    title: "Susan Cain, The power of introverts (TED, 19 min)",
    trueFalse: [
      ["Susan Cain begins with a story about going to summer camp with a suitcase of books.", "T"],
      ["She says that only about 10 per cent of people are introverts.", "F"],
      ["She says introverts are the same as shy people.", "F"],
      ["She mentions famous introverted leaders such as Rosa Parks and Gandhi.", "T"],
      ["She thinks schools and workplaces are often designed for extroverts.", "T"],
      ["She ends by asking introverts to share what is in their own 'suitcases'.", "T"],
    ],
    discussion: [
      "Do you agree that the business world rewards extroverts? Give examples from your industry.",
      "What could your company change to get better ideas from quiet people?",
      "Are people more introverted or extroverted in their second language? Why?",
    ],
  },
  speaking: [
    "Debate: 'Open-plan offices should be banned.'",
    "Argue the opposite: if you are an introvert, argue that extroverts make better leaders. If you are an extrovert, argue that introverts do.",
    "Tell your own story: a time you were misjudged because you were too quiet – or too loud.",
    "Redesign task: your company is moving to a new floor with 80 desks. Design the space and meeting rules so that both introverts and extroverts can do their best work.",
  ],
  phrases: [
    ["to come out of your shell", "to become more confident and sociable", "She really came out of her shell after joining the sales team."],
    ["still waters run deep", "quiet people often have deep thoughts", "Don't underestimate Marek – still waters run deep."],
    ["to get a word in edgeways", "to manage to say something when others talk a lot", "I couldn't get a word in edgeways in that meeting."],
    ["the life and soul of the party", "the most lively person at a social event", "Ioana is always the life and soul of the party."],
    ["to be in your element", "to be doing something you love and are good at", "When she presents data, she's in her element."],
    ["Can I just come in here?", "a polite way to interrupt in a meeting", "Can I just come in here? I think we're missing something."],
  ],
  wrapup: "In 60 seconds: describe the perfect working environment for your personality – and one thing you'll change to get closer to it.",
  shortTask: {
    instructions: "Complete the sentences: introvert, extrovert, outgoing, reserved, open-plan, brainstorm, groupthink, recharge, dominate, solitude, assertive, think on your feet.",
    questions: [
      "In job interviews you must ___ when they ask unexpected questions.",
      "He tends to ___ every meeting he attends.",
      "The ___ office was so loud that everyone wore headphones.",
      "She enjoys parties – she's a typical ___.",
      "I need some ___ to write the strategy document.",
      "Let's ___ first individually, then share.",
      "Our new colleague is quite ___, but very friendly once you get to know her.",
      "The board fell victim to ___ and nobody questioned the CEO.",
      "Being ___ is not the same as being aggressive.",
      "I go hiking at weekends to ___ my batteries.",
      "Most people think he's an ___ because he's quiet, but he loves crowds.",
      "Our receptionist is warm and ___.",
    ],
  },
  longTask: {
    instructions: "Observe two meetings this week (online or in person). Notice who speaks first, who speaks most, and who says nothing.",
    questions: [
      "What did the Harvard study find about open-plan offices?",
      "How does Susan Cain define introverts? How is that different from being shy?",
      "What does research suggest about individual versus group brainstorming?",
    ],
    writing: "Write a memo to your manager with three practical changes to make meetings more effective for every personality type. Refer to your observations.",
    minWords: 250,
  },
  speakingTask: { questions: [
    "Are you an introvert, an extrovert or something in between? Give examples.",
    "Describe your ideal office or work environment.",
    "How should a manager deal with one person who dominates every meeting?",
  ] },
},
/* ---------------------------------------------------------------- 5 */
{
  title: "Speaking so people listen",
  topic: "Communication · presentations",
  warmup: [
    "Think of the best presentation you have ever seen. What made it great?",
    "What do you find hardest about presenting in English?",
    "Do you know someone whose voice you love listening to? Why?",
    "Which habits annoy you in other speakers?",
  ],
  vocab: [
    ["to engage (an audience)", "to attract and keep people's attention", "Start with a question to engage your audience."],
    ["tone of voice", "the way your voice sounds, showing your feelings", "His tone of voice sounded impatient."],
    ["pace", "speed", "Slow down your pace when you give numbers."],
    ["pitch", "how high or low a voice is", "Her pitch rises when she's nervous."],
    ["to project (your voice)", "to speak clearly and loudly enough to be heard", "Project your voice to the back of the room."],
    ["filler words", "words like 'um', 'like', 'you know'", "Try to reduce filler words in your presentations."],
    ["rhetorical question", "a question asked for effect, not for an answer", "'Who wants to pay more?' is a rhetorical question."],
    ["to captivate", "to hold someone's attention completely", "The speaker captivated the room."],
    ["concise", "short and clear", "Keep your slides concise."],
    ["to rehearse", "to practise before a performance", "I rehearsed the pitch ten times."],
    ["takeaway", "the key point people remember", "What's the one takeaway from this presentation?"],
    ["to pause for effect", "to stop briefly to make a point stronger", "Pause for effect before you give the main number."],
  ],
  reading: { title: "Case study: three devices in one", text: `On 9 January 2007, Steve Jobs walked onto the stage at the Macworld conference in San Francisco. He had no long list of features to read out and no complicated slides full of text. Instead, he said that Apple was going to introduce three revolutionary products: a widescreen iPod with touch controls, a revolutionary mobile phone and a breakthrough internet communications device.

He repeated the three items. Then he repeated them again, faster: "An iPod, a phone, an internet communicator. An iPod, a phone… are you getting it?" The audience started cheering. "These are not three separate devices," he said. "This is one device. And we are calling it iPhone."

Presentation coaches still study those first minutes, because they contain almost every technique of great public speaking.

First, the rule of three. People remember lists of three much more easily than lists of seven. Jobs reduced a very complex product to three simple ideas the audience already understood.

Second, suspense. He did not show the phone at once. He built expectation, let the audience guess, and then delivered the surprise.

Third, repetition. In writing, repeating the same words looks weak. In speaking, it helps the listener follow you.

Fourth, the voice and the pauses. Jobs spoke slowly, with long pauses before important moments, and let the audience react. Silence, used well, shows confidence. Nervous speakers do the opposite: they fill every gap with words, speed up, and hurry towards the end.

Finally, preparation. People who worked with Jobs described long rehearsals for such events. What looked natural on stage was the result of many hours of practice.

For most of us, the stage is a Teams call or a meeting room, and the audience is five colleagues checking their emails. But the same principles work: decide your one takeaway, structure your message in three parts, use simple words, slow down, pause, and practise out loud – not just in your head. And remember that in a second language, clear is more impressive than complicated.` },
  video: {
    url: "https://www.ted.com/talks/julian_treasure_how_to_speak_so_that_people_want_to_listen",
    title: "Julian Treasure, How to speak so that people want to listen (TED, 10 min)",
    trueFalse: [
      ["Treasure lists 'seven deadly sins' of speaking, including gossip and complaining.", "T"],
      ["He says exaggeration is a good way to keep people interested.", "F"],
      ["He uses the word HAIL for four foundations of powerful speech.", "T"],
      ["He says only the content of what you say matters, not your voice.", "F"],
      ["He talks about register, timbre, prosody, pace, pitch and volume.", "T"],
      ["At the end he shows some vocal warm-up exercises.", "T"],
    ],
    discussion: [
      "Which of the 'seven deadly sins' do you notice most in meetings?",
      "Which voice tool (pace, pitch, volume, silence) would improve your English most?",
      "Is it possible to be authentic and still 'perform' when you present?",
    ],
  },
  speaking: [
    "Debate: 'Slides (PowerPoint) make presentations worse, not better.'",
    "Argue the opposite: defend reading from a script as the safest way to present in a foreign language.",
    "Tell your own story: your best or worst presentation ever. What happened before, during and after?",
    "Mini-presentation: prepare a 90-second presentation of a product or service from your company using the rule of three and one pause for effect. Your teacher gives feedback on voice, structure and takeaway.",
  ],
  phrases: [
    ["to get your point across", "to make people understand your idea", "Use an example to get your point across."],
    ["to hold the floor", "to keep speaking while others listen", "She held the floor for twenty minutes."],
    ["Bear with me for a moment.", "please wait / be patient", "Bear with me for a moment while I find the slide."],
    ["To cut a long story short…", "to summarise quickly", "To cut a long story short, we won the contract."],
    ["Let me put it another way.", "I'll explain differently", "Let me put it another way: we lose money on every sale."],
    ["to wing it", "to do something without preparation", "Never wing it in front of the board."],
  ],
  wrapup: "In 60 seconds: give your teacher your one personal takeaway from today's class – using a pause for effect.",
  shortTask: {
    instructions: "Complete the sentences: engage, tone of voice, pace, pitch, project, filler words, rhetorical, captivate, concise, rehearse, takeaway, pause for effect.",
    questions: [
      "The key ___ is that we must cut costs by 10%.",
      "'Um' and 'you know' are common ___.",
      "Always ___ your presentation out loud.",
      "His ___ was so fast that nobody understood the numbers.",
      "In a big room you need to ___ your voice.",
      "A good story can ___ an audience.",
      "'Isn't that what we all want?' is a ___ question.",
      "Your email should be ___ – no more than five lines.",
      "Her ___ rises at the end of every sentence, so it sounds like a question.",
      "Start with a surprising fact to ___ the audience.",
      "Before the final number, ___.",
      "I could tell from her ___ that she was angry.",
    ],
  },
  longTask: {
    instructions: "Watch one more short TED talk of your choice. Analyse the speaker's techniques (opening, structure, voice, pauses, ending).",
    questions: [
      "Which four or five techniques did Jobs use in the 2007 iPhone presentation?",
      "Why is repetition useful in speaking but not always in writing?",
      "What advice does the text give for 'everyday' presentations?",
    ],
    writing: "Write the script for a 2-minute presentation about a project or product from your work. Use the rule of three, one rhetorical question and a clear takeaway. Mark where you will pause.",
    minWords: 250,
  },
  speakingTask: { questions: [
    "Record your 2-minute presentation from the long homework.",
    "Describe a speaker you admire and explain what makes them effective.",
    "What is the biggest challenge for you when you speak English at work, and what will you do about it?",
  ] },
},
/* ---------------------------------------------------------------- 6 */
{
  title: "Click here: the attention economy",
  topic: "Technology · ethics · Cambridge Analytica case study",
  warmup: [
    "Have you ever seen an advert online that knew something surprising about you?",
    "What do you think a social media company knows about you?",
    "Do you read privacy policies or cookie banners? Be honest!",
    "If a social network cost 5 euro a month and showed no ads, would you pay?",
  ],
  vocab: [
    ["personal data", "information about a person", "The company collected personal data without consent."],
    ["consent", "permission", "Users must give consent before cookies are stored."],
    ["to target (ads)", "to aim ads at specific people", "The ads were targeted at undecided voters."],
    ["algorithm", "a set of rules a computer follows to make decisions", "The algorithm decides what you see in your feed."],
    ["to harvest (data)", "to collect large amounts of data", "The app harvested data from users' friends."],
    ["whistleblower", "a person who reveals wrongdoing inside an organisation", "A whistleblower leaked the documents to journalists."],
    ["breach", "a break in rules or security", "It was a serious breach of trust."],
    ["to manipulate", "to influence someone unfairly", "Can political ads manipulate voters?"],
    ["regulator", "an official body that controls an industry", "The regulator fined the bank."],
    ["business model", "the way a company makes money", "Free apps often have an advertising business model."],
    ["to opt in / out", "to choose to join / not to join", "You should have to opt in, not opt out."],
    ["accountable", "responsible and expected to explain your actions", "Tech companies must be held accountable."],
  ],
  reading: { title: "Case study: a personality quiz and 87 million profiles", text: `In 2014 a researcher at the University of Cambridge, Aleksandr Kogan, created a personality quiz app on Facebook. Around 270,000 people took the quiz and agreed to share their data for what they were told was academic research. But at that time Facebook's rules also allowed apps to collect information about users' friends. As a result, the app gathered data from many millions of people who had never used it or agreed to anything.

The data was passed to Cambridge Analytica, a British political consulting firm. The company claimed it could use "psychographic" profiles – based on people's likes, personalities and behaviour – to target political messages more effectively. It worked on political campaigns, including in the United States.

The story became a global scandal in March 2018, when The Guardian, The Observer and The New York Times published reports based partly on information from a former employee, the whistleblower Christopher Wylie. Facebook later estimated that the data of up to 87 million users may have been improperly shared.

The consequences were serious. Facebook's founder Mark Zuckerberg was questioned by the US Congress. The company's share price fell sharply. Cambridge Analytica closed in May 2018. In 2019 the US Federal Trade Commission fined Facebook five billion dollars over privacy failures. In Europe, the scandal came just as the General Data Protection Regulation (GDPR) came into force, giving people stronger rights over their data.

Experts still argue about how much these targeted ads actually changed anyone's vote. But the case revealed something bigger: the business model of much of the internet. Many services are free because users are not really the customers – their attention and data are the product sold to advertisers. The more time we spend on a platform, the more ads it can show, so algorithms are designed to keep us scrolling.

For professionals in marketing, finance and telecom, the questions are very practical. How much customer data should a company collect? What counts as real consent? And where is the line between personalised service and manipulation?` },
  video: {
    url: "https://www.ted.com/talks/zeynep_tufekci_we_re_building_a_dystopia_just_to_make_people_click_on_ads",
    title: "Zeynep Tufekci, We're building a dystopia just to make people click on ads (TED, 23 min)",
    trueFalse: [
      ["Tufekci compares online persuasion to sweets placed by the supermarket checkout.", "T"],
      ["She gives an example of an algorithm that might target people about to enter a manic phase with ads for trips to Las Vegas.", "T"],
      ["She says that YouTube's recommendations tend to show more moderate content over time.", "F"],
      ["She describes a Facebook experiment that affected how many people voted.", "T"],
      ["She believes the people who run tech platforms are deliberately trying to destroy democracy.", "F"],
      ["She says the problem is the structure and business model, not just bad individuals.", "T"],
    ],
    discussion: [
      "Tufekci says the same tools that sell shoes can influence politics. Do you agree?",
      "Would you accept less personalised services in exchange for more privacy?",
      "Who should fix the problem: users, companies, or governments?",
    ],
  },
  speaking: [
    "Debate: 'Personalised advertising should be banned; only contextual ads (based on the page, not the person) should be allowed.'",
    "Argue the opposite: defend the advertising business model as the reason the internet is free for billions of people.",
    "Tell your own story: a time you felt technology knew too much about you – or helped you because it knew you well.",
    "Ethics committee: your telecom or bank wants to use customers' location data to send personalised offers. Decide what is acceptable, what consent is needed, and present your rules. Your teacher plays the marketing director who wants more data.",
  ],
  phrases: [
    ["If you're not paying for the product, you are the product.", "free services make money from your data or attention", "Remember: if you're not paying for the product, you are the product."],
    ["to cross the line", "to go beyond what is acceptable", "Tracking employees' private phones crosses the line."],
    ["a grey area", "a situation where the rules are unclear", "Using public data for marketing is a grey area."],
    ["to come to light", "to become known", "The scandal came to light in 2018."],
    ["to be kept in the dark", "to not be told important information", "Users were kept in the dark about how their data was used."],
    ["the tip of the iceberg", "a small visible part of a much bigger problem", "This case is just the tip of the iceberg."],
  ],
  wrapup: "In 60 seconds: name one change you will make to your digital privacy settings this week, and why.",
  shortTask: {
    instructions: "Complete the sentences: personal data, consent, targeted, algorithm, harvested, whistleblower, breach, manipulate, regulator, business model, opt out, accountable.",
    questions: [
      "The app ___ data from millions of profiles.",
      "A ___ revealed the scandal to journalists.",
      "GDPR protects your ___.",
      "The ___ fined the company for misleading customers.",
      "Executives must be held ___ for privacy failures.",
      "The ___ shows you more of what you click on.",
      "Without clear ___, you can't use customer data for marketing.",
      "The ads were ___ at young parents.",
      "Their ___ depends on selling advertising.",
      "There was a security ___ and passwords were stolen.",
      "Some ads try to ___ people's emotions.",
      "You can ___ of marketing emails at any time.",
    ],
  },
  longTask: {
    instructions: "Check the privacy settings of one app you use every day (for example, a social network, a shopping app or your bank's app). Note what data it collects and what you can switch off.",
    questions: [
      "How did the quiz app collect data from people who never used it?",
      "What were the consequences for Facebook and for Cambridge Analytica?",
      "What does the text say about the business model of 'free' internet services?",
    ],
    writing: "Write an opinion article: 'Personalisation or manipulation? Where should companies draw the line?' Use the case study, the talk and an example from your own industry.",
    minWords: 250,
  },
  speakingTask: { questions: [
    "Explain the Cambridge Analytica scandal in your own words, as if to a friend who has never heard of it.",
    "How does your company or industry use customer data? Is it done ethically?",
    "Should social networks be regulated like banks or telecom companies? Give your opinion.",
  ] },
},
/* ---------------------------------------------------------------- 7 */
{
  title: "Work–life balance and the right to disconnect",
  topic: "Work culture · employment law",
  warmup: [
    "Do you check work emails in the evening or on holiday? Why?",
    "What time do you usually finish work – officially and in reality?",
    "What does 'a good life' mean to you? How big a part is work?",
    "In your country, is working long hours seen as a good thing?",
  ],
  vocab: [
    ["work–life balance", "a healthy division of time between work and personal life", "Flexible hours improved my work–life balance."],
    ["to be on call", "available to work if needed", "IT support staff are on call at weekends."],
    ["overtime", "time worked beyond normal hours", "We did a lot of unpaid overtime before the launch."],
    ["always-on culture", "the expectation of constant availability", "Smartphones created an always-on culture."],
    ["to set boundaries", "to make clear limits", "You need to set boundaries with demanding clients."],
    ["to be entitled to", "to have a right to", "Employees are entitled to 26 days' holiday."],
    ["legislation", "laws", "New legislation protects remote workers."],
    ["to enforce", "to make sure a rule is obeyed", "The rule is difficult to enforce."],
    ["presenteeism", "being at work when you shouldn't be (ill, unproductive) to look committed", "Presenteeism costs more than sick leave."],
    ["four-day week", "working four days instead of five", "Several companies are testing a four-day week."],
    ["wellbeing", "health and happiness", "The company invested in staff wellbeing."],
    ["to unwind", "to relax after stress", "I unwind by cooking in the evening."],
  ],
  reading: { title: "The right to switch off", text: `On 1 January 2017, France introduced what became known as the "right to disconnect". The law requires companies with 50 or more employees to negotiate rules with staff about the use of email and digital tools outside working hours. The idea was simple: if your working day ends, your phone should stop working for your employer too.

The law did not ban evening emails or set fines for every message sent after 6 p.m. Instead, it forced companies to talk about the problem and agree on solutions. Some introduced "quiet hours", some set up automatic replies, and a few even configured servers so that emails sent in the evening were delivered the next morning.

In 2021 Portugal went further. Its new law said that employers with ten or more workers should not contact employees outside working hours, except in exceptional situations, and could be fined if they did. Other countries, from Belgium to Australia, have since introduced their own versions.

Supporters say these laws respond to a real crisis. Smartphones and remote work have blurred the border between office and home. Many people say they feel they must answer messages immediately, even late at night, because silence looks like a lack of commitment. This always-on culture is linked to stress, poor sleep and burnout.

Critics have doubts. Many jobs are international, and a message sent at 6 p.m. in Warsaw arrives in the middle of the working day in New York. Some employees prefer flexibility: they leave early to collect their children and catch up in the evening. They do not want a law to stop them. Others point out that laws are hard to enforce: if your manager sends a message on Sunday, are you really going to complain?

That is why many experts say the solution is not only legal but cultural. Managers set the tone. If the boss emails at midnight, the team will feel pressure to reply. If the boss writes "no need to answer until Monday" – and means it – the team relaxes. In the end, work–life balance may depend less on what the law allows than on what the company celebrates.` },
  video: {
    url: "https://www.ted.com/talks/nigel_marsh_how_to_make_work_life_balance_work",
    title: "Nigel Marsh, How to make work-life balance work (TED, 10 min)",
    trueFalse: [
      ["Nigel Marsh says many people work long hours at jobs they hate to buy things they don't need.", "T"],
      ["He believes governments and companies will solve work–life balance for us.", "F"],
      ["He says we should take responsibility for the type of life we want to lead.", "T"],
      ["He thinks a single day is too short a period to judge balance.", "T"],
      ["He says small things, like time with your children, don't really matter.", "F"],
      ["He describes a day he spent with his son as a good example of balance.", "T"],
    ],
    discussion: [
      "Marsh says companies are 'inherently' not going to give you balance. Do you agree?",
      "What would your perfect balanced day look like?",
      "Is a 'right to disconnect' law realistic in your country and your industry?",
    ],
  },
  speaking: [
    "Debate: 'Poland/Romania should introduce a right-to-disconnect law with fines, like Portugal.'",
    "Argue the opposite: defend the always-on culture as a competitive advantage for ambitious professionals and companies.",
    "Tell your own story: a time work invaded your private life (a holiday, a wedding, a weekend). What happened, and what would you do differently?",
    "Negotiation: your teacher (manager) needs the team to answer urgent client messages after hours. You (team representative) want evenings protected. Agree on a written team policy.",
  ],
  phrases: [
    ["to burn the candle at both ends", "to work too hard, late at night and early in the morning", "You can't burn the candle at both ends forever."],
    ["to call it a day", "to stop working", "It's 7 p.m. – let's call it a day."],
    ["all work and no play", "a life with no fun (makes Jack a dull boy)", "All work and no play – take a holiday!"],
    ["to have a lot on your plate", "to have many things to deal with", "I'd love to help, but I have a lot on my plate."],
    ["to draw a line", "to set a clear limit", "I draw the line at emails on Sunday."],
    ["out of office", "not available for work", "I'll be out of office until Monday."],
  ],
  wrapup: "In 60 seconds: describe one boundary you will set this month between work and the rest of your life.",
  shortTask: {
    instructions: "Complete the sentences: work–life balance, on call, overtime, always-on, set boundaries, entitled to, legislation, enforce, presenteeism, four-day week, wellbeing, unwind.",
    questions: [
      "New ___ will protect gig workers.",
      "I'm ___ this weekend, so I can't go to the mountains.",
      "Coming to work with flu is a classic example of ___.",
      "You are ___ paid leave after six months.",
      "The ___ culture means people never truly rest.",
      "I need to ___ with my manager about weekend calls.",
      "We did 20 hours of ___ last month.",
      "Our company is testing a ___ with the same salary.",
      "It's hard to ___ the rule when managers break it.",
      "I ___ by going to the gym after work.",
      "Flexible hours helped my ___.",
      "The company runs mental health workshops for staff ___.",
    ],
  },
  longTask: {
    instructions: "For one week, note every time you read or reply to a work message outside your working hours (time, who, how urgent).",
    questions: [
      "How is the Portuguese law different from the French law?",
      "What are the main arguments against right-to-disconnect laws?",
      "Why do experts say the solution is also cultural?",
    ],
    writing: "Write a proposal for a 'team communication charter' for your team: rules for messages, meetings and availability. Explain each rule briefly.",
    minWords: 250,
  },
  speakingTask: { questions: [
    "Describe your work–life balance at the moment. What would you change?",
    "Should managers be allowed to contact employees on holiday? When, if ever?",
    "Would you choose a four-day week with 20% less pay? Explain your decision.",
  ] },
},
/* ---------------------------------------------------------------- 8 */
{
  title: "The danger of a single story",
  topic: "Culture · stereotypes · working across borders",
  warmup: [
    "What do foreigners usually think about your country? Is it true?",
    "What stereotypes did you have about a country before you visited it?",
    "Have you worked with people from other cultures? What surprised you?",
    "Which story about Poland/Romania would you like the world to hear?",
  ],
  vocab: [
    ["stereotype", "a fixed, oversimplified idea about a group", "The stereotype of the cold, serious Pole isn't fair."],
    ["prejudice", "an unfair opinion formed without knowledge", "Prejudice can affect hiring decisions."],
    ["to generalise", "to make a broad statement based on limited cases", "Don't generalise from one bad experience."],
    ["perception", "the way something is seen or understood", "The perception of Romanian tech talent has changed."],
    ["narrative", "a story or way of explaining events", "The media narrative focused only on problems."],
    ["nuance", "a small but important difference", "Cultural differences are full of nuance."],
    ["cross-cultural", "involving two or more cultures", "We offer cross-cultural training for new managers."],
    ["to misinterpret", "to understand something wrongly", "He misinterpreted her directness as rudeness."],
    ["direct / indirect communication", "saying things openly / suggesting them politely", "Dutch colleagues tend to prefer direct communication."],
    ["to break the ice", "to start a conversation and reduce tension", "A joke helped to break the ice."],
    ["unconscious bias", "attitudes we hold without realising", "Unconscious bias training is now common."],
    ["to challenge (an assumption)", "to question whether it is true", "Good leaders challenge their own assumptions."],
  ],
  reading: { title: "Beyond the cliché", text: `When Marta, a project manager from Gdańsk, joined a multinational team, her colleagues greeted her warmly – and then made the same three jokes she had heard all her life: about vodka, about plumbers, and about how serious Polish people are. Her Romanian colleague Vlad got his own set of clichés: vampires, Dracula and stray dogs. Both laughed politely. Both felt a little tired.

Stereotypes are not always hostile. Often they are lazy rather than cruel – a shortcut our brains use to process a complicated world. The problem is that a shortcut leaves out almost everything. Poland and Romania are each home to millions of people with different histories, regions, religions, jobs and opinions. In the last thirty years both countries have also changed enormously: Poland has become one of the largest economies in the European Union, and Romania has built a strong IT and outsourcing sector, with cities like Cluj and Bucharest known for software talent. A single story cannot hold all of that.

Business is full of single stories, too. "Germans are always punctual." "Americans are superficial." "Asian clients never say no." There is sometimes a grain of truth in cultural generalisations – researchers do find average differences between countries in how directly people disagree, how they view hierarchy, or how quickly they build trust. Knowing these patterns can help us avoid misunderstandings. A Dutch manager's blunt feedback may not be rude; a Japanese partner's long silence may not mean disagreement.

But averages are not individuals. The danger begins when a generalisation becomes the only thing we see. We stop listening. We misinterpret behaviour that does not fit. We hire, promote or trust people – or not – on the basis of a story we already had in our heads.

The best international professionals do two things at once. They learn about cultural patterns, and they treat each person as an individual who may break every pattern. They stay curious, ask questions, and change their minds.

When Marta was asked about Polish culture at a team dinner, she decided to tell a different story: about her grandmother's bakery, Gdańsk shipyard history and the start-up her brother runs. Nobody mentioned plumbers again.` },
  video: {
    url: "https://www.ted.com/talks/chimamanda_ngozi_adichie_the_danger_of_a_single_story",
    title: "Chimamanda Ngozi Adichie, The danger of a single story (TED, 19 min)",
    trueFalse: [
      ["Adichie grew up in Nigeria.", "T"],
      ["As a child, she wrote stories about characters who were white and ate apples, like in the books she read.", "T"],
      ["Her American roommate was surprised that she spoke English so well.", "T"],
      ["She says she has never been guilty of believing a single story herself.", "F"],
      ["She says stereotypes are always completely untrue.", "F"],
      ["She argues that stories can be used to empower as well as to damage.", "T"],
    ],
    discussion: [
      "Adichie says the problem with stereotypes is not that they are untrue, but that they are incomplete. What does she mean?",
      "What single stories exist in your industry (about bankers, marketers, telecom companies…)?",
      "How can international companies avoid single stories when they hire and promote?",
    ],
  },
  speaking: [
    "Debate: 'Cultural awareness training is useful.' vs 'Cultural training creates new stereotypes.'",
    "Argue the opposite: defend the idea that stereotypes are useful shortcuts in international business.",
    "Tell your own story: a cultural misunderstanding you experienced at work or on holiday. How was it resolved?",
    "Rewrite the story: write three 'single story' sentences about your country, then tell your teacher a richer, more complete story in two minutes.",
  ],
  phrases: [
    ["a grain of truth", "a small amount of truth", "There's a grain of truth in every stereotype."],
    ["to judge a book by its cover", "to form an opinion based on appearance", "Don't judge a book by its cover – he's brilliant."],
    ["to tar everyone with the same brush", "to think everyone in a group is the same", "One rude driver doesn't mean you should tar everyone with the same brush."],
    ["to get the wrong end of the stick", "to misunderstand", "I think you got the wrong end of the stick – I wasn't criticising you."],
    ["to see eye to eye", "to agree", "We don't always see eye to eye, but we respect each other."],
    ["to put yourself in someone else's shoes", "to imagine their situation", "Try to put yourself in the client's shoes."],
  ],
  wrapup: "In 60 seconds: tell your teacher one thing about your country, city or family that would surprise a foreigner.",
  shortTask: {
    instructions: "Complete the sentences: stereotype, prejudice, generalise, perception, narrative, nuance, cross-cultural, misinterpreted, direct, break the ice, unconscious bias, challenge.",
    questions: [
      "Good leaders ___ their own assumptions.",
      "The ___ of Polish products abroad has improved a lot.",
      "His silence was ___ as agreement.",
      "Recruiters may have ___ against older candidates without realising it.",
      "It's dangerous to ___ about a whole nation.",
      "The film repeats a tired ___ about Eastern Europe.",
      "She's very ___: if she disagrees, she says so.",
      "Small talk helps to ___ at the start of a meeting.",
      "The company runs ___ workshops for expats.",
      "The official ___ ignored the workers' side of the story.",
      "Translation often loses the ___ of the original.",
      "___ against immigrants is still a problem in many countries.",
    ],
  },
  longTask: {
    instructions: "Interview someone from a different country or region (in person or online) about their experience of stereotypes. Ask at least five questions.",
    questions: [
      "Why are stereotypes described as 'lazy rather than cruel' in the text?",
      "How can cultural generalisations be useful, and when do they become dangerous?",
      "What did Marta do differently at the team dinner?",
    ],
    writing: "Write a short article for an international company newsletter: 'My country beyond the clichés'. Tell a richer story about where you come from.",
    minWords: 250,
  },
  speakingTask: { questions: [
    "Describe a stereotype about your country and explain how true or untrue it is.",
    "Tell me about the most interesting person from another culture you have worked with.",
    "What advice would you give a foreign manager coming to work in Poland or Romania?",
  ] },
},
/* ---------------------------------------------------------------- 9 */
{
  title: "Are your decisions really yours?",
  topic: "Behavioural economics · pricing · marketing",
  warmup: [
    "Do you think you make most decisions rationally?",
    "Have you ever bought a bigger size (coffee, popcorn) because it was 'only a little more'?",
    "Why do so many prices end in .99?",
    "Do you usually accept the default settings on your phone and apps?",
  ],
  vocab: [
    ["default option", "what happens if you don't choose", "Most people keep the default option."],
    ["decoy", "something used to attract attention away from the real choice", "The medium popcorn is a decoy to sell the large."],
    ["irrational", "not based on logic", "Panic buying is irrational."],
    ["to nudge", "to gently push someone towards a choice", "The app nudges you to save more."],
    ["anchor (price)", "a first price that influences how we judge other prices", "The high anchor made the discount look generous."],
    ["bias", "a tendency to think in a particular, often unfair, way", "Confirmation bias makes us ignore evidence we don't like."],
    ["to frame", "to present information in a particular way", "'90% fat-free' frames the product positively."],
    ["subscription", "paying regularly for a service", "I cancelled three subscriptions last month."],
    ["perceived value", "how much something seems to be worth", "Good packaging increases perceived value."],
    ["opt-out system", "a system where you are included unless you say no", "Organ donation uses an opt-out system in Austria."],
    ["to exploit", "to use unfairly for your own advantage", "Some apps exploit our weaknesses."],
    ["choice architecture", "the way choices are presented", "Good choice architecture helps people decide well."],
  ],
  reading: { title: "The invisible hand on your shoulder", text: `Look at three subscription offers, an example the economist Dan Ariely made famous. Option one: online access only, 59 dollars a year. Option two: print edition only, 125 dollars. Option three: print and online, 125 dollars.

Why would anyone choose option two? Nobody does. But its presence changes everything. When Ariely tested this with students, most chose the combined offer. When he removed the print-only option, many more chose the cheaper online subscription. The useless option was a decoy – it made the expensive bundle look like a bargain.

Marketers use decoys everywhere. In a cinema, a small popcorn might cost 15 złoty, a medium 22 and a large 24. The medium exists mainly to make the large feel like great value. In restaurants, one very expensive wine on the menu acts as an anchor: the second-most expensive bottle suddenly seems reasonable.

Defaults are even more powerful. Research by Eric Johnson and Daniel Goldstein compared organ donation across European countries. In countries where people had to tick a box to become donors (opt-in), consent rates were low – for example, around 12 per cent in Germany at the time of the study. In culturally similar countries where people were donors unless they ticked a box to say no (opt-out), such as Austria, rates were close to 100 per cent. The difference was not values or religion. It was the design of the form.

Economists Richard Thaler and Cass Sunstein called this kind of design "choice architecture", and gentle pushes towards better decisions "nudges". Governments now use nudges for pensions, tax payments and healthy eating. Companies use them too – sometimes to help customers, sometimes to help themselves. A subscription that is easy to start and very hard to cancel, a pre-ticked box for extra insurance, a countdown timer that says "only 2 rooms left!" – these are sometimes called "dark patterns".

The line between a helpful nudge and manipulation is not always clear. One test: would the company be happy to explain the design openly to the customer? If the answer is no, it probably isn't a nudge – it's a trap.` },
  video: {
    url: "https://www.ted.com/talks/dan_ariely_are_we_in_control_of_our_own_decisions",
    title: "Dan Ariely, Are we in control of our own decisions? (TED, 17 min)",
    trueFalse: [
      ["Ariely starts with visual illusions to show that our eyes can be fooled.", "T"],
      ["He compares organ donation rates in different European countries.", "T"],
      ["He says the differences in organ donation were caused by religion and culture.", "F"],
      ["He shows the Economist subscription example with a decoy option.", "T"],
      ["He says that people are mostly rational decision-makers.", "F"],
      ["He suggests that understanding our limitations can help us design better systems.", "T"],
    ],
    discussion: [
      "Which example from the talk surprised you most?",
      "Where have you seen decoys or defaults used in your own industry?",
      "Is nudging people towards 'good' choices ethical? Who decides what is good?",
    ],
  },
  speaking: [
    "Debate: 'Organ donation should be opt-out in every EU country.'",
    "Argue the opposite: defend pricing tricks such as decoys and 9.99 prices as normal, harmless marketing.",
    "Tell your own story: a purchase you later realised was influenced by a clever trick (a sale, a bundle, a 'last item').",
    "Design task: use choice architecture to help employees at your company eat healthier, save more or take their holidays. Present three nudges – and explain why they are ethical.",
  ],
  phrases: [
    ["too good to be true", "so good that it is probably a trick", "Free flights for a year? Sounds too good to be true."],
    ["to read the small print", "to read the details of a contract", "Always read the small print before signing."],
    ["a rip-off", "something that costs much more than it should", "Fifty złoty for a coffee? What a rip-off!"],
    ["to fall for (something)", "to be tricked by it", "I fell for the 'limited offer' again."],
    ["a no-brainer", "a very easy decision", "With a free upgrade, it was a no-brainer."],
    ["to make an informed decision", "to decide with all the facts", "Customers need clear prices to make an informed decision."],
  ],
  wrapup: "In 60 seconds: describe one 'trap' you will watch out for the next time you shop or sign a contract.",
  shortTask: {
    instructions: "Complete the sentences: default, decoy, irrational, nudge, anchor, bias, framed, subscription, perceived value, opt-out, exploit, choice architecture.",
    questions: [
      "The middle-priced coffee is a ___ to sell the large one.",
      "Most users never change the ___ settings.",
      "The tax office used a letter to ___ people to pay on time.",
      "Premium packaging increases ___.",
      "Fear of missing out can make us ___.",
      "The news was ___ as a success, though sales had fallen.",
      "The first price you see acts as an ___.",
      "Confirmation ___ makes us notice only evidence we like.",
      "Some apps ___ our need for social approval.",
      "Cancelling the gym ___ took three phone calls.",
      "Good ___ makes the healthy option the easy option.",
      "In an ___ system, you are a donor unless you say no.",
    ],
  },
  longTask: {
    instructions: "Find three real examples of decoys, anchors, defaults or 'dark patterns' (on websites, in shops, in your company's products). Take screenshots or notes.",
    questions: [
      "How does the print-only option change people's choices in the subscription example?",
      "What explains the big difference in organ donation rates between countries?",
      "What test does the text suggest for telling a nudge from a trap?",
    ],
    writing: "Write a short consumer guide: 'Three tricks to watch out for – and how to resist them'. Use your examples.",
    minWords: 250,
  },
  speakingTask: { questions: [
    "Describe a decision you made recently and analyse whether it was really rational.",
    "Explain the decoy effect using an example from your own life.",
    "Should governments use nudges to change people's behaviour? Give arguments for and against.",
  ] },
},
/* ---------------------------------------------------------------- 10 */
{
  title: "Will a machine take my job?",
  topic: "Automation · AI · future of work · Kodak case study",
  warmup: [
    "Which parts of your job could a machine or software do today?",
    "Which parts could never be automated? Why?",
    "What jobs did your grandparents do? Do those jobs still exist?",
    "Are you excited or worried about automation and AI?",
  ],
  vocab: [
    ["automation", "using machines to do work previously done by people", "Automation cut production costs by 30%."],
    ["to replace", "to take the place of", "Self-checkouts replaced some cashiers."],
    ["to complement", "to add to something and make it better", "Software complements human judgement."],
    ["obsolete", "no longer used because something newer exists", "Fax machines are almost obsolete."],
    ["to disrupt", "to change an industry radically", "Streaming disrupted the music industry."],
    ["to reskill / upskill", "to learn new skills for a different / better job", "The bank is reskilling branch staff as advisers."],
    ["routine task", "a task that is done the same way every time", "Routine tasks are easiest to automate."],
    ["labour market", "the supply of and demand for workers", "The labour market is very tight in IT."],
    ["productivity", "output per worker or per hour", "Technology raises productivity."],
    ["to be made redundant", "to lose your job because it is no longer needed", "200 people were made redundant after the merger."],
    ["breakthrough", "an important discovery or development", "The digital camera was a technological breakthrough."],
    ["to adapt", "to change to suit new conditions", "Companies that don't adapt die."],
  ],
  reading: { title: "Case study: the company that invented its own killer", text: `In 1975, a young engineer at Eastman Kodak named Steve Sasson built something remarkable. It was the size of a toaster, weighed almost four kilograms and took 23 seconds to record a single black-and-white image of 0.01 megapixels onto a cassette tape. It was the world's first digital camera.

Kodak at the time was one of the most powerful brands on earth. It dominated photographic film in the United States, and its business model was brilliant: sell cameras cheaply and earn money every time a customer bought film and paid to develop photos. When Sasson showed his invention to managers, the reaction was polite but cautious. A camera that needed no film threatened the very product that made Kodak rich.

Kodak did not ignore digital technology. It developed patents and even made digital cameras. But for years it protected its film business, hoping the change would be slow. It wasn't. In the 2000s digital cameras – and then smartphones – made film almost obsolete for ordinary consumers. In January 2012, Kodak filed for bankruptcy protection. It survived as a much smaller company, but the empire was gone.

Kodak's story is often told as a warning about disruption. But the economist David Autor reminds us of another side of automation. When ATMs spread across the United States from the 1970s, people predicted the end of bank tellers. Instead, the number of tellers actually grew for decades. ATMs made branches cheaper to run, so banks opened more branches – and tellers moved from counting cash to selling products and building relationships with customers.

History shows a pattern: machines usually replace tasks, not whole jobs, and they often complement human skills such as judgement, creativity, communication and problem solving. In 1900 about four in ten American workers worked on farms; today it is under two per cent, yet unemployment did not rise to 40 per cent. New jobs appeared that no one in 1900 could have imagined.

That is not a promise that everyone wins. Transitions can be painful, especially for people whose skills suddenly lose value. The question for each of us – and for every company – is the one Kodak failed to answer in time: when the technology changes, will we adapt early, or protect the past?` },
  video: {
    url: "https://www.ted.com/talks/david_autor_why_are_there_still_so_many_jobs",
    title: "David Autor, Will automation take away all our jobs? (TED, 19 min)",
    trueFalse: [
      ["Autor asks why there are still so many jobs despite so much automation.", "T"],
      ["He says the number of bank tellers fell sharply after ATMs were introduced.", "F"],
      ["He says that in 1900 a large share of American workers were in agriculture.", "T"],
      ["He argues that automation often complements human work rather than simply replacing it.", "T"],
      ["He predicts that machines will soon do every job and nobody will need to work.", "F"],
      ["He mentions that education and skills are important for the future of work.", "T"],
    ],
    discussion: [
      "Autor's talk is from 2016, before tools like ChatGPT. Does AI change his argument?",
      "Which tasks in your job have been automated in the last five years? What did you do instead?",
      "Who should pay for reskilling: workers, companies or governments?",
    ],
  },
  speaking: [
    "Debate: 'AI will create more jobs than it destroys.'",
    "Argue the opposite: if you are optimistic about automation, argue that it will lead to mass unemployment. If you are pessimistic, argue that it will make life better for everyone.",
    "Tell your own story: a new technology that changed the way you work. How did you feel at first, and now?",
    "Strategy meeting: you are the board of a large retail bank (or telecom operator). Decide which three jobs or processes to automate in the next five years and what will happen to the people who do them now.",
  ],
  phrases: [
    ["to see the writing on the wall", "to see that something bad is going to happen", "When streaming arrived, DVD shops should have seen the writing on the wall."],
    ["to bury your head in the sand", "to ignore an obvious problem", "Kodak buried its head in the sand."],
    ["to be ahead of the curve", "to be more advanced than others", "We want to stay ahead of the curve in AI."],
    ["to future-proof (your career)", "to protect it from future changes", "Learning data skills can future-proof your career."],
    ["to adapt or die", "you must change to survive", "In retail it's adapt or die."],
    ["to keep up with the times", "to stay modern", "Our systems need to keep up with the times."],
  ],
  wrapup: "In 60 seconds: name one skill you will develop in the next year to 'future-proof' your career, and how.",
  shortTask: {
    instructions: "Complete the sentences: automation, replace, complement, obsolete, disrupted, reskill, routine, labour market, productivity, made redundant, breakthrough, adapt.",
    questions: [
      "Video calls didn't ___ business travel completely.",
      "Online banking ___ the traditional branch model.",
      "The company will ___ 500 warehouse workers as data technicians.",
      "___ tasks such as data entry are easy to automate.",
      "CD players are almost ___ now.",
      "Good tools ___ human skills.",
      "She was ___ when the factory closed.",
      "The ___ for engineers is very competitive.",
      "Organisations that fail to ___ will disappear.",
      "___ grew by 4% after the new system was introduced.",
      "The vaccine was a scientific ___.",
      "Factory ___ began in the 19th century.",
    ],
  },
  longTask: {
    instructions: "Make a list of the tasks you do in a typical working week. Mark each task: (A) could be automated now, (B) could be automated in 10 years, (C) needs a human.",
    questions: [
      "Why did Kodak hesitate to develop digital photography?",
      "What happened to bank tellers after ATMs were introduced, and why?",
      "What pattern does history show about machines and jobs, according to the text?",
    ],
    writing: "Write a reflective essay: 'My job in 2035'. Which tasks will disappear, which will remain, and what new skills will you need?",
    minWords: 250,
  },
  speakingTask: { questions: [
    "Describe the parts of your job that technology has already changed.",
    "What lessons can companies today learn from Kodak?",
    "Are you optimistic or pessimistic about AI and the future of work? Give reasons.",
  ] },
},
/* ---------------------------------------------------------------- 11 */
{
  title: "Fail fast or fail slow?",
  topic: "Innovation · strategy · Netflix vs Blockbuster case study",
  warmup: [
    "Think of a famous company that no longer exists. Why did it fail?",
    "Are you an early adopter of new technology, or do you wait?",
    "Do you get your best ideas quickly, or after thinking for a long time?",
    "Is failure seen as shameful or as a learning experience in your culture?",
  ],
  vocab: [
    ["incumbent", "a company already established in a market", "Incumbents often underestimate start-ups."],
    ["to underestimate", "to think something is smaller or weaker than it is", "Blockbuster underestimated Netflix."],
    ["complacent", "too satisfied with yourself to see danger", "Market leaders become complacent."],
    ["revenue stream", "a source of income", "Late fees were a major revenue stream."],
    ["to pivot", "to change business strategy fundamentally", "Netflix pivoted from DVDs to streaming."],
    ["to cannibalise", "to reduce sales of your own product with a new one", "Streaming cannibalised the DVD business."],
    ["first-mover advantage", "the benefit of being first in a market", "First-mover advantage is often overrated."],
    ["original thinker", "a person with new, creative ideas", "Original thinkers question the default."],
    ["to procrastinate", "to delay doing something", "Moderate procrastination can help creativity."],
    ["to take the plunge", "to finally decide to do something risky", "She took the plunge and started her own company."],
    ["hindsight", "understanding an event after it has happened", "With hindsight, the decision was a disaster."],
    ["to file for bankruptcy", "to officially declare you cannot pay debts", "The chain filed for bankruptcy in 2010."],
  ],
  reading: { title: "Case study: the 50-million-dollar meeting", text: `In 2000, the founders of a small online DVD rental company flew to Dallas to meet the CEO of Blockbuster, the giant of the video rental business. The small company was Netflix. Founded in 1997 by Reed Hastings and Marc Randolph, it let customers order DVDs on a website and receive them by post. It was losing money, and the dot-com bubble was bursting.

According to accounts later given by the founders, Netflix proposed a partnership: Blockbuster would buy Netflix for about 50 million dollars, and Netflix would run Blockbuster's online business. The Blockbuster executives reportedly found the idea amusing. The meeting ended without a deal.

At its peak in the mid-2000s, Blockbuster had around 9,000 stores worldwide. Its business model depended on physical shops and, importantly, on late fees – charges customers paid for returning films late, which brought in hundreds of millions of dollars a year. Customers hated them. Netflix's subscription model had no late fees at all.

Blockbuster did eventually react. It launched an online service and even dropped late fees for a while, which cost a lot of money and was unpopular with some franchise owners and investors. But it never fully committed. Netflix, meanwhile, did something risky: in 2007 it began streaming films over the internet, knowing that this would one day cannibalise its own DVD business. Later it started producing its own series and films.

In 2010 Blockbuster filed for bankruptcy. Today a single Blockbuster store survives, in Bend, Oregon – now a tourist attraction. Netflix became one of the world's biggest entertainment companies.

With hindsight, it is easy to laugh at Blockbuster. But its leaders were not stupid. They were protecting a profitable business, and in 2000 almost nobody had fast internet at home. The real lesson may be about timing and courage. The psychologist Adam Grant notes that the first mover does not always win: many successful originals are not the first to arrive, but the ones who improve on an idea and are willing to keep experimenting. Netflix was not the first to rent films online or to stream them. It was the one most willing to destroy its own business before someone else did.` },
  video: {
    url: "https://www.ted.com/talks/adam_grant_the_surprising_habits_of_original_thinkers",
    title: "Adam Grant, The surprising habits of original thinkers (TED, 15 min)",
    trueFalse: [
      ["Adam Grant had the chance to invest in Warby Parker and decided not to.", "T"],
      ["He says original thinkers are usually the first to act, never procrastinating.", "F"],
      ["He found that moderate procrastination was linked to more creative ideas.", "T"],
      ["He mentions research about employees who used Firefox or Chrome instead of the default browser.", "T"],
      ["He says original thinkers never feel fear or doubt.", "F"],
      ["He says originals often have many bad ideas as well as good ones.", "T"],
    ],
    discussion: [
      "Grant says being first is not always an advantage. Can you think of examples?",
      "Do you agree that a little procrastination can help creative work?",
      "How does your company react to people who question the default way of doing things?",
    ],
  },
  speaking: [
    "Debate: 'Big companies should always try to destroy their own products before competitors do.'",
    "Argue the opposite: defend Blockbuster's decision in 2000 not to buy Netflix.",
    "Tell your own story: a time you failed at something and what you learned. Would you do it again?",
    "Pre-mortem: imagine it's 2035 and your company has failed. Explain what went wrong. Then decide what to change today to prevent it.",
  ],
  phrases: [
    ["to miss the boat", "to lose an opportunity by being too slow", "We missed the boat on mobile payments."],
    ["to rest on your laurels", "to rely on past success and stop trying", "Market leaders can't rest on their laurels."],
    ["If it ain't broke, don't fix it.", "don't change something that works", "'If it ain't broke, don't fix it' – that's how Blockbuster thought."],
    ["to fail forward", "to learn from failure and make progress", "Our culture encourages people to fail forward."],
    ["hindsight is 20/20", "it's easy to see the right decision afterwards", "Hindsight is 20/20 – nobody knew then."],
    ["to think big, start small", "to have big goals but begin with small steps", "Think big, start small, move fast."],
  ],
  wrapup: "In 60 seconds: name one product or habit in your life or work that you should 'cannibalise' before something else replaces it.",
  shortTask: {
    instructions: "Complete the sentences: incumbent, underestimated, complacent, revenue stream, pivot, cannibalise, first-mover advantage, original thinkers, procrastinate, take the plunge, hindsight, filed for bankruptcy.",
    questions: [
      "The new app may ___ sales of our desktop software.",
      "With ___, we should have invested in online sales earlier.",
      "The retailer ___ after years of losses.",
      "Late fees were Blockbuster's most profitable ___.",
      "The ___ operators were slow to react to the new competitor.",
      "After years of success, the management became ___.",
      "___ often question rules that others accept.",
      "We ___ how quickly customers would switch.",
      "The start-up had to ___ from hardware to software.",
      "I sometimes ___ on purpose to let ideas develop.",
      "After ten years at the bank, she decided to ___ and start a business.",
      "Being first doesn't guarantee a ___.",
    ],
  },
  longTask: {
    instructions: "Choose another famous business failure or near-failure (for example Nokia, BlackBerry, Kodak, MySpace, or a company from Poland or Romania). Research what happened.",
    questions: [
      "Why did Blockbuster not buy Netflix in 2000? Give at least two reasons.",
      "What risky decision did Netflix make in 2007?",
      "What is the text's 'real lesson' from the story?",
    ],
    writing: "Write a case study of the company you researched: what it did well, what it missed, and what lessons managers today should learn.",
    minWords: 250,
  },
  speakingTask: { questions: [
    "Explain the Netflix and Blockbuster story in two minutes.",
    "Tell me about a mistake or failure that taught you something important.",
    "Is your company more like Netflix or Blockbuster? Give examples.",
  ] },
},
/* ---------------------------------------------------------------- 12 */
{
  title: "Trusting strangers",
  topic: "Sharing economy · trust · BlaBlaCar case study",
  warmup: [
    "Would you get into a car with a stranger to save money on a trip? Stay in a stranger's flat?",
    "How much do you trust online reviews and ratings?",
    "Who or what do you trust more: banks, governments, or other people online?",
    "What makes you trust a new colleague or client?",
  ],
  vocab: [
    ["sharing economy", "an economic system where people share or rent assets to each other", "Airbnb and BlaBlaCar are part of the sharing economy."],
    ["peer-to-peer", "directly between individuals, without a company in the middle", "Peer-to-peer lending skips the banks."],
    ["platform", "a digital service that connects users", "The platform connects drivers and passengers."],
    ["rating", "a score showing quality", "The driver has a 4.9 rating."],
    ["reputation", "what people think about someone based on the past", "Online reputation is a new kind of currency."],
    ["trustworthy", "able to be trusted", "Verified profiles make users seem more trustworthy."],
    ["to verify", "to check that something is true", "The app verifies your phone number and ID."],
    ["leap of faith", "a decision to trust without full proof", "Using the app for the first time felt like a leap of faith."],
    ["institution", "a large, established organisation (bank, government…)", "Trust in institutions has fallen."],
    ["transparency", "openness about how things work", "Customers expect transparency on prices."],
    ["fraud", "dishonestly getting money or advantage", "The platform lost millions to fraud."],
    ["accountability", "being responsible for your actions", "Reviews create accountability for both sides."],
  ],
  reading: { title: "Case study: the car-sharing network built on chatter", text: `Around Christmas 2003, a young Frenchman named Frédéric Mazzella wanted to travel from Paris to his family in the countryside. The trains were full and he had no car. On the motorway, he noticed that most cars carried only one person. Why couldn't empty seats be shared?

The idea became a website for organising shared car journeys, which in 2006 grew into the company now known as BlaBlaCar. The concept is simple: drivers travelling between cities offer empty seats; passengers pay a share of the fuel and tolls. Nobody is a professional driver, and nobody makes a profit from the trip itself. Today BlaBlaCar has tens of millions of members in many countries, including Poland and Romania, where long-distance coaches and trains do not always go where or when people need.

The name comes from one of the company's smartest ideas. Each member's profile shows how talkative they are: "Bla" for quiet travellers, "BlaBla" for those who like to chat a little, and "BlaBlaBla" for people who never stop talking. It is a small detail, but it helps strangers predict what three hours in a car together will be like.

The real product, however, is trust. Getting into a stranger's car is a big psychological step. The company built tools to make that step smaller: verified phone numbers and email addresses, ID checks, photos, profiles with short descriptions, and, most importantly, ratings and reviews after every trip. A driver with 200 positive reviews feels much safer than an anonymous person on a motorway.

The writer Rachel Botsman calls this "distributed trust". For centuries we trusted institutions – banks, governments, big brands – to stand between us and strangers. Now, platforms allow us to trust individuals directly, through their digital reputation. At the same time, trust in many traditional institutions has fallen.

Distributed trust has weaknesses. Reviews can be faked. Ratings can be unfair or biased. Platforms collect large amounts of data about our behaviour. And when something goes wrong, it is not always clear who is responsible: the user, or the platform. Still, every day, thousands of people take the same small leap of faith – and most of them arrive safely, and sometimes with a new friend.` },
  video: {
    url: "https://www.ted.com/talks/rachel_botsman_we_ve_stopped_trusting_institutions_and_started_trusting_strangers",
    title: "Rachel Botsman, We've stopped trusting institutions and started trusting strangers (TED, 17 min)",
    trueFalse: [
      ["Botsman defines trust as a confident relationship with the unknown.", "T"],
      ["She says trust in many institutions, like banks and the media, has fallen.", "T"],
      ["She argues that technology has made trust completely unnecessary.", "F"],
      ["She describes how platforms help people take 'trust leaps' with strangers.", "T"],
      ["She says digital trust has no risks or problems.", "F"],
      ["She suggests we should think carefully about who we give our trust to.", "T"],
    ],
    discussion: [
      "Do you trust strangers online more than institutions? In what situations?",
      "Have ratings and reviews made the world more honest, or just more stressful?",
      "Would you lend money to a stranger through a peer-to-peer platform? Why or why not?",
    ],
  },
  speaking: [
    "Debate: 'Ratings and reviews of people (drivers, hosts, workers) do more harm than good.'",
    "Argue the opposite: if you love the sharing economy, argue that it is unsafe and unfair. If you dislike it, argue that it is the future.",
    "Tell your own story: a time you trusted a stranger – and it went well, or badly.",
    "Final project pitch: design a sharing-economy service for Poland or Romania (sharing tools, parking spaces, office space, skills…). Explain how you will build trust between strangers. Your teacher is an investor: would they back it?",
  ],
  phrases: [
    ["to give someone the benefit of the doubt", "to believe someone even without proof", "His profile was new, but I gave him the benefit of the doubt."],
    ["Trust takes years to build and seconds to break.", "trust is fragile", "Remember: trust takes years to build and seconds to break."],
    ["to take something with a pinch of salt", "to not completely believe something", "Take five-star reviews with a pinch of salt."],
    ["to have a good track record", "to have a history of success", "The supplier has a good track record."],
    ["to vouch for someone", "to say someone is reliable", "I can vouch for Andrei – he's very reliable."],
    ["word of mouth", "information passed from person to person", "Most of our customers come through word of mouth."],
  ],
  wrapup: "In 60 seconds: look back at the 12 classes. Which idea will you remember most from this course, and how will you use it at work?",
  shortTask: {
    instructions: "Complete the sentences: sharing economy, peer-to-peer, platform, rating, reputation, trustworthy, verify, leap of faith, institutions, transparency, fraud, accountability.",
    questions: [
      "The ___ connects freelancers with clients.",
      "Your online ___ can open or close doors.",
      "The bank lost money to credit card ___.",
      "Trust in traditional ___ has declined.",
      "Customers demand more ___ about fees.",
      "The ___ includes car sharing, home sharing and tool rental.",
      "Please ___ your email address to continue.",
      "Hiring someone you've never met is a ___.",
      "She has a 5-star ___ after 300 rides.",
      "___ lending lets individuals lend to each other directly.",
      "Reviews create ___ for both hosts and guests.",
      "A clear profile photo makes you look more ___.",
    ],
  },
  longTask: {
    instructions: "Look at the profile, ratings and reviews of a real person or business on a platform you use (BlaBlaCar, Airbnb, Allegro, OLX, Uber, Bolt, Booking…).",
    questions: [
      "How did BlaBlaCar start?",
      "What tools does the company use to build trust between strangers?",
      "What is 'distributed trust', and what are its weaknesses?",
    ],
    writing: "Write a review of the course: which three classes were the most useful, what you learned, and what you would like to study next. Use at least ten words or expressions from the B2 course.",
    minWords: 250,
  },
  speakingTask: { questions: [
    "Describe a sharing-economy service you have used and your experience with it.",
    "What makes you trust a person you meet online?",
    "Looking back at the B2 course, what has changed in your English, and what will you work on next?",
  ] },
},
];
