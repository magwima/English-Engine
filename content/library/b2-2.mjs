/* B2 (Upper-intermediate) course, part 2: classes 13–24 for the Psotek Classroom library, written as slides in the text format of
   src/classroom-slides.js (the same style as the teacher's own decks). Part 1 (b2.mjs: 12 classes with TED talks and company case
   studies) has no grammar slides, so every class here has one clear grammar point. Exercises carry their answers after " = ".
   All texts are original; people in the stories are imaginary unless a real company, place or event is named.
   Build the SQL with: node content/build-slide-levels.mjs b1-2 b2-2 */

export const level = "B2";
export const part = 2;

// only appended to the B2 syllabus, after the topics that are already there
export const syllabus = {
  topics: [
    ["The gig economy", "Freelancing, platforms and the future of jobs · the future continuous and future perfect."],
    ["Second chances", "Mistakes, regrets and what we learn from them · the third conditional and should have."],
    ["Feedback that helps", "Giving and receiving feedback at work · diplomatic language and softeners."],
    ["The true cost of fast fashion", "Cheap clothes, supply chains and responsibility · advanced passive forms."],
    ["Who's watching you at work?", "Privacy, monitoring and trust · obligation and permission (be allowed to, be supposed to, needn't)."],
    ["What really happened?", "Famous mysteries and everyday puzzles · modals of deduction in the past (must have, can't have)."],
    ["The four-day week", "Productivity, trials and working time · comparatives (the more…, the more…; far, slightly, nowhere near)."],
    ["Wish you were here", "Overtourism and how we travel · wish and if only."],
    ["Generations at work", "Boomers, millennials and Gen Z in one team · contrast (although, despite, whereas, however)."],
    ["Back the idea", "Crowdfunding, promises and risk · reporting verbs (promise, refuse, warn, admit, deny)."],
    ["Mental health at work", "Wellbeing, burnout and talking openly · phrasal verbs (burn out, open up, cut back, bottle up)."],
    ["Your next chapter", "Careers, ambitions and turning points · mixed conditionals · course review."],
  ].map(([title, summary]) => ({ title, summary })),
};

// small fix to the B2 intro so it matches a 24-class course (nothing happens if the teacher has changed these words)
export const introReplace = [["In 12 classes", "In 24 classes"]];

