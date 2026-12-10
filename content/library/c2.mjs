/* C2 (Proficiency) course for the Psotek Classroom library: a syllabus and 12 classes, written as slides in the text format of
   src/classroom-slides.js (the same style as the teacher's own decks). Exercises carry their answers after " = ";
   every exercise works as a one-question quiz. Written for adults who already use English with ease and want mastery:
   nuance, style, rhetoric, idiom, and the confidence to handle any register. All texts are original.
   Build the SQL with: node content/build-slide-levels.mjs c1 c2 */

export const level = "C2";

export const syllabus = {
  intro: `Welcome to the C2 course. At this level you already understand almost everything you hear and read. What we work on now is mastery: choosing exactly the right word, hearing what is said between the lines, controlling tone and register, and using English with the elegance, humour and precision you have in your own language.

Every class has the same shape. A warm-up, sophisticated vocabulary and idiom, one advanced structure used for style and effect, a demanding article to read and analyse, exercises on the screen with instant feedback, and then extended speaking: debates, arguing the side you disagree with, analysing language, and telling stories that hold a room.

After each class you get homework: a short task (10–15 minutes), a substantial piece of writing (an essay, a review, a speech, a report or a letter) and a speaking task where you record 2–3 answers. Your teacher gives you detailed feedback on accuracy, range and style.

The aim of C2: you understand virtually everything with ease, summarise and reconstruct arguments from different sources, and express yourself spontaneously, very fluently and precisely, distinguishing finer shades of meaning even in the most complex situations.`,
  topics: [
    ["Choosing the right word", "Connotation, collocation and precision · intensifying and modifying adverbs (utterly, deeply, barely)."],
    ["Between the lines", "Irony, understatement and implication · substitution and ellipsis."],
    ["The road not taken", "Decisions and destiny in stories · the future in the past (was to have, was on the point of, would)."],
    ["Truth and evidence", "Science, scepticism and misinformation · advanced passives (having been, causative have / get)."],
    ["What's so funny?", "Humour, wit and wordplay across cultures · fronting for emphasis (Strange as it may seem…)."],
    ["Mind and memory", "How memory works and fails · the subjunctive and formal conditionals (were it not for, lest)."],
    ["The language of power", "Rhetoric, speeches and political language · parallelism and rhetorical devices."],
    ["Living with uncertainty", "Probability, prediction and risk · expressions of likelihood (bound to, in all likelihood)."],
    ["What is art worth?", "Value, taste and the art market · advanced relative clauses (whereby, much of which, in which case)."],
    ["Global challenges", "Climate, cooperation and responsibility · concession and contrast (albeit, notwithstanding, be that as it may)."],
    ["The good life", "Happiness, meaning and philosophy · verb patterns that change meaning (stop, remember, go on, mean)."],
    ["The pursuit of mastery", "Expertise, practice and talent · concision and style editing · course review."],
  ].map(([title, summary]) => ({ title, summary })),
};

