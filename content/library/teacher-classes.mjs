/* The teacher's own six classes (from the slide decks the teacher shared, Dec 2026), written as slides in the text format of
   src/classroom-slides.js. Exercises carry their answers after " = "; students see them only after checking.
   Answer slides from the decks became the exercises' answers. Levels: A2 ×3, B1 ×2, B2 ×1. */

export const classes = [
/* ================================================================ A2 */
{
  id: "lib-a2-t1", level: "A2",
  title: "In, on, at · doing or to do?",
  topic: "Quick test · prepositions of time and place · verb + -ing or to",
  slidesText: `=== in · on · at — doing or to do?
style: dark
sub: Two short exercises for each part, then it's your turn to speak.
words: Part A · in, on, at · Part B · doing or to do?

=== PART A · IN, ON OR AT? · EXERCISE 1 | Circle the correct word
? Choose in, on or at.
1. My birthday is [in/on/at] May. = in
2. The meeting starts [in/on/at] 9 o'clock. = at
3. I don't work [in/on/at] Sundays. = on
4. I always feel tired [in/on/at] the afternoon. = in
5. My flight is [in/on/at] 3 January. = on
6. I can't sleep well [in/on/at] night. = at
7. My keys are [in/on/at] the table. = on
8. My sister lives [in/on/at] Kraków. = in
9. I'll wait for you [in/on/at] the bus stop. = at
10. There's a big clock [in/on/at] the wall. = on

=== PART A · IN, ON OR AT? · EXERCISE 2 | Complete the text
I started a new job (1) ___ March. The office is (2) ___ the city centre, (3) ___ the fifth floor. I start work (4) ___ 8:30, so I have breakfast (5) ___ home and a second coffee (6) ___ my desk. (7) ___ Fridays we work from home. (8) ___ the summer, I took a cooking class (9) ___ Saturday mornings. Now I'm looking forward to the holidays (10) ___ the end of December. I'm staying (11) ___ my parents' house (12) ___ the mountains.

? Write in, on or at in each gap.
1. I started a new job ___ March. = in
2. The office is ___ the city centre, = in
3. ___ the fifth floor. = on
4. I start work ___ 8:30, = at
5. so I have breakfast ___ home = at
6. and a second coffee ___ my desk. = at
7. ___ Fridays we work from home. = on
8. ___ the summer, I took a cooking class = in
9. ___ Saturday mornings. = on
10. the holidays ___ the end of December. = at
11. I'm staying ___ my parents' house = at
12. ___ the mountains. = in

=== PART A · YOUR TURN TO SPEAK | Something you learned this year
> EXAMPLE
> In February, I started learning to swim. I go to the pool on Tuesdays and Thursdays at 7 in the morning. At first I was scared, but in the summer I swam in the sea for the first time. Now I can swim at the weekend with my kids!
**Now you.** Talk for one minute. Use in, on and at at least five times.
- When did you start?
- Where did you learn it?
- What days and times?
- How is it going now?

=== PART B · DOING OR TO DO? · EXERCISE 1 | Circle the correct form
? Choose the right form.
1. I enjoy [cooking/to cook] for my friends. = cooking
2. This year I decided [learning/to learn] Spanish. = to learn
3. She wants [visiting/to visit] Japan one day. = to visit
4. Do you mind [waiting/to wait] a few minutes? = waiting
5. I hope [seeing/to see] you soon. = to see
6. He finished [writing/to write] the report at midnight. = writing
7. We're planning [moving/to move] next year. = to move
8. I can't stand [getting/to get] up early. = getting
9. I'm interested in [learning/to learn] photography. = learning
10. Oh no! I forgot [calling/to call] my mum yesterday. = to call

=== PART B · DOING OR TO DO? · EXERCISE 2 | Put the verb in the correct form
? Write the -ing form or to + verb.
1. I need ___ (buy) a new phone. = to buy
2. My brother suggested ___ (go) to the cinema. = going
3. I promise ___ (call) you tomorrow. = to call
4. She keeps ___ (forget) her keys! = forgetting
5. I'm looking forward to ___ (see) you. = seeing
6. Would you like ___ (come) for dinner? = to come
7. I gave up ___ (eat) chocolate in November. = eating
8. They agreed ___ (help) us move flat. = to help
9. Please stop ___ (talk) and listen. = talking
10. I'm good at ___ (cook), but bad at cleaning. = cooking

=== PART B · WHAT DO YOU THINK? | Opinion questions
1) What do you enjoy doing in your free time — and what do you want to learn to do next year?
2) When something is very difficult, is it better to keep trying or to give up? Why?
> EXAMPLE
> I enjoy reading and walking in the forest. Next year I want to learn to play the guitar. I tried to learn before, but I gave up after two months. This time I'm going to keep practising every day — I hope to play one song at Christmas!
**Now you.** Answer both questions. Use at least four verbs + -ing or to.

=== WELL DONE! | One last challenge
Make one sentence about your plans for next year. Use in, on or at — and one verb with -ing or to.
> Example: In January, I'm going to start learning Italian on Monday evenings.`,
  shortTask: { instructions: "Write in, on or at — or the right form of the verb (-ing or to + verb).",
    questions: ["I usually go to the gym ___ Monday evenings.", "We always have a party ___ New Year's Eve.", "My office is ___ the third floor.", "I'll meet you ___ the station ___ 6 o'clock.", "I'm thinking about ___ (change) my job.", "She managed ___ (finish) the project on time.", "Do you enjoy ___ (work) from home?", "I'd like ___ (visit) Lisbon next spring."],
    answers: ["on", "on", "on", "at", "changing", "to finish", "working", "to visit"] },
  speakingTask: { questions: ["Tell me about something you learned this year. When and where did you learn it? Use in, on and at.", "What do you enjoy doing at the weekend, and what do you want to learn to do next year?"] },
},
{
  id: "lib-a2-t2", level: "A2",
  title: "Holiday plans",
  topic: "Christmas, New Year and plans · going to and the present continuous",
  slidesText: `=== Holiday Plans
style: dark
sub: Talking about Christmas, New Year — and what you're going to do.

=== WARM-UP · DO YOU REMEMBER? | Christmas shopping: circle the correct word
? Choose the correct word.
1. The shop is [between/among] the bank and the pharmacy. = between
2. Chocolate is very popular [between/among] children at Christmas. = among
3. I bought two scarves. [Both/All] of them are red. = Both
4. [Both/All] the shops in the city centre are open on Sunday. = All
5. "The blue box or the green box?" "[Either/Any] is fine." = Either
6. You can pay at [either/any] of the ten tills. = any
7. I tried on two jackets, but [neither/none] of them fitted. = neither
8. I asked five shops, but [neither/none] of them had my size. = none
9. This year I'm buying [fewer/less] presents. = fewer
10. I want to spend [fewer/less] money this Christmas. = less

=== WARM-UP · QUICK QUESTIONS | Answer with the word in bold
1) What do you want **less** of this December?
2) Who do you usually sit **between** at a family dinner?
3) Name a present **all** your family would like.

=== NEW WORDS · 1 OF 2 | Holiday words
| Word | Meaning | Example
|---|
| to celebrate | to do something special on a happy day | We celebrate Christmas with my grandparents.
| a tradition | something a family or country does every year | Eating carp is a Polish Christmas tradition.
| to decorate | to make a place look beautiful | We decorate the tree on 23 December.
| to wrap (a present) | to put paper around a present | I always wrap presents the night before.
| to get together | to meet as a group | The whole family gets together on Christmas Eve.

=== NEW WORDS · 2 OF 2 | More holiday words
| Word | Meaning | Example
|---|
| to catch up (with sb) | to talk to someone you haven't seen for a long time | I want to catch up with my old school friends.
| to stay in | to stay at home, not go out | On New Year's Day I'm going to stay in and relax.
| to eat out | to eat in a restaurant | We're eating out on Friday — I booked a table.
| to look forward to | to feel happy about something in the future | I'm looking forward to seeing you!
| a New Year's resolution | a promise to change something next year | My resolution is to read more books.
> Watch out: look forward to + -ing → I'm looking forward to seeing you. (Not: to see you)

=== EXERCISE 1 | Match the halves
1) Every year we decorate …
2) I'm really looking forward …
3) It's cold, so tonight we're going to stay …
4) My New Year's …
5) I haven't seen Kasia for months — we need to catch …
6) On Christmas Eve, the whole family gets …
7) Can you help me wrap …
8) Opening one present on Christmas Eve is a family …
- a) in and watch a film.
- b) tradition in our house.
- c) up over coffee.
- d) the tree with my children.
- e) resolution is to go to the gym.
- f) together at my parents' house.
- g) to the holidays!
- h) these presents? I'm terrible at it.
? Choose the right ending for each sentence.
options: a b c d e f g h
1. Every year we decorate … = d
2. I'm really looking forward … = g
3. It's cold, so tonight we're going to stay … = a
4. My New Year's … = e
5. … we need to catch … = c
6. On Christmas Eve, the whole family gets … = f
7. Can you help me wrap … = h
8. Opening one present on Christmas Eve is a family … = b

=== GRAMMAR · TALKING ABOUT PLANS | Two ways to talk about the future
| going to + verb | am / is / are + -ing
|---|
| A plan in your head. You decided. Maybe no date yet. | An arrangement in your calendar: a time, a place, other people — often booked.
| I'm going to decorate the tree this weekend. | We're eating out on Friday at 7.
| I'm going to learn to ski one day. | I'm meeting Kasia at Café Rynek tomorrow.
> Easy test: is it in your calendar? → present continuous. Just in your head? → going to. Often both are fine.

=== GRAMMAR · QUESTIONS AND QUICK PRACTICE | Ask and answer
| Questions | Negatives
|---|
| Are you going to celebrate with your family? | I'm not going to eat too much this year!
| What are you doing on New Year's Eve? | We aren't eating out on Friday. We're staying in.
**Quick fire:** What are you doing tonight? Tomorrow? On Saturday? What are you going to do on New Year's Eve?

=== READING | Ola's holiday plans
> Hi Ewa!
> I can't believe it's almost Christmas! I'm really looking forward to a break from work. This weekend I'm going to decorate the tree with my kids, and on Sunday I'm going to wrap all the presents. I always leave it until the last minute!
> On Christmas Eve, the whole family is getting together at my parents' house. We have a funny tradition: everyone has to sing one song before we open the presents. My dad always chooses the same one!
> After Christmas, I'm not going to do much. I just want to stay in, sleep and watch films. But on the 28th I'm eating out with my old colleagues from the bank — I booked a table at that new Italian restaurant. I can't wait to catch up with everyone.
> And New Year's Eve? We're celebrating at a friend's flat. My New Year's resolution is to stop checking work emails at night. Wish me luck!
> What are you doing for the holidays? Ola

=== READING · QUESTIONS | What are Ola's plans?
? Answer the questions. Then check: you'll see the answers.
1. What is Ola going to do this weekend? = Decorate the tree with her kids, and wrap the presents on Sunday.
2. Where is her family getting together on Christmas Eve? = At her parents' house.
3. What is the family tradition? = Everyone sings one song before they open the presents.
4. What is she doing on 28 December? Who with? = Eating out with her old colleagues from the bank.
5. Find one plan with going to and one arrangement with -ing. Why does she use each one? = "I'm going to decorate" is a plan; "I'm eating out on the 28th" is an arrangement (she booked a table).
6. What is her New Year's resolution? Is it a good one? Why? = To stop checking work emails at night.

=== EXERCISE 2 | Complete with the new words
words: celebrate · tradition · decorate · wrap · get together · catch up · eat out · look forward to
? Use each word once. Change the form if you need to.
1. I'm ___ my holiday — only two more weeks! = looking forward to
2. Do you want to cook tonight, or shall we ___? = eat out
3. We always ___ the house with lights in December. = decorate
4. My grandparents ___ their 50th wedding anniversary last year. = celebrated
5. In my family, we ___ every Sunday for lunch. = get together
6. Let's meet for coffee and ___ — I want to hear all your news! = catch up
7. Can I ___ this present here? I need some paper. = wrap
8. Making pierogi together on 23 December is our family ___. = tradition

=== EXERCISE 3 | going to or present continuous?
? Put the verb in the correct form. Sometimes both are possible.
1. I've got tickets! We ___ (see) a concert on Saturday at 8 p.m. = are seeing / 're seeing / are going to see / 're going to see
2. Next year, I ___ (learn) to ski. I decided yesterday. = am going to learn / 'm going to learn
3. "What ___ you ___ (do) on Christmas Day?" "We're visiting my aunt." = are … doing / are doing
4. My sister ___ (fly) to London on the 20th. Her flight is at 6 a.m. = is flying / 's flying
5. This year I ___ (not / buy) expensive presents. Too much money! = am not going to buy / 'm not going to buy
6. Look at all this food! I think I ___ (eat) too much again. = am going to eat / 'm going to eat

=== SPEAKING · YOUR HOLIDAYS | Tell me about your plans
- What are you doing on Christmas Eve? Who is getting together at your house?
- What is your favourite holiday tradition?
- Are you going to stay in or go out on New Year's Eve?
- Who do you want to catch up with during the holidays?
- What are you most looking forward to this December?
- What is your New Year's resolution? Are you going to keep it this time?

=== WRAP-UP | Your top three plans
Tell me three plans for the holidays. Use going to or the present continuous — and one new word in each sentence.
> Homework: write a message like Ola's (80–100 words) about your holiday plans. Use six new words.`,
  longTask: { instructions: "Write a message to a friend, like Ola's, about your holiday plans.", writing: "Write a message (80–100 words) about your plans for Christmas and New Year. Use going to and the present continuous, and six new words from the class.", minWords: 80 },
  speakingTask: { questions: ["What are you doing on Christmas Eve, and who is getting together at your house?", "What is your New Year's resolution, and how are you going to keep it?"] },
},
{
  id: "lib-a2-t3", level: "A2",
  title: "Not your usual 9 to 5",
  topic: "Three unusual jobs · work phrases · do/does · a, an, the",
  slidesText: `=== Not your usual 9 to 5
style: dark
sub: Three unusual jobs, useful work phrases and the little words we forget.
words: Vocabulary · Reading · Grammar · Retelling · Speaking

=== TODAY | By the end of this lesson, you can…
1) talk about work with phrases like **deal with** and **flexible hours**
2) understand three short stories about unusual jobs
3) ask questions with **do** and **does**, and choose **a**, **an** or **the**
4) retell a story and interview someone about their job

=== WARM-UP · LET'S TALK | What makes a job a dream job?
- What makes a job a dream job?
- What's the strangest job you know? Who does it?
- What's the most unusual job you have seen in an advert?

=== BEFORE YOU READ | Guess the job
| A · Paid to Sleep | B · The Loneliest Office in Scotland | C · Waiting for a Living
|---|
| hotel · Finland · pillows · a report · 3,000 people · free breakfast | a tiny island · lighthouse · storms · puffins · a boat · sunsets | London · a queue · a new phone · an umbrella · 19 hours · rain
What do you think each person does all day? Which job would you try — and which would you never do?

=== KEY VOCABULARY | Words for work
| Phrase | Meaning | Example
|---|
| a perk | an extra thing you get from your job, not your salary | Her favourite perk is free breakfast.
| to be responsible for | to have the job of doing or looking after something | She is responsible for testing the beds.
| to deal with | to do what is needed to solve a problem or handle a situation | In winter he deals with terrible storms.
| flexible hours | you can choose when you start and finish work | He has flexible hours, so he reads on the beach.
| to apply for (a job) | to ask officially for a job | 3,000 people applied for the job.
| to earn | to get money for work | He earns about £20 an hour.

=== READING · A | Paid to Sleep — Mia, 27
Mia is a hotel bed tester. Yes — she gets paid to sleep! She works for a hotel chain in Finland, and she is responsible for testing the beds in all its new hotels. Every month she travels to a different city. She arrives at the hotel in the evening, has a hot shower and goes to bed early. But she doesn't just sleep. First, she checks the pillows, the sheets and the mattress, and in the morning she writes a short report. "People think it's an easy job," she says, "but it isn't. Sometimes the bed is too soft or the room is too noisy, and I don't sleep at all." Mia applied for the job after she saw an advert online — and 3,000 other people applied too! Her favourite perk? Free breakfast in every hotel.

=== RETELLING · STORY A | Mia, the bed tester
Close the text. Tell the story using only these words.
words: hotel bed tester · Finland → responsible for testing beds → a new city every month → pillows, sheets, mattress → a short report → "not an easy job" → applied for · 3,000 people → the best perk: free breakfast
**Then answer**
- Does Mia sleep well every night? Why not?
- What does she do before she goes to sleep?
- Would you apply for this job? Why / why not?

=== READING · B | The Loneliest Office in Scotland — Tom, 44
Tom lives and works on a tiny island off the coast of Scotland, and he is the only person there. His job is to look after an old lighthouse and the island's birds. Every morning he gets up at six, walks around the island and counts the puffins. He also repairs things when they break, and in winter he deals with terrible storms. "Some days the wind is so strong that I can't open the door," he laughs. A boat brings food and letters once a week. Tom doesn't have a TV, and the internet works for only an hour a day. Does he feel lonely? "Sometimes," he says. "But I have about 2,000 puffins for company!" He has flexible hours, so in the afternoon he often reads on the beach. The best perk? The sunsets.

=== RETELLING · STORY B | Tom, the island keeper
Close the text. Tell the story using only these words.
words: tiny island · Scotland → the only person → a lighthouse and birds → gets up at six · counts puffins → deals with storms → a boat once a week → no TV · internet an hour a day → flexible hours · the beach · sunsets
**Then answer**
- Does Tom have a TV? What does he do in the afternoon?
- How often does the boat come?
- Could you do this job? For how long?

=== READING · C | Waiting for a Living — Raj, 35
Raj is a professional queuer in London. People pay him to wait in a queue for them. He stands outside shops when a new phone comes out, outside theatres for cheap tickets and outside government offices. He earns about £20 an hour. Raj has flexible hours, which is perfect, because he is also a student at a university. "I study while I wait," he explains. "I bring a chair, a flask of tea and an umbrella — it's London, after all!" The hardest part of the job is the weather. Last December he waited for nineteen hours in the rain for a pair of trainers. He also deals with angry people who try to push in. Does he enjoy his job? "Yes, I do. I meet interesting people every day, and I'm never bored."

=== RETELLING · STORY C | Raj, the professional queuer
Close the text. Tell the story using only these words.
words: professional queuer · London → people pay him to wait → phones · tickets · offices → £20 an hour → a student · flexible hours → a chair, tea and an umbrella → 19 hours in the rain → deals with people who push in
**Then answer**
- How much does Raj earn?
- What does he do while he waits?
- Does he enjoy his job? Which job is your favourite of the three?

=== READING · B1 PRELIMINARY STYLE | Which person…?
A = Mia · B = Tom · C = Raj. You can use each letter more than once.
? Write A, B or C.
options: A B C
1. travels to a new city every month? = A
2. is the only person at their workplace? = B
3. is studying at the same time? = C
4. can only go online for a short time each day? = B
5. had to compete with many people to get the job? = A
6. sometimes has to deal with rude people? = C
7. says the job is harder than people think? = A
8. once waited outside all day and night in bad weather? = C

=== GRAMMAR · PRESENT SIMPLE | Do or does?
Find these sentences in the stories. Why **does** and not do? Why **feel** and not feels?
> Does he feel lonely? (B) · She doesn't just sleep. (A) · Does he enjoy his job? – Yes, I do. (C) · Tom doesn't have a TV. (B)
| | Questions | Negatives | Short answers
|---|
| I / you / we / they | Do you work at night? | I don't work at night. | Yes, I do. / No, I don't.
| he / she / it | Does she work at night? | She doesn't work at night. | Yes, she does. / No, she doesn't.

=== GRAMMAR | Three rules to remember
| Rule | Not | Say
|---|
| 1 After does / doesn't, the verb has no -s | Does she works in HR? She doesn't likes it. | Does she work in HR? She doesn't like it.
| 2 Question word first, then do / does | Where Tom lives? | Where does Tom live?
| 3 Don't forget do / does in questions | You like your job? | Do you like your job?
> Interview tip: "What do you do?" = What's your job? Answer: "I'm an HR specialist." or "I work in HR."

=== PRACTICE · DO OR DOES? | Complete with do, does, don't or doesn't
? Write do, does, don't or doesn't.
1. ___ Mia travel a lot for work? – Yes, she does. = Does
2. Where ___ Tom live? = does
3. Tom ___ have a TV on the island. = doesn't / does not
4. ___ you work flexible hours? = Do
5. What ___ Raj bring with him? = does
6. Puffins ___ live in big cities. = don't / do not
7. I ___ like waiting in queues – it's so boring! = don't / do not
8. How much ___ Raj earn an hour? = does
Now answer questions 1, 2, 4, 5 and 8 — in full sentences.

=== GRAMMAR · ARTICLES | a, an, the — or nothing?
| Use | When? | From the stories
|---|
| a / an | one of many, the first time we say it — and always with jobs | Mia is a hotel bed tester. · He is also a student.
| a or an? | listen to the first sound, not the letter | an hour · an umbrella · an advert · a university
| the | we both know which one: we said it before, there's only one, or with the best / the hardest | the island's birds · The hardest part of the job · The best perk
| – (nothing) | things in general: plurals and uncountable nouns | People pay him to wait. · Puffins · tea · information
> Ask yourself before every noun: one of many? the one we both know? or things in general?

=== GRAMMAR | The ones we forget most
| Not | Say
|---|
| She is nurse. | She is a nurse.
| I have an interview tomorrow. Interview is at 9. | I have an interview tomorrow. The interview is at 9.
| He studies at an university. | He studies at a university.
| The people love flexible hours. | People love flexible hours.
| Can you give me an advice? | Can you give me some advice?
| We need an information about the job. | We need some information about the job.

=== PRACTICE · ARTICLES | Choose a, an, the or – (no article)
An HR manager is talking about a new receptionist.
> Last week, our company posted (1) ___ advert for (2) ___ new receptionist. (3) ___ advert was online for five days, and we got over 200 applications! (4) ___ good receptionists are hard to find, so I read every CV carefully. Then we invited six people for (5) ___ interview. One woman arrived (6) ___ hour early – she was really nervous! She was also (7) ___ university student, and she had (8) ___ experience from her parents' hotel. She was (9) ___ best candidate, so we offered her (10) ___ job.
? Choose the right article for each gap.
options: a an the –
1. our company posted (1) ___ advert = an
2. for (2) ___ new receptionist = a
3. (3) ___ advert was online for five days = the
4. (4) ___ good receptionists are hard to find = –
5. we invited six people for (5) ___ interview = an
6. One woman arrived (6) ___ hour early = an
7. She was also (7) ___ university student = a
8. she had (8) ___ experience from her parents' hotel = –
9. She was (9) ___ best candidate = the
10. so we offered her (10) ___ job = the
Is this a good way to choose a receptionist? What does your company do?

=== SPEAKING · ROLE-PLAY | You're the recruiter
**Part 1 · Interview me.** I want one of the three jobs. Ask me at least 6 questions with do or does. Then decide: do I get the job?
- What do you do now?
- Why do you want this job?
- How do you deal with…?
- Do you need flexible hours?
**Part 2 · Your real job.** Now I ask you. Answer in full sentences and use 2 phrases from today.
- What do you do? What are you responsible for?
- What do you deal with every day?
- Does your company offer flexible hours? What's the best perk?

=== WRAP-UP | Exit ticket
? Correct the mistakes.
1. Does she works in HR? = Does she work in HR?
2. He is engineer in a big company. = He is an engineer in a big company.
3. Where you live? = Where do you live?
4. I need an information about the job. = I need some information about the job.
5. Mia travel to the different city every month. = Mia travels to a different city every month.
**Can you…?** talk about work with phrases like deal with · understand and retell the three stories · ask questions with do and does · choose a, an, the or nothing

=== HOMEWORK | Speak it, then write it
1) **Speak:** record a 1-minute voice message: retell your favourite story from today.
2) **Write:** "A day in my working life" — about 100 words. What do you do? What are you responsible for? What do you deal with? What's the best perk? End with 2 questions for me, using do or does.
> Checklist: 3+ phrases from today · a / an / the before every noun — check them! · he / she + -s`,
  longTask: { instructions: "Use 3+ phrases from today. Check a / an / the before every noun, and he / she + -s.", writing: "A day in my working life: What do you do? What are you responsible for? What do you deal with? What's the best perk? End with 2 questions for your teacher, using do or does.", minWords: 100 },
  speakingTask: { questions: ["Retell your favourite story from today (Mia, Tom or Raj) in about one minute."] },
},
/* ================================================================ B1 */
{
  id: "lib-b1-t1", level: "B1",
  title: "Life-changing decisions",
  topic: "Three unusual stories · big decisions · extreme adjectives and intensifiers",
  slidesText: `=== Life-changing decisions
style: dark
sub: Three unusual stories, strong adjectives and the words that make them stronger.
words: Reading · Vocabulary · Grammar · Listening · Speaking

=== TODAY | By the end of this lesson, you can…
1) use phrases like **take a risk** and **a turning point** to talk about big decisions
2) understand three short life stories in detail
3) choose the right intensifier: **very cold** but **absolutely freezing**
4) tell the story of a decision that changed your life

=== WARM-UP · IN PAIRS | Would you rather…?
- …live abroad or stay in your country?
- …have a high-paying job or a job you love?
- …follow your head or your heart?
> Then think: what makes a decision life-changing? Can you think of one example – yours or someone you know?

=== BEFORE YOU READ | Guess the story
| A · From Midlife Crisis to Food Truck Fiesta | B · My Unexpected Journey into Llama Farming | C · How Humour Turned My Life Around
|---|
| office job · impulse decision · old food truck · chili · festivals | business suits · Peru · mountains · llamas · wool sweaters | cliff · banana costume · jump · viral video · stand-up comedy
What do you think happens in each story? Which person do you think took the biggest risk?

=== KEY VOCABULARY | Match the phrases with the meanings
- a) suddenly, without planning or thinking first
- b) to leave your work because you want to
- c) a moment when your life changes direction
- d) to choose what to do after thinking about it
- e) to do something that could go wrong
- f) to start to doubt a decision you made
- g) to not feel sorry about something you did
- h) to finally do something big that you were afraid of
? Choose the letter of the right meaning.
options: a b c d e f g h
1. make a decision = d
2. take a risk = e
3. on impulse = a
4. quit your job = b
5. take the plunge = h
6. a turning point = c
7. have second thoughts = f
8. have no regrets = g

=== KEY VOCABULARY · EXAMPLES | Talking about big decisions
| Phrase | Example
|---|
| make a decision | It took me months to make a decision about moving.
| take a risk | She took a big risk when she started her own business.
| on impulse | I bought the car on impulse – I didn't even test it.
| quit your job | He quit his job to travel around the world.
| take the plunge | After years of dreaming, we finally took the plunge.
| a turning point | Moving to Kraków was a turning point in my life.
| have second thoughts | I had second thoughts the night before the wedding!
| have no regrets | It was hard, but I have no regrets.

=== READING · A | From Midlife Crisis to Food Truck Fiesta — Edith, 46
For fifteen years I worked in an office, staring at spreadsheets. Every evening I came home absolutely exhausted, and I started to wonder: is this really my life? Then one Saturday I saw an old food truck for sale online. It was quite cheap, so I bought it the same afternoon – without telling anyone! My friends thought it was really funny and called it my "Midlife-Crisis-Mobile". To be honest, I wasn't a great cook, and my first chili was awful. But I practised every night, and slowly it got better. I painted the truck bright red and named it "Spicy Diva". Now I drive to food festivals all over the country. In summer it's boiling inside the truck and I'm on my feet for twelve hours, but I've never been happier. Customers say my chili is absolutely delicious – and this time they're not joking.

=== READING · B | My Unexpected Journey into Llama Farming — Stacy, 38
I was a lawyer in London, and I wore a business suit every day. Then, on holiday in Peru, I visited a small llama farm in the mountains. The landscape was absolutely breathtaking, and the animals were gorgeous, with soft, fluffy coats. The owner told me he was retiring and wanted to sell the farm. I had never worked on a farm in my life – I can't even keep a houseplant alive! – but I said yes before I had time to think. The first year was really hard. The nights were freezing, a baby llama got sick, and I made a lot of mistakes. It was a messy llama drama! But the local community helped me, and now we make warm wool sweaters that we sell online. Do I miss my old job? Not at all. It was the best decision I've ever made.

=== READING · C | How Humour Turned My Life Around — Simon, 33
Three years ago, I was a quiet, shy accountant who never took risks. Then my friends asked me to do a charity jump from a cliff into a lake. The catch? I had to wear a banana costume. Standing on the edge, I looked down at the tiny boats below. It was absolutely terrifying! With an extremely deep breath, I jumped, flying through the air like a fruity superhero. When I came out of the water, I heard an enormous crowd laughing and cheering. Someone filmed it, and the video went viral. That moment was incredibly funny, and it made me realise that I love making people laugh. Six months later, I tried stand-up comedy at a local club. I was really nervous, but people loved it. Today I'm a full-time comedian. It's amazing how a simple banana costume can change everything.

=== READING · B1 PRELIMINARY STYLE | Which person…?
A = Edith · B = Stacy · C = Simon. You can use each letter more than once.
? Write A, B or C.
options: A B C
1. made the decision without telling anyone? = A
2. found the opportunity while on holiday? = B
3. did something to raise money for others? = C
4. had problems with the weather at the start? = B
5. became famous on the internet? = C
6. had to improve a skill that was weak at first? = A
7. now sells products online? = B
8. felt very tired in their old job? = A

=== VOCABULARY FROM THE STORIES | Find one word for each meaning
? Write the word from the stories (the first letter is given).
1. very tired (A) → e___ = exhausted
2. very hot (A) → b___ = boiling
3. very tasty (A) → d___ = delicious
4. so beautiful it surprises you (B) → b___ = breathtaking
5. very beautiful (B) → g___ = gorgeous
6. very cold (B) → f___ = freezing
7. very small (C) → t___ = tiny
8. very frightening (C) → t___ = terrifying
9. very big (C) → e___ = enormous
10. very good, surprising (C) → a___ = amazing

=== GRAMMAR | Making adjectives stronger
| Regular adjectives | Extreme adjectives
|---|
| You can have more or less of the quality. | They already mean "very + adjective".
| a bit / a little cold · quite / pretty cold · very / really cold · extremely / incredibly cold | absolutely freezing · really freezing · totally / completely freezing
| cold · hot · tired · big · small · tasty · beautiful · frightening | freezing · boiling · exhausted · enormous · tiny · delicious · gorgeous · terrifying · amazing

=== GRAMMAR | Four rules to remember
| Rule | Not ✗ | Say ✓
|---|
| 1 No very with extreme adjectives | very freezing | absolutely freezing
| 2 No absolutely with regular adjectives | absolutely cold | extremely cold
| 3 Really works with both | – | really cold / really freezing
| 4 No comparatives with extreme adjectives | more enormous | much bigger
> Tip: using extreme adjectives correctly shows a wider range of vocabulary – it helps your Speaking and Writing.

=== PRACTICE | Choose the correct answer
? Choose a, b or c.
1. The soup was absolutely [tasty/delicious/hot]. = delicious
2. I'm [absolutely/a bit/completely] tired, but I can keep going. = a bit
3. Close the window – it's [really/very/a little] freezing! = really
4. Their new house is [very/absolutely/a little] enormous. = absolutely
5. The horror film was [extremely/absolutely/totally] frightening. = extremely
6. That roller coaster looks absolutely [scary/frightening/terrifying]. = terrifying
7. The view from the top was [very breathtaking/absolutely breathtaking/more breathtaking]. = absolutely breathtaking
8. My brother's flat is [more enormous/more tiny/bigger] than mine. = bigger

=== LISTENING · VIDEO, ABOUT 1 MINUTE | Very, really or absolutely?
video: https://www.youtube.com/watch?v=geM5-oJnVNo | BBC Learning English – English In A Minute: "Very vs Really vs Absolutely"
**Before you watch:** put these in order, from weakest to strongest: thrilled · quite happy · happy · absolutely thrilled · very happy
? While you watch: answer the questions.
1. How does the presenter feel today?
2. Which extreme adjective means "very happy"? = thrilled
3. Which two words can make it stronger? = absolutely / really
4. Why can't we say "very thrilled"? = Because thrilled is an extreme adjective: it already means "very happy".
**After you watch:** make your own scale with a partner: tired → … → absolutely exhausted · cold → … → absolutely freezing

=== SPEAKING | The decision that changed my life
Talk for 1–2 minutes about a big decision you made – or one someone you know made.
- What did you decide?
- Did you plan it or do it on impulse?
- How did you feel before and after?
- Do you have any regrets?
> Useful language: It was a real turning point. · I was absolutely terrified, but… · I had second thoughts, but I took the plunge. · At first it was really hard because… · Looking back, I have no regrets.
Use at least 3 extreme adjectives and 2 phrases from today.

=== WRAP-UP | Exit ticket
? Correct the mistakes.
1. The cake was very delicious. = The cake was absolutely / really delicious.
2. I'm absolutely tired after the trip. = I'm very / really / absolutely exhausted after the trip.
3. It's the most enormous building in the city. = It's the biggest building in the city.
**Can you…?** talk about big decisions · understand the three stories · use very, really and absolutely correctly · tell your own decision story

=== HOMEWORK | Write your story
B1 PRELIMINARY · WRITING PART 2. Your English teacher has asked you to write a story. Your story must begin with this sentence: **"I had only ten seconds to decide."** Write your story in about 100 words.
> Checklist: 4+ extreme adjectives with the right intensifier · 2+ phrases from today · past tenses · a clear ending
Extra: listen to BBC 6 Minute Vocabulary "Strong adjectives" and write down 5 new words.`,
  longTask: { instructions: "B1 Preliminary, Writing Part 2. Use 4+ extreme adjectives with the right intensifier, 2+ phrases from today, past tenses and a clear ending.", writing: "Write a story that begins with this sentence: \"I had only ten seconds to decide.\"", minWords: 100 },
  speakingTask: { questions: ["Tell me about a decision that changed your life (or someone else's). Use at least 3 extreme adjectives.", "Would you rather have a high-paying job or a job you love? Why?"] },
},
{
  id: "lib-b1-t2", level: "B1",
  title: "Designed to die?",
  topic: "Planned obsolescence: smart business or a rip-off? · Apple · the lightbulb cartel",
  slidesText: `=== Designed to Die?
style: dark
sub: Planned obsolescence: smart business or a rip-off?
words: Apple · The lightbulb cartel · 5 everyday expressions · Client role-play

=== TODAY | By the end of this class, you will be able to…
1) use 5 expressions natives use every day: **built to last**, **rip-off**, **backlash**, **come clean**, **phase out**
2) understand a controversial video and separate facts from opinions
3) give your opinion on a big brand's decision – and defend the other side
4) answer an unhappy client calmly, using 6 client-ready phrases

=== WARM-UP | Keep it or replace it?
1) How old is your phone? Why did you replace your last one?
2) Name something you own that is still working after 10+ years – and something that broke far too soon.
3) Do you think companies design products to break? Why or why not?
> **Guess:** In the 1920s, a normal lightbulb lasted around 2,000 hours. In 1924, the biggest lightbulb companies made a deal. After that, how long did a bulb last?

=== VOCABULARY INTRODUCTION | The phone that got slower
For years, iPhone users had the same feeling: their old phone got slower just when a new model came out. In December 2017, Apple finally **came clean**. It admitted that a software update was slowing down some older iPhones with worn-out batteries. Apple said this was to stop the phones from switching off suddenly – but it hadn't told anyone. The **backlash** was huge. Many customers called it a **rip-off**: they had paid for a new phone when a cheap new battery would have fixed the problem. Apple apologised, cut the price of a battery replacement to $29, and in 2020 agreed to pay up to $500 million in the US – without admitting it had done anything wrong. The story raised a bigger question: are products still **built to last**, or do companies quietly **phase out** old models so we keep buying new ones?

=== MATCHING EXERCISE | Match the expressions with the meanings
- a) to stop using or offering something slowly, step by step
- b) made to work well for a very long time
- c) something that costs much more than it should; a bad deal
- d) to finally tell the truth about something you were hiding
- e) a strong, angry reaction from a lot of people
? Choose the letter of the right meaning.
options: a b c d e
1. built to last = b
2. a rip-off = c
3. a backlash = e
4. come clean = d
5. phase out = a

=== MATCHING · IN USE | How natives really use them
| Expression | In real life | In business
|---|
| built to last | They don't build cars to last any more. | Our network is built to last.
| a rip-off | €8 for a coffee? What a rip-off! | The client felt the price was a rip-off.
| a backlash | The new rule caused a backlash among parents. | The price rise led to a backlash from customers.
| come clean | He finally came clean about the broken window. | We need to come clean with the client about the delay.
| phase out | The city is phasing out old buses. | We're phasing out the old tariff by June.
> Watch the grammar: rip someone off (verb) · face a backlash · come clean about something · phase something out

=== MAKE THEM YOURS | Answer using the expression in each question
- **built to last:** What's the oldest thing you own that was really built to last? Is anything built to last in tech?
- **a rip-off:** What's the biggest rip-off you've paid for? Have clients ever said your prices were a rip-off? What did you say?
- **a backlash:** Which big brand faced a backlash recently? Has a decision you made ever caused a backlash?
- **come clean:** Should Apple have come clean earlier? When something goes wrong, how fast should a company come clean to a client?
- **phase out:** Has your company phased out an old service or device? How did customers react? What would you phase out of your working day?
> Rule: no short answers – give a reason and an example every time.

=== LISTENING | Are Apple products designed to fail?
> Video: More Perfect Union – "Are Apple Products Designed to Fail?" (YouTube). Add the link here in the class editor before class.
**Before you watch:** More Perfect Union is an American channel with strong opinions about big business. Do you expect this video to be neutral?

=== LISTENING · SECOND WATCH | Answer the questions
? Answer the questions. Then check: you'll see the answers.
1. In which year did the heads of the big lightbulb companies get together? = In 1924.
2. What was their problem with the lightbulbs? = The bulbs lasted too long, so people weren't buying enough of them.
3. What did they do? Give the numbers. = They cut the life of a bulb from 2,000 hours to 1,000 hours.
4. What name do we give to this business idea today? = Planned obsolescence.
5. Which company does the video say is "carrying on the tradition" – and how? = Apple – critics say it uses software updates to make phones obsolete.
> Real history: the group was called the Phoebus cartel. It was set up in Geneva in December 1924 by companies including Osram, Philips and General Electric. Was your guess from the warm-up right?

=== YOUR UNDERSTANDING | Fact or opinion?
A good businessperson can tell the difference. Which of these can be proved?
? Choose Fact or Opinion.
1. In the 1920s, lightbulb companies agreed to make bulbs that didn't last as long. [Fact/Opinion] = Fact
2. Apple uses its updates to make your phone obsolete. [Fact/Opinion] = Opinion
3. Apple slowed down some older iPhones and didn't tell customers at first. [Fact/Opinion] = Fact
4. Big tech companies want you to buy a new phone every year. [Fact/Opinion] = Opinion
5. Apple paid up to $500 million to settle a US lawsuit about the slowdown. [Fact/Opinion] = Fact

=== READING · A CONTRASTING VIEW | Apple's side of the story
Apple says it never wanted to push people to buy new phones. Its explanation is simple: batteries get weaker with age, and a weak battery can make a phone switch off suddenly. The update slowed down some older models – the iPhone 6, 6s and 7 – to stop this from happening. Many engineers agree that batteries simply wear out; that's chemistry, not a conspiracy. So what was the real mistake? Critics say it was the silence. Apple added the feature in an update in early 2017 but only explained it to customers in December 2017. When it settled the US lawsuit in 2020, it paid about $25 to each person who made a claim – and said it had done nothing wrong.
- Does this change your opinion?
- Was it a bad decision – or just bad communication?
- What should Apple have done in 2017?

=== SPEAKING & DISCUSSION | Now bring it closer to home
**Your industry**
- Many operators are phasing out 3G. Is that planned obsolescence – or progress?
- A 24-month contract with a "free" phone: a good deal or a rip-off?
- How do you tell a client their old equipment won't be supported any more?
**The bigger picture**
- Where is the line between innovation and planned obsolescence?
- Should governments force companies to make products easier to repair?
- Would you pay 30% more for a phone that was built to last 10 years?

=== CLIENT-READY PHRASES | Six phrases natives use in every meeting
| Phrase | Use it to…
|---|
| To be fair, … | give the other side some credit
| I see where you're coming from, but … | disagree politely
| That's a fair point. | accept part of an argument
| Let's be honest, … | say something direct
| I'm not sure I'd go that far. | disagree with a strong claim
| At the end of the day, … | give your final conclusion
Try each one: give your opinion on Apple, starting with the phrase.

=== ROLE-PLAY · THE UNHAPPY CLIENT | Calm the client down
> "You're phasing out the equipment we bought three years ago? It was supposed to be built to last. Now we have to pay for new ones – honestly, it feels like a rip-off."
**Your goals:** show you understand the problem · come clean: explain why it's happening · offer a solution the client can accept
**Use at least:** 3 expressions from today · 2 client-ready phrases · one question to the client

=== CHALLENGE | Argue the side you don't agree with
| Defend it: smart business | Attack it: a rip-off
|---|
| New products are faster and safer. | It creates mountains of electronic waste.
| Companies need regular sales to pay for research. | Customers pay again and again for the same thing.
| Customers want the newest model anyway. | Once people find out, trust is gone.
Take the side you disagree with. Talk for one minute and use at least 2 expressions and 1 client-ready phrase.

=== WRAP-UP | Your 60-second answer
**Planned obsolescence: smart business or a rip-off?** In exactly 60 seconds:
- say your position clearly
- give one example – Apple, lightbulbs or your industry
- admit one point from the other side
- finish with "At the end of the day, …"
> Look back: has your opinion from the warm-up changed? Which of today's 5 expressions will you use first – and with whom?

=== Thank you
style: dark
words: built to last · rip-off · backlash · come clean · phase out`,
  shortTask: { instructions: "Complete each sentence with built to last, rip-off, backlash, come clean or phase out. Change the form if you need to.",
    questions: ["The new parking charges caused a huge ___ from local residents.", "My grandmother's sewing machine still works after 50 years – it was really ___.", "The bank is ___ paper statements by the end of the year.", "€30 for a phone charger? What a ___!", "If there's a delay, it's better to ___ with the client early.", "The airline faced a ___ after it cancelled hundreds of flights."],
    answers: ["backlash", "built to last", "phasing out / going to phase out", "rip-off", "come clean", "backlash"] },
  longTask: { instructions: "Use at least 3 expressions from today and 2 client-ready phrases.", writing: "Write an email to the unhappy client from the role-play. Show you understand the problem, come clean about why the equipment is being phased out, and offer a solution.", minWords: 120 },
  speakingTask: { questions: ["Planned obsolescence: smart business or a rip-off? Answer in 60 seconds and finish with \"At the end of the day, …\"", "Tell me about something you own that was really built to last – or something that broke far too soon."] },
},
/* ================================================================ B2 */
{
  id: "lib-b2-t1", level: "B2",
  title: "Deliberate choices",
  topic: "Shakespeare, Stephen King and the language of money · word families · adverb position · register",
  slidesText: `=== Deliberate Choices
style: dark
sub: Shakespeare, Stephen King and the language of money
words: Quills, Ledgers & Deliberate Choices · B2

=== TODAY'S GOALS | By the end of the lesson, you can…
1) use six finance words in their noun, verb, adjective and adverb forms
2) put an adverb in the right place in any tense, including perfect and passive
3) switch a message from informal chat to a formal client email
4) talk for one to two minutes about your own week using the new words

=== WARM-UP · 8 MIN | Two lies, four truths. Which two are false?
? True or false? Say why: "I think number … is false because …"
1. Shakespeare part-owned the Globe Theatre and shared its profits. [True/False] = True
2. In his will, Shakespeare left his wife his "second-best bed". [True/False] = True
3. Shakespeare refused to buy property; he thought it was a waste of money. [True/False] = False
4. The paperback rights to Stephen King's first novel, Carrie, sold for $400,000. [True/False] = True
5. Stephen King has published books under a different name. [True/False] = True
6. Stephen King never lets students make films of his stories. [True/False] = False

=== WARM-UP · QUICK DISCUSSION | Art, business, or both?
- Is writing an art, a business, or both?
- Would you rather be a famous writer who is bad with money, or an unknown writer who is very rich?
- Which do you trust more: an artist's reputation or their accounts?
> Two or three sentences for each question.

=== READING · PART 1 | Poets with balance sheets: Shakespeare
We imagine great writers starving in cold attics. History tells a different story. In 1599 Shakespeare became one of the "sharers" who owned the Globe Theatre, so he took a cut of the profits. He was a **prudent** man: in 1597 he bought New Place, one of the largest houses in Stratford. Court records show he sued people over unpaid debts, some surprisingly small. Clearly, he kept **scrupulous** records.
Some choices look less noble. During a grain shortage in 1598, he was listed among residents storing malt, waiting for prices to rise. Was it a **deliberate** strategy, or common practice? Historians still debate it.
> GUESS THE MEANING: prudent · scrupulous · deliberate. Use the context. Don't check a dictionary yet.

=== READING · PART 2 | Poets with balance sheets: Stephen King
Four centuries later, Stephen King's career began with a small cheque: an advance of just $2,500 for Carrie in 1974. Then the paperback rights sold for $400,000, and King's half changed his life overnight. Since then, he has been unusually **transparent** about the business of writing. For decades he has let film students adapt some of his stories for one dollar.
But King once hid something too. Readers did not know that an author called Richard Bachman was actually him. A bookseller noticed a **discrepancy** in public records and revealed the truth. How do we **reconcile** the honest writer with the man behind the mask?
> GUESS THE MEANING: transparent · discrepancy · reconcile. The last question is our case study.

=== READING · COMPREHENSION | Check your understanding
? Answer in your own words. Then check: you'll see a model answer.
1. Why does the writer call Shakespeare an "investor"? = He part-owned the Globe Theatre and took a share of its profits, he bought one of the largest houses in Stratford, and he went to court to get his money back.
2. In your own words, how did King's finances change in 1974? = He started with a small advance of $2,500, but then the paperback rights sold for $400,000 and his half suddenly made him rich.

=== KEY VOCABULARY · 1 OF 2 | Formal for reports, informal for the office
| Word & family | Meaning | Formal | Informal
|---|
| deliberate /dɪˈlɪb.ər.ət/ · (verb) deliberate · deliberately · deliberation | done on purpose; think carefully before deciding | The figures appear to have been deliberately misstated. | He did it on purpose. / We're mulling it over.
| scrupulous /ˈskruː.pjə.ləs/ · scrupulously · unscrupulous | extremely careful and honest about details | All expense claims are scrupulously reviewed. | She's super careful; nothing gets past her.
| transparent /trænˈspær.ənt/ · transparently · transparency | open, with nothing hidden | We are committed to full transparency in our reporting. | Let's be upfront with them. It's all above board.

=== KEY VOCABULARY · 2 OF 2 | Formal for reports, informal for the office
| Word & family | Meaning | Formal | Informal
|---|
| discrepancy /dɪˈskrep.ən.si/ · discrepancies | a difference between two things that should match | A discrepancy of €4,200 was identified in Q3. | The numbers don't add up.
| reconcile /ˈrek.ən.saɪl/ · reconciliation · reconciled | make two sets of figures agree; make two ideas fit | The accounts must be reconciled by Friday. | Can you square these up? Make sure it all tallies.
| prudent /ˈpruː.dənt/ · prudently · prudence · imprudent | sensible and careful; avoiding risk | It would be prudent to delay the investment. | Let's play it safe.

=== COLLOCATIONS | Words that travel together
| Word | Collocations
|---|
| deliberate | deliberately mislead / ignore / delay · after careful deliberation
| scrupulous | scrupulously honest / fair · scrupulous attention to detail
| transparent | full / greater / financial transparency
| discrepancy | identify / resolve / explain a discrepancy · a significant / minor discrepancy
| reconcile | reconcile the accounts / two points of view · a bank reconciliation
| prudent | a prudent decision / approach / investment · financial prudence
> Pick two collocations you could use at work this week.

=== GRAMMAR · 12 MIN | Adjective or adverb?
| ADJECTIVE | ADVERB
|---|
| Describes a noun, or follows a linking verb: be, seem, look, appear, become | Describes how an action is done, or modifies an adjective
| Her approach seems prudent. | She invests prudently. He is scrupulously honest.
> Formation: adjective + -ly → prudently, transparently, scrupulously, deliberately

=== GRAMMAR · ADVERB POSITION | Where does the adverb go?
| Position | Use | Example
|---|
| Front | emphasis on the whole sentence | Deliberately, the director said nothing.
| Mid · before the verb | simple tenses | The auditor scrupulously checks every invoice.
| Mid · after the auxiliary | continuous, perfect, passive, modal | The team has prudently reviewed it. The figures have been deliberately changed.
| End | natural with short objects | She explained the discrepancy transparently.
> Rule: never put the adverb between the verb and its object.

=== GRAMMAR · DISCOVER THE RULE | One sentence, every tense
| Tense | Example
|---|
| Present simple | The team prudently reviews every contract.
| Present continuous | The team is prudently reviewing every contract.
| Present perfect | The team has prudently reviewed every contract.
| Past simple | The team prudently reviewed every contract.
| Past perfect | The team had prudently reviewed every contract before signing.
| Future perfect | By March, the team will have prudently reviewed every contract.
| Passive | Every contract has been prudently reviewed.
| Modal | The team should prudently review every contract.

=== GRAMMAR · COMMON B2 ERRORS | Spot the problem
| Wrong | Right
|---|
| She checked scrupulously the invoices. | She scrupulously checked the invoices.
| The report looks transparently. | The report looks transparent.
| He did it deliberate. | He did it deliberately.

=== EXERCISE 1 · WORD FORMATION · B2 FIRST PART 3 | Change the word in capitals to fit the gap
? Write the right form of the word in capitals.
1. After much ___, the board approved the budget. (DELIBERATE) = deliberation
2. The firm was fined for its ___ billing practices. (SCRUPULOUS) = unscrupulous
3. Investors are demanding greater ___ from the company. (TRANSPARENT) = transparency
4. The monthly bank ___ is due on the last working day. (RECONCILE) = reconciliation
5. Borrowing so heavily in a recession was highly ___. (PRUDENT) = imprudent
6. The auditors found two ___ in the expense report. (DISCREPANCY) = discrepancies
7. She answered every question openly and ___. (TRANSPARENT) = transparently
8. The client ___ withheld the documents. (DELIBERATE) = deliberately

=== EXERCISE 2 · CHANGE THE TENSE YOURSELF | Rewrite it. Keep the adverb in the right place.
? Rewrite each sentence in the tenses given.
1. The finance director deliberately delays the payment. → present continuous · past perfect · future simple = is deliberately delaying · had deliberately delayed · will deliberately delay
2. We scrupulously reconcile the accounts. → past simple · present perfect passive · future perfect ("By Friday…") = We scrupulously reconciled the accounts. · The accounts have been scrupulously reconciled. · By Friday, we will have scrupulously reconciled the accounts.
3. The auditors find a discrepancy. → present perfect · past perfect · past simple passive = The auditors have found a discrepancy. · The auditors had found a discrepancy. · A discrepancy was found (by the auditors).
4. Your turn: pick any target word. Write your own sentence, then change it into three tenses.

=== EXERCISE 3 · KEY WORD TRANSFORMATION · B2 FIRST PART 4 | Same meaning. Use the word given, 3–6 words.
? Complete the second sentence with 3–6 words, including the word in capitals.
1. He didn't make the mistake by accident. (DELIBERATELY) He ___ mistake. = deliberately made the / made the deliberately
2. The company hides nothing about its spending. (TRANSPARENT) The company ___ its spending. = is transparent about / is completely transparent about / is fully transparent about
3. It would be sensible to wait before investing. (PRUDENT) It would ___ before investing. = be prudent to wait
4. The two totals don't match. (DISCREPANCY) There ___ the two totals. = is a discrepancy between
5. Somebody has checked the accounts very carefully. (SCRUPULOUSLY) The accounts ___. = have been scrupulously checked
6. They will finish matching the figures by Monday. (RECONCILED) The figures ___ by Monday. = will have been reconciled

=== EXERCISE 4 · REGISTER SHIFT | Turn this chat into a formal client email
> Chat · to Tom: Hey Tom, the March numbers don't add up — about 3k off. Pretty sure someone did it on purpose?? Let's play it safe and not send anything till we've squared it all up. Gonna be upfront with them though.
? Write to the client's finance manager, 60–80 words. Use: discrepancy · deliberately · prudent · reconciled · transparently.
1. Your email = Dear Ms Nowak, During our review of the March figures, we identified a discrepancy of approximately €3,000. We have reason to believe the figures may have been deliberately altered. We consider it prudent to delay sending the final report until the accounts have been fully reconciled. We will, of course, keep you informed and share our findings transparently. Kind regards,
> Short on time? Finish it for homework.

=== EXERCISE 5 · ERROR CORRECTION | One mistake in each sentence. Fix it.
? Rewrite each sentence correctly.
1. She reviewed carefully the contract. = She carefully reviewed the contract. / She reviewed the contract carefully.
2. The new policy seems prudently. = The new policy seems prudent.
3. There is a discrepancy among the two invoices. = There is a discrepancy between the two invoices.
4. He deliberate ignored the auditor's email. = He deliberately ignored the auditor's email.
5. Our company values transparent above everything. = Our company values transparency above everything.
6. The accounts reconciled by Friday last week. = The accounts were reconciled by Friday last week.

=== CASE STUDY · THE BACHMAN EXPERIMENT | A harmless experiment, or a deliberate lack of transparency?
style: dark
sub: Stephen King and the secret author, Richard Bachman

=== CASE STUDY · THE FACTS | How the secret was kept, and found
| When | What happened
|---|
| Late 1970s | Publishers believed readers would buy only one book a year from an author. King wrote far more.
| 1977 | He began publishing novels as Richard Bachman, starting with Rage. Even the author photo was of someone else.
| Why? | King also wanted to test: was his success talent, or just luck and a famous name?
| 1985 | A bookstore clerk checked US copyright records and found King's name. The discrepancy gave the secret away.
| After | Sales of Thinner rose dramatically. King announced that Bachman had "died".

=== CASE STUDY · ANALYSE IT · 5 MIN | Think like a finance team
1) Was the deception deliberate? Who benefited from it?
2) Who was harmed, if anyone? Readers? Bookshops? Other authors?
3) Should a public figure be transparent about every business decision?
4) What does the sales jump tell us about the value of a brand name?
5) How was the discrepancy found? Why do scrupulous records matter?

=== CASE STUDY · DISCUSS · 8 MIN | Where do you stand?
1) Can you reconcile King's honesty about money with his secret identity?
2) Where do companies do something similar (private labels, sub-brands)? When is it unethical?
3) You are King's accountant in 1977. What would a prudent advisor say?
4) Is a pen name different from an anonymous account in business?
> USEFUL LANGUAGE. Formal: It could be argued that… · On balance, I would say… · From an ethical standpoint… Informal: Honestly, I reckon… · To be fair to him… · That's a bit dodgy, isn't it? Partly agree: I see your point, but… · That's true to some extent; however…

=== SPEAKING | The Reflection Room
style: dark
sub: There are no wrong answers, only unfinished ones.
Take your time. Every answer must use the word shown, in the form shown. If you forget, I will simply ask again.

=== THE REFLECTION ROOM · PHASES 1–3 | Look back at your week
| 1 · CHECK-IN | 2 · LOOK CLOSER | 3 · NAME THE GAP
|---|
| Think of a moment that was good this week. Tell me about it. | What small detail did you handle very carefully recently? | When did what you expected and what happened not match?
| deliberate · any form | scrupulously | discrepancy
> "How did you do it?" Answer with an adverb.

=== MODEL ANSWER · PHASE 1 | Three forms of one word
> "On Tuesday I deliberately left my phone at home when I went for a walk. It was a small, deliberate choice, but for the first time in weeks I really noticed the city around me. After a bit of deliberation, I've decided to do it every Tuesday."
Three forms of one word: adverb · adjective · noun

=== THE REFLECTION ROOM · PHASES 4–6 | Make peace, be open, look ahead
| 4 · MAKE PEACE | 5 · BE OPEN | 6 · LOOK AHEAD
|---|
| When did you have to accept two things that seemed to conflict? | Who can you be completely open with? Why? | What is one sensible decision you want to make next week?
| reconcile · any tense | transparent · transparency | prudent · prudently
> Teacher follow-up: change the tense. "Have you reconciled them, or are you still reconciling them?"

=== ADVERB CHALLENGE · 2 MIN | How…? Answer with one adverb, fast.
- How should an auditor check the books?
- How should a company report its profits?
- How should you spend a bonus?
- How did King hide his identity?
> Use in any form: discrepancy · deliberately · prudent · reconciled · transparently

=== WRAP-UP | What did you take away?
**3-2-1 exit ticket**
1) 3 words you will use at work this week
2) 2 sentences with an adverb after an auxiliary
3) 1 question you still have`,
  longTask: { instructions: "Finish Exercise 4 if you didn't in class. Use: discrepancy · deliberately · prudent · reconciled · transparently.", writing: "Write the formal email to the client's finance manager about the March figures (60–80 words). Then write three sentences about your own work week, each with an adverb after an auxiliary verb.", minWords: 80 },
  speakingTask: { questions: ["The Reflection Room: tell me about a small detail you handled very carefully this week. Use scrupulously.", "When did what you expected and what happened not match recently? Use discrepancy.", "What is one sensible decision you want to make next week? Use prudent or prudently."] },
},
];