export const classes = [
/* ---------------------------------------------------------------- 13 */
{
  title: "The gig economy",
  topic: "Freelancing, platforms and the future of jobs · the future continuous and future perfect",
  slidesText: `=== The gig economy
style: dark
sub: This time next year, I'll be working for myself. By 2030, I'll have paid off my loan. Freedom, risk and the future of work — and two future forms that make your plans precise.

=== TODAY | By the end of this class, you can…
1) use the future continuous: I'll be working…
2) use the future perfect: I'll have finished…
3) talk about freelancing, platforms and job security
4) weigh up the pros and cons of the gig economy

=== WARM-UP | Let's talk
- Have you ever worked as a freelancer or had a side job?
- Would you rather have a stable job or total freedom?
- Which apps do you use that depend on gig workers?

=== NEW WORDS · 1 OF 2 | Work without a boss
| Word or phrase | Meaning | Example
|---|
| a gig / gig work | a short job, paid per task | She does gig work as a delivery rider.
| a freelancer | a self-employed person working for different clients | As a freelancer, I choose my clients.
| a side hustle | extra work on top of your main job | Her side hustle is designing logos.
| job security | knowing your job is safe | Gig workers have little job security.
| be your own boss | work for yourself | I love being my own boss.
| a steady income | money that comes regularly | I miss having a steady income.
| benefits | holiday pay, sick pay, pension, etc. | Freelancers don't get benefits.
| a platform | an app or website that connects workers and customers | The platform takes a 20% fee.
| burn the candle at both ends | work too much, early and late | Freelancers often burn the candle at both ends.

=== NEW WORDS · 2 OF 2 | Pros and cons
| Pros | Cons
|---|
| flexible hours | irregular income
| choosing your projects | no sick pay or holiday pay
| working from anywhere | loneliness
| unlimited earning potential | competition on price

=== EXERCISE 1 | Gig economy words
? Choose the best word or phrase.
1. He drives for a taxi app in the evenings — it's his [side hustle/job security]. = side hustle
2. Freelancers don't usually get sick pay or other [benefits/platforms]. = benefits
3. I left my office job because I wanted to be my own [boss/gig]. = boss
4. The [platform/freelancer] takes 15% of every payment. = platform
5. One month I earn a lot, the next almost nothing. I miss a [steady income/side hustle]. = steady income
6. She works until 2 a.m. and starts again at 7 — she's burning the candle at both [ends/sides]. = ends

=== GRAMMAR · FUTURE CONTINUOUS AND FUTURE PERFECT | Precise plans
| Form | Use | Example
|---|
| will be + -ing (future continuous) | an action in progress at a future time | This time next week, I'll be lying on a beach.
| will be + -ing | polite questions about plans | Will you be using the car tonight?
| will have + past participle (future perfect) | finished before a future time | By Friday, I'll have finished the project.
| by / by the time | the deadline for the future perfect | By the time you arrive, we'll have eaten.
> Future continuous = in the middle of it. Future perfect = already done.
> Not: By 2030 I will finish → By 2030 I will have finished.

=== EXERCISE 2 | Which future?
? Choose the correct form.
1. Don't call at 3 — I['ll be giving/'ll have given] a presentation. = 'll be giving
2. By the end of the year, she ['ll have saved/'ll be saving] 20,000 złoty. = 'll have saved
3. This time tomorrow, we['ll be flying/'ll have flown] to Lisbon. = 'll be flying
4. By the time you get here, I['ll have finished/'ll be finishing] the report. = 'll have finished
5. [Will you be using/Will you have used] the meeting room this afternoon? = Will you be using
6. In ten years, robots [will have replaced/will be replace] many delivery jobs. = will have replaced

=== READING · 1 OF 2 | Ana's year of freedom
> Twelve months ago, Ana left her job as a graphic designer at a large agency in Warsaw. "I was tired of open-plan offices and meetings about meetings," she says. "I wanted to choose my own projects." She signed up to two freelance platforms, built a portfolio and waited.
> The first three months were hard. Clients were scarce, and she competed on price with designers from all over the world. Some weeks she earned more than in her old job; others, almost nothing. "Nobody tells you how much time you spend not designing," she says. "Invoices, emails, chasing late payments, finding new clients."

=== READING · 2 OF 2 | Ana's year of freedom
> Then things changed. Two clients started giving her regular work, and word of mouth brought more. She now works fewer hours than before, mostly from home, and spends one month a year working from Portugal.
> Not everything is perfect. She pays for her own pension and health insurance, and when she had the flu in March, she simply didn't earn anything for ten days. "Freedom has a price," she admits.
> Her plans? "By this time next year, I'll have built a small team — two other designers. And this time next summer, I'll be working from Lisbon for three months." Would she go back? "Not a chance. But I'd tell anyone thinking about it: save six months of money first."

=== READING · CHECK | True or false?
? Read the article. Is it true or false?
1. Ana left her job because she disliked office life. [True/False] = True
2. The first three months were easy. [True/False] = False
3. Ana says she spends a lot of time on work that isn't designing. [True/False] = True
4. She now works longer hours than before. [True/False] = False
5. She got sick pay when she had the flu. [True/False] = False
6. She recommends saving money before going freelance. [True/False] = True

=== READING · DISCUSS | Your answers
? Answer in your own words. Then compare with the model answer.
1. What surprised Ana most about freelancing? = How much time she spends on things that aren't design: invoices, emails, chasing payments and finding clients.
2. What does Ana mean by "freedom has a price"? = Freelancing gives her choice and flexibility, but she has no benefits and no income when she can't work.
3. What are Ana's plans for next year? = To build a small team of two other designers and to work from Lisbon for three months.
4. Would you like to try freelancing? Why, or why not? = Open answer: for example, yes, because I want more flexibility — but only with savings and a few regular clients first.

=== EXERCISE 3 | Your future
? Write the verb in the future continuous or future perfect.
1. By next June, I ___ (work) here for five years. = 'll have worked / will have worked
2. At 9 tomorrow morning, I ___ (sit) in a meeting. = 'll be sitting / will be sitting
3. By the time the client calls, we ___ (send) the proposal. = 'll have sent / will have sent
4. This time next month, they ___ (travel) around Asia. = 'll be travelling / will be travelling
5. By the time she retires, she ___ (teach) for forty years. = 'll have taught / will have taught

=== SPEAKING · DECISION | Office or freelance?
Your teacher describes three people thinking about going freelance (a parent of two young children, a 25-year-old programmer, a 50-year-old accountant). Advise each one. Use the future continuous and future perfect to describe their life in two years.

=== SPEAKING · DEBATE AND STORIES | Over to you
- Debate: "Gig work is the future, and that's a good thing." Choose a side; your teacher takes the other side.
- Argue the opposite: if you love freedom, defend the traditional 9-to-5 job (and vice versa).
- Tell your own story: a side job or project you've done — or would like to do.

=== WRAP-UP | 60 seconds
In 60 seconds: describe what you'll be doing this time next year, and what you'll have achieved by then.`,
  shortTask: { instructions: "Write the verb in the future continuous or future perfect, or a word from the class.",
    questions: ["This time tomorrow, I ___ on a plane to Rome. (sit)", "By Friday, we ___ the whole project. (finish)", "By 2030, she ___ her student loan. (pay off)", "Don't call at 8 — we ___ dinner. (have)", "Gig workers have very little job ___.", "Designing websites is my side ___ — I do it at weekends.", "As a freelancer, I don't get sick pay or other ___.", "I miss having a steady ___ every month."],
    answers: ["'ll be sitting / will be sitting", "'ll have finished / will have finished", "'ll have paid off / will have paid off", "'ll be having / will be having", "security", "hustle", "benefits", "income"] },
  longTask: { instructions: "Use the future continuous and future perfect at least three times each, and six words from the class.", writing: "Write an essay (180–220 words): \"Is the gig economy good for workers?\" Give arguments on both sides and your own conclusion.", minWords: 180 },
  speakingTask: { questions: ["Would you prefer to be a freelancer or an employee? Explain your reasons.", "Describe what you'll be doing and what you'll have achieved five years from now."] },
},
/* ---------------------------------------------------------------- 14 */
{
  title: "Second chances",
  topic: "Mistakes, regrets and learning from them · the third conditional and should have",
  slidesText: `=== Second chances
style: dark
sub: If I hadn't missed that train, I would never have met her. Mistakes, regrets and lucky accidents — and how to talk about a past that didn't happen.

=== TODAY | By the end of this class, you can…
1) use the third conditional: If I had…, I would have…
2) criticise past actions with should have / shouldn't have
3) talk about mistakes, regrets and lucky accidents
4) tell a story about a turning point in your life

=== WARM-UP | Let's talk
- What's a small decision that changed your life?
- Do you believe "everything happens for a reason"?
- Is there a mistake you're glad you made?

=== NEW WORDS · 1 OF 2 | Mistakes and regrets
| Word or phrase | Meaning | Example
|---|
| regret | feel sorry about something you did or didn't do | I regret not studying abroad.
| a blessing in disguise | something bad that turns out good | Losing that job was a blessing in disguise.
| learn the hard way | learn from a bad experience | I learned the hard way to back up my files.
| make up for | do something good after something bad | I'll make up for missing your birthday.
| own up (to) | admit you did something wrong | He owned up to the mistake.
| a turning point | a moment when things change | That conversation was a turning point.
| in hindsight | looking back now | In hindsight, I should have said no.
| give someone a second chance | let someone try again | The manager gave him a second chance.
| let something go | stop worrying about it | You have to let it go.

=== NEW WORDS · 2 OF 2 | Reacting to stories
| Phrase | Use
|---|
| What a shame! / That's a pity. | sympathy
| Lucky you! / That was lucky! | good luck
| You must have been furious. | guessing feelings
| I'd have done the same. | agreement
| You shouldn't have trusted him. | gentle criticism

=== EXERCISE 1 | Regrets vocabulary
? Choose the best word or phrase.
1. Losing that contract was a blessing in [disguise/hindsight] — we found a better client. = disguise
2. In [hindsight/regret], I should have asked for help earlier. = hindsight
3. He finally owned [up/out] to breaking the printer. = up
4. I forgot your birthday — let me make [up for/up to] it with dinner. = up for
5. Meeting my mentor was a real [turning point/second chance] in my career. = turning point
6. I lost all my photos. I learned the [hard/long] way to back up my phone. = hard

=== GRAMMAR · THE THIRD CONDITIONAL | The past that didn't happen
| If + past perfect | would / could / might have + past participle
|---|
| If I had left earlier, | I would have caught the train.
| If she hadn't taken that job, | she wouldn't have moved to Berlin.
| If we had known, | we could have helped.
| If he had checked the figures, | he might have noticed the error.
> should have / shouldn't have + past participle = criticism or regret: You should have told me! · I shouldn't have eaten so much.
> Short forms: If I'd known, I'd have come. (first 'd = had, second 'd = would)

=== EXERCISE 2 | Third conditional or should have?
? Choose the correct form.
1. If I [had known/knew] about the meeting, I would have come. = had known
2. We [would have won/would win] if we had played better. = would have won
3. You [should have/should] told me you were ill! = should have
4. If she hadn't missed the bus, she [wouldn't have met/didn't meet] her husband. = wouldn't have met
5. I [shouldn't have sent/shouldn't send] that angry email yesterday. = shouldn't have sent
6. If they [hadn't/didn't] invested early, they wouldn't be rich now. = hadn't

=== READING · 1 OF 2 | The accidental discovery
> In September 1928, a Scottish scientist named Alexander Fleming returned to his London laboratory after a summer holiday. Before leaving, he had stacked a number of dishes containing bacteria on a bench — and, by most accounts, he hadn't cleaned them very carefully.
> On one of the dishes, he noticed something strange. A mould had grown, and around it, the bacteria had disappeared. Fleming realised that the mould was producing something that killed bacteria. He called it penicillin.

=== READING · 2 OF 2 | The accidental discovery
> If Fleming had been a tidier scientist, he might never have made the discovery. If the weather that summer had been different, the mould might not have grown in the way it did. Some historians even point out that the mould spore may have floated up from a laboratory on the floor below.
> But the story has a second lesson. For more than ten years, penicillin remained a curiosity. Fleming found it difficult to produce in large quantities, and few people took it seriously. It was only in the early 1940s that a team in Oxford found a way to purify it and mass production began. If they hadn't picked up Fleming's work, the antibiotic age might have started years later — and millions more lives would have been lost.
> Luck, in other words, opens a door. Someone still has to walk through it.

=== READING · CHECK | True or false?
? Read the article. Is it true or false?
1. Fleming noticed the mould after returning from holiday. [True/False] = True
2. Fleming had cleaned all his dishes carefully before leaving. [True/False] = False
3. The bacteria near the mould had disappeared. [True/False] = True
4. Penicillin was produced in large quantities immediately. [True/False] = False
5. A team in Oxford helped make mass production possible. [True/False] = True
6. The writer thinks luck alone is enough for success. [True/False] = False

=== READING · DISCUSS | Your answers
? Answer in your own words. Then compare with the model answer.
1. Why might a tidier scientist not have discovered penicillin? = Because Fleming left dirty dishes on his bench; if he had cleaned them, the mould wouldn't have grown on them.
2. What happened in the ten years after the discovery? = Not much: penicillin was hard to produce and few people took it seriously until the Oxford team purified it.
3. Explain the last line: "Someone still has to walk through it." = Luck gives you an opportunity, but people still need hard work and skill to turn it into success.
4. Tell us about a lucky accident in your life. = Open answer: for example, I missed a flight and met someone who offered me my current job.

=== EXERCISE 3 | What if…?
? Write the verb in the right form.
1. If I ___ (not / miss) the train, I wouldn't have met my wife. = hadn't missed / had not missed
2. If you had asked me, I ___ (help) you. = 'd have helped / would have helped
3. You ___ (should / check) the figures before sending the report. = should have checked
4. If we had left earlier, we ___ (not / be) late. = wouldn't have been / would not have been
5. I ___ (shouldn't / say) that — I'm sorry. = shouldn't have said

=== SPEAKING · SLIDING DOORS | One small change
Choose a turning point in your life. Tell your teacher what happened, then imagine the other version: "If I hadn't…, I would have…". Your teacher reacts with phrases from the class.

=== SPEAKING · DEBATE AND STORIES | Over to you
- Debate: "Everyone deserves a second chance at work." Choose a side; your teacher takes the other side.
- Argue the opposite: if you believe in luck, argue that success is all hard work (and vice versa).
- Tell your own story: a mistake that turned out to be a blessing in disguise.

=== WRAP-UP | 60 seconds
In 60 seconds: one thing you should have done differently this year, and what would have happened if you had.`,
  shortTask: { instructions: "Write the verb in the right form (third conditional or should have), or a word from the class.",
    questions: ["If I ___ the truth, I would have told you. (know)", "If she had studied more, she ___ the exam. (pass)", "You ___ me — I could have helped! (should / call)", "I ___ so much coffee last night. (shouldn't / drink)", "Losing that job was a blessing in ___.", "In ___, I should have accepted the offer.", "He finally owned ___ to the mistake.", "That conversation was a real turning ___ in my life."],
    answers: ["had known / 'd known", "would have passed / 'd have passed", "should have called", "shouldn't have drunk", "disguise", "hindsight", "up", "point"] },
  longTask: { instructions: "Use the third conditional at least four times, should / shouldn't have at least twice, and six words from the class.", writing: "Write a story (180–220 words) about a turning point in your life or in someone else's. What happened? What would have happened if things had been different?", minWords: 180 },
  speakingTask: { questions: ["Describe a decision that changed your life. What would have happened if you had decided differently?", "Talk about a mistake you made at work or school. What should you have done?"] },
},
/* ---------------------------------------------------------------- 15 */
{
  title: "Feedback that helps",
  topic: "Giving and receiving feedback at work · diplomatic language and softeners",
  slidesText: `=== Feedback that helps
style: dark
sub: "Your report is bad" — or "You might want to look again at the figures"? How to give honest feedback that people can actually hear.

=== TODAY | By the end of this class, you can…
1) soften criticism with diplomatic language: might want to, I wonder if, a bit, slightly
2) give feedback that is honest, specific and kind
3) receive feedback without getting defensive
4) discuss feedback cultures in different countries and companies

=== WARM-UP | Let's talk
- What's the best feedback you've ever received?
- Do you prefer direct feedback or gentle feedback?
- How do people in your country usually say "no" at work?

=== NEW WORDS · 1 OF 2 | Feedback at work
| Word or phrase | Meaning | Example
|---|
| constructive | helpful, aimed at improving | Thanks for the constructive feedback.
| defensive | protecting yourself, not listening | Don't get defensive — it's just a suggestion.
| point out | draw attention to | She pointed out two errors in the plan.
| a strength / an area for improvement | something good / something to work on | Time management is an area for improvement.
| take something on board | accept and use advice | I'll take your comments on board.
| a blind spot | something you can't see about yourself | Everyone has blind spots.
| sugar-coat | make bad news sound better than it is | Don't sugar-coat it — tell me the truth.
| put it bluntly | say it very directly | To put it bluntly, the presentation was too long.
| follow up | check later | I'll follow up next week to see how it's going.

=== NEW WORDS · 2 OF 2 | Softeners
| Direct | Diplomatic
|---|
| This is wrong. | I'm not sure this is quite right.
| You must change it. | You might want to change it.
| It's too long. | It's a bit on the long side.
| Why didn't you ask me? | I wonder if it would have helped to ask me.
| I disagree. | I see your point, but I'm not totally convinced.
| You're late again. | I've noticed you've been arriving slightly late recently.

=== EXERCISE 1 | Feedback words
? Choose the best word or phrase.
1. Thank you for the [constructive/defensive] comments — they really helped. = constructive
2. When I mentioned the mistake, he got very [defensive/constructive] and stopped listening. = defensive
3. I'll take your suggestions [on board/on side]. = on board
4. To put it [bluntly/blindly], the report needs a complete rewrite. = bluntly
5. Please don't [sugar-coat/point out] it. I want to know the truth. = sugar-coat
6. She [pointed out/followed up] three problems with the budget. = pointed out

=== GRAMMAR · DIPLOMATIC LANGUAGE | Softening the message
| Technique | Example
|---|
| modal verbs: might, could, may | You might want to shorten the introduction.
| I wonder if / I was wondering whether | I wonder if we could look at the figures again.
| a bit, slightly, a little, rather | The slides are a bit crowded.
| not very + positive adjective | The deadline isn't very realistic.
| seem / appear | There seems to be a problem with page 3.
| questions instead of statements | Would it be possible to add an example?
| past and continuous forms (more distant) | I was hoping we could talk about the schedule.
> Softeners make criticism easier to hear — but don't soften so much that the message disappears.
> Start and end with something specific and true that went well.

=== EXERCISE 2 | Make it diplomatic
? Choose the more diplomatic option.
1. [The presentation was a bit long./The presentation was too long.] = The presentation was a bit long.
2. [You might want to check the numbers./Check the numbers.] = You might want to check the numbers.
3. [This plan won't work./I'm not sure this plan will work.] = I'm not sure this plan will work.
4. [There seems to be a mistake here./You made a mistake here.] = There seems to be a mistake here.
5. [I was wondering if we could meet earlier./We need to meet earlier.] = I was wondering if we could meet earlier.
6. [The deadline isn't very realistic./The deadline is stupid.] = The deadline isn't very realistic.

=== READING · 1 OF 2 | Lost in feedback
> When Kasia, a project manager from Kraków, joined a British company, she thought her English was excellent. Then she received her first feedback from her new manager. "Your report was quite interesting," he said. "You might want to have another look at the conclusions." Kasia was pleased — interesting! — and changed a few words.
> Two weeks later, she was surprised to learn that her manager had been very unhappy with the report. "Quite interesting," she discovered, often means "not very good" in British English, and "you might want to" can mean "you must".

=== READING · 2 OF 2 | Lost in feedback
> Her Dutch colleague Joris had the opposite problem. In a meeting, he told a British colleague, "This proposal has three big problems," and listed them. He thought he was being helpful. His colleague thought he was being rude.
> Researchers who study culture at work describe this as a scale from "direct" to "indirect" negative feedback. In some cultures — the Netherlands, Germany, Israel, Poland in many contexts — criticism is usually given directly. In others — the UK, Japan, Thailand — it is wrapped in softeners and understatement.
> Neither style is right or wrong. The problems start when people from different cultures assume everyone works like them. The solution? Ask. "Just so I understand — how serious is this?" A few honest words can save weeks of confusion.

=== READING · CHECK | True or false?
? Read the article. Is it true or false?
1. Kasia understood her manager's feedback correctly at first. [True/False] = False
2. "Quite interesting" can mean "not very good" in British English. [True/False] = True
3. Joris thought he was being rude. [True/False] = False
4. The writer says direct feedback is better than indirect feedback. [True/False] = False
5. In the UK, criticism is often softened. [True/False] = True
6. The writer suggests asking questions to check how serious a problem is. [True/False] = True

=== READING · DISCUSS | Your answers
? Answer in your own words. Then compare with the model answer.
1. Why did Kasia misunderstand her manager? = Because he used softened British phrases like "quite interesting" and "you might want to", which sounded positive to her but were actually serious criticism.
2. Why did Joris's British colleague think he was rude? = Because Joris criticised the proposal directly without any softeners, which feels rude in a more indirect culture.
3. What does the writer recommend? = Ask directly how serious the feedback is, so there is no confusion between different styles.
4. Is your country more direct or indirect with criticism? Give an example. = Open answer: for example, quite direct — managers usually say clearly what is wrong, but they say it in private.

=== EXERCISE 3 | Soften it
? Complete the diplomatic version with one word.
1. You must change the title. → You ___ want to change the title. = might / may
2. There's a problem with the budget. → There ___ to be a problem with the budget. = seems
3. The slides are too busy. → The slides are a ___ busy. = bit / little
4. Can we meet earlier? → I was ___ if we could meet earlier. = wondering
5. The deadline is unrealistic. → The deadline isn't ___ realistic. = very

=== SPEAKING · ROLE-PLAY | The feedback meeting
You are a manager; your teacher is an employee whose work has some problems (late reports, long emails, missed details). Give feedback: one strength, two areas for improvement, a plan. Your teacher may get defensive! Then swap — and your teacher tries a more direct style.

=== SPEAKING · DEBATE AND STORIES | Over to you
- Debate: "Direct feedback is more respectful than diplomatic feedback." Choose a side; your teacher takes the other side.
- Argue the opposite: if you prefer directness, defend sugar-coating (and vice versa).
- Tell your own story: feedback that changed the way you work.

=== WRAP-UP | 60 seconds
In 60 seconds: give diplomatic feedback on a film, a restaurant or an app you didn't like.`,
  shortTask: { instructions: "Complete the diplomatic sentence with one word, or write a word from the class.",
    questions: ["You ___ want to check the figures again.", "There ___ to be a small problem with the dates.", "I was ___ whether we could discuss the deadline.", "The introduction is a ___ long.", "Thanks for the ___ feedback — it was really useful.", "Please don't get ___ — I'm only trying to help.", "I'll take your comments on ___.", "To put it ___, the plan won't work."],
    answers: ["might / may", "seems / appears", "wondering", "bit / little", "constructive", "defensive", "board", "bluntly"] },
  longTask: { instructions: "Use at least six diplomatic techniques from the class.", writing: "Write an email (180–220 words) giving feedback to a colleague on a presentation or project. Include strengths, two areas for improvement and suggestions, in a diplomatic but clear style.", minWords: 180 },
  speakingTask: { questions: ["Describe the best and worst feedback you have ever received.", "Give diplomatic feedback to a friend whose business idea has some problems."] },
},
/* ---------------------------------------------------------------- 16 */
{
  title: "The true cost of fast fashion",
  topic: "Cheap clothes, supply chains and responsibility · advanced passive forms",
  slidesText: `=== The true cost of fast fashion
style: dark
sub: A T-shirt that costs less than a coffee. Who made it — and what has been done since? Talking about global supply chains with the passive.

=== TODAY | By the end of this class, you can…
1) use passive forms in all tenses: is being made, has been sold, will be replaced, should be done
2) talk about fashion, consumption and supply chains
3) discuss who is responsible: brands, governments or shoppers
4) present facts in a formal, objective way

=== WARM-UP | Let's talk
- How many clothes do you buy in a year? Be honest!
- Do you know where your clothes were made?
- Do you buy second-hand clothes? Why, or why not?

=== NEW WORDS · 1 OF 2 | Fashion and consumption
| Word or phrase | Meaning | Example
|---|
| fast fashion | cheap, trendy clothes made very quickly | Fast fashion brands release new styles every week.
| a supply chain | all the steps from raw material to shop | The supply chain goes through five countries.
| a garment worker | a person who makes clothes in a factory | Garment workers are often paid very little.
| working conditions | the situation people work in | The working conditions were dangerous.
| outsource | pay another company (often abroad) to do work | The brand outsources production to Asia.
| ethical | morally right | I try to buy from ethical brands.
| transparency | being open about how things are done | Customers want more transparency.
| a throwaway culture | buying things and throwing them away quickly | We live in a throwaway culture.
| second-hand / pre-loved | used before | She only buys second-hand clothes.

=== NEW WORDS · 2 OF 2 | Collocations
| Verb | + noun
|---|
| raise | awareness, wages, standards
| cut | costs, corners, prices
| meet | targets, demand, standards
| take | responsibility, action, steps

=== EXERCISE 1 | Fashion vocabulary
? Choose the best word or phrase.
1. Many brands [outsource/raise] production to countries with lower wages. = outsource
2. The company was criticised for cutting [corners/awareness] on safety. = corners
3. I want to know where my clothes come from. I want more [transparency/throwaway]. = transparency
4. To meet [demand/responsibility], factories work seven days a week. = demand
5. Buying a dress for one party and throwing it away is part of our [throwaway culture/supply chain]. = throwaway culture
6. The government must take [action/costs] to protect workers. = action

=== GRAMMAR · ADVANCED PASSIVE FORMS | Focus on what happens
| Tense / form | Passive | Example
|---|
| present continuous | is / are being + pp | New collections are being designed every week.
| present perfect | has / have been + pp | Billions of garments have been produced this year.
| past perfect | had been + pp | The factory had been warned about the cracks.
| future | will be + pp | Stricter rules will be introduced next year.
| modals | should / must / can be + pp | Workers must be paid a fair wage.
| -ing / infinitive | being + pp / to be + pp | Nobody likes being lied to. · Clothes need to be recycled.
> Use the passive when the action is more important than who does it, or when we don't know who did it.
> Add by + agent only if it adds information: The law was passed by the EU.

=== EXERCISE 2 | Choose the passive
? Choose the correct form.
1. A new recycling centre [is being built/is building] near the port. = is being built
2. Thousands of tonnes of clothes [have been sent/have sent] to landfill this year. = have been sent
3. The workers [had been told/had told] the building was safe. = had been told
4. Workers must [be paid/pay] a living wage. = be paid
5. New rules [will be introduced/will introduce] next year. = will be introduced
6. Nobody enjoys [being criticised/criticising] in public. = being criticised

=== READING · 1 OF 2 | The building that changed fashion
> On 24 April 2013, an eight-storey building called Rana Plaza collapsed near Dhaka, the capital of Bangladesh. It contained several garment factories that produced clothes for well-known Western brands. More than 1,100 people were killed and thousands more were injured. It was one of the worst industrial disasters in history.
> The day before the collapse, large cracks had been found in the walls. Shops and a bank in the building were closed. But many garment workers were reportedly told to return to work the next morning.

=== READING · 2 OF 2 | The building that changed fashion
> The disaster forced the fashion industry to look at its supply chains. Within weeks, an agreement on fire and building safety was signed by many international brands, and thousands of factories have since been inspected. Wages have been raised, although many campaigners argue that they are still far too low.
> Meanwhile, the amount of clothing being produced around the world has continued to grow, and much of it is worn only a few times before being thrown away. Critics say that, as long as clothes are sold more cheaply than a sandwich, corners will be cut somewhere.
> What can be done? Some experts believe brands should be forced by law to check every step of their supply chain. Others argue that real change will only come when customers buy less, choose better, and keep their clothes for longer.

=== READING · CHECK | True or false?
? Read the article. Is it true or false?
1. Rana Plaza contained garment factories. [True/False] = True
2. Nobody had noticed any cracks before the collapse. [True/False] = False
3. A safety agreement was signed by many brands after the disaster. [True/False] = True
4. Campaigners agree that wages are now high enough. [True/False] = False
5. World clothing production has fallen since 2013. [True/False] = False
6. All experts agree that new laws are the only solution. [True/False] = False

=== READING · DISCUSS | Your answers
? Answer in your own words. Then compare with the model answer.
1. What happened the day before the collapse? = Large cracks were found in the walls; shops and a bank closed, but many garment workers were told to come back to work.
2. What changed in the industry after the disaster? = A safety agreement was signed, thousands of factories were inspected and wages were raised a little.
3. What do critics mean by "corners will be cut somewhere"? = If clothes are extremely cheap, someone in the supply chain will save money on safety, wages or the environment.
4. Who do you think is most responsible: brands, governments or shoppers? = Open answer: for example, brands, because they choose the factories and set the prices — but shoppers can push them to change.

=== EXERCISE 3 | Rewrite in the passive
? Complete the passive sentence.
1. They are building a new factory. → A new factory ___ built. = is being
2. Someone has stolen my bike. → My bike ___ stolen. = has been
3. They will announce the results tomorrow. → The results ___ announced tomorrow. = will be
4. You should wash this jacket by hand. → This jacket ___ washed by hand. = should be
5. They had already sold the tickets. → The tickets ___ already been sold. = had

=== SPEAKING · THE JOURNEY | Follow your T-shirt
Describe the journey of a cotton T-shirt from the field to your wardrobe — and then to the bin. Use at least six passive forms: The cotton is grown…, it is being shipped…, it will be thrown away…

=== SPEAKING · DEBATE AND STORIES | Over to you
- Debate: "Fast fashion should be taxed like cigarettes." Choose a side; your teacher takes the other side.
- Argue the opposite: defend cheap clothes — who benefits from them?
- Tell your own story: the oldest piece of clothing you still wear, and why you keep it.

=== WRAP-UP | 60 seconds
In 60 seconds: describe one change that should be made in the fashion industry, using the passive.`,
  shortTask: { instructions: "Write the verb in the correct passive form, or a word from the class.",
    questions: ["A new shopping centre ___ built in our town right now. (build — present continuous)", "Millions of T-shirts ___ sold this year. (sell — present perfect)", "Workers must ___ a fair wage. (pay)", "The factory had already ___ warned before the accident. (be)", "Many brands ___ their production to other countries.", "I try to buy from ___ brands that treat workers fairly.", "Customers are asking for more ___ about supply chains.", "She only buys ___-hand clothes."],
    answers: ["is being", "have been", "be paid", "been", "outsource", "ethical", "transparency", "second"] },
  longTask: { instructions: "Use at least six different passive forms and six words from the class.", writing: "Write a report (180–220 words): \"How our company / city could reduce clothing waste.\" Describe the current situation and recommend what should be done.", minWords: 180 },
  speakingTask: { questions: ["How do you decide which clothes to buy? Do you think about where they were made?", "What should be done to make the fashion industry fairer? Use the passive."] },
},
/* ---------------------------------------------------------------- 17 */
{
  title: "Who's watching you at work?",
  topic: "Privacy, monitoring and trust · obligation and permission",
  slidesText: `=== Who's watching you at work?
style: dark
sub: You're not allowed to use your phone. You're supposed to log in by nine. You needn't explain every break… or should you? Privacy, trust and the rules at work.

=== TODAY | By the end of this class, you can…
1) talk about rules with must, have to, be allowed to, be supposed to, needn't and don't have to
2) discuss workplace monitoring and privacy
3) explain the difference between rules and expectations
4) argue for and against monitoring employees

=== WARM-UP | Let's talk
- What are you not allowed to do at work or school?
- Would you mind if your employer could see your screen?
- Which rules at work do people often ignore?

=== NEW WORDS · 1 OF 2 | Privacy and monitoring
| Word or phrase | Meaning | Example
|---|
| monitor | watch or check over time | The company monitors all emails.
| surveillance | close watching, often with cameras | There's video surveillance in the car park.
| keystroke | one press of a key on a keyboard | The software records every keystroke.
| consent | permission | They need your consent to record calls.
| intrusive | entering private areas too much | Checking my private messages is intrusive.
| micromanage | control every small detail | My boss micromanages everything I do.
| breach of privacy | breaking someone's right to privacy | Reading staff emails was a breach of privacy.
| accountability | being responsible for your actions | Monitoring can improve accountability.
| trust | believe someone is honest | Good managers trust their teams.

=== NEW WORDS · 2 OF 2 | Rules, permission, expectations
| Meaning | Say…
|---|
| it's necessary | must, have to, need to
| it's not necessary | don't have to, don't need to, needn't
| it's forbidden | mustn't, can't, aren't allowed to
| it's permitted | can, are allowed to, may (formal)
| it's expected (but people don't always do it) | are supposed to

=== EXERCISE 1 | Privacy vocabulary
? Choose the best word or phrase.
1. Some companies use software that records every [keystroke/consent]. = keystroke
2. They can't record your calls without your [consent/surveillance]. = consent
3. My manager checks every email I send — he [micromanages/monitors] everything. = micromanages
4. Reading employees' private messages is a [breach of privacy/accountability]. = breach of privacy
5. Cameras in the toilets? That's far too [intrusive/trusting]. = intrusive
6. There's video [surveillance/keystroke] at every entrance. = surveillance

=== GRAMMAR · OBLIGATION AND PERMISSION | Rules at work
| Form | Example
|---|
| must / have to (necessary) | You have to wear a badge in the building.
| mustn't / aren't allowed to (forbidden) | You mustn't share your password.
| don't have to / needn't (not necessary) | You don't have to wear a suit on Fridays. · You needn't print it.
| be allowed to (permitted) | We're allowed to work from home twice a week.
| be supposed to (expected, but…) | We're supposed to start at nine, but most people come at half past.
| had to / was allowed to / was supposed to (past) | I was supposed to send it yesterday, but I forgot.
> mustn't ≠ don't have to: You mustn't tell him (forbidden). You don't have to tell him (not necessary — your choice).
> In the past, must → had to: Yesterday I had to stay late.

=== EXERCISE 2 | Choose the right form
? Choose the correct option.
1. You [mustn't/don't have to] share your password with anyone. = mustn't
2. It's casual Friday — you [don't have to/mustn't] wear a tie. = don't have to
3. We [are allowed to/are supposed to] start at 8, but nobody does. = are supposed to
4. Are we [allowed to/supposed] use our phones in meetings? = allowed to
5. Yesterday I [had to/must] stay until 9 p.m. = had to
6. You [needn't/mustn't] print the report — I've got a copy. = needn't

=== READING · 1 OF 2 | The boss in your laptop
> When millions of people started working from home, many managers faced a question they had never had to answer before: how do you know if someone is really working?
> Some companies decided to find out with technology. Monitoring software — sometimes called "bossware" — can take screenshots every few minutes, record keystrokes and mouse movements, track which websites employees visit, and even use the laptop camera to check that someone is sitting at the desk. In some cases, employees weren't told about it; in others, they were required to install it as a condition of keeping their job.

=== READING · 2 OF 2 | The boss in your laptop
> Supporters say monitoring protects company data, improves accountability and helps managers see who is overloaded. "If we're paying for eight hours, we're allowed to check," one business owner argued.
> Critics say it does more harm than good. Employees who know they are being watched often report higher stress and lower trust, and some find clever ways to cheat the system — devices that move the mouse automatically, for example. Activity is not the same as productivity: someone thinking hard about a problem may not touch the keyboard for twenty minutes.
> The law varies from country to country. In the European Union, data protection rules mean that employers are generally supposed to tell staff what is being monitored and why, and monitoring must be proportionate. But the deeper question isn't legal. It's about trust. As one manager put it: "If I need software to know whether you're working, the problem isn't you. It's me."

=== READING · CHECK | True or false?
? Read the article. Is it true or false?
1. Monitoring software can take screenshots. [True/False] = True
2. Employees were always told about the software. [True/False] = False
3. Supporters say monitoring can show who has too much work. [True/False] = True
4. Critics say monitored employees usually feel less stressed. [True/False] = False
5. The writer says activity and productivity are the same thing. [True/False] = False
6. The laws are the same in every country. [True/False] = False

=== READING · DISCUSS | Your answers
? Answer in your own words. Then compare with the model answer.
1. What can "bossware" do? = It can take screenshots, record keystrokes and mouse movements, track websites and even use the camera to see if someone is at the desk.
2. Why might monitoring reduce productivity? = People feel stressed and less trusted, some cheat the system, and real thinking work doesn't always show as activity.
3. What does the manager mean by "the problem isn't you. It's me"? = If a manager needs software to check people, the manager has failed to build trust or to measure results properly.
4. Where would you draw the line on monitoring at work? = Open answer: for example, checking company email for security is OK, but cameras and keystroke recording are too intrusive.

=== EXERCISE 3 | Rules in your company
? Complete with one word.
1. We're ___ to finish at five, but we often stay later. = supposed
2. Visitors aren't ___ to enter without a badge. = allowed
3. You don't ___ to come to the meeting if you're busy. = have / need
4. You ___ tell anyone — it's confidential! = mustn't
5. Last year we ___ to work every Saturday. = had

=== SPEAKING · POLICY MAKERS | Write the rules
Write a fair monitoring policy for a company where everyone works from home. What are managers allowed to check? What are they not allowed to do? What are employees supposed to do? Present it to your teacher and defend it.

=== SPEAKING · DEBATE AND STORIES | Over to you
- Debate: "Employers have the right to monitor everything done on company laptops." Choose a side; your teacher takes the other side.
- Argue the opposite: defend monitoring software, even if you hate the idea.
- Tell your own story: a rule at work or school that you thought was unfair.

=== WRAP-UP | 60 seconds
In 60 seconds: describe the rules in your workplace: what you have to do, what you're allowed to do, and what you're supposed to do (but don't).`,
  shortTask: { instructions: "Write one word to complete the rule, or a word from the class.",
    questions: ["We're ___ to start at 8, but most people arrive at 8:30.", "You ___ share your password with anyone. It's forbidden.", "You don't ___ to wear a suit on Fridays.", "Are we ___ to use our phones during the exam?", "They can't record your calls without your ___.", "My boss checks every email — he ___ everything.", "Reading staff private messages is a breach of ___.", "The software records every ___ you type."],
    answers: ["supposed", "mustn't", "have / need", "allowed", "consent", "micromanages", "privacy", "keystroke"] },
  longTask: { instructions: "Use at least six forms of obligation and permission, and six words from the class.", writing: "Write an opinion essay (180–220 words): \"Should employers be allowed to monitor people who work from home?\"", minWords: 180 },
  speakingTask: { questions: ["Describe the rules in your workplace or school. Which rules do you agree with, and which not?", "Would you accept monitoring software on your work computer? Why, or why not?"] },
},
/* ---------------------------------------------------------------- 18 */
{
  title: "What really happened?",
  topic: "Famous mysteries and everyday puzzles · modals of deduction in the past",
  slidesText: `=== What really happened?
style: dark
sub: The ship was found sailing with nobody on board. The crew must have left in a hurry — but why? Solving mysteries with must have, might have and can't have.

=== TODAY | By the end of this class, you can…
1) make deductions about the past: must have, might / could have, can't / couldn't have
2) explain and support your theories with evidence
3) talk about mysteries, theories and explanations
4) solve a puzzle in a team

=== WARM-UP | Let's talk
- Do you like mysteries, true crime or detective stories?
- Have you ever lost something important and never found it?
- Is there an unsolved mystery from your country or city?

=== NEW WORDS · 1 OF 2 | Mysteries and theories
| Word or phrase | Meaning | Example
|---|
| a theory | an idea that tries to explain something | There are many theories about what happened.
| far-fetched | very unlikely, hard to believe | The alien theory is far-fetched.
| plausible | reasonable, possibly true | That's a plausible explanation.
| baffle | completely confuse | The case baffled investigators for years.
| a hoax | a trick to make people believe something false | The photo turned out to be a hoax.
| vanish | disappear suddenly | The plane vanished from the radar.
| unexplained | with no explanation | Some events remain unexplained.
| jump to conclusions | decide too quickly without facts | Let's not jump to conclusions.
| shed light on | help to explain | New documents shed light on the mystery.

=== NEW WORDS · 2 OF 2 | How sure are you about the past?
| Certainty | Say…
|---|
| I'm sure it happened | It must have happened.
| It's possible | It might / may / could have happened.
| I'm sure it didn't happen | It can't / couldn't have happened.
| I'm not sure it happened | It might not / may not have happened.

=== EXERCISE 1 | Mystery vocabulary
? Choose the best word.
1. The idea that aliens did it is a bit [far-fetched/plausible]. = far-fetched
2. The famous photo of the monster turned out to be a [hoax/theory]. = hoax
3. The ship [vanished/baffled] without a trace. = vanished
4. The case [baffled/vanished] the police for decades. = baffled
5. A storm is a [plausible/far-fetched] explanation for the damage. = plausible
6. New letters have shed [light/clue] on the mystery. = light

=== GRAMMAR · PAST MODALS OF DEDUCTION | must have, might have, can't have
| Modal + have + past participle | Meaning | Example
|---|
| must have | I'm sure it happened | The door's open. Someone must have left it open.
| might / may / could have | perhaps it happened | She might have missed the bus.
| can't / couldn't have | I'm sure it didn't happen | He can't have stolen it — he was in Spain.
| might not / may not have | perhaps it didn't happen | They may not have received the email.
| must have been + -ing | sure about an activity in progress | He must have been sleeping when we called.
> The opposite of must have (deduction) is can't have, not mustn't have.
> could have can also mean an ability that wasn't used: You could have called me! (but you didn't)

=== EXERCISE 2 | Past deductions
? Choose the correct option.
1. The ground is wet. It [must have rained/must rain] last night. = must have rained
2. She [can't have seen/mustn't have seen] the email — her computer was off all day. = can't have seen
3. I'm not sure where my keys are. I [might have left/must leave] them at work. = might have left
4. He looks exhausted. He [must have been working/can't have been working] all night. = must have been working
5. They [may not have heard/must not heard] the news yet. = may not have heard
6. You [could have told/must have told] me! I waited for an hour! = could have told

=== READING · 1 OF 2 | The ship with no crew
> On 4 December 1872, the crew of a British ship spotted another vessel drifting in the Atlantic Ocean, between the Azores and Portugal. It was the Mary Celeste, an American merchant ship that had left New York a month earlier with a cargo of alcohol. When the sailors climbed on board, they found something they would never forget: nobody.
> The ship was in reasonable condition. There was food and water for six months. The crew's personal belongings were still there. But the lifeboat was missing, and the captain, his wife, their two-year-old daughter and seven crew members had vanished. They were never seen again.

=== READING · 2 OF 2 | The ship with no crew
> The mystery has baffled people for 150 years, and the theories range from plausible to far-fetched. Pirates? Unlikely — nothing valuable had been taken. A sea monster? Not even worth discussing. A mutiny? There were no signs of a fight.
> Some historians believe the explanation is simpler. Nine of the barrels of alcohol were found empty. If fumes had leaked, the captain might have feared an explosion and ordered everyone into the lifeboat, planning to return once it was safe. Others suggest that a faulty instrument might have made the captain think the ship was sinking. Either way, the small boat must have been lost at sea.
> We will probably never know for certain. But the story reminds us of something important: when evidence is missing, the most exciting explanation is rarely the most likely one.

=== READING · CHECK | True or false?
? Read the article. Is it true or false?
1. The Mary Celeste was found in the Atlantic in 1872. [True/False] = True
2. There was no food or water on board. [True/False] = False
3. The lifeboat was still on the ship. [True/False] = False
4. Pirates are a likely explanation because valuables were taken. [True/False] = False
5. Some barrels of alcohol were empty. [True/False] = True
6. The writer prefers the most exciting explanation. [True/False] = False

=== READING · DISCUSS | Your answers
? Answer in your own words. Then compare with the model answer.
1. Why is the pirate theory unlikely? = Because nothing valuable had been taken from the ship.
2. Explain the alcohol theory in your own words. = Fumes from leaking barrels might have made the captain fear an explosion, so he moved everyone to the lifeboat to wait at a safe distance, and the boat was lost.
3. What lesson does the writer draw from the story? = When we don't have enough evidence, the simplest and least exciting explanation is usually the most likely.
4. Which theory do you find most plausible? Why? = Open answer: for example, the faulty instrument, because it explains why an experienced captain left a ship that wasn't sinking.

=== EXERCISE 3 | What must have happened?
? Complete with must have, might have or can't have + the verb.
1. Anna isn't here. She ___ (forget) about the meeting. (I'm almost sure) = must have forgotten
2. Tom ___ (take) your laptop — he was on holiday all week. = can't have taken
3. I don't know why the flight was late. There ___ (be) a storm. (perhaps) = might have been / may have been / could have been
4. The window is broken and the TV is gone. Someone ___ (break) in. = must have broken
5. She didn't reply. She ___ (not / see) my message. (perhaps) = might not have seen / may not have seen

=== SPEAKING · DETECTIVES | Solve the case
Your teacher gives each group a short mystery with five clues (an empty office, a missing laptop, a strange email). Discuss what must have, might have and can't have happened. Present your solution — the most convincing team wins.

=== SPEAKING · DEBATE AND STORIES | Over to you
- Debate: "Some mysteries are better left unsolved." Choose a side; your teacher takes the other side.
- Argue the opposite: defend the most far-fetched theory you've heard.
- Tell your own story: something strange that happened to you that you still can't explain.

=== WRAP-UP | 60 seconds
In 60 seconds: describe a small mystery from your week (a lost item, a strange message) and say what must have happened.`,
  shortTask: { instructions: "Complete with must have, might have or can't have + the verb, or a word from the class.",
    questions: ["The streets are wet. It ___ in the night. (rain — I'm sure)", "She ___ the email — her phone was dead. (read — I'm sure she didn't)", "I don't know where he is. He ___ the train. (miss — perhaps)", "You look tired. You ___ late. (work — I'm sure)", "The idea that a monster did it is very far-___.", "The plane ___ from the radar and was never found.", "The famous photo was a ___ — someone made it with a computer.", "Let's not jump to ___ before we have all the facts."],
    answers: ["must have rained", "can't have read / couldn't have read", "might have missed / may have missed / could have missed", "must have worked / must have been working", "fetched", "vanished / disappeared", "hoax", "conclusions"] },
  longTask: { instructions: "Use at least six past modals of deduction and six words from the class.", writing: "Write about a famous mystery, or a mystery from your own life (180–220 words). Describe what happened and discuss the possible explanations. Which do you believe?", minWords: 180 },
  speakingTask: { questions: ["Describe a famous mystery. What do you think must have happened?", "Talk about a time you lost something. What might have happened to it?"] },
},
/* ---------------------------------------------------------------- 19 */
{
  title: "The four-day week",
  topic: "Productivity, trials and working time · comparatives (the more…, the more…; far, slightly, nowhere near)",
  slidesText: `=== The four-day week
style: dark
sub: The less time we have, the more we focus? Companies around the world have tested a four-day week. Was it far better, slightly better — or nowhere near as good as people hoped?

=== TODAY | By the end of this class, you can…
1) use advanced comparatives: the more…, the more…; far / much / slightly + comparative; nowhere near as… as
2) talk about productivity, working hours and wellbeing
3) compare results and data precisely
4) argue for or against a shorter working week

=== WARM-UP | Let's talk
- How many hours a week do you really work — and how many are productive?
- What would you do with an extra day off every week?
- Would you take a 20% pay cut for a four-day week?

=== NEW WORDS · 1 OF 2 | Work and productivity
| Word or phrase | Meaning | Example
|---|
| productivity | how much work is done in a period of time | Productivity rose by 10%.
| output | the amount produced | Output stayed the same.
| a trial / a pilot | a test for a limited time | The company ran a six-month pilot.
| burnout | exhaustion from long-term stress | Burnout fell during the trial.
| absenteeism | being away from work, often sick | Absenteeism dropped sharply.
| retain (staff) | keep employees | Shorter weeks help firms retain staff.
| cut down on | reduce | We cut down on unnecessary meetings.
| work-life balance | the balance between job and private life | My work-life balance has never been better.
| a trade-off | giving up one thing to get another | There's a trade-off between pay and free time.

=== NEW WORDS · 2 OF 2 | How big is the difference?
| Big difference | Small difference | No difference
|---|
| far / much / a lot / considerably more | slightly / a bit / marginally more | just as … as
| nowhere near as … as | not quite as … as | about the same as

=== EXERCISE 1 | Productivity vocabulary
? Choose the best word or phrase.
1. The company ran a six-month [pilot/output] before changing the rules. = pilot
2. Staff were less tired and [burnout/productivity] fell. = burnout
3. Fewer people called in sick — [absenteeism/retain] dropped. = absenteeism
4. We [cut down on/cut down] meetings to save time. = cut down on
5. Less money but more free time — it's a [trade-off/trial]. = trade-off
6. Good benefits help companies [retain/output] their best people. = retain

=== GRAMMAR · ADVANCED COMPARATIVES | Precise comparisons
| Structure | Example
|---|
| the + comparative…, the + comparative… | The shorter the meeting, the better the decisions.
| the more / the less + clause | The more you work, the less you get done.
| far / much / a lot / considerably + comparative | Staff were far happier than before.
| slightly / a bit / marginally + comparative | Revenue was slightly higher.
| nowhere near as… as / not nearly as… as | Five days is nowhere near as productive as people think.
| just as… as / twice as… as | Output was just as high as before.
| comparative and comparative | Meetings are getting longer and longer.
> Not: more better, very better → much better, far better.

=== EXERCISE 2 | Choose the comparative
? Choose the correct option.
1. [The less/The fewer] time we have, the more we focus. = The less
2. The new office is [far/very] bigger than the old one. = far
3. Sales were [slightly/nowhere] higher than last year — just 2%. = slightly
4. Working longer is [nowhere near as/not as much] productive as working smarter. = nowhere near as
5. The more I sleep, [the better/better] I work. = the better
6. Our meetings are getting [longer and longer/more and longer]. = longer and longer

=== READING · 1 OF 2 | Four days, same pay
> In 2022, around sixty companies in the United Kingdom took part in what was then the world's largest trial of a four-day working week. For six months, nearly 3,000 employees worked about 80% of their usual hours for 100% of their pay — on the condition that they kept output at the same level.
> The companies were very different: a fish-and-chip shop, software firms, a bank, marketing agencies, charities. Each designed its own version. Some gave everyone Friday off; others rotated days so the office was always open. Almost all of them cut down on meetings, which turned out to be one of the biggest sources of wasted time.

=== READING · 2 OF 2 | Four days, same pay
> The results surprised even some of the organisers. The great majority of companies decided to continue with the four-day week after the trial ended, and many made it permanent. Revenue stayed roughly the same — in many firms it was slightly higher. Employees reported far less burnout, better sleep and fewer sick days, and the number of people leaving their jobs fell considerably.
> Critics point out the limitations. The companies volunteered, so they were probably more open to the idea than average. And some jobs — in hospitals, schools or factories — are nowhere near as easy to compress as office work. A nurse can't simply see patients faster.
> Still, the trial challenged an old assumption: that the more hours people spend at work, the more they produce. For many teams, the opposite seemed closer to the truth.

=== READING · CHECK | True or false?
? Read the article. Is it true or false?
1. Employees in the trial worked fewer hours for the same pay. [True/False] = True
2. Every company gave all staff Friday off. [True/False] = False
3. Most companies continued after the trial. [True/False] = True
4. Revenue fell sharply in most firms. [True/False] = False
5. The companies were chosen at random. [True/False] = False
6. The writer says the model is equally easy for every job. [True/False] = False

=== READING · DISCUSS | Your answers
? Answer in your own words. Then compare with the model answer.
1. What was the condition for working fewer hours? = Employees had to keep their output at the same level as before.
2. What change did almost every company make, and why? = They cut down on meetings, because meetings were a big source of wasted time.
3. Why do critics say the results may be too positive? = The companies volunteered, so they were more open to the idea, and some jobs like nursing can't be compressed.
4. Would a four-day week work in your job? Why, or why not? = Open answer: for example, yes, if we had fewer meetings and clearer priorities; customer support would need a rota.

=== EXERCISE 3 | Compare the results
? Complete with one word.
1. The ___ we talk in meetings, the less we do. = more
2. After the trial, staff were ___ happier — almost everyone said so. = far / much
3. Revenue was ___ higher, by just 1%. = slightly / marginally
4. Output was just ___ high as before. = as
5. Long hours are ___ near as effective as people think. = nowhere

=== SPEAKING · THE PROPOSAL | Pitch it to the board
Design a four-day week for a real company (yours, or one your teacher gives you). How will it work? What's the trade-off? Present it to "the board" (your teacher) using at least four advanced comparatives. The board asks tough questions.

=== SPEAKING · DEBATE AND STORIES | Over to you
- Debate: "The four-day week should be the law." Choose a side; your teacher takes the other side.
- Argue the opposite: defend the traditional five-day week.
- Tell your own story: the most and least productive week you've ever had.

=== WRAP-UP | 60 seconds
In 60 seconds: compare your working life now with five years ago, using at least three advanced comparatives.`,
  shortTask: { instructions: "Complete with one word, or a word from the class.",
    questions: ["The ___ you practise, the better you get.", "The new system is ___ faster than the old one — twice as fast.", "Prices are only ___ higher than last year.", "Working at night is nowhere ___ as productive as working in the morning.", "The company ran a six-month ___ of the new hours.", "More free time, but less money — it's a trade-___.", "Long hours and stress can lead to ___.", "We need to cut ___ on unnecessary meetings."],
    answers: ["more", "much / far", "slightly / marginally", "near", "pilot / trial", "off", "burnout", "down"] },
  longTask: { instructions: "Use at least six advanced comparatives and six words from the class.", writing: "Write a proposal to your manager (180–220 words) for a change to working time in your team: a four-day week, flexible hours or fewer meetings. Compare the situation now and after the change.", minWords: 180 },
  speakingTask: { questions: ["Would you prefer a four-day week with the same pay or a five-day week with 20% more pay? Explain.", "Compare how productive you are at different times of the day or week."] },
},
/* ---------------------------------------------------------------- 20 */
{
  title: "Wish you were here",
  topic: "Overtourism and how we travel · wish and if only",
  slidesText: `=== Wish you were here
style: dark
sub: I wish there weren't so many tourists. If only I'd come here twenty years ago! When the places we love are loved too much — and how to talk about wishes and regrets.

=== TODAY | By the end of this class, you can…
1) use wish / if only + past simple, past perfect and would
2) talk about travel, tourism and its effects on places
3) express regrets and complaints naturally
4) suggest solutions to overtourism

=== WARM-UP | Let's talk
- What's the most crowded place you've ever visited?
- Do you prefer famous places or places nobody knows?
- Would you pay a fee to enter a city?

=== NEW WORDS · 1 OF 2 | Tourism
| Word or phrase | Meaning | Example
|---|
| overtourism | too many tourists in one place | Venice is a symbol of overtourism.
| a day-tripper | a visitor who doesn't stay overnight | Day-trippers spend very little money.
| off the beaten track | away from popular places | We found a village off the beaten track.
| a tourist trap | a place that overcharges tourists | That restaurant is a tourist trap.
| short-term rental | renting a flat to visitors for a few nights | Short-term rentals push up rents for locals.
| locals / residents | the people who live there | Locals are moving out of the old town.
| peak season | the busiest time of year | Prices double in peak season.
| a cruise ship | a big ship for holidays | Thousands arrive on cruise ships every day.
| a tourist tax | money visitors pay to a city | The city introduced a tourist tax.

=== NEW WORDS · 2 OF 2 | Wishes and regrets
| Structure | Use | Example
|---|
| wish + past simple | present situation you'd like to be different | I wish I lived by the sea.
| wish + past perfect | past regret | I wish I had visited before it got so busy.
| wish + would | annoying behaviour; wanting others to change | I wish people would stop shouting.
| if only… | a stronger wish | If only we had more time!

=== EXERCISE 1 | Tourism vocabulary
? Choose the best word or phrase.
1. The beach was so crowded — a clear case of [overtourism/off the beaten track]. = overtourism
2. That café charges €12 for a coffee. It's a real [tourist trap/peak season]. = tourist trap
3. We stayed in a quiet village [off the beaten track/on the beaten track]. = off the beaten track
4. [Short-term rentals/Day-trippers] have pushed up rents in the city centre. = Short-term rentals
5. Prices are lower if you avoid [peak season/a tourist tax]. = peak season
6. Many [locals/cruise ships] can no longer afford to live in the old town. = locals

=== GRAMMAR · WISH AND IF ONLY | Wanting things to be different
| You say… | It means…
|---|
| I wish I had more holidays. | I don't have many holidays now.
| I wish it wasn't / weren't so crowded. | It is crowded now.
| I wish we had booked earlier. | We didn't book early (past).
| I wish you would stop checking your phone. | You keep checking it — it annoys me.
| If only I could speak Italian! | I can't (strong wish).
> Don't use would for your own wishes: I wish I could come (not: I wish I would come).
> wish + would is for things outside your control or other people's behaviour.

=== EXERCISE 2 | Choose the form
? Choose the correct option.
1. I wish I [had/have] more time to travel. = had
2. I wish we [had stayed/stayed] longer in Lisbon last summer. = had stayed
3. I wish tourists [would stop/stopped] throwing rubbish on the beach. = would stop
4. If only I [could/can] speak Spanish! = could
5. I wish it [weren't/isn't] so expensive to fly. = weren't
6. She wishes she [hadn't booked/didn't book] that hotel — it was awful. = hadn't booked

=== READING · 1 OF 2 | Too much of a good thing
> Every year, millions of visitors pour into a small number of famous destinations. In Venice, there are days when tourists outnumber residents many times over. In Barcelona, residents have marched through the streets with signs telling visitors to go home. In Amsterdam, the city has even run campaigns asking certain kinds of party tourists to stay away.
> The problems are familiar. Short-term rentals turn homes into hotels, pushing up rents until locals can no longer afford to live in the centre. Day-trippers and cruise passengers crowd the streets but spend relatively little. Traditional shops are replaced by souvenir stands. "I wish I could buy bread in my own street," one Venetian resident said. "Now it's all masks and magnets."

=== READING · 2 OF 2 | Too much of a good thing
> Cities are fighting back. Venice has started charging day-trippers an entry fee on its busiest days. Several cities have limited new short-term rentals or banned them in certain districts. Others are spreading visitors out, promoting lesser-known neighbourhoods and towns off the beaten track.
> Not everyone agrees. Business owners point out that tourism pays salaries, and that many residents depend on it. Some critics argue that entry fees turn cities into theme parks — places you visit, not places where people live.
> Perhaps the answer lies partly with travellers themselves: travelling outside peak season, staying longer, spending locally and treating a city as somebody's home. As one tour guide put it: "I don't wish tourists would stop coming. I wish they would come differently."

=== READING · CHECK | True or false?
? Read the article. Is it true or false?
1. In Venice, tourists sometimes outnumber residents. [True/False] = True
2. Residents in Barcelona have protested against tourism. [True/False] = True
3. Day-trippers usually spend a lot of money. [True/False] = False
4. Venice charges day-trippers a fee on its busiest days. [True/False] = True
5. Everyone agrees that entry fees are a good idea. [True/False] = False
6. The tour guide wishes tourists would stop coming. [True/False] = False

=== READING · DISCUSS | Your answers
? Answer in your own words. Then compare with the model answer.
1. How do short-term rentals affect locals? = They turn homes into tourist flats, which pushes up rents until local people can't afford to live in the centre.
2. What does the Venetian resident mean about bread? = Ordinary shops for residents have been replaced by souvenir shops for tourists.
3. Why do some critics dislike entry fees? = They think fees turn cities into theme parks rather than living places.
4. What could you do to be a better tourist? = Open answer: for example, travel outside peak season, stay longer, and use local shops and restaurants.

=== EXERCISE 3 | Make a wish
? Write the verb in the right form after wish / if only.
1. It's raining again. I wish it ___ (stop). = would stop
2. I'm so tired. I wish I ___ (go) to bed earlier last night. = had gone / 'd gone
3. I wish I ___ (live) closer to the mountains. = lived
4. If only I ___ (can) take a year off to travel! = could
5. I wish my neighbours ___ (not / play) loud music every night. = wouldn't play / would not play

=== SPEAKING · TOWN MEETING | Our city, our rules
Role-play a town meeting in a popular tourist city. Choose two roles (a hotel owner, a resident, a taxi driver, a tourist); your teacher is the mayor. Say what each person wishes were different. Agree on three new rules.

=== SPEAKING · DEBATE AND STORIES | Over to you
- Debate: "Popular cities should limit the number of tourists." Choose a side; your teacher takes the other side.
- Argue the opposite: defend cruise ships and day-trippers.
- Tell your own story: a trip you wish you had done differently.

=== WRAP-UP | 60 seconds
In 60 seconds: three things you wish were different about how you travel — and one thing you wish you had done on your last holiday.`,
  shortTask: { instructions: "Write the verb in the right form after wish / if only, or a word from the class.",
    questions: ["I wish I ___ more free time. (have)", "I wish we ___ that hotel. It was terrible! (not / book)", "I wish people ___ so loudly on the train. (not / talk)", "If only I ___ speak Italian! (can)", "That restaurant is a real tourist ___ — everything is overpriced.", "We stayed in a village off the beaten ___.", "Prices are much higher in ___ season.", "Short-term ___ have pushed up rents in the city centre."],
    answers: ["had", "hadn't booked / had not booked", "wouldn't talk / would not talk", "could", "trap", "track", "peak", "rentals"] },
  longTask: { instructions: "Use wish / if only at least five times (present, past and would), and six words from the class.", writing: "Write a letter to the mayor of a popular tourist city (180–220 words), as a resident or as a visitor. Describe the problems and suggest solutions.", minWords: 180 },
  speakingTask: { questions: ["Describe a place you visited that was too crowded. What do you wish had been different?", "Talk about three things you wish you could change about your life right now."] },
},
/* ---------------------------------------------------------------- 21 */
{
  title: "Generations at work",
  topic: "Boomers, millennials and Gen Z in one team · contrast (although, despite, whereas, however)",
  slidesText: `=== Generations at work
style: dark
sub: Although they grew up in different worlds, they work at the same desks. Whereas one generation calls, another texts. How to talk about differences — and what we have in common.

=== TODAY | By the end of this class, you can…
1) express contrast with although, even though, despite, in spite of, whereas, while and however
2) talk about generations and stereotypes at work
3) compare attitudes to work, technology and careers
4) argue about stereotypes with nuance

=== WARM-UP | Let's talk
- Which generation do you belong to? Do you feel typical?
- What can younger colleagues learn from older ones — and the other way round?
- Phone call, email or message: what do you prefer at work?

=== NEW WORDS · 1 OF 2 | Generations
| Word or phrase | Meaning | Example
|---|
| baby boomers | people born roughly 1946–1964 | Many baby boomers are retiring.
| Generation X | born roughly 1965–1980 | Generation X grew up with the first computers.
| millennials | born roughly 1981–1996 | Millennials entered work during a recession.
| Gen Z | born roughly 1997–2012 | Gen Z grew up with smartphones.
| a stereotype | a fixed, simple idea about a group | That's just a stereotype.
| a generation gap | differences between older and younger people | There's a generation gap in our team.
| tech-savvy | good with technology | She's very tech-savvy.
| loyal (to a company) | staying with one employer | My father was loyal to one company for 40 years.
| a mentor / reverse mentoring | an experienced adviser / a younger person advising an older one | Our CEO has a reverse mentor aged 24.

=== NEW WORDS · 2 OF 2 | Contrast words
| Word | Pattern | Example
|---|
| although / even though | + clause | Although she's 60, she's very tech-savvy.
| despite / in spite of | + noun or -ing | Despite being young, he's very calm.
| whereas / while | + clause (comparing two things) | My parents call, whereas I text.
| however / on the other hand | new sentence, with a comma | Gen Z is tech-savvy. However, they may lack experience.

=== EXERCISE 1 | Generations vocabulary
? Choose the best word or phrase.
1. "Young people don't want to work hard" is just a [stereotype/mentor]. = stereotype
2. My grandma uses three apps and a smartwatch — she's very [tech-savvy/loyal]. = tech-savvy
3. A 25-year-old teaches the CEO about social media. That's [reverse mentoring/generation gap]. = reverse mentoring
4. My father worked for the same company for 35 years. He was very [loyal/savvy]. = loyal
5. Our team has people from 22 to 64 — there's quite a [generation gap/stereotype]. = generation gap
6. People born in the late 1990s and 2000s are often called [Gen Z/baby boomers]. = Gen Z

=== GRAMMAR · CONTRAST | although, despite, whereas, however
| Linker | Correct | Wrong
|---|
| although + clause | Although it was late, we kept working. | Although the late hour, we…
| despite + noun / -ing | Despite the late hour, we kept working. | Despite it was late, we…
| despite the fact that + clause | Despite the fact that it was late, we kept working. | -
| whereas / while (two different things) | I prefer calls, whereas my son prefers messages. | -
| however (new sentence) | It was late. However, we kept working. | It was late, however we kept working.
> in spite of = despite (in spite of being tired).
> even though is stronger than although: Even though she had no experience, she got the job.

=== EXERCISE 2 | Choose the linker
? Choose the correct option.
1. [Although/Despite] he's only 23, he manages a team of ten. = Although
2. [Despite/Although] having no degree, she became a director. = Despite
3. My boss loves meetings, [whereas/despite] I prefer email. = whereas
4. The job is well paid. [However/Although], the hours are long. = However
5. [In spite of/Even though] the rain, we went for a walk. = In spite of
6. [Even though/Despite] I've lived here for years, I still get lost. = Even though

=== READING · 1 OF 2 | Four generations, one office
> For the first time in history, many workplaces include four generations working side by side: baby boomers close to retirement, Generation X in senior roles, millennials managing teams, and Gen Z just starting out. Articles and training courses love to describe the differences. Boomers are supposedly loyal and formal, whereas millennials want purpose and feedback, and Gen Z won't answer the phone.
> Some of these patterns have a basis in experience. People who started work before email often prefer face-to-face conversations, while people who grew up with smartphones may find unexpected calls stressful. Younger workers, who often entered the job market during economic crises, have reason to be less loyal to employers who might not be loyal to them.

=== READING · 2 OF 2 | Four generations, one office
> However, many researchers warn against taking generational labels too seriously. Large studies have found that the differences between generations at work are often small — much smaller than the differences between individuals of the same age. A 25-year-old and a 60-year-old in the same job frequently want the same things: fair pay, respect, interesting work and a manager who listens.
> What looks like a generation gap is often a life-stage gap. Young people of every era have changed jobs more often, because they are still finding their place. Older workers of every era have valued stability, because they have families and mortgages.
> Despite the stereotypes, mixed-age teams can be a real strength, combining experience with fresh perspectives. The key, as one HR director said, is curiosity: "Ask people what they need. Don't guess from their birth year."

=== READING · CHECK | True or false?
? Read the article. Is it true or false?
1. Many workplaces now have four generations working together. [True/False] = True
2. The article says all stereotypes are completely invented. [True/False] = False
3. Large studies found big differences between generations. [True/False] = False
4. A 25-year-old and a 60-year-old often want similar things at work. [True/False] = True
5. Young people only started changing jobs often in recent years. [True/False] = False
6. The HR director recommends asking people what they need. [True/False] = True

=== READING · DISCUSS | Your answers
? Answer in your own words. Then compare with the model answer.
1. Why might younger workers be less loyal to employers? = Because many started work during economic crises and saw that companies might not be loyal to them.
2. What is a "life-stage gap"? = Differences that come from someone's age and situation in life (starting a career, having a family) rather than from the generation they were born in.
3. Why can mixed-age teams be a strength? = They combine the experience of older workers with the new ideas and skills of younger ones.
4. Which generational stereotype do you think is least true? = Open answer: for example, that older people can't use technology — my 65-year-old colleague is the best at Excel.

=== EXERCISE 3 | Join the ideas
? Complete with one linker.
1. ___ he's 65, he learns new software faster than anyone. = Although / Even though / While
2. ___ her young age, she was promoted to manager. = Despite / In spite of
3. I like working in the office, ___ my sister prefers working from home. = whereas / while
4. The salary is good. ___, there's no flexibility. = However
5. In spite ___ being nervous, she gave a great presentation. = of

=== SPEAKING · STEREOTYPE BUSTERS | True or false for you?
Your teacher reads ten common stereotypes about generations ("Young people can't write emails", "Older people hate change"). Agree or disagree using contrast linkers and examples from your own life: "Although some…, in my experience…".

=== SPEAKING · DEBATE AND STORIES | Over to you
- Debate: "Generational differences at work are mostly a myth." Choose a side; your teacher takes the other side.
- Argue the opposite: describe the typical person of your generation and defend the stereotype.
- Tell your own story: something you learned from a much older or much younger colleague.

=== WRAP-UP | 60 seconds
In 60 seconds: compare your working life with your parents' working life using five different contrast linkers.`,
  shortTask: { instructions: "Complete with one linker, or write a word from the class.",
    questions: ["___ she's only 25, she runs her own company.", "___ the noise, I managed to finish the report.", "I prefer calling, ___ my kids prefer texting.", "The pay is good. ___, the hours are very long.", "\"All young people are lazy\" is just a ___.", "My grandfather is very tech-___ — he even makes videos.", "In our company, a young employee is the CEO's reverse ___.", "My dad was ___ to one company all his working life."],
    answers: ["Although / Even though / While", "Despite / In spite of", "whereas / while", "However", "stereotype", "savvy", "mentor", "loyal"] },
  longTask: { instructions: "Use at least six different contrast linkers and six words from the class.", writing: "Write an essay (180–220 words): \"Are the differences between generations at work real or just stereotypes?\" Use examples from your experience.", minWords: 180 },
  speakingTask: { questions: ["How is your working life different from your parents' working life?", "Describe a time you worked with someone much older or younger than you. What did you learn?"] },
},
/* ---------------------------------------------------------------- 22 */
{
  title: "Back the idea",
  topic: "Crowdfunding, promises and risk · reporting verbs (promise, refuse, warn, admit, deny)",
  slidesText: `=== Back the idea
style: dark
sub: The founders promised to deliver by Christmas. Then they admitted there was a problem. Crowdfunding, risk and trust — and the reporting verbs that tell the whole story.

=== TODAY | By the end of this class, you can…
1) use reporting verbs with the right pattern: promise to, warn someone not to, admit -ing, accuse someone of
2) summarise what people said without quoting every word
3) talk about crowdfunding, start-ups and investment
4) evaluate a project pitch and decide whether to back it

=== WARM-UP | Let's talk
- Have you ever supported a project on a crowdfunding website?
- Would you give money to a stranger's idea? What would you need to know?
- What's a product you'd love someone to invent?

=== NEW WORDS · 1 OF 2 | Crowdfunding
| Word or phrase | Meaning | Example
|---|
| crowdfunding | raising money from many people online | They raised €50,000 through crowdfunding.
| back / a backer | support with money / a supporter | Over 5,000 people backed the project.
| a pitch | a short presentation to win support | Her pitch was clear and convincing.
| a reward | what backers get in return | The reward was the first version of the product.
| a target / a goal | the amount of money needed | They reached their target in two days.
| a prototype | a first working model | They showed a prototype in the video.
| a setback | a problem that delays progress | The project had several setbacks.
| fall through | fail to happen | The deal fell through at the last minute.
| deliver on (a promise) | do what you promised | They didn't deliver on their promises.

=== NEW WORDS · 2 OF 2 | Reporting verbs
| Pattern | Verbs | Example
|---|
| verb + to-infinitive | promise, agree, refuse, offer, threaten | They promised to deliver in May.
| verb + object + to-infinitive | warn, advise, persuade, remind, encourage | She warned us not to invest everything.
| verb + -ing | admit, deny, suggest, recommend | He admitted making a mistake.
| verb + preposition + -ing | apologise for, insist on, accuse someone of, blame someone for | They apologised for the delay.

=== EXERCISE 1 | Crowdfunding vocabulary
? Choose the best word or phrase.
1. They showed a working [prototype/target] in the video. = prototype
2. Over 10,000 people [backed/pitched] the project. = backed
3. They reached their [target/setback] of €20,000 in just two days. = target
4. A factory problem was a big [setback/reward] for the team. = setback
5. The investment deal [fell through/delivered on] at the last minute. = fell through
6. Backers were angry because the company didn't [deliver on/fall through] its promises. = deliver on

=== GRAMMAR · REPORTING VERBS | Summarising what people said
| Direct speech | Reported with a reporting verb
|---|
| "We'll ship in May." | They promised to ship in May.
| "Don't put all your money into one project." | She warned us not to put all our money into one project.
| "Yes, we made a mistake." | He admitted making a mistake. / He admitted that they had made a mistake.
| "We didn't hide anything." | They denied hiding anything.
| "You lied to us!" | The backers accused them of lying.
| "We're very sorry for the delay." | They apologised for the delay.
| "I won't give a refund." | He refused to give a refund.
> Reporting verbs summarise the speaker's intention — you don't need to repeat every word.
> Negative: warn someone not to, promise not to, admit not doing.

=== EXERCISE 2 | Choose the pattern
? Choose the correct option.
1. The founders promised [to deliver/delivering] the product by June. = to deliver
2. The manager admitted [making/to make] a mistake. = making
3. My friend warned me [not to invest/not investing] all my savings. = not to invest
4. They denied [hiding/to hide] the problems. = hiding
5. The backers accused the company [of lying/to lie]. = of lying
6. The CEO refused [to answer/answering] any questions. = to answer

=== READING · 1 OF 2 | The watch that started it all
> In April 2012, a small team led by a young engineer named Eric Migicovsky put a video on the crowdfunding site Kickstarter. They had built a smartwatch called Pebble that connected to a phone and showed messages on a simple screen. They set a target of 100,000 dollars.
> They reached it in about two hours. By the end of the campaign, nearly 69,000 backers had pledged over ten million dollars — at that time, the largest amount ever raised on the site. Investors had refused to fund the idea; ordinary people had decided to back it instead.

=== READING · 2 OF 2 | The watch that started it all
> Success brought new problems. The team had promised to deliver the watches in September, but they had never manufactured anything at this scale. There were setbacks with factories and parts, and they had to admit that the watches would be late. Some backers accused them of overpromising; most, however, were patient, because the team kept them informed with regular updates. The first watches arrived in early 2013.
> Pebble went on to sell over a million watches and ran even bigger crowdfunding campaigns. But competition from giant tech companies grew, and in 2016 the company sold its technology and stopped making watches.
> The story is often told as a lesson. Crowdfunding can prove that people want a product before it exists. But backers aren't customers in a shop: they are taking a risk. Experts advise backers to check for a working prototype, a realistic timeline and a team that has delivered something before — and warn them never to pledge more than they can afford to lose.

=== READING · CHECK | True or false?
? Read the article. Is it true or false?
1. The Pebble team's target was 100,000 dollars. [True/False] = True
2. It took weeks to reach the target. [True/False] = False
3. Investors had refused to fund the project. [True/False] = True
4. The watches were delivered on time in September. [True/False] = False
5. Pebble continued making watches until today. [True/False] = False
6. Experts warn backers not to pledge more than they can afford to lose. [True/False] = True

=== READING · DISCUSS | Your answers
? Answer in your own words. Then compare with the model answer.
1. Why was the campaign so remarkable? = It reached its target in about two hours and raised over ten million dollars, the largest amount on the site at that time.
2. Why were most backers patient despite the delay? = Because the team kept them informed with regular, honest updates.
3. What is the difference between a backer and a customer? = A customer buys a finished product; a backer pays in advance for something that may be late or may never arrive, so they take a risk.
4. Would you back a project like this? What would you check first? = Open answer: for example, yes, but only if I saw a working prototype and the team had built something before.

=== EXERCISE 3 | Report it
? Complete with one word (a verb or preposition).
1. "I'll pay you back next week." → He ___ to pay me back next week. = promised
2. "Don't touch that button!" → She warned me not ___ touch the button. = to
3. "Yes, I broke the vase." → He admitted ___ the vase. = breaking
4. "We're sorry for the delay." → They apologised ___ the delay. = for
5. "You copied my idea!" → She accused him ___ copying her idea. = of

=== SPEAKING · THE PITCH | Dragons' den
Invent a product and pitch it to your teacher in 90 seconds: the problem, the solution, the prototype, the reward for backers. Your teacher asks hard questions and decides whether to back it. Afterwards, report the meeting: "They promised to…", "We warned them not to…".

=== SPEAKING · DEBATE AND STORIES | Over to you
- Debate: "Crowdfunding is gambling, not investing." Choose a side; your teacher takes the other side.
- Argue the opposite: defend a project that failed — what did backers still get?
- Tell your own story: a promise someone made to you that they didn't keep (or did, against the odds).

=== WRAP-UP | 60 seconds
In 60 seconds: summarise a recent conversation or meeting using at least four reporting verbs.`,
  shortTask: { instructions: "Write the verb in the right form, or a word from the class.",
    questions: ["The company promised ___ the money back. (pay)", "He admitted ___ the documents. (lose)", "My bank warned me not ___ the link in the email. (click)", "She apologised ___ being late. (preposition)", "Over 3,000 people ___ the project on Kickstarter.", "They showed a working ___ in their video.", "The deal fell ___ at the last minute.", "The delay was a big ___ for the start-up."],
    answers: ["to pay", "losing / having lost", "to click", "for", "backed", "prototype", "through", "setback"] },
  longTask: { instructions: "Use at least six reporting verbs with the correct patterns, and six words from the class.", writing: "Write a news article (180–220 words) about a crowdfunding project — real or invented — that ran into problems. Report what the founders promised, admitted and denied, and how the backers reacted.", minWords: 180 },
  speakingTask: { questions: ["Pitch an idea for a product or service you'd like to crowdfund. Why should people back it?", "Report a recent conversation with a colleague or friend, using at least four reporting verbs."] },
},
/* ---------------------------------------------------------------- 23 */
{
  title: "Mental health at work",
  topic: "Wellbeing, burnout and talking openly · phrasal verbs",
  slidesText: `=== Mental health at work
style: dark
sub: He'd been bottling it up for months. Then he burned out. Talking openly about stress, burnout and wellbeing — with the phrasal verbs people really use.

=== TODAY | By the end of this class, you can…
1) use phrasal verbs about stress and wellbeing: burn out, bottle up, open up, cut back on, talk through
2) recognise signs of stress and burnout
3) talk about mental health respectfully and clearly
4) suggest what companies and colleagues can do

=== WARM-UP | Let's talk
- What helps you relax after a stressful day?
- Is it easy to talk about stress at your workplace?
- How do you know when a colleague is having a hard time?

=== NEW WORDS · 1 OF 2 | Wellbeing and stress
| Word or phrase | Meaning | Example
|---|
| wellbeing | being healthy and happy | Employee wellbeing is a priority.
| exhausted | extremely tired | I was exhausted after the project.
| overwhelmed | feeling there's too much to deal with | She felt overwhelmed by emails.
| a stigma | a feeling of shame society attaches to something | There's still a stigma around mental illness.
| a boundary | a limit you set | I've set a boundary: no emails after 7.
| resilience | the ability to recover from difficulties | Resilience can be learned.
| a sick day / time off | a day away from work because you're ill | She took two weeks off.
| support | help, kindness | Her team gave her a lot of support.
| a warning sign | a signal that something is wrong | Poor sleep can be a warning sign.

=== NEW WORDS · 2 OF 2 | Phrasal verbs
| Phrasal verb | Meaning | Example
|---|
| burn out | become exhausted from too much work | He burned out after two years of 70-hour weeks.
| bottle up | keep feelings inside | Don't bottle up your feelings.
| open up (to someone) | start talking about private feelings | She finally opened up to her manager.
| talk something through | discuss something in detail | Let's talk it through over coffee.
| cut back on | reduce | I've cut back on caffeine.
| switch off | stop thinking about work | I find it hard to switch off at weekends.
| cheer someone up | make someone happier | Her message cheered me up.
| look out for | pay attention to someone's wellbeing | Look out for your colleagues.

=== EXERCISE 1 | Wellbeing vocabulary
? Choose the best word or phrase.
1. After months of 12-hour days, she [burned out/cut back]. = burned out
2. Don't [bottle up/open up] your stress — talk to someone. = bottle up
3. I've decided to [cut back on/switch off] coffee and sugar. = cut back on
4. There's still a [stigma/boundary] around asking for help. = stigma
5. I can't [switch off/burn out] at weekends — I keep checking emails. = switch off
6. He felt completely [overwhelmed/resilient] by the number of tasks. = overwhelmed

=== GRAMMAR · PHRASAL VERBS | Where does the object go?
| Type | Rule | Example
|---|
| separable (with a noun) | before or after the particle | Let's talk the problem through. / Let's talk through the problem.
| separable (with a pronoun) | pronoun goes in the middle | Let's talk it through. (not: talk through it)
| inseparable | object always after | Look out for your colleagues. · She looked out for me.
| three-part verbs | never separated | I've cut back on sugar. · I can't put up with the noise.
| intransitive (no object) | no object | He burned out. · She finally opened up.
> Dictionaries show separable verbs with "sth" in the middle: cheer sb up, bottle sth up.

=== EXERCISE 2 | Word order
? Choose the correct option.
1. I'm worried about the project. Can we [talk it through/talk through it]? = talk it through
2. Your message really [cheered me up/cheered up me]. = cheered me up
3. Good managers [look out for their team/look their team out for]. = look out for their team
4. He's been [bottling it up/bottling up it] for months. = bottling it up
5. I need to [cut back on sugar/cut sugar back on]. = cut back on sugar
6. She didn't want to [open up/open it up] to anyone. = open up

=== READING · 1 OF 2 | Before the burnout
> For two years, Michał was the person everyone relied on. He answered emails at midnight, took on every extra project and never said no. His manager called him "the engine of the team". What nobody knew was that he hadn't slept properly for months, had stopped seeing friends, and felt a knot of anxiety every Sunday evening.
> He kept bottling it up. "I thought if I admitted I was struggling, people would think I was weak," he says. Then, one Monday morning, he sat in his car outside the office and simply couldn't go in. His doctor signed him off for six weeks with burnout.

=== READING · 2 OF 2 | Before the burnout
> The World Health Organization describes burnout as a result of chronic workplace stress that hasn't been successfully managed. Its signs are exhaustion, mental distance from your job — including feeling negative or cynical about it — and reduced effectiveness at work. Crucially, it isn't a personal weakness. It usually develops when people face too much work, too little control, or too little support for too long.
> When Michał came back, things changed. He opened up to his manager, who admitted she had missed the warning signs. Together they talked through his workload and cut back on his projects. He set boundaries: no emails after 7 p.m., and a real lunch break. His company started training managers to spot the signs of stress and to check in with their teams regularly.
> "The strange thing," Michał says, "is that I do better work now. I just don't do all of it."

=== READING · CHECK | True or false?
? Read the article. Is it true or false?
1. Michał often worked very late. [True/False] = True
2. His colleagues knew he was struggling. [True/False] = False
3. He was afraid of looking weak. [True/False] = True
4. The WHO describes burnout as a personal weakness. [True/False] = False
5. His manager had noticed all the warning signs. [True/False] = False
6. Michał says he does better work now. [True/False] = True

=== READING · DISCUSS | Your answers
? Answer in your own words. Then compare with the model answer.
1. What were the warning signs in Michał's story? = He wasn't sleeping properly, had stopped seeing friends, felt anxious every Sunday evening and was working all the time.
2. According to the article, what usually causes burnout? = Too much work, too little control or too little support over a long time — not personal weakness.
3. What changed when Michał came back? = He talked openly to his manager, his workload was reduced, he set boundaries, and the company trained managers to notice stress.
4. What can a team do to look out for each other? = Open answer: for example, check in regularly, share the workload fairly, and not send messages late at night.

=== EXERCISE 3 | Complete the phrasal verb
? Write one word.
1. If you keep working 70 hours a week, you'll burn ___. = out
2. It's not healthy to bottle your feelings ___. = up
3. She finally opened ___ to her best friend. = up
4. I'm trying to cut back ___ screen time. = on
5. Let's talk it ___ before we decide. = through

=== SPEAKING · ADVICE | What would you say?
Your teacher gives you three short situations: a colleague who works every weekend, a friend who never talks about problems, a manager who sends messages at midnight. Decide what to say to each person. Use at least five phrasal verbs.

=== SPEAKING · DEBATE AND STORIES | Over to you
- Debate: "Mental health is a private matter, not the employer's business." Choose a side; your teacher takes the other side.
- Argue the opposite: why might "wellbeing programmes" sometimes do more harm than good?
- Tell your own story: something that helps you switch off after a hard day.

=== WRAP-UP | 60 seconds
In 60 seconds: describe your personal plan for a less stressful month, using at least four phrasal verbs.`,
  shortTask: { instructions: "Complete the phrasal verb with one word, or write a word from the class.",
    questions: ["After three years without a holiday, he burned ___.", "Don't bottle your feelings ___ — talk to someone.", "I've decided to cut ___ on coffee.", "Good friends look out ___ each other.", "There's still a ___ around mental illness in many workplaces.", "I've set a clear ___: no work emails at weekends.", "Poor sleep can be an early warning ___ of stress.", "She felt completely ___ by the amount of work."],
    answers: ["out", "up", "back", "for", "stigma", "boundary", "sign", "overwhelmed"] },
  longTask: { instructions: "Use at least eight phrasal verbs and six words from the class.", writing: "Write an article for your company newsletter (180–220 words): \"How to look after your mental health at work.\" Give practical advice for employees and managers.", minWords: 180 },
  speakingTask: { questions: ["What do you do to switch off and relax after a stressful day?", "What can companies do to support their employees' mental health?"] },
},
/* ---------------------------------------------------------------- 24 */
{
  title: "Your next chapter",
  topic: "Careers, ambitions and turning points · mixed conditionals · course review",
  slidesText: `=== Your next chapter
style: dark
sub: If I hadn't learned English, I wouldn't be in this job now. If I were braver, I would have applied. Looking back, looking forward — and connecting the past and present with mixed conditionals.

=== TODAY | By the end of this class, you can…
1) use mixed conditionals to connect past and present
2) talk about career paths, ambitions and turning points
3) reflect on your progress and set new goals
4) review the key grammar of the B2 course

=== WARM-UP | Let's talk
- How did you end up in your current job or field of study?
- What would you be doing now if you had chosen a different path?
- What's your next big goal?

=== NEW WORDS · 1 OF 2 | Career paths
| Word or phrase | Meaning | Example
|---|
| a career path | the route your career takes | My career path hasn't been straight.
| a career change | moving to a completely different job | At 40 she made a career change.
| climb the ladder | get promoted step by step | He climbed the ladder from intern to director.
| a stepping stone | a step towards something bigger | This job is a stepping stone.
| take the plunge | finally do something risky | I took the plunge and started my own business.
| upskill / reskill | learn new skills / learn skills for a new job | Many workers need to reskill.
| a comfort zone | a situation where you feel safe | Step out of your comfort zone.
| headhunt | approach someone to offer a job | She was headhunted by a rival firm.
| have a lot on your plate | have a lot to deal with | I can't take on more — I have a lot on my plate.

=== NEW WORDS · 2 OF 2 | Talking about the future
| Phrase | Example
|---|
| I'm thinking of… | I'm thinking of doing an MBA.
| I'm determined to… | I'm determined to pass the C1 exam.
| I'd love to… one day | I'd love to work abroad one day.
| My long-term goal is to… | My long-term goal is to run my own team.
| I'm torn between… and… | I'm torn between staying and leaving.

=== EXERCISE 1 | Career vocabulary
? Choose the best word or phrase.
1. After ten years in banking, she made a [career change/stepping stone] and became a teacher. = career change
2. He started as an intern and slowly [climbed the ladder/took the plunge]. = climbed the ladder
3. I see this job as a [stepping stone/comfort zone] to something bigger. = stepping stone
4. I finally [took the plunge/headhunted] and moved to London. = took the plunge
5. A rival company [headhunted/upskilled] our best engineer. = headhunted
6. With AI changing everything, many people need to [reskill/climb]. = reskill

=== GRAMMAR · MIXED CONDITIONALS | Past and present together
| Type | Form | Example
|---|
| past cause → present result | If + past perfect, would + verb | If I hadn't moved to Warsaw, I wouldn't have this job now.
| present situation → past result | If + past simple, would have + past participle | If I were more confident, I would have applied for the job.
| past cause → present activity | If + past perfect, would be + -ing | If she hadn't left the bank, she'd still be working there.
> Look at the time of each half: the if-clause and the result can be in different times.
> Present results often have now, today, still; past results have then, last year, in 2015.

=== EXERCISE 2 | Mixed conditionals
? Choose the correct form.
1. If I hadn't learned English, I [wouldn't be/wouldn't have been] in this job now. = wouldn't be
2. If he [were/had been] more organised, he wouldn't have missed the deadline yesterday. = were
3. If we had bought that flat in 2015, we [would be/would have been] rich now. = would be
4. If I [spoke/had spoken] German, I would have applied for the job in Berlin. = spoke
5. If she hadn't taken the plunge, she [would still work/would still be working] in a bank. = would still be working
6. If I [weren't/hadn't been] so shy, I would have asked her out years ago. = weren't

=== READING · 1 OF 2 | Three turning points
> At 22, Joanna studied law because her parents wanted her to. At 26, she was a junior lawyer in a large firm, working long hours on contracts she didn't care about. "If I hadn't been so unhappy, I would probably still be there," she says. "Unhappiness was the push I needed."
> Her first turning point was small: an evening course in data analysis, which she took "just to try something different". She loved it. Her second was bigger: she took the plunge, left the law firm and accepted a junior job at a tech start-up — for half the salary.

=== READING · 2 OF 2 | Three turning points
> The first year was hard. She had a lot on her plate, and friends told her she had made a mistake. But her legal knowledge turned out to be a rare advantage: she understood contracts and data protection rules better than anyone else on the team. Within four years, she was leading a department.
> Her third turning point was learning to speak English confidently. "If I didn't speak English, I wouldn't have been offered my current job," she says. She now manages a team spread across five countries.
> Does she have regrets? "Not really. If I hadn't studied law, I wouldn't be so good at what I do now. Nothing is wasted — it just becomes a stepping stone." Her advice to anyone thinking about a change? "Try something small first. You don't have to jump. Just step out of your comfort zone a little, and see where it takes you."

=== READING · CHECK | True or false?
? Read the article. Is it true or false?
1. Joanna chose law because she loved it. [True/False] = False
2. Her first step was an evening course. [True/False] = True
3. Her first tech job paid more than law. [True/False] = False
4. Her legal knowledge became an advantage in tech. [True/False] = True
5. She regrets studying law. [True/False] = False
6. She advises people to start with something small. [True/False] = True

=== READING · DISCUSS | Your answers
? Answer in your own words. Then compare with the model answer.
1. Why does Joanna say unhappiness was "the push she needed"? = Because if she had been happy as a lawyer, she wouldn't have looked for something new.
2. Why did her legal background help her in tech? = She understood contracts and data protection better than her colleagues, which was rare and valuable.
3. What does she mean by "nothing is wasted"? = Even experiences that seemed like the wrong choice gave her skills she uses now.
4. What has been a turning point in your career or studies? = Open answer: for example, moving to a new city, a manager who believed in me, or learning English.

=== EXERCISE 3 | B2 course review
? Choose the correct form. Everything is from this course!
1. By 2030, I ['ll have finished/'ll be finishing] my degree. = 'll have finished
2. If I had known, I [would have helped/would help] you yesterday. = would have helped
3. New rules [are being introduced/are introducing] next month. = are being introduced
4. We're [supposed/allowed] to start at nine, but nobody does. = supposed
5. She [can't have seen/mustn't have seen] it — she was on holiday. = can't have seen
6. The more you practise, [the better/better] you get. = the better
7. I wish I [had/would have] more time. = had
8. He admitted [making/to make] a mistake. = making

=== SPEAKING · TIMELINE | My career story
Draw a timeline of your education and career with three turning points. Tell your teacher the story, using at least three mixed conditionals: "If I hadn't…, I wouldn't be… now." Your teacher asks follow-up questions.

=== SPEAKING · LOOK BACK | Your English then and now
- Debate: "It's never too late to change career." Choose a side; your teacher takes the other side.
- Tell your own story: a moment in this course when you felt your English had really improved.
- What will you do to keep improving after B2? Make a realistic plan for the next six months.

=== WRAP-UP | 60 seconds
In 60 seconds: where were you a year ago, where are you now, and where do you want to be next year?`,
  shortTask: { instructions: "Write the verb in the right form (mixed conditionals), or a word from the class.",
    questions: ["If I hadn't moved to Kraków, I ___ my wife now. (not / know)", "If she ___ more patient, she would have waited for us. (be)", "If they had invested in 2010, they ___ rich today. (be)", "If I ___ Spanish, I would have applied for the job in Madrid. (speak)", "I finally took the ___ and started my own business.", "This job is just a stepping ___ to something better.", "He started as a junior and slowly climbed the ___.", "Try to step out of your comfort ___ sometimes."],
    answers: ["wouldn't know / would not know", "were / was", "would be / 'd be", "spoke", "plunge", "stone", "ladder", "zone"] },
  longTask: { instructions: "Use at least four mixed conditionals and six words from the class.", writing: "Write a reflective essay (200–250 words): \"The turning points in my life.\" Describe three moments that changed your path, and how your life would be different now if they hadn't happened.", minWords: 200 },
  speakingTask: { questions: ["Describe a turning point in your life. How would your life be different now if it hadn't happened?", "What are your goals for the next two years, at work and in English?", "What has been the most useful part of this course for you?"] },
},
];