export const classes = [
/* ---------------------------------------------------------------- 1 */
{
  title: "Choosing the right word",
  topic: "Connotation, collocation and precision · intensifying and modifying adverbs",
  slidesText: `=== Choosing the right word
style: dark
sub: Slim or skinny? Thrifty or stingy? Utterly or very? At C2 the right word isn't just correct — it's exactly what you mean.

=== TODAY | By the end of this class, you can…
1) choose between near-synonyms by connotation (positive, neutral, negative)
2) use intensifying and modifying adverbs with the right adjectives
3) recognise strong collocations and avoid "translated" English
4) edit a text for precision and tone

=== WARM-UP | Let's talk
- Which English word do you love? Which one annoys you?
- Is there a word in your language that you wish English had?
- Have you ever chosen the wrong word and caused a misunderstanding?

=== NEW WORDS · 1 OF 2 | Same meaning, different feeling
| Positive | Neutral | Negative
|---|
| slender | thin | skinny / scrawny
| thrifty | careful with money | stingy / tight-fisted
| assertive | direct | pushy / aggressive
| confident | self-assured | arrogant / cocky
| curious | interested | nosy
| determined | persistent | stubborn / pig-headed
| frank | honest | blunt / tactless
| youthful | young | childish / immature

=== NEW WORDS · 2 OF 2 | Adverb + adjective collocations
| Adverb | Typical partners
|---|
| utterly / absolutely | exhausted, ridiculous, convinced, devastated (extreme adjectives)
| deeply | grateful, concerned, moved, offended
| highly | likely, unlikely, recommended, qualified, controversial
| painfully | aware, slow, obvious, shy
| bitterly | disappointed, cold, opposed
| fully | aware, committed, booked
| wildly | inaccurate, popular, optimistic
| barely / scarcely | visible, legible, audible

=== EXERCISE 1 | Connotation
? Choose the word that fits the writer's attitude.
1. She's admirably [thrifty/stingy] — she saved for years and paid cash for the house. = thrifty
2. I didn't ask for his opinion. He's so [nosy/curious]! = nosy
3. A good negotiator needs to be [assertive/pushy] without being rude. = assertive
4. He refused to change one word of the report. He's incredibly [stubborn/determined]. = stubborn
5. Thank you for your [frank/blunt] feedback — it was exactly what I needed. = frank
6. The model looked dangerously [skinny/slender] in the photos. = skinny

=== GRAMMAR · INTENSIFYING AND MODIFYING ADVERBS | Gradable or extreme?
| Adjective type | Adverbs that work | Example
|---|
| gradable (tired, good, cold) | very, extremely, incredibly, a bit, rather, fairly | I'm extremely tired.
| extreme (exhausted, brilliant, freezing) | absolutely, utterly, totally, completely, really | I'm absolutely exhausted. (not: very exhausted)
| absolute (impossible, unique, perfect) | completely, almost, virtually, nearly | It's virtually impossible.
| both types | really, pretty, quite (meaning changes!) | quite good (= fairly) · quite brilliant (= completely)
> Strong collocations sound natural: deeply grateful, highly unlikely, bitterly disappointed. Others sound "translated": strongly grateful, highly disappointed.
> Downtoners: slightly, somewhat, marginally, mildly: The results were mildly encouraging.

=== EXERCISE 2 | Natural collocations
? Choose the more natural adverb.
1. I'm [deeply/highly] grateful for your support. = deeply
2. It's [highly/deeply] unlikely that they'll accept. = highly
3. We were [bitterly/strongly] disappointed by the decision. = bitterly
4. After the marathon I was [utterly/very] exhausted. = utterly
5. The early forecasts were [wildly/deeply] inaccurate. = wildly
6. The signature was [barely/highly] legible. = barely

=== READING · 1 OF 2 | The tyranny of "very"
> Every editor has a pet hate, and for many it is the word "very". It is not that the word is wrong; it is that it is so often a sign of a missing word. A "very big" house might be vast, sprawling or imposing — each of which tells the reader something different. A "very sad" person might be desolate, heartbroken or simply downcast. Reaching for "very" is often the moment a writer stops thinking.
> The same applies to tone. Two job references may contain identical facts and still send opposite messages. "She is determined and speaks her mind" and "She is stubborn and blunt" describe the same behaviour; the difference lies entirely in connotation. Skilled writers — and skilled readers — are acutely aware of this. Diplomats, lawyers and copywriters are paid, in part, to choose between words that a dictionary would call synonyms.

=== READING · 2 OF 2 | The tyranny of "very"
> For advanced learners of English, this is the final frontier. Grammar can be studied; vocabulary lists can be memorised. But knowing that one is "painfully aware" rather than "hurtfully aware", or that a proposal can be "highly controversial" but not "deeply controversial", comes largely from exposure: reading widely, listening carefully, and noticing which words keep company with which.
> None of this means that plain language is bad. On the contrary, the best writing is usually simple. But simplicity is not the same as vagueness. The aim is not to use rare words; it is to use exact ones.

=== READING · CHECK | True, false or not given?
? Read the article. Choose the right answer.
1. The writer thinks "very" is grammatically wrong. [True/False/Not given] = False
2. "Very" can be a sign that a more precise word is missing. [True/False/Not given] = True
3. The two job references describe different behaviour. [True/False/Not given] = False
4. Copywriters earn more than diplomats. [True/False/Not given] = Not given
5. The writer says collocations come largely from exposure. [True/False/Not given] = True
6. The writer recommends using rare words whenever possible. [True/False/Not given] = False

=== READING · DISCUSS | Your answers
? Answer in your own words. Then compare with the model answer.
1. Why does the writer call "very" a sign that the writer "stops thinking"? = Because instead of finding the exact word, the writer uses a general intensifier, so the meaning stays vague.
2. Explain the difference between the two job references. = They describe the same facts, but one uses positive words and the other negative words, so the reader gets opposite impressions.
3. What does the writer mean by "simplicity is not the same as vagueness"? = Good writing can use simple words, but they must still be precise; simple doesn't mean unclear.
4. Which word in your language is hardest to translate precisely into English? Why? = Open answer: for example, a word for a specific feeling or social situation that English describes only with a long phrase.

=== EXERCISE 3 | Replace "very"
? Write one word that replaces "very + adjective".
1. very tired → ___ = exhausted / shattered
2. very hungry → ___ = starving / ravenous
3. very small → ___ = tiny / minute
4. very cold → ___ = freezing / icy
5. very surprised → ___ = astonished / astounded / amazed
6. very angry → ___ = furious / livid

=== SPEAKING · SPIN DOCTORS | Same facts, new tone
Your teacher gives you a short, neutral description of a person or a product. Rewrite and present it twice: once as glowing praise, once as a harsh criticism — changing only the vocabulary, never the facts.

=== SPEAKING · DEBATE AND STORIES | Over to you
- Debate: "Plain English is always better than elegant English." Choose a side; your teacher takes the other side.
- Argue the opposite: defend the word "very".
- Tell your own story: a time one word changed the meaning of a whole message.

=== WRAP-UP | 60 seconds
In 60 seconds: describe your week without using "very", "good", "bad" or "nice".`,
  shortTask: { instructions: "Complete each sentence with one adverb or adjective from the class.",
    questions: ["I'm ___ grateful for everything you've done.", "It's ___ unlikely that the train will arrive on time.", "She was ___ disappointed not to get the job.", "The handwriting was ___ legible — I could hardly read it.", "He's not stingy, he's just ___ with money.", "After 14 hours of travel, I was ___ exhausted.", "The forecasts were ___ optimistic — sales fell by half.", "I'm painfully ___ that the deadline is tomorrow."],
    answers: ["deeply / extremely / truly", "highly", "bitterly", "barely / scarcely", "thrifty / careful", "utterly / absolutely / completely", "wildly", "aware"] },
  longTask: { instructions: "Use at least eight adverb + adjective collocations from the class and choose words carefully for connotation.", writing: "Write two short reviews of the same restaurant, hotel or product (150 words each): one enthusiastic, one critical. Use the same facts in both — change only the language.", minWords: 280 },
  speakingTask: { questions: ["Describe someone you know well twice: once positively, once negatively, without changing the facts.", "Which English word or phrase do you find most precise or most beautiful? Why?"] },
},
/* ---------------------------------------------------------------- 2 */
{
  title: "Between the lines",
  topic: "Irony, understatement and implication · substitution and ellipsis",
  slidesText: `=== Between the lines
style: dark
sub: "That's an interesting idea" may mean "That's a terrible idea." Understatement, irony and what people really mean — plus how to say more with fewer words.

=== TODAY | By the end of this class, you can…
1) recognise irony, understatement and implication
2) use substitution (so, not, one, do so) and ellipsis to avoid repetition
3) "translate" indirect English into what is really meant
4) use understatement yourself — appropriately

=== WARM-UP | Let's talk
- Is your culture direct or indirect? Give an example.
- Have you ever misunderstood a polite English phrase?
- When is it better not to say exactly what you think?

=== NEW WORDS · 1 OF 2 | Reading between the lines
| Expression | Meaning | Example
|---|
| understatement | saying something is less than it is | "It's a bit chilly" — at minus 20!
| irony / ironic | meaning the opposite of what you say | "Great weather for a picnic," he said, as the rain poured.
| tongue-in-cheek | not meant seriously | It was a tongue-in-cheek remark.
| a veiled threat / criticism | hidden but clear | The email contained a veiled threat.
| imply / infer | suggest indirectly / conclude | Are you implying I'm lying? · I inferred she was unhappy.
| a loaded question | a question with a hidden assumption | "Why do you always ignore me?" is a loaded question.
| beat about the bush | avoid saying something directly | Stop beating about the bush — what happened?
| take something literally | understand words in their basic meaning | Don't take it literally — it was a joke.

=== NEW WORDS · 2 OF 2 | What they say… and what they mean
| They say… | They probably mean…
|---|
| With the greatest respect… | I think you're wrong.
| That's a brave decision. | That's a foolish decision.
| I'll bear it in mind. | I'll forget it immediately.
| Not bad at all. | Very good.
| It's not quite what we had in mind. | We don't like it.
| Could we possibly consider…? | Please do this.

=== EXERCISE 1 | What do they mean?
? Choose the most likely real meaning.
1. "That's a very brave proposal, minister." [It's risky and probably foolish./It's courageous and excellent.] = It's risky and probably foolish.
2. "Not bad at all!" (after tasting your cake) [It's very good./It's mediocre.] = It's very good.
3. "I'll bear it in mind." [I probably won't do anything./I'll definitely do it.] = I probably won't do anything.
4. "With the greatest respect, I'm not sure that's right." [I disagree./I completely agree.] = I disagree.
5. "It's not quite what we had in mind." [We don't like it./We love it.] = We don't like it.
6. "The flight was a little bumpy." (everyone screamed) [It was terrifying./It was slightly uncomfortable.] = It was terrifying.

=== GRAMMAR · SUBSTITUTION AND ELLIPSIS | Saying more with less
| Device | Example
|---|
| so / not after think, hope, expect, suppose, afraid | Will it rain? — I hope not. · Is she coming? — I think so.
| one / ones for countable nouns | I'd like a coffee — a large one, please.
| do / do so for verb phrases | He promised to call, and he did. · She was asked to resign and did so.
| auxiliary only (ellipsis) | I can't swim, but my brother can. · She's finished, and so have I.
| to (infinitive ellipsis) | Do you want to come? — I'd love to.
| leaving out repeated words | Some agreed, others didn't. · I'll try, but I can't promise.
> "Do so" is formal: Staff wishing to leave early may do so on Fridays.
> Not: I don't hope so → I hope not. But: I don't think so (more natural than I think not).

=== EXERCISE 2 | Avoid the repetition
? Choose the best option.
1. Is the meeting cancelled? — I'm afraid [so/it]. = so
2. Will we miss the train? — I hope [not/don't]. = not
3. These shoes are too small. Have you got any bigger [ones/one]? = ones
4. Passengers wishing to upgrade may [do so/do it so] at the desk. = do so
5. She said she'd finish by five, and she [did/finished it]. = did
6. Would you like to join us? — I'd love [to/it]. = to

=== READING · 1 OF 2 | The art of not saying it
> A visitor to Britain, so the old joke goes, needs a translation guide not for the language but for the meanings. When a colleague says "I hear what you say", she means "I disagree and do not wish to discuss it further." When a manager says "Very interesting", he may well mean "That is nonsense." Such phrases are so familiar to some native speakers that they no longer notice them; to everyone else, they can be baffling.
> Linguists describe cultures as sitting on a scale from "low-context" to "high-context". In low-context communication, the message is in the words: what is said is what is meant. In high-context communication, much of the meaning lies in what is left unsaid — in the relationship, the tone, the timing, the silence. Neither is superior; each has its own rules and its own ways of being polite or rude.

=== READING · 2 OF 2 | The art of not saying it
> Understatement occupies an interesting position. To an outsider, describing a disastrous project as "not our finest hour" may sound evasive. To an insider, it signals both honesty and composure: everyone knows it was a disaster; saying so loudly would be undignified. Irony works similarly. It requires the listener to recognise the gap between the words and reality, and so it creates a small bond between those who get it — and excludes those who don't.
> For international teams, the lesson is not that everyone should adopt one style. It is that people should become fluent in noticing which style is in use, and, when the stakes are high, check. "Just so I'm clear — are you saying no?" may feel blunt. It is far less damaging than a misunderstanding.

=== READING · CHECK | True, false or not given?
? Read the article. Choose the right answer.
1. "I hear what you say" usually signals agreement. [True/False/Not given] = False
2. In low-context communication, meaning is mainly in the words. [True/False/Not given] = True
3. The writer says high-context cultures are more polite. [True/False/Not given] = False
4. Understatement can signal composure to insiders. [True/False/Not given] = True
5. Most international companies train staff in communication styles. [True/False/Not given] = Not given
6. The writer recommends checking meaning when the stakes are high. [True/False/Not given] = True

=== READING · DISCUSS | Your answers
? Answer in your own words. Then compare with the model answer.
1. Why can irony both include and exclude people? = Those who understand the gap between words and meaning share a moment of connection, while those who don't understand are left out.
2. Why might "not our finest hour" sound evasive to an outsider? = Because it seems to avoid admitting how bad things were, while insiders know it is an honest, calm admission.
3. What is the writer's advice for international teams? = Learn to notice which communication style is being used and ask directly to check when it really matters.
4. Is your culture closer to low-context or high-context? Give an example. = Open answer: for example, high-context, because people often refuse invitations indirectly instead of saying no.

=== EXERCISE 3 | Shorten it
? Write the short form that avoids repetition.
1. Are they coming? — I think they are coming. → I think ___. = so
2. Is it going to rain? — I hope it isn't going to rain. → I hope ___. = not
3. I can't speak Japanese, but my sister can speak Japanese. → …but my sister ___. = can
4. Would you like to come? — Yes, I'd like to come. → Yes, I'd like ___. = to
5. Tom has finished, and I have finished too. → Tom has finished, and so ___ I. = have

=== SPEAKING · DECODE IT | What did they really mean?
Your teacher reads out polite, indirect messages: an email from a client, feedback from a boss, a neighbour's note. Decode each one. Then reply — first directly, then with an understatement.

=== SPEAKING · DEBATE AND STORIES | Over to you
- Debate: "Indirect communication is just a polite form of dishonesty." Choose a side; your teacher takes the other side.
- Argue the opposite: if you prefer directness, defend understatement (and vice versa).
- Tell your own story: a time you completely missed what someone really meant.

=== WRAP-UP | 60 seconds
In 60 seconds: describe a recent disaster (big or small) using only understatement.`,
  shortTask: { instructions: "Complete each sentence with one word (substitution, ellipsis or a word from the class).",
    questions: ["Will the shop be open on Sunday? — I'm afraid ___.", "Is the boss angry? — I hope ___.", "I don't like the blue shirts, but I like the green ___.", "Employees who wish to work from home may do ___ on Fridays.", "Are you implying that I'm ___? (not telling the truth)", "Stop beating about the ___ and tell me what happened.", "Don't take it ___ — he was only joking.", "His comment was clearly tongue-in-___."],
    answers: ["not", "not", "ones", "so", "lying", "bush", "literally", "cheek"] },
  longTask: { instructions: "Use substitution and ellipsis to avoid repetition, and at least six expressions from the class.", writing: "Write an essay: \"Saying what you mean: is directness a virtue or a weakness in international communication?\" Use examples from your own working life.", minWords: 280 },
  speakingTask: { questions: ["Give an example of a phrase in your language or in English that means something very different from its literal meaning. Explain it.", "Describe a misunderstanding caused by indirect (or too direct) communication."] },
},
/* ---------------------------------------------------------------- 3 */
{
  title: "The road not taken",
  topic: "Decisions and destiny in stories · the future in the past",
  slidesText: `=== The road not taken
style: dark
sub: She was to become the youngest director in the company's history. He was on the point of resigning when the phone rang. Telling stories with a sense of destiny.

=== TODAY | By the end of this class, you can…
1) use the future in the past: was going to, was to, would, was about to, was on the point of
2) talk about plans that did or didn't happen: was to have…, was supposed to have…
3) tell a story with suspense and a sense of what came next
4) discuss fate, chance and decision-making

=== WARM-UP | Let's talk
- Do you believe in fate, or is everything chance and choice?
- Tell us about a plan that didn't happen. What did you do instead?
- What's the closest you've come to a completely different life?

=== NEW WORDS · 1 OF 2 | Fate and chance
| Expression | Meaning | Example
|---|
| a twist of fate | an unexpected change in events | By a twist of fate, we met again in Lisbon.
| be meant to be | be destined to happen | Some say their meeting was meant to be.
| a near miss | something bad that almost happened | The two planes had a near miss over the airport.
| sheer luck / pure chance | nothing but luck | We found the flat by sheer luck.
| a fork in the road | a point where you must choose | Graduation was a fork in the road for me.
| in the nick of time | at the last possible moment | The ambulance arrived in the nick of time.
| a foregone conclusion | a result that is certain in advance | The vote was a foregone conclusion.
| tempt fate | do something that may bring bad luck | Don't say it'll be sunny — you'll tempt fate.

=== NEW WORDS · 2 OF 2 | Storytelling phrases
| Phrase | Example
|---|
| Little did she know… | Little did she know that the stranger was her future boss.
| It was not until … that… | It was not until years later that I understood.
| As it turned out, … | As it turned out, the delay saved our lives.
| Had I known then what I know now, … | Had I known then what I know now, I'd have stayed.
| What happened next would change everything. | (suspense)

=== EXERCISE 1 | Fate and chance
? Choose the best expression.
1. We caught the last ferry [in the nick of time/a foregone conclusion]. = in the nick of time
2. Everyone knew she'd win — the result was [a foregone conclusion/a twist of fate]. = a foregone conclusion
3. I got the job by [sheer luck/a near miss] — the first candidate dropped out. = sheer luck
4. Don't book the champagne yet — you'll [tempt fate/be meant to be]. = tempt fate
5. Choosing between medicine and music was a real [fork in the road/nick of time]. = fork in the road
6. A cyclist and a bus had a [near miss/twist of fate] outside our office. = near miss

=== GRAMMAR · THE FUTURE IN THE PAST | Looking forward from the past
| Structure | Use | Example
|---|
| was / were going to | a plan or prediction in the past (often didn't happen) | We were going to move to Spain, but…
| would | the future seen from the past (narrative) | She didn't know then that she would never return.
| was / were to + infinitive | destiny: what really happened later (formal) | He was to become the most famous architect of his generation.
| was / were to have + past participle | a plan that did NOT happen (formal) | The wedding was to have taken place in June.
| was about to / on the point of + -ing | something very close to happening | I was on the point of leaving when she walked in.
| was supposed to | an expectation or arrangement not fulfilled | The report was supposed to be ready on Monday.

=== EXERCISE 2 | Choose the form
? Choose the correct form.
1. In 1990, she moved to London, where she [was to spend/was to have spent] the rest of her life. = was to spend
2. The concert [was to have taken/was to take] place in May, but it was cancelled. = was to have taken
3. I [was on the point of/was to] calling you when your message arrived. = was on the point of
4. He promised that he [would/will] always support us. = would
5. We [were going to/would] buy a house, but prices went up. = were going to
6. The train [was supposed to/was to have] arrive at nine — it came at eleven. = was supposed to

=== READING · 1 OF 2 | Two letters
> In the spring of 1983, a young engineer named Irena Kowal received two letters on the same day. The first offered her a position at a research institute in her home city — a respected, secure post that her parents had long hoped she would take. The second, from a small firm in Rotterdam she had written to almost on a whim, offered her a six-month contract working on flood barriers.
> She was on the point of accepting the first when her professor, an elderly man not known for sentimental advice, asked her a single question: "Which one will you be telling stories about in forty years?" She left for Rotterdam two weeks later.

=== READING · 2 OF 2 | Two letters
> The six-month contract was to become a career of almost four decades. Kowal would go on to lead teams designing coastal defences in three continents, and the methods she developed were to influence a generation of engineers. Her plan had been modest: she was going to save some money, improve her English and return home within a year. She was to have started at the institute the following autumn; the post was kept open for her for months.
> Asked late in her career whether she had any regrets, she laughed. "Of course. There's a version of me who stayed, who probably had a perfectly happy life. I think about her sometimes. But it was not until I was much older that I understood my professor's question. He wasn't asking which job was better. He was asking which life I wanted to have lived."
> (Irena Kowal is a fictional character.)

=== READING · CHECK | True, false or not given?
? Read the story. Choose the right answer.
1. Irena received both offers on the same day. [True/False/Not given] = True
2. Her parents wanted her to go to Rotterdam. [True/False/Not given] = False
3. Her professor was known for giving sentimental advice. [True/False/Not given] = False
4. She originally planned to stay in the Netherlands for about a year. [True/False/Not given] = True
5. She later married a Dutch engineer. [True/False/Not given] = Not given
6. The institute kept the job open for her for some time. [True/False/Not given] = True

=== READING · DISCUSS | Your answers
? Answer in your own words. Then compare with the model answer.
1. What did the professor's question really mean? = He was asking her to think about which choice would give her a more meaningful, interesting life to look back on, not which job was safer.
2. Find a sentence that tells us what really happened later (destiny). = For example: "The six-month contract was to become a career of almost four decades."
3. Find a sentence about a plan that did not happen. = "She was to have started at the institute the following autumn."
4. Which "version of you" do you sometimes think about? = Open answer: for example, the version who studied art instead of economics.

=== EXERCISE 3 | Complete the story
? Complete with one or two words.
1. I was ___ the point of giving up when I finally got an interview. = on
2. The bridge was to ___ been finished in 2020, but it opened in 2024. = have
3. Nobody knew then that he ___ become president. = would
4. We were ___ to fly on Monday, but the flight was cancelled. = going / supposed / due
5. That meeting was ___ change my life forever. = to

=== SPEAKING · STORYTELLERS | The moment everything changed
Tell the story of a decision — yours or invented — in 2 minutes. Use at least three future-in-the-past forms and one storytelling phrase. Build suspense!

=== SPEAKING · DEBATE AND STORIES | Over to you
- Debate: "Our lives are shaped more by chance than by our decisions." Choose a side; your teacher takes the other side.
- Argue the opposite: if you believe in fate, defend pure chance (and vice versa).
- Tell your own story: a near miss or a twist of fate in your life.

=== WRAP-UP | 60 seconds
In 60 seconds: tell us about a plan you had five years ago. What was going to happen — and what actually happened?`,
  shortTask: { instructions: "Complete each sentence with one or two words (future in the past and expressions from the class).",
    questions: ["We were ___ to go to Italy, but we went to Greece instead.", "The ceremony was to have ___ place on Friday, but it was postponed.", "I was on the ___ of leaving when the phone rang.", "She didn't know then that she ___ never see him again.", "That small café was ___ become a global chain.", "We arrived in the ___ of time — the doors were closing.", "By a twist of ___, we ended up working together.", "The result of the election was a foregone ___."],
    answers: ["going", "taken", "point", "would", "to", "nick", "fate", "conclusion"] },
  longTask: { instructions: "Use at least six future-in-the-past forms and storytelling phrases to build suspense.", writing: "Write a short story or a personal narrative: \"The day everything changed.\" It can be true or invented, but it must include a decision, a plan that didn't happen, and a sense of what was to come.", minWords: 280 },
  speakingTask: { questions: ["Tell the story of a plan you had that didn't happen. What were you going to do, and what happened instead?", "Do you believe some things are meant to be? Give an example from your life or from history."] },
},
/* ---------------------------------------------------------------- 4 */
{
  title: "Truth and evidence",
  topic: "Science, scepticism and misinformation · advanced passives",
  slidesText: `=== Truth and evidence
style: dark
sub: Having been peer-reviewed, the study was widely reported. Then it was found to be flawed. Evidence, doubt — and the passive at its most precise.

=== TODAY | By the end of this class, you can…
1) use advanced passive forms: having been done, being done, to have been done
2) use the causative: have / get something done, have someone do something
3) discuss evidence, scientific method and misinformation
4) evaluate a claim critically and explain your reasoning

=== WARM-UP | Let's talk
- What's a "fact" you believed for years that turned out to be false?
- Whom do you trust more: scientists, journalists or friends?
- How do you check whether something you read online is true?

=== NEW WORDS · 1 OF 2 | Evidence and research
| Expression | Meaning | Example
|---|
| peer review | checking of research by other experts | The paper hadn't been through peer review.
| a sample size | the number of people in a study | With a sample size of 12, the results mean little.
| correlation vs causation | things happening together vs one causing the other | Correlation does not imply causation.
| anecdotal evidence | based on personal stories, not research | The evidence is purely anecdotal.
| replicate | repeat a study and get the same result | Nobody has been able to replicate the findings.
| debunk | show a belief to be false | The myth has been debunked many times.
| cherry-pick | choose only the data that supports you | The report cherry-picked the best figures.
| a consensus | general agreement | There is a broad scientific consensus.

=== NEW WORDS · 2 OF 2 | Scepticism
| Expression | Example
|---|
| take with a grain of salt | Take miracle-diet claims with a grain of salt.
| too good to be true | If it sounds too good to be true, it probably is.
| jump to conclusions | Let's not jump to conclusions before the data is in.
| a red flag | No named authors is a red flag.
| keep an open mind | Keep an open mind, but ask for evidence.

=== EXERCISE 1 | Evidence vocabulary
? Choose the best word or phrase.
1. "My grandfather smoked and lived to 95" is [anecdotal evidence/peer review]. = anecdotal evidence
2. Other labs tried but couldn't [replicate/cherry-pick] the results. = replicate
3. Ice-cream sales and drownings both rise in summer — that's [correlation/causation], not proof. = correlation
4. The company [cherry-picked/debunked] the three best months and ignored the rest. = cherry-picked
5. A study with only 15 participants has a very small [sample size/consensus]. = sample size
6. An article with no sources and no author is a [red flag/grain of salt]. = red flag

=== GRAMMAR · ADVANCED PASSIVES | Precise and impersonal
| Form | Example
|---|
| -ing passive (being + pp) | I hate being lied to. · The data is still being analysed.
| perfect -ing passive (having been + pp) | Having been rejected twice, the paper was finally accepted.
| perfect infinitive passive (to have been + pp) | The results appear to have been manipulated.
| modal perfect passive | The error should have been noticed earlier.
| passive with two objects | The researchers were given a grant. / A grant was given to the researchers.
| prepositional verbs | The idea was laughed at. · The problem is being looked into.
> Causative: have / get + object + pp (someone else does it): We had the data checked by an independent lab.
> have + person + infinitive: I'll have my assistant send you the report. · get + person + to-infinitive: I got a colleague to check it.

=== EXERCISE 2 | Choose the passive form
? Choose the correct form.
1. [Having been tested/Having tested] on mice, the drug moved to human trials. = Having been tested
2. The figures seem [to have been altered/to have altered]. = to have been altered
3. Nobody likes [being criticised/criticising] in public. = being criticised
4. The mistake [should have been spotted/should have spotted] by the editor. = should have been spotted
5. We had the results [checked/to check] by an independent expert. = checked
6. The complaint is [being looked into/looking into] by our legal team. = being looked into

=== READING · 1 OF 2 | The study that wasn't
> In the late 1990s, a small study was published that claimed to have found a link between a common childhood vaccine and a serious developmental condition. It involved just twelve children. The findings were widely reported, and vaccination rates in several countries fell sharply in the years that followed.
> Over the next decade, the claim was examined in large studies involving hundreds of thousands of children. No link was found. Then it emerged that the original research had been seriously flawed and that the lead author had undisclosed conflicts of interest. The paper was eventually retracted by the journal, and the author was struck off the medical register. By then, however, the damage had been done: the myth had spread far beyond the reach of any correction, and outbreaks of diseases that had been almost eliminated were reported again.

=== READING · 2 OF 2 | The study that wasn't
> The case is now taught as a lesson in how science can be misused — but also in how it corrects itself. Science is not a collection of facts handed down from authority; it is a method for reducing error over time. Individual studies are often wrong. What makes a finding reliable is that it has been replicated, scrutinised and survived attempts to disprove it.
> For the public, the lesson is uncomfortable. Being sceptical is healthy; being sceptical of everything is not. A single dramatic study, however widely reported, should carry less weight than a consensus built on many. The question to ask is not "Is there a study that says this?" — there almost always is — but "What does the overall body of evidence say?"

=== READING · CHECK | True, false or not given?
? Read the article. Choose the right answer.
1. The original study involved a very large number of children. [True/False/Not given] = False
2. Later large studies found no link. [True/False/Not given] = True
3. The journal never withdrew the paper. [True/False/Not given] = False
4. The writer describes science as a method for reducing error. [True/False/Not given] = True
5. Vaccination rates have now fully recovered everywhere. [True/False/Not given] = Not given
6. The writer says we should be sceptical of everything. [True/False/Not given] = False

=== READING · DISCUSS | Your answers
? Answer in your own words. Then compare with the model answer.
1. In what sense does science "correct itself", according to the article? = Other researchers test claims in bigger studies; wrong findings are found out, retracted, and replaced by more reliable evidence.
2. Why had "the damage been done" even after the paper was retracted? = Because the false claim had already spread widely and people kept believing it, so fewer children were vaccinated.
3. What question does the writer recommend asking, and why? = "What does the overall body of evidence say?" — because one study can be wrong, but a consensus from many studies is far more reliable.
4. How do you decide whether to trust a health claim you read online? = Open answer: for example, I check who wrote it, whether it cites studies, and what official health bodies say.

=== EXERCISE 3 | Rewrite with a passive or causative
? Complete the second sentence so it means the same.
1. Someone appears to have deleted the files. — The files appear ___ deleted. = to have been
2. After they had rejected it twice, the journal accepted it. — ___ rejected twice, the paper was accepted. = Having been
3. An independent lab checked our results for us. — We ___ our results checked by an independent lab. = had / got
4. I don't like it when people interrupt me. — I don't like ___ interrupted. = being
5. Someone should have told us earlier. — We ___ told earlier. = should have been

=== SPEAKING · FACT-CHECKERS | True, false or unproven?
Your teacher gives you five claims (health, history, money, science). Decide what evidence you'd need, what red flags you see, and give a verdict: true, false or unproven.

=== SPEAKING · DEBATE AND STORIES | Over to you
- Debate: "Scientists should stay out of politics." Choose a side; your teacher takes the other side.
- Argue the opposite: defend anecdotal evidence — when is personal experience worth more than statistics?
- Tell your own story: a time you believed something that turned out to be false.

=== WRAP-UP | 60 seconds
In 60 seconds: explain the difference between correlation and causation with your own example.`,
  shortTask: { instructions: "Complete each sentence with the correct passive or causative form, or a word from the class.",
    questions: ["The data is still ___ analysed by the team.", "___ been warned twice, he was finally dismissed.", "The documents appear to have ___ destroyed.", "We're having the office ___ next week. (paint)", "I'll have my assistant ___ you the details. (send)", "No one has been able to ___ the original results.", "The myth has been ___ by scientists many times.", "Don't ___ to conclusions before you see the evidence."],
    answers: ["being", "Having", "been", "painted", "send", "replicate", "debunked", "jump"] },
  longTask: { instructions: "Use at least six advanced passive or causative forms and six expressions from the class.", writing: "Write an essay: \"In an age of misinformation, how should ordinary people decide what to believe?\" Refer to the article and give practical advice.", minWords: 280 },
  speakingTask: { questions: ["Describe a popular myth or false belief and explain how it was debunked.", "Whom do you trust for information about health or money? Why?"] },
},
/* ---------------------------------------------------------------- 5 */
{
  title: "What's so funny?",
  topic: "Humour, wit and wordplay across cultures · fronting for emphasis",
  slidesText: `=== What's so funny?
style: dark
sub: Funny as it may seem, humour is serious business. Why jokes don't translate — and how to front a sentence for effect.

=== TODAY | By the end of this class, you can…
1) use fronting for emphasis: Strange as it may seem…, Much as I like…, Try as I might…
2) talk about types of humour and wordplay
3) explain why jokes are hard to translate
4) tell an anecdote with timing and style

=== WARM-UP | Let's talk
- Who is the funniest person you know? What makes them funny?
- Can you tell a joke in English? Try one!
- Is there a type of humour you don't understand or don't like?

=== NEW WORDS · 1 OF 2 | Kinds of humour
| Expression | Meaning | Example
|---|
| dry / deadpan humour | jokes told with a serious face | His deadpan delivery had everyone in tears.
| self-deprecating | making fun of yourself | Her self-deprecating humour made her likeable.
| a pun | a joke using a word with two meanings | "I'm reading a book about glue — I can't put it down."
| slapstick | physical comedy | Slapstick works in every language.
| satire | humour criticising society or politics | The show is a sharp satire of office life.
| a punchline | the final, funny line of a joke | He forgot the punchline!
| a running joke | a joke repeated over time | The broken coffee machine became a running joke.
| fall flat | fail to make people laugh | My joke fell completely flat.

=== NEW WORDS · 2 OF 2 | Reacting to humour
| Expression | Example
|---|
| crack someone up | That video cracks me up every time.
| be in stitches | The audience was in stitches.
| keep a straight face | I couldn't keep a straight face.
| see the funny side | Eventually, she saw the funny side.
| an acquired taste | British humour is an acquired taste.
| tongue in cheek | It was said tongue in cheek.

=== EXERCISE 1 | Humour vocabulary
? Choose the best word or phrase.
1. "I used to be a banker, but I lost interest." This is a [pun/slapstick]. = pun
2. Nobody laughed. My joke [fell flat/cracked me up]. = fell flat
3. She makes fun of her own terrible cooking — very [self-deprecating/deadpan]. = self-deprecating
4. The comedian said it with a completely serious face — a perfect [deadpan/punchline] delivery. = deadpan
5. The play makes fun of politicians — it's a brilliant [satire/running joke]. = satire
6. The speech was so funny that we were [in stitches/an acquired taste]. = in stitches

=== GRAMMAR · FRONTING | Moving words to the front for emphasis
| Structure | Meaning | Example
|---|
| Adjective / adverb + as / though + subject + verb | although | Strange as it may seem, I've never seen the sea. · Hard though she tried, she failed.
| Much as + clause | although (strong feeling) | Much as I admire him, I can't agree.
| Try as + subject + might | however hard … tried | Try as I might, I couldn't remember her name.
| Object or complement fronted | contrast or emphasis | That I can accept. What I can't accept is the lying.
| Adverbial + inverted verb (place) | dramatic description | On the stage stood a single chair. · Into the room walked the CEO.
> These structures are mainly written or rhetorical. In speech, use them sparingly for effect.

=== EXERCISE 2 | Choose the fronted form
? Choose the correct form.
1. [Strange as it may seem/As strange it may seem], I've never eaten pizza. = Strange as it may seem
2. [Much as I like/As much I like] him, I wouldn't lend him money. = Much as I like
3. [Try as I might/As I might try], I couldn't open the jar. = Try as I might
4. [Tired though she was/Though tired she was], she finished the report. = Tired though she was
5. In the corner [sat an old man/an old man sat it]. = sat an old man
6. [Funny as/Funny though as] it sounds, it's true. = Funny as

=== READING · 1 OF 2 | Lost in translation
> Of all the things that do not survive translation, humour may be the most fragile. A joke that brings a room to tears in one language can be met with polite confusion in another. Puns are the most obvious casualty — a joke that depends on one word having two meanings rarely finds an equivalent — but they are far from the only one.
> Much humour depends on shared knowledge: of politicians, of television programmes, of the small absurdities of daily life in a particular place. A joke about a notoriously unreliable train line only works if you have stood on its platform. Other humour depends on shared rules about what is and isn't said. Self-deprecation, for instance, is a staple of humour in some cultures; in others, a speaker who mocks himself may simply be seen as lacking confidence.

=== READING · 2 OF 2 | Lost in translation
> Researchers who study humour suggest that, at its core, much of it involves a "benign violation": something that breaks a rule or expectation, but in a way that feels safe. The violation must be noticeable; the safety must be felt. What counts as a violation, and what counts as safe, varies enormously between cultures, generations and even offices. Hence the comedian who is beloved in one country and considered offensive in another.
> For speakers of a second language, humour is often the last skill to arrive. Strange as it may seem, being able to make a native speaker laugh is a more reliable sign of fluency than any exam result. And try as we might, we cannot fully force it. It comes from listening — to what people find funny, when they laugh, and, just as importantly, when they don't.

=== READING · CHECK | True, false or not given?
? Read the article. Choose the right answer.
1. Puns are the only kind of humour that doesn't translate. [True/False/Not given] = False
2. Some humour depends on knowledge of a particular place. [True/False/Not given] = True
3. Self-deprecation is seen positively in all cultures. [True/False/Not given] = False
4. A "benign violation" breaks an expectation in a way that feels safe. [True/False/Not given] = True
5. Most comedians perform in more than one language. [True/False/Not given] = Not given
6. The writer says humour is often the last skill to come in a second language. [True/False/Not given] = True

=== READING · DISCUSS | Your answers
? Answer in your own words. Then compare with the model answer.
1. Explain the idea of a "benign violation" with your own example. = Something unexpected or slightly wrong that doesn't hurt anyone, for example a serious newsreader accidentally sneezing in the middle of a dramatic story.
2. Why might a self-deprecating speaker seem unconfident in some cultures? = Because in those cultures people don't usually criticise themselves in public, so it seems like real insecurity rather than a joke.
3. Why does the writer think making someone laugh is a sign of fluency? = Because humour needs a deep understanding of language, culture, timing and what is acceptable — more than any exam tests.
4. Is there a type of humour from your country that foreigners don't understand? = Open answer: for example, jokes about bureaucracy or a famous old film that everyone quotes.

=== EXERCISE 3 | Rewrite with fronting
? Complete the second sentence so it means the same.
1. Although it may sound strange, I hate chocolate. — Strange ___ may sound, I hate chocolate. = as it
2. However hard I tried, I couldn't stop laughing. — Try as ___, I couldn't stop laughing. = I might
3. Although I respect her, I disagree. — Much ___ her, I disagree. = as I respect
4. Although he was exhausted, he kept going. — Exhausted ___ was, he kept going. = though he / as he
5. A tall stranger stood at the door. — At the door ___ a tall stranger. = stood

=== SPEAKING · STAND-UP | Tell a funny story
Tell a short, true anecdote about something embarrassing or absurd that happened to you. Use at least one fronted structure. Focus on timing: pause before the punchline!

=== SPEAKING · DEBATE AND STORIES | Over to you
- Debate: "Some subjects should never be joked about." Choose a side; your teacher takes the other side.
- Argue the opposite: defend puns as the highest form of wit.
- Tell your own story: a joke that fell flat in a different culture.

=== WRAP-UP | 60 seconds
In 60 seconds: describe the humour of your country to a foreigner. Use at least two fronted structures.`,
  shortTask: { instructions: "Complete each sentence with one word.",
    questions: ["Strange ___ it may seem, I've never been abroad.", "___ as I like my job, I need a break.", "Try as I ___, I couldn't remember the punchline.", "Tired ___ she was, she went to the party.", "My joke fell completely ___.", "I couldn't keep a straight ___ when he walked in wearing that hat.", "The comedian's dry, ___ delivery was brilliant.", "That video cracks me ___ every time."],
    answers: ["as", "Much", "might", "though / as", "flat", "face", "deadpan", "up"] },
  longTask: { instructions: "Use at least four fronted structures and six expressions from the class.", writing: "Write an article for an international magazine: \"Why my country's humour doesn't travel (and why it should).\" Include examples and explain them for foreign readers.", minWords: 280 },
  speakingTask: { questions: ["Tell a short, funny story about something that happened to you. Focus on timing.", "What makes you laugh? Describe your favourite comedian, show or type of humour."] },
},
/* ---------------------------------------------------------------- 6 */
{
  title: "Mind and memory",
  topic: "How memory works and fails · the subjunctive and formal conditionals",
  slidesText: `=== Mind and memory
style: dark
sub: Were it not for our memories, we would not know who we are. Yet memory is far less reliable than we think. The mind — and formal English at its most precise.

=== TODAY | By the end of this class, you can…
1) use the subjunctive: It's essential that he be…, I insist that she leave…
2) use formal conditionals: Were it not for…, Had it not been for…, lest…
3) talk about memory, the brain and learning
4) discuss how reliable memory really is

=== WARM-UP | Let's talk
- What is your earliest memory? How sure are you that it's real?
- Do you have a good memory for names, faces or numbers?
- What techniques do you use to remember new English words?

=== NEW WORDS · 1 OF 2 | Memory
| Expression | Meaning | Example
|---|
| a vivid memory | a very clear memory | I have a vivid memory of my first day at school.
| a hazy / vague recollection | an unclear memory | I have only a hazy recollection of the party.
| jog someone's memory | help someone remember | Maybe this photo will jog your memory.
| on the tip of my tongue | almost remembered | Her name is on the tip of my tongue.
| ring a bell | seem familiar | Does the name Kowalski ring a bell?
| a photographic memory | the ability to remember everything exactly | He claims to have a photographic memory.
| commit to memory | learn by heart | Actors commit hundreds of lines to memory.
| slip someone's mind | be forgotten | Sorry, the meeting completely slipped my mind.

=== NEW WORDS · 2 OF 2 | The brain and learning
| Expression | Example
|---|
| retain information | We retain more when we test ourselves.
| spaced repetition | Spaced repetition is the best way to learn vocabulary.
| cognitive decline | Exercise may slow cognitive decline.
| a false memory | Under pressure, witnesses can form false memories.
| absent-minded | My absent-minded uncle lost his keys three times today.

=== EXERCISE 1 | Memory vocabulary
? Choose the best word or phrase.
1. I know his name — it's on the [tip of my tongue/vivid memory]! = tip of my tongue
2. Sorry I didn't call — it completely [slipped my mind/rang a bell]. = slipped my mind
3. "Anna Nowak"? Hmm, the name [rings a bell/jogs my memory], but I can't place her. = rings a bell
4. I have only a [hazy/photographic] recollection of that night. = hazy
5. Reviewing words after one day, then a week, then a month is called [spaced repetition/cognitive decline]. = spaced repetition
6. Maybe looking at the old photos will [jog your memory/commit to memory]. = jog your memory

=== GRAMMAR · THE SUBJUNCTIVE | Formal demands and necessity
| Structure | Example
|---|
| verb + that + subject + base form: insist, demand, recommend, suggest, request, propose | The doctor recommended that he rest for a week. · I insist that she be told.
| adjective + that + subject + base form: essential, vital, crucial, important, imperative | It's essential that every witness be interviewed separately.
| negative: not + base form | They requested that the press not be informed.
| were for all persons (formal hypothesis) | If I were you… · If she were here…
> British English often uses should instead: It's essential that every witness should be interviewed.
> The subjunctive form is the same for every person: he be, she leave, it not be.

=== GRAMMAR · FORMAL CONDITIONALS | Inversion and lest
| Structure | Meaning | Example
|---|
| Were + subject + to + infinitive | If … were to | Were the company to fail, thousands would lose their jobs.
| Were it not for + noun | If … didn't exist (present) | Were it not for my notes, I'd remember nothing.
| Had it not been for + noun | If … hadn't happened (past) | Had it not been for the witness, he'd have been convicted.
| Should + subject + verb | If by chance | Should you remember anything else, call us.
| lest + subject + (should) + verb | so that … not (very formal) | She wrote it down lest she forget.

=== EXERCISE 2 | Subjunctive and formal conditionals
? Choose the correct form.
1. The judge insisted that the witness [be/is] questioned again. = be
2. It is vital that she [not tell/doesn't tells] anyone. = not tell
3. [Were it not for/Had it not been] my diary, I'd forget everything. = Were it not for
4. [Had it not been for/Were it not for] the alarm, we would all have died. = Had it not been for
5. [Should you/If you should to] need anything, please ask. = Should you
6. He repeated the number [lest he forget/lest he forgets] it. = lest he forget

=== READING · 1 OF 2 | The unreliable witness
> We tend to imagine memory as a recording: an accurate copy of events that we can replay at will. Decades of research suggest that it is nothing of the kind. Each time we recall a memory, we reconstruct it, and in doing so we can change it — adding details, merging events, filling gaps with what seems plausible.
> In a series of classic experiments, participants watched film of a car accident and were then asked how fast the cars were going when they "hit" or "smashed into" each other. Those who heard "smashed" gave higher estimates of speed. A week later, they were also more likely to remember seeing broken glass — although there had been none. A single word had altered what they believed they had seen.

=== READING · 2 OF 2 | The unreliable witness
> Other researchers have gone further, showing that it is possible to implant entirely false memories. In some studies, a significant minority of participants came to "remember" childhood events — such as being lost in a shopping centre — that had never happened, after being told about them by family members. Many described these invented events in vivid detail and with complete confidence.
> The implications are serious, particularly for the courts. Eyewitness testimony is extremely persuasive to juries, yet mistaken identification has been a factor in many wrongful convictions that were later overturned by DNA evidence. Researchers now recommend that witnesses be interviewed as soon as possible, that leading questions be avoided, and that confidence never be treated as proof of accuracy. Were it not for this research, many more innocent people might still be in prison.

=== READING · CHECK | True, false or not given?
? Read the article. Choose the right answer.
1. Research shows memory works like an accurate recording. [True/False/Not given] = False
2. The word "smashed" led to higher speed estimates. [True/False/Not given] = True
3. There was broken glass in the accident film. [True/False/Not given] = False
4. All participants accepted the false childhood memories. [True/False/Not given] = False
5. Most wrongful convictions involve false confessions. [True/False/Not given] = Not given
6. Researchers say confident witnesses are always accurate. [True/False/Not given] = False

=== READING · DISCUSS | Your answers
? Answer in your own words. Then compare with the model answer.
1. What does it mean that memory is "reconstructed"? = Each time we remember, we rebuild the memory and can change it, so it isn't a fixed copy of what happened.
2. Why is the "smashed / hit" experiment important? = It shows that the words used in a question can change what people remember, even adding details that never existed.
3. Why should confidence "never be treated as proof of accuracy"? = Because people can be completely confident about false memories, as the experiments showed.
4. What is one memory you're sure about but might have reconstructed? = Open answer: for example, a childhood holiday that I may "remember" partly from family photos and stories.

=== EXERCISE 3 | Rewrite formally
? Complete the second sentence so it means the same.
1. He must be told immediately. — It is essential that he ___ told immediately. = be
2. If it weren't for my phone, I'd forget every appointment. — Were it not ___ my phone, I'd forget every appointment. = for
3. If the witness hadn't come forward, he'd have gone to prison. — Had it not ___ for the witness, he'd have gone to prison. = been
4. If you have any questions, please contact me. — ___ you have any questions, please contact me. = Should
5. She wrote it down so that she wouldn't forget. — She wrote it down lest she ___. = forget / should forget

=== SPEAKING · WITNESS | What did you see?
Your teacher shows a picture for 20 seconds, then hides it. Answer questions about it — some of them "leading". Then look again: how many details did you invent?

=== SPEAKING · DEBATE AND STORIES | Over to you
- Debate: "Eyewitness evidence alone should never be enough to convict someone." Choose a side; your teacher takes the other side.
- Argue the opposite: defend a perfect memory as a curse, not a gift.
- Tell your own story: a memory you and someone else remember completely differently.

=== WRAP-UP | 60 seconds
In 60 seconds: give advice to a new learner on remembering vocabulary. Use at least two subjunctive forms (It's essential that…, I'd recommend that…).`,
  shortTask: { instructions: "Complete each sentence with one word.",
    questions: ["The doctor recommended that she ___ for a few days. (rest)", "It is crucial that nobody ___ the building. (leave)", "___ it not for your help, I would have failed.", "Had it not ___ for the rain, we'd have won.", "___ you change your mind, please let us know.", "Her name is on the tip of my ___.", "Sorry, your birthday completely slipped my ___.", "Does the name Zieliński ring a ___?"],
    answers: ["rest", "leave", "Were", "been", "Should", "tongue", "mind", "bell"] },
  longTask: { instructions: "Use at least four subjunctive forms and three formal conditionals.", writing: "Write a formal report with recommendations: \"How police and courts should handle eyewitness evidence.\" Use the research from the class.", minWords: 280 },
  speakingTask: { questions: ["Describe your earliest memory. How sure are you that it is accurate?", "What do you recommend that people do to learn and remember a language? Use at least two subjunctive forms."] },
},
/* ---------------------------------------------------------------- 7 */
{
  title: "The language of power",
  topic: "Rhetoric, speeches and political language · parallelism and rhetorical devices",
  slidesText: `=== The language of power
style: dark
sub: We will not hesitate, we will not waver, and we will not fail. How great speeches work — and how to use rhetoric yourself.

=== TODAY | By the end of this class, you can…
1) recognise and use rhetorical devices: the rule of three, parallelism, antithesis, rhetorical questions
2) analyse political and business language: euphemism, spin, vagueness
3) talk about power, persuasion and public speaking
4) write and deliver a short, powerful speech

=== WARM-UP | Let's talk
- What's a famous speech you remember? Why does it stay with you?
- Do you trust politicians who are good speakers more or less?
- Have you ever had to give a speech? How did it go?

=== NEW WORDS · 1 OF 2 | Rhetorical devices
| Device | What it is | Example
|---|
| the rule of three (tricolon) | a list of three for rhythm | Faster, cheaper, better.
| parallelism | repeating a grammatical pattern | We came to listen, we came to learn, we came to act.
| antithesis | putting opposites side by side | Not a cost, but an investment.
| anaphora | repeating the opening words | We shall fight… we shall fight… we shall fight…
| a rhetorical question | a question with no answer expected | Who among us has not made a mistake?
| alliteration | repeating first sounds | Bold, brave and brilliant.
| a soundbite | a short, quotable phrase | The speech was full of catchy soundbites.

=== NEW WORDS · 2 OF 2 | Political and corporate language
| Expression | Meaning | Example
|---|
| a euphemism | a soft word for something unpleasant | "Rightsizing" is a euphemism for layoffs.
| spin | presenting facts in a favourable way | The government put a positive spin on the figures.
| a U-turn | a complete change of policy | The minister made an embarrassing U-turn.
| sit on the fence | refuse to take a side | Stop sitting on the fence — what's your view?
| toe the party line | follow the official position | She refused to toe the party line.
| rally support | gather support | He toured the country to rally support.

=== EXERCISE 1 | Name the device
? Choose the device.
1. "Not because it is easy, but because it is hard." [antithesis/alliteration] = antithesis
2. "Education, education, education." [rule of three/euphemism] = rule of three
3. "Can we really afford to wait any longer?" [rhetorical question/soundbite] = rhetorical question
4. "Collateral damage" instead of "civilian deaths" [euphemism/parallelism] = euphemism
5. "Proud, prepared and powerful." [alliteration/antithesis] = alliteration
6. "We will build. We will grow. We will win." [anaphora/U-turn] = anaphora

=== GRAMMAR · PARALLELISM | Balanced structures
| Unbalanced | Balanced (parallel)
|---|
| We need to cut costs, improving quality and more customers. | We need to cut costs, improve quality and win customers.
| She is talented, works hard and has ambition. | She is talented, hard-working and ambitious.
| Not only for profit but also we do it for people. | Not only for profit, but also for people.
| It's better to try and fail than not trying at all. | It's better to try and fail than not to try at all.
> In a list or contrast, keep the same form: all verbs, all -ing, all adjectives, all nouns, all clauses.
> Correlatives need parallel parts: either … or, neither … nor, both … and, not only … but also, not … but.

=== EXERCISE 2 | Make it parallel
? Choose the option that keeps the structure parallel.
1. We aim to listen, to learn and [to act/acting]. = to act
2. The plan is ambitious, affordable and [realistic/it can be done]. = realistic
3. She is admired not for her wealth but [for her courage/because she is brave]. = for her courage
4. He enjoys reading, writing and [playing chess/to play chess]. = playing chess
5. We will either win together or [lose together/together we lose]. = lose together
6. It's not about who you know, but [what you know/your knowledge]. = what you know

=== READING · 1 OF 2 | The anatomy of a great speech
> Some of the most quoted speeches in history are remarkably short. Their power rarely lies in new information; audiences often know the facts already. It lies in structure, rhythm and the precise moment at which a speaker turns a situation into a story.
> Classical rhetoric identified three means of persuasion. Ethos is the speaker's credibility: why should we listen to you? Pathos is the emotional appeal: why should we care? Logos is the argument itself: why is it true? The greatest speeches weave all three together. A leader who has only logos sounds like a spreadsheet; one who has only pathos sounds like a demagogue.

=== READING · 2 OF 2 | The anatomy of a great speech
> The techniques are surprisingly consistent across centuries. Speakers group ideas in threes, because three feels complete. They use antithesis to make choices sound stark and simple: not this, but that. They repeat key phrases until they become refrains, giving listeners something to hold on to. And they end not with a summary but with an image or a call to action.
> Such techniques are, of course, morally neutral. The same devices that have inspired movements for freedom have also been used to stir hatred. This is precisely why learning to recognise rhetoric matters. A listener who can see how a speech is built is far harder to manipulate than one who simply feels its effect. The aim is not to become immune to great speeches, but to be moved by them with our eyes open.

=== READING · CHECK | True, false or not given?
? Read the article. Choose the right answer.
1. Many famous speeches are quite short. [True/False/Not given] = True
2. Great speeches usually present a lot of new information. [True/False/Not given] = False
3. Ethos is about the speaker's credibility. [True/False/Not given] = True
4. The writer says rhetorical techniques are always used for good. [True/False/Not given] = False
5. Most politicians write their own speeches. [True/False/Not given] = Not given
6. The writer wants listeners to recognise how speeches are built. [True/False/Not given] = True

=== READING · DISCUSS | Your answers
? Answer in your own words. Then compare with the model answer.
1. Explain ethos, pathos and logos in your own words. = Ethos is why we trust the speaker, pathos is how the speaker makes us feel, and logos is the logic and evidence of the argument.
2. What does the writer mean by "only logos sounds like a spreadsheet"? = A speech with only facts and logic, without emotion or personality, feels dry and doesn't move people.
3. Why are rhetorical techniques "morally neutral"? = They can be used for good or bad purposes; the technique itself isn't good or evil.
4. Think of a speech or advert you remember. Which devices did it use? = Open answer: for example, a sports advert using a rule of three and a final call to action.

=== EXERCISE 3 | Spot the euphemism
? Write the plain meaning.
1. "We're letting you go." = You're fired. / You're dismissed.
2. "Negative growth" = a fall / a decline / a loss
3. "Between jobs" = unemployed / out of work
4. "Enhanced interrogation techniques" = torture
5. "A pre-owned car" = a used car / a second-hand car

=== SPEAKING · THE SPEECH | Ninety seconds to persuade
Write and deliver a 90-second speech on a cause you care about. Use the rule of three, one antithesis, one rhetorical question and an ending image or call to action. Your teacher identifies the devices.

=== SPEAKING · DEBATE AND STORIES | Over to you
- Debate: "Great speakers make dangerous leaders." Choose a side; your teacher takes the other side.
- Argue the opposite: defend sitting on the fence — when is it wise not to take a side?
- Tell your own story: a time a speech, a teacher or a manager really moved you to act.

=== WRAP-UP | 60 seconds
In 60 seconds: translate a piece of corporate or political spin you've heard into plain English.`,
  shortTask: { instructions: "Complete each sentence with one word from the class.",
    questions: ["\"Rightsizing\" is just a ___ for firing people.", "The government put a positive ___ on the bad figures.", "After the protests, the minister made a complete ___-turn.", "Stop sitting on the ___ and tell us what you think.", "She refused to toe the party ___.", "\"Who among us has never failed?\" is a ___ question.", "Grouping ideas in threes is called the rule of ___.", "We need to cut costs, improve quality and ___ new customers. (parallel verb)"],
    answers: ["euphemism", "spin", "U", "fence", "line", "rhetorical", "three", "win / attract / find"] },
  longTask: { instructions: "Use the rule of three, parallelism, antithesis, a rhetorical question and an ending call to action.", writing: "Write a speech (to be given at a conference, a wedding, a company event or a protest) on a topic you care about. Then add a short paragraph analysing the devices you used.", minWords: 280 },
  speakingTask: { questions: ["Deliver the opening 60 seconds of a speech on a cause you care about.", "Analyse a famous speech or advert: which rhetorical devices make it work?"] },
},
/* ---------------------------------------------------------------- 8 */
{
  title: "Living with uncertainty",
  topic: "Probability, prediction and risk · expressions of likelihood",
  slidesText: `=== Living with uncertainty
style: dark
sub: The project is bound to be delayed. In all likelihood, prices will rise. There's a slim chance we'll be wrong. Talking precisely about what might happen.

=== TODAY | By the end of this class, you can…
1) express degrees of probability precisely: bound to, in all likelihood, there's a slim chance…
2) talk about forecasting, risk and uncertainty
3) evaluate predictions and the people who make them
4) make a careful forecast about your own field

=== WARM-UP | Let's talk
- How good are you at predicting things — elections, sports results, prices?
- Do you check the weather forecast? Do you trust it?
- Is it better to be confidently wrong or cautiously right?

=== NEW WORDS · 1 OF 2 | Uncertainty and forecasting
| Expression | Meaning | Example
|---|
| a forecast / to forecast | a prediction based on data | The forecast is for slow growth.
| a margin of error | the range in which a figure may be wrong | The poll has a margin of error of 3%.
| a worst-case scenario | the worst possible outcome | In the worst-case scenario, we lose the contract.
| a long shot | something unlikely to succeed | It's a long shot, but it's worth applying.
| odds-on / the odds are | very likely / it's likely that | She's odds-on to get the job.
| unforeseen | not expected | Unforeseen costs doubled the budget.
| a black swan | a rare, unpredictable event with a huge impact | The pandemic was a classic black swan.
| hedge (against) | protect against risk | Gold is often seen as a hedge against inflation.

=== NEW WORDS · 2 OF 2 | The scale of likelihood
| How likely? | Expressions
|---|
| certain | bound to, sure to, certain to, there's no doubt that
| very likely | in all likelihood, there's every chance that, odds-on, it's highly probable that
| possible | may well, could well, there's a fair chance that
| unlikely | there's a slim / remote chance that, it's doubtful whether, I doubt…
| impossible | there's no chance that, not a hope (informal)
> may well / could well = quite likely (stronger than may): The meeting may well run late.

=== EXERCISE 1 | Uncertainty vocabulary
? Choose the best word or phrase.
1. Winning the lottery is a [long shot/forecast], but people keep trying. = long shot
2. The poll says 52%, with a [margin of error/black swan] of 3%. = margin of error
3. Nobody predicted the crash — it was a true [black swan/worst-case scenario]. = black swan
4. [Unforeseen/Odds-on] problems delayed the launch by six months. = Unforeseen
5. Let's plan for the [worst-case scenario/long shot] — what if we lose both clients? = worst-case scenario
6. Many investors buy gold as a [hedge/forecast] against inflation. = hedge

=== GRAMMAR · EXPRESSIONS OF LIKELIHOOD | Patterns
| Expression | Pattern | Example
|---|
| bound / sure / certain / likely / unlikely | subject + be + adj + to-infinitive | Prices are bound to rise. · She's unlikely to accept.
| there's every / a slim / a good chance | that + clause | There's every chance that we'll finish early.
| in all likelihood / in all probability | adverbial, + clause | In all likelihood, the vote will be close.
| may well / could well / might well | modal + well + infinitive | The meeting may well be cancelled.
| it's doubtful whether / I doubt (that) | + clause | It's doubtful whether the plan will work.
| the chances / odds are (that) | + clause | The odds are that he'll be late again.
> Not: It is bound that… — use: It is bound to… / Something is bound to…
> "probable" in the pattern: It is probable that… (not: He is probable to…)

=== EXERCISE 2 | Choose the right pattern
? Choose the correct form.
1. The train is [bound to/bound that it will] be late. = bound to
2. There's [every chance/every chances] that she'll win. = every chance
3. It's [doubtful whether/doubtful to] the deal will survive. = doubtful whether
4. [In all likelihood/In all likely], the meeting will be postponed. = In all likelihood
5. Inflation [may well/may good] rise again next year. = may well
6. She's [likely/probable] to be promoted. = likely

=== READING · 1 OF 2 | Foxes and hedgehogs
> For several decades, a political scientist asked hundreds of experts — economists, analysts, academics — to make thousands of specific, testable predictions about the future. Would a currency collapse within five years? Would a leader stay in power? Would a war break out? Then he waited, and checked.
> The results were humbling. On average, the experts barely outperformed simple rules such as "assume nothing will change". Many did worse. And, strikingly, the most famous experts — those most often on television — tended to be among the least accurate. Confidence and accuracy, it seemed, were not merely unrelated; they were sometimes inversely related.

=== READING · 2 OF 2 | Foxes and hedgehogs
> Borrowing an old image, the researcher divided forecasters into "hedgehogs" and "foxes". Hedgehogs know one big thing: they have a single theory of how the world works and apply it to everything. They make bold, quotable predictions. Foxes know many small things: they draw on several perspectives, think in probabilities, and change their minds when the evidence changes. Foxes made consistently better forecasts — but their careful, qualified answers ("there's a fair chance, but…") rarely made headlines.
> Later research went further. Ordinary volunteers, trained to think in precise probabilities, to update their estimates frequently, and to work in teams, managed to outperform professional analysts with access to classified information. The lesson is not that the future is unknowable. It is that the people best at predicting it are those most willing to admit how much they don't know.

=== READING · CHECK | True, false or not given?
? Read the article. Choose the right answer.
1. The experts made predictions that could be checked. [True/False/Not given] = True
2. On average, the experts were far more accurate than simple rules. [True/False/Not given] = False
3. The most famous experts were among the least accurate. [True/False/Not given] = True
4. Hedgehogs think in probabilities and change their minds easily. [True/False/Not given] = False
5. Most of the volunteers had university degrees. [True/False/Not given] = Not given
6. Trained volunteers beat some professional analysts. [True/False/Not given] = True

=== READING · DISCUSS | Your answers
? Answer in your own words. Then compare with the model answer.
1. What is the difference between a "hedgehog" and a "fox"? = A hedgehog applies one big theory to everything and makes bold predictions; a fox uses many perspectives, thinks in probabilities and updates their views.
2. Why might the most famous experts be the least accurate? = Because the media prefer confident, bold predictions, and confident people are often less careful and less willing to change their minds.
3. Why don't foxes' predictions make headlines? = Because careful, qualified answers with probabilities are less dramatic and less quotable.
4. Are you more of a fox or a hedgehog? Give an example. = Open answer: for example, a fox at work because I look at data from different sources, but a hedgehog about football.

=== EXERCISE 3 | Rewrite with a likelihood expression
? Complete the second sentence so it means the same.
1. It's almost certain that prices will rise. — Prices are ___ rise. = bound to / sure to / certain to
2. It's very unlikely that they'll agree. — There's only a ___ chance that they'll agree. = slim / remote
3. It's quite possible that the meeting will run late. — The meeting may ___ run late. = well
4. Probably, the election will be close. — In all ___, the election will be close. = likelihood / probability
5. I'm not sure that the plan will work. — It's ___ whether the plan will work. = doubtful

=== SPEAKING · SUPERFORECASTERS | Put a number on it
Your teacher asks five questions about the next 12 months (prices, sport, technology, your company…). Give each a probability (e.g. 70%) and justify it with likelihood expressions. Write them down — and check next year!

=== SPEAKING · DEBATE AND STORIES | Over to you
- Debate: "Experts' predictions are mostly useless." Choose a side; your teacher takes the other side.
- Argue the opposite: if you're cautious, defend bold, confident predictions.
- Tell your own story: a prediction you made that turned out completely wrong.

=== WRAP-UP | 60 seconds
In 60 seconds: forecast three things in your industry over the next five years, each with a different degree of likelihood.`,
  shortTask: { instructions: "Complete each sentence with one word.",
    questions: ["With all this traffic, we're ___ to be late.", "There's every ___ that the project will finish early.", "In all ___, the price will go up again.", "It's ___ whether the new law will make a difference.", "The meeting may ___ go on until seven.", "Getting tickets now is a long ___, but let's try.", "The poll has a margin of ___ of two percent.", "Let's plan for the worst-case ___."],
    answers: ["bound / sure / certain / likely", "chance", "likelihood / probability", "doubtful", "well", "shot", "error", "scenario"] },
  longTask: { instructions: "Use at least eight different expressions of likelihood, from certain to impossible.", writing: "Write a forecast report: \"My industry (or my city) in 2035.\" Make at least six predictions with clear degrees of probability, and explain the main uncertainties.", minWords: 280 },
  speakingTask: { questions: ["Make three predictions about your own life in the next five years, each with a different degree of certainty.", "Describe a time when an unforeseen event changed your plans. How did you adapt?"] },
},
/* ---------------------------------------------------------------- 9 */
{
  title: "What is art worth?",
  topic: "Value, taste and the art market · advanced relative clauses",
  slidesText: `=== What is art worth?
style: dark
sub: A banana taped to a wall, most of which was eaten, sold for a fortune. Taste, value and the art market — and relative clauses at C2 level.

=== TODAY | By the end of this class, you can…
1) use advanced relative clauses: whereby, much of which, by which time, in which case
2) talk about art, taste and value
3) give a nuanced opinion about a work of art
4) write a short critical review

=== WARM-UP | Let's talk
- What's the last exhibition, concert or film you really loved?
- Have you ever looked at modern art and thought "I could do that"?
- Would you spend a month's salary on a painting?

=== NEW WORDS · 1 OF 2 | Talking about art
| Expression | Meaning | Example
|---|
| thought-provoking | making you think deeply | It's a thought-provoking installation.
| derivative | copying other work, not original | His later paintings feel rather derivative.
| evocative | bringing strong images or feelings to mind | The photos are hauntingly evocative.
| pretentious | trying to seem more important than it is | The catalogue text was utterly pretentious.
| a masterpiece | an outstanding work | It's widely considered his masterpiece.
| understated | subtle, not showy | Her style is elegant and understated.
| polarising | causing strong, opposite opinions | It's one of the most polarising works of the decade.
| an acquired taste | something you learn to like | Abstract jazz is an acquired taste.

=== NEW WORDS · 2 OF 2 | The art market
| Expression | Example
|---|
| fetch (a price) | The painting fetched twelve million at auction.
| a collector | Private collectors drive up prices.
| provenance (the history of ownership) | The provenance of the sculpture is disputed.
| a forgery | The museum discovered that the drawing was a forgery.
| priceless (too valuable to price) | The museum's collection is priceless.
| worthless | Without provenance, it's practically worthless.

=== EXERCISE 1 | Art vocabulary
? Choose the best word.
1. The film made me think for days — truly [thought-provoking/derivative]. = thought-provoking
2. It's just a copy of earlier artists' styles — very [derivative/evocative]. = derivative
3. People either love or hate it. It's very [polarising/understated]. = polarising
4. The smell of the sea in the poem is beautifully [evocative/pretentious]. = evocative
5. The sketch [fetched/provenanced] two million at auction. = fetched
6. Experts proved the "Rembrandt" was a [forgery/masterpiece]. = forgery

=== GRAMMAR · ADVANCED RELATIVE CLAUSES | Precise and elegant links
| Structure | Example
|---|
| quantifier + of which / whom | He owns ten paintings, most of which are fakes. · The artists, few of whom were paid, protested.
| preposition + which / whom (formal) | The gallery in which it hangs is tiny. · The collector to whom it was sold remains anonymous.
| whereby (= by which) | a system whereby artists receive a share of resale profits
| by which time / at which point | The auction ends at six, by which time the price will have doubled.
| in which case | The work may be a forgery, in which case it is worthless.
| which (about the whole clause) | The painting was stolen, which shocked the art world.
| whose (for things too) | a sculpture whose value has tripled
> Non-defining clauses take commas and never use "that": The painting, which was stolen in 1990, …

=== EXERCISE 2 | Choose the relative form
? Choose the correct form.
1. She bought six prints, two of [which/them] were signed. = which
2. The collector to [whom/who] the painting was sold remains anonymous. = whom
3. They introduced a scheme [whereby/wherein that] artists receive royalties. = whereby
4. The price may fall, in [which case/which time] we'll buy. = which case
5. The museum, [which/that] opened in 1920, is closing. = which
6. It's an artist [whose/who's] work I've always admired. = whose

=== READING · 1 OF 2 | The value of nothing
> In 2019, a work consisting of a single banana taped to a wall was exhibited at an art fair and sold — in several editions — for sums that most people would consider a good annual salary. During the fair, another artist peeled the banana off the wall and ate it, at which point the gallery calmly replaced it with a new one. The buyers, it turned out, had not bought a banana at all. They had bought a certificate of authenticity, whereby the owner is entitled to replace the fruit whenever it decays.
> To many observers, the episode confirmed everything they suspected about contemporary art: that it is a game played by the very rich, much of which has little to do with skill or beauty. To others, it was exactly the point. The work, they argued, was a commentary on value itself — on how a cheap, perishable object becomes expensive simply because a respected artist, gallery and market agree that it is.

=== READING · 2 OF 2 | The value of nothing
> This tension is far older than the banana. A century earlier, an artist submitted a mass-produced urinal, signed with a false name, to an exhibition, provoking outrage and a debate that has never quite ended. What makes something art? The skill of the maker? The intention? The context in which it is shown? Or simply the fact that someone is willing to pay for it?
> Economists point out that the art market is unusual in ways that make prices hard to interpret. Each work is unique, information is unevenly distributed, and a small number of buyers can push prices to extraordinary heights, at which point the price itself becomes part of the work's fame. None of this settles the question of value. It merely reminds us that price and worth, in art as elsewhere, are not the same thing.

=== READING · CHECK | True, false or not given?
? Read the article. Choose the right answer.
1. The banana work was sold in more than one edition. [True/False/Not given] = True
2. The gallery was furious when the banana was eaten. [True/False/Not given] = False
3. Buyers received a certificate allowing them to replace the banana. [True/False/Not given] = True
4. Everyone agreed the work was meaningless. [True/False/Not given] = False
5. The artist who ate the banana was arrested. [True/False/Not given] = Not given
6. The writer says price and worth are the same in art. [True/False/Not given] = False

=== READING · DISCUSS | Your answers
? Answer in your own words. Then compare with the model answer.
1. What exactly did the buyers pay for? = Not the banana itself, but a certificate proving authenticity and giving them the right to replace the fruit.
2. How did supporters defend the work? = They said it was a comment on how value is created: a cheap object becomes valuable because the art world agrees it is.
3. Why is the art market described as "unusual"? = Every work is unique, buyers and sellers don't have the same information, and a few rich buyers can push prices extremely high.
4. Which of the four questions about "what makes something art" do you find most convincing? Why? = Open answer: for example, intention, because art is something made to make people think or feel.

=== EXERCISE 3 | Combine with a relative clause
? Complete the sentence with a relative structure.
1. He has five cars. Most of them are vintage. — He has five cars, most ___ are vintage. = of which
2. The painting was sold to a collector. Nobody knows her name. — The collector to ___ the painting was sold is unknown. = whom
3. The show ends in May. By then, half a million people will have seen it. — The show ends in May, by ___ time half a million people will have seen it. = which
4. It may rain. If so, the concert will move indoors. — It may rain, in which ___ the concert will move indoors. = case
5. The sculpture's value has tripled. — It's a sculpture ___ value has tripled. = whose

=== SPEAKING · ART CRITICS | Defend or demolish
Your teacher shows three artworks (classical, modern and very contemporary). Choose one and give a 90-second critique: describe it, interpret it, judge it. Use at least two advanced relative clauses and four art adjectives.

=== SPEAKING · DEBATE AND STORIES | Over to you
- Debate: "Public money should not be spent on contemporary art." Choose a side; your teacher takes the other side.
- Argue the opposite: defend the banana!
- Tell your own story: a work of art, music or film that changed how you see something.

=== WRAP-UP | 60 seconds
In 60 seconds: describe the most beautiful thing you've seen this year — and why it was worth seeing.`,
  shortTask: { instructions: "Complete each sentence with one word.",
    questions: ["The gallery owns 40 paintings, half of ___ are in storage.", "The artist to ___ the prize was awarded refused to accept it.", "They created a system ___ young artists get free studios.", "The work may be a forgery, in which ___ it's worthless.", "The museum, ___ was built in 1890, is being renovated.", "The sketch ___ three million at auction.", "Many critics found the exhibition rather ___ — it copied older artists.", "Its ___ is uncertain: nobody knows who owned it before 1950."],
    answers: ["which", "whom", "whereby", "case", "which", "fetched", "derivative", "provenance"] },
  longTask: { instructions: "Use at least five advanced relative structures and eight expressions from the class.", writing: "Write a critical review of an exhibition, film, concert, book or building you have seen recently. Describe, interpret and evaluate it, and say whether it is worth people's time and money.", minWords: 280 },
  speakingTask: { questions: ["Describe a work of art (a painting, a building, a song, a film) that means a lot to you. Why does it matter?", "Is a work of art worth what someone pays for it? Give your view with examples."] },
},
/* ---------------------------------------------------------------- 10 */
{
  title: "Global challenges",
  topic: "Climate, cooperation and responsibility · concession and contrast",
  slidesText: `=== Global challenges
style: dark
sub: Progress has been made, albeit slowly. Be that as it may, time is running out. How to argue with nuance about the world's biggest problems.

=== TODAY | By the end of this class, you can…
1) use advanced concession and contrast: albeit, notwithstanding, be that as it may, while, whereas, even so
2) talk about climate, cooperation and responsibility
3) build a balanced argument that acknowledges the other side
4) debate a global issue with precision and respect

=== WARM-UP | Let's talk
- Which global problem worries you the most?
- What have you changed in your own life because of climate change — if anything?
- Who should pay for solving global problems: governments, companies or individuals?

=== NEW WORDS · 1 OF 2 | Climate and sustainability
| Expression | Meaning | Example
|---|
| emissions | gases released into the air | Transport accounts for a large share of emissions.
| net zero | balancing emissions produced and removed | The company aims to reach net zero by 2040.
| a carbon footprint | the emissions caused by a person or activity | Flying is the biggest part of my carbon footprint.
| renewable energy | energy from sun, wind, water | Renewable energy is now cheaper than coal in many places.
| greenwashing | pretending to be greener than you are | The "eco" label was pure greenwashing.
| a tipping point | a point after which change can't be stopped | Scientists warn about ecological tipping points.
| mitigate / adapt | reduce the causes / adjust to the effects | We need to both mitigate and adapt.
| a collective action problem | when everyone benefits from others acting, but not themselves | Climate change is the ultimate collective action problem.

=== NEW WORDS · 2 OF 2 | Responsibility
| Expression | Example
|---|
| shoulder the burden | Rich countries should shoulder more of the burden.
| pass the buck | Governments and companies keep passing the buck.
| lead the way | Some cities are leading the way on clean transport.
| lip service | They pay lip service to sustainability but change nothing.
| a drop in the ocean | My recycling is a drop in the ocean.

=== EXERCISE 1 | Global issues vocabulary
? Choose the best word or phrase.
1. Calling a plastic bottle "eco" because the cap is recycled is pure [greenwashing/net zero]. = greenwashing
2. Building sea walls is a way to [adapt/mitigate] to rising sea levels. = adapt
3. Everyone wants clean air, but nobody wants to pay first: a [collective action problem/tipping point]. = collective action problem
4. The government talks about the environment but does nothing — it's just [lip service/a drop in the ocean]. = lip service
5. Companies blame governments, governments blame consumers — everyone [passes the buck/leads the way]. = passes the buck
6. Copenhagen is [leading the way/shouldering the burden] with cycling infrastructure. = leading the way

=== GRAMMAR · CONCESSION AND CONTRAST | Nuanced arguments
| Expression | Pattern | Example
|---|
| albeit | + adjective / adverb / noun phrase | Progress has been made, albeit slowly.
| notwithstanding | + noun (before or after) | Notwithstanding the costs, the project went ahead. · The costs notwithstanding, …
| be that as it may / even so / that said | at the start of a sentence | It's expensive. Be that as it may, we have no choice.
| while / whereas | + clause (contrast) | While some countries are cutting emissions, others are increasing them.
| despite / in spite of | + noun or -ing | Despite having signed the agreement, they missed the targets.
| for all + noun | despite all | For all its promises, the summit achieved little.
| admittedly / granted | conceding a point | Admittedly, the technology isn't ready yet.
> Structure of a balanced argument: concede (Admittedly…), then counter (Even so…).

=== EXERCISE 2 | Choose the linker
? Choose the correct option.
1. The plan worked, [albeit/although] slowly. = albeit
2. [Despite/Although] the cost, the city built the tram line. = Despite
3. It's a small step. [Be that as it may/Albeit], it's a step in the right direction. = Be that as it may
4. [For all/Despite of] its promises, the company hasn't changed. = For all
5. [Whereas/Despite] wind power is cheap, nuclear is reliable. = Whereas
6. The new law, its critics [notwithstanding/albeit], passed easily. = notwithstanding

=== READING · 1 OF 2 | The tragedy of the commons — revisited
> In a famous essay from the 1960s, an ecologist described a pasture open to all herders. Each herder, acting rationally, adds more animals, because he gains the full benefit of each extra cow while the cost of overgrazing is shared by everyone. The result, he argued, is inevitable: the pasture is destroyed. He called this "the tragedy of the commons", and it has since become the standard way of explaining why the world struggles to protect shared resources, from fisheries to the atmosphere.
> The argument is powerful, albeit incomplete. Later research, which won one economist a Nobel Prize, studied real communities around the world that had managed shared resources — forests, irrigation systems, fishing grounds — sustainably for centuries. The tragedy, she showed, is not inevitable. Where users can communicate, set their own rules, monitor one another and punish cheating, commons can thrive.

=== READING · 2 OF 2 | The tragedy of the commons — revisited
> The difficulty with climate change is that it stretches these conditions to breaking point. The "community" is eight billion people; the effects of one country's emissions fall on others, often decades later; and there is no global authority able to enforce rules. Be that as it may, progress has been made. Renewable energy has become dramatically cheaper, and many countries have set legally binding targets.
> Critics argue that such progress, real though it is, remains far too slow, and that pledges are often little more than lip service. Supporters reply that the alternative — waiting for perfect global agreement — would be worse. Both may be right. The lesson of the commons is not that cooperation is impossible, but that it must be built, patiently and locally, from the bottom up as well as from the top down.

=== READING · CHECK | True, false or not given?
? Read the article. Choose the right answer.
1. In the original essay, overgrazing costs are shared by everyone. [True/False/Not given] = True
2. Later research showed the tragedy of the commons is inevitable. [True/False/Not given] = False
3. Some communities managed shared resources for centuries. [True/False/Not given] = True
4. There is a global authority that enforces climate rules. [True/False/Not given] = False
5. Most countries are on track to meet their targets. [True/False/Not given] = Not given
6. The writer thinks cooperation must be built both locally and globally. [True/False/Not given] = True

=== READING · DISCUSS | Your answers
? Answer in your own words. Then compare with the model answer.
1. Explain the "tragedy of the commons" in your own words. = When a resource is shared, each person gains by using more of it while the damage is shared, so everyone overuses it until it's destroyed.
2. Under what conditions can shared resources be managed well? = When users can communicate, make their own rules, watch each other and punish people who cheat.
3. Why is climate change especially hard to solve? = The group is huge, the effects fall on other countries and future generations, and nobody can enforce global rules.
4. "Both may be right." Explain what the writer means. = Progress really is too slow, but waiting for a perfect global deal would be even worse, so both critics and supporters have a point.

=== EXERCISE 3 | Rewrite the sentence
? Complete the second sentence so it means the same.
1. The plan worked, although it was slow. — The plan worked, ___ slowly. = albeit
2. Although it made many promises, the summit achieved little. — For ___ its promises, the summit achieved little. = all
3. In spite of the protests, the mine was opened. — The protests ___, the mine was opened. = notwithstanding
4. That's true, but we still need to act. — Be that as it ___, we still need to act. = may
5. Although they signed the deal, they ignored it. — Despite ___ the deal, they ignored it. = signing / having signed

=== SPEAKING · SUMMIT | Negotiate the future
You represent a country; your teacher represents a company (then an NGO). Agree on one concrete climate measure. Concede points, then counter them: Admittedly… Even so… Be that as it may…

=== SPEAKING · DEBATE AND STORIES | Over to you
- Debate: "Individual actions are a drop in the ocean — only governments can solve climate change." Choose a side; your teacher takes the other side.
- Argue the opposite: defend flying for holidays.
- Tell your own story: a change you made (or refused to make) for environmental reasons.

=== WRAP-UP | 60 seconds
In 60 seconds: give a balanced view of a global problem: one concession, one counter-argument, one conclusion.`,
  shortTask: { instructions: "Complete each sentence with one word.",
    questions: ["Progress has been made, ___ slowly.", "For ___ its efforts, the company still pollutes.", "The costs ___, the project will go ahead.", "Be that as it ___, we must act now.", "___ some regions get wetter, others get drier.", "The company aims to reach net ___ by 2040.", "Their \"green\" campaign was pure ___.", "They pay ___ service to the environment but change nothing."],
    answers: ["albeit", "all", "notwithstanding", "may", "While / Whereas", "zero", "greenwashing", "lip"] },
  longTask: { instructions: "Use at least six expressions of concession and contrast, and build a balanced argument (concede, counter, conclude).", writing: "Write a discursive essay: \"Who should bear the cost of fighting climate change: governments, companies or individuals?\"", minWords: 300 },
  speakingTask: { questions: ["Which global challenge worries you the most? Give a balanced view: acknowledge the other side before your conclusion.", "Is your country doing enough about climate change? Use at least three expressions of concession."] },
},
/* ---------------------------------------------------------------- 11 */
{
  title: "The good life",
  topic: "Happiness, meaning and philosophy · verb patterns that change meaning",
  slidesText: `=== The good life
style: dark
sub: Remember to stop and think — or stop to remember what you're thinking? What makes a good life, and the small grammar changes that change everything.

=== TODAY | By the end of this class, you can…
1) use verbs whose meaning changes with -ing or to-infinitive: stop, remember, forget, regret, go on, try, mean
2) talk about happiness, wellbeing and meaning
3) discuss different philosophies of the good life
4) reflect on your own priorities in a nuanced way

=== WARM-UP | Let's talk
- What does a "good life" mean to you?
- Are you happier now than you were ten years ago?
- Can money buy happiness? Be honest!

=== NEW WORDS · 1 OF 2 | Happiness and meaning
| Expression | Meaning | Example
|---|
| wellbeing | being healthy and happy | Employers are investing in staff wellbeing.
| fulfilment | satisfaction from achieving something meaningful | She finds real fulfilment in teaching.
| contentment | a calm, quiet happiness | There's a deep contentment in simple routines.
| fleeting | lasting only a short time | The pleasure of shopping is fleeting.
| the rat race | the stressful competition of modern working life | He left the rat race to grow vegetables.
| a sense of purpose | feeling your life has a direction | Volunteering gave him a sense of purpose.
| count your blessings | appreciate what you have | When I feel low, I try to count my blessings.
| keep up with the Joneses | compete with neighbours over possessions | We're not trying to keep up with the Joneses.

=== NEW WORDS · 2 OF 2 | Philosophies of life
| Idea | Short description
|---|
| hedonism | the good life is the pursuit of pleasure
| stoicism | focus only on what you can control; accept the rest calmly
| eudaimonia | flourishing: living according to your best qualities
| minimalism | owning less to live more
| the hedonic treadmill | we quickly get used to good things and want more

=== EXERCISE 1 | Happiness vocabulary
? Choose the best word or phrase.
1. The joy of a new phone is [fleeting/fulfilment] — after a week, it's just a phone. = fleeting
2. He quit his banking job to escape [the rat race/contentment]. = the rat race
3. Volunteering at the shelter gave her a real [sense of purpose/hedonic treadmill]. = sense of purpose
4. "Focus only on what you can control" is the heart of [stoicism/hedonism]. = stoicism
5. We got a bigger house, then wanted an even bigger one — the [hedonic treadmill/rat race]. = hedonic treadmill
6. Buying a new car just because the neighbours did is [keeping up with the Joneses/counting your blessings]. = keeping up with the Joneses

=== GRAMMAR · VERB PATTERNS THAT CHANGE MEANING | -ing or to?
| Verb | + -ing | + to-infinitive
|---|
| stop | end an action: I stopped checking my phone. | pause to do something else: I stopped to check my phone.
| remember / forget | a past memory: I remember meeting her. | a task: Remember to call her.
| regret | sorry about the past: I regret saying that. | formal bad news: We regret to inform you…
| go on | continue the same thing: She went on talking. | move to something new: She went on to become CEO.
| try | experiment: Try meditating — it might help. | make an effort: I tried to meditate, but I couldn't.
| mean | involve: Success means working long hours. | intend: I didn't mean to upset you.

=== EXERCISE 2 | -ing or to?
? Choose the correct form.
1. I'll never forget [seeing/to see] the Northern Lights for the first time. = seeing
2. Please remember [to lock/locking] the door when you leave. = to lock
3. We regret [to inform/informing] you that your application was unsuccessful. = to inform
4. After the presentation, he went on [to answer/answering] questions — it was the next part of the event. = to answer
5. Can't sleep? Try [drinking/to drink] camomile tea. = drinking
6. Taking this job would mean [moving/to move] to another city. = moving

=== READING · 1 OF 2 | The two kinds of happiness
> Philosophers have argued about happiness for well over two thousand years, and in recent decades psychologists have joined them. One of the most useful distinctions to emerge is between two kinds of wellbeing. The first, often called "hedonic", is about pleasure and comfort: feeling good, avoiding pain. The second, "eudaimonic", is about meaning: living according to one's values, growing, contributing to something larger than oneself.
> The two do not always go together. Raising young children, for example, tends to score poorly on moment-to-moment pleasure — sleepless nights, endless negotiation over shoes — and yet parents often rate it among the most meaningful parts of their lives. Conversely, a day spent on the sofa watching series may be pleasant without being remotely fulfilling.

=== READING · 2 OF 2 | The two kinds of happiness
> Research on the "hedonic treadmill" helps to explain why chasing pleasure alone rarely works. People who win the lottery, or receive a large pay rise, typically return surprisingly quickly to their previous level of happiness. We adapt. What once delighted us becomes normal, and we stop noticing it. Meaningful activities, by contrast, seem more resistant to adaptation: the satisfaction of mastering a skill or helping someone tends to last.
> None of this means that pleasure is unimportant. A life without enjoyment would be grim, however meaningful. The ancient philosophers who wrote most wisely about the good life tended to recommend a balance: enjoy what is pleasant, but don't build a life on it; pursue what matters, even when it is hard. Stopping to notice small pleasures, and remembering to ask whether our days add up to something, may be as close to a formula as we are likely to get.

=== READING · CHECK | True, false or not given?
? Read the article. Choose the right answer.
1. Psychologists started studying happiness before philosophers. [True/False/Not given] = False
2. Eudaimonic wellbeing is about meaning and values. [True/False/Not given] = True
3. Raising children usually scores high on moment-to-moment pleasure. [True/False/Not given] = False
4. Lottery winners stay much happier for the rest of their lives. [True/False/Not given] = False
5. Meaningful activities seem more resistant to adaptation. [True/False/Not given] = True
6. Most people prefer meaning to pleasure. [True/False/Not given] = Not given

=== READING · DISCUSS | Your answers
? Answer in your own words. Then compare with the model answer.
1. What is the difference between hedonic and eudaimonic wellbeing? = Hedonic wellbeing is about pleasure and comfort; eudaimonic wellbeing is about meaning, values and personal growth.
2. Why is raising children used as an example? = Because it's often tiring and unpleasant day to day, yet people find it deeply meaningful, so it shows the two kinds of happiness can differ.
3. Explain the hedonic treadmill with your own example. = We get used to good things quickly; for example, a new car feels exciting for a month, then it's just normal and we want something else.
4. What gives your life the most meaning right now? = Open answer: for example, my family, helping colleagues grow, or a creative hobby.

=== EXERCISE 3 | Complete with -ing or to
? Write the verb in brackets in the correct form.
1. I stopped ___ sugar last year, and I feel great. (eat) = eating
2. On the way home, we stopped ___ some flowers. (buy) = to buy
3. I don't remember ___ that — are you sure I said it? (say) = saying
4. She started as an intern and went on ___ the company. (run) = to run
5. Sorry, I didn't mean ___ you. (interrupt) = to interrupt

=== SPEAKING · PHILOSOPHERS' CAFÉ | What is the good life?
You and your teacher each defend one philosophy: hedonism, stoicism, eudaimonia or minimalism. Use at least two verbs from the grammar table. Then decide: which philosophy would you actually live by?

=== SPEAKING · DEBATE AND STORIES | Over to you
- Debate: "Meaning matters more than happiness." Choose a side; your teacher takes the other side.
- Argue the opposite: defend the rat race — what does ambition give us?
- Tell your own story: a moment you stopped to appreciate something and remember it years later.

=== WRAP-UP | 60 seconds
In 60 seconds: something you should stop doing, something you'll try doing, and something you must remember to do this month.`,
  shortTask: { instructions: "Write the verb in brackets in the correct form (-ing or to-infinitive), or a word from the class.",
    questions: ["I'll never forget ___ my daughter for the first time. (hold)", "Don't forget ___ the tickets! (bring)", "We regret ___ you that the flight is cancelled. (inform)", "If you can't sleep, try ___ your phone off an hour earlier. (switch)", "He stopped ___ to a friend on the street. (talk — he paused his walk)", "The pleasure of shopping is ___ — it doesn't last.", "Teaching gives her a deep sense of ___.", "When I feel down, I try to count my ___."],
    answers: ["holding", "to bring", "to inform", "switching", "to talk", "fleeting", "purpose / fulfilment", "blessings"] },
  longTask: { instructions: "Use at least six verbs from the grammar table (both patterns) and eight expressions from the class.", writing: "Write a personal essay: \"What I have learned about happiness.\" Refer to at least one philosophy or idea from the class, and to your own experience.", minWords: 300 },
  speakingTask: { questions: ["What does a good life mean to you? Has your answer changed over the years?", "Describe something you stopped doing, or started doing, that made you happier."] },
},
/* ---------------------------------------------------------------- 12 */
{
  title: "The pursuit of mastery",
  topic: "Expertise, practice and talent · concision and style editing · course review",
  slidesText: `=== The pursuit of mastery
style: dark
sub: Talent gets you started. Practice keeps you going. Feedback makes you great. What mastery really takes — and how to edit your English to perfection.

=== TODAY | By the end of this class, you can…
1) edit your writing for concision: cut redundancy, choose strong verbs, avoid wordiness
2) talk about talent, practice and expertise
3) review the key structures of the C2 course
4) plan your own path to mastery in English and in your field

=== WARM-UP | Let's talk
- What are you really good at? How did you get good at it?
- Do you believe in natural talent?
- What does "mastering English" mean to you now?

=== NEW WORDS · 1 OF 2 | Expertise and practice
| Expression | Meaning | Example
|---|
| deliberate practice | focused practice on weaknesses, with feedback | Deliberate practice is harder than just repeating.
| a natural / a prodigy | someone with obvious talent / an exceptionally talented child | She's a natural on stage. · He was a chess prodigy.
| hone (a skill) | improve carefully over time | She spent years honing her writing.
| hit a plateau | stop improving | Most learners hit a plateau at B2.
| second nature | something you do without thinking | After a while, driving becomes second nature.
| a steep learning curve | a lot to learn quickly | The first year was a steep learning curve.
| the comfort zone | where you feel safe and don't grow | Growth happens outside your comfort zone.
| a jack of all trades | someone who can do many things, none perfectly | Jack of all trades, master of none.

=== NEW WORDS · 2 OF 2 | Concise style
| Wordy | Concise
|---|
| due to the fact that | because
| in the event that | if
| at this point in time | now
| make a decision | decide
| conduct an investigation into | investigate
| in spite of the fact that | although
| each and every | every
| completely unanimous | unanimous

=== EXERCISE 1 | Expertise vocabulary
? Choose the best word or phrase.
1. After two years of fast progress, I [hit a plateau/honed a skill] — nothing seemed to improve. = hit a plateau
2. Practising only what you're already good at isn't [deliberate practice/second nature]. = deliberate practice
3. She played Mozart at four — a real [prodigy/plateau]. = prodigy
4. Using the new software is now [second nature/a steep learning curve] — I don't even think about it. = second nature
5. To grow, you have to leave your [comfort zone/learning curve]. = comfort zone
6. He spent a decade [honing/plateauing] his craft as a carpenter. = honing

=== GRAMMAR · CONCISION | Edit like a professional
| Problem | Before | After
|---|
| redundancy | We returned back to the original plan. | We returned to the original plan.
| weak verb + noun | We carried out an analysis of the data. | We analysed the data.
| empty openings | It is important to note that sales fell. | Sales fell.
| unnecessary passive | Mistakes were made by the team. | The team made mistakes.
| piled-up qualifiers | It seems quite possible that it might perhaps fail. | It may fail.
| wordy phrases | in order to, for the purpose of | to
> Concise ≠ short at all costs. Keep what adds meaning, nuance or rhythm; cut what doesn't.

=== EXERCISE 2 | Choose the concise version
? Choose the better, more concise sentence.
1. [We decided to postpone the launch./We made the decision to postpone the launch.] = We decided to postpone the launch.
2. [The results were analysed by the team./The team analysed the results.] = The team analysed the results.
3. [Call me if you need help./In the event that you need help, call me.] = Call me if you need help.
4. [The vote was unanimous./The vote was completely unanimous.] = The vote was unanimous.
5. [Now we need to act./At this point in time we need to act.] = Now we need to act.
6. [Sales fell sharply./It should be noted that sales fell sharply.] = Sales fell sharply.

=== READING · 1 OF 2 | The myth of ten thousand hours
> A popular idea holds that anyone can become world-class at anything with ten thousand hours of practice. The figure comes from research on violinists at a music academy, in which the best performers had, by the age of twenty, accumulated on average around ten thousand hours of solitary practice. The idea spread through bestselling books and countless motivational talks, and in the process lost most of its nuance.
> The researcher behind the original study spent much of his later career correcting the popular version. Ten thousand was an average, not a threshold; some experts needed far fewer hours, others far more. More importantly, the hours had to be a particular kind of practice: "deliberate practice", designed to target specific weaknesses, usually with a teacher, and with immediate feedback. Playing the pieces you already know, however many times, does not count. Nor does simply doing your job for twenty years.

=== READING · 2 OF 2 | The myth of ten thousand hours
> Later research has added further complications. Practice explains a large share of the difference between performers in some fields, such as music and chess, and a much smaller share in others. Genetics, the age at which one starts, the quality of teaching and simple opportunity all play a role. Talent, it turns out, is not a myth — but neither is it destiny.
> What the research does show, consistently, is that improvement at a high level is uncomfortable. It means working at the edge of one's ability, making mistakes in front of others and seeking out criticism. Most people, having reached a level that is "good enough", stop doing this, and plateau. The few who keep going are not always the most gifted. They are the ones who have learned to tolerate, and even enjoy, the discomfort of getting better.

=== READING · CHECK | True, false or not given?
? Read the article. Choose the right answer.
1. The original research studied violinists. [True/False/Not given] = True
2. Ten thousand hours was a minimum that everyone needed. [True/False/Not given] = False
3. Doing your job for many years counts as deliberate practice. [True/False/Not given] = False
4. Practice explains the same share of skill in every field. [True/False/Not given] = False
5. The researcher wrote a bestselling book himself. [True/False/Not given] = Not given
6. The writer says the most gifted people always reach the top. [True/False/Not given] = False

=== READING · DISCUSS | Your answers
? Answer in your own words. Then compare with the model answer.
1. What went wrong when the ten-thousand-hour idea became popular? = It lost its nuance: an average became a rule, and the need for a special kind of practice was forgotten.
2. What makes practice "deliberate"? = It targets specific weaknesses, usually with a teacher, and gives immediate feedback; it isn't just repeating what you can already do.
3. Why do most people plateau? = Because once they're "good enough", they stop working at the edge of their ability and avoid the discomfort of mistakes and criticism.
4. What would deliberate practice of English look like for you now? = Open answer: for example, recording myself, getting detailed feedback on one weak area, and rewriting texts until they're precise.

=== EXERCISE 3 | C2 course review
? Choose the correct form. Everything is from this course!
1. I'm [deeply/highly] grateful for your help. = deeply
2. Will it rain? — I hope [not/no]. = not
3. The bridge was to [have opened/open] in 2020, but it was delayed. = have opened
4. Strange [as/like] it may seem, I've never been to Paris. = as
5. It's essential that he [be/is] informed. = be
6. Prices are bound [to rise/rising]. = to rise
7. Progress was made, [albeit/despite] slowly. = albeit
8. I'll never forget [meeting/to meet] you. = meeting

=== SPEAKING · EDITORS | Cut it in half
Your teacher gives you a wordy paragraph (a real-style email or report). Cut it to half the length without losing any meaning. Compare your version with your teacher's: whose is clearest?

=== SPEAKING · LOOK BACK | Your path to mastery
- Debate: "Talent matters more than practice." Choose a side; your teacher takes the other side.
- Tell your own story: a skill you mastered — what did it really take?
- What will deliberate practice of English look like for you after this course? Make a plan for the next year.

=== WRAP-UP | 60 seconds
In 60 seconds: what does mastery of English mean to you — and what is your next step?`,
  shortTask: { instructions: "Replace the wordy phrase with one word, or complete with a word from the class.",
    questions: ["due to the fact that → ___", "in the event that → ___", "at this point in time → ___", "make a decision → ___", "After two years of progress, I hit a ___.", "She spent years ___ her skills as a translator.", "Growth happens outside your comfort ___.", "Typing became second ___ after a few months."],
    answers: ["because", "if", "now", "decide", "plateau", "honing", "zone", "nature"] },
  longTask: { instructions: "Write concisely: no redundancy, strong verbs, no empty openings. Use at least six structures from the C2 course.", writing: "Write a reflective essay: \"What mastery means to me.\" Discuss talent, practice and feedback, using your own experience of learning English or another skill. Then edit your first draft to 80% of its length.", minWords: 300 },
  speakingTask: { questions: ["Describe a skill you have mastered. What did it take?", "What has been the most valuable part of this course for you? How will you keep improving?", "Give a 60-second talk on \"talent or practice?\" — clearly and concisely."] },
},
];
