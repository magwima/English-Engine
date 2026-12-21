/* Practice for Ożóg Adrian — B1; wants fluency and new vocabulary. Builds on his classes and homework:
   past continuous and past perfect, used to, indirect questions, defining relative clauses, job interviews, his job and team, decisions. */
export const studentId = "bPYTqEmra30fIUXg";
export const items = [
{
  id: "pr-adrian-g1", kind: "grammar", title: "Past continuous and past perfect",
  intro: "What was happening, and what had happened before — for clear stories.",
  content: { items: [
    { q: "I ___ my emails when the fire alarm started.", options: ["checked", "was checking", "had checked"], answer: 1, why: "An action in progress (was checking) interrupted by another (started)." },
    { q: "When I arrived at the meeting, it ___ already ___.", options: ["has / started", "had / started", "was / starting"], answer: 1, why: "It started before I arrived: past perfect (had started)." },
    { q: "While we ___ (wait) for the train, it started to snow.", answer: ["were waiting"], why: "while + past continuous for the longer action." },
    { q: "She was tired because she ___ (not / sleep) well.", answer: ["hadn't slept", "had not slept"], why: "The reason, earlier than 'was tired': past perfect." },
    { q: "What ___ you ___ at 8 o'clock last night?", options: ["did / do", "were / doing", "had / done"], answer: 1, why: "In progress at a specific past time: past continuous." },
    { q: "I ___ never ___ a presentation in English before last month.", options: ["have / given", "had / given", "was / giving"], answer: 1, why: "Experience before a point in the past: had never given." },
    { q: "The phone rang while I ___ (drive).", answer: ["was driving"], why: "Longer action in progress: past continuous." },
    { q: "After we ___ (finish) the project, we went for a pizza.", answer: ["had finished", "finished"], why: "After + past perfect shows the order clearly (had finished). With 'after', the past simple is also correct." },
  ] },
},
{
  id: "pr-adrian-g2", kind: "grammar", title: "used to, would and be used to",
  intro: "Talking about how life was before — and what feels normal now.",
  content: { items: [
    { q: "I ___ play football every weekend when I was a teenager.", options: ["used to", "use to", "am used to"], answer: 0, why: "Past habits that stopped: used to + verb." },
    { q: "___ you use to live in Rzeszów?", options: ["Did", "Were", "Do"], answer: 0, why: "Questions: Did you use to…? (no -d in 'use' after 'did')." },
    { q: "I didn't ___ like coffee, but now I love it.", options: ["used to", "use to"], answer: 1, why: "Negatives: didn't use to (no -d)." },
    { q: "I'm ___ getting up early — I've done it for years.", options: ["used to", "use to", "using to"], answer: 0, why: "be used to + -ing = it's normal for me now." },
    { q: "When I started this job, I wasn't used to ___ (speak) English every day.", answer: ["speaking"], why: "be used to + -ing (the 'to' is a preposition)." },
    { q: "Every summer, my grandfather ___ take us fishing. (a repeated past action)", options: ["would", "was", "is used to"], answer: 0, why: "Repeated past actions (not states): would or used to." },
    { q: "I ___ have long hair. (a past state)", options: ["would", "used to"], answer: 1, why: "For past STATES (have, be, like, live) use used to — not would." },
    { q: "Don't worry, you'll soon get used to ___ (work) with the new system.", answer: ["working"], why: "get used to + -ing = become familiar with something." },
  ] },
},
{
  id: "pr-adrian-g3", kind: "grammar", title: "Polite questions: indirect questions",
  intro: "Could you tell me where…? — perfect for interviews, meetings and phone calls.",
  content: { items: [
    { q: "Where is the meeting room? → Could you tell me where ___?", options: ["is the meeting room", "the meeting room is"], answer: 1, why: "In indirect questions, the word order is like a statement: the meeting room is." },
    { q: "What time does the interview start? → Do you know what time the interview ___?", options: ["does start", "starts", "start"], answer: 1, why: "No 'do / does / did' in indirect questions: what time the interview starts." },
    { q: "Is the job full-time? → I'd like to know ___ the job is full-time.", options: ["if", "that", "what"], answer: 0, why: "Yes/no questions become if / whether." },
    { q: "When did you start here? → Can I ask when you ___ here?", options: ["did start", "started", "start"], answer: 1, why: "Did disappears; the verb goes into the past: when you started." },
    { q: "How much does it cost? → Could you tell me how much it ___?", answer: ["costs"], why: "how much it costs (statement order, -s for 'it')." },
    { q: "Have they made a decision? → Do you know ___ they have made a decision?", answer: ["if", "whether"], why: "Yes/no question → if or whether." },
    { q: "Why did he leave the company? → I wonder why he ___ the company.", answer: ["left"], why: "Statement word order, past simple: why he left." },
    { q: "Which question is correct?", options: ["Could you tell me where can I park?", "Could you tell me where I can park?"], answer: 1, why: "Statement order after 'Could you tell me': where I can park." },
  ] },
},
{
  id: "pr-adrian-w1", kind: "writing", title: "A polite email asking for a day off",
  intro: "Use indirect questions to sound polite.",
  content: {
    prompt: "You need a day off next Friday for a family event. Write an email to your manager. Ask politely, explain why, and say how your work will be covered.",
    points: ["A polite greeting", "What you want and when", "Why (short — no need for every detail)", "Who will do your work / what you'll finish before", "A polite ending"],
    phrases: ["I was wondering if…", "Would it be possible to…?", "Could you let me know whether…", "I'll make sure that…", "Thank you in advance."],
    min: 90, max: 150,
  },
},
{
  id: "pr-adrian-w2", kind: "writing", title: "A lucky moment",
  intro: "A short story with past continuous and past perfect.",
  content: {
    prompt: "Write about a lucky moment in your life — a chance meeting, a mistake that turned out well, or an unexpected opportunity. (It can be real or invented.)",
    points: ["What you were doing when it happened", "What had happened before", "The lucky moment", "What happened next and how it changed things"],
    phrases: ["I was … when…", "I'd just…", "Suddenly,…", "It turned out that…", "If that hadn't happened,…"],
    min: 120, max: 180,
  },
},
{
  id: "pr-adrian-w3", kind: "writing", title: "Stay or go?",
  intro: "Your opinion, with reasons — like in your class discussion.",
  content: {
    prompt: "A friend has worked in the same company for eight years. They feel bored, but the job is safe and the team is nice. They've had an offer from another company with a higher salary. Should they stay or go? Write your advice.",
    points: ["Your answer: stay or go?", "Two reasons", "One risk of your advice", "A final tip"],
    phrases: ["In my opinion,…", "First of all,…", "Another reason is that…", "However,…", "If I were you,…"],
    min: 120, max: 180,
  },
},
{
  id: "pr-adrian-s1", kind: "speaking", title: "My job and my team",
  intro: "Speak for one or two minutes. Use relative clauses: the person who…, the tool which…",
  content: {
    prompt: "Talk about your job and your team. What do you do, who do you work with, and what makes a good team?",
    points: ["Your job in one or two sentences", "The people in your team (the person who…)", "A normal day", "What makes a good team, in your opinion"],
    phrases: ["I'm in charge of…", "I work with a person who…", "We use a system which…", "What I like most is…", "A good team is one where…"],
    seconds: 105,
  },
},
{
  id: "pr-adrian-s2", kind: "speaking", title: "My life ten years ago",
  intro: "used to, didn't use to, and I'm used to … now.",
  content: {
    prompt: "Compare your life now with your life ten years ago: where you lived, your work or studies, your free time, and one habit you've changed.",
    points: ["Where you used to live", "What you used to do (work / study)", "Free time then and now", "Something you're used to now that was difficult before"],
    phrases: ["Ten years ago, I used to…", "I didn't use to…", "These days,…", "At first it was hard, but now I'm used to…"],
    seconds: 105,
  },
},
{
  id: "pr-adrian-s3", kind: "speaking", title: "The second interview",
  intro: "Answer three interview questions, one after another — like a real second interview.",
  content: {
    prompt: "Imagine you're at a second interview. Answer these three questions: 1) Tell us about a problem you solved at work. 2) Why do you want to change jobs? 3) Do you have any questions for us? (Use an indirect question!)",
    points: ["A problem you solved (past tenses)", "Why you want a change — positive reasons", "A polite indirect question for the interviewer"],
    phrases: ["A good example is when…", "What I'm looking for now is…", "I'd like to know whether…", "Could you tell me how…?"],
    seconds: 150,
  },
},
];
