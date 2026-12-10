/* C1 (Advanced) course, part 2: classes 13–24 for the Psotek Classroom library, written as slides in the text format of
   src/classroom-slides.js (the same style as the teacher's own decks). Same shape as part 1 (c1.mjs): one advanced
   structure used for effect, high-level vocabulary, a two-slide article, exercises with answers after " = ".
   All texts are original; people and companies in the articles are imaginary unless a real one is named.
   Build the SQL with: node content/build-slide-levels.mjs c1-2 c2-2 */

export const level = "C1";
export const part = 2;

// only appended to the C1 syllabus, after the topics that are already there
export const syllabus = {
  topics: [
    ["Working across cultures", "Directness, silence and international teams · comment adverbs and discourse markers (admittedly, arguably, that said)."],
    ["Trust in the digital age", "Reviews, scams and deepfakes · perfect and passive infinitives and gerunds (to have been, being asked)."],
    ["The science of habits", "Routines, willpower and change · habits in the present and past (tend to, will, would, be used to)."],
    ["Money talks", "Attitudes to money, saving and spending · quantifiers (hardly any, the vast majority of, a great deal of)."],
    ["Breaking bad news", "Crisis communication and difficult messages · cause and effect (owing to, thereby, hence, consequently)."],
    ["Fail fast, learn faster", "Innovation, experiments and failure · advanced narrative tenses (past perfect continuous, was about to)."],
    ["Learning for life", "Adult learning and reskilling · word formation (prefixes and suffixes)."],
    ["Green or greenwashing?", "Sustainability claims and consumer choices · emphasis (emphatic do, so… that, such… that)."],
    ["Office, home or both?", "Hybrid work and the workplace · preparatory it and there (It's no use…, There's no point…)."],
    ["Health, hype and evidence", "Wellness trends and how to judge them · noun phrases and compound adjectives."],
    ["Small talk, big impact", "Networking and building rapport · indirect questions, question tags and softening."],
    ["Looking back, looking ahead", "Reflection and next steps · unreal past (it's time, would rather, as if) · course review."],
  ].map(([title, summary]) => ({ title, summary })),
};

// small fix to the C1 intro so it matches a 24-class course (nothing happens if the teacher has changed these words)
export const introReplace = [["In 12 classes", "In 24 classes"]];

