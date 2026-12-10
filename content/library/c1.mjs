/* C1 (Advanced) course for the Psotek Classroom library: a syllabus and 12 classes, written as slides in the text format of
   src/classroom-slides.js (the same style as the teacher's own decks). Exercises carry their answers after " = ";
   every exercise works as a one-question quiz. Written for adult professionals who already work in English and want
   precision, nuance and range: advanced grammar for effect, collocations, register, and a lot of discussion.
   All texts are original. Build the SQL with: node content/build-slide-levels.mjs c1 c2 */

export const level = "C1";

export const syllabus = {
  intro: `Welcome to the C1 course. At this level the question is no longer "Can I say it?" but "Can I say it exactly the way I mean it?" In 12 classes we work on precision, nuance and range: how to sound confident without sounding arrogant, how to disagree diplomatically, how to speculate, persuade and tell a story that people remember.

Every class has the same shape. A short warm-up, a set of high-level vocabulary and collocations, one grammar structure used for effect (not just for accuracy), an article to read and discuss, exercises on the screen with instant feedback, and then plenty of speaking: debates, arguing the side you disagree with, and stories from your own working life.

After each class you get homework: a short task (10–15 minutes), a longer piece of writing (an email, a report, an opinion piece or a proposal) and a speaking task where you record 2–3 answers. Your teacher gives you detailed feedback.

The aim of C1: you express yourself fluently and spontaneously, use language flexibly at work and socially, and produce clear, well-structured, detailed texts on complex subjects.`,
  topics: [
    ["First impressions", "Reading people and situations · modals of deduction, present and past (must have, can't have, might have been)."],
    ["The power of persuasion", "Pitching, convincing and influencing · cleft sentences for emphasis (What matters is…, It was … that…)."],
    ["Regrets and turning points", "Decisions we'd make differently · wish, if only, would rather and mixed conditionals."],
    ["It is said that…", "Rumours, reputation and the news · impersonal passives and distancing (is believed to have…)."],
    ["The future of work", "Automation, careers and skills · the future continuous and the future perfect."],
    ["Leading under pressure", "Leadership in a crisis · inversion for emphasis (Never have I…, Not only did…, Only then…)."],
    ["The art of negotiation", "Diplomatic language · hedging, softening and making proposals."],
    ["Cities of tomorrow", "Urban life, housing and transport · participle clauses (Built in…, Having seen…)."],
    ["The attention economy", "Media, platforms and persuasion · reporting verbs and their patterns (urge, deny, accuse…)."],
    ["Risk and reward", "Entrepreneurship, investing and calculated risk · alternatives to if (provided that, unless, supposing, otherwise)."],
    ["Ethical dilemmas at work", "Grey areas and whistle-blowing · criticising the past (should have, needn't have, ought to have)."],
    ["Language, identity and you", "How language shapes how we think and how others see us · nominalisation and formal register · course review."],
  ].map(([title, summary]) => ({ title, summary })),
};

