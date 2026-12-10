/* B1 (Intermediate) course for the Psotek Classroom library: a syllabus and 12 full classes.
   Written for adult professionals (business, finance, marketing, telecom). Speaking comes first.
   All readings are original texts written for this course. Video links are TED talks found on ted.com (Dec 2026).
   Lists use short arrays: vocab/phrases = [word, meaning, example], trueFalse = [statement, "T" or "F"].
   Build the SQL with: node content/build-library-seed.mjs */

export const level = "B1";

export const syllabus = {
  intro: `Welcome to the B1 course. In 12 classes we talk about real life and real work: time, habits, sleep, stress, money, phones, offices, start-ups, travel and health.

Every class has the same shape. We start with a few warm-up questions, learn 10 key words, read a short article or case study, and watch a short talk (with English subtitles if you need them). Most of the class is speaking: you will debate, argue the opposite of what you believe, and tell your own stories.

After each class you get three kinds of homework: a short task (10–15 minutes), a longer task (30–45 minutes) and a speaking task where you record 2–3 short answers on your phone. Your teacher listens and gives you feedback.

The aim of B1: you can talk about your work and your life clearly, give your opinion with reasons, and keep a conversation going without stopping to translate.`,
  topics: [
    ["Why we leave things until the last minute", "Procrastination, deadlines and how to plan your week."],
    ["Thirty days to a new habit", "How habits start and stop, and how apps like Duolingo keep us coming back."],
    ["Sleep: the free performance boost", "Why sleep matters for memory, health and decisions at work."],
    ["Learning a language as an adult", "What good language learners do, and building your own plan."],
    ["Is stress your enemy or your friend?", "Talking about pressure at work and healthy ways to deal with it."],
    ["Office, home or hybrid?", "Where real work happens, and the return-to-office debate."],
    ["Saving money for your future self", "Why saving is hard, and how auto-enrolment schemes like PPK work."],
    ["Does happiness make us better at work?", "Positive teams, psychological safety and what makes a good manager."],
    ["Phones, attention and real conversation", "Phones in meetings, online vs face-to-face, and digital habits."],
    ["Start-ups: idea, team or timing?", "The Airbnb story and what makes a new business succeed."],
    ["Where is home?", "Living and working abroad, identity and travel."],
    ["Moving more at work", "Sitting all day, walking meetings and small changes for better health."],
  ].map(([title, summary]) => ({ title, summary })),
};