export const classes = [
/* ---------------------------------------------------------------- 13 */
{
  title: "Working across cultures",
  topic: "Directness, silence and international teams · comment adverbs and discourse markers",
  slidesText: `=== Working across cultures
style: dark
sub: Admittedly, the meeting was short. That said, nobody actually agreed to anything. How to work with people who say "yes" when they mean "maybe".

=== TODAY | By the end of this class, you can…
1) use comment adverbs (admittedly, arguably, frankly) to show your attitude
2) use discourse markers (that said, by the same token, as it happens) to steer an argument
3) talk precisely about communication styles across cultures
4) explain a cultural misunderstanding without stereotyping

=== WARM-UP | Let's talk
- Is your culture direct or indirect when someone has made a mistake?
- What does silence in a meeting mean where you work?
- Have you ever misunderstood a colleague from another country? What happened?

=== NEW WORDS · 1 OF 2 | Communication styles
| Expression | Meaning | Example
|---|
| beat about the bush | avoid saying something directly | Stop beating about the bush and tell me the price.
| read between the lines | understand what is meant but not said | Reading between the lines, the client isn't happy.
| lost in translation | misunderstood because of language or culture | The joke got lost in translation.
| a faux pas | an embarrassing social mistake | Calling him by his first name was a real faux pas.
| tread carefully | act with great care | Tread carefully — the topic is sensitive here.
| save face | avoid looking foolish in front of others | We gave him a way to save face.
| blunt | very direct, sometimes rude | Her feedback was blunt but useful.
| a sweeping generalisation | a statement that is too broad to be true | "All Germans are punctual" is a sweeping generalisation.

=== NEW WORDS · 2 OF 2 | Teams and differences
| Expression | Example
|---|
| bridge the gap | A good manager can bridge the gap between the two offices.
| common ground | We found common ground in our love of football.
| a clash of styles | It wasn't a conflict of values, just a clash of styles.
| hierarchical / flat | In a flat structure, anyone can challenge the boss.
| take something the wrong way | Don't take this the wrong way, but your slides are too long.
| be on the same page | Before we start, let's make sure we're on the same page.

=== EXERCISE 1 | Choose the expression
? Choose the best expression.
1. He kept [beating about the bush/treading carefully] instead of telling us the project was cancelled. = beating about the bush
2. Wearing shoes inside her parents' house was a real [faux pas/common ground]. = faux pas
3. The pun was funny in Polish, but it got [lost in translation/on the same page]. = lost in translation
4. We let the supplier [save face/bridge the gap] by calling it a "delay" rather than a failure. = save face
5. "Everyone from the south is lazy" is a [sweeping generalisation/clash of styles]. = sweeping generalisation
6. Please don't [take this the wrong way/read between the lines], but I think we need a different approach. = take this the wrong way

=== GRAMMAR · COMMENT ADVERBS AND DISCOURSE MARKERS | Steer your argument
| Function | Examples | In a sentence
|---|
| your attitude | admittedly, frankly, arguably, understandably, surprisingly | Admittedly, the deadline was tight.
| contrast or limit | that said, even so, mind you, all the same | The plan is risky. That said, it's our best option.
| add a similar point | by the same token, likewise, equally | By the same token, we should listen to junior staff.
| surprising fact | as it happens, as a matter of fact, in fact | As it happens, I've worked in Seoul myself.
| summing up | all in all, in short, on balance | On balance, the merger was a success.
> Position: usually at the start, followed by a comma. Arguably can also go mid-sentence: It is arguably the best team we've had.
> Admittedly = I accept this point against my argument. Arguably = I think you could reasonably claim this.

=== EXERCISE 2 | Choose the marker
? Choose the best word or phrase.
1. [Admittedly/Likewise], I didn't read the whole report — but I read enough to see the problem. = Admittedly
2. The Tokyo team is slower to decide. [That said/As it happens], once they decide, they deliver. = That said
3. Managers should explain their decisions. [By the same token/Frankly], staff should ask when they don't understand. = By the same token
4. "Have you ever been to Brazil?" "[As it happens/All in all], I lived there for two years." = As it happens
5. It is [arguably/admittedly] the most diverse team in the company — though some would disagree. = arguably
6. There were problems, but [on balance/mind you] the project was a success. = on balance

=== READING · 1 OF 2 | When yes means maybe
> Marta, a project manager in Warsaw, thought the call with her colleagues in Osaka had gone perfectly. She had presented the new timeline, asked whether everyone agreed, and heard a chorus of "yes". Two weeks later, nothing had moved. "I was furious," she admits. "Frankly, I felt they had lied to me."
> They hadn't. As it happens, in many high-context cultures, "yes" in a meeting can mean "I hear you" rather than "I agree". Disagreeing openly — especially with a manager, and especially in front of others — risks making someone lose face. The real discussion, Marta later learnt, had taken place afterwards, in a smaller meeting she wasn't invited to.
> Researchers who map communication styles often place countries on a scale from low-context (meaning is in the words) to high-context (meaning is in the situation, the relationship and what is left unsaid). The Netherlands and Germany usually sit at one end; Japan and Korea at the other. Poland, arguably, sits somewhere in the middle.

=== READING · 2 OF 2 | When yes means maybe
> Admittedly, scales like this have their critics. They can turn into sweeping generalisations, and any individual may be far more direct — or far more diplomatic — than their passport suggests. A young engineer in Seoul who has worked for an American start-up for five years may be blunter than her Dutch manager. That said, the scale gives teams a shared vocabulary for something that otherwise feels personal.
> Marta now does three things differently. She asks open questions ("What might stop us from meeting this date?") instead of yes/no ones. She sends a written summary after every call and invites comments by email, where people feel safer raising doubts. And she checks in one-to-one with the most senior person in the other office before big decisions. "All in all," she says, "I've stopped asking 'Do you agree?' The answer to that question tells you almost nothing."

=== READING · CHECK | True, false or not given?
? Read the article. Choose the right answer.
1. Marta believed at first that her colleagues had been dishonest. [True/False/Not given] = True
2. The Osaka team never discussed the timeline at all. [True/False/Not given] = False
3. In low-context cultures, more of the meaning is in the actual words. [True/False/Not given] = True
4. The writer says Poland is clearly a high-context culture. [True/False/Not given] = False
5. The engineer in Seoul is more direct than her Dutch manager. [True/False/Not given] = Not given
6. Marta now sends a written summary after calls. [True/False/Not given] = True

=== READING · DISCUSS | Your answers
? Answer in your own words. Then compare with the model answer.
1. Why did "yes" not mean agreement in Marta's meeting? = In that context "yes" signalled "I have heard you"; open disagreement with a manager in front of others would cause loss of face, so real objections were discussed later in private.
2. What is the main criticism of culture scales, according to the writer? = They can become sweeping generalisations; individuals often differ a lot from the typical style of their country.
3. Why does a written summary help? = People can raise doubts privately and in writing, which feels safer than disagreeing openly in a meeting.
4. Which of Marta's three changes would be most useful in your team? = Open answer: for example, open questions, because they make it easier to mention problems without saying "no" directly.

=== EXERCISE 3 | Rewrite with a marker
? Complete the second sentence with one comment adverb or discourse marker so it means the same.
1. I accept that the price is high, but the quality is excellent. — ___, the price is high, but the quality is excellent. = Admittedly
2. To be honest, I think the plan is unrealistic. — ___, I think the plan is unrealistic. = Frankly / Honestly
3. The office was noisy. However, the team was productive. — The office was noisy. ___, the team was productive. = That said / Even so / All the same
4. It's possible to claim that this is our best product. — This is ___ our best product. = arguably
5. Coincidentally, I know the CEO personally. — ___, I know the CEO personally. = As it happens / As a matter of fact

=== SPEAKING · ROLE-PLAY | Bridge the gap
Your teacher is a very direct manager; you come from a very indirect culture.
- The manager asks for honest feedback on a new plan. You have serious doubts.
- Repeat the conversation, but this time the manager uses open questions and softeners.
- Discuss: what changed? Use admittedly, that said and on balance.

=== SPEAKING · DEBATE AND STORIES | Over to you
- Debate: "Culture maps do more harm than good." Choose a side; your teacher takes the other side.
- Argue the opposite: if you prefer directness, defend indirect communication — and vice versa.
- Tell your own story: a time something got lost in translation at work.

=== WRAP-UP | 60 seconds
In 60 seconds: give one piece of advice to a foreign colleague joining your team. Use at least two discourse markers.`,
  shortTask: { instructions: "Complete each sentence with a comment adverb, discourse marker or expression from the class.",
    questions: ["___, I didn't prepare as well as I should have. (I accept this)", "The deadline is tough. ___, I think we can make it. (contrast)", "Calling the client by his nickname was a real ___.", "Stop beating about the ___ and tell me what happened.", "We let him save ___ by announcing it as his decision.", "It is ___ the best restaurant in town — though some disagree.", "Before the launch, let's make sure we're all on the same ___.", "\"All Italians love opera\" is a sweeping ___."],
    answers: ["Admittedly", "That said / Even so / All the same", "faux pas", "bush", "face", "arguably", "page", "generalisation"] },
  longTask: { instructions: "Use at least five comment adverbs or discourse markers and five expressions from the class.", writing: "Write a short guide (an email to a new colleague) called \"How we communicate here\". Explain how your team gives feedback, disagrees and makes decisions, and give advice for someone from a different culture.", minWords: 220 },
  speakingTask: { questions: ["Describe a cultural misunderstanding you have experienced or heard about. What really happened?", "Is your own communication style direct or indirect? Give examples, and use admittedly and that said."] },
},
/* ---------------------------------------------------------------- 14 */
{
  title: "Trust in the digital age",
  topic: "Reviews, scams and deepfakes · perfect and passive infinitives and gerunds",
  slidesText: `=== Trust in the digital age
style: dark
sub: The video appears to have been edited. I hate being lied to. Fake reviews, clever scams and what trust means online.

=== TODAY | By the end of this class, you can…
1) use perfect and passive infinitives (to have done, to be done, to have been done)
2) use passive and perfect gerunds (being asked, having seen)
3) talk precisely about online fraud, fake content and verification
4) evaluate how much to trust a source

=== WARM-UP | Let's talk
- Do you trust online reviews when you book a hotel or buy something?
- Have you, or someone you know, ever received a scam message?
- How do you check whether a video or a photo is real?

=== NEW WORDS · 1 OF 2 | Fraud and fakes
| Expression | Meaning | Example
|---|
| a scam | a dishonest plan to get money | The "prize" email was obviously a scam.
| phishing | fake messages that try to steal passwords | The bank warned us about a new phishing campaign.
| a deepfake | a fake video or audio made with AI | The deepfake of the CEO looked completely real.
| doctored | changed in order to deceive | The photo had clearly been doctored.
| fall for something | be tricked by something | Thousands of people fell for the fake shop.
| impersonate | pretend to be someone else | The caller impersonated a police officer.
| take something with a pinch of salt | not completely believe something | Take five-star reviews with a pinch of salt.
| too good to be true | so good that it is probably false | 90% off designer shoes? Too good to be true.

=== NEW WORDS · 2 OF 2 | Checking and trusting
| Expression | Example
|---|
| verify a source | Journalists must verify every source.
| a red flag | A spelling mistake in the bank's email is a red flag.
| credible / credibility | The study lost all credibility when the funding was revealed.
| cross-check | Always cross-check figures with a second source.
| two-factor authentication | Turn on two-factor authentication for your email.
| gullible | Don't be gullible — nobody gives away free iPhones.

=== EXERCISE 1 | Choose the expression
? Choose the best expression.
1. My grandmother almost [fell for/took with a pinch of salt] a text pretending to be from my brother. = fell for
2. Someone [impersonated/verified] our director and asked the finance team for a transfer. = impersonated
3. A sender address full of random numbers is a [red flag/two-factor authentication]. = red flag
4. The photo had been [doctored/gullible] to make the crowd look bigger. = doctored
5. A flat in the city centre for €200 a month? It sounds [too good to be true/credible]. = too good to be true
6. Before you share that story, [cross-check/fall for] it with a reliable news site. = cross-check

=== GRAMMAR · PERFECT AND PASSIVE FORMS | Infinitives and gerunds
| Form | Infinitive | Gerund
|---|
| simple active | to check | checking
| passive | to be checked | being checked
| perfect | to have checked | having checked
| perfect passive | to have been checked | having been checked
> Perfect = the action happened before: The video seems to have been edited. (= It seems that it was edited.)
> Passive = the subject receives the action: Nobody likes being lied to. · The data needs to be verified.
> Common after: seem, appear, claim, be said, be thought (infinitive) · hate, remember, deny, admit, after, without (gerund).

=== EXERCISE 2 | Choose the form
? Choose the correct form.
1. The account appears [to have been hacked/to hack] last night. = to have been hacked
2. I really hate [being asked/asking] for my password over the phone. = being asked
3. He denied [having sent/to have sent] the email. = having sent
4. The company claims [to have fixed/having fixed] the bug last week. = to have fixed
5. All payments need [to be approved/approving] by two people. = to be approved
6. [Having been warned/Having warned] about the scam, she ignored the message. = Having been warned

=== READING · 1 OF 2 | The call that cost $25 million
> In early 2024, an employee in the Hong Kong office of a multinational firm joined a video call with what appeared to be the company's chief financial officer and several colleagues. The CFO explained that a confidential transaction needed to be made urgently. The employee, having been reassured by the familiar faces and voices, made fifteen transfers worth around $25 million. Every other person on the call is believed to have been a deepfake.
> The case, widely reported at the time, shocked security experts not because the technology was new, but because it seemed to have worked so smoothly. Earlier scams relied on badly written emails and obvious red flags. This one relied on something far more powerful: our instinct to trust people we recognise.
> "We are used to verifying documents," says a fraud investigator quoted in one report. "We are not used to verifying our own boss."

=== READING · 2 OF 2 | The call that cost $25 million
> Fake content is not limited to video. Online reviews are thought to be one of the largest markets for deception: entire businesses exist to write five-star praise for products their authors have never seen. Some platforms now claim to have removed hundreds of millions of fake reviews in a single year — a number that is impressive and alarming at the same time.
> So how should ordinary users protect themselves without becoming paranoid? Experts suggest three habits. First, slow down: almost every scam depends on urgency, so any request to act "right now" deserves a second look. Second, verify through a different channel — if your "boss" asks for money on a video call, phone them on a number you already have. Third, take extreme ratings with a pinch of salt and read the three-star reviews, which tend to be the most honest.
> Being fooled, investigators stress, is not a sign of stupidity. The best scams are designed by professionals to exploit perfectly normal human behaviour.

=== READING · CHECK | True, false or not given?
? Read the article. Choose the right answer.
1. The employee made a single large transfer. [True/False/Not given] = False
2. The other people on the call were probably not real. [True/False/Not given] = True
3. The employee lost their job after the incident. [True/False/Not given] = Not given
4. Experts were surprised mainly because deepfake technology was completely new. [True/False/Not given] = False
5. Experts say urgency is a feature of almost every scam. [True/False/Not given] = True
6. The article says three-star reviews are often the most honest. [True/False/Not given] = True

=== READING · DISCUSS | Your answers
? Answer in your own words. Then compare with the model answer.
1. Why was this scam more dangerous than older email scams? = It used familiar faces and voices, so it exploited our trust in people we know instead of relying on badly written messages with obvious warning signs.
2. Explain the investigator's quote about verifying "our own boss". = We have procedures to check documents, but we automatically trust instructions from our manager, so nobody thinks of checking whether the boss is real.
3. Why is the number of removed reviews "impressive and alarming at the same time"? = It shows platforms are working hard, but it also shows how enormous the problem of fake reviews is.
4. Which of the three habits do you already have? Which would you add? = Open answer: for example, verifying through a different channel, plus turning on two-factor authentication.

=== EXERCISE 3 | Rewrite the sentence
? Complete the second sentence with a perfect or passive infinitive or gerund.
1. It seems that someone stole the data last week. — The data seems ___ last week. = to have been stolen
2. People say that he created the fake account. — He is said ___ the fake account. = to have created
3. I don't like it when people interrupt me. — I don't like ___. = being interrupted
4. After she had checked the link, she clicked it. — ___ the link, she clicked it. = Having checked
5. It appears that the photo was doctored. — The photo appears ___. = to have been doctored

=== SPEAKING · WHAT WOULD YOU DO? | Spot the red flags
Your teacher reads out three messages. Decide: scam or real? Explain your reasoning.
- "Your parcel could not be delivered. Pay €1.99 to reschedule: [link]"
- A video call from your manager asking you to pay a supplier today, keeping it confidential.
- A friend's account messages you: "Is this you in this video?? [link]"

=== SPEAKING · DEBATE AND STORIES | Over to you
- Debate: "Platforms, not users, should be legally responsible for fake content." Choose a side; your teacher takes the other side.
- Argue the opposite: if you trust online reviews, argue that they are useless — and vice versa.
- Tell your own story: a time you or someone you know nearly fell for something.

=== WRAP-UP | 60 seconds
In 60 seconds: give your three best rules for staying safe online. Use at least one perfect or passive form.`,
  shortTask: { instructions: "Complete each sentence with a perfect or passive infinitive or gerund of the verb in brackets, or an expression from the class.",
    questions: ["The files appear ___ by mistake. (delete)", "She hates ___ what to do. (tell)", "He admitted ___ the password with a colleague. (share)", "The CEO is believed ___ the company in 2010. (found)", "Thousands of people fell ___ the fake charity.", "A spelling mistake in an official email is a red ___.", "Take celebrity product reviews with a pinch of ___.", "The caller ___ a bank employee to get her card number."],
    answers: ["to have been deleted", "being told", "having shared / sharing", "to have founded", "for", "flag", "salt", "impersonated"] },
  longTask: { instructions: "Use at least four perfect or passive infinitives or gerunds and five expressions from the class.", writing: "Write a short report for your company: \"How to protect our team from online fraud\". Describe two realistic risks and recommend clear procedures.", minWords: 220 },
  speakingTask: { questions: ["Describe a scam you have heard about. How was it designed to work?", "Should we be worried about deepfakes, or are people exaggerating? Give your opinion with examples."] },
},
/* ---------------------------------------------------------------- 15 */
{
  title: "The science of habits",
  topic: "Routines, willpower and change · habits in the present and past",
  slidesText: `=== The science of habits
style: dark
sub: He will keep checking his phone. We would walk to school every day. I'm finally used to getting up at six. How habits form — and how to talk about them.

=== TODAY | By the end of this class, you can…
1) talk about present habits with tend to, will, keep + -ing and always + continuous
2) talk about past habits with would and used to
3) use be used to and get used to correctly
4) discuss research on how habits are formed and broken

=== WARM-UP | Let's talk
- What is the first thing you do every morning?
- Which habit would you most like to break? Which would you like to build?
- Do you think willpower is something you have or something you can train?

=== NEW WORDS · 1 OF 2 | Habits and willpower
| Expression | Meaning | Example
|---|
| kick a habit | stop a bad habit | It took him three attempts to kick the habit.
| fall into a habit / a routine | start doing something regularly without deciding | I fell into the habit of working late.
| second nature | so familiar you don't think about it | After a month, stretching became second nature.
| a creature of habit | someone who likes routine | I'm a creature of habit — same café every day.
| willpower | the ability to control what you do | Don't rely on willpower alone.
| relapse | return to a bad habit | Most people relapse at least once.
| a cue / a trigger | something that starts a behaviour | Stress is my trigger for snacking.
| on autopilot | without thinking | I drove home on autopilot.

=== NEW WORDS · 2 OF 2 | Changing behaviour
| Expression | Example
|---|
| stick to (a plan) | She stuck to her running plan for a whole year.
| slip back into | It's easy to slip back into old habits on holiday.
| make a conscious effort | I'm making a conscious effort to listen more.
| break the cycle | A short walk can break the cycle of stress and snacking.
| procrastinate | I procrastinate when a task feels too big.
| ingrained | Some habits are so ingrained we don't notice them.

=== EXERCISE 1 | Choose the expression
? Choose the best expression.
1. After twenty years of smoking, he finally [kicked the habit/fell into a routine]. = kicked the habit
2. I'm a real [creature of habit/second nature]: I order the same lunch every day. = creature of habit
3. I wasn't concentrating — I was typing on [autopilot/willpower]. = autopilot
4. For me, boredom is the [trigger/relapse] for scrolling on my phone. = trigger
5. On holiday it's so easy to [slip back into/stick to] old habits. = slip back into
6. After a few months, speaking English in meetings became [second nature/ingrained]. = second nature

=== GRAMMAR · TALKING ABOUT HABITS | Present and past
| Meaning | Present | Past
|---|
| typical behaviour | I tend to work late. · She'll often sit for hours without speaking. | He would often sit for hours without speaking.
| annoying habit | He's always interrupting! · She keeps forgetting her keys. | He was always interrupting. · She kept forgetting.
| past state or habit, not now | – | We used to live in Kraków. · I used to smoke.
| familiar / becoming familiar | I'm used to working nights. · I'm getting used to the new system. | I was used to it. · I got used to it quickly.
> would = past repeated actions only, not states: I used to have a dog. (not: I would have a dog.)
> be / get used to + -ing or noun: I'm used to getting up early. (not: I'm used to get up.)

=== EXERCISE 2 | Choose the form
? Choose the correct form.
1. When I was a child, my grandfather [would/was used to] tell us stories every Sunday. = would
2. I [used to have/would have] long hair when I was at university. = used to have
3. It took me months to [get used to/use to] driving on the left. = get used to
4. My colleague [is always eating/always eats is] crisps during calls — it drives me crazy! = is always eating
5. Our team [tends to/is used to] make decisions too quickly. = tends to
6. I'm not [used to working/used to work] in an open-plan office yet. = used to working

=== READING · 1 OF 2 | Small cues, big changes
> If you want to change a habit, the bad news is that motivation is unreliable. The good news, according to researchers who study behaviour change, is that you probably don't need much of it. Habits, they argue, are not built on willpower but on repetition in a stable context: the same cue, in the same place, followed by the same action.
> One frequently cited study at University College London asked volunteers to adopt a new daily behaviour — drinking water with lunch, say, or running before dinner — and to report how automatic it felt. On average it took around two months before the behaviour felt automatic, but the range was huge: from under three weeks to more than eight months. Missing a single day, interestingly, made little difference to the final result.
> This finding matters, because many people abandon a new routine the first time they slip. "I'd always give up after one bad week," says Tomasz, a software tester from Gdańsk. "I used to think that meant I had no willpower. Actually, it meant I had no system."

=== READING · 2 OF 2 | Small cues, big changes
> Tomasz's system is simple. He attaches each new habit to an existing one — a technique sometimes called "habit stacking". After he makes his morning coffee, he studies English vocabulary for ten minutes. After he closes his laptop, he puts on his running shoes. The coffee and the laptop are the cues; he no longer has to remember or decide.
> Breaking a bad habit works the other way round: make the cue harder to meet. People who keep their phone in another room tend to check it far less, not because they have more self-control but because the trigger is out of sight. Researchers sometimes describe this as "changing the environment rather than changing the person".
> Tomasz is now used to studying every morning. "It's second nature," he says. "Mind you, I still keep checking my phone when I should be working. That one's next."

=== READING · CHECK | True, false or not given?
? Read the article. Choose the right answer.
1. The researchers say strong motivation is the key to building habits. [True/False/Not given] = False
2. In the UCL study, every volunteer needed about two months. [True/False/Not given] = False
3. Missing one day did not seriously damage habit formation. [True/False/Not given] = True
4. Tomasz used to give up after a bad week. [True/False/Not given] = True
5. Tomasz learnt about habit stacking from a book. [True/False/Not given] = Not given
6. Keeping your phone in another room reduces how often you check it. [True/False/Not given] = True

=== READING · DISCUSS | Your answers
? Answer in your own words. Then compare with the model answer.
1. What do the researchers say habits are really built on? = Repetition in a stable context: the same cue, in the same place, followed by the same action, rather than willpower.
2. Why is the finding about missing a day important? = Many people give up completely after one slip; knowing that one missed day doesn't matter helps them continue.
3. Explain "changing the environment rather than changing the person". = Instead of trying to have more self-control, you make the bad habit harder by removing or hiding its trigger.
4. Which habit could you "stack" onto something you already do every day? = Open answer: for example, listening to an English podcast every time I commute.

=== EXERCISE 3 | Rewrite the sentence
? Complete the second sentence so it means the same.
1. It's normal for me to work at weekends now. — I'm ___ at weekends. = used to working
2. In the past I cycled to work, but now I drive. — I ___ to work. = used to cycle
3. He has the annoying habit of interrupting people. — He's always ___ people. = interrupting
4. Usually, we finish meetings late. — We ___ finish meetings late. = tend to
5. Moving to Ireland was strange at first, but slowly it became normal. — Slowly I ___ living in Ireland. = got used to

=== SPEAKING · THEN AND NOW | Compare
Talk about how your habits have changed in the last ten years.
- Something you used to do but don't any more.
- Something your parents or grandparents would always do.
- Something you are still getting used to.

=== SPEAKING · DEBATE AND STORIES | Over to you
- Debate: "Companies should design offices to change employees' habits." Choose a side; your teacher takes the other side.
- Argue the opposite: if you believe in willpower, argue that systems matter more — and vice versa.
- Tell your own story: a habit you kicked (or tried to kick). What worked?

=== WRAP-UP | 60 seconds
In 60 seconds: choose one habit to build this month. Say what the cue will be and how you'll stick to it.`,
  shortTask: { instructions: "Complete each sentence with used to, would, be/get used to, tend to, keep + -ing, or an expression from the class.",
    questions: ["When we were kids, we ___ spend every summer at the lake.", "I ___ have a beard, but I shaved it off.", "I'm slowly getting used to ___ in English all day. (work)", "My neighbour ___ playing loud music at midnight. (annoying)", "People ___ underestimate how long habits take to form.", "After a month, checking my budget became second ___.", "It's hard to kick the ___ of checking emails in bed.", "Stress is a common ___ for unhealthy eating."],
    answers: ["would / used to", "used to", "working", "keeps", "tend to", "nature", "habit", "trigger / cue"] },
  longTask: { instructions: "Use at least five different forms for habits (used to, would, be/get used to, tend to, keep + -ing) and five expressions from the class.", writing: "Write a blog post: \"A habit that changed my life\" (real or imagined). Describe what you used to do, how you changed, and what you are still getting used to.", minWords: 220 },
  speakingTask: { questions: ["Describe a typical day in your childhood. What would you usually do?", "Which habit do you most want to change, and what system will you use?"] },
},
/* ---------------------------------------------------------------- 16 */
{
  title: "Money talks",
  topic: "Attitudes to money, saving and spending · quantifiers",
  slidesText: `=== Money talks
style: dark
sub: Hardly any of us were taught about money at school. The vast majority of us learnt from our parents. Saving, spending and talking openly about money.

=== TODAY | By the end of this class, you can…
1) use advanced quantifiers (hardly any, a great deal of, the vast majority of, few / a few)
2) talk precisely about personal finance, saving and debt
3) discuss attitudes to money in different families and cultures
4) present figures and trends accurately

=== WARM-UP | Let's talk
- Is it normal in your country to ask someone how much they earn?
- Are you a saver or a spender? Who taught you?
- What is the best (or worst) thing you ever spent money on?

=== NEW WORDS · 1 OF 2 | Money and attitudes
| Expression | Meaning | Example
|---|
| make ends meet | have just enough money to live | With two kids and one salary, they struggle to make ends meet.
| live beyond your means | spend more than you earn | Credit cards make it easy to live beyond your means.
| a nest egg | money saved for the future | They built up a nice nest egg for retirement.
| splash out (on) | spend a lot on something you enjoy | We splashed out on a weekend in Lisbon.
| be strapped for cash | have very little money right now | I'm a bit strapped for cash until payday.
| frugal | careful not to waste money | My grandparents were extremely frugal.
| an impulse buy | something bought without planning | The coffee machine was an impulse buy.
| financial literacy | understanding how money works | Financial literacy should be taught at school.

=== NEW WORDS · 2 OF 2 | Saving and borrowing
| Expression | Example
|---|
| set aside | I set aside 10% of my salary every month.
| run up debt | He ran up huge debts on his credit card.
| pay off (a loan) | It took us fifteen years to pay off the mortgage.
| a rainy-day fund | Everyone needs a rainy-day fund for emergencies.
| compound interest | Thanks to compound interest, small savings grow fast.
| the cost of living | The cost of living has risen sharply this year.

=== EXERCISE 1 | Choose the expression
? Choose the best expression.
1. After losing her job, she found it hard to [make ends meet/splash out]. = make ends meet
2. They earn a lot, but they still [live beyond their means/set aside]. = live beyond their means
3. For our anniversary we [splashed out/paid off] on a really expensive dinner. = splashed out
4. Sorry, I can't come — I'm a bit [strapped for cash/frugal] this month. = strapped for cash
5. Everyone should keep a [rainy-day fund/impulse buy] for unexpected repairs. = rainy-day fund
6. The longer you save, the more you benefit from [compound interest/the cost of living]. = compound interest

=== GRAMMAR · QUANTIFIERS | How much? How many?
| Meaning | Countable | Uncountable
|---|
| almost none | hardly any / very few people | hardly any / very little money
| a small number (positive) | a few people | a little money
| a small number (negative) | few people | little money
| a large amount | a large number of / numerous people | a great deal of / a considerable amount of money
| most | the vast majority of / most people | most of the money
| every one, separately | each / every person | –
> few / little = not enough (negative): Few people understand pensions. · a few / a little = some (positive): A few people asked questions.
> Of + the / my / these: most people (in general) but most of the people in my team.

=== EXERCISE 2 | Choose the quantifier
? Choose the correct quantifier.
1. [Few/A few] people really understand how pensions work — it's a big problem. = Few
2. I have [a little/little] money left, so let's get a coffee. = a little
3. The project cost [a great deal of/a large number of] money. = a great deal of
4. [The vast majority of/Most of] people in the survey said they had no savings. = The vast majority of
5. There's [hardly any/hardly no] milk left. = hardly any
6. [Most of/Most] the money we raised went to the hospital. = Most of

=== READING · 1 OF 2 | The money silence
> Ask a group of adults what they earn and you will probably be met with awkward laughter. In many countries money is one of the last taboos: we will discuss our health, our relationships and our politics, but hardly any of us will tell a friend our salary.
> Surveys of financial literacy regularly produce uncomfortable results. In many countries, only a minority of adults can correctly answer a few basic questions about interest, inflation and risk. Few people, it seems, understand how a small difference in interest rates can add up to a great deal of money over thirty years.
> Where do we learn about money, then? The vast majority of us, researchers suggest, learn from our parents — often without anyone saying a word. Children notice whether their parents argue about bills, whether money is discussed or hidden, whether a new car is celebrated or criticised. By the age of seven, some psychologists argue, many of our basic money habits are already in place.

=== READING · 2 OF 2 | The money silence
> Ola, a teacher from Lublin, grew up in a frugal household. "Money was never mentioned," she says. "There was just a feeling that there was never enough." As an adult she earned a good salary but found it almost impossible to spend on herself; every purchase felt like a mistake. Her partner, on the other hand, came from a family that splashed out on holidays and worried later.
> Their solution was surprisingly simple: a monthly "money date". Once a month they sit down with a coffee, look at their spending and decide on a few shared goals. "The first few times were tense," Ola admits. "Now it's one of the few conversations where we really plan our future together."
> Some employers are now trying something similar. A number of companies publish salary bands for every role, arguing that transparency reduces pay gaps and builds trust. Critics say it can also create resentment. What both sides agree on is that silence rarely helps: it is very difficult to make good decisions about something nobody is allowed to talk about.

=== READING · CHECK | True, false or not given?
? Read the article. Choose the right answer.
1. According to the article, most people happily share their salary with friends. [True/False/Not given] = False
2. Many adults cannot answer basic questions about interest and inflation. [True/False/Not given] = True
3. Some psychologists believe money habits form in early childhood. [True/False/Not given] = True
4. Ola's parents often argued about money. [True/False/Not given] = Not given
5. Ola's partner grew up in a family that spent freely. [True/False/Not given] = True
6. Everyone agrees that publishing salary bands has only benefits. [True/False/Not given] = False

=== READING · DISCUSS | Your answers
? Answer in your own words. Then compare with the model answer.
1. How do children learn about money "without anyone saying a word"? = By watching their parents: how they react to bills, whether they discuss or hide money, and how they talk about purchases.
2. Why did Ola find it hard to spend money on herself? = She grew up in a frugal home where there always seemed to be not enough money, so spending felt wrong.
3. What are the arguments for and against publishing salary bands? = For: it reduces pay gaps and builds trust. Against: it can create resentment between colleagues.
4. Would a "money date" work in your household or team? Why (not)? = Open answer: for example, yes, because a regular, planned talk makes the topic less emotional.

=== EXERCISE 3 | Rewrite with a quantifier
? Complete the second sentence with a quantifier so it means the same.
1. Almost nobody in my class saves money. — ___ people in my class save money. = Hardly any / Very few
2. Most people in the survey were under thirty. — The vast ___ of people in the survey were under thirty. = majority
3. The renovation cost a lot of money. — The renovation cost a great ___ of money. = deal
4. There is not much time left, but there is some. — There is ___ time left. = a little
5. Not many people understand compound interest. — ___ people understand compound interest. = Few / Very few

=== SPEAKING · YOUR FIGURES | Present the data
Look at these invented survey results and present them using quantifiers.
- 82% have no rainy-day fund · 9% talk about salaries with friends · 3% read their pension statements.
- What surprises you? What might the figures be in your country?
- Which result would you most like to change, and how?

=== SPEAKING · DEBATE AND STORIES | Over to you
- Debate: "All companies should publish everyone's salary." Choose a side; your teacher takes the other side.
- Argue the opposite: if you're a saver, defend spending — and vice versa.
- Tell your own story: the best or worst financial decision you've ever made.

=== WRAP-UP | 60 seconds
In 60 seconds: give one piece of money advice to your 18-year-old self. Use at least two quantifiers.`,
  shortTask: { instructions: "Complete each sentence with a quantifier or an expression from the class.",
    questions: ["___ people understand how pensions work. (= not many, negative)", "I've got ___ money left — enough for a sandwich. (positive)", "The vast ___ of our customers pay by card.", "There's hardly ___ coffee left — can you buy some?", "With rent so high, it's hard to make ends ___.", "We splashed ___ on a new sofa.", "I'm a bit strapped for ___ until the end of the month.", "Credit cards make it easy to live beyond your ___."],
    answers: ["Few / Very few", "a little", "majority", "any", "meet", "out", "cash", "means"] },
  longTask: { instructions: "Use at least five different quantifiers and five expressions from the class.", writing: "Write an opinion piece: \"Financial literacy should be a compulsory school subject.\" Agree or disagree, with examples from your own experience.", minWords: 220 },
  speakingTask: { questions: ["How did your family talk (or not talk) about money when you were a child?", "Should salaries be secret? Give your opinion with reasons."] },
},
/* ---------------------------------------------------------------- 17 */
{
  title: "Breaking bad news",
  topic: "Crisis communication and difficult messages · cause and effect",
  slidesText: `=== Breaking bad news
style: dark
sub: Owing to a technical fault, the launch has been postponed, thereby giving us time to fix it. How to deliver bad news clearly, honestly and humanely.

=== TODAY | By the end of this class, you can…
1) link causes and effects with owing to, due to, as a result of, thereby, hence, consequently
2) use the language of apology and responsibility
3) structure a difficult message for a client, team or the public
4) analyse what makes a crisis statement work (or fail)

=== WARM-UP | Let's talk
- Have you ever had to tell a client or your boss something they didn't want to hear?
- Do you prefer to receive bad news quickly and directly, or gently?
- Can you remember a company apology that made things worse?

=== NEW WORDS · 1 OF 2 | Bad news and responsibility
| Expression | Meaning | Example
|---|
| break the news (to) | tell someone bad news | I had to break the news to the team on Monday.
| sugar-coat | make bad news seem less bad | Don't sugar-coat it — just tell me.
| own up (to) | admit something you did wrong | He owned up to the mistake immediately.
| take full responsibility | accept that something is your fault | The CEO took full responsibility for the outage.
| damage control | actions to limit the harm | The press office went into damage control.
| a backlash | a strong negative reaction | The price rise caused a huge backlash.
| shift the blame | make others seem responsible | Don't shift the blame onto the supplier.
| a non-apology | words that sound like an apology but aren't | "We're sorry if you were offended" is a classic non-apology.

=== NEW WORDS · 2 OF 2 | Crisis communication
| Expression | Example
|---|
| a statement / a press release | The company issued a short statement at 9 a.m.
| be transparent about | We need to be transparent about what went wrong.
| restore trust | It will take months to restore trust.
| mitigate (the impact) | We're working to mitigate the impact on customers.
| a lessons-learnt review | We'll hold a lessons-learnt review next week.
| come clean (about) | They finally came clean about the data leak.

=== EXERCISE 1 | Choose the expression
? Choose the best expression.
1. Please don't [sugar-coat/own up] it. How bad is the situation? = sugar-coat
2. The manager [owned up to/shifted the blame onto] his mistake straight away, and the team respected him for it. = owned up to
3. "We apologise if anyone felt upset" is a typical [non-apology/backlash]. = non-apology
4. After the leak, the company spent weeks on [damage control/a press release]. = damage control
5. The new logo caused such a [backlash/statement] that they changed it back. = backlash
6. They waited three days before [coming clean/restoring trust] about the problem. = coming clean

=== GRAMMAR · CAUSE AND EFFECT | Formal linkers
| Linker | Followed by | Example
|---|
| owing to / due to / as a result of / because of | a noun or -ing | Owing to a technical fault, the flight was cancelled.
| as / since / because | a clause | Since the data was incomplete, we delayed the report.
| consequently / as a result / hence / therefore | a new sentence or clause (effect) | The server failed. Consequently, orders were lost.
| hence | a noun (formal, short) | The roads were icy, hence the delay.
| thereby | -ing (the result of the same action) | We cut prices, thereby attracting new customers.
> Due to is best after be: The delay was due to a strike. Owing to is better at the start of a sentence.
> Hence + noun has no verb: Sales fell — hence the job cuts.

=== EXERCISE 2 | Choose the linker
? Choose the correct linker.
1. [Owing to/Consequently] heavy snow, the office will be closed today. = Owing to
2. The system crashed. [Consequently/Due to], thousands of payments were delayed. = Consequently
3. The delay was [due to/hence] a problem with our supplier. = due to
4. We automated the process, [thereby/hence] saving 200 hours a year. = thereby
5. The CEO resigned last week — [hence/thereby] the new strategy. = hence
6. [Since/Owing to] the client hasn't paid, we can't start the next phase. = Since

=== READING · 1 OF 2 | Three rules for sorry
> At 6:40 on a Friday morning, the booking system of a mid-sized airline stopped working. By 8 a.m. thousands of passengers were stuck at airports, angry posts were appearing every few seconds, and the company had said nothing at all. When a statement finally appeared at lunchtime, it explained that the problem was "due to an unforeseen technical incident beyond our control" and thanked customers "for their patience".
> The backlash was immediate. Passengers had not been patient; they had been furious, and the statement seemed to say that nothing was anyone's fault. By Monday, the story was less about a technical failure than about a failure to communicate.
> Crisis communication specialists say the airline broke all three of their basic rules. Speak early, even if you don't have all the answers. Take responsibility in plain words. And explain what you are doing about it, thereby giving people something to hold on to.

=== READING · 2 OF 2 | Three rules for sorry
> Compare this with a much-discussed example from the food industry. When a fast-food chain in the UK ran out of chicken in 2018, owing to delivery problems with a new logistics partner, hundreds of restaurants had to close. Instead of a formal statement, the company published a newspaper advert with its own initials rearranged into a rude word and a short, direct apology. Many marketers still describe it as a model of damage control: it was honest, human, and slightly funny, hence the enormous amount of positive attention it received.
> Humour, of course, is risky and rarely appropriate when people have been hurt. But the principle behind it applies to any difficult message, including one you might give to a single client or your own team. Don't hide behind passive phrases such as "mistakes were made". Say what happened, say sorry without conditions, and say what happens next. Consequently, people may still be disappointed — but they are far more likely to trust you again.

=== READING · CHECK | True, false or not given?
? Read the article. Choose the right answer.
1. The airline published a statement within an hour. [True/False/Not given] = False
2. Passengers felt the statement avoided responsibility. [True/False/Not given] = True
3. The airline's CEO later resigned. [True/False/Not given] = Not given
4. The chicken shortage was caused by delivery problems. [True/False/Not given] = True
5. The writer recommends using humour in every crisis. [True/False/Not given] = False
6. The writer criticises phrases like "mistakes were made". [True/False/Not given] = True

=== READING · DISCUSS | Your answers
? Answer in your own words. Then compare with the model answer.
1. Why did the story become "less about a technical failure than about a failure to communicate"? = The airline was silent for hours and then gave a statement that blamed nobody and ignored passengers' anger, which upset people more than the original problem.
2. What are the three basic rules of crisis communication? = Speak early, take responsibility in plain words, and explain what you are doing to fix the problem.
3. Why is "mistakes were made" a bad phrase? = It is passive and hides who made the mistakes, so it sounds like avoiding responsibility.
4. Think of a recent public apology. Did it follow the three rules? = Open answer: for example, it spoke early and explained the next steps, but it didn't take clear responsibility.

=== EXERCISE 3 | Rewrite with a linker
? Complete the second sentence with one linker so it means the same.
1. The meeting was cancelled because the director was ill. — The meeting was cancelled ___ the director's illness. = owing to / due to / because of
2. We reduced waste, and this cut our costs. — We reduced waste, ___ cutting our costs. = thereby
3. The trains were on strike, so many people worked from home. — The trains were on strike. ___, many people worked from home. = Consequently / As a result / Therefore
4. Prices went up — that's why customers are complaining. — Prices went up, ___ the complaints. = hence
5. The late delivery was caused by bad weather. — The late delivery was ___ bad weather. = due to

=== SPEAKING · ROLE-PLAY | Break the news
Deliver the bad news to your teacher using the three rules and at least two cause-and-effect linkers.
- To a client: their project will be three weeks late.
- To your team: the bonus is cancelled this year.
- To customers: the app was down for six hours.

=== SPEAKING · DEBATE AND STORIES | Over to you
- Debate: "Companies should never use humour in an apology." Choose a side; your teacher takes the other side.
- Argue the opposite: if you like direct news, defend gentle, sugar-coated messages — and vice versa.
- Tell your own story: the hardest piece of news you've ever had to give or receive at work.

=== WRAP-UP | 60 seconds
In 60 seconds: write (or say) a three-sentence apology for a real or imagined mistake. No non-apologies!`,
  shortTask: { instructions: "Complete each sentence with a cause-and-effect linker or an expression from the class.",
    questions: ["___ a power cut, the factory stopped for three hours.", "We moved the servers to the cloud, ___ reducing costs by 30%.", "The supplier went bankrupt — ___ the delay.", "The cancellation was ___ a lack of interest.", "He finally owned ___ to breaking the printer.", "Please don't sugar-___ the results. I want the truth.", "The price increase caused a huge ___ on social media.", "Instead of apologising, she tried to shift the ___ onto her team."],
    answers: ["Owing to / Due to / Because of", "thereby", "hence", "due to", "up", "coat", "backlash", "blame"] },
  longTask: { instructions: "Use at least five cause-and-effect linkers and five expressions from the class.", writing: "Your company's website was down for a whole day during a big sale. Write the email to customers: say what happened and why, apologise properly, and explain what you will do.", minWords: 200 },
  speakingTask: { questions: ["Record a one-minute message to your team explaining a (real or imagined) delay. Use at least three linkers.", "What makes an apology sound sincere? Give examples."] },
},
/* ---------------------------------------------------------------- 18 */
{
  title: "Fail fast, learn faster",
  topic: "Innovation, experiments and failure · advanced narrative tenses",
  slidesText: `=== Fail fast, learn faster
style: dark
sub: We had been working on it for two years. We were about to launch when everything changed. Stories of failure — and how to tell them well.

=== TODAY | By the end of this class, you can…
1) tell a story with the past perfect continuous, the past perfect and the past continuous
2) use was about to / was on the point of / was going to for plans that changed
3) talk about innovation, experiments and failure
4) tell a short, well-structured story about a setback

=== WARM-UP | Let's talk
- What's the biggest mistake you've learnt from?
- Is failure accepted where you work, or is it hidden?
- Can you name a successful product that started as a failure?

=== NEW WORDS · 1 OF 2 | Innovation and failure
| Expression | Meaning | Example
|---|
| a setback | a problem that delays progress | The fire was a serious setback.
| go back to the drawing board | start planning again from the beginning | The client hated it, so we went back to the drawing board.
| pivot | change strategy completely | The start-up pivoted from games to education.
| a prototype | a first test version | We built a cheap prototype in two weeks.
| trial and error | learning by trying and making mistakes | We found the recipe by trial and error.
| a flop | a complete failure | The film was a flop.
| learn the hard way | learn from bad experience | I learnt the hard way to back up my files.
| a blessing in disguise | something bad that turns out good | Losing that client was a blessing in disguise.

=== NEW WORDS · 2 OF 2 | Experiments
| Expression | Example
|---|
| run an experiment / a pilot | We ran a three-month pilot in two shops.
| scale up | If the pilot works, we'll scale it up.
| a hypothesis | Our hypothesis was wrong — customers didn't want it.
| iterate | We iterated on the design ten times.
| pull the plug (on) | The board pulled the plug on the project.
| a post-mortem | The post-mortem showed we ignored early warnings.

=== EXERCISE 1 | Choose the expression
? Choose the best expression.
1. Users found the app confusing, so we went back to the [drawing board/prototype]. = drawing board
2. The company [pivoted/flopped] from selling cameras to selling software. = pivoted
3. The new drink was a total [flop/hypothesis] — nobody bought it. = flop
4. After six months of losses, the investors [pulled the plug/scaled up]. = pulled the plug
5. I [learnt the hard way/iterated] that you should never send an email when you're angry. = learnt the hard way
6. Not getting that job was [a blessing in disguise/a setback] — I found a much better one. = a blessing in disguise

=== GRAMMAR · NARRATIVE TENSES | Telling the story
| Tense | Use | Example
|---|
| past simple | main events in order | We launched in May. Nobody came.
| past continuous | background, actions in progress | It was raining and the servers were struggling.
| past perfect | earlier events | We had spent the whole budget by June.
| past perfect continuous | a long earlier activity (duration or cause) | We had been testing it for months, so we were sure.
| was about to / was on the point of / was going to | a plan that was interrupted | We were about to sign when the investor pulled out.
> Past perfect continuous often explains a result: She was exhausted because she'd been working all night.
> Not with state verbs: We had known each other for years. (not: had been knowing)

=== EXERCISE 2 | Choose the tense
? Choose the best form.
1. By the time the competitor launched, we [had already sold/were selling] 10,000 units. = had already sold
2. Her eyes were red because she [had been staring/stared] at the screen all day. = had been staring
3. We [were about to/had been about to] go live when the payment system crashed. = were about to
4. While we [were testing/had tested] the prototype, a customer walked in. = were testing
5. They [had known/had been knowing] each other since university. = had known
6. I was on the point of [giving/give] up when the first order arrived. = giving

=== READING · 1 OF 2 | The sticky note that nearly wasn't
> In 1968, a chemist at the American company 3M was trying to create a super-strong glue for the aerospace industry. What he made instead was the opposite: an adhesive so weak that it could be peeled off again without leaving a mark. By most standards, the experiment had failed.
> For years nobody knew what to do with it. The chemist had been presenting his "solution without a problem" at internal seminars for a long time when a colleague, who sang in a church choir, became frustrated that his paper bookmarks kept falling out of his hymn book. He remembered the weak glue — and the idea for a repositionable note was born.
> Even then, success was not quick. Early test launches flopped, partly because people didn't understand the product until they had actually tried it. The company was about to give up when it decided on one last experiment: giving away free samples in one city. Once people had used the notes, they wanted more. Post-it Notes were launched nationally in 1980, twelve years after the original "failure".

=== READING · 2 OF 2 | The sticky note that nearly wasn't
> Stories like this are popular in business books, and they come with a warning: survivors make better stories than the thousands of failures that stayed failures. Nevertheless, the companies most often praised for innovation tend to share a few habits. They run small, cheap experiments rather than big, expensive bets. They hold honest post-mortems in which the question is "What did we learn?" rather than "Whose fault was it?". And they allow ideas to sit on the shelf for a while instead of throwing them away.
> Psychologists who study teams use the term "psychological safety" for an environment where people can admit mistakes without fear of punishment. In teams with high psychological safety, people report more errors, not fewer — not because they make more, but because they are not hiding them. Hence the slogan used by many start-ups: fail fast, learn faster. The point is not to fail; the point is to find out quickly, and cheaply, what doesn't work.

=== READING · CHECK | True, false or not given?
? Read the article. Choose the right answer.
1. The chemist was originally trying to make a very strong glue. [True/False/Not given] = True
2. The colleague's idea came from a problem he had at work. [True/False/Not given] = False
3. The first test launches were very successful. [True/False/Not given] = False
4. Free samples helped people understand the product. [True/False/Not given] = True
5. The chemist received a large bonus for the invention. [True/False/Not given] = Not given
6. Teams with high psychological safety report more errors. [True/False/Not given] = True

=== READING · DISCUSS | Your answers
? Answer in your own words. Then compare with the model answer.
1. Why was the glue called "a solution without a problem"? = It had an unusual quality (it was weak and removable), but at first nobody could think of a use for it.
2. What warning does the writer give about success stories? = We only hear about the failures that later became successes, not the many that stayed failures, so the stories can be misleading.
3. Why do teams with psychological safety report more errors? = People aren't afraid of punishment, so they admit mistakes instead of hiding them.
4. Is your workplace closer to "Whose fault was it?" or "What did we learn?" Explain. = Open answer: for example, closer to blame, because mistakes are usually discussed only by managers.

=== EXERCISE 3 | Rewrite the sentence
? Complete the second sentence so it means the same.
1. We were going to sign the contract, but then the client called. — We were ___ sign the contract when the client called. = about to
2. He started working on the project in January and was still working on it in June. — By June he ___ on the project for five months. = had been working
3. First we tested the idea, then we asked for funding. — We asked for funding after we ___ the idea. = had tested
4. I very nearly resigned, but then I got promoted. — I was on the point of ___ when I got promoted. = resigning
5. She was tired because of all the travelling. — She was tired because she ___ a lot. = had been travelling

=== SPEAKING · TELL THE STORY | Setback to success
Tell the story of a project (real or imagined) using the five tenses from today.
- What had you been doing before things went wrong?
- What were you about to do when the problem appeared?
- What did you learn — and was it a blessing in disguise?

=== SPEAKING · DEBATE AND STORIES | Over to you
- Debate: "Celebrating failure is just a Silicon Valley fashion." Choose a side; your teacher takes the other side.
- Argue the opposite: if you're cautious, defend "fail fast" — and vice versa.
- Tell your own story: something you learnt the hard way.

=== WRAP-UP | 60 seconds
In 60 seconds: describe a "failure" that turned into something good. Use at least three narrative tenses.`,
  shortTask: { instructions: "Complete each sentence with a narrative tense of the verb in brackets or an expression from the class.",
    questions: ["We ___ on the app for a year before anyone used it. (work, continuous)", "By the time I arrived, the meeting ___. (finish)", "I was ___ to leave when the phone rang.", "While we ___ the prototype, the power went off. (test)", "The client hated the design, so we went back to the drawing ___.", "The investors pulled the ___ on the project after a year.", "Losing that contract was a blessing in ___.", "We found the right price by trial and ___."],
    answers: ["had been working", "had finished / had already finished", "about", "were testing", "board", "plug", "disguise", "error"] },
  longTask: { instructions: "Use all five narrative forms from the class and five expressions about innovation and failure.", writing: "Write a short article for a business blog: \"The failure that taught me most\". Tell the story in order, then explain what you learnt.", minWords: 220 },
  speakingTask: { questions: ["Tell the story of a project that went wrong. What had happened before, and what were you about to do?", "Should companies reward people for intelligent failures? Why (not)?"] },
},
/* ---------------------------------------------------------------- 19 */
{
  title: "Learning for life",
  topic: "Adult learning and reskilling · word formation",
  slidesText: `=== Learning for life
style: dark
sub: Unlearn, relearn, upskill. Why the most employable people are the ones who keep learning — and how prefixes and suffixes multiply your vocabulary.

=== TODAY | By the end of this class, you can…
1) build words with prefixes (re-, mis-, under-, over-, out-, counter-)
2) build nouns and adjectives with suffixes (-ability, -ness, -ment, -ive, -ous)
3) talk about adult learning, reskilling and careers
4) discuss how adults learn best

=== WARM-UP | Let's talk
- What is the last new skill you learnt as an adult?
- Is it harder to learn at 40 than at 20? Why (not)?
- How did you learn English: at school, at work, through films…?

=== NEW WORDS · 1 OF 2 | Learning and careers
| Expression | Meaning | Example
|---|
| upskill / reskill | learn new skills for your job / for a new job | The bank is reskilling cashiers as advisers.
| a steep learning curve | a lot to learn quickly | The new job has a steep learning curve.
| pick something up | learn something without formal study | I picked up some Spanish while travelling.
| brush up on | improve a skill you used to have | I need to brush up on my German.
| get the hang of | learn how to do something | You'll get the hang of the software quickly.
| out of your depth | in a situation that is too difficult | In my first week I felt completely out of my depth.
| a fixed / growth mindset | believing ability is fixed / can grow | A growth mindset helps adults learn.
| lifelong learning | learning throughout your life | The company supports lifelong learning.

=== NEW WORDS · 2 OF 2 | Ways of learning
| Expression | Example
|---|
| hands-on | I prefer hands-on training to lectures.
| self-paced | The course is online and self-paced.
| a refresher course | She took a refresher course in first aid.
| retain information | We retain information better when we test ourselves.
| spaced repetition | Apps use spaced repetition to help you remember words.
| transferable skills | Teaching gave me lots of transferable skills.

=== EXERCISE 1 | Choose the expression
? Choose the best expression.
1. The first three months were a [steep learning curve/refresher course], but now I'm fine. = steep learning curve
2. Before my trip to Madrid, I need to [brush up on/pick up] my Spanish. = brush up on
3. It took me a while to [get the hang of/out of my depth] the new booking system. = get the hang of
4. On my first day as team leader I felt totally [out of my depth/hands-on]. = out of my depth
5. Communication and problem-solving are [transferable skills/spaced repetition]. = transferable skills
6. The company is [reskilling/self-paced] warehouse staff as data analysts. = reskilling

=== GRAMMAR · WORD FORMATION | Prefixes and suffixes
| Part | Meaning | Examples
|---|
| re- | again | rethink, retrain, reconsider
| mis- | wrongly | misunderstand, misjudge, misinform
| under- / over- | too little / too much | underestimate, overcomplicate, underpaid
| out- | more or better than | outnumber, outperform, outgrow
| -ability / -ness / -ment / -ence | adjective or verb into noun | employability, awareness, achievement, confidence
| -ive / -ous / -al / -less | noun or verb into adjective | effective, ambitious, practical, pointless
> Spelling changes: employ → employable → employability · able → ability · response → responsive.
> Negative prefixes: un- (unrealistic), in- (inflexible), im- (impractical), ir- (irrelevant), dis- (dissatisfied).

=== EXERCISE 2 | Form the word
? Choose the correct word.
1. Never [underestimate/overestimate] how long it takes to learn a language — it's always longer than you think. = underestimate
2. Her [confidence/confident] grew with every presentation. = confidence
3. The training was completely [pointless/pointful]; we learnt nothing new. = pointless
4. I think you [misunderstood/disunderstood] the instructions. = misunderstood
5. Younger staff now [outnumber/overnumber] older staff in our office. = outnumber
6. Learning new skills improves your [employability/employment] — companies want to hire you. = employability

=== READING · 1 OF 2 | Never too old
> For a long time, it was widely believed that the adult brain stopped changing after the early twenties. Today, neuroscientists use the term "neuroplasticity" to describe the brain's ability to form new connections throughout life. Adults can and do learn languages, instruments and new professions in their forties, sixties and eighties. What changes is not the ability to learn but the conditions.
> Children have time, teachers and very little to lose. Adults have jobs, families and a reputation. Being bad at something in public — the inevitable first stage of learning anything — is far more uncomfortable at fifty than at five. Many adults underestimate their ability, overestimate how fast others learn, and give up before they have got the hang of the basics.
> On the other hand, adults bring advantages that children lack: experience to connect new ideas to, strong motivation when the learning is useful, and the ability to plan their own study. Researchers in adult education stress that grown-ups learn best when the material is relevant, hands-on and clearly linked to a goal.

=== READING · 2 OF 2 | Never too old
> Ewa, 52, spent twenty years as an accountant before retraining as a UX designer. "The first six months were a steep learning curve," she says. "I was surrounded by 25-year-olds who seemed to know everything. I felt out of my depth every single day." What helped, she says, was changing her mindset: "I stopped asking 'Am I good at this?' and started asking 'Am I better than last month?'"
> She also discovered that her old career was not wasted. Her accuracy, her patience with complex rules and her understanding of how finance teams actually work turned out to be highly transferable. "My first client was a bank," she laughs. "I understood their users better than anyone else on the team."
> Economists predict that many people now starting work will change career several times. If they are right, the most valuable skill may not be any specific skill at all, but the ability to learn — and unlearn — again and again.

=== READING · CHECK | True, false or not given?
? Read the article. Choose the right answer.
1. Scientists now believe the adult brain stops changing in the early twenties. [True/False/Not given] = False
2. According to the article, adults have lost the ability to learn quickly. [True/False/Not given] = False
3. Adults learn best when the material is relevant to a goal. [True/False/Not given] = True
4. Ewa retrained because she was made redundant. [True/False/Not given] = Not given
5. Ewa's experience in accounting helped her in her new job. [True/False/Not given] = True
6. The writer thinks the ability to learn may become the most valuable skill. [True/False/Not given] = True

=== READING · DISCUSS | Your answers
? Answer in your own words. Then compare with the model answer.
1. According to the article, what really changes when we get older? = Not our ability to learn but the conditions: we have less time, more responsibilities and more fear of looking bad in public.
2. What advantages do adult learners have? = Experience to connect new ideas to, strong motivation when learning is useful, and the ability to plan their own study.
3. How did Ewa's change of question help her? = Comparing herself with her own past progress instead of with others made her feel more positive and less out of her depth.
4. Which of your skills would be most transferable to a completely different job? = Open answer: for example, organising projects and explaining complex ideas simply.

=== EXERCISE 3 | Word formation
? Complete the second sentence with the correct form of the word in brackets.
1. The course was not very practical. — The course was rather ___. (practical) = impractical
2. She is very aware of her weaknesses. — She has a strong ___ of her weaknesses. (aware) = awareness
3. We judged the situation wrongly. — We ___ the situation. (judge) = misjudged
4. His plan doesn't seem realistic. — His plan seems ___. (realistic) = unrealistic
5. Our new team did better than the old one. — Our new team ___ the old one. (perform) = outperformed

=== SPEAKING · YOUR LEARNING STORY | Talk about it
- Describe a time you felt out of your depth. How did you get the hang of it?
- Which skill do you need to brush up on, and how?
- Do you have a fixed or a growth mindset about English? Be honest.

=== SPEAKING · DEBATE AND STORIES | Over to you
- Debate: "Employers, not employees, should pay for reskilling." Choose a side; your teacher takes the other side.
- Argue the opposite: if you love studying, argue that experience beats courses — and vice versa.
- Tell your own story: something you learnt late in life (or plan to).

=== WRAP-UP | 60 seconds
In 60 seconds: name one thing you will learn in the next year and how. Use at least two words with prefixes or suffixes.`,
  shortTask: { instructions: "Complete each sentence with the correct form of the word in brackets or an expression from the class.",
    questions: ["Don't ___ the time you need to prepare. (estimate, too little)", "I think there has been a ___. I ordered the blue one. (understand)", "Her ___ to change is what makes her so successful. (willing)", "The meeting was completely ___ — we decided nothing. (point)", "It took me a week to get the ___ of the new software.", "I need to brush ___ on my French before the trip.", "My first month was a steep learning ___.", "Problem-solving is one of the most ___ skills. (transfer)"],
    answers: ["underestimate", "misunderstanding", "willingness", "pointless", "hang", "up", "curve", "transferable"] },
  longTask: { instructions: "Use at least eight words formed with prefixes or suffixes and five expressions from the class.", writing: "Write a proposal to your manager (or school) for a learning programme for adult staff or students. Explain what people need to learn, how they learn best and what the benefits will be.", minWords: 220 },
  speakingTask: { questions: ["Describe the best learning experience of your adult life. Why did it work?", "Would you retrain for a completely different career? What and why?"] },
},
/* ---------------------------------------------------------------- 20 */
{
  title: "Green or greenwashing?",
  topic: "Sustainability claims and consumer choices · emphasis",
  slidesText: `=== Green or greenwashing?
style: dark
sub: We do care about the planet. It was such a convincing advert that I believed it. How to see through green claims — and how to add emphasis like a native speaker.

=== TODAY | By the end of this class, you can…
1) add emphasis with do / does / did (We did warn them.)
2) use so… that and such… that for strong results
3) talk precisely about sustainability, marketing and greenwashing
4) evaluate a company's environmental claims

=== WARM-UP | Let's talk
- Do you choose products because they are "eco" or "green"?
- Do you believe companies that say they are "carbon neutral"?
- What is one thing you do for the environment, and one thing you don't?

=== NEW WORDS · 1 OF 2 | Green claims
| Expression | Meaning | Example
|---|
| greenwashing | making a company seem more eco-friendly than it is | Putting a leaf on the bottle is not sustainability — it's greenwashing.
| carbon footprint | the amount of CO2 an activity produces | Flying doubles my carbon footprint.
| carbon neutral / net zero | balancing the CO2 you produce and remove | The company promises to be net zero by 2040.
| offset | compensate for emissions, e.g. by planting trees | Can you really offset a flight by planting trees?
| eco-friendly / sustainable | not harmful to the environment | Is bamboo really more sustainable?
| misleading | giving the wrong idea | The label was misleading.
| a vague claim | a statement without clear meaning | "Natural" is a vague claim.
| hold someone to account | make someone responsible for their actions | Consumers need to hold brands to account.

=== NEW WORDS · 2 OF 2 | Choices and evidence
| Expression | Example
|---|
| back up a claim | Can they back up that claim with data?
| independently certified | Look for products that are independently certified.
| single-use | Single-use plastics are banned in many countries.
| the bigger picture | Recycling is good, but look at the bigger picture.
| a drop in the ocean | One paper straw is a drop in the ocean.
| practise what you preach | The CEO flies by private jet — he doesn't practise what he preaches.

=== EXERCISE 1 | Choose the expression
? Choose the best expression.
1. A green logo with no evidence behind it is a classic example of [greenwashing/carbon footprint]. = greenwashing
2. "Kind to nature" sounds nice, but it's a [vague claim/single-use]. = vague claim
3. The company couldn't [back up/offset] its claim that the packaging was recyclable. = back up
4. Buying one bamboo toothbrush is [a drop in the ocean/the bigger picture]. = a drop in the ocean
5. Look for products that are [independently certified/misleading]. = independently certified
6. He gives talks on climate change but flies everywhere. He doesn't [practise what he preaches/hold to account]. = practise what he preaches

=== GRAMMAR · EMPHASIS | Make it stronger
| Structure | Use | Example
|---|
| do / does / did + infinitive | contradict or insist | We did send the report! · She does care, really.
| so + adjective / adverb + that | strong result | The advert was so convincing that I bought it.
| such (a) + (adjective) + noun + that | strong result | It was such a convincing advert that I bought it.
| so much / so many / so little / so few + noun | quantity | There were so many claims that nobody checked them.
| such a lot of + noun | quantity (informal) | There was such a lot of plastic that we couldn't recycle it all.
> Do for emphasis is stressed in speech: I DO recycle — I just forgot this time.
> such + uncountable or plural: no a: such useful information, such high prices.

=== EXERCISE 2 | Choose the form
? Choose the correct form.
1. It was [such/so] a misleading label that the company was fined. = such
2. The packaging was [so/such] complicated that nobody could recycle it. = so
3. "You don't care about the environment!" "I [do care/care do]!" = do care
4. There were [so many/such many] vague claims in the report. = so many
5. They [did promise/promised did] to cut emissions — I've got the press release. = did promise
6. It's [such/so] expensive food that most people can't afford it. = such

=== READING · 1 OF 2 | The leaf on the label
> Walk around any supermarket and you will see a forest of green: leaves, globes, words such as "natural", "eco" and "planet-friendly". Some of these labels mean something. Many, regulators say, do not. A review of websites carried out by the European Commission and national consumer authorities in 2020 found that around four in ten green claims examined were exaggerated, false or deceptive, and that many others gave consumers too little information to check them.
> Greenwashing is not always a deliberate lie. Often it is a matter of emphasis: a clothing brand highlights one "conscious" collection made with recycled cotton, while most of its products remain unchanged. An airline invites passengers to offset their flight for a few euros, so that the customer feels responsible while the real reductions happen — or don't happen — somewhere else.
> In response, the EU has adopted new rules intended to ban generic claims such as "environmentally friendly" unless companies can back them up, and to restrict claims based mainly on offsetting. Similar rules are being discussed in other parts of the world.

=== READING · 2 OF 2 | The leaf on the label
> For consumers, the challenge is that checking every claim takes such a lot of time that hardly anyone does it. Experts suggest a few shortcuts. Be suspicious of single words without numbers: "greener" than what? Prefer independently certified labels to logos the company invented itself. And look at the bigger picture: a reusable bottle from a company that has published detailed, audited emissions data is a better sign than a paper straw from one that hasn't.
> There is also a risk in the other direction. Some firms, worried about being accused of greenwashing, now say as little as possible about their environmental work — a trend sometimes called "greenhushing". That is a problem too: if nobody shares data, nobody can compare or learn.
> In the end, the most reliable test may be the oldest one. Does a company practise what it preaches when it is expensive to do so? Claims are cheap; changes to how a business actually operates are not.

=== READING · CHECK | True, false or not given?
? Read the article. Choose the right answer.
1. The 2020 review found that many green claims were exaggerated or false. [True/False/Not given] = True
2. The writer says greenwashing is always a deliberate lie. [True/False/Not given] = False
3. The new EU rules aim to restrict generic green claims without evidence. [True/False/Not given] = True
4. Most consumers carefully check green claims. [True/False/Not given] = False
5. The writer believes paper straws are useless. [True/False/Not given] = Not given
6. "Greenhushing" means companies say very little about their environmental work. [True/False/Not given] = True

=== READING · DISCUSS | Your answers
? Answer in your own words. Then compare with the model answer.
1. How can greenwashing be "a matter of emphasis"? = A company focuses attention on a small green part of its business, such as one collection, so people think the whole company is sustainable.
2. What is the writer's criticism of cheap flight offsetting? = It makes customers feel responsible while the real reductions in emissions may not happen.
3. Why is "greenhushing" also a problem? = If companies stop sharing data, nobody can compare them or learn from good practice.
4. Which shortcut from the article will you actually use next time you shop? = Open answer: for example, looking for independently certified labels instead of invented logos.

=== EXERCISE 3 | Rewrite for emphasis
? Complete the second sentence so it means the same, with more emphasis.
1. The label was very confusing, so I didn't buy it. — The label was ___ confusing that I didn't buy it. = so
2. It was a very clever campaign. Everyone believed it. — It was ___ a clever campaign that everyone believed it. = such
3. I recycle! (You don't believe me.) — I ___ recycle! = do
4. They warned us about the costs. (Really, they did.) — They ___ warn us about the costs. = did
5. There was a lot of packaging. We filled two bins. — There was ___ much packaging that we filled two bins. = so

=== SPEAKING · INVESTIGATE | Green or greenwashing?
Your teacher shows three product claims. Decide: real, vague or misleading? Use so / such… that.
- "100% natural ingredients — kind to you and the planet."
- "This T-shirt is made from 30% recycled polyester and certified by an independent body."
- "Fly carbon neutral! Add €3 to offset your journey."

=== SPEAKING · DEBATE AND STORIES | Over to you
- Debate: "Individual choices make no real difference — only governments and companies matter." Choose a side; your teacher takes the other side.
- Argue the opposite: if you're an eco-enthusiast, argue against — and vice versa.
- Tell your own story: a product you bought because it looked "green". Was it?

=== WRAP-UP | 60 seconds
In 60 seconds: tell us one green claim you'll never believe again — and why. Use emphatic do and so / such.`,
  shortTask: { instructions: "Complete each sentence with do / does / did, so, such, or an expression from the class.",
    questions: ["It was ___ an expensive bag that I didn't buy it.", "The instructions were ___ unclear that nobody could follow them.", "I know you don't believe me, but I ___ turn off the lights.", "She ___ say she'd be late — you just didn't listen.", "There were ___ many plastic bags on the beach.", "Putting a green leaf on a bottle of oil is just ___.", "One reusable cup is a drop in the ___, but it's a start.", "Can the company back ___ its claim with real data?"],
    answers: ["such", "so", "do", "did", "so", "greenwashing", "ocean", "up"] },
  longTask: { instructions: "Use emphatic do at least twice, so… that and such… that, and five expressions from the class.", writing: "Write a letter to a company (real or imagined) about one of its green claims. Explain why you think it might be misleading and ask specific questions.", minWords: 200 },
  speakingTask: { questions: ["Describe a green claim you have seen recently. Do you believe it? Why (not)?", "What one law would you introduce to stop greenwashing?"] },
},
/* ---------------------------------------------------------------- 21 */
{
  title: "Office, home or both?",
  topic: "Hybrid work and the workplace · preparatory it and there",
  slidesText: `=== Office, home or both?
style: dark
sub: It's no use having an office if nobody comes in. There's no point commuting to sit on video calls. The great hybrid debate — and two small words that make your English sound natural.

=== TODAY | By the end of this class, you can…
1) use preparatory it (It's worth…, It's no use…, It's essential that…)
2) use preparatory there (There's no point…, There's no doubt that…)
3) talk precisely about remote and hybrid work
4) argue for a working model and answer objections

=== WARM-UP | Let's talk
- Where do you work best: at home, in an office or in a café?
- What do you miss (or not miss) about working in an office?
- How many days a week should people come to the office, if any?

=== NEW WORDS · 1 OF 2 | Ways of working
| Expression | Meaning | Example
|---|
| hybrid | partly at home, partly in the office | We work a hybrid model: three days in, two at home.
| hot-desking | no fixed desk; you take any free one | I hate hot-desking — I never find a desk near my team.
| a return-to-office mandate | an order to come back to the office | The bank announced a return-to-office mandate.
| commute | travel between home and work | My commute takes an hour each way.
| face time | time spent physically with colleagues | Junior staff need face time with their managers.
| blur the line (between) | make the difference less clear | Working from home blurs the line between work and life.
| be out of sight, out of mind | be forgotten because people don't see you | Remote staff worry they're out of sight, out of mind.
| burn the midnight oil | work very late | At home I end up burning the midnight oil.

=== NEW WORDS · 2 OF 2 | Productivity and culture
| Expression | Example
|---|
| deep work | I do my deep work at home, where it's quiet.
| water-cooler moments | You can't schedule water-cooler moments.
| collaborate / collaboration | We collaborate better in person.
| a sense of belonging | New staff need a sense of belonging.
| presenteeism | Presenteeism means being at work but not really working.
| flexibility | Flexibility is now more important to many people than a pay rise.

=== EXERCISE 1 | Choose the expression
? Choose the best expression.
1. With [hot-desking/face time], I sit somewhere different every day. = hot-desking
2. Working at the kitchen table really [blurs the line/burns the midnight oil] between work and home. = blurs the line
3. Many remote workers fear they'll be [out of sight, out of mind/hybrid] when promotions come. = out of sight, out of mind
4. Some of the best ideas come from [water-cooler moments/deep work] — chats by the coffee machine. = water-cooler moments
5. Sitting at your desk until 8 p.m. just to be seen is [presenteeism/flexibility]. = presenteeism
6. I need quiet for [deep work/a commute], so I stay home on Fridays. = deep work

=== GRAMMAR · PREPARATORY IT AND THERE | Start with it or there
| Structure | Followed by | Example
|---|
| It's worth / It's no use / It's no good | -ing | It's worth asking your manager. · It's no use complaining.
| It's + adjective + to / that | infinitive or clause | It's essential that everyone attends. · It's hard to focus at home.
| It seems / appears that | clause | It seems that productivity hasn't fallen.
| There's no point (in) | -ing | There's no point commuting for video calls.
| There's no doubt / There's a chance that | clause | There's no doubt that flexibility matters.
| There's bound to be / There seems to be | noun | There's bound to be some resistance.
> Don't start with the long subject: It's essential to talk regularly. (more natural than: To talk regularly is essential.)
> It's no use + -ing (not to): It's no use arguing about it.

=== EXERCISE 2 | Choose the form
? Choose the correct form.
1. [It's no use/There's no use] forcing people back to the office. = It's no use
2. [There's no point/It's no point] in having meetings with no agenda. = There's no point
3. It's worth [talking/to talk] to HR before you decide. = talking
4. [It seems/There seems] that most staff prefer a hybrid model. = It seems
5. [There's bound to be/It's bound to be] some resistance to the new policy. = There's bound to be
6. [It's essential/There's essential] that new hires meet their team in person. = It's essential

=== READING · 1 OF 2 | The office is dead. Long live the office.
> In 2020, millions of office workers discovered overnight that their jobs could be done from a spare bedroom. Five years later, there is still no agreement on what this means. Some large companies have introduced strict return-to-office mandates; others have closed whole floors and never looked back. Most organisations have settled somewhere in between, and there seems to be no single model that works for everyone.
> The research is mixed. It is true that fully remote workers save a great deal of time on commuting — often several hours a week — and many report better concentration for deep work. Yet several studies also suggest that junior employees learn more slowly when they rarely see experienced colleagues, and that remote staff can be overlooked for promotion. There's no doubt that face time still matters; the question is how much.
> One frequently quoted large experiment, run at a Chinese travel company and published in 2024, found that letting employees work from home two days a week had no negative effect on performance or promotions, and that fewer people quit their jobs.

=== READING · 2 OF 2 | The office is dead. Long live the office.
> Zofia manages a team of twelve analysts in Kraków, Lisbon and Dublin. "It's no use pretending the office is what it was," she says. "If people commute for an hour just to sit on video calls with the other cities, there's no point. They're right to be annoyed."
> Her solution is "office days with a purpose". The team meets in person once a month for workshops, planning and lunch; the rest of the time people choose. "It's essential that those days are worth the journey," she says. "No one should come in to answer emails."
> She admits that some things are harder at a distance. It's easy for a quiet new colleague to become out of sight, out of mind, so she schedules short one-to-one calls with every junior analyst each week. "It's worth the time," she says. "Belonging doesn't happen by accident any more. You have to design it."

=== READING · CHECK | True, false or not given?
? Read the article. Choose the right answer.
1. Five years after 2020, there is a clear agreement on the best working model. [True/False/Not given] = False
2. Remote workers often save several hours a week on commuting. [True/False/Not given] = True
3. Some studies suggest juniors learn more slowly when working remotely. [True/False/Not given] = True
4. In the 2024 experiment, more people quit when they worked from home. [True/False/Not given] = False
5. Zofia's team meets in person every week. [True/False/Not given] = False
6. Zofia used to work fully in the office before 2020. [True/False/Not given] = Not given

=== READING · DISCUSS | Your answers
? Answer in your own words. Then compare with the model answer.
1. What does the research say for and against remote work? = For: time saved on commuting and better concentration. Against: juniors learn more slowly and remote workers can be overlooked for promotion.
2. What does Zofia mean by "office days with a purpose"? = People come in only for activities that really benefit from being together, such as workshops, planning and lunch, not for routine work.
3. Explain "Belonging doesn't happen by accident any more." = In a hybrid team people don't meet naturally, so managers must plan contact, for example regular one-to-ones, to make people feel part of the team.
4. What would your ideal working week look like? = Open answer: for example, two office days for meetings and three home days for deep work.

=== EXERCISE 3 | Rewrite with it or there
? Complete the second sentence with it or there so it means the same.
1. Complaining about the new policy won't help. — It's no ___ complaining about the new policy. = use
2. Commuting just for video calls makes no sense. — There's no ___ commuting just for video calls. = point
3. Asking for a flexible contract is a good idea. — It's ___ asking for a flexible contract. = worth
4. I'm sure flexibility matters to young workers. — There's no ___ that flexibility matters to young workers. = doubt
5. Some people will certainly complain. — There's ___ to be some complaints. = bound

=== SPEAKING · ROLE-PLAY | The new policy
The CEO wants everyone in the office five days a week.
- Your teacher argues for the mandate. You argue for a hybrid model.
- Use It's essential that…, There's no point…, It's worth…, There's no doubt that…
- Find a compromise both sides can accept.

=== SPEAKING · DEBATE AND STORIES | Over to you
- Debate: "Fully remote work is bad for young people's careers." Choose a side; your teacher takes the other side.
- Argue the opposite: if you love working from home, defend the office — and vice versa.
- Tell your own story: your best and worst day working from home.

=== WRAP-UP | 60 seconds
In 60 seconds: give your manager three rules for a perfect hybrid team. Start each one with it or there.`,
  shortTask: { instructions: "Complete each sentence with it or there + a phrase from the class, or an expression from the class.",
    questions: ["___ no point in booking a room if only two people come.", "___ worth checking the policy before you book your holiday.", "___ no use worrying about things you can't control.", "___ seems that fewer people are commuting on Fridays.", "___ bound to be some problems at the start.", "I spend two hours a day on my ___ to the city centre.", "Working from home can blur the ___ between work and private life.", "With hot-___, I never sit next to the same person twice."],
    answers: ["There's", "It's", "It's", "It", "There's", "commute", "line", "desking"] },
  longTask: { instructions: "Use at least six structures with preparatory it or there and five expressions from the class.", writing: "Write a proposal to your company's management: \"Our hybrid working policy\". Recommend a model, explain the benefits and answer two likely objections.", minWords: 220 },
  speakingTask: { questions: ["Describe your ideal working week. Where would you work and why?", "Should companies be allowed to force employees back to the office? Give your opinion."] },
},
/* ---------------------------------------------------------------- 22 */
{
  title: "Health, hype and evidence",
  topic: "Wellness trends and how to judge them · noun phrases and compound adjectives",
  slidesText: `=== Health, hype and evidence
style: dark
sub: A two-week detox. A science-backed, sugar-free, life-changing plan. How to read health claims critically — and pack a lot of meaning into a few words.

=== TODAY | By the end of this class, you can…
1) build compound adjectives (a two-hour meeting, a well-known brand, evidence-based)
2) build long noun phrases (a recently published study of 2,000 adults)
3) talk precisely about health claims, research and evidence
4) judge whether a health trend is worth following

=== WARM-UP | Let's talk
- Have you ever tried a diet, supplement or fitness trend? Did it work?
- Where do you get health information: doctors, friends, social media?
- Why do you think health trends spread so fast online?

=== NEW WORDS · 1 OF 2 | Hype and evidence
| Expression | Meaning | Example
|---|
| a fad | something popular for a short time | Juice cleanses were a fad.
| a miracle cure | a treatment that seems to fix everything | There's no miracle cure for back pain.
| anecdotal evidence | evidence from personal stories, not research | "It worked for my aunt" is anecdotal evidence.
| a placebo effect | improvement because you believe in a treatment | Part of the benefit may be a placebo effect.
| peer-reviewed | checked by other experts before publication | Is the study peer-reviewed?
| a sample size | the number of people in a study | A sample size of twelve is too small.
| correlation vs causation | linked vs one causes the other | Correlation is not causation.
| debunk | show that a belief is false | Scientists debunked the myth years ago.

=== NEW WORDS · 2 OF 2 | Health and wellbeing
| Expression | Example
|---|
| a balanced diet | There's no substitute for a balanced diet.
| moderation | Coffee is fine in moderation.
| a side effect | Headaches are a common side effect.
| a supplement | Most people don't need vitamin supplements.
| an influencer | The influencer was paid to promote the tea.
| cherry-pick | They cherry-picked the results that supported their product.

=== EXERCISE 1 | Choose the expression
? Choose the best expression.
1. My neighbour says garlic cured her cold, but that's only [anecdotal evidence/a sample size]. = anecdotal evidence
2. Charcoal juice was a [fad/side effect] — nobody drinks it now. = fad
3. The study had a [sample size/placebo effect] of just fifteen people. = sample size
4. People who drink wine live longer? Remember: [correlation is not causation/a balanced diet]. = correlation is not causation
5. The company [cherry-picked/debunked] the few studies that supported its claims. = cherry-picked
6. Before you believe it, check whether the study was [peer-reviewed/in moderation]. = peer-reviewed

=== GRAMMAR · NOUN PHRASES AND COMPOUND ADJECTIVES | Say more in fewer words
| Pattern | Example | Instead of
|---|
| number + noun (singular) | a two-week detox · a ten-minute walk | a detox that lasts two weeks
| adverb + past participle | a well-known brand · a poorly designed study | a brand that is known well
| noun + past participle / adjective | science-backed · sugar-free · evidence-based | based on evidence
| adjective + noun + -ed | a long-haired man · an open-minded reader | a reader with an open mind
| noun + -ing | a life-changing experience · time-consuming | it changes your life
| long noun phrase | a recently published study of 2,000 adults over 60 | a study was published recently and it looked at…
> No plural in the number: a five-year plan (not: a five-years plan).
> Use hyphens before the noun: a well-known brand, but: The brand is well known.

=== EXERCISE 2 | Choose the form
? Choose the correct form.
1. I've just finished a [six-week/six-weeks] fitness programme. = six-week
2. It's a [well-designed/good-designed] study with a large sample. = well-designed
3. Doctors recommend an [evidence-based/based-evidence] approach. = evidence-based
4. Cooking every meal from scratch is very [time-consuming/time-consumed]. = time-consuming
5. She's an [open-minded/open-minding] doctor who listens to patients. = open-minded
6. The drink is completely [sugar-free/free-sugar]. = sugar-free

=== READING · 1 OF 2 | Too good to be tested
> Every January, a new wave of health trends arrives: a seven-day juice cleanse, an ancient-grain breakfast, a cold-water routine promising more energy and fewer colds. Many come with impressive-sounding phrases — "clinically proven", "science-backed", "doctor-approved" — and a smiling influencer who swears it changed her life.
> Some of these ideas are harmless. A few may even help. But most are supported by very little reliable evidence. Health researchers point to a familiar set of warning signs. The claim relies on personal stories rather than data. The study behind it is small, short or funded by the company selling the product. The benefits sound too broad: a single pill that improves sleep, skin, mood and memory. And the word "detox" appears without any explanation of which toxin is being removed.
> "The body already has a highly effective detox system," as one doctor put it in an interview. "It's called the liver."

=== READING · 2 OF 2 | Too good to be tested
> Why do fads spread so easily? Partly because the placebo effect is real: people who expect to feel better often do, at least for a while. Partly because the human brain loves a simple story — "sugar is poison", "this one food burns fat" — far more than the messy, slow-moving truth of most nutrition research. And partly because social media rewards confident, dramatic claims rather than careful, qualified ones.
> Learning to read a health headline critically does not require a medical degree. Ask three questions. Who did the study, and who paid for it? How many people took part, and for how long? Did the researchers show that one thing caused another, or only that the two things happened together? A widely shared headline claiming that coffee drinkers live longer may be based on a correlation in a large observational study; it does not prove that coffee itself is the reason.
> The conclusion is rarely exciting. A balanced diet, regular movement, enough sleep, and moderation in most things. It's not a life-changing, two-week secret. It's simply what the evidence keeps telling us.

=== READING · CHECK | True, false or not given?
? Read the article. Choose the right answer.
1. The writer believes all new health trends are harmful. [True/False/Not given] = False
2. Studies funded by the company selling the product are a warning sign. [True/False/Not given] = True
3. The doctor quoted says detox products are necessary for health. [True/False/Not given] = False
4. Social media tends to reward dramatic claims. [True/False/Not given] = True
5. The coffee study mentioned was paid for by a coffee company. [True/False/Not given] = Not given
6. The writer's final advice is simple but not exciting. [True/False/Not given] = True

=== READING · DISCUSS | Your answers
? Answer in your own words. Then compare with the model answer.
1. What are the warning signs that a health claim is weak? = It relies on personal stories, the study is small, short or paid for by the seller, the benefits are too broad, and "detox" is used without explaining what is removed.
2. What point is the doctor making about the liver? = The body already removes toxins naturally, so most detox products are unnecessary.
3. Why might a coffee headline be misleading? = The study may only show that coffee drinkers live longer, not that coffee causes it; other factors may explain the link.
4. Which health trend do you think is most overhyped right now? = Open answer: for example, expensive protein snacks that most people don't need.

=== EXERCISE 3 | Make it shorter
? Complete the second phrase with a compound adjective.
1. a walk that lasts twenty minutes — a ___ walk = twenty-minute
2. a doctor whom many people know — a ___ doctor = well-known
3. a study that was badly designed — a ___ study = badly designed / badly-designed / poorly designed
4. a drink that contains no alcohol — an ___ drink = alcohol-free
5. an experience that changed my life — a ___ experience = life-changing

=== SPEAKING · ANALYSE THE AD | Hype or evidence?
Your teacher shows three invented adverts. Analyse each one with the three questions from the article.
- "Our science-backed, 14-day detox tea melts fat — 10,000 happy customers!"
- "A peer-reviewed, two-year study of 4,000 adults found modest benefits of daily walking."
- "Doctor-approved gummies boost your immune system, energy and mood."

=== SPEAKING · DEBATE AND STORIES | Over to you
- Debate: "Influencers should be banned from giving health advice." Choose a side; your teacher takes the other side.
- Argue the opposite: if you're sceptical, defend trying new trends — and vice versa.
- Tell your own story: a health trend you tried. Was it a fad or worth it?

=== WRAP-UP | 60 seconds
In 60 seconds: describe the healthiest habit you have, using at least three compound adjectives.`,
  shortTask: { instructions: "Complete each sentence with a compound adjective or an expression from the class.",
    questions: ["We had a ___ meeting — it lasted three hours!", "It's a ___ brand that everyone has heard of.", "The bread is ___ — it contains no gluten.", "Writing a report like this is very ___. (it takes a lot of time)", "\"It worked for me\" is only ___ evidence.", "Correlation is not ___.", "They ___-picked the data to support their product.", "Part of the benefit may simply be a placebo ___."],
    answers: ["three-hour", "well-known", "gluten-free", "time-consuming", "anecdotal", "causation", "cherry", "effect"] },
  longTask: { instructions: "Use at least six compound adjectives or long noun phrases and five expressions from the class.", writing: "Write a critical review of a health product or trend (real or invented) for a consumer website. Describe the claims, evaluate the evidence and give your verdict.", minWords: 220 },
  speakingTask: { questions: ["Describe a health claim you saw online recently. How would you check if it's true?", "What is the best health advice you've ever received? Was it evidence-based?"] },
},
/* ---------------------------------------------------------------- 23 */
{
  title: "Small talk, big impact",
  topic: "Networking and building rapport · indirect questions, question tags and softening",
  slidesText: `=== Small talk, big impact
style: dark
sub: Lovely venue, isn't it? Do you mind if I ask what brought you here? Small talk is where business relationships begin — here's how to do it well.

=== TODAY | By the end of this class, you can…
1) ask polite indirect questions (Could you tell me…? I was wondering whether…)
2) use question tags to start conversations and check information
3) keep a conversation going and leave it politely
4) network with confidence at events and online

=== WARM-UP | Let's talk
- Do you enjoy networking events, or do you dread them?
- What topics are safe for small talk in your culture? What topics are not?
- How do you usually leave a conversation politely?

=== NEW WORDS · 1 OF 2 | Networking
| Expression | Meaning | Example
|---|
| break the ice | start a conversation and make people relaxed | He broke the ice with a joke about the weather.
| build rapport | create a friendly connection | She's great at building rapport with clients.
| strike up a conversation | start talking to someone you don't know | I struck up a conversation in the coffee queue.
| hit it off | like each other immediately | We hit it off straight away.
| an elevator pitch | a very short description of what you do | Have your elevator pitch ready.
| mingle | move around and talk to different people | Let's mingle — we can't talk to each other all night!
| follow up (on) | contact someone again later | I'll follow up with an email tomorrow.
| a mutual acquaintance | someone you both know | We have a mutual acquaintance at Google.

=== NEW WORDS · 2 OF 2 | Keeping it going
| Expression | Example
|---|
| an open question | Open questions keep the conversation going.
| find common ground | We found common ground: we'd both lived in Berlin.
| an awkward silence | There was an awkward silence after his comment.
| excuse yourself | I'll excuse myself and get a drink.
| put someone in touch (with) | I can put you in touch with our CTO.
| keep in touch | Let's keep in touch on LinkedIn.

=== EXERCISE 1 | Choose the expression
? Choose the best expression.
1. A good question about the venue is an easy way to [break the ice/follow up]. = break the ice
2. We discovered we'd studied at the same university and [hit it off/mingled] immediately. = hit it off
3. Give me your thirty-second [elevator pitch/mutual acquaintance]: what does your company do? = elevator pitch
4. After the event, I'll [follow up/strike up] with a short email. = follow up
5. I'd love to meet someone from their marketing team. Could you [put me in touch/keep in touch] with them? = put me in touch
6. Don't stand in the corner — go and [mingle/excuse yourself]! = mingle

=== GRAMMAR · INDIRECT QUESTIONS AND QUESTION TAGS | Polite and natural
| Structure | Example | Note
|---|
| Could you tell me + wh- + statement order | Could you tell me where the talk is? | not: where is the talk
| Do you know / Do you mind me asking + if / whether | Do you mind me asking how you got into this field? | softer than a direct question
| I was wondering + if / whether | I was wondering whether you'd be free for a call. | very polite
| positive sentence + negative tag | It's a great venue, isn't it? | falling tone = expecting agreement
| negative sentence + positive tag | You haven't met Ana, have you? | rising tone = real question
> Special tags: I'm late, aren't I? · Let's get a coffee, shall we? · Nobody came, did they?
> No do / does / did in indirect questions: Do you know when it starts? (not: when does it start)

=== EXERCISE 2 | Choose the form
? Choose the correct form.
1. Could you tell me where [the coffee is/is the coffee]? = the coffee is
2. I was wondering [whether you'd/would you] like to join us for lunch. = whether you'd
3. Great talk, [wasn't it/didn't it]? = wasn't it
4. You haven't been here before, [have you/haven't you]? = have you
5. Let's swap business cards, [shall we/don't we]? = shall we
6. Do you mind me asking [what you do/what do you do]? = what you do

=== READING · 1 OF 2 | The underrated power of chit-chat
> Many professionals, especially those who see themselves as introverts, regard small talk as a waste of time: polite noise before the real conversation begins. Research suggests they may be wrong. In one widely reported study, commuters who were asked to start a conversation with a stranger on their train reported a more pleasant journey than those who sat in silence — even though, beforehand, most had predicted the opposite.
> Small talk, it turns out, is not about information. Nobody really needs to know what you think of the weather or the conference coffee. What these exchanges do is signal something more important: I am friendly, I am safe to talk to, we might have something in common. They are the social equivalent of a handshake, and the bigger conversations — about projects, jobs and deals — tend to grow out of them.
> That doesn't mean everyone finds it easy. Breaking the ice with a stranger requires a small risk, and the most common fear is the awkward silence that follows a first question.

=== READING · 2 OF 2 | The underrated power of chit-chat
> Communication coaches recommend a few simple techniques. First, use the situation: a comment on something you both share ("The queue for coffee is impressive, isn't it?") is easier than an opinion about the world. Second, ask open questions — "What brought you here?" rather than "Are you enjoying it?" — and follow up on the answer instead of jumping to your own story. Third, listen for "free information": if someone mentions a recent trip or a new job, that is an invitation to ask more.
> Leaving a conversation is a skill too. "Lovely to meet you — I'm going to grab another coffee before the next session" is perfectly polite. Even better, offer something: "I was wondering whether I could put you in touch with a colleague who works on this."
> Finally, follow up within a day or two, while the memory is fresh. Mentioning a detail from your conversation shows you were really listening — and that, more than any elevator pitch, is what people remember.

=== READING · CHECK | True, false or not given?
? Read the article. Choose the right answer.
1. In the study, most commuters expected talking to a stranger to be pleasant. [True/False/Not given] = False
2. The writer says small talk is mainly about exchanging information. [True/False/Not given] = False
3. The commuters in the study were all introverts. [True/False/Not given] = Not given
4. Coaches suggest commenting on something you both share. [True/False/Not given] = True
5. "Free information" is a detail you can ask more about. [True/False/Not given] = True
6. The writer advises waiting a week before following up. [True/False/Not given] = False

=== READING · DISCUSS | Your answers
? Answer in your own words. Then compare with the model answer.
1. What does small talk really signal, according to the article? = That you are friendly and safe to talk to, and that you might have something in common.
2. Why is "What brought you here?" better than "Are you enjoying it?" = It is an open question, so the other person gives a longer answer you can follow up on; the other can be answered with just yes or no.
3. How can you leave a conversation politely? = Give a friendly reason, such as getting a coffee before the next session, or offer to connect the person with someone useful.
4. Which technique would help you most at your next event? = Open answer: for example, listening for free information, because I often run out of questions.

=== EXERCISE 3 | Make it polite
? Complete the indirect question or question tag.
1. Where is the main hall? — Could you tell me where the main hall ___? = is
2. What do you do? — Do you mind me asking what you ___? = do
3. Will you be free next week? — I was wondering ___ you'll be free next week. = whether / if
4. It's been a long day. — It's been a long day, ___ it? = hasn't
5. You don't work for Siemens. (I think) — You don't work for Siemens, ___ you? = do

=== SPEAKING · ROLE-PLAY | Practise networking
Your teacher plays three different people at a conference. You have two minutes with each one.
- Break the ice with a question tag about the room or the day.
- Ask two indirect questions and one open follow-up question.
- Leave the conversation politely and "move on" to the next person.

=== SPEAKING · DEBATE AND STORIES | Over to you
- Debate: "Small talk is a waste of time at work." Choose a side; your teacher takes the other side.
- Argue the opposite: if you love networking, argue that it's overrated — and vice versa.
- Tell your own story: someone you met by chance who became important in your life or career.

=== WRAP-UP | 60 seconds
In 60 seconds: give your elevator pitch — who you are, what you do and what you're looking for.`,
  shortTask: { instructions: "Complete each sentence with an indirect question word, a question tag, or an expression from the class.",
    questions: ["Could you tell me what time the session ___? (start)", "I was wondering ___ you'd like to meet for coffee.", "The keynote was excellent, ___ it?", "You've met Paula before, ___ you?", "A question about the venue is an easy way to break the ___.", "We hit it ___ immediately — we had so much in common.", "I'll follow ___ with an email on Monday.", "Let's keep in ___ on LinkedIn."],
    answers: ["starts", "whether / if", "wasn't", "haven't", "ice", "off", "up", "touch"] },
  longTask: { instructions: "Use at least four indirect questions and five expressions from the class.", writing: "Write a follow-up email to someone you met at a conference (real or imagined). Remind them of your conversation, mention a detail, and suggest a next step.", minWords: 180 },
  speakingTask: { questions: ["Record your 30-second elevator pitch.", "How do you feel about networking? Describe your best and worst networking moment."] },
},
/* ---------------------------------------------------------------- 24 */
{
  title: "Looking back, looking ahead",
  topic: "Reflection and next steps · unreal past (it's time, would rather, as if) · course review",
  slidesText: `=== Looking back, looking ahead
style: dark
sub: It's time we talked about what's next. I'd rather you told me the truth. Reflect on how far you've come — and plan where your English goes from here.

=== TODAY | By the end of this class, you can…
1) use the unreal past after it's time, would rather, as if / as though and suppose
2) reflect on your progress precisely and honestly
3) review key grammar and vocabulary from the C1 course
4) set clear goals for the next stage of your English

=== WARM-UP | Let's talk
- What can you do in English now that you couldn't do a year ago?
- Which class in this course did you enjoy most? Why?
- What still frustrates you about your English?

=== NEW WORDS · 1 OF 2 | Reflection and progress
| Expression | Meaning | Example
|---|
| come a long way | make a lot of progress | You've come a long way since January.
| take stock (of) | stop and think about a situation | Let's take stock of what we've achieved.
| a comfort zone | a situation where you feel safe | Presenting in English pushed me out of my comfort zone.
| a plateau | a period with no progress | Many learners hit a plateau at C1.
| hindsight | understanding something after it has happened | In hindsight, I should have started earlier.
| a milestone | an important stage | Passing the exam was a real milestone.
| set the bar high | have high standards | She always sets the bar high for herself.
| fine-tune | make small improvements | Now it's about fine-tuning your pronunciation.

=== NEW WORDS · 2 OF 2 | Goals
| Expression | Example
|---|
| a stretch goal | My stretch goal is to give a conference talk in English.
| measurable | Make your goals measurable: "read one book a month".
| keep up the momentum | How will you keep up the momentum after the course?
| hold yourself accountable | I hold myself accountable with a learning diary.
| lose track of | It's easy to lose track of your progress.
| next steps | Let's agree on next steps.

=== EXERCISE 1 | Choose the expression
? Choose the best expression.
1. You can't see it, but you've [come a long way/hit a plateau] since our first class. = come a long way
2. Every learner reaches a [plateau/milestone] where progress feels slow. = plateau
3. [In hindsight/A comfort zone], I should have practised speaking more. = In hindsight
4. Giving a presentation in English really pushed me out of my [comfort zone/stretch goal]. = comfort zone
5. A good goal is [measurable/fine-tuned]: "Watch one film a week in English." = measurable
6. After the course ends, it's hard to keep up the [momentum/hindsight]. = momentum

=== GRAMMAR · THE UNREAL PAST | Past form, present meaning
| Structure | Example | Meaning
|---|
| It's (high / about) time + subject + past simple | It's time we started planning. · It's high time I booked the exam. | We should do it now (it's late)
| would rather + subject + past simple | I'd rather you didn't record this. | I'd prefer you not to
| as if / as though + past simple | He talks as if he were an expert. | but he isn't
| suppose / supposing + past simple | Suppose you had a whole year off — what would you study? | imagine
> Same subject: I'd rather stay (infinitive). Different subject: I'd rather you stayed (past).
> Were is common after as if / suppose in formal English: as if he were the boss.

=== EXERCISE 2 | Choose the form
? Choose the correct form.
1. It's high time we [booked/book] the venue. = booked
2. I'd rather you [didn't tell/don't tell] anyone yet. = didn't tell
3. She speaks English as if she [were/is] a native speaker — but she learnt it at 30. = were
4. [Suppose/Unless] you lost your job tomorrow — what would you do? = Suppose
5. I'd rather [work/worked] from home tomorrow, if that's OK. = work
6. It's time you [took/take] a proper holiday. = took

=== READING · 1 OF 2 | The advanced plateau
> Teachers often notice the same pattern. Learners make fast, visible progress from A1 to B2: every month brings new tenses, new topics, new things they can suddenly do. Then, somewhere around C1, progress seems to stop. You understand almost everything, you can work in English, and yet you feel stuck. This is the advanced plateau, and it is completely normal.
> The reason is that progress at this level is mostly invisible. It no longer consists of learning a new tense but of fine-tuning: choosing a more precise word, a more natural collocation, a more diplomatic way to disagree. Each improvement is tiny; together they make the difference between English that works and English that impresses.
> In hindsight, many advanced learners say the plateau was not a wall but a change of game. "For years I studied as if I were still at school," says Piotr, a lawyer in Wrocław. "Grammar exercises, word lists. It was time I started using English for things I actually cared about."

=== READING · 2 OF 2 | The advanced plateau
> Piotr changed three things. He read one long article a week in his field and noted five expressions he would like to "steal". He recorded himself presenting a case, listened back and chose a single feature to improve each time — a sound, a linker, the speed. And he asked colleagues for honest feedback: "I'd rather you corrected me than let me repeat the same mistake for ten years."
> A year later, he gave a talk at an international conference. "Nobody noticed my English," he says. "That was the best compliment I've ever had."
> Experts say the key to escaping the plateau is to make progress visible again: keep a learning diary, set measurable stretch goals, and take stock every few months. Suppose you wrote a paragraph today and read it again in six months. Would you notice the difference? Probably yes — and that is exactly the evidence you need to keep going.

=== READING · CHECK | True, false or not given?
? Read the article. Choose the right answer.
1. Progress from A1 to B2 is usually easy to see. [True/False/Not given] = True
2. The writer says the advanced plateau is a sign that something is wrong. [True/False/Not given] = False
3. Piotr used to study in a school-like way. [True/False/Not given] = True
4. Piotr took a formal exam before the conference. [True/False/Not given] = Not given
5. Piotr asked his colleagues not to correct him. [True/False/Not given] = False
6. Experts suggest keeping a learning diary to make progress visible. [True/False/Not given] = True

=== READING · DISCUSS | Your answers
? Answer in your own words. Then compare with the model answer.
1. Why does progress seem to stop at C1? = Because improvements are now small and invisible, like better word choice and more natural collocations, rather than big new grammar points.
2. Why was "Nobody noticed my English" a compliment? = It meant his English was so natural that people focused on what he said, not on how he said it.
3. Which of Piotr's three changes is easiest to start this week? = Open answer: for example, reading one article a week and noting five expressions.
4. Write one measurable stretch goal for the next six months. = Open answer: for example, give a ten-minute presentation in English at work by June and record it.

=== EXERCISE 3 | Course review
? Choose the best answer. Each item is from an earlier C1 class.
1. [Admittedly/Likewise], the plan has weaknesses — but it's the best we have. = Admittedly
2. The account seems [to have been hacked/to hack] yesterday. = to have been hacked
3. [Owing to/Consequently] a strike, all flights were cancelled. = Owing to
4. We were [about to/on the point to] launch when the investor pulled out. = about to
5. It was [such/so] a convincing advert that I bought the product. = such
6. There's no point [arguing/to argue] about it now. = arguing

=== SPEAKING · TAKE STOCK | Your progress
- Describe how far you have come during this course. What milestone are you proudest of?
- What would you rather your teacher did more of (or less of) in the next course?
- It's time you… Finish the sentence for yourself — what should you start doing now?

=== SPEAKING · DEBATE AND STORIES | Over to you
- Debate: "After C1, you don't need lessons — just use the language." Choose a side; your teacher takes the other side.
- Argue the opposite of what you really think about grammar study.
- Tell your own story: the moment you first felt "I can really do this in English".

=== WRAP-UP | 60 seconds
In 60 seconds: tell us your plan for the next six months of English. Use it's time, would rather and at least three expressions from this course.`,
  shortTask: { instructions: "Complete each sentence with the unreal past, or an expression from the class.",
    questions: ["It's high time I ___ for the exam. (register)", "I'd rather you ___ the meeting until Monday. (postpone)", "He behaves as if he ___ the boss. (be)", "___ you could live anywhere — where would you go?", "You've come a long ___ since your first class.", "In ___, I should have started reading in English much earlier.", "Many advanced learners hit a ___ where progress feels slow.", "Let's take ___ of what we've learnt this year."],
    answers: ["registered", "postponed", "were / was", "Suppose / Supposing", "way", "hindsight", "plateau", "stock"] },
  longTask: { instructions: "Use the unreal past at least four times (it's time, would rather, as if, suppose) and expressions from at least three earlier classes.", writing: "Write a reflective letter to yourself: \"My English: where I was, where I am, where I'm going\". Describe your progress during the course and set three measurable goals.", minWords: 250 },
  speakingTask: { questions: ["Describe how your English has changed during this course. Give concrete examples.", "Explain your three goals for the next six months and how you'll hold yourself accountable.", "Which class from the course was most useful for your work or life, and why?"] },
},
];
