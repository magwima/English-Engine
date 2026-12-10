/* B1 (Intermediate) course, part 2: classes 13–24 for the Psotek Classroom library, written as slides in the text format of
   src/classroom-slides.js (the same style as the teacher's own decks). Part 1 (b1.mjs: 12 classes with TED talks) has no
   grammar slides, so every class here has one clear grammar point. Exercises carry their answers after " = ".
   All texts are original; the people in the stories are imaginary unless a real company is named.
   Build the SQL with: node content/build-slide-levels.mjs b1-2 b2-2 */

export const level = "B1";
export const part = 2;

// only appended to the B1 syllabus, after the topics that are already there
export const syllabus = {
  topics: [
    ["The customer is always right?", "Customer service, complaints and polite requests · indirect questions (Could you tell me where…?)."],
    ["Getting the job", "CVs, interviews and talking about your experience · the present perfect simple and continuous."],
    ["What a waste!", "Food waste, supermarkets and what we throw away · the passive (is made, was sold)."],
    ["If I were the boss", "Dream jobs, decisions and imaginary situations · the second conditional."],
    ["Who said what?", "Office news, rumours and passing on messages · reported speech (said, told, asked)."],
    ["Cities that work", "Transport, bikes and city life · relative clauses (who, which, that, where, whose)."],
    ["It must be a mistake", "Small mysteries at work and in life · modals of deduction (must, might, can't)."],
    ["Getting used to it", "A new job, a new country, a new routine · used to, be used to and get used to."],
    ["Can you trust the stars?", "Online reviews, fake reviews and shopping decisions · verbs + -ing or to (avoid buying, decide to buy)."],
    ["Small steps, big difference", "Energy, bills and green choices at home and at work · too, enough, so and such."],
    ["Back from the brink", "How LEGO nearly failed and came back · the past perfect (had done)."],
    ["Looking ahead", "Plans, predictions and career goals · future forms (will, going to, present continuous) · course review."],
  ].map(([title, summary]) => ({ title, summary })),
};

// small fixes to the B1 intro so it matches a 24-class course (nothing happens if the teacher has changed these words)
export const introReplace = [
  ["In 12 classes", "In 24 classes"],
  ["start-ups, travel and health.", "start-ups, travel, health, customer service, job interviews, cities, the climate and more."],
];

