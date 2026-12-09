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

=== READING | The tyranny of "very"
> Every editor has a pet hate, and for many it is the word "very". It is not that the word is wrong; it is that it is so often a sign of a missing word. A "very big" house might be vast, sprawling or imposing — each of which tells the reader something different. A "very sad" person might be desolate, heartbroken or simply downcast. Reaching for "very" is often the moment a writer stops thinking.
> The same applies to tone. Two job references may contain identical facts and still send opposite messages. "She is determined and speaks her mind" and "She is stubborn and blunt" describe the same behaviour; the difference lies entirely in connotation. Skilled writers — and skilled readers — are acutely aware of this. Diplomats, lawyers and copywriters are paid, in part, to choose between words that a dictionary would call synonyms.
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
- Debate: "Plain English is always better than elegant English." Half agree, half disagree.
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

=== READING | The art of not saying it
> A visitor to Britain, so the old joke goes, needs a translation guide not for the language but for the meanings. When a colleague says "I hear what you say", she means "I disagree and do not wish to discuss it further." When a manager says "Very interesting", he may well mean "That is nonsense." Such phrases are so familiar to some native speakers that they no longer notice them; to everyone else, they can be baffling.
> Linguists describe cultures as sitting on a scale from "low-context" to "high-context". In low-context communication, the message is in the words: what is said is what is meant. In high-context communication, much of the meaning lies in what is left unsaid — in the relationship, the tone, the timing, the silence. Neither is superior; each has its own rules and its own ways of being polite or rude.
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
- Debate: "Indirect communication is just a polite form of dishonesty." Half agree, half disagree.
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

=== READING | Two letters
> In the spring of 1983, a young engineer named Irena Kowal received two letters on the same day. The first offered her a position at a research institute in her home city — a respected, secure post that her parents had long hoped she would take. The second, from a small firm in Rotterdam she had written to almost on a whim, offered her a six-month contract working on flood barriers.
> She was on the point of accepting the first when her professor, an elderly man not known for sentimental advice, asked her a single question: "Which one will you be telling stories about in forty years?" She left for Rotterdam two weeks later.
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
- Debate: "Our lives are shaped more by chance than by our decisions." Half agree, half disagree.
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

=== READING | The study that wasn't
> In the late 1990s, a small study was published that claimed to have found a link between a common childhood vaccine and a serious developmental condition. It involved just twelve children. The findings were widely reported, and vaccination rates in several countries fell sharply in the years that followed.
> Over the next decade, the claim was examined in large studies involving hundreds of thousands of children. No link was found. Then it emerged that the original research had been seriously flawed and that the lead author had undisclosed conflicts of interest. The paper was eventually retracted by the journal, and the author was struck off the medical register. By then, however, the damage had been done: the myth had spread far beyond the reach of any correction, and outbreaks of diseases that had been almost eliminated were reported again.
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
Your teacher gives you five claims (health, history, money, science). In pairs, decide what evidence you'd need, what red flags you see, and give a verdict: true, false or unproven.

=== SPEAKING · DEBATE AND STORIES | Over to you
- Debate: "Scientists should stay out of politics." Half agree, half disagree.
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

=== READING | Lost in translation
> Of all the things that do not survive translation, humour may be the most fragile. A joke that brings a room to tears in one language can be met with polite confusion in another. Puns are the most obvious casualty — a joke that depends on one word having two meanings rarely finds an equivalent — but they are far from the only one.
> Much humour depends on shared knowledge: of politicians, of television programmes, of the small absurdities of daily life in a particular place. A joke about a notoriously unreliable train line only works if you have stood on its platform. Other humour depends on shared rules about what is and isn't said. Self-deprecation, for instance, is a staple of humour in some cultures; in others, a speaker who mocks himself may simply be seen as lacking confidence.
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
- Debate: "Some subjects should never be joked about." Half agree, half disagree.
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

=== READING | The unreliable witness
> We tend to imagine memory as a recording: an accurate copy of events that we can replay at will. Decades of research suggest that it is nothing of the kind. Each time we recall a memory, we reconstruct it, and in doing so we can change it — adding details, merging events, filling gaps with what seems plausible.
> In a series of classic experiments, participants watched film of a car accident and were then asked how fast the cars were going when they "hit" or "smashed into" each other. Those who heard "smashed" gave higher estimates of speed. A week later, they were also more likely to remember seeing broken glass — although there had been none. A single word had altered what they believed they had seen.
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
Your teacher shows a picture for 20 seconds, then hides it. Answer questions about it — some of them "leading". Compare answers: how many details did the group invent?

=== SPEAKING · DEBATE AND STORIES | Over to you
- Debate: "Eyewitness evidence alone should never be enough to convict someone." Half agree, half disagree.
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

=== READING | The anatomy of a great speech
> Some of the most quoted speeches in history are remarkably short. Their power rarely lies in new information; audiences often know the facts already. It lies in structure, rhythm and the precise moment at which a speaker turns a situation into a story.
> Classical rhetoric identified three means of persuasion. Ethos is the speaker's credibility: why should we listen to you? Pathos is the emotional appeal: why should we care? Logos is the argument itself: why is it true? The greatest speeches weave all three together. A leader who has only logos sounds like a spreadsheet; one who has only pathos sounds like a demagogue.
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
Write and deliver a 90-second speech on a cause you care about. Use the rule of three, one antithesis, one rhetorical question and an ending image or call to action. The group identifies the devices.

=== SPEAKING · DEBATE AND STORIES | Over to you
- Debate: "Great speakers make dangerous leaders." Half agree, half disagree.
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