export const classes = [
/* ---------------------------------------------------------------- 1 */
{
  title: "First impressions",
  topic: "Reading people and situations · modals of deduction, present and past",
  slidesText: `=== First impressions
style: dark
sub: She must have been nervous. He can't have read the email. How we read people — and how to speculate precisely.

=== TODAY | By the end of this class, you can…
1) speculate about the present and the past with must, might, can't + have + past participle
2) use precise vocabulary for describing people's behaviour and impressions
3) discuss research on first impressions and snap judgements
4) analyse a situation and explain your reasoning

=== WARM-UP | Let's talk
- How long does it take you to form an opinion of someone new?
- Has your first impression of someone ever been completely wrong?
- What do people probably assume about you when they first meet you?

=== NEW WORDS · 1 OF 2 | Impressions and judgements
| Expression | Meaning | Example
|---|
| a snap judgement | an opinion formed very quickly | Interviewers often make snap judgements in the first minute.
| come across as | give the impression of being | He came across as arrogant, but he was just shy.
| give someone the benefit of the doubt | believe someone without proof | I'll give her the benefit of the doubt — maybe the train was late.
| read someone like a book | understand someone's thoughts easily | My manager can read me like a book.
| take something at face value | accept something as it appears | Don't take his enthusiasm at face value.
| a gut feeling | an instinct you can't fully explain | I had a gut feeling the deal would fall through.
| put on a brave face | pretend to be fine when you aren't | She put on a brave face after the redundancy.
| (be) off-putting | making you dislike something | His constant interrupting was really off-putting.

=== NEW WORDS · 2 OF 2 | Body language
| Expression | Example
|---|
| make / avoid eye contact | He avoided eye contact throughout the interview.
| a firm / limp handshake | A limp handshake can be very off-putting.
| fidget | She kept fidgeting with her pen.
| cross your arms | Crossing your arms may look defensive.
| a forced smile | Her forced smile told me something was wrong.
| raise an eyebrow | The CFO raised an eyebrow at the budget.

=== EXERCISE 1 | Choose the expression
? Choose the best expression.
1. He [came across as/took at face value] rude, but in fact he was just shy. = came across as
2. I had a [gut feeling/snap judgement] that something was wrong, but I couldn't explain it. = gut feeling
3. She smiled through the meeting, but I could tell she was [putting on a brave face/raising an eyebrow]. = putting on a brave face
4. He promised the report would be ready. I'll [give him the benefit of the doubt/read him like a book] this time. = give him the benefit of the doubt
5. Don't take everything a salesperson says [at face value/off-putting]. = at face value
6. The candidate kept [fidgeting/crossing] with his watch strap. = fidgeting

=== GRAMMAR · MODALS OF DEDUCTION | How sure are you?
| How sure? | Present | Past
|---|
| almost certain (yes) | She must be exhausted. | She must have worked all night.
| possible | He might / may / could be stuck in traffic. | He might / may / could have missed the train.
| almost certain (no) | That can't be Tom — he's in Tokyo. | She can't / couldn't have seen the email — she was on leave.
| expectation | The parcel should be here by now. | They should have arrived by now. (but maybe not)
> Continuous forms: He must be working from home today. · She might have been trying to help.
> Not "mustn't" for deduction: He can't have known. (not: He mustn't have known.)

=== EXERCISE 2 | Make a deduction
? Choose the best form.
1. Her phone is going straight to voicemail. She [must be/can't be] on the plane already. = must be
2. He looks shattered. He [must have stayed/can't have stayed] up late. = must have stayed
3. The report is full of mistakes. Anna [can't have checked/must have checked] it — she's usually so careful. = can't have checked
4. I'm not sure why he left early. He [might have had/must have had] a doctor's appointment. = might have had
5. The lights are off. They [can't be/might not be] home — or maybe they're asleep. = might not be
6. She knew about the merger before us. Someone [must have told/can't have told] her. = must have told

=== READING · 1 OF 2 | Seven seconds or less?
> You walk into a meeting room. Before you have said a word, the people around the table have already decided whether you are trustworthy, competent and likeable. Psychologists who study "thin slicing" — our ability to draw conclusions from tiny fragments of behaviour — suggest that these judgements can be formed in a fraction of a second, and that they are surprisingly hard to change.
> In one well-known series of experiments, students watched silent ten-second clips of university lecturers they had never met and rated them on qualities such as warmth and confidence. Their ratings closely matched the end-of-term evaluations given by students who had spent months in those lecturers' classes. The researchers concluded that the strangers must have been picking up on something real: posture, facial expression, the energy of a gesture.

=== READING · 2 OF 2 | Seven seconds or less?
> But a fast judgement is not necessarily an accurate one. The same mechanism that helps us read a room also feeds bias. We tend to rate tall people as more authoritative, attractive people as more intelligent, and people with familiar accents as more credible. A recruiter who decides in the first minute that a candidate "isn't the right fit" may simply have been reacting to a nervous handshake — or to someone who reminded them of an ex-colleague they disliked.
> Some organisations now try to slow these judgements down. Structured interviews, in which every candidate answers the same questions and is scored against the same criteria, consistently predict job performance better than the classic informal chat. "Your gut is a great alarm system," one HR director told us, "but it's a terrible decision-maker."
> So what should you do the next time you meet someone? Notice your first impression — and then treat it as a hypothesis, not a verdict.

=== READING · CHECK | True, false or not given?
? Read the article. Choose the right answer.
1. Thin-slice judgements can form in less than a second. [True/False/Not given] = True
2. Strangers' ratings were very different from long-term students' ratings. [True/False/Not given] = False
3. The lecturers knew they were being filmed for the experiment. [True/False/Not given] = Not given
4. We tend to see taller people as more authoritative. [True/False/Not given] = True
5. Structured interviews predict performance better than informal ones. [True/False/Not given] = True
6. The HR director thinks gut feelings should be ignored completely. [True/False/Not given] = False

=== READING · DISCUSS | Your answers
? Answer in your own words. Then compare with the model answer.
1. Why do the researchers say the strangers "must have been picking up on something real"? = Because their very quick ratings matched the ratings of students who knew the lecturers well, so the strangers were probably noticing real signals such as posture, expressions and gestures.
2. Explain the HR director's metaphor about the gut. = Instinct is useful for warning you that something might be wrong, but it shouldn't make the final decision; you need structured evidence for that.
3. What does the writer mean by "a hypothesis, not a verdict"? = Treat your first impression as an idea to test and possibly change, not as a final judgement.
4. Which kinds of bias from the article do you think are most common in job interviews? = Open answer: for example, rating tall or attractive candidates as more competent, or trusting people with a familiar accent more.

=== EXERCISE 3 | Rewrite with a modal
? Complete the second sentence so it means the same. Use a modal + have.
1. I'm sure she forgot about the meeting. — She ___ about the meeting. = must have forgotten
2. It's impossible that he wrote this — he doesn't speak German. — He ___ this. = can't have written / couldn't have written
3. Perhaps they got lost. — They ___ lost. = might have got / may have got / could have got
4. I expected the delivery yesterday, but it didn't come. — It ___ yesterday. = should have arrived / should have come
5. I'm sure he was joking. — He ___ joking. = must have been

=== SPEAKING · WHAT HAPPENED? | Speculate
Your teacher describes a situation. Speculate about what must, might or can't have happened.
- Your colleague, usually punctual, arrives an hour late, soaking wet and smiling.
- A client who was very enthusiastic last week suddenly stops answering emails.
- You find a bunch of flowers and an unsigned card on your desk.

=== SPEAKING · DEBATE AND STORIES | Over to you
- Debate: "Companies should ban unstructured job interviews." Choose a side; your teacher takes the other side.
- Argue the opposite: if you trust your gut, defend slow, data-driven decisions — and vice versa.
- Tell your own story: a first impression you got completely wrong. What must you have missed?

=== WRAP-UP | 60 seconds
In 60 seconds: describe the impression you want to make in your next important meeting — and three things you'll do to make it.`,
  shortTask: { instructions: "Complete each sentence with a modal of deduction (must / might / can't + have + past participle) or an expression from the class: face value, gut feeling, came across, benefit of the doubt, off-putting.",
    questions: ["The office is empty. Everyone ___ home already. (go)", "She ___ the message — she replied straight away. (read)", "He ___ the email; he was on a plane all day. (not see)", "I had a ___ that the candidate wasn't telling the truth.", "Don't take his promises at ___.", "She ___ as very confident in the interview.", "His habit of checking his phone during meetings is really ___.", "I'll give her the ___ — maybe she didn't get my message."],
    answers: ["must have gone", "must have read", "can't have seen / couldn't have seen", "gut feeling", "face value", "came across", "off-putting", "benefit of the doubt"] },
  longTask: { instructions: "Use at least four modals of deduction (present and past) and five expressions from the class.", writing: "Write an opinion piece for your company newsletter: \"Should we trust our first impressions at work?\" Refer to the research in the article and give an example from your experience.", minWords: 220 },
  speakingTask: { questions: ["Describe a time your first impression of someone was wrong. What must you have missed?", "Look at a photo of people you don't know (any news photo). Speculate: who might they be, and what must have happened just before?"] },
},
/* ---------------------------------------------------------------- 2 */
{
  title: "The power of persuasion",
  topic: "Pitching, convincing and influencing · cleft sentences for emphasis",
  slidesText: `=== The power of persuasion
style: dark
sub: What really convinces people isn't the data. It's the story. How to persuade — and how to put the focus exactly where you want it.

=== TODAY | By the end of this class, you can…
1) use cleft sentences to emphasise the key point: What matters is…, It was … that…
2) use the language of persuasion and influence
3) analyse what makes a pitch convincing
4) deliver a short, persuasive pitch of your own

=== WARM-UP | Let's talk
- Who is the most persuasive person you know? What do they do?
- When did someone last change your mind about something important?
- Are you easy or hard to persuade? Why?

=== NEW WORDS · 1 OF 2 | Persuasion and influence
| Expression | Meaning | Example
|---|
| win someone over | gain someone's support | It took months to win the board over.
| a compelling argument | a very convincing argument | She made a compelling argument for remote work.
| appeal to (emotions / logic) | try to influence through | Good ads appeal to emotions, not logic.
| talk someone into / out of | persuade someone to do / not to do | He talked me into signing up for the marathon.
| a hard sell / a soft sell | aggressive / gentle persuasion | I hate the hard sell — I walk out of the shop.
| get buy-in | get agreement and commitment | We need buy-in from the sales team first.
| bring someone round | make someone change their opinion | Don't worry, I'll bring him round.
| a selling point | a feature that makes something attractive | Its main selling point is the battery life.

=== NEW WORDS · 2 OF 2 | Techniques
| Technique | Example
|---|
| social proof | Over 10,000 companies already use it.
| scarcity | Only three places left at this price.
| reciprocity | Here's a free sample — no obligation.
| authority | Recommended by leading cardiologists.
| a rhetorical question | Who wouldn't want to save two hours a day?
| the rule of three | It's faster, cheaper and safer.

=== EXERCISE 1 | Persuasion vocabulary
? Choose the best expression.
1. Her pitch was so [compelling/hard sell] that investors were queuing up. = compelling
2. My sister [talked me into/won me over] buying a motorbike. I regret it. = talked me into
3. The CEO is sceptical, but I'm sure we can [bring him round/appeal to him]. = bring him round
4. Without [buy-in/a selling point] from staff, the new system will fail. = buy-in
5. The flat's main [selling point/hard sell] is the view over the river. = selling point
6. "Only two left in stock!" is a classic example of [scarcity/reciprocity]. = scarcity

=== GRAMMAR · CLEFT SENTENCES | Putting the focus where you want it
| Structure | Neutral | Emphatic
|---|
| What + clause + is / was | The price worries me. | What worries me is the price.
| It is / was … that / who | Anna found the mistake. | It was Anna who found the mistake.
| All (that) … is / was | I only need ten minutes. | All I need is ten minutes.
| The thing / reason / place … is | I want a clear deadline. | The thing I want is a clear deadline.
| What … do is + infinitive | We redesigned the website. | What we did was (to) redesign the website.
> Use clefts to correct someone: It wasn't the price that put them off — it was the delivery time.
> In speech, stress the focused word: What we NEED is more time.

=== EXERCISE 2 | Build the cleft sentence
? Choose the correct form.
1. [What I'm worried about is/What I'm worried is] the timeline. = What I'm worried about is
2. It was the CFO [who/what] rejected the proposal. = who
3. [All we need/All what we need] is a signature. = All we need
4. What they did [was cancel/was cancelled] the whole project. = was cancel
5. It [wasn't/didn't] the design that failed — it was the marketing. = wasn't
6. The reason I'm calling [is that/is because of] I need your advice. = is that

=== READING · 1 OF 2 | Why facts don't change minds
> For decades, communication experts assumed that people were persuaded by evidence. Give them the facts, the theory went, and they would reach the right conclusion. What decades of research have actually shown is something far less flattering: once we hold a belief, new facts often bounce straight off it.
> One reason is what psychologists call "motivated reasoning". We do not process information like neutral judges; we process it like lawyers defending a client. Evidence that supports our view is accepted quickly. Evidence that challenges it is examined, doubted and, if possible, dismissed. In some studies, presenting people with corrections to a false belief even made them hold that belief more firmly.

=== READING · 2 OF 2 | Why facts don't change minds
> So what does work? Skilled persuaders tend to start not with their own argument but with the other person's values. A manager trying to introduce a four-day week, for instance, will get further with a cost-focused finance director by talking about reduced staff turnover than by talking about wellbeing. It is not the facts that change, but the frame.
> Stories matter too. A single, vivid case — one patient, one customer, one family — is consistently more persuasive than a statistic about thousands. Charities have known this for years: appeals featuring one named child raise more money than those featuring numbers.
> None of this means that evidence is useless. What it means is that evidence needs a way in. And the way in is almost always respect: people are far more willing to change their minds when changing them doesn't feel like losing.

=== READING · CHECK | True, false or not given?
? Read the article. Choose the right answer.
1. Experts used to believe that evidence alone persuades people. [True/False/Not given] = True
2. Motivated reasoning makes us treat all evidence equally. [True/False/Not given] = False
3. Corrections can sometimes make a false belief stronger. [True/False/Not given] = True
4. The four-day week was introduced successfully at the writer's company. [True/False/Not given] = Not given
5. One vivid story usually persuades better than a statistic. [True/False/Not given] = True
6. The writer thinks evidence is useless. [True/False/Not given] = False

=== READING · DISCUSS | Your answers
? Answer in your own words. Then compare with the model answer.
1. What does the comparison "like lawyers defending a client" mean? = We don't judge information neutrally; we look for ways to defend what we already believe and attack what challenges it.
2. Why would talking about staff turnover work better with the finance director? = Because it connects the idea to what the director already cares about, costs, so it fits their values instead of challenging them.
3. Explain the last sentence of the article in your own words. = People change their minds more easily when they don't feel defeated or embarrassed, so a persuader should help them keep their dignity.
4. Why do appeals featuring one named child raise more money than statistics? = Because one vivid, personal story creates an emotional connection, while big numbers feel abstract.

=== EXERCISE 3 | Rewrite for emphasis
? Complete the cleft sentence so it means the same as the first one.
1. The lack of data concerns me. — What ___ the lack of data. = concerns me is
2. Maria closed the deal, not Tom. — It was Maria ___ the deal. = who closed
3. I only want an honest answer. — All ___ an honest answer. = I want is
4. We need more time. — What we ___ more time. = need is
5. They moved the launch to May. — What they ___ the launch to May. = did was move / did was to move

=== SPEAKING · PITCH | Sixty-second pitch
Choose something to "sell" to your teacher: an idea for your company, a city to visit, a book, a habit. Use at least two cleft sentences and two persuasion techniques. Did you win your teacher over?

=== SPEAKING · DEBATE AND STORIES | Over to you
- Debate: "Persuasion techniques in advertising are a form of manipulation." Choose a side; your teacher takes the other side.
- Argue the opposite: defend the hard sell.
- Tell your own story: a time you talked someone into (or out of) something. What exactly convinced them?

=== WRAP-UP | 60 seconds
In 60 seconds: what is it that makes a person persuasive? Use at least three cleft sentences.`,
  shortTask: { instructions: "Complete each sentence with a word or phrase from the class (cleft structures and persuasion vocabulary).",
    questions: ["___ I need is a few more days.", "It was the sales team ___ found the error.", "What worries me ___ the cost.", "She finally ___ me round to her point of view.", "We need ___ from the managers before we start.", "The car's main ___ point is its low fuel consumption.", "Their argument was so ___ that nobody objected.", "He ___ me into buying the extended warranty."],
    answers: ["All", "that / who", "is", "brought", "buy-in", "selling", "compelling", "talked"] },
  longTask: { instructions: "Use at least four cleft sentences and three persuasion techniques from the class.", writing: "Write a persuasive proposal to your manager or board for a change you believe in (a new tool, a new policy, a new way of working). Anticipate objections and answer them.", minWords: 220 },
  speakingTask: { questions: ["Pitch an idea you believe in for 60–90 seconds. Use at least two cleft sentences.", "What is it that makes an advert work on you? Describe one you remember."] },
},
/* ---------------------------------------------------------------- 3 */
{
  title: "Regrets and turning points",
  topic: "Decisions we'd make differently · wish, if only, would rather, mixed conditionals",
  slidesText: `=== Regrets and turning points
style: dark
sub: If I hadn't taken that job, I wouldn't be here now. Talking about choices, regrets and the roads not taken.

=== TODAY | By the end of this class, you can…
1) express regret and wishes: I wish I had…, If only…
2) use mixed conditionals to link the past and the present
3) use would rather and it's (high) time
4) talk about turning points in your life and career

=== WARM-UP | Let's talk
- What's one decision that completely changed your life?
- Do you tend to regret things you did, or things you didn't do?
- If you could give your 20-year-old self one piece of advice, what would it be?

=== NEW WORDS · 1 OF 2 | Decisions and turning points
| Expression | Meaning | Example
|---|
| a turning point | a moment of important change | Moving abroad was a turning point in my career.
| a crossroads | a point where you must choose | I was at a crossroads: stay or start my own business.
| take the plunge | finally do something risky | After years of thinking, she took the plunge and quit.
| a missed opportunity | a chance you didn't take | Not investing then was a missed opportunity.
| with hindsight | understanding it now, afterwards | With hindsight, we expanded too quickly.
| have second thoughts | start to doubt a decision | I'm having second thoughts about the move.
| no turning back | impossible to reverse | Once you sign, there's no turning back.
| a blessing in disguise | something bad that turns out good | Losing that job was a blessing in disguise.

=== NEW WORDS · 2 OF 2 | Feelings about the past
| Adjective / phrase | Example
|---|
| regretful / have regrets | I have no regrets about leaving.
| relieved | I was relieved I hadn't signed the contract.
| nostalgic | I feel nostalgic about my student days.
| torn (between) | I was torn between two job offers.
| make peace with | He has made peace with his decision.

=== EXERCISE 1 | Choose the expression
? Choose the best expression.
1. [With hindsight/No turning back], I should have asked for more money. = With hindsight
2. After ten years in banking, she [took the plunge/had second thoughts] and opened a café. = took the plunge
3. Getting fired was [a blessing in disguise/a missed opportunity] — I found a much better job. = a blessing in disguise
4. I was [torn/relieved] between staying with my team and accepting the promotion. = torn
5. Once the building is demolished, there's [no turning back/a crossroads]. = no turning back
6. I've booked the course, but now I'm [having second thoughts/taking the plunge]. = having second thoughts

=== GRAMMAR · WISHES AND REGRETS | wish, if only, would rather
| Structure | Meaning | Example
|---|
| wish / if only + past simple | present situation you'd like to change | I wish I spoke Spanish. If only I had more time.
| wish / if only + past perfect | regret about the past | I wish I hadn't said that. If only we had left earlier.
| wish + would | annoyance; you want someone else to change | I wish you would stop interrupting.
| would rather + past simple | preference about another person's action | I'd rather you didn't tell anyone.
| it's (high) time + past simple | something should happen now | It's high time we updated the website.

=== GRAMMAR · MIXED CONDITIONALS | Past and present together
| Type | Structure | Example
|---|
| past cause → present result | If + past perfect, would + infinitive | If I hadn't moved to Warsaw, I wouldn't know my wife.
| present state → past result | If + past simple, would have + past participle | If I were more organised, I wouldn't have missed the deadline.
> Compare: If I had studied law, I would have become a lawyer (third conditional: past → past). · If I had studied law, I would be a lawyer now (mixed: past → present).

=== EXERCISE 2 | Wishes and conditionals
? Choose the correct form.
1. I wish I [hadn't sent/didn't send] that email last night. = hadn't sent
2. If only I [had/would have] a bigger flat — we really need the space. = had
3. I wish my neighbours [would turn/turned] the music down. It's 2 a.m.! = would turn
4. If she hadn't taken that course, she [wouldn't be/wouldn't have been] a designer today. = wouldn't be
5. If he were more patient, he [wouldn't have lost/wouldn't lose] his temper yesterday. = wouldn't have lost
6. I'd rather you [didn't mention/don't mention] this to the team yet. = didn't mention

=== READING · 1 OF 2 | The regrets that stay with us
> When researchers ask people what they regret most, a striking pattern emerges. In the short term, people regret actions — the angry email, the bad investment, the thing they shouldn't have said. But looking back over a whole life, the regrets that linger are overwhelmingly about inaction: the course they never took, the person they never called, the business they never started.
> Psychologists offer several explanations. Actions have consequences that we can see and learn from; we apologise, we repair the damage, we tell ourselves a story about what it taught us. Inaction, on the other hand, leaves an open question. If I had taken that job in Berlin, who would I be now? Because the alternative never happened, our imagination is free to make it perfect.

=== READING · 2 OF 2 | The regrets that stay with us
> A large international survey of regrets found that most fall into a handful of categories. People wish they had been bolder, that they had built stronger relationships, that they had been more careful with money and health, and that they had acted in line with their values when it mattered. Interestingly, these categories were remarkably similar across countries and cultures.
> Is regret simply painful, then? Not necessarily. Researchers argue that regret, handled well, is one of our most useful emotions. It points directly at what we value. The trick is to move from "If only…" to "Next time…": to treat a regret not as a verdict on who we are but as information about who we want to become.

=== READING · CHECK | True, false or not given?
? Read the article. Choose the right answer.
1. In the short term, people mostly regret things they did. [True/False/Not given] = True
2. Over a lifetime, regrets about actions are more common than regrets about inaction. [True/False/Not given] = False
3. Regrets about inaction leave an open question. [True/False/Not given] = True
4. The survey found big differences between cultures. [True/False/Not given] = False
5. Most people in the survey were over 60. [True/False/Not given] = Not given
6. The writer thinks regret can be useful. [True/False/Not given] = True

=== READING · DISCUSS | Your answers
? Answer in your own words. Then compare with the model answer.
1. Why do regrets about inaction last longer, according to the article? = Because the alternative never happened, so we can imagine it as perfect, and there's no consequence to learn from or repair.
2. What does it mean to move from "If only…" to "Next time…"? = To stop dwelling on what went wrong and use the regret as a guide for future decisions.
3. Which of the survey's categories of regret do you think is most common in your country? Why? = Open answer: for example, "being bolder", because many people stay in safe jobs they don't enjoy.
4. What does the writer mean by regret being "information about who we want to become"? = A regret shows us what we really value, so we can use it to guide how we act in the future.

=== EXERCISE 3 | Rewrite the sentence
? Complete the second sentence so it means the same.
1. I regret not learning to drive. — I wish I ___ to drive. = had learned / had learnt
2. It's a pity I'm not taller. — I wish I ___ taller. = were / was
3. Please stop leaving your cups on my desk! — I wish you ___ leaving your cups on my desk. = would stop
4. I didn't save money, so I can't buy a flat now. — If I had saved money, I ___ a flat now. = could buy / would be able to buy
5. We should have updated the system long ago. — It's high time we ___ the system. = updated

=== SPEAKING · SLIDING DOORS | What if…?
Think of a turning point in your life. Tell your teacher what happened — then describe the "other you": If I hadn't…, I would be… now. Your teacher asks follow-up questions.

=== SPEAKING · DEBATE AND STORIES | Over to you
- Debate: "It's better to regret something you did than something you didn't do." Choose a side; your teacher takes the other side.
- Argue the opposite: defend the safe, cautious choice.
- Tell your own story: something that seemed like a disaster but turned out to be a blessing in disguise.

=== WRAP-UP | 60 seconds
In 60 seconds: one thing you wish were different now, one thing you wish you had done, and one thing it's high time you did.`,
  shortTask: { instructions: "Write the correct form of the verb in brackets, or a word from the class.",
    questions: ["I wish I ___ more attention in maths at school. (pay)", "If only I ___ my passport — we could go now! (have)", "If I hadn't met Kasia, I ___ in Poland now. (not live)", "I'd rather you ___ me before you came round. (call)", "It's high time we ___ a decision. (make)", "With ___, I should have accepted the offer.", "Losing that client was a blessing in ___.", "After years of hesitating, he finally took the ___."],
    answers: ["had paid", "had", "wouldn't be living / wouldn't live", "called", "made", "hindsight", "disguise", "plunge"] },
  longTask: { instructions: "Use wish / if only, at least two mixed conditionals and five expressions from the class.", writing: "Write a reflective blog post: \"The decision that changed everything.\" Describe a turning point in your life or career, what would be different now if you had chosen otherwise, and what you learned.", minWords: 220 },
  speakingTask: { questions: ["Describe a turning point in your career. If you had made a different choice, how would your life be different now?", "What is one thing you wish were different about your job or your city? What would you change?", "Tell me about a blessing in disguise in your life."] },
},
/* ---------------------------------------------------------------- 4 */
{
  title: "It is said that…",
  topic: "Rumours, reputation and the news · impersonal passives and distancing",
  slidesText: `=== It is said that…
style: dark
sub: The company is rumoured to be in talks. The CEO is believed to have resigned. How to report what you're not sure about.

=== TODAY | By the end of this class, you can…
1) use impersonal passives: It is said that… / He is said to…
2) distance yourself from information you can't confirm
3) talk about reputation, rumours and the news
4) report a story carefully, without claiming more than you know

=== WARM-UP | Let's talk
- Where do you get your news? Do you trust it?
- Have you ever believed a rumour that turned out to be false?
- How quickly does gossip travel in your workplace?

=== NEW WORDS · 1 OF 2 | Rumours and reputation
| Expression | Meaning | Example
|---|
| a rumour is going round | people are saying, without proof | There's a rumour going round that we're moving offices.
| hearsay | information heard from others, not proved | That's just hearsay — there's no evidence.
| a reliable source | a trustworthy origin of information | According to a reliable source, the deal is off.
| unconfirmed reports | news not yet verified | Unconfirmed reports suggest the CEO has resigned.
| damage someone's reputation | make people think badly of them | The scandal damaged the brand's reputation.
| set the record straight | correct a false story | I'd like to set the record straight about the layoffs.
| take something with a pinch of salt | not believe completely | Take online reviews with a pinch of salt.
| spread like wildfire | spread very fast | The news spread like wildfire on social media.

=== NEW WORDS · 2 OF 2 | Distancing words
| Word / phrase | Example
|---|
| allegedly | The manager allegedly ignored the warnings.
| apparently | Apparently, the launch has been postponed.
| supposedly | It's supposedly the best restaurant in town.
| reportedly | The company reportedly lost two million.
| it appears / seems that | It appears that the files were deleted.
| according to | According to the press office, no one was hurt.

=== EXERCISE 1 | Rumours and reputation
? Choose the best word or phrase.
1. Don't believe everything on that forum — take it with a [pinch of salt/reliable source]. = pinch of salt
2. The video [spread like wildfire/set the record straight] — a million views in a day. = spread like wildfire
3. The minister [allegedly/reliably] accepted gifts from the company. = allegedly
4. The CEO gave an interview to [set the record straight/damage her reputation] about the rumours. = set the record straight
5. We can't publish that — it's only [hearsay/a reliable source]. = hearsay
6. [Unconfirmed reports/Apparently reports] say that two people were injured. = Unconfirmed reports

=== GRAMMAR · IMPERSONAL PASSIVES | It is said… / He is said to…
| Structure | Example
|---|
| It + passive + that + clause | It is said that the company is in trouble.
| Subject + passive + to + infinitive (present) | The company is said to be in trouble.
| … + to be + -ing (in progress) | The two firms are believed to be negotiating.
| … + to have + past participle (past) | The CEO is thought to have resigned last week.
| There + passive + to be | There are reported to be over 200 applicants.
> Common verbs: say, believe, think, report, expect, rumour, allege, know, consider, understand.
> "rumour" is only used in the passive: He is rumoured to be leaving. (not: People rumour…)

=== EXERCISE 2 | Choose the right form
? Choose the correct form.
1. The firm is believed [to plan/to be planning] layoffs right now. = to be planning
2. The painting is thought [to have been stolen/to be stolen] in 1990. = to have been stolen
3. [It is said/It says] that the new model will be cheaper. = It is said
4. She is rumoured [to have left/that she left] the company. = to have left
5. There [are expected/is expected] to be delays on the motorway. = are expected
6. The suspect is reported [to have fled/to flee] the country last night. = to have fled

=== READING · 1 OF 2 | The rumour that sank a bank
> On a quiet Tuesday morning, a single message began to circulate in a messaging group for local business owners. A regional bank, it claimed, was about to collapse; customers were advised to withdraw their savings "before it's too late". The message was unsigned. It was later found to have originated from an account that had been created only two days earlier.
> By lunchtime, queues had formed outside three branches. By the evening, the bank was reported to have lost a significant share of its deposits. Journalists who contacted the bank were told that it was "financially sound", but the statement was widely dismissed as exactly what a failing bank would say. Within a week, the regulator had stepped in — not because the bank had been in trouble, but because the rumour itself had created the very crisis it described.

=== READING · 2 OF 2 | The rumour that sank a bank
> Episodes like this are thought to be becoming more common. False claims are believed to travel significantly faster online than accurate ones, largely because they tend to be more surprising and more emotional. Correcting them is notoriously difficult: a denial has to be repeated many times to reach the same audience as the original rumour, and some people take the denial itself as proof that something is being hidden.
> Communications experts advise organisations to respond quickly, to be specific, and — crucially — to avoid repeating the false claim in their headline. "Saying 'We are NOT going bankrupt'," one consultant pointed out, "still puts the word bankrupt in everybody's head."

=== READING · CHECK | True, false or not given?
? Read the article. Choose the right answer.
1. The original message was signed by a bank employee. [True/False/Not given] = False
2. People queued at three branches by lunchtime. [True/False/Not given] = True
3. Journalists believed the bank's statement. [True/False/Not given] = False
4. The bank had serious financial problems before the rumour. [True/False/Not given] = False
5. The person who created the account was later arrested. [True/False/Not given] = Not given
6. Experts advise repeating the false claim in the denial. [True/False/Not given] = False

=== READING · DISCUSS | Your answers
? Answer in your own words. Then compare with the model answer.
1. Why does the writer say the rumour "created the very crisis it described"? = Because the bank was fine at first, but the rumour made so many people withdraw their money that the bank really did get into difficulty.
2. Why are false claims believed to spread faster than true ones? = Because they are usually more surprising and emotional, so people share them more.
3. What is the problem with the headline "We are NOT going bankrupt"? = It repeats the word "bankrupt", so people still connect the organisation with bankruptcy.
4. Why do some people see a denial as proof that something is being hidden? = Because they already distrust the organisation, so they expect it to deny the truth, and the denial seems to confirm their suspicion.

=== EXERCISE 3 | Rewrite the sentence
? Complete the second sentence so it means the same.
1. People say that the hotel is haunted. — The hotel is said ___ haunted. = to be
2. People believe the thieves escaped through the roof. — The thieves are believed ___ through the roof. = to have escaped
3. Experts think that prices are rising. — Prices are thought ___. = to be rising
4. It is reported that the minister resigned yesterday. — The minister is reported ___ yesterday. = to have resigned
5. People expect that there will be a strike. — There is expected ___ a strike. = to be

=== SPEAKING · NEWSROOM | Report it carefully
Your teacher gives you three "unconfirmed" stories. Report each one as a careful journalist would: use impersonal passives and distancing words, and say what you still need to check.

=== SPEAKING · DEBATE AND STORIES | Over to you
- Debate: "Social media platforms should be legally responsible for false information." Choose a side; your teacher takes the other side.
- Argue the opposite: defend gossip at work — what is it good for?
- Tell your own story: a rumour you heard at work or school. Was it true? How did it spread?

=== WRAP-UP | 60 seconds
In 60 seconds: report a piece of news from this week — but you're not completely sure of the facts. Use at least three distancing structures.`,
  shortTask: { instructions: "Complete each sentence with the right form, or a word from the class.",
    questions: ["The company is said ___ financial difficulties at the moment. (have)", "The documents are believed ___ destroyed last year. (be)", "It ___ thought that the meeting will be cancelled.", "The singer is rumoured ___ married in secret last month. (get)", "There are said ___ over 50 people on the waiting list. (be)", "Take what he says with a ___ of salt.", "The news spread like ___ around the office.", "She published a statement to set the ___ straight."],
    answers: ["to be having / to have", "to have been", "is", "to have got / to have gotten", "to be", "pinch", "wildfire", "record"] },
  longTask: { instructions: "Use at least five impersonal passive structures and four distancing words.", writing: "Write a short news article (or a careful internal update for staff) about an event where the facts are not yet confirmed. Make it clear what is known, what is reported and what is still uncertain.", minWords: 220 },
  speakingTask: { questions: ["Report a recent news story using phrases like \"It is said that…\" and \"He is believed to have…\".", "How do you decide whether a piece of news is reliable? Describe your process."] },
},
/* ---------------------------------------------------------------- 5 */
{
  title: "The future of work",
  topic: "Automation, careers and skills · the future continuous and the future perfect",
  slidesText: `=== The future of work
style: dark
sub: By 2035, AI will have changed most jobs. What will you be doing? Careers, skills and planning for a future nobody can predict.

=== TODAY | By the end of this class, you can…
1) use the future continuous: This time next year, I'll be working…
2) use the future perfect: By 2030, I'll have finished…
3) discuss automation, skills and changing careers
4) talk about your own career plans with precision

=== WARM-UP | Let's talk
- Which parts of your job could a machine do today?
- What skill would you like to have learned in five years' time?
- Would you like to work fewer hours for less money?

=== NEW WORDS · 1 OF 2 | Work and careers
| Expression | Meaning | Example
|---|
| automate | make a process work by machine | Most of our invoicing has been automated.
| upskill / reskill | learn new skills / skills for a new job | The company is reskilling its warehouse staff.
| a portfolio career | several part-time jobs or clients at once | She has a portfolio career: teaching, design and consulting.
| the gig economy | work based on short, freelance tasks | Delivery riders are part of the gig economy.
| job security | confidence that you'll keep your job | Freelancers sacrifice job security for freedom.
| become obsolete | stop being useful or needed | Some roles will become obsolete within a decade.
| transferable skills | skills useful in many jobs | Negotiation is a highly transferable skill.
| a career change / switch | moving to a different profession | He made a career switch from law to software.

=== NEW WORDS · 2 OF 2 | Talking about trends
| Expression | Example
|---|
| be on the rise / decline | Remote work is on the rise.
| a shift towards | There's a clear shift towards flexible hours.
| in the long run | In the long run, automation creates jobs.
| it remains to be seen | It remains to be seen whether this will last.
| be here to stay | Hybrid working is here to stay.

=== EXERCISE 1 | Work vocabulary
? Choose the best word or phrase.
1. Typewriter repair has almost [become obsolete/been upskilled]. = become obsolete
2. Communication and problem-solving are [transferable skills/job security] — useful anywhere. = transferable skills
3. The bank is [reskilling/automating] its cashiers to work as financial advisers. = reskilling
4. Freelance designers often have little [job security/portfolio career]. = job security
5. Whether the four-day week will spread [remains to be seen/is on the rise]. = remains to be seen
6. Flexible working is clearly [here to stay/in the long run]. = here to stay

=== GRAMMAR · FUTURE CONTINUOUS AND FUTURE PERFECT | Seeing the future from the inside
| Form | Use | Example
|---|
| will be + -ing | an action in progress at a future time | This time next year, I'll be working in Berlin.
| will be + -ing | a planned or expected event (polite) | Will you be using the car tomorrow?
| will have + past participle | completed before a future time | By June, we'll have launched the new app.
| will have been + -ing | duration up to a future time | In May, I'll have been working here for ten years.
> Typical time phrases: by (the end of) …, by the time …, this time next…, in … years' time.
> After by the time, use the present: By the time you arrive, we'll have finished.

=== EXERCISE 2 | Which future?
? Choose the correct form.
1. Don't call at 8 — I'll [be having/have had] dinner. = be having
2. By 2030, robots [will have replaced/will be replacing] most warehouse jobs. = will have replaced
3. Next month, I [will have been working/will have worked] here for five years. = will have been working
4. By the time you [get/will get] here, the meeting will have finished. = get
5. [Will you be using/Will you have used] the meeting room this afternoon? = Will you be using
6. This time tomorrow, we'll [be flying/have flown] over the Atlantic. = be flying

=== READING · 1 OF 2 | The jobs that don't exist yet
> In 2010, almost nobody had heard of a "social media manager", a "data scientist" or a "user-experience researcher". Today these are established careers with their own degrees and salary surveys. It's a useful reminder that predictions about the future of work tend to focus on the jobs that will disappear, and to underestimate the jobs that will appear.
> That is not to say that change will be painless. Most economists expect that, within the next decade, a large proportion of tasks in office jobs — drafting, summarising, scheduling, basic analysis — will have been automated or at least heavily assisted by software. The question is not so much which jobs will vanish as which parts of each job will. An accountant in 2035 will probably still be called an accountant, but she will be spending far less time on data entry and far more on advising clients.

=== READING · 2 OF 2 | The jobs that don't exist yet
> This shift puts a premium on what are sometimes, misleadingly, called "soft skills": judgement, negotiation, persuasion, the ability to explain complex things simply. These are not soft at all; they are among the hardest things for software to replicate and for people to learn.
> The other big change may be in the shape of careers. The idea of one profession for forty years is already looking old-fashioned. Many people now entering the workforce will have changed careers several times before they retire, and some will be doing several jobs at once. For employers, this means investing in continuous training. For employees, it means accepting that, in one form or another, they will be learning for the rest of their working lives.

=== READING · CHECK | True, false or not given?
? Read the article. Choose the right answer.
1. "Data scientist" was a common job title in 2010. [True/False/Not given] = False
2. Predictions about work usually underestimate new jobs. [True/False/Not given] = True
3. Economists expect whole professions like accountancy to disappear. [True/False/Not given] = False
4. The writer thinks the term "soft skills" is misleading. [True/False/Not given] = True
5. Most companies already invest enough in training. [True/False/Not given] = Not given
6. The writer expects people to keep learning throughout their careers. [True/False/Not given] = True

=== READING · DISCUSS | Your answers
? Answer in your own words. Then compare with the model answer.
1. What does the writer mean by "which parts of each job" will vanish? = Automation will usually take over individual tasks inside a job, not the whole job, so the job changes rather than disappears.
2. Why does the writer say "soft skills" are not soft at all? = Because skills like judgement and persuasion are very difficult to learn and very difficult for software to copy.
3. How does the writer expect the shape of careers to change? = People will change careers several times and some will do several jobs at once, instead of one profession for life.
4. Which tasks in your own job will probably have been automated by 2035? = Open answer: for example, writing routine reports, scheduling meetings or checking invoices.

=== EXERCISE 3 | Complete the predictions
? Write the verb in the future continuous or the future perfect.
1. By 2030, I ___ my MBA. (finish) = will have finished / 'll have finished
2. This time next week, we ___ on a beach in Crete. (lie) = will be lying / 'll be lying
3. By the end of the year, the company ___ 200 new staff. (hire) = will have hired / 'll have hired
4. In October, she ___ here for twenty years. (work) = will have been working / 'll have been working
5. Don't worry, I ___ past the shop anyway, so I can get some milk. (drive) = will be driving / 'll be driving

=== SPEAKING · FUTURE YOU | Ten years from now
Describe a typical working day for you in ten years' time. What will you be doing at 10 a.m.? What will you have achieved by then? Your teacher asks questions.

=== SPEAKING · DEBATE AND STORIES | Over to you
- Debate: "Within twenty years, most people will work a four-day week." Choose a side; your teacher takes the other side.
- Argue the opposite: if you're optimistic about AI, argue that it will destroy more jobs than it creates (and vice versa).
- Tell your own story: a skill you had to learn quickly because your job changed.

=== WRAP-UP | 60 seconds
In 60 seconds: three things you'll have done by the end of next year, and what you'll be doing this time next year.`,
  shortTask: { instructions: "Write the verb in the future continuous or the future perfect, or a word from the class.",
    questions: ["By next summer, we ___ the whole office. (renovate)", "This time on Friday, I ___ to Lisbon. (fly)", "By the time you read this, I ___ the company. (leave)", "In March, they ___ married for 25 years. (be)", "Many manual tasks will be ___ in the next decade.", "Negotiation is a highly ___ skill.", "Hybrid working is here to ___.", "The company is ___ staff whose jobs are disappearing."],
    answers: ["will have renovated", "will be flying", "will have left", "will have been", "automated", "transferable", "stay", "reskilling / retraining"] },
  longTask: { instructions: "Use at least three examples of the future continuous, three of the future perfect, and five expressions from the class.", writing: "Write a report for your manager or HR team: \"How our jobs will have changed by 2035 — and what we should be doing now to prepare.\" Use headings.", minWords: 220 },
  speakingTask: { questions: ["Describe what you think you'll be doing professionally ten years from now. What will you have achieved?", "Which parts of your job do you think will have been automated in ten years? How do you feel about that?"] },
},
/* ---------------------------------------------------------------- 6 */
{
  title: "Leading under pressure",
  topic: "Leadership in a crisis · inversion for emphasis",
  slidesText: `=== Leading under pressure
style: dark
sub: Never before had the team faced such a crisis. Not only did she stay calm — she turned it into an opportunity. Leadership, and how to say things with impact.

=== TODAY | By the end of this class, you can…
1) use inversion for emphasis: Never have I…, Not only did…, Only then…
2) use vocabulary for leadership and crisis management
3) analyse a real-style leadership case
4) give a short, powerful speech

=== WARM-UP | Let's talk
- Think of the best manager you've ever had. What made them good?
- How do you react under pressure: calm, energised or stressed?
- Are leaders born or made?

=== NEW WORDS · 1 OF 2 | Leadership
| Expression | Meaning | Example
|---|
| lead by example | behave the way you want others to | She leads by example — she's always first in.
| take responsibility for | accept that something is your duty or fault | The CEO took full responsibility for the error.
| delegate | give tasks to others | Good managers know how to delegate.
| micromanage | control every small detail | Nobody likes being micromanaged.
| keep a cool head | stay calm in a difficult situation | He kept a cool head when the servers crashed.
| rise to the occasion | perform well when it really matters | The new team leader really rose to the occasion.
| morale | the confidence and mood of a group | Morale was low after the layoffs.
| step up | take more responsibility when needed | When the director fell ill, Ola stepped up.

=== NEW WORDS · 2 OF 2 | Crisis
| Expression | Example
|---|
| damage control | The PR team went into damage control mode.
| contingency plan | Do we have a contingency plan if the supplier fails?
| a wake-up call | The cyber attack was a wake-up call for the whole industry.
| weather the storm | Smaller firms struggled to weather the storm.
| bounce back | The company bounced back within a year.
| in the heat of the moment | In the heat of the moment, he said something he regretted.

=== EXERCISE 1 | Leadership vocabulary
? Choose the best word or phrase.
1. When our manager left suddenly, Piotr [stepped up/micromanaged] and ran the team. = stepped up
2. She never asks us to stay late unless she does too. She [leads by example/delegates]. = leads by example
3. After three rounds of layoffs, [morale/contingency] was at rock bottom. = morale
4. The data leak was a [wake-up call/damage control] for the whole company. = wake-up call
5. Thanks to strong savings, we managed to [weather the storm/rise to the occasion]. = weather the storm
6. He checks every email I send. I hate being [micromanaged/delegated]. = micromanaged

=== GRAMMAR · INVERSION | Formal emphasis
| Negative / limiting adverbial | Example
|---|
| Never (before) / Rarely / Seldom | Never have I seen such commitment. · Rarely do we get a second chance.
| Not only … but (also) | Not only did she save the project, but she also saved the budget.
| No sooner … than / Hardly … when | No sooner had we launched than the complaints began.
| Only then / Only when / Only after | Only when the data arrived did we understand the problem.
| Under no circumstances / At no time | Under no circumstances should you share your password.
| Little | Little did they know that the auditors were on their way.
> After the adverbial, use question order: auxiliary + subject + verb. Past simple needs did: Not only did she…
> Inversion is formal and dramatic. Use it in speeches, reports and storytelling — not in every sentence!

=== EXERCISE 2 | Choose the correct inversion
? Choose the correct form.
1. Never [have I seen/I have seen] such a chaotic meeting. = have I seen
2. Not only [did she find/she found] the error, but she also fixed it. = did she find
3. No sooner had we arrived [than/when] the fire alarm went off. = than
4. Only after the audit [did we realise/we realised] how much was missing. = did we realise
5. Under no circumstances [should you/you should] leave the building. = should you
6. Little [did he know/he knew] that his boss was listening. = did he know

=== READING · 1 OF 2 | Thirty-six hours
> At 4.17 on a Saturday morning, the operations director of a mid-sized logistics company received a phone call that every manager dreads. A ransomware attack had locked every computer in the business. Trucks could not be dispatched, warehouses could not see their orders, and customers — supermarkets that needed fresh food on their shelves by Monday — were already asking questions.
> What happened over the next thirty-six hours is now used as a case study in leadership training. Rather than disappearing into crisis meetings, the director set up in the main warehouse, where everyone could see her. She was brutally honest with staff: "I don't know how long this will take. Here's what I do know." Within two hours, teams were printing orders from old paper backups and dispatching trucks with handwritten route sheets.

=== READING · 2 OF 2 | Thirty-six hours
> Not only did she keep the business moving, but she also refused to hide the problem from customers. Each one received a personal call explaining what had happened and what the company was doing. Several later said that the honesty had strengthened, not damaged, their trust.
> Only later did the full picture emerge. The company had had a contingency plan for exactly this kind of attack, but it had never been tested. "Rarely have I been so grateful for paper," the director joked afterwards. But the lesson she draws is serious: "In a crisis, people don't need a leader who has all the answers. They need one who is visible, who tells the truth, and who makes the next decision."

=== READING · CHECK | True, false or not given?
? Read the article. Choose the right answer.
1. The attack happened during the working week. [True/False/Not given] = False
2. The director stayed in a closed meeting room for most of the crisis. [True/False/Not given] = False
3. Staff used paper backups to keep working. [True/False/Not given] = True
4. Some customers trusted the company more afterwards. [True/False/Not given] = True
5. The company paid the ransom. [True/False/Not given] = Not given
6. The contingency plan had been tested regularly. [True/False/Not given] = False

=== READING · DISCUSS | Your answers
? Answer in your own words. Then compare with the model answer.
1. Why was it important that the director worked in the warehouse? = Because staff could see her, which showed she was involved and in control, and kept morale up.
2. What did the director mean by "Here's what I do know"? = She admitted uncertainty but focused on the facts she was sure of, so people had something solid to act on.
3. Why might honesty have strengthened customers' trust? = Because the customers felt respected and informed instead of deceived, so they believed the company would deal with problems openly.
4. Summarise the director's lesson about leadership in one sentence. = In a crisis, a leader should be visible, tell the truth and keep making decisions, even without all the answers.

=== EXERCISE 3 | Rewrite with inversion
? Complete the second sentence so it means the same.
1. I have never worked with such a talented team. — Never ___ with such a talented team. = have I worked
2. She not only led the project; she also trained the new staff. — Not only ___ the project, but she also trained the new staff. = did she lead
3. We understood the problem only when we saw the data. — Only when we saw the data ___ the problem. = did we understand
4. You must not open this file under any circumstances. — Under no circumstances ___ this file. = must you open / should you open
5. As soon as I sat down, the phone rang. — No sooner ___ down than the phone rang. = had I sat

=== SPEAKING · THE SPEECH | Rally the team
Your company has just lost its biggest client. Give a 60-second speech to the team. Use at least two inversions and three expressions from the class. The group gives feedback: did you sound like a leader?

=== SPEAKING · DEBATE AND STORIES | Over to you
- Debate: "Leaders should always tell their staff the full truth in a crisis." Choose a side; your teacher takes the other side.
- Argue the opposite: defend micromanagement — when is it the right style?
- Tell your own story: a time you or someone you know rose to the occasion.

=== WRAP-UP | 60 seconds
In 60 seconds: describe the best leader you've worked with. Use at least two inversions.`,
  shortTask: { instructions: "Complete each sentence with one or two words (inversions and leadership vocabulary).",
    questions: ["Never ___ I seen such a well-organised event.", "Not only ___ he arrive late, but he also forgot the slides.", "No sooner had she left ___ the client called.", "Only then ___ we realise our mistake.", "Under no ___ should you share customer data.", "The new manager really ___ to the occasion.", "After the layoffs, ___ in the team was very low.", "A good manager knows when to ___ tasks to others."],
    answers: ["have", "did", "than", "did", "circumstances", "rose", "morale", "delegate"] },
  longTask: { instructions: "Use at least four inversions and six expressions from the class.", writing: "Write a case study (or a speech) about a leader — real or from your own experience — who handled a crisis well or badly. What did they do, and what can we learn?", minWords: 220 },
  speakingTask: { questions: ["Describe a crisis you have experienced at work or in life. How did the people in charge handle it?", "Give a short motivational speech to a team after a difficult quarter. Use at least two inversions."] },
},
/* ---------------------------------------------------------------- 7 */
{
  title: "The art of negotiation",
  topic: "Diplomatic language · hedging, softening and making proposals",
  slidesText: `=== The art of negotiation
style: dark
sub: "That's too expensive" becomes "We were hoping for something a little more competitive." How to disagree, propose and get a deal — diplomatically.

=== TODAY | By the end of this class, you can…
1) soften direct statements with hedging language
2) make proposals and conditional offers
3) use the vocabulary of negotiation
4) negotiate a deal in English and keep the relationship strong

=== WARM-UP | Let's talk
- What was the last thing you negotiated — at work or in life?
- Are you comfortable asking for more money?
- In your culture, is it rude to say "no" directly?

=== NEW WORDS · 1 OF 2 | Negotiation
| Expression | Meaning | Example
|---|
| a win-win (situation) | good for both sides | We're looking for a win-win solution.
| meet someone halfway | compromise equally | If you can meet us halfway on price, we'll sign today.
| a sticking point | an issue that blocks agreement | Delivery dates remain the main sticking point.
| a deal-breaker | something that makes you refuse the deal | The exclusivity clause is a deal-breaker for us.
| make a concession | give up something to reach agreement | We're prepared to make a concession on volume.
| bottom line | the minimum you will accept | Our bottom line is 12% — we can't go lower.
| strike a deal | reach an agreement | We finally struck a deal at midnight.
| leverage | power to influence the other side | As the only supplier, they have a lot of leverage.

=== NEW WORDS · 2 OF 2 | Diplomatic phrases
| Direct | Diplomatic
|---|
| That's too expensive. | That's a little more than we were expecting to pay.
| We can't do that. | I'm afraid that might be difficult for us.
| You're wrong. | I'm not sure I entirely agree with that.
| We want a discount. | Would you be able to look at the price again?
| No. | I don't think we're quite there yet.
| That's a bad idea. | I wonder if that's the best approach.

=== EXERCISE 1 | Negotiation vocabulary
? Choose the best word or phrase.
1. Price isn't a problem, but payment terms are the main [sticking point/win-win]. = sticking point
2. We can't accept a five-year contract. That's a [deal-breaker/concession]. = deal-breaker
3. If you lower the price by 5%, we'll [meet you halfway/strike leverage] and order more. = meet you halfway
4. After six hours of talks, they finally [struck a deal/made a bottom line]. = struck a deal
5. They're the only supplier in Europe, so they have a lot of [leverage/concession]. = leverage
6. We're willing to [make a concession/meet a deal-breaker] on the delivery date. = make a concession

=== GRAMMAR · HEDGING AND SOFTENING | Saying less to achieve more
| Technique | Example
|---|
| past forms for distance | We were wondering if… · I was hoping we could…
| modals: might, could, would | That might be a problem. · Would you consider…?
| softeners: slightly, a little, quite, a bit | It's slightly above our budget.
| not + positive adjective | That's not ideal. · I'm not entirely convinced.
| introductory phrases | I'm afraid… · To be honest… · With respect…
| questions instead of statements | Wouldn't it make sense to…? · Could we look at…?
> Conditional proposals: If you could …, we would … · Provided that…, we'd be happy to… · We'd be prepared to … on condition that …

=== EXERCISE 2 | Choose the more diplomatic version
? Choose the more diplomatic option.
1. [We were hoping for a lower price./Your price is too high.] = We were hoping for a lower price.
2. [That won't work./I'm not sure that would work for us.] = I'm not sure that would work for us.
3. [Would you consider a longer contract?/Give us a longer contract.] = Would you consider a longer contract?
4. [The deadline is slightly ambitious./The deadline is impossible.] = The deadline is slightly ambitious.
5. [I'm afraid we can't agree to that./We refuse.] = I'm afraid we can't agree to that.
6. [Wouldn't it make sense to wait?/We must wait.] = Wouldn't it make sense to wait?

=== READING · 1 OF 2 | Separate the people from the problem
> Most people imagine negotiation as a contest: two sides, each trying to get as much as possible while giving away as little as possible. Experts call this "positional bargaining", and it has a predictable result. Each side digs in, concessions feel like defeats, and even when a deal is reached, the relationship is often damaged.
> An influential alternative, developed by negotiation researchers in the 1980s and now taught in business schools around the world, starts from a different place. Instead of arguing about positions ("I want 20%"), negotiators are encouraged to explore interests ("Why do you want 20%? What are you worried about?"). Two companies arguing about price might discover that what the supplier really needs is a predictable order volume, and what the buyer really needs is flexibility in delivery dates. Once these interests are on the table, creative solutions become possible.

=== READING · 2 OF 2 | Separate the people from the problem
> Language plays a crucial role. Diplomatic phrasing — "I wonder if there's another way to look at this" rather than "You're wrong" — is not about being weak. It keeps the other side listening. Negotiators who feel attacked stop thinking creatively and start defending themselves.
> The most skilled negotiators also know their BATNA — their "best alternative to a negotiated agreement". If you know exactly what you'll do if the talks fail, you can walk away calmly from a bad deal. Paradoxically, it is often the person who is most ready to leave the table who gets the best result.

=== READING · CHECK | True, false or not given?
? Read the article. Choose the right answer.
1. Positional bargaining often damages relationships. [True/False/Not given] = True
2. The interest-based approach was developed in the 1980s. [True/False/Not given] = True
3. The article recommends asking why the other side wants something. [True/False/Not given] = True
4. Diplomatic language is a sign of weakness. [True/False/Not given] = False
5. Most negotiators know their BATNA. [True/False/Not given] = Not given
6. Being ready to walk away can improve your result. [True/False/Not given] = True

=== READING · DISCUSS | Your answers
? Answer in your own words. Then compare with the model answer.
1. What is the difference between a position and an interest? = A position is what you say you want; an interest is the underlying reason or need behind it.
2. How could the supplier and buyer in the example both win? = The buyer could commit to a regular volume and the supplier could offer flexible delivery, so both get what they really need.
3. Why do people stop thinking creatively when they feel attacked? = Because they focus on defending themselves and their position instead of looking for solutions.
4. Why does knowing your BATNA make you a stronger negotiator? = Because you know what you'll do if there's no deal, so you don't feel pressure to accept a bad offer.

=== EXERCISE 3 | Make it diplomatic
? Complete the diplomatic version with one or two words.
1. Your offer is too low. — Your offer is a little lower than we were ___. = expecting / hoping for
2. We want you to reduce the price. — We were ___ if you could reduce the price. = wondering
3. That's a bad idea. — I'm not ___ that's the best approach. = sure
4. Lower the price and we'll sign. — ___ you could lower the price, we would be happy to sign. = If / Provided that
5. We can't accept this. — I'm ___ we can't accept this. = afraid

=== SPEAKING · ROLE-PLAY | Strike a deal
- Your teacher is a supplier of office furniture, with a secret bottom line.
- You are a buyer for a growing company. You want 15% off, payment in 60 days, and fast delivery.
- Find out what your teacher really needs, make conditional offers and try to reach a win-win deal. Stay diplomatic! Then swap roles.

=== SPEAKING · DEBATE AND STORIES | Over to you
- Debate: "Being diplomatic in negotiations just wastes time — say what you mean." Choose a side; your teacher takes the other side.
- Argue the opposite: defend hard, positional bargaining.
- Tell your own story: your best (or worst) negotiation — for a salary, a flat, a car or a contract.

=== WRAP-UP | 60 seconds
In 60 seconds: turn five very direct sentences from your teacher into diplomatic ones.`,
  shortTask: { instructions: "Complete each sentence with one word from the class.",
    questions: ["The payment terms are the main ___ point.", "If you can meet us ___ on price, we'll sign today.", "An exclusivity clause would be a deal-___ for us.", "We were ___ if you could deliver earlier.", "I'm ___ that won't be possible this month.", "We'd be prepared to order more, ___ that you lower the price.", "Our ___ line is 8% — we can't go any lower.", "Let's look for a ___-win solution."],
    answers: ["sticking", "halfway", "breaker", "wondering", "afraid", "provided / providing", "bottom", "win"] },
  longTask: { instructions: "Use at least six hedging or softening phrases and two conditional proposals.", writing: "Write an email to a supplier or client who has made an offer you can't accept. Thank them, explain your concerns diplomatically and make a counter-proposal.", minWords: 200 },
  speakingTask: { questions: ["Your landlord wants to raise your rent by 15%. Leave a voice message proposing a compromise, diplomatically.", "Describe a negotiation you were part of. What were the sticking points, and how was it resolved?"] },
},
/* ---------------------------------------------------------------- 8 */
{
  title: "Cities of tomorrow",
  topic: "Urban life, housing and transport · participle clauses",
  slidesText: `=== Cities of tomorrow
style: dark
sub: Built for cars, our cities are being redesigned for people. Having seen the results, many residents want more. Urban life — and how to write concisely.

=== TODAY | By the end of this class, you can…
1) use participle clauses to make your writing concise: Built in 1900…, Having finished…
2) talk about housing, transport and urban planning
3) discuss ideas like the "15-minute city"
4) propose improvements for your own city

=== WARM-UP | Let's talk
- What's the best and worst thing about the city or town where you live?
- How long does it take you to get to work? How do you travel?
- If you could change one thing in your city tomorrow, what would it be?

=== NEW WORDS · 1 OF 2 | Urban life
| Expression | Meaning | Example
|---|
| urban sprawl | uncontrolled spread of a city into the countryside | Urban sprawl has swallowed the old villages.
| gentrification | richer people moving in and changing an area | Gentrification has pushed rents up in the old town.
| affordable housing | homes that people on average incomes can pay for | There's a desperate shortage of affordable housing.
| green spaces | parks and areas of nature | The city has invested heavily in green spaces.
| pedestrianise | close a street to traffic | The main square was pedestrianised in 2019.
| a commuter town | a town where people live but don't work | It's a commuter town — empty during the day.
| infrastructure | basic systems: roads, pipes, transport | The infrastructure can't cope with the population.
| a congestion charge | a fee for driving into the centre | London introduced a congestion charge in 2003.

=== NEW WORDS · 2 OF 2 | Describing change
| Verb | Example
|---|
| regenerate | The old docks have been regenerated.
| revitalise | New cafés have revitalised the area.
| overcrowded | The trams are overcrowded at rush hour.
| run-down | It used to be a run-down industrial district.
| thriving | Today it's a thriving neighbourhood.
| car-dependent | Suburbs are often completely car-dependent.

=== EXERCISE 1 | Urban vocabulary
? Choose the best word or phrase.
1. When artists and cafés moved in, rents rose — a classic case of [gentrification/urban sprawl]. = gentrification
2. Young people can't afford to live here. We need more [affordable housing/infrastructure]. = affordable housing
3. The old shipyards have been [regenerated/overcrowded] into flats and offices. = regenerated
4. Since the street was [pedestrianised/car-dependent], shops have more customers. = pedestrianised
5. Without a car you can't do anything in the suburbs — they're totally [car-dependent/thriving]. = car-dependent
6. Twenty years ago this area was [run-down/revitalised]; now it's full of start-ups. = run-down

=== GRAMMAR · PARTICIPLE CLAUSES | Saying more with fewer words
| Type | Full version | Participle clause
|---|
| present participle (active, same time) | As she walked home, she noticed the new park. | Walking home, she noticed the new park.
| past participle (passive) | The bridge, which was built in 1890, is closed. | Built in 1890, the bridge is now closed.
| perfect participle (one action before another) | After we had seen the plans, we objected. | Having seen the plans, we objected.
| reason | Because he lives in the centre, he doesn't need a car. | Living in the centre, he doesn't need a car.
| reduced relative | People who live near the airport complain about noise. | People living near the airport complain about noise.
> The subject of both clauses must be the same! Not: Walking home, the park looked beautiful. (The park wasn't walking.)

=== EXERCISE 2 | Choose the participle clause
? Choose the correct form.
1. [Designed/Designing] by a famous architect, the library attracts many tourists. = Designed
2. [Having lived/Lived] in Tokyo for years, she found Warsaw very quiet. = Having lived
3. Residents [living/lived] near the motorway are demanding noise barriers. = living
4. [Not knowing/Not known] the city, we took a taxi. = Not knowing
5. The new tram line, [opened/opening] last year, has cut journey times by half. = opened
6. [Having finished/Finishing] the survey, the council published its plan. = Having finished

=== READING · 1 OF 2 | The 15-minute city
> Imagine being able to reach everything you need — your workplace, a school, a doctor, a supermarket, a park — within a fifteen-minute walk or bike ride from home. That is the idea behind the "15-minute city", a concept popularised by a French-Colombian urbanist and adopted, in various forms, by cities from Paris to Melbourne.
> Supporters point to a long list of benefits. Freed from long commutes, residents gain hours every week. Streets designed for walking and cycling are quieter, safer and less polluted. Local shops, relying on people who live nearby rather than drivers passing through, often do better. And, having more reasons to be out on the street, neighbours tend to know each other.

=== READING · 2 OF 2 | The 15-minute city
> The idea has also generated fierce opposition. Some critics worry that it will be used as an excuse to restrict car use, particularly for people living on the edge of cities, where public transport is poor. Others argue that it ignores the realities of the job market: few people can choose a job simply because it is close to home. And in some cities, plans to introduce traffic filters were met with protests, fuelled partly by online claims that residents would be "locked in" their districts — claims that planners strongly deny.
> Perhaps the most serious concern is gentrification. Neighbourhoods transformed into attractive, walkable "villages" often become more expensive, pushing out the very people the changes were meant to help. Having learned from early projects, some cities now combine street improvements with protections for tenants and new affordable housing. Whether the 15-minute city becomes a model for the century or a passing trend may depend on exactly this balance.

=== READING · CHECK | True, false or not given?
? Read the article. Choose the right answer.
1. The 15-minute city was invented in Melbourne. [True/False/Not given] = False
2. Supporters say local shops can benefit. [True/False/Not given] = True
3. Critics say it may disadvantage people on the edge of cities. [True/False/Not given] = True
4. Planners agree that residents will be "locked in". [True/False/Not given] = False
5. Paris has completely banned cars from the centre. [True/False/Not given] = Not given
6. Some cities now combine street improvements with tenant protections. [True/False/Not given] = True

=== READING · DISCUSS | Your answers
? Answer in your own words. Then compare with the model answer.
1. Why might local shops do better in a 15-minute city? = Because more people walk past and shop locally instead of driving to big shopping centres.
2. What is the job-market argument against the idea? = Most people can't choose a job just because it's near home, so they still have to travel.
3. Why is gentrification described as "the most serious concern"? = Because the improvements can make an area so expensive that the people it was meant to help have to move out.
4. Would a 15-minute city work where you live? Why or why not? = Open answer: for example, yes in the centre where everything is close, but not in suburbs without shops or public transport.

=== EXERCISE 3 | Rewrite with a participle clause
? Complete the sentence with a participle clause.
1. The station was opened in 1902. It is the oldest in the city. — ___ in 1902, the station is the oldest in the city. = Opened
2. After she had read the report, she called the mayor. — ___ the report, she called the mayor. = Having read
3. Because I work from home, I rarely use the metro. — ___ from home, I rarely use the metro. = Working
4. Cars that are parked here will be removed. — Cars ___ here will be removed. = parked
5. People who live in the suburbs often spend hours commuting. — People ___ in the suburbs often spend hours commuting. = living

=== SPEAKING · CITY PLANNERS | Redesign a district
Choose a district you know. Present a plan to make it better: transport, housing, green spaces. Use at least three participle clauses. Your teacher is a resident and asks difficult questions.

=== SPEAKING · DEBATE AND STORIES | Over to you
- Debate: "City centres should be completely car-free." Choose a side; your teacher takes the other side.
- Argue the opposite: defend urban sprawl and big suburban houses.
- Tell your own story: how has your neighbourhood changed in the last ten years?

=== WRAP-UP | 60 seconds
In 60 seconds: describe your ideal neighbourhood. Use at least two participle clauses.`,
  shortTask: { instructions: "Complete each sentence with a participle (present, past or perfect) or a word from the class.",
    questions: ["___ in the 1970s, the building needs a lot of repairs. (build)", "___ the plans, the residents organised a protest. (see — before)", "People ___ near the airport complain about the noise. (live)", "There is a serious shortage of ___ housing in the capital.", "Rising rents caused by ___ are pushing locals out.", "The main square was ___ and is now full of cafés.", "Without a car, life in the suburbs is hard — they're very car-___.", "The old factory district has been completely ___. (regenerate)"],
    answers: ["Built", "Having seen", "living", "affordable", "gentrification", "pedestrianised / pedestrianized", "dependent", "regenerated"] },
  longTask: { instructions: "Use at least five participle clauses and six expressions from the class.", writing: "Write a proposal to your city council: one change that would make your city better to live in. Describe the problem, your solution, the benefits and the possible objections.", minWords: 220 },
  speakingTask: { questions: ["Describe how the area where you live has changed in recent years. Is it better or worse?", "Would you support making your city centre car-free? Give reasons for and against."] },
},
/* ---------------------------------------------------------------- 9 */
{
  title: "The attention economy",
  topic: "Media, platforms and persuasion · reporting verbs and their patterns",
  slidesText: `=== The attention economy
style: dark
sub: Experts warn that our attention is being sold. Platforms deny manipulating us. Who's right? Media, tech — and reporting exactly what people said.

=== TODAY | By the end of this class, you can…
1) use reporting verbs with the right pattern: urge someone to…, deny -ing, accuse someone of…
2) talk about media, technology and attention
3) summarise and evaluate an argument
4) discuss your own digital habits honestly

=== WARM-UP | Let's talk
- How many hours a day do you spend looking at a screen?
- What's the first thing you do in the morning? And the last thing at night?
- Have you ever tried a "digital detox"? How did it go?

=== NEW WORDS · 1 OF 2 | Media and attention
| Expression | Meaning | Example
|---|
| attention span | how long you can concentrate | Our attention spans are said to be getting shorter.
| clickbait | headlines designed only to get clicks | I'm tired of clickbait — the articles never deliver.
| doomscrolling | endlessly reading bad news online | I spent an hour doomscrolling before bed.
| an echo chamber | a space where you only hear opinions like yours | Social media can become an echo chamber.
| go viral | spread very quickly online | Her post went viral overnight.
| the algorithm | the system deciding what you see | The algorithm seems to know me better than I do.
| be hooked on | be addicted to | My teenage son is hooked on short videos.
| switch off | stop paying attention / relax | I find it hard to switch off from work emails.

=== NEW WORDS · 2 OF 2 | Business models
| Expression | Example
|---|
| ad revenue | The platform makes most of its money from ad revenue.
| user engagement | The aim is to maximise user engagement.
| a subscription model | Newspapers are moving to a subscription model.
| targeted ads | Targeted ads use your browsing history.
| screen time | Parents want tools to limit screen time.

=== EXERCISE 1 | Media vocabulary
? Choose the best word or phrase.
1. "You won't BELIEVE what happened next!" is a typical [clickbait/echo chamber] headline. = clickbait
2. I only follow people who agree with me — I live in an [echo chamber/attention span]. = echo chamber
3. After the earthquake, I spent hours [doomscrolling/going viral]. = doomscrolling
4. The video of the dancing grandmother [went viral/switched off] in two days. = went viral
5. Platforms earn money from [ad revenue/screen time]. = ad revenue
6. On holiday I find it hard to [switch off/be hooked on] completely. = switch off

=== GRAMMAR · REPORTING VERBS | Pattern matters
| Pattern | Verbs | Example
|---|
| verb + to-infinitive | agree, refuse, offer, promise, threaten, claim | The company refused to comment.
| verb + object + to-infinitive | urge, warn, advise, encourage, persuade, remind | Experts urged parents to limit screen time.
| verb + -ing | deny, admit, suggest, recommend | The CEO denied misleading investors.
| verb + preposition + -ing | apologise for, insist on, object to | She apologised for being late.
| verb + object + preposition + -ing | accuse someone of, blame someone for, congratulate someone on | Critics accused the platform of spreading lies.
| verb + that | admit, claim, explain, insist, point out | He pointed out that the data was old.
> suggest + -ing or that: She suggested taking a break / that we take a break. (not: suggested us to take)

=== EXERCISE 2 | Choose the pattern
? Choose the correct form.
1. The minister denied [taking/to take] the money. = taking
2. Doctors urge parents [to limit/limiting] their children's screen time. = to limit
3. The journalist accused the company [of hiding/to hide] the data. = of hiding
4. She suggested [that we take/us to take] a break. = that we take
5. The firm refused [to comment/commenting] on the report. = to comment
6. He apologised [for deleting/to delete] the file. = for deleting

=== READING · 1 OF 2 | Who is the product?
> There is a saying in the technology industry: "If you're not paying for the product, you are the product." Free apps and platforms, critics argue, make their money not by serving users but by selling their attention to advertisers. The longer we scroll, the more ads we see — and the more data is collected about us.
> Former employees of large tech companies have accused their ex-employers of designing products to be deliberately addictive. Features such as infinite scrolling, autoplay and unpredictable notifications, they claim, borrow techniques from gambling machines: the uncertainty of what comes next keeps us pulling the lever. One former designer admitted having helped to build features that he would not let his own children use.

=== READING · 2 OF 2 | Who is the product?
> The companies tend to deny deliberately exploiting their users. They point out that they have introduced tools to track screen time, reminders to take a break and options to turn off notifications. They also insist that people find real value in staying connected with friends, discovering new ideas and building businesses online — all of which is true.
> Researchers, meanwhile, warn us not to oversimplify. The evidence on whether screens damage attention spans or mental health is mixed, and often depends on what people are doing rather than how long they do it. Video-calling a grandparent is not the same as doomscrolling at 2 a.m. Several experts have recommended focusing less on the number of hours and more on a simple question: after using an app, do you feel better or worse?

=== READING · CHECK | True, false or not given?
? Read the article. Choose the right answer.
1. Critics say free platforms sell users' attention to advertisers. [True/False/Not given] = True
2. A former designer admitted building features he wouldn't let his children use. [True/False/Not given] = True
3. The companies admit that they deliberately exploit users. [True/False/Not given] = False
4. The evidence on screens and mental health is clear. [True/False/Not given] = False
5. Most users have turned off their notifications. [True/False/Not given] = Not given
6. Experts recommend thinking about how an app makes you feel. [True/False/Not given] = True

=== READING · DISCUSS | Your answers
? Answer in your own words. Then compare with the model answer.
1. Explain the saying "If you're not paying for the product, you are the product." = Free services make money by selling users' attention and data to advertisers, so the users themselves are what is being sold.
2. How are some app features similar to gambling machines? = They create uncertainty about what comes next, like a slot machine, which makes people keep scrolling or checking.
3. Why do researchers warn against oversimplifying? = Because the effect of screens depends on what people do with them, not just how long, and the evidence is mixed.
4. After using your most-used app, do you usually feel better or worse? Why? = Open answer: for example, better after messaging friends, worse after scrolling the news late at night.

=== EXERCISE 3 | Report it
? Complete the reported version with the right verb pattern.
1. "I didn't share your data." — The company denied ___ our data. = sharing
2. "You should delete the app." — My friend advised me ___ the app. = to delete
3. "You spread false information!" — They accused him ___ false information. = of spreading
4. "Sorry I didn't reply sooner." — She apologised ___ sooner. = for not replying
5. "We won't pay the fine." — The platform refused ___ the fine. = to pay

=== SPEAKING · PRESS CONFERENCE | Report back
Your teacher is a tech CEO; you are a journalist. Ask tough questions. Afterwards, report what was said using at least four reporting verbs. Then swap: you are the CEO.

=== SPEAKING · DEBATE AND STORIES | Over to you
- Debate: "Social media should be banned for children under 16." Choose a side; your teacher takes the other side.
- Argue the opposite: defend the algorithm — what good does it do?
- Tell your own story: a time you were hooked on an app, a game or a series. How did you stop?

=== WRAP-UP | 60 seconds
In 60 seconds: report a recent argument or discussion you had, using at least four different reporting verbs.`,
  shortTask: { instructions: "Complete each sentence with the right form of the verb in brackets, or a word from the class.",
    questions: ["He denied ___ the confidential report. (leak)", "The doctor urged me ___ more exercise. (take)", "They accused the company of ___ customers. (mislead)", "She suggested ___ the meeting until Monday. (postpone)", "The CEO refused ___ the journalists' questions. (answer)", "Her video went ___ and got two million views.", "I only follow people like me — it's a real echo ___.", "Before bed I spend too long ___ the news. (scroll)"],
    answers: ["leaking", "to take", "misleading", "postponing", "to answer", "viral", "chamber", "scrolling / doomscrolling"] },
  longTask: { instructions: "Use at least six different reporting verbs with the correct patterns, and five expressions from the class.", writing: "Write a balanced article: \"Are tech platforms responsible for our screen addiction?\" Report the views of critics, companies and researchers, then give your own conclusion.", minWords: 220 },
  speakingTask: { questions: ["Summarise a debate you've read or heard recently. Use reporting verbs like claim, deny, urge and point out.", "Describe your relationship with your phone. What would you like to change?"] },
},
/* ---------------------------------------------------------------- 10 */
{
  title: "Risk and reward",
  topic: "Entrepreneurship, investing and calculated risk · alternatives to if",
  slidesText: `=== Risk and reward
style: dark
sub: Provided that the market grows, we'll double our revenue. Supposing it doesn't? Talking about risk, money and big decisions.

=== TODAY | By the end of this class, you can…
1) use alternatives to if: provided that, as long as, unless, supposing, otherwise, but for
2) talk about business, investment and risk
3) evaluate a business idea and its risks
4) argue for or against a risky decision

=== WARM-UP | Let's talk
- Would you describe yourself as a risk-taker?
- Have you ever thought about starting your own business?
- What's the riskiest decision you've ever made?

=== NEW WORDS · 1 OF 2 | Risk and business
| Expression | Meaning | Example
|---|
| a calculated risk | a risk taken after careful thought | Opening a second shop was a calculated risk.
| a start-up | a new, small company | She left her job to launch a start-up.
| break even | make neither profit nor loss | We expect to break even in the second year.
| go bust / go under | fail financially | Half of new restaurants go bust in two years.
| venture capital | money invested in new companies | They raised two million in venture capital.
| a safe bet | something likely to succeed | Property used to be seen as a safe bet.
| hedge your bets | reduce risk by having several options | I'm hedging my bets — I've applied to five companies.
| pay off | be successful in the end | All those late nights finally paid off.

=== NEW WORDS · 2 OF 2 | Money talk
| Expression | Example
|---|
| a return on investment (ROI) | The ROI on the new software is excellent.
| cash flow | Many small firms fail because of cash-flow problems.
| a cushion / a safety net | Have six months' salary as a safety net.
| cut your losses | It's time to cut our losses and close the branch.
| the stakes are high | With so many jobs involved, the stakes are high.

=== EXERCISE 1 | Risk vocabulary
? Choose the best word or phrase.
1. The investment was risky, but it [paid off/went bust] — we tripled our money. = paid off
2. We're not making a profit yet, but we should [break even/go under] by June. = break even
3. Don't put all your savings in one company. [Hedge your bets/Break even]. = Hedge your bets
4. The project kept losing money, so we decided to [cut our losses/pay off]. = cut our losses
5. Many small businesses fail because of poor [cash flow/safe bet]. = cash flow
6. Hiring her wasn't a gamble — it was a [calculated risk/venture capital]. = calculated risk

=== GRAMMAR · ALTERNATIVES TO IF | Precise conditions
| Expression | Meaning | Example
|---|
| provided / providing (that), as long as | only if (a strong condition) | You can invest, provided that you understand the risks.
| unless | if … not | We'll go bust unless sales improve.
| supposing / suppose, what if | imagine that | Supposing the bank says no, what's plan B?
| otherwise | if not (this), then | We need funding; otherwise we'll have to close.
| in case | as a precaution | Keep some cash in case the card doesn't work.
| but for / if it weren't for / if it hadn't been for | without | But for her loan, we would have closed.
| should + subject (formal inversion) | if, by chance | Should you need more information, please call.
> unless is not used for "if not" when the condition is impossible or a regret: If I hadn't met her… (not: Unless I had met her…).
> in case ≠ if: Take an umbrella in case it rains (before, as a precaution) vs Take an umbrella if it rains.

=== EXERCISE 2 | Choose the right expression
? Choose the best option.
1. We'll invest, [provided that/unless] the numbers look good. = provided that
2. [Unless/Provided] we cut costs, we'll be in trouble by spring. = Unless
3. [Supposing/Otherwise] the investors pull out — what then? = Supposing
4. Bring your laptop [in case/unless] the projector doesn't work. = in case
5. We need a new supplier; [otherwise/as long as] production will stop. = otherwise
6. [But for/Unless] my parents' help, I couldn't have started the business. = But for

=== READING · 1 OF 2 | The myth of the reckless founder
> Popular culture loves the image of the entrepreneur as a gambler: the college dropout who bets everything on a crazy idea and wins. The reality, according to a number of studies, is rather less dramatic. Many successful founders turn out to have been surprisingly cautious.
> In one well-known study of people who started businesses, those who kept their day jobs while launching their companies were significantly less likely to fail than those who quit to go full-time. Far from being a sign of weak commitment, hedging their bets seems to have given them the time and security to make better decisions. Some of the most famous companies of recent decades were started as side projects.

=== READING · 2 OF 2 | The myth of the reckless founder
> That's not to say that successful entrepreneurs avoid risk. Rather, they tend to separate risks into those they can control and those they can't, and to take big risks in one area only provided that they can limit them elsewhere. A founder might take a huge gamble on an untested product, for example, while keeping costs extremely low and living on savings.
> Psychologists also point out the role of "survivorship bias". We hear endless stories about the dropout who became a billionaire; we rarely hear about the thousands who made the same bet and lost everything. Supposing you only studied lottery winners, you might conclude that buying tickets was an excellent investment.
> The lesson? Risk-taking matters, but so does knowing exactly how much you can afford to lose.

=== READING · CHECK | True, false or not given?
? Read the article. Choose the right answer.
1. Studies show most successful founders were reckless gamblers. [True/False/Not given] = False
2. Founders who kept their day jobs were less likely to fail. [True/False/Not given] = True
3. Keeping a day job is a sign of weak commitment, according to the article. [True/False/Not given] = False
4. Successful entrepreneurs often limit risk in one area to take risks in another. [True/False/Not given] = True
5. Most famous companies were started by college dropouts. [True/False/Not given] = Not given
6. Survivorship bias means we mostly hear about the winners. [True/False/Not given] = True

=== READING · DISCUSS | Your answers
? Answer in your own words. Then compare with the model answer.
1. Why might keeping a day job help a new business? = It gives the founder money and security, so they don't make desperate decisions and can take time to test the idea.
2. Explain "survivorship bias" with your own example. = We only notice the success stories, not the failures; for example, we hear about the band that became famous but not the thousands that didn't.
3. What does the lottery example show? = That if you only look at the winners, you get a completely wrong idea of the real risk.
4. Would you rather start a business on the side or go all in? Why? = Open answer: for example, on the side, because I have a mortgage and need a stable income.

=== EXERCISE 3 | Rewrite the condition
? Complete the second sentence so it means the same.
1. If we don't get funding, we'll close. — ___ we get funding, we'll close. = Unless
2. You can borrow the car, but only if you return it by six. — You can borrow the car ___ you return it by six. = provided that / providing / as long as
3. Without her advice, I would have lost everything. — ___ her advice, I would have lost everything. = But for
4. If you need any help, please contact me. (formal) — ___ you need any help, please contact me. = Should
5. Save some money. If you don't, you'll have no safety net. — Save some money; ___ you'll have no safety net. = otherwise

=== SPEAKING · DRAGONS' DEN | Pitch or invest?
Pitch a business idea (2 minutes); your teacher is an investor. The investor asks "Supposing…?" and "What if…?" questions and set conditions: "We'll invest, provided that…". Do you get the money? Then swap: you are the investor.

=== SPEAKING · DEBATE AND STORIES | Over to you
- Debate: "Young people should take big risks — they have less to lose." Choose a side; your teacher takes the other side.
- Argue the opposite: if you're cautious, defend going all in (and vice versa).
- Tell your own story: a risk you took that paid off — or didn't.

=== WRAP-UP | 60 seconds
In 60 seconds: describe a risky decision you're considering. Use provided that, unless, supposing and otherwise.`,
  shortTask: { instructions: "Complete each sentence with one word or expression from the class.",
    questions: ["We won't make a profit ___ we reduce our costs.", "___ the deal falls through — do we have a plan B?", "Take some cash in ___ the restaurant doesn't take cards.", "You can work from home, ___ long as you answer your phone.", "___ you require further details, please let us know. (formal)", "We expect to break ___ next year.", "After six bad months, they decided to cut their ___.", "All those years of hard work finally paid ___."],
    answers: ["unless", "Supposing / Suppose", "case", "as", "Should", "even", "losses", "off"] },
  longTask: { instructions: "Use at least six alternatives to if and six expressions from the class.", writing: "Write a short business proposal for an investor: describe a business idea, the main risks, and the conditions under which it will succeed. Be honest about what could go wrong.", minWords: 220 },
  speakingTask: { questions: ["Describe the biggest risk you have taken in your life or career. Did it pay off?", "Would you invest your savings in a friend's start-up? Under what conditions?"] },
},
/* ---------------------------------------------------------------- 11 */
{
  title: "Ethical dilemmas at work",
  topic: "Grey areas and whistle-blowing · criticising the past with modal perfects",
  slidesText: `=== Ethical dilemmas at work
style: dark
sub: You should have reported it. He needn't have lied. What would you have done? Right, wrong — and the grey areas in between.

=== TODAY | By the end of this class, you can…
1) criticise past actions: should have, ought to have, shouldn't have
2) talk about unnecessary past actions: needn't have vs didn't need to
3) use vocabulary for ethics and integrity at work
4) discuss difficult dilemmas and defend your view

=== WARM-UP | Let's talk
- Is it ever OK to lie at work?
- Have you ever seen something at work that you thought was wrong? What did you do?
- Is taking a pen home from the office stealing?

=== NEW WORDS · 1 OF 2 | Ethics at work
| Expression | Meaning | Example
|---|
| a grey area | a situation that isn't clearly right or wrong | Using company data for research is a grey area.
| blow the whistle (on) | report wrongdoing inside an organisation | She blew the whistle on the fraud.
| a conflict of interest | when personal interests affect professional decisions | Hiring your cousin creates a conflict of interest.
| turn a blind eye (to) | ignore something you know is wrong | Managers turned a blind eye to the bullying.
| cut corners | do something cheaply or carelessly | They cut corners on safety to save money.
| bend the rules | break rules slightly, usually for a good reason | Can we bend the rules just this once?
| integrity | being honest and having strong principles | He's a man of real integrity.
| cover up | hide a mistake or crime | The company tried to cover up the leak.

=== NEW WORDS · 2 OF 2 | Consequences
| Expression | Example
|---|
| face the consequences | If you break the law, you face the consequences.
| a slap on the wrist (a very light punishment) | He only got a slap on the wrist.
| lose face | His public apology helped him avoid losing face.
| be held accountable | Directors must be held accountable.
| a clear conscience | I left the company with a clear conscience.

=== EXERCISE 1 | Ethics vocabulary
? Choose the best word or phrase.
1. An engineer [blew the whistle/cut corners] on the unsafe design. = blew the whistle
2. The manager knew about the problem but [turned a blind eye/held accountable]. = turned a blind eye
3. Judging your own partner's work is a clear [conflict of interest/grey area]. = conflict of interest
4. The builders [cut corners/bent the rules] and used cheaper materials — now the roof leaks. = cut corners
5. He only got [a slap on the wrist/a clear conscience] for stealing millions. = a slap on the wrist
6. The firm tried to [cover up/blow the whistle] the data breach for months. = cover up

=== GRAMMAR · MODAL PERFECTS | Criticising and judging the past
| Structure | Meaning | Example
|---|
| should / ought to have + pp | it was the right thing, but you didn't do it | You should have told your manager.
| shouldn't have + pp | it was wrong, but you did it | He shouldn't have signed without reading.
| needn't have + pp | you did it, but it wasn't necessary | You needn't have bought wine — we had plenty.
| didn't need to + infinitive | it wasn't necessary (usually you didn't do it) | I didn't need to go in, so I worked from home.
| could have + pp | a possible action you didn't take | You could have asked for help.
| would have + pp | what you imagine you'd have done | In your place, I would have resigned.

=== EXERCISE 2 | Choose the modal
? Choose the correct form.
1. She knew about the fraud. She [should have reported/needn't have reported] it. = should have reported
2. I [needn't have printed/shouldn't have printed] the slides — the client had a copy already. = needn't have printed
3. He [shouldn't have shared/should have shared] the client's data on social media. = shouldn't have shared
4. It was a holiday, so I [didn't need to/needn't have] set an alarm. I slept until ten. = didn't need to
5. You [could have warned/should warn] me about the inspection! = could have warned
6. In her position, I [would have resigned/should resign] immediately. = would have resigned

=== READING · 1 OF 2 | Three dilemmas
> Dilemma 1: The generous client. Marta, a buyer for a supermarket chain, receives an expensive watch from a supplier "as a thank-you for our long partnership". The company has a rule that gifts worth more than fifty euros must be declared. Marta is sure it won't affect her decisions, and declaring it would embarrass the supplier, whom she likes. She keeps it and says nothing.
> Dilemma 2: The friend's mistake. Tomasz discovers that a close colleague — and friend — has made an error in a financial report that slightly overstates the department's results. The error is small and probably won't be noticed. Reporting it would almost certainly cost his friend her bonus. Tomasz tells her privately, but she refuses to correct it. He decides not to take it further.

=== READING · 2 OF 2 | Three dilemmas
> Dilemma 3: The safety test. An engineer, Daniel, is under pressure to approve a product before a big launch. One safety test has given borderline results. His manager says repeating the test would delay the launch by a month and cost the company a major contract. "It passed — just," the manager says. "Sign it." Daniel signs.
> None of these people are villains. Each made a decision under pressure, with conflicting loyalties. That is precisely what makes ethical problems at work so difficult: they rarely look like crimes at the time. They look like small favours, loyalty to a friend, a reasonable compromise. It is often only afterwards — sometimes years afterwards — that people ask what they should have done.

=== READING · CHECK | True, false or not given?
? Read the dilemmas. Choose the right answer.
1. Marta's company allows all gifts from suppliers. [True/False/Not given] = False
2. Marta declared the watch. [True/False/Not given] = False
3. Tomasz spoke to his friend about the error. [True/False/Not given] = True
4. Tomasz's friend corrected the report. [True/False/Not given] = False
5. The product in Dilemma 3 later caused an accident. [True/False/Not given] = Not given
6. The writer describes all three people as villains. [True/False/Not given] = False

=== READING · DISCUSS | Your answers
? Answer in your own words. Then compare with the model answer.
1. What should Marta have done, in your opinion? = Open answer: for example, she should have declared the watch, or politely returned it, as the company rule requires.
2. Was Tomasz right not to take it further? What could he have done? = Open answer: for example, he could have reported it to his manager or insisted that his friend correct it first.
3. What makes Dilemma 3 more serious than the other two? = Because people's safety could be at risk, not just money or rules.
4. Why do ethical problems "rarely look like crimes at the time"? = Because they appear as small favours, loyalty or reasonable compromises, so people don't see them as serious until later.

=== EXERCISE 3 | Judge the past
? Complete the sentence with a modal perfect.
1. It was wrong of him to read her emails. — He ___ her emails. = shouldn't have read
2. It was a mistake not to check the figures. — We ___ the figures. = should have checked / ought to have checked
3. I took a taxi, but the office was only five minutes away. — I ___ a taxi. = needn't have taken
4. Why didn't you ask me? I was free! — You ___ me. = could have asked
5. In his place, I'd have refused to sign. — In his place, I ___ to sign. = would have refused

=== SPEAKING · ETHICS PANEL | What would you have done?
Take the dilemmas one by one. Decide: what should the person have done? What would you have done? Give your verdict, using modal perfects — then hear your teacher's.

=== SPEAKING · DEBATE AND STORIES | Over to you
- Debate: "Whistle-blowers are heroes, not traitors." Choose a side; your teacher takes the other side.
- Argue the opposite: defend Daniel's decision to sign.
- Tell your own story: a time you had to choose between loyalty and honesty.

=== WRAP-UP | 60 seconds
In 60 seconds: one thing you should have done differently this year, one thing you needn't have worried about, and one thing you could have done better.`,
  shortTask: { instructions: "Complete each sentence with a modal perfect (should have / shouldn't have / needn't have / could have + past participle) or a word from the class.",
    questions: ["You ___ me — I would have helped! (tell)", "I ___ so much food; only half the guests came. (cook)", "He ___ the contract without reading it. (sign)", "They ___ the safety rules. Someone could have died. (follow)", "She blew the ___ on the illegal payments.", "The manager turned a blind ___ to the problem.", "Accepting gifts from suppliers can create a conflict of ___.", "To save money, the builders cut ___."],
    answers: ["could have told / should have told", "needn't have cooked", "shouldn't have signed", "should have followed", "whistle", "eye", "interest", "corners"] },
  longTask: { instructions: "Use at least five modal perfects and six expressions from the class.", writing: "Choose one of the three dilemmas from the class. Write an essay: what should the person have done, what are the arguments on both sides, and what would you have done?", minWords: 220 },
  speakingTask: { questions: ["Describe a difficult decision someone made at your workplace (no names). What should they have done?", "Is it ever acceptable to bend the rules at work? Give an example."] },
},
/* ---------------------------------------------------------------- 12 */
{
  title: "Language, identity and you",
  topic: "How language shapes how we think and how others see us · nominalisation and formal register · course review",
  slidesText: `=== Language, identity and you
style: dark
sub: Do you feel like a different person in English? How language shapes identity — and how to sound truly professional in writing.

=== TODAY | By the end of this class, you can…
1) use nominalisation to write in a formal, academic or professional style
2) switch register: from conversational to formal and back
3) discuss language, accents and identity
4) review the key structures of the C1 course

=== WARM-UP | Let's talk
- Do you feel like a different person when you speak English?
- What do people assume about you from your accent?
- Which words in your language have no good translation in English?

=== NEW WORDS · 1 OF 2 | Language and identity
| Expression | Meaning | Example
|---|
| a native-like accent | sounding like a native speaker | A native-like accent isn't necessary for success.
| code-switch | change between languages or styles | Bilingual families code-switch all the time.
| lingua franca | a common language between people with different first languages | English is the lingua franca of business.
| be lost in translation | lose meaning when translated | The joke got lost in translation.
| a mother tongue | your first language | Her mother tongue is Romanian.
| sense of self | your feeling of who you are | Moving abroad changed my sense of self.
| fit in / stand out | be accepted / be noticeable | I wanted to fit in, so I changed my accent.
| articulate | able to express ideas clearly | She's very articulate in three languages.

=== NEW WORDS · 2 OF 2 | Register
| Conversational | Formal
|---|
| find out | discover / ascertain
| get better | improve
| put off | postpone
| look into | investigate
| come up with | devise / propose
| a lot of | a considerable amount of / numerous
| because of | owing to / due to

=== EXERCISE 1 | Formal or conversational?
? Choose the more formal option for a report.
1. We need to [look into/investigate] the causes of the delay. = investigate
2. The meeting has been [put off/postponed] until further notice. = postponed
3. The team [came up with/devised] a new strategy. = devised
4. Sales have [improved/got better] considerably. = improved
5. [Owing to/Because of] the strike, flights were cancelled. = Owing to
6. [Numerous/A lot of] studies have confirmed this effect. = Numerous

=== GRAMMAR · NOMINALISATION | Turning actions into things
| Verb-based (spoken) | Noun-based (formal written)
|---|
| The company expanded quickly, which surprised analysts. | The company's rapid expansion surprised analysts.
| Because prices rose, people bought less. | The rise in prices led to a fall in consumption.
| We analysed the data and found that… | Analysis of the data revealed that…
| If staff are trained properly, they make fewer mistakes. | Proper training reduces errors.
> Nominalisation makes text more concise, objective and formal. Use it in reports, proposals and academic writing.
> But don't overdo it! Too many nouns make text heavy and hard to read. In emails and speech, verbs are usually clearer.

=== EXERCISE 2 | Find the noun
? Choose the noun form for formal writing.
1. The prices increased. → a sharp [increase/increasing] in prices = increase
2. The project failed. → the [failure/failing] of the project = failure
3. They decided to close. → the [decision/deciding] to close = decision
4. The staff are satisfied. → staff [satisfaction/satisfying] = satisfaction
5. We need to reduce costs. → a [reduction/reducing] in costs = reduction
6. The government responded slowly. → the government's slow [response/responding] = response

=== READING · 1 OF 2 | Who are you in English?
> Many people who speak a second language well report a curious experience: they feel like a slightly different person in it. In English they might feel more direct, more confident or more playful; in their mother tongue, more emotional or more polite. Some bilinguals even say that their personality "changes" when they switch.
> Research offers some support for this. In several studies, bilingual participants described themselves differently, and even scored differently on personality questionnaires, depending on the language in which they were tested. Psychologists suggest that this is not because language rewires the brain, but because each language is linked to the culture, memories and relationships in which we learned it. Switching language means switching context.

=== READING · 2 OF 2 | Who are you in English?
> Accent is another sensitive area. Many advanced learners spend years trying to sound "native", often out of fear of being judged. Yet for most professional purposes, intelligibility matters far more than accent. In international business, where English is used as a lingua franca, the clearest speakers are often non-native ones, precisely because they avoid idioms and speak at a measured pace. Native speakers, by contrast, are sometimes the hardest to understand.
> Perhaps the most liberating idea for advanced learners is this: the goal is not to become someone else, but to become yourself in another language — articulate, precise and recognisably you, with an accent that tells people something about where you come from.

=== READING · CHECK | True, false or not given?
? Read the article. Choose the right answer.
1. Some bilinguals feel their personality changes with language. [True/False/Not given] = True
2. Research shows that language physically rewires the brain. [True/False/Not given] = False
3. For most professional purposes, accent matters more than being clear. [True/False/Not given] = False
4. Non-native speakers are often easier to understand in international business. [True/False/Not given] = True
5. Most learners stop trying to improve their accent after age 30. [True/False/Not given] = Not given
6. The writer thinks learners should try to become someone else in English. [True/False/Not given] = False

=== READING · DISCUSS | Your answers
? Answer in your own words. Then compare with the model answer.
1. Why might people feel different in another language, according to psychologists? = Because each language is connected to the culture, memories and relationships in which they learned it, so switching language changes the context.
2. Why are native speakers sometimes harder to understand in international meetings? = Because they often use idioms and speak quickly, while non-native speakers tend to speak more clearly and simply.
3. What does "become yourself in another language" mean? = To express your own personality and ideas clearly in English, without trying to imitate a native speaker.
4. Do you feel like a different person in English? In what way? = Open answer: for example, more direct and less formal than in my own language.

=== EXERCISE 3 | C1 course review
? Choose the correct form. Everything is from this course!
1. She isn't answering. She [must have left/must leave] already. = must have left
2. What I need [is/are] a few more days. = is
3. I wish I [had studied/studied] harder at university. = had studied
4. The CEO is said [to have resigned/to resign] last night. = to have resigned
5. Never [have I seen/I have seen] such chaos. = have I seen
6. [Having read/Reading] the report, she called the director. = Having read
7. They accused him [of lying/to lie]. = of lying
8. You [needn't have brought/didn't need bring] food — we had plenty. = needn't have brought

=== SPEAKING · REGISTER SWITCH | Same message, two styles
Your teacher gives you a situation (a delay, a complaint, a change of plan). Say it twice: once to a friend, once in a formal report or announcement. Your teacher judges which version works better and why.

=== SPEAKING · LOOK BACK | Your English then and now
- Debate: "Everyone in the world should learn English as a lingua franca." Choose a side; your teacher takes the other side.
- Tell your own story: a moment in this course when you felt truly fluent.
- What will you do to keep improving after C1? Make a plan for the next six months.

=== WRAP-UP | 60 seconds
In 60 seconds: describe who you are in English — and who you want to be in English a year from now.`,
  shortTask: { instructions: "Write the noun form of the word in brackets, or a word from the class.",
    questions: ["There has been a sharp ___ in prices this year. (rise)", "The ___ of the new system took six months. (implement)", "Staff ___ has improved since the changes. (satisfy)", "The ___ to close the factory shocked everyone. (decide)", "English is often used as a lingua ___ in business.", "The joke was completely lost in ___.", "Many bilingual people ___-switch between languages.", "The meeting has been ___ until next week. (formal for put off)"],
    answers: ["rise / increase", "implementation", "satisfaction", "decision", "franca", "translation", "code", "postponed"] },
  longTask: { instructions: "Write in a formal register. Use nominalisation where it helps, and at least five structures from the C1 course (deduction, cleft sentences, inversion, participle clauses, reporting verbs…).", writing: "Write a formal report or essay: \"English as a global language: advantages and disadvantages for non-native speakers.\" Include your own experience as a learner.", minWords: 250 },
  speakingTask: { questions: ["Do you feel like a different person when you speak English? Give examples.", "What has been the most useful thing you've learned in this course? How will you keep improving?", "Explain one change at your workplace twice: first to a friend, then as a formal announcement."] },
},
];