export const classes = [
/* ---------------------------------------------------------------- 13 */
{
  title: "The customer is always right?",
  topic: "Customer service and complaints · indirect questions · polite requests",
  slidesText: `=== The customer is always right?
style: dark
sub: Could you tell me why my order hasn't arrived? How to ask politely, complain clearly — and deal with angry customers.

=== TODAY | By the end of this class, you can…
1) ask polite indirect questions: Could you tell me…? Do you know…?
2) make a complaint clearly and politely
3) deal with a complaint as a member of staff
4) discuss what good customer service really means

=== WARM-UP | Let's talk
- Tell us about the best (or worst) customer service you've ever had.
- Do you complain when something goes wrong? Why, or why not?
- Is the customer always right?

=== NEW WORDS · 1 OF 2 | Customer service
| Word or phrase | Meaning | Example
|---|
| a refund | money given back | I asked for a refund.
| a replacement | a new one instead of a broken one | They sent me a replacement.
| faulty | not working properly | The charger was faulty.
| a receipt | a paper or email that shows you paid | Keep the receipt.
| a warranty | a promise to repair a product for a time | It has a two-year warranty.
| put someone on hold | make someone wait on the phone | They put me on hold for 40 minutes.
| deal with | take action on a problem | She dealt with the complaint quickly.
| sort out | solve | Don't worry, we'll sort it out.
| make a complaint | say officially that you're unhappy | I'd like to make a complaint.

=== NEW WORDS · 2 OF 2 | Useful phrases
| Customer | Staff
|---|
| I'm afraid there's a problem with… | I'm sorry to hear that.
| I'd like to return this, please. | Could I have your order number, please?
| I'm not happy with… | Let me look into it for you.
| What can you do about it? | We can offer you a refund or a replacement.

=== EXERCISE 1 | Customer service words
? Choose the right word.
1. The phone stopped working after a week. It was [faulty/refund]. = faulty
2. I didn't want a new one. I wanted my money back — a [refund/replacement]. = refund
3. You can't return it without the [receipt/warranty]. = receipt
4. They put me [on hold/on wait] for half an hour. = on hold
5. Don't worry, we'll [sort it out/sort out it] today. = sort it out
6. The manager [dealt with/dealt] the problem very well. = dealt with

=== GRAMMAR · INDIRECT QUESTIONS | More polite
| Direct question | Indirect question (more polite)
|---|
| Where is the manager? | Could you tell me where the manager is?
| When will my order arrive? | Do you know when my order will arrive?
| Why did you charge me twice? | Can you explain why you charged me twice?
| Is it in stock? | Do you know if it's in stock?
| Does it have a warranty? | Could you tell me whether it has a warranty?
> In an indirect question, the word order is like a normal sentence: where the manager is (not: where is the manager).
> No do / does / did: Can you explain why you charged me (not: why did you charge me).
> Yes / no questions use if or whether.

=== EXERCISE 2 | Indirect questions
? Choose the right word order.
1. Could you tell me where [the toilets are/are the toilets]? = the toilets are
2. Do you know what time [the shop closes/does the shop close]? = the shop closes
3. Can you explain why [my order is late/is my order late]? = my order is late
4. Do you know [if/that] this jacket comes in blue? = if
5. Could you tell me how much [it costs/does it cost]? = it costs
6. I'd like to know when [I'll get/will I get] my refund. = I'll get

=== READING | Forty minutes on hold
> Last month, Kamil bought a coffee machine online. When it arrived, it made a terrible noise and the coffee was cold. He called customer service. After forty minutes on hold, a man answered. "He wasn't rude," says Kamil, "but he didn't listen. He just repeated the rules." Kamil got a refund, but only after three more calls. "I'll never buy from them again," he says.
> The same week, his sister Ewa had a problem with a hotel booking. Her room was double-booked. The receptionist apologised at once, offered her a better room at no extra cost and gave her a free breakfast. "Honestly, I was happier than if nothing had gone wrong," Ewa laughs.
> Experts call this the "service recovery paradox": a customer whose problem is solved well can become more loyal than a customer who never had a problem. The secret is simple: listen, say sorry, and fix it fast.

=== READING · QUESTIONS | True or false?
? Read the text. Is it true or false?
1. Kamil's coffee machine worked well. [True/False] = False
2. The man on the phone was rude. [True/False] = False
3. Kamil got his money back after one call. [True/False] = False
4. Ewa's room was given to another guest too. [True/False] = True
5. Ewa paid extra for a better room. [True/False] = False
6. A problem solved well can make customers more loyal. [True/False] = True

=== EXERCISE 3 | Make it polite
? Complete the indirect question.
1. Where is the station? → Could you tell me where the station ___? = is
2. When does the train leave? → Do you know when the train ___? = leaves
3. Is the museum open today? → Do you know ___ the museum is open today? = if / whether
4. How much did you pay? → Can I ask how much you ___? = paid
5. Why is the flight delayed? → Could you tell me why the flight ___ delayed? = is

=== SPEAKING · ROLE-PLAY | At the service desk
You are a customer with a problem (a faulty phone, a late delivery, a wrong bill). Your teacher works in customer service. Use at least three indirect questions. Then swap: you listen, say sorry and offer a solution.

=== SPEAKING · DISCUSS | Over to you
- Debate: "The customer is always right." Agree or disagree?
- Argue the opposite: why is it sometimes better not to complain?
- Tell your own story: a time a company turned a bad experience into a good one.

=== WRAP-UP | 60 seconds
In 60 seconds: describe the perfect customer service experience.`,
  shortTask: { instructions: "Complete the indirect question, or write a word from the class.",
    questions: ["Could you tell me where the meeting room ___? (be)", "Do you know what time the bank ___? (open)", "Can you tell me ___ the price includes delivery? (yes / no question)", "I'd like to know why my order ___ late. (be)", "The charger didn't work. It was ___.", "I didn't want a replacement, I wanted a ___.", "They put me on ___ for twenty minutes.", "Keep your ___ in case you want to return it."],
    answers: ["is", "opens", "if / whether", "is", "faulty", "refund", "hold", "receipt"] },
  longTask: { instructions: "Use at least three indirect questions and six words from the class.", writing: "Write an email of complaint to a company (100–120 words). Say what happened, how you feel, and what you want them to do.", minWords: 100 },
  speakingTask: { questions: ["Tell the story of a time you complained about something. What happened in the end?", "What makes good customer service? Give two examples."] },
},
/* ---------------------------------------------------------------- 14 */
{
  title: "Getting the job",
  topic: "CVs and job interviews · the present perfect simple and continuous",
  slidesText: `=== Getting the job
style: dark
sub: I've worked in sales for six years. I've been learning Python since January. How to talk about your experience — and survive the interview.

=== TODAY | By the end of this class, you can…
1) talk about your experience with the present perfect simple and continuous
2) understand and answer typical interview questions
3) describe your strengths without sounding arrogant
4) give advice on CVs and interviews

=== WARM-UP | Let's talk
- What was your first job interview like?
- What's the strangest interview question you've ever heard?
- Do you prefer interviews online or face to face?

=== NEW WORDS · 1 OF 2 | Jobs and interviews
| Word or phrase | Meaning | Example
|---|
| apply for | ask for a job officially | I've applied for three jobs this month.
| a candidate | a person who wants the job | There were 50 candidates.
| a CV | a document about your education and work | Keep your CV to two pages.
| qualifications | exams and diplomas you have | What qualifications do you need?
| strengths / weaknesses | what you are good / not so good at | My main strength is organisation.
| a team player | someone who works well with others | We're looking for a team player.
| hire / fire | give someone a job / take it away | They hired two new designers.
| be in charge of | be responsible for | I'm in charge of a team of five.
| shortlisted | chosen for the final group | I've been shortlisted!

=== NEW WORDS · 2 OF 2 | Typical questions
| Question | What they really want to know
|---|
| Tell me about yourself. | Can you speak clearly about your career?
| Why do you want this job? | Do you know our company?
| What's your biggest weakness? | Are you honest — and can you improve?
| Where do you see yourself in five years? | Will you stay?
| Do you have any questions for us? | Are you really interested?

=== EXERCISE 1 | Interview words
? Choose the right word.
1. I've [applied for/applied to] a job at a bank. = applied for
2. There were 200 [candidates/qualifications] for one job. = candidates
3. She's [in charge of/in charge for] the marketing team. = in charge of
4. Good news — I've been [shortlisted/fired] for the final interview! = shortlisted
5. I work well with others. I'm a real [team player/weakness]. = team player
6. The company [hired/applied] three new people last month. = hired

=== GRAMMAR · PRESENT PERFECT SIMPLE OR CONTINUOUS? | Experience and activity
| Present perfect simple: have + past participle | Present perfect continuous: have been + -ing
|---|
| results, numbers, finished things | an activity that continues (and how long)
| I've written three reports this week. | I've been writing reports all week.
| I've worked here for six years. (fact) | I've been working here for six years. (activity)
| She's visited 20 countries. | She's been travelling for a month.
> With know, like, want, believe, have (= own), use the simple form: I've known her for years (not: I've been knowing).
> for + a period (for six years) · since + a start point (since 2019, since January).

=== EXERCISE 2 | Simple or continuous?
? Choose the better form.
1. I [have been learning/have learnt] Spanish since September, and I'm still at A2. = have been learning
2. She [has sent/has been sending] 40 applications this year. = has sent
3. I [have known/have been knowing] my boss for ten years. = have known
4. You look tired! — Yes, I [have been preparing/have prepared] for the interview all day. = have been preparing
5. We [have hired/have been hiring] five new people so far. = have hired
6. He's worked here [since/for] 2020. = since

=== READING | Three candidates
> The marketing agency had one job and three final candidates.
> Ola had the best CV. She has worked for two big international brands and has won a national advertising prize. But in the interview she talked only about herself. When the manager asked, "Do you have any questions for us?", she said, "No, I think that's everything."
> Tomek had less experience. He has been working in a small family company for three years. But he had read about the agency, he had prepared questions, and he described a mistake he had made and what he learned from it.
> Dana was very confident — too confident. When they asked about her weaknesses, she said, "I work too hard." The manager smiled politely.
> Tomek got the job. "Experience is important," said the manager later, "but we hire people we want to work with every day. He listened, he was honest, and he was really interested in us."

=== READING · QUESTIONS | True or false?
? Read the text. Is it true or false?
1. Ola had the strongest CV. [True/False] = True
2. Ola asked the manager many questions. [True/False] = False
3. Tomek has been working for a small family company. [True/False] = True
4. Tomek talked about a mistake he made. [True/False] = True
5. Dana's answer about weaknesses impressed the manager. [True/False] = False
6. The manager says experience is the only important thing. [True/False] = False

=== EXERCISE 3 | Your experience
? Write the verb in the present perfect simple or continuous.
1. I ___ (work) in this company since 2021. = 've worked / 've been working / have worked / have been working
2. She ___ (finish) the report — here it is. = 's finished / has finished
3. They ___ (look) for a new manager for months. = 've been looking / have been looking
4. How many interviews have you ___ (have) this year? = had
5. He ___ (be) in charge of the team for two years. = 's been / has been

=== SPEAKING · ROLE-PLAY | The interview
Your teacher is the interviewer; you are the candidate for a job you would really like. Your teacher uses the five typical questions. Use the present perfect at least four times. Then your teacher gives you feedback.

=== SPEAKING · DISCUSS | Over to you
- Debate: "A good CV is more important than a good interview." Agree or disagree?
- Argue the opposite: why is it OK to talk about your weaknesses honestly?
- Tell your own story: your best or worst interview.

=== WRAP-UP | 60 seconds
In 60 seconds: answer the question "Tell me about yourself" as if this were a real interview.`,
  shortTask: { instructions: "Write the verb in the present perfect simple or continuous, or a word from the class.",
    questions: ["I ___ in marketing for five years. (work)", "She ___ three jobs this month. (apply for)", "We ___ for a new designer since June. (look)", "I ___ my manager since university. (know)", "There were 30 ___ for the job.", "I'm in ___ of a team of six people.", "Good news! I've been ___ for the final interview.", "My biggest ___ is that I sometimes talk too fast."],
    answers: ["'ve worked / 've been working / have worked / have been working", "'s applied for / has applied for", "'ve been looking / have been looking", "'ve known / have known", "candidates", "charge", "shortlisted", "weakness"] },
  longTask: { instructions: "Use the present perfect simple and continuous at least five times, and six words from the class.", writing: "Write a short cover letter for a job you would like (100–130 words). Say what you have done, what you have been doing recently, and why you are the right person.", minWords: 100 },
  speakingTask: { questions: ["Tell me about yourself: your work, your experience and what you've been doing recently.", "What are your biggest strengths? Give an example for each.", "Where do you see yourself in five years?"] },
},
/* ---------------------------------------------------------------- 15 */
{
  title: "What a waste!",
  topic: "Food waste and shopping habits · the passive (present and past simple)",
  slidesText: `=== What a waste!
style: dark
sub: About a third of all food is never eaten. Where does it go — and who is responsible? Plus: the passive, for facts and processes.

=== TODAY | By the end of this class, you can…
1) use the passive in the present and the past: is made, was sold
2) talk about food, shopping and waste
3) describe a process step by step
4) suggest ways to waste less at home and at work

=== WARM-UP | Let's talk
- What food do you often throw away?
- Do you plan your shopping or buy what you see?
- What happens to leftover food in your office canteen?

=== NEW WORDS · 1 OF 2 | Food and waste
| Word or phrase | Meaning | Example
|---|
| throw away | put in the bin | We throw away too much bread.
| leftovers | food not eaten after a meal | We had the leftovers for lunch.
| out of date | after the date on the packet | This yoghurt is out of date.
| best before / use by | dates on food packets | It's past its best before date, but it's fine.
| go off | become bad (food) | The milk has gone off.
| a bargain | something cheap and good | Three for the price of two — a bargain!
| an impulse buy | something you buy without planning | The chocolate was an impulse buy.
| donate | give to people who need it | The shop donates food to a charity.
| compost | turn food waste into soil | We compost our vegetable waste.

=== NEW WORDS · 2 OF 2 | best before or use by?
| best before | use by
|---|
| about quality: the food may be less fresh | about safety: don't eat it after this date
| bread, pasta, biscuits, tins | meat, fish, fresh milk products
| often fine after the date | not safe after the date

=== EXERCISE 1 | Food words
? Choose the right word.
1. Don't drink that milk — it's [gone off/thrown away]. = gone off
2. We ate the [leftovers/bargains] from Sunday's dinner on Monday. = leftovers
3. I didn't plan to buy those sweets — they were an [impulse buy/out of date]. = impulse buy
4. The bakery [donates/composts] its unsold bread to a shelter. = donates
5. This pasta is past its [best before/use by] date, but it's probably fine. = best before
6. Please don't [throw away/go off] the vegetables — we can make soup. = throw away

=== GRAMMAR · THE PASSIVE | Present and past simple
| Active (who does it is important) | Passive (what happens is important)
|---|
| Farmers grow the tomatoes in Spain. | The tomatoes are grown in Spain.
| Shops throw away tonnes of bread. | Tonnes of bread are thrown away every day.
| A student started the app in 2015. | The app was started in 2015.
| They sold 1,000 bags last week. | 1,000 bags were sold last week.
> Form: am / is / are + past participle (present) · was / were + past participle (past).
> Use by + person only if it's important: The app was started by a student.
> The passive is common in news, processes and facts.

=== EXERCISE 2 | Active or passive?
? Choose the right form.
1. Most of our coffee [is imported/imports] from Brazil. = is imported
2. The leftovers [were given/gave] to a charity yesterday. = were given
3. Millions of tonnes of food [are wasted/waste] every year. = are wasted
4. The new supermarket [was opened/opened] by the mayor last week. = was opened
5. The vegetables [are collected/collect] every evening. = are collected
6. This bread [was baked/baked] this morning. = was baked

=== READING | The app that saves dinner
> Every evening, in cafés, bakeries and supermarkets across Europe, good food is thrown away. Croissants that weren't sold, salads that were made in the morning, fruit that doesn't look perfect — all of it goes in the bin.
> A few years ago, a group of young entrepreneurs had an idea. Their app shows shops near you that have food left at the end of the day. A "surprise bag" is reserved in the app, paid for online, and collected before closing time — usually for about a third of the normal price.
> The idea was copied quickly, and today several apps like this are used by millions of people. Shops are happy because they get some money for food that was going to be wasted. Customers are happy because they get a bargain. And less food ends up in the bin.
> "It isn't perfect," says one baker in Kraków. "Sometimes I make too much on purpose, because the bags are so popular!"

=== READING · QUESTIONS | True or false?
? Read the text. Is it true or false?
1. The food in the bags is bad and unsafe. [True/False] = False
2. You pay for the bag online. [True/False] = True
3. A surprise bag usually costs the normal price. [True/False] = False
4. The idea was used by only one app. [True/False] = False
5. Shops get some money for food they couldn't sell. [True/False] = True
6. The baker says the system is completely perfect. [True/False] = False

=== EXERCISE 3 | Write the passive
? Write the verb in the passive (present or past simple).
1. A surprise bag ___ (collect) before closing time. = is collected
2. The app ___ (start) by a group of young people. = was started
3. Today these apps ___ (use) by millions of people. = are used
4. Yesterday 30 bags ___ (sell) in our bakery. = were sold
5. Unsold bread ___ (give) to a shelter every evening. = is given

=== SPEAKING · PROCESS | From farm to bin
Describe the journey of one product (a banana, a coffee, a loaf of bread) from the farm to your table — or to the bin. Use the passive at least five times: It is grown… it is picked… it was sold…

=== SPEAKING · DISCUSS | Over to you
- Debate: "Supermarkets should be forced to donate all unsold food." Agree or disagree?
- Argue the opposite: why is it difficult for shops to waste less?
- Tell your own story: your best tip for wasting less food at home.

=== WRAP-UP | 60 seconds
In 60 seconds: describe what you ate yesterday and what (if anything) was thrown away.`,
  shortTask: { instructions: "Write the verb in the passive (present or past simple), or a word from the class.",
    questions: ["Most of our vegetables ___ in Poland. (grow)", "The new shop ___ last month. (open)", "Every day, tons of bread ___ away. (throw)", "The leftovers ___ to a charity yesterday. (give)", "Don't eat that fish — it's past its ___ by date.", "The milk smells bad. It has gone ___.", "Three for the price of two? That's a real ___!", "We make soup from the ___ of Sunday dinner."],
    answers: ["are grown", "was opened", "is thrown", "were given", "use", "off", "bargain", "leftovers"] },
  longTask: { instructions: "Use the passive at least five times and six words from the class.", writing: "Write a short article for your company newsletter (100–130 words): \"How we can waste less food at work.\" Describe what happens now and what could be done.", minWords: 100 },
  speakingTask: { questions: ["What food do you throw away most often, and why?", "Describe how one of your favourite foods is made or grown. Use the passive."] },
},
/* ---------------------------------------------------------------- 16 */
{
  title: "If I were the boss",
  topic: "Dream jobs and imaginary situations · the second conditional",
  slidesText: `=== If I were the boss
style: dark
sub: If I were the boss, I'd ban meetings on Fridays. What would you change? Imagining a different life — with the second conditional.

=== TODAY | By the end of this class, you can…
1) use the second conditional: If I had…, I would…
2) talk about imaginary situations and dream jobs
3) say the difference between real and unreal possibilities
4) give your opinion about how companies should be run

=== WARM-UP | Let's talk
- If you could do any job in the world, what would it be?
- What's one rule at work you would change tomorrow?
- Would you like to be a manager? Why, or why not?

=== NEW WORDS · 1 OF 2 | Work and management
| Word or phrase | Meaning | Example
|---|
| a perk | an extra benefit of a job | Free lunch is a nice perk.
| a pay rise | more money for the same job | I asked for a pay rise.
| flexible hours | you choose when to start and finish | We have flexible hours.
| a day off | a day without work | I'm taking a day off on Friday.
| run (a company) | manage | She runs a small design studio.
| make a decision | decide | Who makes the decisions here?
| ban | not allow | They banned phones in meetings.
| reward | give something for good work | Good ideas should be rewarded.
| take on (staff) | employ | We're taking on two new people.

=== NEW WORDS · 2 OF 2 | Real or imaginary?
| First conditional (real, possible) | Second conditional (imaginary, unlikely)
|---|
| If I get the job, I'll move to Gdańsk. | If I got a job in Japan, I'd move to Tokyo.
| If it rains, we'll stay inside. | If it snowed in July, I'd be very surprised.
| If I have time, I'll call you. | If I had more time, I'd learn the piano.

=== EXERCISE 1 | Work words
? Choose the right word.
1. Free gym membership is a great [perk/ban]. = perk
2. After two years without more money, I asked for a [pay rise/day off]. = pay rise
3. She [runs/makes] a successful online shop. = runs
4. The company is growing and [taking on/taking off] new staff. = taking on
5. I can start at 7 or at 10. We have [flexible hours/a day off]. = flexible hours
6. The new manager [banned/rewarded] phones in meetings. = banned

=== GRAMMAR · THE SECOND CONDITIONAL | Imaginary situations
| If + past simple (imaginary situation) | would / wouldn't + verb (imaginary result)
|---|
| If I were the boss, | I'd give everyone Fridays off.
| If we had more money, | we'd hire more people.
| If she didn't work so hard, | she wouldn't be so tired.
| What would you do | if you won a million?
> If I were / If she were is more correct than was, especially in writing: If I were you, I'd ask for a pay rise.
> 'd = would. Don't use would after if: If I had (not: If I would have).
> could / might also work in the result: If we had flexible hours, I could pick up my kids.

=== EXERCISE 2 | The second conditional
? Choose the right form.
1. If I [were/would be] the CEO, I'd change the office. = were
2. If we had more time, we [would finish/finished] the project. = would finish
3. If she [knew/would know] the answer, she would tell us. = knew
4. I [wouldn't/won't] work here if the salary were lower. = wouldn't
5. What would you do if you [lost/would lose] your job? = lost
6. If I were you, I [would ask/asked] for a pay rise. = would ask

=== READING | The four-hour office
> Marta runs a small marketing agency in Poznań with twelve employees. Last year, she asked her team a simple question: "If you were the boss, what would you change?"
> She expected small ideas — better coffee, a new printer. Instead, she got a list of big ones. "If we didn't have so many meetings, we'd have time to think," wrote one designer. "If I could start at 7, I'd finish at 3 and see my children," wrote another. Someone even wrote, "If you trusted us more, we'd work better."
> Marta was surprised, but she listened. She cancelled half the meetings, introduced flexible hours and stopped checking when people arrived. "Honestly, I was scared," she says. "I thought, if I gave them more freedom, they would do less."
> The opposite happened. Projects finished faster and two people who had planned to leave decided to stay. "Now I ask the question every year," Marta says. "If I didn't, I'd miss the best ideas in the company."

=== READING · QUESTIONS | True or false?
? Read the text. Is it true or false?
1. Marta's agency has twelve employees. [True/False] = True
2. The team only wanted better coffee and a new printer. [True/False] = False
3. One person wanted to start work early to see their children. [True/False] = True
4. Marta was afraid people would work less. [True/False] = True
5. Projects became slower after the changes. [True/False] = False
6. Marta asked the question only once. [True/False] = False

=== EXERCISE 3 | Finish the sentence
? Write the verb in the right form.
1. If I ___ (be) you, I'd talk to the manager. = were / was
2. If we had flexible hours, I ___ (start) at 7. = 'd start / would start
3. If she ___ (not / have) so many meetings, she'd have time to think. = didn't have
4. They ___ (not / leave) if the company paid them more. = wouldn't leave
5. If I ___ (can) work from anywhere, I'd live by the sea. = could

=== SPEAKING · THE BOSS FOR A DAY | Your three changes
You are the boss of your company (or school) for one year. Choose three changes and explain them: "If I were the boss, I'd… because…". Your teacher asks: "What would happen if…?"

=== SPEAKING · DISCUSS | Over to you
- Debate: "If employees chose their own hours, companies would be more productive." Agree or disagree?
- Argue the opposite: why would you NOT want to be the boss?
- Tell your own story: the best (or worst) boss you've ever had.

=== WRAP-UP | 60 seconds
In 60 seconds: what would your life be like if you had a completely different job?`,
  shortTask: { instructions: "Write the verb in the right form (second conditional), or a word from the class.",
    questions: ["If I ___ the boss, I'd ban meetings on Fridays. (be)", "If we had more money, we ___ more people. (hire)", "If she ___ in London, she'd earn more. (live)", "What ___ you do if you won the lottery? (would / will)", "Free lunch is a nice ___ of this job.", "I'm taking a day ___ on Friday.", "My sister ___ a small bakery in Lublin.", "The company is taking ___ ten new people this year."],
    answers: ["were / was", "'d hire / would hire", "lived", "would", "perk", "off", "runs", "on"] },
  longTask: { instructions: "Use the second conditional at least five times and six words from the class.", writing: "Write about your dream job or your dream company (100–130 words). What would you do every day? What would be different from your life now?", minWords: 100 },
  speakingTask: { questions: ["If you were the boss of your company for a year, what would you change?", "If you could live in any country and do any job, what would you choose? Why?"] },
},
/* ---------------------------------------------------------------- 17 */
{
  title: "Who said what?",
  topic: "Office news, rumours and messages · reported speech",
  slidesText: `=== Who said what?
style: dark
sub: She said she was leaving. He told me it was a secret. How to pass on messages, news — and rumours — in English.

=== TODAY | By the end of this class, you can…
1) report what people said: She said (that)…, He told me (that)…
2) report questions: She asked me if…, He asked where…
3) pass on messages and news at work
4) talk about rumours and office gossip

=== WARM-UP | Let's talk
- How do you usually hear news at work: emails, meetings or the coffee machine?
- Is gossip at work always bad?
- Have you ever heard a rumour that wasn't true?

=== NEW WORDS · 1 OF 2 | News and rumours
| Word or phrase | Meaning | Example
|---|
| gossip | talk about other people's private lives | There's a lot of gossip in our office.
| a rumour | a story that may not be true | There's a rumour that the CEO is leaving.
| spread (a rumour) | tell many people | Who spread that rumour?
| an announcement | an official message | There will be an announcement at 3 p.m.
| pass on (a message) | give a message to another person | Could you pass on the message to Kasia?
| keep something to yourself | not tell anyone | Please keep it to yourself.
| find out | learn new information | I found out about it by accident.
| deny | say that something isn't true | The company denied the rumour.
| confirm | say that something is true | She confirmed the news in an email.

=== NEW WORDS · 2 OF 2 | say or tell?
| say | tell
|---|
| say something (to someone) | tell someone something
| She said that she was busy. | She told me that she was busy.
| He said hello to everyone. | He told us a story.
| not: She said me… | not: She told that…

=== EXERCISE 1 | News words
? Choose the right word.
1. Nobody knows if it's true — it's just a [rumour/announcement]. = rumour
2. The CEO made an [announcement/gossip] about the new office. = announcement
3. Can you [pass on/find out] this message to your manager? = pass on
4. The company [denied/confirmed] the story: "It isn't true," they said. = denied
5. She [said/told] me about the new project. = told
6. He [said/told] that he was tired. = said

=== GRAMMAR · REPORTED SPEECH | One step back
| Direct speech | Reported speech
|---|
| "I'm leaving." | She said (that) she was leaving.
| "I work in sales." | He told me (that) he worked in sales.
| "We've finished." | They said (that) they had finished.
| "I'll call you." | She said (that) she would call me.
| "Can you help?" | He asked if I could help.
| "Where do you live?" | She asked me where I lived.
> The verb usually goes one step back into the past: am → was, work → worked, will → would, can → could, have done → had done.
> Pronouns and words change too: I → she, my → her, today → that day, tomorrow → the next day.
> Reported questions use normal word order: She asked where I lived (not: where did I live).

=== EXERCISE 2 | Report it
? Choose the right reported form.
1. "I'm tired." → She said she [was/is being] tired. = was
2. "I'll send it tomorrow." → He said he [would send/will sent] it the next day. = would send
3. "We can't come." → They said they [couldn't/can't not] come. = couldn't
4. "Where do you work?" → She asked me where I [worked/did I work]. = worked
5. "Are you busy?" → He asked [if/that] I was busy. = if
6. "I've lost my keys." → She said she [had lost/lost had] her keys. = had lost

=== READING | The rumour
> On Monday morning, Piotr from IT saw two men in suits walking around the office with a tape measure. At the coffee machine, he told Ania that some strangers were measuring the office. Ania told Bartek that the company was probably moving. By lunchtime, Bartek had told the whole sales team that the office was closing and that everyone would work from home.
> On Tuesday, three people asked their manager if they were losing their jobs. One of them said she had already started looking for a new one.
> On Wednesday, the director sent an email. She said that she was sorry about the confusion. She explained that the two men were designers and that the company was planning a new kitchen and a quiet room. Nobody was leaving, and nobody was losing their job.
> "The lesson?" she said later. "If you don't tell people what's happening, they'll invent a story. And the story is usually worse than the truth."

=== READING · QUESTIONS | True or false?
? Read the text. Is it true or false?
1. Piotr saw two men measuring the office. [True/False] = True
2. Ania told Bartek that the office was getting a new kitchen. [True/False] = False
3. By lunchtime, the sales team believed the office was closing. [True/False] = True
4. One person had started looking for a new job. [True/False] = True
5. The two men were from a moving company. [True/False] = False
6. The director thinks rumours are usually better than the truth. [True/False] = False

=== EXERCISE 3 | Report the message
? Complete the reported sentence.
1. "I'm working from home today." → She said she ___ working from home that day. = was
2. "I'll be late." → He told me he ___ be late. = would
3. "Do you like the new office?" → She asked me ___ I liked the new office. = if / whether
4. "We have finished the report." → They said they ___ finished the report. = had
5. "What time is the meeting?" → He asked what time the meeting ___. = was

=== SPEAKING · MESSAGES | Pass it on
Your teacher reads you three short messages from "colleagues" (once only!). Report each one: "She said that…", "He told me to…", "They asked if…". Then your teacher shows the messages. How much has changed?

=== SPEAKING · DISCUSS | Over to you
- Debate: "Gossip at work does more good than harm." Agree or disagree?
- Argue the opposite: why might managers want to keep some news secret?
- Tell your own story: a rumour you heard — was it true?

=== WRAP-UP | 60 seconds
In 60 seconds: report a conversation you had yesterday. What did the other person say and ask?`,
  shortTask: { instructions: "Complete the reported speech, or write a word from the class.",
    questions: ["\"I'm busy.\" → She said she ___ busy.", "\"I'll call you.\" → He said he ___ call me.", "\"Where do you live?\" → She asked me where I ___.", "\"Are you ready?\" → He asked me ___ I was ready.", "Please don't tell anyone. Keep it to ___.", "The company ___ the rumour: they said it was false.", "Could you pass ___ this message to Anna?", "He ___ me that he was leaving the company. (say / tell)"],
    answers: ["was", "would", "lived", "if / whether", "yourself", "denied", "on", "told"] },
  longTask: { instructions: "Use reported speech at least six times (statements and questions) and five words from the class.", writing: "Write an email to a colleague who missed a meeting (100–130 words). Tell them what people said and asked, and what was decided.", minWords: 100 },
  speakingTask: { questions: ["Report a recent conversation with a friend or colleague. What did they say and ask?", "Is gossip at work good or bad? Give your opinion with an example."] },
},
/* ---------------------------------------------------------------- 18 */
{
  title: "Cities that work",
  topic: "Transport and city life · relative clauses (who, which, that, where, whose)",
  slidesText: `=== Cities that work
style: dark
sub: A city where you don't need a car. A tram that comes every five minutes. Talking about the places we live — with relative clauses.

=== TODAY | By the end of this class, you can…
1) use relative clauses with who, which, that, where and whose
2) talk about transport and city life
3) describe and compare cities
4) suggest changes for the place where you live

=== WARM-UP | Let's talk
- How do you get to work? How long does it take?
- What's the best city you've ever visited? Why?
- What would you change in your town tomorrow?

=== NEW WORDS · 1 OF 2 | City life
| Word or phrase | Meaning | Example
|---|
| public transport | buses, trams, trains, metro | Public transport here is excellent.
| a commute | the journey to work | My commute takes 40 minutes.
| a traffic jam | a long line of slow cars | We were stuck in a traffic jam.
| a cycle lane | a part of the road for bikes | The city built new cycle lanes.
| pedestrian | a person who walks / for walkers only | The old town is a pedestrian zone.
| rush hour | the busiest time of day | Avoid the metro in rush hour.
| crowded | with too many people | The trams are always crowded.
| a suburb | an area outside the city centre | We live in a quiet suburb.
| pollution | dirty air, water, etc. | Air pollution is a big problem in winter.

=== NEW WORDS · 2 OF 2 | Describing places
| Positive | Negative
|---|
| lively | noisy
| green | polluted
| well-connected | isolated
| safe | dangerous
| affordable | expensive

=== EXERCISE 1 | City words
? Choose the right word.
1. At 8 a.m. the roads are full. It's [rush hour/a suburb]. = rush hour
2. We sat in a [traffic jam/cycle lane] for an hour. = traffic jam
3. There are no cars in the old town. It's a [pedestrian/crowded] zone. = pedestrian
4. My [commute/pollution] is 20 minutes by bike. = commute
5. The metro was so [crowded/affordable] I couldn't move. = crowded
6. Our district has buses, trams and a train station. It's very [well-connected/isolated]. = well-connected

=== GRAMMAR · RELATIVE CLAUSES | Adding information
| Word | Used for | Example
|---|
| who / that | people | The man who lives next door is a bus driver.
| which / that | things | It's a tram that comes every five minutes.
| where | places | This is the café where we first met.
| whose | possession (his, her, its, their) | She's the architect whose design won the prize.
> You can leave out who / which / that when it's the object: The city (that) I love most is Lisbon.
> Don't add another pronoun: The tram which I take (not: which I take it).

=== EXERCISE 2 | Choose the relative word
? Choose the right word.
1. Copenhagen is a city [where/which] most people cycle to work. = where
2. The man [who/which] designed this park is from Sweden. = who
3. This is the bus [that/who] goes to the airport. = that
4. She's the woman [whose/who's] bike was stolen. = whose
5. The restaurant [where/which] we had dinner was excellent. = where
6. I need a flat [which/where] is close to the metro. = which

=== READING | The 15-minute city
> Imagine a city where everything you need is fifteen minutes from your home — on foot or by bike. Your office, your children's school, a doctor, a park, shops and a café where you can meet friends. This is the idea of the "15-minute city", which has become popular with city planners around the world.
> Paris is one city that has taken the idea seriously. In recent years it has built hundreds of kilometres of cycle lanes, closed some streets to cars, and turned school playgrounds into small parks that everyone can use at weekends.
> Not everyone is happy. Drivers who live in the suburbs complain that their commute is now longer. Some shop owners worry that fewer customers will come by car. And critics say the idea works best for people whose jobs are already in the city centre.
> Supporters reply that cities which are designed for people, not cars, are healthier, quieter and friendlier. "The question isn't how fast you can drive," says one planner. "It's how much of your life you can live close to home."

=== READING · QUESTIONS | True or false?
? Read the text. Is it true or false?
1. In a 15-minute city, you need a car to reach most things. [True/False] = False
2. Paris has built many new cycle lanes. [True/False] = True
3. Some school playgrounds in Paris are open to everyone at weekends. [True/False] = True
4. Everyone in Paris is happy with the changes. [True/False] = False
5. Some drivers from the suburbs say their commute is longer now. [True/False] = True
6. Supporters say cities designed for people are healthier. [True/False] = True

=== EXERCISE 3 | Join the sentences
? Write who, which, where or whose.
1. That's the café. We met there. → That's the café ___ we met. = where
2. I have a neighbour. She works at the airport. → I have a neighbour ___ works at the airport. = who / that
3. Paris is a city. It has many cycle lanes. → Paris is a city ___ has many cycle lanes. = which / that
4. I know a man. His car was stolen. → I know a man ___ car was stolen. = whose
5. This is the tram. I take it every day. → This is the tram ___ I take every day. = which / that

=== SPEAKING · CITY PLANNERS | Your perfect district
Design a perfect district for 10,000 people. Present it with relative clauses: "There's a park where…", "We have trams that…", "Our mayor is someone who…".

=== SPEAKING · DISCUSS | Over to you
- Debate: "Cars should be banned from city centres." Agree or disagree?
- Argue the opposite: why do some people need to drive into the city?
- Tell your own story: the best (or worst) commute you've ever had.

=== WRAP-UP | 60 seconds
In 60 seconds: describe the place where you live using at least four relative clauses.`,
  shortTask: { instructions: "Write who, which, where or whose, or a word from the class.",
    questions: ["This is the street ___ I grew up.", "The woman ___ lives upstairs is a doctor.", "I need a bike ___ is light and cheap.", "He's the man ___ car is blocking the road.", "At 8 a.m. the roads are full — it's rush ___.", "Our city built new cycle ___ last year.", "My daily ___ takes about 30 minutes by tram.", "We live in a quiet ___ outside the city centre."],
    answers: ["where", "who / that", "which / that", "whose", "hour", "lanes", "commute", "suburb"] },
  longTask: { instructions: "Use at least six relative clauses (who, which, that, where, whose) and six words from the class.", writing: "Write a description of your town or city for foreign visitors (100–130 words). What's good, what's bad, and what would you change?", minWords: 100 },
  speakingTask: { questions: ["Describe the place where you live. What do you like and dislike about it?", "How do you get to work or school? Describe your commute."] },
},
/* ---------------------------------------------------------------- 19 */
{
  title: "It must be a mistake",
  topic: "Small mysteries at work and in life · modals of deduction (must, might, can't)",
  slidesText: `=== It must be a mistake
style: dark
sub: The lights are on, so someone must be in the office. It can't be Tom — he's on holiday. Making smart guesses in English.

=== TODAY | By the end of this class, you can…
1) make deductions with must, might, may, could and can't
2) explain your reasons: because…, so…
3) solve small mysteries in English
4) talk about how sure you are

=== WARM-UP | Let's talk
- Do you like detective stories or crime series? Which ones?
- Your colleague is very late and isn't answering the phone. What could be the reason?
- Are you good at guessing what people are thinking?

=== NEW WORDS · 1 OF 2 | Mysteries and clues
| Word or phrase | Meaning | Example
|---|
| a clue | a piece of information that helps | The detective found an important clue.
| evidence | facts that show something is true | There's no evidence that he did it.
| a suspect | a person who may have done something wrong | The police have three suspects.
| solve | find the answer | She solved the mystery in a day.
| disappear | go where nobody can see you | My keys have disappeared again!
| explain | give a reason | Can you explain why the door was open?
| guess | say what you think without being sure | Guess who called me!
| obviously | clearly | Obviously, someone forgot to lock it.
| a misunderstanding | when people understand differently | It was all a misunderstanding.

=== NEW WORDS · 2 OF 2 | How sure are you?
| How sure? | Say…
|---|
| 100% sure it's true | It must be…
| maybe (50%) | It might / may / could be…
| 100% sure it's not true | It can't be…
| I don't know | I have no idea.

=== EXERCISE 1 | Mystery words
? Choose the right word.
1. The police are looking for [clues/suspects] — small things that help them. = clues
2. There's no [evidence/guess] that she took the money. = evidence
3. My phone has [disappeared/solved]. I can't find it anywhere! = disappeared
4. He wasn't angry — it was just a [misunderstanding/clue]. = misunderstanding
5. Can you [explain/guess] why you were late? = explain
6. I don't know the answer, but I can [guess/solve]. = guess

=== GRAMMAR · MODALS OF DEDUCTION | must, might, can't
| Modal | Meaning | Example
|---|
| must | I'm sure it's true | She's not answering. She must be in a meeting.
| might / may / could | it's possible | He might be stuck in traffic. · It could be the wrong address.
| can't | I'm sure it's not true | That can't be Tom — he's in Spain this week.
| must / might / can't + be + -ing | about now | They must be having lunch.
> Opposite of must (deduction) is can't, not mustn't: It can't be true (not: It mustn't be true).
> Give a reason: The lights are off, so they must have gone home… (past forms come at B2!)

=== EXERCISE 2 | must, might or can't?
? Choose the best modal.
1. She's been working for 12 hours. She [must/can't] be tired. = must
2. That [can't/must] be the boss's car — he doesn't drive. = can't
3. I'm not sure where Kasia is. She [might/must] be at the dentist. = might
4. The restaurant is always full. The food [must/can't] be good. = must
5. He's only 22. He [can't/must] be the director! = can't
6. Take an umbrella. It [might/must] rain later. = might

=== READING | The case of the missing sandwiches
> For three weeks, something strange happened at a small accounting office in Wrocław. Every Thursday, someone's lunch disappeared from the office fridge.
> At first, everyone had a theory. "It must be Marek," said Ola. "He's always hungry." But Marek was a vegetarian, and the missing sandwiches were ham. "It can't be Marek, then," said the manager. Someone suggested the cleaner, but she only worked on Mondays.
> Then Zosia found a clue: on Thursdays, the office had visitors — a team of auditors who worked in the meeting room. "It might be one of them," she said. "Or they might think the fridge is for everyone."
> The next Thursday, the manager put a friendly note on the fridge: "Dear visitors, these lunches belong to our team. Free coffee and biscuits are in the kitchen!" The sandwiches stopped disappearing.
> A week later, a box of chocolates appeared on the kitchen table with a card: "Sorry — we thought the food was for guests!" It wasn't a crime, just a misunderstanding.

=== READING · QUESTIONS | True or false?
? Read the text. Is it true or false?
1. The lunches disappeared every Monday. [True/False] = False
2. Ola thought Marek was taking the food. [True/False] = True
3. Marek couldn't be the thief because he doesn't eat meat. [True/False] = True
4. The cleaner worked on Thursdays. [True/False] = False
5. Visitors came to the office on Thursdays. [True/False] = True
6. The visitors were stealing on purpose. [True/False] = False

=== EXERCISE 3 | What's the explanation?
? Write must, might or can't.
1. The phone keeps ringing and nobody answers. They ___ be out. = must
2. Her coat is still here, so she ___ be in the building. = must
3. I'm not sure who sent the flowers. It ___ be your brother. = might / may / could
4. That ___ be our taxi — we ordered a black car, and this one is red. = can't
5. You've been travelling all day. You ___ be hungry! = must

=== SPEAKING · MYSTERY CARDS | What happened?
Your teacher gives you a strange situation (a man in a suit is sitting in a tree; the office is empty at 11 a.m. on a Tuesday). You and your teacher take turns finding explanations with must, might and can't. The most creative explanation wins!

=== SPEAKING · DISCUSS | Over to you
- Debate: "It's better to ask than to guess." Agree or disagree?
- Argue the opposite: when is it better not to ask questions?
- Tell your own story: a small mystery in your life — did you ever solve it?

=== WRAP-UP | 60 seconds
In 60 seconds: look at the person next to you (or a photo) and make five deductions about their day.`,
  shortTask: { instructions: "Write must, might or can't, or a word from the class.",
    questions: ["She's been running for an hour. She ___ be tired.", "That ___ be Jan — he's in New York this week.", "I'm not sure where he is. He ___ be in the gym.", "They're always laughing. They ___ be good friends.", "The detective found an important ___ under the table.", "There's no ___ that he took the money.", "My keys have ___ again. Have you seen them?", "He wasn't angry. It was just a ___."],
    answers: ["must", "can't", "might / may / could", "must", "clue", "evidence", "disappeared", "misunderstanding"] },
  longTask: { instructions: "Use must, might / may / could and can't at least six times, and five words from the class.", writing: "Write a short mystery story (100–130 words) with a surprising explanation at the end. Show how the characters guess what happened.", minWords: 100 },
  speakingTask: { questions: ["Describe a small mystery from your life. What were the possible explanations?", "Look around you right now. Make five deductions about the people or the place."] },
},
/* ---------------------------------------------------------------- 20 */
{
  title: "Getting used to it",
  topic: "A new job, a new country, a new routine · used to, be used to and get used to",
  slidesText: `=== Getting used to it
style: dark
sub: I used to hate early mornings. Now I'm used to them. Talking about change — and how long it takes to get used to something new.

=== TODAY | By the end of this class, you can…
1) talk about past habits with used to
2) say what is normal for you with be used to + -ing
3) talk about change with get used to + -ing
4) describe your first weeks in a new job, school or country

=== WARM-UP | Let's talk
- What did you use to do when you were a child that you don't do now?
- What was difficult in your first week at your current job or school?
- Is it easy for you to change your routine?

=== NEW WORDS · 1 OF 2 | Change and new places
| Word or phrase | Meaning | Example
|---|
| settle in | start to feel comfortable in a new place | It took me a month to settle in.
| adapt (to) | change to fit a new situation | Children adapt quickly.
| a routine | what you usually do every day | My morning routine is very simple.
| homesick | sad because you miss home | I was homesick in my first year abroad.
| a culture shock | the surprise of a different culture | The food was a real culture shock.
| strange | unusual, not normal | It felt strange to eat dinner at 5 p.m.
| miss | feel sad that someone or something isn't there | I miss my family.
| get the hang of | learn how to do something | I'm getting the hang of the new system.
| an adjustment | a small change | Working from home needed some adjustment.

=== NEW WORDS · 2 OF 2 | Three structures
| Structure | Meaning | Example
|---|
| used to + verb | a past habit (not now) | I used to smoke. (I don't now.)
| be used to + -ing / noun | it's normal for me | I'm used to working nights.
| get used to + -ing / noun | it's becoming normal | I'm getting used to the cold.

=== EXERCISE 1 | Change words
? Choose the right word.
1. In my first month abroad, I was very [homesick/strange]. I missed my mum's cooking. = homesick
2. It took me a few weeks to [settle in/miss] at the new office. = settle in
3. Shops closed on Sunday? That was a real [culture shock/routine] for me. = culture shock
4. The new software is difficult, but I'm [getting the hang of/adapting to] it. = getting the hang of
5. Children [adapt/miss] to new schools faster than adults. = adapt
6. I [miss/settle] my old colleagues. = miss

=== GRAMMAR · USED TO, BE USED TO, GET USED TO | Past and present
| Sentence | Meaning
|---|
| I used to live in a small village. | in the past, not now
| I didn't use to like coffee. | negative (no -d after did)
| Did you use to play football? | question
| I'm used to getting up at 5. | it's normal for me, no problem
| I'm not used to driving on the left. | it's new and difficult
| I'm getting used to my new job. | it's becoming easier
> After be / get used to, use -ing or a noun: I'm used to the noise. · I'm used to working late (not: used to work late).

=== EXERCISE 2 | Choose the form
? Choose the right form.
1. I [used to live/am used to live] in Kraków, but now I live in Gdańsk. = used to live
2. She's a nurse. She's used to [working/work] at night. = working
3. I [didn't use to/didn't used to] like vegetables. = didn't use to
4. It's hard at first, but you'll [get used to/used to] it. = get used to
5. I'm not used to [the cold/cold weathering] yet. = the cold
6. [Did you use to/Were you used to] have long hair? = Did you use to

=== READING | Six months in Dublin
> When Radu moved from Bucharest to Dublin for a job in a tech company, he thought the hardest thing would be the language. It wasn't. "My English was fine," he says. "The hard part was everything else."
> At first, he couldn't get used to the weather. "In Romania we have real summers. Here it rains a little every day — but people don't use umbrellas!" Dinner was another surprise. "At home we used to eat at eight or nine in the evening. My colleagues eat at six. I was always hungry at midnight."
> Work was different too. "In my old job, we used to have long meetings and the boss made every decision. Here, the junior people speak in meetings and nobody waits for the manager." In the first month, he felt homesick and a bit lost.
> Six months later, Radu has settled in. He's used to the rain, he's getting used to early dinners, and he even speaks up in meetings. "The funny thing," he says, "is that when I go home now, Bucharest feels a little strange!"

=== READING · QUESTIONS | True or false?
? Read the text. Is it true or false?
1. Radu's biggest problem was the language. [True/False] = False
2. In Dublin it rains a little almost every day. [True/False] = True
3. In Romania, Radu used to eat dinner at six. [True/False] = False
4. In Radu's old job, the boss made all the decisions. [True/False] = True
5. Radu is now used to the rain. [True/False] = True
6. Bucharest feels completely normal to him now. [True/False] = False

=== EXERCISE 3 | Complete the sentence
? Write the right form of the verb in brackets.
1. I used to ___ (work) in a bank, but now I'm a teacher. = work
2. I'm used to ___ (wake up) early — I've done it for years. = waking up
3. She's getting used to ___ (live) alone. = living
4. We didn't use to ___ (have) a car. = have
5. Are you used to ___ (speak) English at work? = speaking

=== SPEAKING · THEN AND NOW | Your life story
Tell your teacher about three things you used to do and don't do now, two things you're used to, and one thing you're still getting used to. Your teacher asks follow-up questions.

=== SPEAKING · DISCUSS | Over to you
- Debate: "Everyone should live abroad for at least a year." Agree or disagree?
- Argue the opposite: what are the good things about staying in one place all your life?
- Tell your own story: your biggest culture shock.

=== WRAP-UP | 60 seconds
In 60 seconds: describe the first week at your current job or school. What was hard to get used to?`,
  shortTask: { instructions: "Write the right form of the verb in brackets, or a word from the class.",
    questions: ["I used to ___ in London, but now I live in Warsaw. (live)", "She's used to ___ long hours. (work)", "I'm getting used to ___ by bike. (commute)", "We didn't use to ___ a dog. (have)", "In my first year abroad, I was very ___ — I missed everyone.", "It took me two months to settle ___ at the new company.", "I'm finally getting the ___ of the new software.", "Eating dinner at 10 p.m. was a culture ___ for me."],
    answers: ["live", "working", "commuting", "have", "homesick", "in", "hang", "shock"] },
  longTask: { instructions: "Use used to, be used to and get used to at least two times each, and five words from the class.", writing: "Write about a big change in your life (a new job, a new city, a new country, becoming a parent) (100–130 words). What did you use to do? What are you used to now? What are you still getting used to?", minWords: 100 },
  speakingTask: { questions: ["What did you use to do as a child that you don't do now?", "Describe something you found difficult at first but are used to now."] },
},
/* ---------------------------------------------------------------- 21 */
{
  title: "Can you trust the stars?",
  topic: "Online reviews and shopping decisions · verbs + -ing or to-infinitive",
  slidesText: `=== Can you trust the stars?
style: dark
sub: I always avoid buying things with no reviews. But should I believe them? Online shopping, fake reviews — and verbs followed by -ing or to.

=== TODAY | By the end of this class, you can…
1) use verbs + -ing (enjoy, avoid, keep) and verbs + to (decide, want, refuse)
2) talk about online shopping and reviews
3) spot a fake review
4) write a useful review yourself

=== WARM-UP | Let's talk
- Do you read reviews before you buy something? Always?
- Have you ever written a review? What about?
- Have you ever bought something with great reviews that was terrible?

=== NEW WORDS · 1 OF 2 | Reviews and shopping
| Word or phrase | Meaning | Example
|---|
| a review | an opinion about a product or service | The hotel has excellent reviews.
| a rating | a score (e.g. 1–5 stars) | It has a rating of 4.8.
| fake | not real, false | Some reviews are fake.
| reliable | you can trust it | Is this website reliable?
| a seller | a person or company that sells | The seller didn't answer my email.
| deliver / delivery | bring to your home | Delivery takes three days.
| recommend | say that something is good | I'd recommend this café to anyone.
| value for money | good quality for the price | It's not cheap, but it's good value for money.
| disappointed | sad because it wasn't as good as you hoped | I was disappointed with the food.

=== NEW WORDS · 2 OF 2 | Verb + -ing or verb + to?
| verb + -ing | verb + to-infinitive
|---|
| enjoy, avoid, finish, keep, mind, suggest, consider, can't stand | want, decide, plan, hope, refuse, agree, promise, need, offer
| I avoid buying cheap electronics. | I decided to buy the more expensive one.
| Do you mind waiting? | They refused to give me a refund.
| She suggested reading the reviews first. | He promised to deliver on Monday.

=== EXERCISE 1 | Shopping words
? Choose the right word.
1. The hotel has a [rating/seller] of 4.9 out of 5. = rating
2. All 200 reviews were written on the same day. They must be [fake/reliable]. = fake
3. It's cheap and it works well — great [value for money/delivery]. = value for money
4. The photos looked amazing, but the real room was small. I was [disappointed/recommended]. = disappointed
5. [Delivery/Review] is free if you spend more than 100 złoty. = Delivery
6. I'd [recommend/rating] this restaurant to everyone. = recommend

=== GRAMMAR · VERB + -ING OR TO? | Learn them in groups
| Pattern | Example
|---|
| enjoy / avoid / finish / keep + -ing | I keep getting emails from that shop.
| mind / suggest / consider / can't stand + -ing | Would you mind checking the size?
| want / decide / plan / hope + to | We plan to open a second shop.
| refuse / agree / promise / offer / need + to | The seller offered to send a new one.
| would like / would love / would prefer + to | I'd like to return this, please.
> like, love, hate, start can take both: I like reading reviews / I like to read reviews.

=== EXERCISE 2 | -ing or to?
? Choose the right form.
1. I always avoid [buying/to buy] from sellers with no reviews. = buying
2. She decided [to return/returning] the shoes. = to return
3. Do you mind [waiting/to wait] for a few minutes? = waiting
4. The shop refused [to give/giving] me my money back. = to give
5. I enjoy [reading/to read] reviews, even when I don't buy anything. = reading
6. They promised [to deliver/delivering] it by Friday. = to deliver

=== READING | Five stars for sale
> When you choose a restaurant, a hotel or a new phone, the stars matter. Most people check the rating before buying, and many avoid choosing anything with fewer than four stars. That is why some sellers decide to cheat.
> Fake reviews are a big business. Some companies offer to write hundreds of five-star reviews for a fee. Others promise to give customers a free gift or a refund if they agree to leave a good review. Some sellers even keep writing bad reviews about their competitors.
> How can you spot a fake? Experts suggest looking for a few warning signs. Many reviews posted on the same day are suspicious. So are reviews that are very short, very emotional and full of exclamation marks — "Best product ever!!!" Another tip is to read the three-star reviews: they are often the most honest and the most useful.
> Websites and governments have started to fight back, and in several countries fake reviews are now illegal. But until the problem disappears, it's worth remembering: a 4.6 with real, detailed reviews is often better than a perfect 5.0.

=== READING · QUESTIONS | True or false?
? Read the text. Is it true or false?
1. Many people avoid products with fewer than four stars. [True/False] = True
2. Nobody pays for fake reviews. [True/False] = False
3. Some sellers write bad reviews about other sellers. [True/False] = True
4. Many reviews on the same day can be a warning sign. [True/False] = True
5. The writer says five-star reviews are the most useful. [True/False] = False
6. Fake reviews are illegal in some countries. [True/False] = True

=== EXERCISE 3 | Complete with -ing or to
? Write the verb in brackets in the right form.
1. I suggest ___ (read) the three-star reviews first. = reading
2. We've decided ___ (buy) a new washing machine. = to buy
3. He keeps ___ (order) things he doesn't need. = ordering
4. The seller agreed ___ (send) a replacement. = to send
5. I can't stand ___ (wait) for deliveries all day. = waiting

=== SPEAKING · REAL OR FAKE? | Review detectives
Your teacher shows you six reviews of the same hotel. Decide which are real and which are fake, and explain why. Then write one honest review.

=== SPEAKING · DISCUSS | Over to you
- Debate: "Online reviews are more useful than advice from friends." Agree or disagree?
- Argue the opposite: why might a product with bad reviews be a good choice?
- Tell your own story: your best or worst online purchase.

=== WRAP-UP | 60 seconds
In 60 seconds: give a spoken review of something you bought or a place you visited this month.`,
  shortTask: { instructions: "Write the verb in brackets with -ing or to, or a word from the class.",
    questions: ["I always avoid ___ things without reviews. (buy)", "We decided ___ the hotel with the best rating. (book)", "Would you mind ___ the door? (close)", "The shop refused ___ my money back. (give)", "It's not cheap, but it's good value for ___.", "Delivery ___ three working days.", "All the reviews were written on one day. They must be ___.", "I was ___ with the hotel — the room was dirty."],
    answers: ["buying", "to book", "closing", "to give", "money", "takes", "fake", "disappointed"] },
  longTask: { instructions: "Use at least six verbs from the grammar table (both patterns) and six words from the class.", writing: "Write an honest online review (100–130 words) of a product, restaurant, hotel or app. Say what you liked, what you didn't like, and whether you would recommend it.", minWords: 100 },
  speakingTask: { questions: ["Do you trust online reviews? How do you decide what to buy?", "Describe your best or worst online purchase."] },
},
/* ---------------------------------------------------------------- 22 */
{
  title: "Small steps, big difference",
  topic: "Energy, bills and green choices · too, enough, so and such",
  slidesText: `=== Small steps, big difference
style: dark
sub: The flat is too cold, the bills are so high, and it's such a waste. Talking about energy and green choices — with too, enough, so and such.

=== TODAY | By the end of this class, you can…
1) use too and enough correctly
2) use so and such for emphasis
3) talk about energy, bills and the environment at home and at work
4) suggest practical green changes

=== WARM-UP | Let's talk
- Do you think about the environment when you shop or travel?
- What uses the most energy in your home?
- Is your office too hot, too cold or just right?

=== NEW WORDS · 1 OF 2 | Energy and the environment
| Word or phrase | Meaning | Example
|---|
| an energy bill | what you pay for electricity and gas | Our energy bill doubled this winter.
| switch off / turn down | stop / make less (heating, lights) | Switch off the lights when you leave.
| on standby | not off, waiting (TV, computer) | Don't leave the TV on standby.
| insulation | material that keeps heat inside | Good insulation saves money.
| solar panels | panels that make electricity from the sun | We put solar panels on the roof.
| recycle | use materials again | We recycle glass and paper.
| reusable | you can use it many times | I always take a reusable bag.
| a carbon footprint | how much CO₂ you produce | Flying increases your carbon footprint.
| sustainable | good for the environment in the long term | We want a more sustainable office.

=== NEW WORDS · 2 OF 2 | Green habits
| Habit | Saves…
|---|
| turning the heating down by 1°C | about 5–10% of heating energy
| switching devices off, not standby | a little every day
| washing clothes at 30°C | energy and money
| a reusable bottle | hundreds of plastic bottles a year

=== EXERCISE 1 | Energy words
? Choose the right word.
1. Please [switch off/switch up] the lights when you leave the room. = switch off
2. Our house loses a lot of heat. It needs better [insulation/recycling]. = insulation
3. The TV isn't off — it's on [standby/solar]. = standby
4. Flying three times a year makes your [carbon footprint/energy bill] bigger. = carbon footprint
5. I don't buy plastic bottles. I have a [reusable/sustainable] one. = reusable
6. We pay less for electricity since we got [solar panels/insulation]. = solar panels

=== GRAMMAR · TOO, ENOUGH, SO, SUCH | Strong opinions
| Word | Pattern | Example
|---|
| too | too + adjective (more than we want) | The office is too hot.
| too much / too many | + noun | We use too much plastic. · There are too many cars.
| enough | adjective + enough | The flat isn't warm enough.
| enough | enough + noun | We don't have enough time.
| so | so + adjective / adverb | The bill was so high!
| such | such (a / an) + adjective + noun | It was such a big bill! · They're such nice people.
> so / such … that shows a result: It was so cold that we turned the heating up.
> Not: enough warm → warm enough. Not: so big bill → such a big bill.

=== EXERCISE 2 | Choose the right word
? Choose the correct option.
1. It's [too/enough] expensive to heat the whole house. = too
2. The room isn't [big enough/enough big] for ten people. = big enough
3. We waste [too much/too many] energy. = too much
4. It was [such/so] a cold winter. = such
5. The bill was [so/such] high that we changed supplier. = so
6. We don't have [enough money/money enough] for solar panels. = enough money

=== READING | The office that turned down the heat
> Last winter, the energy bill at a software company in Łódź was so high that the director called a meeting. "We can't pay this much again," she said. "We need ideas — and they have to come from you."
> The ideas came quickly. The office was too hot in winter, so they turned the heating down by two degrees. Some people complained that it wasn't warm enough, so the company bought blankets and let people choose desks near the radiators. The lights were on all night, so they installed sensors that switch them off when nobody is in the room. Computers were left on standby every weekend, so now the last person to leave checks the plugs.
> The biggest change was the simplest: the company gave everyone a reusable cup and stopped buying plastic ones. "There were such a lot of cups in the bin every day," says one developer. "Nobody noticed until we counted."
> After a year, the bill was almost 30% lower. "We didn't change the world," the director says. "But we found that small steps, when everyone takes them, make a big difference."

=== READING · QUESTIONS | True or false?
? Read the text. Is it true or false?
1. The director decided all the changes herself. [True/False] = False
2. The office was too cold in winter before the changes. [True/False] = False
3. The company bought blankets for people who felt cold. [True/False] = True
4. Sensors now switch off the lights in empty rooms. [True/False] = True
5. The company still buys plastic cups. [True/False] = False
6. The energy bill fell by almost a third. [True/False] = True

=== EXERCISE 3 | too, enough, so or such?
? Write too, enough, so or such.
1. This coffee is ___ hot to drink. Wait a minute. = too
2. Is the room warm ___ for you? = enough
3. It was ___ a good idea that everyone wanted to try it. = such
4. The bill was ___ expensive that we were shocked. = so
5. There are ___ many lights on in this building! = too

=== SPEAKING · GREEN TEAM | Ten ideas for our office
Find ten changes that would save energy or reduce waste at your office or school. Use too, enough, so and such to explain the problems. Present your top three — and say which is the cheapest.

=== SPEAKING · DISCUSS | Over to you
- Debate: "Individuals can't make a real difference — only governments and big companies can." Agree or disagree?
- Argue the opposite: why might some green changes be a bad idea?
- Tell your own story: a green habit you started — or stopped.

=== WRAP-UP | 60 seconds
In 60 seconds: describe three small changes you could make this week to save energy or money.`,
  shortTask: { instructions: "Write too, enough, so or such, or a word from the class.",
    questions: ["The office is ___ hot in summer. We need air conditioning.", "This flat isn't big ___ for a family of five.", "It was ___ a long meeting that I fell asleep.", "The heating bill was ___ high that we changed supplier.", "Please ___ off the computer before you go home.", "Our house needs better ___ — it loses a lot of heat.", "Don't leave the TV on ___ all night.", "I always take a ___ bag when I go shopping."],
    answers: ["too", "enough", "such", "so", "switch / turn", "insulation", "standby", "reusable"] },
  longTask: { instructions: "Use too, enough, so and such at least six times in total, and six words from the class.", writing: "Write a short proposal to your manager or landlord (100–130 words): \"How we could save energy and money.\" Describe the problems and suggest three changes.", minWords: 100 },
  speakingTask: { questions: ["What do you do to save energy or reduce waste at home?", "Describe a place (an office, a shop, a flat) that is too hot, too cold or too noisy. What should they change?"] },
},
/* ---------------------------------------------------------------- 23 */
{
  title: "Back from the brink",
  topic: "How LEGO nearly failed and came back · the past perfect",
  slidesText: `=== Back from the brink
style: dark
sub: By 2004, LEGO had made so many mistakes that it nearly went bankrupt. How did the famous brick come back? Telling stories with the past perfect.

=== TODAY | By the end of this class, you can…
1) use the past perfect to show what happened earlier: had done
2) tell a business story in the right order
3) talk about success, failure and change in companies
4) discuss what a company should do when things go wrong

=== WARM-UP | Let's talk
- Did you play with LEGO as a child? What did you build?
- Can you name a famous company that had big problems?
- What's the most important thing for a company: new ideas, good products or happy customers?

=== NEW WORDS · 1 OF 2 | Business ups and downs
| Word or phrase | Meaning | Example
|---|
| go bankrupt | not have money to pay debts; the company ends | The shop went bankrupt after two years.
| make a loss / a profit | lose / make money | The company made a loss in 2003.
| the brink | the edge of something bad | The company was on the brink of failure.
| cut costs | spend less money | They cut costs by closing two factories.
| focus on | give most attention to | Focus on what you do best.
| a turnaround | a big change from bad to good | It was one of the best turnarounds in business.
| loyal fans | people who always support you | The brand has millions of loyal fans.
| launch | start selling a new product | They launched a new range of toys.
| a best-seller | a product that sells very well | The set became a best-seller.

=== NEW WORDS · 2 OF 2 | Telling a story in order
| Words | Example
|---|
| at first / in the beginning | At first, everything went well.
| by (2004) | By 2004, the company had lost a lot of money.
| before / after | After they had cut costs, things improved.
| already / just | When the new CEO arrived, the company had already lost millions.
| in the end / finally | In the end, the company came back.

=== EXERCISE 1 | Business words
? Choose the right word.
1. The company spent more than it earned. It [made a loss/made a profit]. = made a loss
2. They closed two shops to [cut costs/launch]. = cut costs
3. The company nearly closed. It was on the [brink/turnaround] of failure. = brink
4. The new phone was a [best-seller/loss] — everyone wanted one. = best-seller
5. We should [focus on/go bankrupt] our best products. = focus on
6. The brand has millions of [loyal fans/costs] who buy every new set. = loyal fans

=== GRAMMAR · THE PAST PERFECT | The earlier past
| Past perfect: had + past participle | Then the past simple
|---|
| The company had grown too fast. | Then it made a big loss.
| When the new CEO arrived, the company had already lost millions. | He started to make changes.
| I had never seen anything like it. | I was amazed.
| After they had cut costs, | the company made a profit again.
> Use the past perfect for something that happened BEFORE another past event.
> If the order is clear (after, before), the past simple is often OK: After they cut costs, things improved.
> Negative: hadn't done · Question: Had you ever…?

=== EXERCISE 2 | Past perfect or past simple?
? Choose the right form.
1. When I arrived at the station, the train [had already left/already left]. = had already left
2. She [had never been/never was] to London before that trip. = had never been
3. After they had launched the new product, sales [went up/had gone up]. = went up
4. I didn't recognise him because he [had changed/changes] so much. = had changed
5. By 2004 the company [had lost/has lost] a lot of money. = had lost
6. We [had finished/finished] dinner when the guests arrived, so we ate again! = had finished

=== READING | The brick that nearly broke
> LEGO was started in Denmark in 1932 by a carpenter who made wooden toys. By the 1990s, its plastic bricks had become famous all over the world. But then something went wrong.
> The company had decided to grow in every direction at once. It had launched clothes, video games, TV shows, theme parks and thousands of new pieces. Many products didn't sell. In 2003 the company made a huge loss, and by 2004 it was close to bankruptcy.
> A new, young CEO took over. He looked at the numbers and found that LEGO had made so many different pieces that the factories could hardly manage. He cut costs, sold most of the theme parks, and told the company to focus on the brick again.
> He also listened to a group the company had ignored for years: adult fans. Some of them had been building with LEGO for decades and had many ideas. LEGO started working with them, and later even let fans suggest new sets online.
> Within a few years, LEGO was making a profit again. By the 2010s, after a successful film and many best-selling sets, it had become one of the most valuable toy companies in the world.

=== READING · QUESTIONS | True or false?
? Read the text. Is it true or false?
1. LEGO started as a company that made wooden toys. [True/False] = True
2. LEGO's problems came because it had stopped making new products. [True/False] = False
3. The company made a big loss in 2003. [True/False] = True
4. The new CEO bought more theme parks. [True/False] = False
5. LEGO had ignored adult fans for years. [True/False] = True
6. LEGO never made a profit again. [True/False] = False

=== EXERCISE 3 | Tell the story
? Write the verb in the past perfect.
1. When the new CEO arrived, the company ___ (lose) a lot of money. = had lost
2. LEGO ___ (make) too many different pieces. = had made
3. Some fans ___ (build) with LEGO for decades. = had built / had been building
4. I was nervous because I ___ (never / give) a presentation before. = had never given
5. By the time we got to the cinema, the film ___ (start). = had started

=== SPEAKING · STORYTELLING | Rise, fall and comeback
Choose a company, a sports team or a famous person who had problems and came back. Tell the story in order. Use the past perfect at least three times: "By then, they had…".

=== SPEAKING · DISCUSS | Over to you
- Debate: "A company should do one thing well, not many things." Agree or disagree?
- Argue the opposite: why is it sometimes good for a company to try many new things?
- Tell your own story: a time something went wrong for you, and how you came back.

=== WRAP-UP | 60 seconds
In 60 seconds: tell the story of your day yesterday using "by the time…", "before…" and "after I had…".`,
  shortTask: { instructions: "Write the verb in the past perfect, or a word from the class.",
    questions: ["When we got to the airport, the plane had already ___. (leave)", "I ___ never seen snow before I moved to Norway. (see)", "By 2004, the company ___ a lot of money. (lose)", "She was tired because she ___ all night. (work)", "The company spent more than it earned and made a ___.", "The new CEO decided to cut ___.", "The book was a ___ — it sold millions of copies.", "The company was on the ___ of bankruptcy."],
    answers: ["left", "had", "had lost", "had worked / had been working", "loss", "costs", "best-seller", "brink"] },
  longTask: { instructions: "Use the past perfect at least five times, and six words from the class.", writing: "Write the story of a company, a team or a person who had serious problems and came back (100–130 words). What had gone wrong? What did they change?", minWords: 100 },
  speakingTask: { questions: ["Tell the story of a company or brand you know that had problems. What happened?", "Describe a time when something had gone wrong before you arrived somewhere. What did you do?"] },
},
/* ---------------------------------------------------------------- 24 */
{
  title: "Looking ahead",
  topic: "Plans, predictions and career goals · future forms · course review",
  slidesText: `=== Looking ahead
style: dark
sub: I'm meeting my manager on Friday. I'm going to ask for more responsibility. I think I'll get it! Talking about the future — and looking back at the course.

=== TODAY | By the end of this class, you can…
1) choose the right future form: will, going to or the present continuous
2) talk about plans, arrangements and predictions
3) set clear goals for your career and your English
4) review the key grammar of the B1 course

=== WARM-UP | Let's talk
- What are you doing this weekend?
- What are you going to do differently next year?
- Where do you think you'll be in five years?

=== NEW WORDS · 1 OF 2 | Goals and plans
| Word or phrase | Meaning | Example
|---|
| a goal | something you want to achieve | My goal is to pass the B2 exam.
| achieve | succeed in doing something | She achieved all her goals this year.
| a deadline | the date when something must be finished | What's the deadline for the project?
| a promotion | a better job in the same company | He's hoping for a promotion.
| ambitious | wanting to be very successful | She's very ambitious.
| look forward to | be happy about something in the future | I'm looking forward to the holidays.
| be about to | do something very soon | The meeting is about to start.
| set (a goal) | decide on | I set three goals every January.
| keep track of | check your progress | I keep track of new words in an app.

=== NEW WORDS · 2 OF 2 | Which future?
| Form | Use | Example
|---|
| will | decisions now, promises, predictions (opinion) | I'll help you. · I think it'll rain.
| going to | plans and intentions, predictions with evidence | I'm going to learn Spanish. · Look at those clouds — it's going to rain.
| present continuous | fixed arrangements (time, place, other people) | I'm meeting the client at 10 tomorrow.

=== EXERCISE 1 | Goal words
? Choose the right word.
1. My [goal/deadline] for next year is to speak English at meetings. = goal
2. She worked hard and got a [promotion/goal]. = promotion
3. I'm really looking forward [to/for] the holidays. = to
4. Hurry up! The film is [about to/looking forward to] start. = about to
5. I use an app to keep [track/goal] of my progress. = track
6. He wants to be the director one day. He's very [ambitious/achieved]. = ambitious

=== GRAMMAR · FUTURE FORMS | Plan, arrangement or prediction?
| Situation | Best form | Example
|---|
| You decide now | will | It's cold. I'll close the window.
| You have a plan | going to | I'm going to look for a new job next year.
| It's in your calendar | present continuous | We're flying to Rome on Friday.
| You think / believe | will | I think prices will go up.
| You can see the evidence | going to | She's going to win — she's miles ahead!
| Promise or offer | will | I'll send you the file tonight.
> After when, as soon as, before, after, use the present: I'll call you when I arrive (not: when I will arrive).

=== EXERCISE 2 | Choose the future form
? Choose the best option.
1. The phone's ringing. — OK, I ['ll answer/'m answering] it. = 'll answer
2. I ['m meeting/will meet] Kasia for lunch at one. It's in my diary. = 'm meeting
3. I've decided — I['m going to/'ll] study for the B2 exam next year. = 'm going to
4. Look at the sky! It ['s going to/will be going to] rain. = 's going to
5. I think robots [will/are going] do many of our jobs one day. = will
6. I'll call you when I [arrive/will arrive]. = arrive

=== READING | Letters to the future
> On the last day of her English course, Monika's teacher gave everyone a strange task: "Write a letter to yourself. I'm going to post it to you in one year."
> Monika wrote about her plans. "Next year I'm going to speak English in every team meeting, not just listen. I'm going to read one book in English every month. I think I'll feel more confident by the summer." She also wrote about one fixed date: "In March I'm giving my first presentation to our client in London. I'm terrified!"
> A year later, an envelope arrived. Monika read it on the bus and laughed. Some things had happened: she had given the presentation in London, and it had gone well. Some hadn't: she had read three books, not twelve. And one thing had surprised her — she had been promoted, partly because she now spoke up in meetings.
> That evening, she wrote a new letter. "This time I'm going to set fewer goals," she wrote, "but I'll keep track of them every month."

=== READING · QUESTIONS | True or false?
? Read the text. Is it true or false?
1. The teacher posted the letters one year later. [True/False] = True
2. Monika planned to read one English book a week. [True/False] = False
3. Monika's presentation in London was a fixed arrangement. [True/False] = True
4. The presentation went badly. [True/False] = False
5. Monika read twelve books. [True/False] = False
6. Monika was promoted. [True/False] = True

=== EXERCISE 3 | B1 course review
? Choose the correct form. Everything is from this course!
1. Could you tell me where [the station is/is the station]? = the station is
2. I've [been working/worked] here since 2020 and I love it. = been working
3. The bridge [was built/built] in 1890. = was built
4. If I [were/would be] you, I'd take the job. = were
5. She told me she [was/is being] tired. = was
6. That [can't/mustn't] be true — he's in Spain! = can't
7. I'm used to [working/work] at night. = working
8. When I arrived, the meeting [had started/has started]. = had started

=== SPEAKING · LETTER TO THE FUTURE | One year from now
Tell your teacher what you're going to do in the next year (plans), what's already in your calendar (arrangements) and what you think will happen (predictions). Your teacher asks questions — and remembers!

=== SPEAKING · LOOK BACK | Your English then and now
- Debate: "The best way to learn English is to use it at work every day." Agree or disagree?
- Tell your own story: one moment in this course when you felt your English was really improving.
- What are you going to do to keep improving after B1? Make a plan for the next six months.

=== WRAP-UP | 60 seconds
In 60 seconds: describe your English one year from now — and the three steps that will get you there.`,
  shortTask: { instructions: "Write the right future form (will, going to or the present continuous), or a word from the class.",
    questions: ["It's cold in here. I ___ close the window. (decision now)", "We ___ the client at 10 tomorrow — it's in my calendar. (meet)", "I've decided. I'm ___ to learn Spanish next year.", "I'll call you as soon as I ___. (arrive)", "My ___ for this year is to pass the B2 exam.", "I'm really looking ___ to the summer holidays.", "Hurry! The train is ___ to leave.", "She worked very hard and got a ___ to team leader."],
    answers: ["'ll / will", "'re meeting / are meeting", "going", "arrive", "goal", "forward", "about", "promotion"] },
  longTask: { instructions: "Use will, going to and the present continuous at least twice each, and five words from the class.", writing: "Write a letter to yourself one year from now (120–150 words). Describe your plans, your arrangements and your predictions for your work, your life and your English.", minWords: 120 },
  speakingTask: { questions: ["What are your plans for next year? Talk about work, your free time and your English.", "What has been the most useful part of this course for you?", "Make three predictions about your life five years from now."] },
},
];