export const classes = [
/* ---------------------------------------------------------------- 1 */
{
  title: "Why we leave things until the last minute",
  topic: "Work habits · procrastination",
  warmup: [
    "What is something you always do at the last minute?",
    "Are you a morning person or an evening person? When do you do your best work?",
    "Do you write to-do lists? Paper, phone or in your head?",
    "What did you do at school when you had a big project? Early or late?",
  ],
  vocab: [
    ["procrastinate", "to delay doing something you should do", "I procrastinate when the task is boring."],
    ["deadline", "the time or day when work must be finished", "The deadline for the report is Friday at noon."],
    ["put off", "to delay something until later", "Don't put off calling the client – do it now."],
    ["distraction", "something that takes your attention away", "Notifications are my biggest distraction."],
    ["prioritise", "to decide what is most important and do it first", "On Monday I prioritise tasks for the week."],
    ["overwhelmed", "feeling there is too much to do", "I felt overwhelmed by 200 unread emails."],
    ["get round to (something)", "to finally do something you wanted to do", "I never get round to updating my CV."],
    ["self-discipline", "the ability to make yourself do things", "Working from home needs a lot of self-discipline."],
    ["break down (a task)", "to divide a big job into small steps", "Let's break the project down into weekly goals."],
    ["last-minute", "done at the latest possible time", "We made some last-minute changes to the presentation."],
  ],
  reading: { title: "The two-minute office", text: `Maria works in the finance team of a large logistics company in Warsaw. Every month she has to prepare the same cost report. And every month the same thing happens: she starts it on the evening before the deadline.

"It isn't difficult," she says. "I know exactly what to do. But on Monday it feels so far away. On Tuesday I answer emails. On Wednesday there's a meeting. And on Thursday night I'm in the kitchen with my laptop and a big cup of coffee."

Maria is not lazy, and she is not alone. Researchers say that about one in five adults procrastinate regularly. The reason is usually not time management. It is feelings. When a task is boring, difficult or a little bit scary, our brain looks for something more pleasant – checking the phone, tidying the desk, reading the news. We feel better for a few minutes. Then we feel worse.

Last year Maria's new manager, Tomasz, tried a simple experiment with the team. He called it "the two-minute office". The rules were easy. First, if a task takes less than two minutes, do it now. Second, for big tasks, just do the first two minutes: open the file, write the title, send one question to a colleague. Third, put every deadline in the shared calendar with a small "check-in" date three days before.

The results surprised everyone. Starting was the hardest part. Once people had opened the file, most of them continued for much longer than two minutes. After three months, the team was sending reports an average of two days earlier.

Maria still drinks coffee in the evening sometimes. "But now it's because I want to," she says, "not because I have to."` },
  video: {
    url: "https://www.ted.com/talks/tim_urban_inside_the_mind_of_a_master_procrastinator",
    title: "Tim Urban, Inside the mind of a master procrastinator (TED, 14 min)",
    trueFalse: [
      ["Tim Urban says he finished his long university paper early.", "F"],
      ["He describes a character called the Instant Gratification Monkey.", "T"],
      ["The Panic Monster appears when a deadline is very close.", "T"],
      ["He says procrastination is only a problem for tasks that have deadlines.", "F"],
      ["At the end he shows a calendar of a whole life in weeks.", "T"],
    ],
    discussion: [
      "Which character in your head is the strongest: the Rational Decision-Maker, the Monkey or the Panic Monster?",
      "Tim says the biggest problems are tasks with no deadline. What is your 'no deadline' task?",
      "Did the 'life calendar' make you feel motivated or worried? Why?",
    ],
  },
  speaking: [
    "Debate: 'A little pressure helps people do better work. Last-minute is fine.' Choose a side; your teacher takes the other side. Give two reasons each.",
    "Argue the opposite: if you usually start early, defend doing things at the last minute. If you are a last-minute person, defend starting early.",
    "Tell your own story: the most stressful deadline of your life. What happened? How did it end? What did you learn?",
    "Role-play: your manager asks why the monthly report is late again. Explain, apologise and suggest a plan for next month.",
  ],
  phrases: [
    ["at the eleventh hour", "at the very last moment", "The client signed the contract at the eleventh hour."],
    ["Don't put off until tomorrow what you can do today.", "a saying: do it now", "My grandmother always said, don't put off until tomorrow what you can do today."],
    ["I'm snowed under.", "I have too much work", "Sorry, I can't join the call – I'm snowed under this week."],
    ["to buy (some) time", "to get more time before something must happen", "Can we buy some time and send it on Monday?"],
    ["to be on top of (something)", "to have control of it", "Don't worry, I'm on top of the budget."],
  ],
  wrapup: "In 60 seconds: tell your teacher one thing you are putting off at the moment, and the first two-minute step you will take today.",
  shortTask: {
    instructions: "Complete each sentence with a word or phrase from the class: procrastinate, deadline, put off, distraction, prioritise, overwhelmed, get round to, break down, last-minute, snowed under.",
    questions: [
      "The ___ for the tender is 30 June, so we have three weeks.",
      "My phone is a big ___ when I'm writing reports.",
      "I always ___ when a task is boring.",
      "Can we ___ the meeting until next week? I'm not ready.",
      "I'm completely ___ this week – I have four presentations.",
      "Let's ___ the project into small steps.",
      "With so many tasks, you need to ___ the most urgent ones.",
      "I bought a guitar last year, but I never ___ learning it.",
      "We made some ___ changes just before the client arrived.",
      "After the holiday I felt ___ by all my emails.",
    ],
  },
  longTask: {
    instructions: "Write an email to a colleague. You are the team leader, and the last two projects finished late. Suggest a new way of working for the next project (for example, the 'two-minute office' rules, check-in dates, or a shared calendar). Use at least five words from the class.",
    questions: [
      "Which rule from 'The two-minute office' do you think works best? Why?",
      "Why do people procrastinate, according to the reading? Do you agree?",
    ],
    writing: "Email: 'A new plan for our next project' – explain the problem, suggest 2–3 changes, and ask for your colleague's opinion.",
    minWords: 150,
  },
  speakingTask: { questions: [
    "Tell me about a task you put off for a long time. Why did you put it off, and what happened in the end?",
    "Describe how you plan your working week. What works and what doesn't?",
    "Give your opinion: should companies have fewer deadlines or more? Give two reasons.",
  ] },
},
/* ---------------------------------------------------------------- 2 */
{
  title: "Thirty days to a new habit",
  topic: "Habits · technology · Duolingo case study",
  warmup: [
    "What is one good habit you have? How did it start?",
    "What is one bad habit you want to stop?",
    "Do you use any apps that remind you to do something every day?",
    "Is it easier to start a good habit or to stop a bad one?",
  ],
  vocab: [
    ["habit", "something you do regularly, often without thinking", "Checking email first thing is a bad habit."],
    ["routine", "the usual order in which you do things", "My morning routine takes 40 minutes."],
    ["streak", "a number of days in a row with the same result", "I have a 100-day streak on my language app."],
    ["reminder", "a message that helps you remember", "The app sends a reminder at 8 p.m."],
    ["give up", "to stop doing something", "I gave up sugar for a month."],
    ["stick to (something)", "to continue doing it and not stop", "It's hard to stick to a diet when you travel."],
    ["reward", "something good you get for doing something", "My reward for finishing the report is a long walk."],
    ["motivation", "the reason or energy to do something", "My motivation drops in winter."],
    ["take up", "to start a new activity", "She took up running at 40."],
    ["consistent", "doing something in the same way every time", "Small, consistent steps are better than big, rare ones."],
  ],
  reading: { title: "Case study: the green owl that won't let you go", text: `In 2011 two computer scientists in Pittsburgh, USA, Luis von Ahn and Severin Hacker, started a company with a simple idea: language learning should be free and fun. They called it Duolingo. Today it is one of the most downloaded education apps in the world, with millions of people opening it every day.

Why do so many people keep using it? Not because the grammar is exciting. The secret is habit design.

The most famous feature is the streak. Each day you complete a lesson, your streak grows by one. After a week you have a small number. After a hundred days you have something you don't want to lose. The streak turns learning into a game against yourself. Many users say they open the app at 11.55 p.m., tired, just to "save" the streak.

The second feature is the reminder. Duolingo's mascot is a green owl called Duo. If you forget your lesson, Duo sends you a notification. The messages are sometimes friendly, sometimes funny and sometimes a little bit guilty: "These reminders don't seem to be working…". The owl became so well-known that it is now part of internet jokes.

Third, lessons are short – often only a few minutes. A short task is easy to start, and starting is the hardest part of any habit.

Not everyone is a fan. Some teachers say the app helps people learn words but not hold real conversations. Some users say they protect their streak but don't really learn. Still, the company found something important: people stick to habits that are small, regular and rewarded.

So what would your "streak" be? Ten minutes of reading? A walk after lunch? No phone in the bedroom?` },
  video: {
    url: "https://www.ted.com/talks/matt_cutts_try_something_new_for_30_days",
    title: "Matt Cutts, Try something new for 30 days (TED, 3 min)",
    trueFalse: [
      ["Matt Cutts tried doing a new thing for 30 days.", "T"],
      ["He says 30 days is too long to change a habit.", "F"],
      ["One of his challenges was writing a novel in a month.", "T"],
      ["He says small, sustainable changes are more likely to stay.", "T"],
      ["He never tried to give anything up.", "F"],
    ],
    discussion: [
      "Matt says the time went by faster and was more memorable. Why do you think this happens?",
      "What 30-day challenge would help your career?",
      "Would you prefer a big crazy challenge or a small sensible one? Why?",
    ],
  },
  speaking: [
    "Debate: 'Apps and streaks make us learn faster.' vs 'Apps make us addicted, not educated.'",
    "Argue the opposite: defend the idea that bad habits are sometimes good for us (for example, coffee, staying up late, chocolate at work).",
    "Tell your own story: a habit you started or stopped. How long did it take? What helped? What made it hard?",
    "Design a 30-day challenge for your teacher. Ask questions about their life first, then explain your plan. Then your teacher designs one for you.",
  ],
  phrases: [
    ["Old habits die hard.", "it is difficult to change what you always do", "I still print my emails – old habits die hard."],
    ["to kick a habit", "to stop a bad habit", "He finally kicked the smoking habit."],
    ["second nature", "something you do easily without thinking", "After a month, running became second nature."],
    ["slow and steady wins the race", "steady progress is better than fast but irregular", "Ten minutes a day – slow and steady wins the race."],
    ["to fall off the wagon", "to start a bad habit again", "I fell off the wagon on holiday and ate dessert every night."],
  ],
  wrapup: "In 60 seconds: tell us your 30-day challenge, starting tomorrow. How will you remember it, and what will your reward be?",
  shortTask: {
    instructions: "Choose the right word for each gap: habit, routine, streak, reminder, give up, stick to, reward, motivation, take up, consistent.",
    questions: [
      "I set a ___ on my phone to drink water.",
      "My ___ is to read the news with breakfast.",
      "I want to ___ yoga next year.",
      "It's hard to ___ a plan when you are busy.",
      "She decided to ___ social media for a month.",
      "My ___ to learn English is my new job.",
      "I lost my 50-day ___ because I forgot one evening.",
      "Be ___: study a little every day.",
      "A small ___ after a hard task helps me.",
      "Biting my nails is a bad ___.",
    ],
  },
  longTask: {
    instructions: "Do a real 7-day mini challenge (for example: 10 minutes of English listening, no phone after 10 p.m., a 15-minute walk). Keep notes each day. Then write a short report.",
    questions: [
      "What three features does Duolingo use to build habits?",
      "Some teachers criticise the app. What do they say? Do you agree?",
    ],
    writing: "Report: 'My 7-day challenge'. What did you do? Which days were easy or hard, and why? Will you continue for 30 days?",
    minWords: 180,
  },
  speakingTask: { questions: [
    "Describe your morning routine on a normal working day.",
    "Talk about a bad habit you have. Why is it hard to stop?",
    "Do you think a 30-day challenge can really change a person? Give an example.",
  ] },
},
/* ---------------------------------------------------------------- 3 */
{
  title: "Sleep: the free performance boost",
  topic: "Health · productivity",
  warmup: [
    "How many hours do you usually sleep on a work night? And at the weekend?",
    "What do you do in the last hour before bed?",
    "Have you ever worked or studied all night? How did you feel the next day?",
    "Do you think people who sleep less are more successful?",
  ],
  vocab: [
    ["sleep-deprived", "not having enough sleep", "Sleep-deprived drivers are dangerous."],
    ["oversleep", "to sleep longer than you planned", "I overslept and missed the train."],
    ["nap", "a short sleep during the day", "A 20-minute nap after lunch helps me."],
    ["insomnia", "a problem where you cannot sleep", "Stress at work gave me insomnia."],
    ["alert", "awake and able to think quickly", "I'm most alert at 9 a.m."],
    ["memory", "the ability to remember", "Sleep helps your memory store new information."],
    ["jet lag", "tiredness after flying across time zones", "After the flight to Singapore I had terrible jet lag."],
    ["recharge", "to get energy back", "I need the weekend to recharge."],
    ["immune system", "the body's protection against illness", "Poor sleep weakens the immune system."],
    ["burn the midnight oil", "to work late into the night", "We burned the midnight oil before the launch."],
  ],
  reading: { title: "The meeting at 8 a.m.", text: `Picture two managers. Anna sleeps seven and a half hours a night. Piotr sleeps five, because he answers emails until midnight and starts again at 6. Piotr thinks he is more productive. He is probably wrong.

Most health organisations say adults need seven to nine hours of sleep. When we sleep less, our body and brain pay the price. After several short nights, people make more mistakes, forget things and react more slowly. Studies have found that being awake for about 18–19 hours can affect your reactions in a similar way to having had a drink. The problem is that tired people often don't notice how tired they are. Piotr feels fine. His work says otherwise.

Sleep is not "doing nothing". During the night the brain sorts the day's information and moves important memories into long-term storage. That is why a good night's sleep after learning new words – or after a training day – helps you remember them. Sleep also controls hunger and mood. After a bad night most of us want sugar, coffee and fewer people around us.

So why do so many professionals sleep badly? Phones in the bedroom, late emails, long commutes and the idea that sleeping less shows you work hard. In some companies, the person who sends an email at 1 a.m. still looks like a hero.

Some companies are changing this. They send emails only during working hours, avoid very early meetings, or train managers to talk about rest. For the rest of us, the advice is simple and free: go to bed and wake up at the same time every day, keep the bedroom cool and dark, and keep the phone outside.

Tomorrow at 8 a.m. there is an important meeting. Who would you rather have in the room: Anna or Piotr?` },
  video: {
    url: "https://www.ted.com/talks/matt_walker_sleep_is_your_superpower",
    title: "Matt Walker, Sleep is your superpower (TED, 20 min)",
    trueFalse: [
      ["Matt Walker is a sleep scientist.", "T"],
      ["He says sleep before learning is not important, only after learning.", "F"],
      ["He talks about the change of the clocks (daylight saving time) and heart attacks.", "T"],
      ["He says a short night of sleep has no effect on the immune system.", "F"],
      ["One of his tips is to go to bed and wake up at the same time every day.", "T"],
    ],
    discussion: [
      "Which fact from the talk surprised you most?",
      "Should companies care how much their employees sleep, or is it a private matter?",
      "What is one small change you can make this week to sleep better?",
    ],
  },
  speaking: [
    "Debate: 'Companies should ban emails and messages between 8 p.m. and 7 a.m.'",
    "Argue the opposite: defend the idea that successful people need less sleep.",
    "Tell your own story: your worst night of sleep before an important day. What happened the next day?",
    "Advice swap: you and your teacher each describe a sleep problem (real or invented). The other gives advice using 'You should…', 'Why don't you…', 'If I were you, I'd…'.",
  ],
  phrases: [
    ["to sleep like a log", "to sleep very well", "After the hike I slept like a log."],
    ["to sleep on it", "to wait until tomorrow to decide", "It's a big offer. Let me sleep on it."],
    ["to toss and turn", "to move around in bed, unable to sleep", "I tossed and turned all night before the interview."],
    ["early bird / night owl", "a person who likes mornings / evenings", "I'm a night owl, so 8 a.m. meetings are hard."],
    ["running on empty", "very tired, with no energy left", "By Friday I'm running on empty."],
  ],
  wrapup: "In 60 seconds: give your teacher your three best tips for sleeping well, using 'You should…' and 'Try to…'.",
  shortTask: {
    instructions: "Complete the sentences with: nap, oversleep, jet lag, alert, insomnia, recharge, sleep-deprived, memory, sleep on it, night owl.",
    questions: [
      "I set two alarms because I'm afraid I'll ___.",
      "After a 20-minute ___ I feel much better.",
      "I can't decide now – let me ___.",
      "He's a ___: he does his best work after 10 p.m.",
      "___ doctors make more mistakes.",
      "Flying from Bucharest to New York always gives me ___.",
      "I need a quiet weekend to ___.",
      "Coffee keeps me ___ in long meetings.",
      "Stress about money gave her ___.",
      "Sleep helps your ___ keep new information.",
    ],
  },
  longTask: {
    instructions: "Keep a sleep diary for five nights: what time you went to bed, what time you got up, what you did in the last hour, and how you felt the next day (1–5). Then write about it.",
    questions: [
      "According to the reading, what does the brain do during sleep?",
      "Why do many professionals sleep badly? Give three reasons from the text.",
    ],
    writing: "Write a short article for your company newsletter: 'Why sleep is part of the job'. Use facts from the class and your own diary.",
    minWords: 180,
  },
  speakingTask: { questions: [
    "Describe your evening routine before you go to sleep.",
    "Talk about a time you were very tired at work. What happened?",
    "Should schools and offices start later in the morning? Give your opinion.",
  ] },
},
/* ---------------------------------------------------------------- 4 */
{
  title: "Learning a language as an adult",
  topic: "Learning · careers",
  warmup: [
    "Why are you learning English? Work, travel, family, or something else?",
    "How many languages do you speak? Which was easiest?",
    "What was English like at school for you?",
    "Do you think children learn languages better than adults?",
  ],
  vocab: [
    ["fluent", "able to speak easily and well", "She's fluent in English and German."],
    ["native speaker", "a person who learned the language as a child", "Native speakers often speak fast."],
    ["accent", "the way a person pronounces words", "I have a Polish accent, and that's fine."],
    ["pick up (a language)", "to learn it naturally, without classes", "He picked up Spanish while working in Madrid."],
    ["make progress", "to get better step by step", "I make more progress when I speak every day."],
    ["make mistakes", "to do something wrong", "Don't be afraid to make mistakes."],
    ["confident", "sure of your ability", "I feel more confident in meetings now."],
    ["get by", "to manage with basic skills", "I can get by in Italian on holiday."],
    ["brush up (on)", "to improve a skill you had before", "I need to brush up on my French before the trip."],
    ["immerse yourself", "to surround yourself with something", "Immerse yourself in English: films, podcasts, books."],
  ],
  reading: { title: "Elena's notebook", text: `This is a short story written for this course. The person is imaginary, but her experience is very common.

Elena is 38 and works in marketing for a telecom company in Cluj. At school she learned English for ten years. She could explain the present perfect better than her teacher. But when her company was bought by an international group, and the first video call started, she said almost nothing.

"I understood about 70 per cent," she remembers. "But by the time I had my sentence ready in my head, the conversation was already on a different topic."

Elena decided to change the way she learned. First, she stopped studying only grammar and started listening every day: a podcast about marketing on the bus, a series in English with English subtitles in the evening. Second, she bought a small notebook. Every time she heard a useful phrase at work – "Let's take this offline", "Can you walk me through it?" – she wrote it down and used it the same week. Third, she found a weekly speaking class, because, as she says, "you can't learn to swim by reading about water."

The hardest part was accepting mistakes. In Romanian, Elena is funny, quick and clever. In English she felt slow and boring. "My teacher told me: your English doesn't need to be perfect, it needs to be clear." She started to see mistakes as information, not as failure.

After a year, Elena still has an accent and still makes mistakes with articles. But last month she presented a campaign to colleagues from five countries and answered questions for twenty minutes. At the end, a colleague from London said, "Great presentation – very clear." Elena wrote that in her notebook too.` },
  video: {
    url: "https://www.ted.com/talks/lydia_machova_the_secrets_of_learning_a_new_language",
    title: "Lýdia Machová, The secrets of learning a new language (TED, 11 min)",
    trueFalse: [
      ["Lýdia Machová speaks many languages.", "T"],
      ["She says you need a special talent or 'language gene' to learn languages.", "F"],
      ["She says enjoying the process is very important.", "T"],
      ["She thinks good learners use the same method as everyone else.", "F"],
      ["She talks about patience and learning regularly.", "T"],
    ],
    discussion: [
      "Which of her ideas do you already use? Which will you try?",
      "What do you enjoy doing in English? What do you not enjoy?",
      "Do you agree that anyone can learn a language? What about time and money?",
    ],
  },
  speaking: [
    "Debate: 'In 20 years, translation apps will make learning languages unnecessary.'",
    "Argue the opposite: defend the idea that grammar is the most important part of learning a language.",
    "Tell your own story: an embarrassing or funny language mistake you made (in any language).",
    "Interview: your teacher asks you five questions about your English learning history. Then present your own 'language profile': what works for you, and what doesn't.",
  ],
  phrases: [
    ["Practice makes perfect.", "you get better by doing something many times", "I hate phone calls in English, but practice makes perfect."],
    ["to be lost in translation", "meaning disappears when you translate", "The joke was lost in translation."],
    ["to get your tongue around (a word)", "to manage to pronounce a difficult word", "I can't get my tongue around 'thoroughly'."],
    ["Can you walk me through it?", "please explain it step by step", "Can you walk me through the new process?"],
    ["Sorry, could you say that again?", "polite way to ask someone to repeat", "Sorry, could you say that again? The line is bad."],
  ],
  wrapup: "In 60 seconds: tell your teacher your personal English plan for the next month: what, when, and how much.",
  shortTask: {
    instructions: "Complete the sentences with: fluent, native speaker, accent, pick up, progress, mistakes, confident, get by, brush up on, immerse yourself.",
    questions: [
      "I want to be ___ in English by the end of next year.",
      "She has a lovely Scottish ___.",
      "Children ___ languages quickly when they live abroad.",
      "I can ___ in German, but I can't negotiate in it.",
      "I'm making real ___ since I started listening every day.",
      "Everybody makes ___ – it's normal.",
      "I need to ___ my presentation skills.",
      "After the course I feel more ___ on calls.",
      "The best way to learn is to ___ in the language.",
      "You don't need to sound like a ___ to be understood.",
    ],
  },
  longTask: {
    instructions: "Start your own 'Elena's notebook'. For one week, write down 10 useful phrases you hear or read in English (at work, in a series, in a podcast). For each one, write where you found it and your own example sentence. Then answer the questions and write the text.",
    questions: [
      "What three changes did Elena make?",
      "What did her teacher mean by 'your English doesn't need to be perfect, it needs to be clear'?",
    ],
    writing: "Write your 'language learning story': when you started English, what helped, what didn't, and your goals for this year.",
    minWords: 180,
  },
  speakingTask: { questions: [
    "Tell me about your first English teacher or your first English class.",
    "Describe a situation at work where you need English. What is easy and what is difficult?",
    "What advice would you give a colleague who is afraid to speak English?",
  ] },
},
/* ---------------------------------------------------------------- 5 */
{
  title: "Is stress your enemy or your friend?",
  topic: "Health · work pressure",
  warmup: [
    "On a scale of 1 to 10, how stressed are you this week? Why?",
    "What situations at work make you nervous?",
    "What do you do to relax after a hard day?",
    "Do you think people today are more stressed than 30 years ago?",
  ],
  vocab: [
    ["pressure", "a feeling that you must do a lot or do well", "There's a lot of pressure to hit our targets."],
    ["cope with", "to deal with a difficult situation successfully", "How do you cope with angry clients?"],
    ["burnout", "extreme tiredness caused by too much work over a long time", "She left her job because of burnout."],
    ["anxious", "worried and nervous", "I get anxious before presentations."],
    ["heart rate", "how fast your heart beats", "My heart rate goes up before I speak in public."],
    ["calm down", "to become relaxed", "Take a deep breath and calm down."],
    ["workload", "the amount of work you have", "My workload doubled after the merger."],
    ["support", "help and encouragement", "My team gives me a lot of support."],
    ["challenge", "something difficult that tests your ability", "I see the new project as a challenge, not a problem."],
    ["switch off", "to stop thinking about work", "I can't switch off at the weekend."],
  ],
  reading: { title: "Two reactions, one email", text: `It is Monday, 9.15. Two colleagues, Kasia and Radu, get the same email from the director: "The client meeting has moved to Wednesday. Please prepare the full proposal."

Kasia's heart starts to beat faster. Her hands feel cold. She thinks: "This is terrible. I can't do it. Why does this always happen to me?" She spends the next hour reading old emails and feeling worse.

Radu's heart also beats faster. His body reacts in exactly the same way. But he thinks: "OK, my body is getting ready. This is energy." He makes a list, asks a colleague for help with the numbers, and books two hours in his calendar without meetings.

The situation is the same. The body's reaction is the same. The difference is how they understand it.

Psychologists explain that stress is the body's way of preparing for action. The heart pumps more blood, breathing gets faster, and we become more focused. In short bursts, this can help us perform better – think of an athlete before a race or a speaker before a big presentation. The danger comes when stress never stops: long hours every week, no sleep, no support, no control. This can lead to burnout, when people feel empty and exhausted for weeks or months. Burnout is a real problem, and it is not solved by "thinking positively".

So what can help? Research and experience suggest a few things. Notice your body and give it a name: "this is stress, and it is trying to help me." Break a big task into small steps. Talk to people – asking for help is not weakness. And protect the basics: sleep, movement, and time when you completely switch off.

Kasia and Radu both delivered the proposal on Wednesday. Only one of them enjoyed Tuesday.` },
  video: {
    url: "https://www.ted.com/talks/kelly_mcgonigal_how_to_make_stress_your_friend",
    title: "Kelly McGonigal, How to make stress your friend (TED, 14 min)",
    trueFalse: [
      ["Kelly McGonigal is a health psychologist.", "T"],
      ["She says she used to tell people that stress makes them sick.", "T"],
      ["The study she describes found that stress was harmful for everybody, whatever they believed.", "F"],
      ["She talks about the hormone oxytocin and connecting with other people.", "T"],
      ["She says we should avoid helping others when we are stressed.", "F"],
    ],
    discussion: [
      "Kelly says how you think about stress matters. Do you believe this?",
      "When you are stressed, do you go to people or away from people?",
      "What is the difference between helpful stress and harmful stress?",
    ],
  },
  speaking: [
    "Debate: 'Some stress at work is necessary for success.'",
    "Argue the opposite: defend a job with no pressure at all – no targets, no deadlines, no promotion.",
    "Tell your own story: a stressful situation that ended well. What did you do? Who helped you?",
    "Rank and discuss: put these in order from most to least stressful and explain – moving house, a job interview, a presentation in English, a difficult client, a family holiday, starting a new job.",
  ],
  phrases: [
    ["under pressure", "experiencing stress to do something", "I work well under pressure."],
    ["to get something off your chest", "to talk about a worry so you feel better", "Thanks for listening – I needed to get that off my chest."],
    ["at the end of my rope / tether", "with no patience or energy left", "After the third complaint I was at the end of my tether."],
    ["to take a step back", "to stop and think about a situation calmly", "Let's take a step back and look at the big picture."],
    ["It's not the end of the world.", "the situation is not as bad as it seems", "We missed the deadline, but it's not the end of the world."],
  ],
  wrapup: "In 60 seconds: tell your teacher your personal 'stress first aid kit' – three things you will do next time you feel stressed.",
  shortTask: {
    instructions: "Complete the sentences with: pressure, cope with, burnout, anxious, calm down, workload, support, challenge, switch off, under pressure.",
    questions: [
      "My ___ is too big – I need another person in the team.",
      "Long hours for many months can lead to ___.",
      "I feel ___ before every job interview.",
      "Walking helps me ___ after a difficult call.",
      "She works best ___.",
      "How do you ___ stress at work?",
      "Learning a new system is a ___, but I like it.",
      "My family gives me great ___.",
      "I can never ___ on holiday – I check emails every day.",
      "There's a lot of ___ to sell more this quarter.",
    ],
  },
  longTask: {
    instructions: "A friend writes to you: 'I'm working 11 hours a day, I can't sleep, and I'm always angry. What should I do?' Write a reply with advice. Use ideas from the reading and the video, and at least six words from the class.",
    questions: [
      "What was the difference between Kasia and Radu?",
      "When does stress become dangerous, according to the reading?",
    ],
    writing: "Reply to your friend with advice: what to do this week, what to talk about with the manager, and how to switch off.",
    minWords: 170,
  },
  speakingTask: { questions: [
    "What situations make you most stressed at work, and why?",
    "Describe what you do to relax. Why does it work for you?",
    "Do you think employers are responsible for their employees' stress? Explain.",
  ] },
},
/* ---------------------------------------------------------------- 6 */
{
  title: "Office, home or hybrid?",
  topic: "Work · return to office",
  warmup: [
    "Where do you work best: at home, in the office, in a café, on a train?",
    "How many days a week do you work in an office?",
    "What do you miss about the office when you work from home?",
    "What is the most annoying thing about open-plan offices?",
  ],
  vocab: [
    ["remote work", "working from home or outside the office", "Remote work saves me two hours of commuting."],
    ["hybrid", "a mix of office and home working", "We have a hybrid model: three days in, two days home."],
    ["commute", "the journey to and from work", "My commute is 50 minutes each way."],
    ["interruption", "something that stops you while you are doing something", "Constant interruptions make it hard to focus."],
    ["focus", "to give all your attention to one thing", "I need to focus on this report."],
    ["colleague", "a person you work with", "I have lunch with my colleagues on Wednesdays."],
    ["flexible", "able to change easily", "My working hours are flexible."],
    ["face-to-face", "in person, not online", "Some problems are easier to solve face-to-face."],
    ["productivity", "how much work you produce", "Productivity went up after we cut meetings."],
    ["team spirit", "a feeling of loyalty in a group", "Team events build team spirit."],
  ],
  reading: { title: "Case study: back to the office?", text: `In 2020, millions of office workers went home almost overnight. Companies that had said "remote work is impossible" suddenly made it work in a week. Video calls replaced meeting rooms, and kitchen tables became desks.

When the pandemic ended, a big question appeared: should everyone go back?

Many companies chose a hybrid model – for example, three days in the office and two at home. Others wanted people back full-time. One of the best-known examples is Amazon. In September 2024 it told its corporate employees that from January 2025 they should work in the office five days a week. The company said that it is easier to learn, work together and keep a strong culture when people are in the same place. Some employees were unhappy. They said they had been productive at home, and that long commutes and expensive childcare made a five-day week much harder.

Other companies went in the opposite direction. Some technology firms said employees could work from anywhere, and used this to hire talent in other cities and countries.

What does research say? The answer is "it depends". Studies suggest that working from home can help with focused tasks, like writing or analysis, because there are fewer interruptions. It also saves commuting time, which many people use for sleep, family or exercise. But offices can help with other things: training new employees, solving problems quickly, building trust, and those small conversations by the coffee machine that sometimes lead to big ideas. Many young employees say they learn more when they can watch experienced colleagues.

Perhaps the real question is not "home or office?" but "what kind of work am I doing today, and where can I do it best?"` },
  video: {
    url: "https://www.ted.com/talks/jason_fried_why_work_doesn_t_happen_at_work",
    title: "Jason Fried, Why work doesn't happen at work (TED, 15 min)",
    trueFalse: [
      ["Jason Fried says people rarely say they get important work done in the office.", "T"],
      ["He says the office is full of interruptions.", "T"],
      ["He thinks managers and meetings help people concentrate.", "F"],
      ["He suggests having afternoons or days when nobody talks in the office.", "T"],
      ["He says we should have more meetings, not fewer.", "F"],
    ],
    discussion: [
      "Where do you go when you really need to get something done?",
      "Jason compares work to sleep: both need long periods without interruption. Do you agree?",
      "Which of his ideas could work in your company?",
    ],
  },
  speaking: [
    "Debate: 'Companies should let employees choose where they work – every day.'",
    "Argue the opposite: if you love working from home, defend five days a week in the office. If you love the office, defend full remote work.",
    "Tell your own story: your best or worst office (or home office) ever. What was it like?",
    "Negotiation role-play: your teacher is a manager who wants the team back four days a week. You are an employee who wants two. Find a compromise.",
  ],
  phrases: [
    ["to work from home (WFH)", "to do your job at home", "I usually WFH on Fridays."],
    ["to be on the same page", "to agree and understand the same thing", "Let's have a quick call to make sure we're on the same page."],
    ["Let's take this offline.", "let's discuss this later, not in this meeting", "Good point – let's take this offline."],
    ["to touch base", "to make brief contact", "I'll touch base with you on Thursday."],
    ["the best of both worlds", "the advantages of two different things", "Hybrid work gives me the best of both worlds."],
  ],
  wrapup: "In 60 seconds: describe your ideal working week – where you work each day, and why.",
  shortTask: {
    instructions: "Complete the sentences with: remote, hybrid, commute, interruptions, focus, flexible, face-to-face, productivity, same page, touch base.",
    questions: [
      "My ___ takes an hour by tram.",
      "We have a ___ model: Monday to Wednesday in the office.",
      "I can't ___ with all this noise.",
      "Too many ___ kill concentration.",
      "Some negotiations are better ___.",
      "My hours are ___, so I can start at 7.",
      "I'll ___ with you after the meeting.",
      "Are we all on the ___ about the budget?",
      "Our ___ went up after we introduced 'no meeting Wednesdays'.",
      "Fully ___ jobs are popular with parents.",
    ],
  },
  longTask: {
    instructions: "Your company is deciding its new office policy. Write a proposal to your manager with your recommendation. Give reasons for and against, and say what kind of work should be done where.",
    questions: [
      "Why did Amazon want employees back five days a week, according to the reading?",
      "What can offices help with, and what can home working help with?",
    ],
    writing: "Proposal: 'Our new way of working' – your recommendation, three reasons, and one possible problem with a solution.",
    minWords: 180,
  },
  speakingTask: { questions: [
    "Describe your workplace – the place, the people and a typical day.",
    "What are the advantages and disadvantages of working from home for you?",
    "If you were the CEO, what would your office policy be? Explain why.",
  ] },
},
/* ---------------------------------------------------------------- 7 */
{
  title: "Saving money for your future self",
  topic: "Money · behavioural economics",
  warmup: [
    "Are you a spender or a saver?",
    "What was the last thing you bought that you didn't really need?",
    "At what age did you start saving money?",
    "What would you do with an unexpected 10,000 złoty / lei?",
  ],
  vocab: [
    ["save up (for)", "to keep money for a future purchase", "I'm saving up for a new car."],
    ["pension", "money you get regularly after you stop working", "The state pension won't be enough."],
    ["retirement", "the time when you stop working because of age", "I want to travel in retirement."],
    ["budget", "a plan for spending money", "We set a monthly budget for food."],
    ["impulse buy", "something you buy without planning", "These shoes were an impulse buy."],
    ["interest", "money paid for saving or borrowing", "The bank pays 4% interest."],
    ["opt out", "to choose not to take part", "You can opt out of the scheme at any time."],
    ["automatic", "happening without you doing anything", "I have an automatic transfer to savings on payday."],
    ["afford", "to have enough money for something", "We can't afford a holiday this year."],
    ["pay rise", "an increase in your salary", "I got a pay rise in January."],
  ],
  reading: { title: "The stranger in the mirror", text: `Imagine meeting yourself at 70. What does that person look like? What do they need? For most of us the picture is not clear. And that is one reason why saving for the future is so hard.

Behavioural economists – people who study how we really make money decisions, not how we should – have a name for this: present bias. We give more value to things we can have now than to things we can have later. A new phone this week feels real. A comfortable life in 2060 feels like a story about a stranger.

Governments know this. That is why several countries now use a simple trick: automatic enrolment. Instead of asking workers to join a pension scheme, they put them in automatically. If they don't want to save, they must actively opt out.

The United Kingdom started automatic enrolment for workplace pensions in 2012, and the number of people saving went up dramatically. Poland introduced a similar system called PPK (Pracownicze Plany Kapitałowe) in 2019. Employees are enrolled, and both the employee and the employer pay a small percentage of salary into the account, with an extra payment from the state. Workers can sign a declaration to leave, and many do – but every few years they are automatically enrolled again, and must decide once more.

Why does this work? Because most people don't change the default. It takes effort to say no, so the easy option wins. Another idea, made famous by economists Richard Thaler and Shlomo Benartzi, is to save more tomorrow: people agree today to increase their savings when they get their next pay rise. They don't feel a loss now, so it is easier to say yes.

Your future self can't send you an email. But you can do something for them this month: set up one automatic transfer, even a small one, on payday.` },
  video: {
    url: "https://www.ted.com/talks/shlomo_benartzi_saving_for_tomorrow_tomorrow",
    title: "Shlomo Benartzi, Saving for tomorrow, tomorrow (TED, 17 min)",
    trueFalse: [
      ["Shlomo Benartzi is a behavioural economist.", "T"],
      ["He says saving now is easy, but saving next year is hard.", "F"],
      ["He describes a programme where people save more from their future pay rises.", "T"],
      ["He says people don't like to feel a loss.", "T"],
      ["He says behaviour cannot help us save more.", "F"],
    ],
    discussion: [
      "Would you join a 'save more tomorrow' plan? Why or why not?",
      "Is automatic enrolment fair, or should every person decide for themselves?",
      "What tricks do you use to avoid spending money?",
    ],
  },
  speaking: [
    "Debate: 'Pension saving should be compulsory for everyone, with no opt-out.'",
    "Argue the opposite: defend the idea that young people should spend their money on experiences, not save it.",
    "Tell your own story: the best or worst money decision you ever made.",
    "Role-play: you and your teacher have 1,000 euro. Your teacher wants to spend it; you want to save it. Agree on a plan.",
  ],
  phrases: [
    ["to save for a rainy day", "to save money for difficult times", "I keep three months' salary for a rainy day."],
    ["to live from hand to mouth", "to have only enough money for basic needs", "Many young people live from hand to mouth in big cities."],
    ["money doesn't grow on trees", "money is limited, be careful", "Turn off the lights – money doesn't grow on trees!"],
    ["to make ends meet", "to have just enough money to live", "With rent so high, it's hard to make ends meet."],
    ["to tighten your belt", "to spend less money", "We need to tighten our belts this year."],
  ],
  wrapup: "In 60 seconds: tell us one money habit you will start this month and one you will stop.",
  shortTask: {
    instructions: "Complete the sentences with: save up, pension, retirement, budget, impulse buy, interest, opt out, automatic, afford, pay rise.",
    questions: [
      "I'm trying to ___ for a flat.",
      "My ___ starts at 65.",
      "Is the transfer ___ or do I have to do it every month?",
      "That jacket was an ___ – I don't even like it.",
      "My bank account pays very little ___.",
      "We can't ___ to eat out every week.",
      "You can ___ of the pension plan if you want.",
      "I'll ask for a ___ at my annual review.",
      "Our monthly ___ for groceries is 1,500 złoty.",
      "In ___ I'd like to live by the sea.",
    ],
  },
  longTask: {
    instructions: "Look at your spending for the last two weeks (banking app or receipts). Put it into categories (food, transport, fun, bills, other). Then answer and write.",
    questions: [
      "What is 'present bias'? Explain it in your own words.",
      "How does automatic enrolment help people save?",
    ],
    writing: "Write a letter to yourself at 70. Tell your future self what you are doing now with money, and what you promise to change.",
    minWords: 170,
  },
  speakingTask: { questions: [
    "Tell me about something you saved up for. How long did it take?",
    "Explain how pensions work in your country, in simple words.",
    "Do you think schools should teach children about money? Why?",
  ] },
},
/* ---------------------------------------------------------------- 8 */
{
  title: "Does happiness make us better at work?",
  topic: "Teams · management · Google case study",
  warmup: [
    "What makes a good day at work for you?",
    "Describe the best manager you've ever had.",
    "Do you need to like your colleagues to work well with them?",
    "Is it OK to say 'I don't know' in a meeting in your company?",
  ],
  vocab: [
    ["positive", "hopeful and confident", "She has a positive attitude, even on bad days."],
    ["praise", "words that show you approve of someone's work", "A little praise goes a long way."],
    ["feedback", "comments on how well someone did something", "My manager gives honest feedback every week."],
    ["trust", "believing someone is honest and reliable", "Trust takes years to build."],
    ["speak up", "to say what you think, especially in a group", "New employees are often afraid to speak up."],
    ["blame", "to say someone is responsible for something bad", "Don't blame the intern for the mistake."],
    ["take a risk", "to do something that could fail", "We took a risk with the new product."],
    ["engaged", "interested and involved in your work", "Engaged employees stay longer."],
    ["grateful", "feeling thankful", "I'm grateful for my team's help."],
    ["well-being", "being healthy and happy", "The company cares about employee well-being."],
  ],
  reading: { title: "Case study: Google looks for the perfect team", text: `Google is famous for using data for everything. So, around 2012, the company asked a simple question: why are some of our teams great and others just average? The research project was called Project Aristotle, after the Greek philosopher who said, "the whole is greater than the sum of its parts."

The researchers studied around 180 teams. They looked at everything they could think of. Did the team members have the same education? Were they friends outside work? Were they introverts or extroverts? Did they have a strong leader? At first, they found no clear pattern. Some great teams were full of friends; others were not. Some had strong bosses; others did not.

Then they noticed something different. What mattered most was not who was in the team, but how the team worked together. The most important factor was something psychologists call psychological safety. In simple words: do people in this team feel safe to take risks, ask "stupid" questions, admit mistakes and disagree, without feeling embarrassed or punished?

In teams with high psychological safety, people spoke up more. In good teams, everybody talked – not only the loudest person. People were better at reading each other's feelings. When something went wrong, they asked "what can we learn?" instead of "whose fault is it?"

Other factors were important too: being able to depend on each other, clear goals and roles, and feeling that the work has meaning.

This is good news for managers, because psychological safety is not about money or fancy offices. It can start with small actions: thanking people, asking quiet colleagues for their opinion, and saying "I don't know" or "I was wrong" yourself.` },
  video: {
    url: "https://www.ted.com/talks/shawn_achor_the_happy_secret_to_better_work",
    title: "Shawn Achor, The happy secret to better work (TED, 12 min)",
    trueFalse: [
      ["Shawn Achor starts with a funny story from his childhood.", "T"],
      ["He says we should wait to be successful before we try to be happy.", "F"],
      ["He says the brain works better when it is positive.", "T"],
      ["One of his suggestions is to write down things you are grateful for.", "T"],
      ["He says happiness depends mostly on your salary.", "F"],
    ],
    discussion: [
      "Shawn says many people think 'success first, then happiness'. Is this true in your country?",
      "Which of his daily habits (gratitude, journaling, exercise, meditation, kind messages) would you try?",
      "Can a company make its employees happy? Or is happiness a personal thing?",
    ],
  },
  speaking: [
    "Debate: 'A good manager is a friend to the team.' vs 'A good manager is a boss, not a friend.'",
    "Argue the opposite: defend the idea that a little fear and competition make teams work harder.",
    "Tell your own story: the best team you have ever been part of (work, sport, school, a project). What made it great?",
    "Practise feedback: give your teacher positive, specific praise about something real (a lesson, an idea, a story). Then your teacher gives you some.",
  ],
  phrases: [
    ["on cloud nine", "extremely happy", "When I got the promotion I was on cloud nine."],
    ["to look on the bright side", "to see the good part of a bad situation", "Look on the bright side – we learned a lot."],
    ["Credit where credit's due.", "praise the person who deserves it", "Credit where credit's due – Anna found the solution."],
    ["to have someone's back", "to support and protect someone", "Don't worry, I've got your back in the meeting."],
    ["There's no such thing as a stupid question.", "all questions are welcome", "Ask anything – there's no such thing as a stupid question."],
  ],
  wrapup: "In 60 seconds: name three things you are grateful for this week – one from work, one from home, one about yourself.",
  shortTask: {
    instructions: "Complete the sentences with: praise, feedback, trust, speak up, blame, take a risk, engaged, grateful, well-being, positive.",
    questions: [
      "Thanks for the ___ – it helped me improve my report.",
      "In a good team, people ___ even when they disagree.",
      "She always has a ___ attitude.",
      "I'm ___ for your help last week.",
      "Don't ___ other people for your mistakes.",
      "Sometimes you need to ___ to grow.",
      "Without ___, a team cannot work.",
      "___ employees are more productive.",
      "A little ___ from the boss made my day.",
      "The company offers yoga classes for employee ___.",
    ],
  },
  longTask: {
    instructions: "Write a thank-you message to a real colleague, friend or teacher (you don't need to send it). Be specific: what did they do, and what difference did it make? Then answer the questions and write the text.",
    questions: [
      "What is psychological safety? Explain with an example from your work.",
      "Which factors did NOT predict a great team in Project Aristotle?",
    ],
    writing: "Write about the best and worst team you have worked in. Compare them using ideas from the reading.",
    minWords: 180,
  },
  speakingTask: { questions: [
    "Describe a good manager you have worked with. What did they do well?",
    "Talk about a time you made a mistake at work. How did people react?",
    "What makes you happy at work? Give three things.",
  ] },
},
/* ---------------------------------------------------------------- 9 */
{
  title: "Phones, attention and real conversation",
  topic: "Technology · communication",
  warmup: [
    "How many hours a day do you think you use your phone? Check your screen time if you can.",
    "Do you check your phone during meals or meetings?",
    "Do you prefer to text or to call? Why?",
    "When was the last time you spent a whole day without your phone?",
  ],
  vocab: [
    ["screen time", "the time you spend looking at screens", "My screen time is four hours a day."],
    ["notification", "an alert from an app", "I turned off all notifications except messages."],
    ["scroll", "to move through content on a screen", "I scroll social media on the bus."],
    ["addicted (to)", "unable to stop doing something", "I think I'm addicted to my phone."],
    ["face-to-face conversation", "talking in person", "Face-to-face conversation builds trust."],
    ["multitask", "to do several things at once", "You can't really multitask in a meeting."],
    ["concentrate", "to give all your attention", "I can't concentrate with my phone on the desk."],
    ["lonely", "unhappy because you are alone", "You can feel lonely even with 500 online friends."],
    ["unplug", "to stop using electronic devices for a time", "We unplug every Sunday."],
    ["phubbing", "ignoring someone to look at your phone", "Phubbing your partner at dinner is rude."],
  ],
  reading: { title: "The phone on the table", text: `Try a small experiment at your next meeting or dinner. Look at the table. How many phones can you see? Usually there is one next to every person – face down, perhaps, but there, like an extra guest.

Researchers have studied what happens when a phone is simply on the table during a conversation. In several studies, people who talked with a phone visible said the conversation felt less close and less meaningful than people who talked with no phone in sight. Nobody used the phone. It was just there. Other studies suggest that having your phone nearby, even switched off, can slightly reduce how well you concentrate on a difficult task. Part of your brain is "waiting" for it.

This doesn't mean phones are evil. They connect us with family in other countries, help us work from anywhere, and put the world's information in our pocket. The problem is attention. Every notification is a small interruption. And after each interruption, it takes time to get back into deep focus.

There is also a social problem, with its own new word: "phubbing" – phone + snubbing, or ignoring someone to look at your phone. Most of us hate it when other people do it. Most of us also do it ourselves.

Some companies and families have created simple rules. Phones in a basket during meetings. No phones at the dinner table. "Focus hours" with notifications off. Some people use a basic phone at the weekend, or keep social media apps only on their laptop.

The goal is not to go back to 1995. It is to decide when the phone works for us – and when we work for the phone.` },
  video: {
    url: "https://www.ted.com/talks/sherry_turkle_connected_but_alone",
    title: "Sherry Turkle, Connected, but alone? (TED, 20 min)",
    trueFalse: [
      ["Sherry Turkle studies how technology changes the way we connect with people.", "T"],
      ["She says people often text or email during meetings and with family.", "T"],
      ["She says she wants everyone to stop using phones completely.", "F"],
      ["She says conversation is the same as sending connected messages.", "F"],
      ["She suggests creating spaces at home or work for real conversation.", "T"],
    ],
    discussion: [
      "Sherry says people prefer texting because they can control what they say. Do you?",
      "Do you know someone who is 'connected but alone'?",
      "What phone rule would you like to have at work or at home?",
    ],
  },
  speaking: [
    "Debate: 'Phones should be banned in all business meetings.'",
    "Argue the opposite: defend the idea that online friendships are as real as face-to-face friendships.",
    "Tell your own story: a time your phone saved the day – or a time it caused a problem.",
    "Survey: ask your teacher about their phone habits (screen time, first app in the morning, last app at night), then answer the same questions. Who is more addicted?",
  ],
  phrases: [
    ["to be glued to (your phone)", "to look at something all the time", "My son is glued to his phone."],
    ["to be all ears", "to listen carefully", "Tell me about your trip – I'm all ears."],
    ["Sorry, I was miles away.", "I wasn't paying attention", "Sorry, I was miles away – what did you say?"],
    ["to keep in touch", "to continue communicating", "We keep in touch on WhatsApp."],
    ["out of sight, out of mind", "we forget things we can't see", "I put my phone in a drawer – out of sight, out of mind."],
  ],
  wrapup: "In 60 seconds: describe your phone rule for the next seven days, and how you will remember it.",
  shortTask: {
    instructions: "Complete the sentences with: screen time, notifications, scroll, addicted, multitask, concentrate, lonely, unplug, phubbing, keep in touch.",
    questions: [
      "My ___ went up to six hours last week.",
      "I turn off ___ when I'm writing.",
      "I ___ through the news every morning.",
      "We ___ with old classmates online.",
      "___ during a date is really rude.",
      "I can't ___ with the TV on.",
      "Some teenagers are ___ to games.",
      "Old people can feel ___ if nobody visits them.",
      "This weekend I'm going to ___ and go to the mountains.",
      "People think they can ___, but they make more mistakes.",
    ],
  },
  longTask: {
    instructions: "Do a 3-day 'attention experiment': choose one rule (for example, no phone at meals, notifications off from 9 to 12, no phone in the bedroom). Write notes each day. Then answer and write.",
    questions: [
      "What happens in conversations when a phone is on the table, according to the reading?",
      "What is 'phubbing'? Give an example.",
    ],
    writing: "Write a blog post: 'Three days with less phone'. What was easy, what was difficult, and what will you keep?",
    minWords: 170,
  },
  speakingTask: { questions: [
    "Describe how you use your phone on a typical day, from morning to night.",
    "Which app could you not live without? Why?",
    "Should children have smartphones before age 14? Give your opinion.",
  ] },
},
/* ---------------------------------------------------------------- 10 */
{
  title: "Start-ups: idea, team or timing?",
  topic: "Business · Airbnb case study",
  warmup: [
    "Have you ever wanted to start your own business? What kind?",
    "Name a start-up from your country that became successful.",
    "Would you rather work for a big company or a small start-up? Why?",
    "What is more important for a new business: a great idea or great people?",
  ],
  vocab: [
    ["start-up", "a new, small company, often in technology", "She left the bank to join a start-up."],
    ["founder", "a person who starts a company", "The founders met at university."],
    ["investor", "a person who puts money into a business to make a profit", "They found an investor after 20 meetings."],
    ["funding", "money given for a purpose", "The company raised funding in 2023."],
    ["launch", "to start selling a new product", "We launch the app next month."],
    ["customer", "a person who buys a product or service", "Listen to your customers."],
    ["fail", "to not succeed", "Most start-ups fail in the first five years."],
    ["timing", "choosing the right moment to do something", "Good timing is half the battle."],
    ["business model", "how a company makes money", "Their business model is based on subscriptions."],
    ["turn down", "to say no to an offer", "Many investors turned them down."],
  ],
  reading: { title: "Case study: three air mattresses", text: `In October 2007, two young designers in San Francisco, Brian Chesky and Joe Gebbia, had a problem: they couldn't pay their rent. A big design conference was coming to the city, and all the hotels were full. So they had an idea. They put three air mattresses on the floor of their flat, made a simple website, and offered "air bed and breakfast" to visitors. Three guests came. The founders made some money – and an idea was born.

The beginning was not easy. A third founder, Nathan Blecharczyk, joined to build the technology, but very few people used the site. Many investors turned them down. Some didn't believe strangers would ever sleep in other strangers' homes. Others thought the market was too small.

In 2008 the founders were almost out of money. During the US presidential election, they designed special boxes of breakfast cereal – "Obama O's" and "Cap'n McCain's" – and sold them as collectors' items. The cereal brought in tens of thousands of dollars and kept the company alive. It also impressed an important start-up programme, Y Combinator, which accepted them in early 2009.

There was another important factor: timing. In 2008–2009 the world was in a financial crisis. Many people needed extra money, and renting a spare room was an easy way to get it. Travellers, too, were looking for cheaper places to stay. At the same time, smartphones, online payments and online reviews were becoming normal. A few years earlier the idea might have failed.

The company, later called Airbnb, grew into one of the biggest travel companies in the world. It also brought new problems: higher rents in some cities and new laws about short-term rentals. But the start was three air mattresses and a lot of stubbornness.` },
  video: {
    url: "https://www.ted.com/talks/bill_gross_the_single_biggest_reason_why_start_ups_succeed",
    title: "Bill Gross, The single biggest reason why start-ups succeed (TED, 7 min)",
    trueFalse: [
      ["Bill Gross has started many companies himself.", "T"],
      ["He looked at five factors, including the idea, the team and funding.", "T"],
      ["He found that funding was the most important factor.", "F"],
      ["He found that timing was the most important factor.", "T"],
      ["He uses Airbnb as an example of a company with good timing.", "T"],
    ],
    discussion: [
      "Were you surprised by his result? Why or why not?",
      "Think of a product that failed because it came too early or too late.",
      "Which is the easiest factor to control: idea, team, business model, funding or timing?",
    ],
  },
  speaking: [
    "Debate: 'It's better to be employed by a big company than to start your own business.'",
    "Argue the opposite: defend a business idea that sounds terrible (for example, a café with no coffee, or an app that does nothing).",
    "Tell your own story: a time you started something new (a business, a project, a club, a side job). How did it go?",
    "Pitch: invent a start-up for Poland or Romania. Present it in 60 seconds: the problem, the idea, the customer and why now is the right time. Your teacher is an investor – they ask questions and decide.",
  ],
  phrases: [
    ["to get something off the ground", "to make a project start successfully", "It took two years to get the business off the ground."],
    ["back to the drawing board", "to start again because the plan failed", "The customers hated it, so it's back to the drawing board."],
    ["to think outside the box", "to think in a new, creative way", "We need to think outside the box."],
    ["Rome wasn't built in a day.", "big things take time", "Be patient – Rome wasn't built in a day."],
    ["to be ahead of your time", "to have ideas too early for others to accept", "His invention was ahead of its time."],
  ],
  wrapup: "In 60 seconds: tell your teacher about the best business idea you know and why you would (or wouldn't) invest in it.",
  shortTask: {
    instructions: "Complete the sentences with: start-up, founders, investors, funding, launch, customers, fail, timing, business model, turned down.",
    questions: [
      "The two ___ met at university in Kraków.",
      "Their ___ is simple: a monthly subscription.",
      "Ten ___ said no before one finally said yes.",
      "We will ___ the new app in March.",
      "She ___ the job offer because the salary was too low.",
      "Many start-ups ___ because nobody wants the product.",
      "The company got its first ___ from family and friends.",
      "Happy ___ tell their friends.",
      "With better ___, the product could have succeeded.",
      "He works for a small fintech ___.",
    ],
  },
  longTask: {
    instructions: "Research a start-up from Poland or Romania (for example, a company in fintech, software, e-commerce or delivery). Find out when it started, who founded it, what it does and how it grew.",
    questions: [
      "How did the Airbnb founders get their first guests?",
      "Why was 2008–2009 good timing for Airbnb?",
    ],
    writing: "Write a short case study of the company you researched. Use the Airbnb text as a model: beginning, problems, a key moment, and where it is today.",
    minWords: 180,
  },
  speakingTask: { questions: [
    "Describe a company you admire. What do they do well?",
    "Would you like to start your own business one day? Why or why not?",
    "Present your start-up idea from class in 60 seconds, as if to an investor.",
  ] },
},
/* ---------------------------------------------------------------- 11 */
{
  title: "Where is home?",
  topic: "Travel · culture · identity",
  warmup: [
    "Where are you from? Is that the same as 'where is home' for you?",
    "Have you ever lived in another city or country? What was it like?",
    "What do you miss most when you are away from home?",
    "What's the most interesting place you have travelled to?",
  ],
  vocab: [
    ["homesick", "sad because you are away from home", "I was homesick during my first month in Dublin."],
    ["settle (in)", "to start to feel comfortable in a new place", "It took a year to settle in."],
    ["move abroad", "to go to live in another country", "Many of my friends moved abroad after university."],
    ["roots", "the place or culture where you come from", "My roots are in a small village near Iași."],
    ["belong", "to feel that you are part of a place or group", "I finally feel that I belong here."],
    ["culture shock", "confusion when you experience a new culture", "The food was the biggest culture shock."],
    ["expat", "a person living outside their own country", "There's a big expat community in Lisbon."],
    ["get used to", "to become familiar with something", "I got used to driving on the left."],
    ["hometown", "the town where you were born or grew up", "I visit my hometown every Christmas."],
    ["broaden your horizons", "to learn about new things and ideas", "Travel really broadens your horizons."],
  ],
  reading: { title: "Two suitcases", text: `This is a short story written for this course. The people are imaginary.

When Andrei left Romania for London in 2015, he took two suitcases. In the first one were clothes, a laptop and a very formal suit for job interviews. In the second one, his mother had packed food: homemade zacuscă, a jar of honey from his uncle, and enough biscuits for a month.

His first job was in a bank's IT department. The work was fine; the rest was difficult. He didn't understand the jokes in meetings. People said "We must have a coffee sometime!" and then never had a coffee. He ate the last jar of zacuscă very slowly. He was homesick.

At the same time, in Warsaw, a colleague's sister, Ola, was moving the other way – from a small town near the Baltic Sea to the capital. Same country, same language, but she also felt like a stranger. "In my hometown everybody knew me," she says. "In Warsaw I was just another person on the metro."

Both of them slowly settled in. Andrei joined a running club and learned that British people often say the opposite of what they mean. Ola found a favourite café and a group of friends who had also moved from other towns.

Ten years later, Andrei goes "home" to Romania every summer. But after two weeks, he starts to miss "home" in London – his street, his friends, his running routes. When people ask him where he is from, he doesn't know what to say.

"I used to think home was one place," he says. "Now I think it's the people you love, plus the places where you became who you are. I have two suitcases – and two homes."` },
  video: {
    url: "https://www.ted.com/talks/pico_iyer_where_is_home",
    title: "Pico Iyer, Where is home? (TED, 14 min)",
    trueFalse: [
      ["Pico Iyer has lived in several different countries.", "T"],
      ["He says very few people today live outside their own country.", "F"],
      ["He says home may have more to do with the soul than with the soil.", "T"],
      ["He says travel is only about seeing new places, not about yourself.", "F"],
      ["He talks about the value of standing still and staying in one place.", "T"],
    ],
    discussion: [
      "Pico says home is where you become yourself. Where is that place for you?",
      "Is it easier to feel 'at home' today than 50 years ago? Why?",
      "Would you like to live abroad for a few years? Where, and why?",
    ],
  },
  speaking: [
    "Debate: 'Everyone should live in another country for at least one year.'",
    "Argue the opposite: defend the idea that travel is overrated and staying home is better.",
    "Tell your own story: your first trip abroad, or your first week in a new city. What surprised you?",
    "Guide for a foreigner: a colleague from another country is moving to your town. Tell them five things they need to know (food, people, prices, transport, one secret place).",
  ],
  phrases: [
    ["Home is where the heart is.", "home is where the people you love are", "I live in Berlin, but home is where the heart is."],
    ["to feel at home", "to feel relaxed and comfortable", "Make yourself at home!"],
    ["a fish out of water", "a person in an unfamiliar situation", "At my first board meeting I felt like a fish out of water."],
    ["to catch the travel bug", "to start to love travelling", "She caught the travel bug in Asia."],
    ["When in Rome, do as the Romans do.", "follow local customs", "They eat late in Spain – when in Rome…"],
  ],
  wrapup: "In 60 seconds: complete this sentence and explain it: 'For me, home is…'",
  shortTask: {
    instructions: "Complete the sentences with: homesick, settle in, move abroad, roots, belong, culture shock, expat, get used to, hometown, broaden your horizons.",
    questions: [
      "I was very ___ during my first Christmas away from my family.",
      "It took me six months to ___ in Amsterdam.",
      "My ___ is a small town in the mountains.",
      "Travelling helps you ___.",
      "Many young doctors ___ to earn more.",
      "I can't ___ the weather here – it rains every day!",
      "She's an ___ who has lived in four countries.",
      "Even after 20 years, I feel my ___ are in Poland.",
      "When I arrived in Japan, I had a real ___.",
      "I want to feel I ___ to this team.",
    ],
  },
  longTask: {
    instructions: "Imagine a friend from abroad is coming to visit your city for a weekend. Plan their visit. Then answer and write.",
    questions: [
      "Why were Andrei and Ola both 'strangers', even though their situations were different?",
      "What does Andrei think home is at the end of the story?",
    ],
    writing: "Write an email to your friend with a weekend plan: where to go, what to eat, what to avoid, and one tradition they should know about.",
    minWords: 180,
  },
  speakingTask: { questions: [
    "Describe your hometown to someone who has never been there.",
    "Tell me about a trip that changed the way you think.",
    "If you could live in any country for one year, where would you go and why?",
  ] },
},
/* ---------------------------------------------------------------- 12 */
{
  title: "Moving more at work",
  topic: "Health · workplace habits",
  warmup: [
    "How many hours a day do you sit? Count work, car, sofa…",
    "How do you get to work? Could you walk or cycle?",
    "Have you ever had a meeting while walking?",
    "What sport or activity did you love as a child?",
  ],
  vocab: [
    ["sedentary", "involving a lot of sitting and little movement", "Office work is very sedentary."],
    ["posture", "the way you hold your body", "Bad posture gave me back pain."],
    ["stretch", "to make your body longer to relax muscles", "I stretch for five minutes every hour."],
    ["standing desk", "a high desk you can work at standing up", "We got standing desks last year."],
    ["get some fresh air", "to go outside", "Let's get some fresh air at lunch."],
    ["walking meeting", "a meeting held while walking", "Our one-to-ones are walking meetings now."],
    ["step count", "the number of steps you take", "My step count was only 3,000 yesterday."],
    ["back pain", "pain in the back", "Many office workers suffer from back pain."],
    ["energy", "the power to be active", "A short walk gives me more energy than coffee."],
    ["get into shape", "to become fit", "I want to get into shape before summer."],
  ],
  reading: { title: "The walking meeting", text: `Steve Jobs, the co-founder of Apple, was well known for holding important conversations while walking. Mark Zuckerberg of Facebook has been described doing the same. Today, in offices from Warsaw to Bucharest, more and more managers are trying it: the walking meeting.

The reason is simple. Many office workers sit for most of the day – at the desk, in meetings, in the car, and then on the sofa in the evening. Health organisations warn that long periods of sitting are linked to back pain, weight gain and heart problems. The World Health Organization recommends that adults do at least 150 minutes of moderate activity each week – about 20 minutes a day – and also reduce the time they spend sitting.

Walking meetings can help, and not only for health. A study at Stanford University found that people came up with more creative ideas while walking than while sitting. Walking side by side also changes the conversation. You are not looking at each other across a table, so difficult topics can feel easier to talk about. Many managers say employees are more open on a walk.

Of course, a walking meeting is not right for every situation. It's not good for presentations, for detailed numbers, or for meetings with more than three or four people. And it is hard in heavy rain or in a city with no parks.

So companies try other small changes too: standing desks, "stand-up" meetings that must finish in 15 minutes, printers and coffee machines placed far from desks, and stairs instead of lifts. The idea is not to turn employees into athletes. It is to stop the body from staying in one position for nine hours. As one manager says, "the best posture is your next posture."` },
  video: {
    url: "https://www.ted.com/talks/nilofer_merchant_got_a_meeting_take_a_walk",
    title: "Nilofer Merchant, Got a meeting? Take a walk (TED, 3 min)",
    trueFalse: [
      ["Nilofer Merchant says we sit too much.", "T"],
      ["She compares sitting to smoking.", "T"],
      ["She says walking meetings make it harder to think creatively.", "F"],
      ["She now has many of her meetings while walking.", "T"],
      ["She says you should never walk and talk at the same time.", "F"],
    ],
    discussion: [
      "Nilofer's talk is very short. What is her main message in one sentence?",
      "Which meetings in your job could be walking meetings?",
      "What stops people from moving more at work?",
    ],
  },
  speaking: [
    "Debate: 'Companies should pay employees to exercise – for example, a bonus for 8,000 steps a day.'",
    "Argue the opposite: defend the idea that sitting meetings are better than walking meetings.",
    "Tell your own story: a time you started (or stopped) a sport or exercise. What happened?",
    "Plan it with your teacher: your company has 20,000 złoty / 20,000 lei to make the office healthier. Agree on how to spend it and present your plan.",
  ],
  phrases: [
    ["to stretch your legs", "to go for a short walk after sitting", "Let's stretch our legs before the next session."],
    ["to clear your head", "to stop feeling confused or stressed", "I go for a walk to clear my head."],
    ["to be a couch potato", "to watch a lot of TV and not exercise", "In winter I become a couch potato."],
    ["Shall we walk and talk?", "a suggestion to talk while walking", "I have 20 minutes. Shall we walk and talk?"],
    ["to take the stairs", "to use the stairs, not the lift", "I always take the stairs to the fourth floor."],
  ],
  wrapup: "In 60 seconds: look back at all 12 classes. Which topic changed something in your life, and what will you keep doing?",
  shortTask: {
    instructions: "Complete the sentences with: sedentary, posture, stretch, standing desk, fresh air, walking meeting, step count, back pain, energy, get into shape.",
    questions: [
      "Sitting badly can give you ___.",
      "My ___ today is 9,500 – great!",
      "I have more ___ after a short walk.",
      "Let's open the window and get some ___.",
      "Drivers and office workers have ___ jobs.",
      "I bought a ___ for my home office.",
      "Sit up straight – your ___ is terrible!",
      "We had a ___ in the park instead of the meeting room.",
      "Remember to ___ your arms and back every hour.",
      "I want to ___ for the 10 km run in June.",
    ],
  },
  longTask: {
    instructions: "This week, try at least one walking meeting or walking phone call (with a colleague, friend or family member). Count your steps for three days. Then answer and write.",
    questions: [
      "What does the World Health Organization recommend?",
      "When is a walking meeting NOT a good idea, according to the reading?",
    ],
    writing: "Write a message to your team suggesting 'walking Wednesdays' or another healthy change. Explain the benefits and answer one possible objection.",
    minWords: 170,
  },
  speakingTask: { questions: [
    "Describe how active you are in a normal week.",
    "Tell me about your walking meeting or walking call this week. How was it?",
    "Looking back at the course, which class was most useful for you and why?",
  ] },
},
];
