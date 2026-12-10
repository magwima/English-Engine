/* C2 (Proficiency) course, part 2: classes 13–24 for the Psotek Classroom library, written as slides in the text format of
   src/classroom-slides.js (the same style as the teacher's own decks). Same shape as part 1 (c2.mjs): one advanced
   structure used for style and effect, sophisticated vocabulary, a demanding two-slide article, exercises with answers
   after " = ". All texts are original; people in the articles are imaginary unless a real person or event is named.
   Build the SQL with: node content/build-slide-levels.mjs c1-2 c2-2 */

export const level = "C2";
export const part = 2;

// only appended to the C2 syllabus, after the topics that are already there (the C2 intro names no class count)
export const syllabus = {
  topics: [
    ["Arguing well", "Logic, fallacies and fair debate · hedging and boosting (it could be argued, there is compelling evidence)."],
    ["Lost in translation", "Translation, untranslatable words and meaning · binomials and fixed pairs (by and large, sick and tired)."],
    ["Alone together", "Loneliness, cities and connection · nominal relative clauses and -ever words (what, whoever, whatever)."],
    ["Machines that decide", "Algorithms, AI and accountability · inverted conditionals (Had we known…, Should you need…, Were we to…)."],
    ["Read all about it", "News, headlines and bias · articles for generic and specific reference (a / the / zero)."],
    ["Little did they know", "Turning points and coincidences in history · negative and restrictive inversion (No sooner…, Little did…)."],
    ["Plain English", "Jargon, bureaucracy and clarity · register: Latinate words versus phrasal verbs."],
    ["You are what you eat", "Food, memory and identity · dependent prepositions (steeped in, conducive to, averse to)."],
    ["Science under scrutiny", "Replication, peer review and trust in research · cohesion (the former / the latter, such, this + noun)."],
    ["In praise of idleness", "Rest, boredom and doing nothing · verbless and participle clauses (Once finished…, If in doubt…)."],
    ["Metaphors we live by", "How metaphor shapes thought · metaphor and idiom (time is money, argument is war)."],
    ["Last words", "Legacy, endings and memorable speeches · tone and register across the course · course review."],
  ].map(([title, summary]) => ({ title, summary })),
};

export const classes = [
/* ---------------------------------------------------------------- 13 */
{
  title: "Arguing well",
  topic: "Logic, fallacies and fair debate · hedging and boosting",
  slidesText: `=== Arguing well
style: dark
sub: It could be argued that… There is compelling evidence that… How to argue with precision, spot a weak argument a mile off, and win without fighting dirty.

=== TODAY | By the end of this class, you can…
1) hedge a claim (it could be argued, tends to, appears to, to some extent)
2) boost a claim (there is compelling evidence, undeniably, it is beyond dispute)
3) name and challenge common logical fallacies
4) debate a contested issue fairly and persuasively

=== WARM-UP | Let's talk
- When did someone last change your mind about something important? How?
- Do you enjoy arguing, or do you avoid it?
- Which is more persuasive: facts, stories or emotions?

=== NEW WORDS · 1 OF 2 | Arguments and fallacies
| Expression | Meaning | Example
|---|
| a straw man | a weaker version of someone's argument, easy to attack | You're attacking a straw man — I never said that.
| ad hominem | attacking the person, not the argument | Calling her naive is an ad hominem, not a reply.
| a slippery slope | the claim that one step will lead to disaster | "If we allow this, soon everything will be allowed" is a slippery slope.
| a false dichotomy | presenting only two options when there are more | "Either you're with us or against us" is a false dichotomy.
| beg the question | assume what you are trying to prove | Saying it's true because the book says so begs the question.
| a non sequitur | a conclusion that doesn't follow | His final point was a complete non sequitur.
| concede a point | admit the other side is right about something | I'll concede that point, but not the conclusion.
| play devil's advocate | argue the opposite position to test it | Let me play devil's advocate for a moment.

=== NEW WORDS · 2 OF 2 | Debating fairly
| Expression | Example
|---|
| steelman (an argument) | Before you criticise, steelman their argument.
| a tenable / untenable position | After the new data, his position became untenable.
| cogent | She made a cogent case for reform.
| specious | The argument is specious: it sounds right but isn't.
| the burden of proof | The burden of proof lies with the person making the claim.
| take something on board | I'll take your criticism on board.

=== EXERCISE 1 | Name the move
? Choose the best expression.
1. "You want to reduce the defence budget? So you want to leave the country unprotected!" That's a [straw man/concession]. = straw man
2. "Of course he's wrong about tax — look at his haircut." That's [ad hominem/a steelman]. = ad hominem
3. "Either we cut salaries or the company dies." That's a [false dichotomy/burden of proof]. = false dichotomy
4. Her argument was clear, logical and convincing — truly [cogent/specious]. = cogent
5. With all the new evidence, his position is simply [untenable/tenable]. = untenable
6. I don't actually believe it, but let me [play devil's advocate/beg the question]. = play devil's advocate

=== GRAMMAR · HEDGING AND BOOSTING | Calibrate your certainty
| Function | Verbs and phrases | Adverbs and adjectives
|---|
| hedge (less certain) | appear to, seem to, tend to, may well, it could be argued that | arguably, presumably, to some extent, largely, in most cases
| distance yourself | it has been suggested that, it is widely assumed that | allegedly, reportedly, ostensibly
| boost (more certain) | there is compelling / overwhelming evidence that, it is beyond dispute that | undeniably, unquestionably, demonstrably, invariably
| concede then argue | while it is true that…, admittedly…, granted… | nonetheless, even so
> Over-hedging sounds weak: It could perhaps possibly be argued… Over-boosting sounds arrogant: Everyone knows that…
> Strong writers vary their certainty: they boost what the evidence supports and hedge what it doesn't.

=== EXERCISE 2 | Hedge or boost?
? Choose the expression that fits the meaning.
1. (strong evidence) There is [overwhelming/arguable] evidence that smoking causes cancer. = overwhelming
2. (some doubt) The policy [appears to have/undeniably has] reduced crime, though the data are limited. = appears to have
3. (not sure it's true) The minister [allegedly/demonstrably] accepted the payment. = allegedly
4. (generally true) Young voters [tend to/invariably] support change — but not always. = tend to
5. (accept a point) [Granted/Unquestionably], the plan is expensive. Nonetheless, it is necessary. = Granted
6. (fact) It is [beyond dispute/widely assumed] that the Earth orbits the Sun. = beyond dispute

=== READING · 1 OF 2 | The lost art of disagreement
> It is a commonplace, and arguably a cliché, that public debate has grown coarser. Commentators lament the shouting matches on television, the pile-ons on social media, the politicians who prefer an applause line to an argument. Whether this represents a genuine decline or merely a change in where we can observe disagreement is, to some extent, an open question; heated debate is hardly a modern invention. What seems beyond dispute is that many people have never been taught how to argue well, as opposed to loudly.
> Philosophers distinguish between eristic argument, whose aim is victory, and dialectic, whose aim is truth. The first rewards rhetorical tricks: the straw man, the ad hominem, the false dichotomy that leaves the opponent only two unattractive options. The second requires something more demanding — the willingness to represent the other side's position in its strongest possible form before attempting to refute it. Recently this practice has acquired a name, "steelmanning", although the idea is at least as old as the medieval scholastics, who were expected to restate an objection fully before answering it.

=== READING · 2 OF 2 | The lost art of disagreement
> There is compelling evidence from psychology that steelmanning is not merely virtuous but effective. People who feel that their view has been accurately understood are demonstrably more willing to consider an alternative. Conversely, being caricatured tends to harden positions: when someone attacks a version of your belief you do not hold, the natural response is not reflection but irritation.
> None of this means that every position deserves equal respect. The burden of proof lies with those making extraordinary claims, and some arguments, once examined, turn out to be specious. But the willingness to concede a point — "granted, that is a fair criticism" — is not a sign of weakness. In most cases, it is what makes the rest of one's argument credible.
> Perhaps the simplest test of a good argument is this: could your opponent summarise your view in a way you would accept? And, more uncomfortably, could you summarise theirs?

=== READING · CHECK | True, false or not given?
? Read the article. Choose the right answer.
1. The writer states with certainty that public debate has declined. [True/False/Not given] = False
2. Eristic argument aims to win, while dialectic aims at truth. [True/False/Not given] = True
3. The practice of steelmanning was invented recently. [True/False/Not given] = False
4. Feeling understood makes people more open to other views. [True/False/Not given] = True
5. The writer believes all positions deserve equal respect. [True/False/Not given] = False
6. The writer has taught a university course on debate. [True/False/Not given] = Not given

=== READING · DISCUSS | Your answers
? Answer in your own words. Then compare with the model answer.
1. Why does the writer hedge the claim that debate has grown coarser? = Because it is unclear whether debate has really got worse or whether we can simply see more of it now, and heated debate has always existed.
2. Explain the difference between eristic and dialectic argument. = Eristic argument aims to win, often using tricks; dialectic aims to find the truth by engaging seriously with the strongest form of the other view.
3. Why can conceding a point make an argument stronger? = It shows fairness and honesty, which makes the rest of your argument more credible to the listener.
4. Apply the final test to a debate you know. Could both sides pass it? = Open answer: for example, in the debate on remote work, few managers could fairly summarise employees' arguments.

=== EXERCISE 3 | Rewrite with the right certainty
? Complete the second sentence so it means the same.
1. Most experts agree, but not all: the policy has failed. — It could be ___ that the policy has failed. = argued
2. People generally overestimate their own knowledge. — People ___ to overestimate their own knowledge. = tend
3. It is said, without proof, that he lied to investors. — He ___ lied to investors. = allegedly / reportedly
4. The data prove clearly that the drug works. — The drug ___ works. = demonstrably / undeniably / unquestionably
5. I accept that the costs are high. — ___, the costs are high. = Granted / Admittedly

=== SPEAKING · STEELMAN IT | Before you argue
Choose a topic with your teacher. Each of you must summarise the other's view until they say "Yes, that's exactly it."
- "Social media has done more harm than good."
- "Inheritance should be heavily taxed."
- "Tourism to fragile places should be limited by lottery."

=== SPEAKING · DEBATE AND STORIES | Over to you
- Debate: "Debate competitions teach people to win, not to think." Choose a side; your teacher takes the other side.
- Argue the opposite of your real view — and steelman it properly.
- Tell your own story: an argument you lost, and were glad to lose.

=== WRAP-UP | 60 seconds
In 60 seconds: make a case for something you believe. Boost one point, hedge one point and concede one point.`,
  shortTask: { instructions: "Complete each sentence with a hedging or boosting expression, or an expression from the class.",
    questions: ["There is ___ evidence that exercise improves mood. (very strong)", "The company ___ to have ignored early warnings. (it seems)", "The CEO ___ knew about the fraud, though nothing has been proven.", "___, the plan has risks. Nonetheless, I support it. (I accept this)", "\"You're too young to understand\" is an ___ hominem attack.", "\"Either we ban cars or the city dies\" is a false ___.", "The burden of ___ lies with the person making the claim.", "I don't agree, but let me play devil's ___."],
    answers: ["compelling / overwhelming", "appears / seems", "allegedly / reportedly", "Granted / Admittedly", "ad", "dichotomy", "proof", "advocate"] },
  longTask: { instructions: "Hedge, boost and concede at least three times each, and name at least two fallacies.", writing: "Write an essay: \"Is it ever right to stop arguing with someone?\" Present both sides fairly, steelman the view you disagree with, and reach a reasoned conclusion.", minWords: 300 },
  speakingTask: { questions: ["Summarise, as fairly as you can, an opinion you strongly disagree with.", "Describe a time you changed your mind. What argument convinced you?"] },
},
/* ---------------------------------------------------------------- 14 */
{
  title: "Lost in translation",
  topic: "Translation, untranslatable words and meaning · binomials and fixed pairs",
  slidesText: `=== Lost in translation
style: dark
sub: By and large, translation works. Now and then, it fails spectacularly. Untranslatable words, the art of the translator — and the fixed pairs that make English sound native.

=== TODAY | By the end of this class, you can…
1) use binomials and fixed pairs (by and large, sick and tired, pros and cons) naturally
2) know that the order of a fixed pair cannot change
3) discuss translation, untranslatable words and what is lost or gained
4) compare how your languages express ideas differently

=== WARM-UP | Let's talk
- Is there a word in your language that has no good English translation?
- Do you prefer films with subtitles or dubbed? Why?
- Have you ever been misunderstood because of a translation?

=== NEW WORDS · 1 OF 2 | Translation
| Expression | Meaning | Example
|---|
| render (into) | translate, express in another language | The poem is hard to render into English.
| a literal / free translation | word for word / focusing on meaning | A literal translation would sound absurd.
| a loanword | a word taken from another language | "Kindergarten" is a German loanword.
| a false friend | a word that looks similar but means something different | "Actual" and the Polish "aktualny" are false friends.
| nuance | a slight difference in meaning | The translation misses the nuance of the original.
| idiomatic | natural for native speakers | Her English is fluent and highly idiomatic.
| untranslatable | impossible to translate exactly | Some say "saudade" is untranslatable.
| connotation | the feeling or idea a word suggests | "Cheap" has a negative connotation; "inexpensive" doesn't.

=== NEW WORDS · 2 OF 2 | Binomials and fixed pairs
| Pair | Meaning
|---|
| by and large | generally
| sick and tired (of) | extremely annoyed by
| odds and ends | small, various things
| part and parcel (of) | an essential part of
| first and foremost | most importantly
| few and far between | rare
| null and void | legally invalid
| tried and tested | proven to work

=== EXERCISE 1 | Choose the pair
? Choose the best expression.
1. [By and large/Odds and ends], the translation is excellent, despite a few errors. = By and large
2. I'm [sick and tired/null and void] of explaining the same thing. = sick and tired
3. Good translators of Hungarian poetry are [few and far between/part and parcel]. = few and far between
4. Stress is [part and parcel/first and foremost] of a translator's job before a deadline. = part and parcel
5. Without a signature, the contract is [null and void/tried and tested]. = null and void
6. We use a [tried and tested/few and far between] method for checking terminology. = tried and tested

=== GRAMMAR · BINOMIALS | Fixed order, fixed meaning
| Pattern | Examples
|---|
| X and X / X by X | on and on, again and again, step by step, little by little
| near-synonyms | peace and quiet, aches and pains, safe and sound, rules and regulations
| opposites | ups and downs, pros and cons, give and take, back and forth, sooner or later
| sound patterns | wear and tear, high and dry, rough and ready, wine and dine
| with or / but | more or less, sooner or later, last but not least, slowly but surely
> The order is fixed: black and white (not white and black), salt and pepper, ladies and gentlemen.
> Many have idiomatic meanings: high and dry = left without help; rough and ready = basic but effective.

=== EXERCISE 2 | Complete the pair
? Choose the word that completes the pair.
1. The project had its ups and [downs/lows], but we finished on time. = downs
2. Before deciding, let's list the pros and [cons/againsts]. = cons
3. They arrived home safe and [sound/well] after the storm. = sound
4. Every relationship needs a bit of give and [take/receive]. = take
5. Slowly but [surely/certainly], her translation skills improved. = surely
6. After ten years, the floor shows a lot of wear and [tear/damage]. = tear

=== READING · 1 OF 2 | The traitor's art
> "Traduttore, traditore" — translator, traitor — runs the Italian saying, itself a neat demonstration of its own point: the pun survives in no other language. Translation, by and large, works astonishingly well; we read Tolstoy and Murakami, sign international contracts and follow foreign news without a second thought. And yet every translator knows that something is always lost, and occasionally something is gained.
> The losses are most obvious with words that carry a whole culture on their back. Portuguese "saudade" is often glossed as "longing" or "nostalgia", but neither captures its particular blend of absence, love and resignation. Polish "kombinować" suggests a mixture of creative problem-solving and getting round the rules that English needs a full sentence to render. Lists of such "untranslatable" words circulate widely online — though linguists caution that untranslatable rarely means inexpressible. A good translator can explain almost anything; what is lost is the economy of a single word, and the effortless connotations a native speaker hears.

=== READING · 2 OF 2 | The traitor's art
> Subtler still are the differences in grammar. Some languages oblige speakers to mark whether they witnessed an event themselves or heard about it from others. Others have no grammatical gender, or several more genders than English. A translator working into English must decide again and again whether to make such information explicit, leave it out, or find some other way to suggest it.
> Literary translators speak of a constant give and take between fidelity and fluency. A translation that is too literal reads like a crossword clue; one that is too free risks becoming a new work by a different author. The best solutions are rarely tried and tested; they are invented sentence by sentence, often after hours of back and forth with an editor.
> First and foremost, though, translators insist that their work is not a mechanical substitution but an act of interpretation. To translate a novel is, inevitably, to read it in a particular way. That is the betrayal the proverb warns of — and, perhaps, the gift.

=== READING · CHECK | True, false or not given?
? Read the article. Choose the right answer.
1. The Italian saying is a good example of something that is hard to translate. [True/False/Not given] = True
2. The writer believes translation generally fails. [True/False/Not given] = False
3. Linguists say "untranslatable" words cannot be explained in other languages. [True/False/Not given] = False
4. Some languages require speakers to show how they know about an event. [True/False/Not given] = True
5. Most literary translators prefer completely literal translations. [True/False/Not given] = False
6. The writer works as a literary translator. [True/False/Not given] = Not given

=== READING · DISCUSS | Your answers
? Answer in your own words. Then compare with the model answer.
1. Why is the Italian saying "a neat demonstration of its own point"? = It is a pun that only works in Italian, so translating it loses the wordplay, which proves that translation betrays the original.
2. What exactly is lost with "untranslatable" words, according to linguists? = Not the meaning, which can be explained, but the economy of one word and the natural connotations a native speaker hears.
3. Explain the tension between "fidelity and fluency". = Staying close to the original can make the text sound unnatural; making it sound natural can move it too far from the original.
4. Choose a word from your language that is hard to translate. How would you explain it? = Open answer: for example, Polish "kombinować": to find a clever, sometimes rule-bending way to solve a problem.

=== EXERCISE 3 | Rewrite with a fixed pair
? Complete the second sentence with a binomial so it means the same.
1. Generally, the subtitles were accurate. — By ___ large, the subtitles were accurate. = and
2. Good literary translators are rare. — Good literary translators are few and far ___. = between
3. Most importantly, a translator must understand the culture. — First and ___, a translator must understand the culture. = foremost
4. Deadlines are an essential part of the job. — Deadlines are part and ___ of the job. = parcel
5. I'm extremely tired of these mistakes. — I'm sick and ___ of these mistakes. = tired

=== SPEAKING · TRANSLATE IT | Lost or found?
Explain a word or idiom from your language in English. Your teacher asks questions until they really get it.
- Give a literal translation first. Then explain what it really means.
- Discuss its connotations: positive, negative, funny, old-fashioned?
- Can you find an English idiom that comes close?

=== SPEAKING · DEBATE AND STORIES | Over to you
- Debate: "Machine translation will make human translators unnecessary." Choose a side; your teacher takes the other side.
- Argue the opposite: if you prefer subtitles, defend dubbing — and vice versa.
- Tell your own story: a translation mistake that was funny, embarrassing or costly.

=== WRAP-UP | 60 seconds
In 60 seconds: teach your teacher one word from your language. Use at least three binomials.`,
  shortTask: { instructions: "Complete each sentence with the missing word of a binomial or an expression from the class.",
    questions: ["Let's weigh up the pros and ___ before we decide.", "I've told him again and ___, but he never listens.", "After the hike, I was full of aches and ___.", "She was left high and ___ when her partner quit.", "\"Eventual\" and the Polish \"ewentualny\" are false ___.", "A literal ___ of the idiom would make no sense.", "\"Cheap\" has a negative ___.", "\"Kindergarten\" is a ___ from German."],
    answers: ["cons", "again", "pains", "dry", "friends", "translation", "connotation", "loanword"] },
  longTask: { instructions: "Use at least eight binomials and five expressions about translation.", writing: "Write an essay for a language magazine: \"What is lost — and gained — in translation?\" Use examples from your own languages.", minWords: 300 },
  speakingTask: { questions: ["Explain an untranslatable word from your language to an English speaker.", "Do you think differently in English than in your first language? Give examples."] },
},
/* ---------------------------------------------------------------- 15 */
{
  title: "Alone together",
  topic: "Loneliness, cities and connection · nominal relative clauses and -ever words",
  slidesText: `=== Alone together
style: dark
sub: What surprised me was how lonely the city felt. Whoever you are, wherever you live, loneliness can find you. A modern epidemic — and an elegant structure for talking about it.

=== TODAY | By the end of this class, you can…
1) use nominal relative clauses with what (What I need is time.)
2) use -ever words (whoever, whatever, wherever, however, whenever, whichever)
3) discuss loneliness, community and urban life with precision
4) propose and evaluate solutions to a social problem

=== WARM-UP | Let's talk
- Is it possible to feel lonely in a crowd? When have you felt like that?
- Where do people in your town meet new people after they leave school?
- Is loneliness a private problem or a public one?

=== NEW WORDS · 1 OF 2 | Loneliness and connection
| Expression | Meaning | Example
|---|
| social isolation | having few contacts with others | Social isolation increases with age.
| a sense of belonging | feeling accepted as part of a group | Clubs give people a sense of belonging.
| estranged (from) | no longer in contact with family | He has been estranged from his brother for years.
| reach out (to) | contact someone to offer or ask for help | Don't be afraid to reach out.
| a support network | people you can rely on | Moving abroad, I lost my support network.
| withdraw (into yourself) | become quiet and avoid others | After the divorce, she withdrew into herself.
| a lifeline | something that helps you in a difficult time | The weekly phone call was a lifeline.
| stigma | shame attached to something | There's still a stigma around admitting loneliness.

=== NEW WORDS · 2 OF 2 | Community
| Expression | Example
|---|
| a third place | Cafés and libraries are classic third places.
| social prescribing | Doctors in the UK can use social prescribing to refer patients to clubs.
| intergenerational | The intergenerational project paired students with older people.
| tight-knit | It's a tight-knit village where everyone helps.
| anonymous / anonymity | Some people enjoy the anonymity of big cities.
| foster (connection) | Shared gardens foster connection between neighbours.

=== EXERCISE 1 | Choose the expression
? Choose the best expression.
1. When I moved to London, I lost my whole [support network/stigma]. = support network
2. For many elderly people, the daily visit is a [lifeline/third place]. = lifeline
3. There is still a [stigma/sense of belonging] around saying "I'm lonely". = stigma
4. It's a [tight-knit/anonymous] community — everyone knows everyone. = tight-knit
5. The library is more than a library — it's a [third place/lifeline] for the whole neighbourhood. = third place
6. Shared meals [foster/withdraw] connection between colleagues. = foster

=== GRAMMAR · NOMINAL RELATIVES AND -EVER WORDS | What, whoever, whatever…
| Structure | Meaning | Example
|---|
| what (= the thing that) | as subject or object | What surprised me was the silence. · I'll tell you what I need.
| whoever / whatever / whichever | any person / thing / one that | Whoever arrives first opens the door. · Take whichever room you like.
| wherever / whenever | any place / time | Call me whenever you need to talk.
| however + adjective / adverb | it doesn't matter how | However busy you are, make time for friends.
| no matter who / what / how | = -ever words in concession | No matter what you do, don't withdraw completely.
> What… is / was… is a cleft for emphasis: What we lack is not technology but time.
> Don't add "that": What I need (not: What that I need).

=== EXERCISE 2 | Choose the word
? Choose the correct word.
1. [What/That] struck me most was how many people live alone. = What
2. [Whoever/Whatever] designed this building forgot that people need places to meet. = Whoever
3. You can sit [wherever/however] you like. = wherever
4. [However/Whatever] hard it feels, try to reach out to someone. = However
5. We'll support [whichever/whoever] option the residents choose. = whichever
6. [Whatever/Whenever] you feel low, call me — day or night. = Whenever

=== READING · 1 OF 2 | The loneliness paradox
> We have never been more connected, the cliché goes, and never more alone. Like most clichés it contains a truth and a distortion. What the research shows is more nuanced than a simple epidemic: loneliness rates vary greatly between countries and age groups, and some studies suggest that they have risen less dramatically than the headlines imply. Nonetheless, governments have begun to treat it as a public health problem. In 2018 the United Kingdom appointed a minister with responsibility for loneliness; Japan followed in 2021. In 2023 the US Surgeon General published an advisory on what he called an epidemic of loneliness and isolation, and the World Health Organization launched a commission on social connection.
> Whatever one thinks of the word "epidemic", the health consequences are well documented. Chronic loneliness has been linked to higher risks of heart disease, depression and dementia. What makes it particularly difficult to address is the stigma: people who would readily admit to stress or back pain are often ashamed to say they have no one to talk to.

=== READING · 2 OF 2 | The loneliness paradox
> Cities present a particular paradox. They concentrate millions of people within walking distance of one another, and yet their anonymity can be isolating. Whoever has moved to a new city for work will recognise the experience: surrounded by people all day, but with nobody to call on a Sunday afternoon.
> Some of the most promising responses are surprisingly modest. In the UK, doctors can use "social prescribing" to refer patients not to a pharmacy but to a choir, a walking group or a community garden. Intergenerational housing projects in the Netherlands and elsewhere offer students cheap rooms in care homes in exchange for spending time with the residents. Urban planners talk about protecting "third places" — cafés, libraries, barbershops — where people can be together without an appointment.
> None of these is a cure. But they share an insight that is easy to forget: whatever technology promises, connection tends to grow from repeated, unplanned encounters in shared physical space. What a lonely city needs, perhaps, is not another app but somewhere to sit.

=== READING · CHECK | True, false or not given?
? Read the article. Choose the right answer.
1. The writer accepts without question that loneliness is an epidemic. [True/False/Not given] = False
2. The UK appointed a minister for loneliness before Japan did. [True/False/Not given] = True
3. Chronic loneliness has been linked to heart disease and dementia. [True/False/Not given] = True
4. People find it easier to admit loneliness than back pain. [True/False/Not given] = False
5. The Dutch housing projects are funded by the government. [True/False/Not given] = Not given
6. The writer thinks a new app is the best solution. [True/False/Not given] = False

=== READING · DISCUSS | Your answers
? Answer in your own words. Then compare with the model answer.
1. In what way is the "connected but alone" cliché a distortion? = The research is more nuanced: loneliness varies a lot by country and age, and may not have risen as dramatically as headlines suggest.
2. What is the "urban paradox" described in the article? = Cities put millions of people close together, but their anonymity can make people feel isolated.
3. What insight do the solutions in the article share? = Connection grows from repeated, unplanned meetings in shared physical spaces, not mainly from technology.
4. Which solution from the article would work best in your town? Why? = Open answer: for example, intergenerational housing, because rents are high and many older people live alone.

=== EXERCISE 3 | Rewrite the sentence
? Complete the second sentence so it means the same.
1. The thing that surprised me was the silence. — ___ surprised me was the silence. = What
2. It doesn't matter who you are — you can feel lonely. — ___ you are, you can feel lonely. = Whoever
3. It doesn't matter how busy you are; call your parents. — ___ busy you are, call your parents. = However / No matter how
4. Choose any seat you like. — Sit ___ you like. = wherever
5. We need more time, not more money. — What we need ___ more time, not more money. = is

=== SPEAKING · DESIGN IT | A less lonely city
You have a small budget to reduce loneliness in your city. Your teacher is the mayor.
- Choose one group of people to help first. Why them?
- Propose one project. What exactly would happen, and where?
- Present it: "What we propose is… Whoever… Wherever…"

=== SPEAKING · DEBATE AND STORIES | Over to you
- Debate: "Loneliness is a personal problem, not the government's business." Choose a side; your teacher takes the other side.
- Argue the opposite: if you love big cities, defend small villages — and vice versa.
- Tell your own story: a place that gave you a sense of belonging.

=== WRAP-UP | 60 seconds
In 60 seconds: complete "What I value most in my friends is…" and "Whenever I feel low, I…".`,
  shortTask: { instructions: "Complete each sentence with what or an -ever word, or an expression from the class.",
    questions: ["___ I miss most about home is the food.", "___ finishes first can leave early.", "___ tired you are, try to come to the party.", "Call me ___ you want to talk.", "You can choose ___ of the two flats you prefer.", "After the move, she lost her whole support ___.", "There's still a ___ around talking about loneliness.", "Cafés and libraries are often called third ___."],
    answers: ["What", "Whoever", "However / No matter how", "whenever", "whichever", "network", "stigma", "places"] },
  longTask: { instructions: "Use at least four nominal relative clauses with what, four -ever words, and five expressions from the class.", writing: "Write a proposal to your city council for a project to reduce loneliness. Describe the problem, your solution, who it will help and how you will measure success.", minWords: 300 },
  speakingTask: { questions: ["Describe a place where you have felt a strong sense of belonging.", "What could workplaces do to reduce loneliness among staff?"] },
},
/* ---------------------------------------------------------------- 16 */
{
  title: "Machines that decide",
  topic: "Algorithms, AI and accountability · inverted conditionals",
  slidesText: `=== Machines that decide
style: dark
sub: Had the bank checked the algorithm, the error would have been caught. Should the system fail, who is responsible? Algorithms, accountability — and the most formal conditionals in English.

=== TODAY | By the end of this class, you can…
1) use inverted conditionals: Had I known…, Should you need…, Were we to…
2) choose between inverted and ordinary conditionals for register
3) discuss algorithms, automated decisions and accountability with precision
4) argue who should be responsible when a machine gets it wrong

=== WARM-UP | Let's talk
- Which decisions about your life are already made by algorithms?
- Would you accept a medical diagnosis from a machine? A job rejection?
- When a computer makes a mistake, who should apologise?

=== NEW WORDS · 1 OF 2 | Algorithms and accountability
| Expression | Meaning | Example
|---|
| automated decision-making | decisions made by software, not people | Automated decision-making is used in credit scoring.
| a black box | a system whose workings are hidden | The model is a black box even to its creators.
| algorithmic bias | unfair results caused by data or design | The tool showed algorithmic bias against women.
| accountable (for) | responsible and able to explain | Someone must be accountable for the decision.
| oversight | supervision and control | The system ran without human oversight.
| opaque / transparent | impossible / possible to understand | The scoring process was completely opaque.
| a safeguard | something that protects against harm | Human review is an essential safeguard.
| unintended consequences | results nobody planned | Automation often has unintended consequences.

=== NEW WORDS · 2 OF 2 | Ethics and design
| Expression | Example
|---|
| a human in the loop | Every rejection should have a human in the loop.
| training data | Biased training data produces biased results.
| flag (something) | The software flagged 20,000 families as suspicious.
| a false positive | Many alerts turned out to be false positives.
| a right to an explanation | Citizens should have a right to an explanation.
| err on the side of caution | When in doubt, err on the side of caution.

=== EXERCISE 1 | Choose the expression
? Choose the best expression.
1. Nobody, not even the engineers, could explain the result — the system was a [black box/safeguard]. = black box
2. Because the historical data were unfair, the tool showed [algorithmic bias/oversight]. = algorithmic bias
3. The alarm went off, but it was a [false positive/human in the loop]. = false positive
4. Every automated rejection should be reviewed by a person: a vital [safeguard/training data]. = safeguard
5. The process was so [opaque/accountable] that nobody understood why they had been refused. = opaque
6. When lives are at stake, it's better to [err on the side of caution/flag]. = err on the side of caution

=== GRAMMAR · INVERTED CONDITIONALS | Formal and emphatic
| Ordinary | Inverted (formal) | Type
|---|
| If you should need help, call us. | Should you need help, call us. | possible future (unlikely)
| If we were to automate this, jobs would go. | Were we to automate this, jobs would go. | hypothetical future
| If it weren't for the safeguards, … | Were it not for the safeguards, … | present unreal
| If they had tested it, … | Had they tested it, the error would have been found. | past unreal
| If it hadn't been for the auditor, … | Had it not been for the auditor, … | past unreal (negative)
> No if when you invert: Had I known (not: If had I known).
> Negatives are not contracted: Had they not checked… (not: Hadn't they checked).

=== EXERCISE 2 | Choose the form
? Choose the correct form.
1. [Had the bank tested/If had the bank tested] the software, the error would have been found. = Had the bank tested
2. [Should you have/Should you had] any questions, please contact our team. = Should you have
3. [Were we to replace/Were we replace] all staff with software, quality would suffer. = Were we to replace
4. [Had it not been/Hadn't it been] for the journalist, nobody would have known. = Had it not been
5. [Were it not/Was it not] for human review, many more families would have been harmed. = Were it not
6. [Should the system fail/Should the system failed], the backup starts automatically. = Should the system fail

=== READING · 1 OF 2 | When the algorithm says no
> In January 2021, the entire Dutch government resigned. The cause was not a war or an economic crisis but a scandal concerning childcare benefits. Over several years, the tax authority had wrongly accused many thousands of families of fraud, demanding that they repay benefits they had legitimately received. Many were pushed into debt; some lost their homes. A parliamentary inquiry concluded that "fundamental principles of the rule of law" had been violated.
> Part of the problem lay in a risk-classification model used to flag suspicious applications. Investigations found that, among other factors, holding a second nationality had been treated as a risk indicator, and families flagged by the system faced an investigation process that was opaque and difficult to challenge. Had there been meaningful human oversight, critics argued, the damage might have been contained much earlier. Were it not for persistent journalists, lawyers and a handful of MPs, it might never have come to light at all.

=== READING · 2 OF 2 | When the algorithm says no
> The Dutch case is often cited in debates about automated decision-making, but its lessons are not only about technology. The model reflected the priorities of the people who commissioned it: a political climate that demanded a hard line on fraud and treated false positives as an acceptable cost. An algorithm, in this sense, is less a neutral tool than a set of decisions frozen into code.
> Regulators have since tried to respond. The European Union's AI Act, adopted in 2024, classifies systems used for decisions such as access to essential public services, credit or employment as "high-risk", subject to requirements for human oversight, documentation and transparency. Supporters see it as a necessary safeguard; critics worry about bureaucracy and vague definitions.
> The deeper question remains: who is accountable when a machine decides? Should a system cause harm, it is not enough to blame "the computer". Somebody chose the data, set the thresholds and decided how much to trust the output. Were we to forget that, we would be outsourcing not only our decisions but our responsibility.

=== READING · CHECK | True, false or not given?
? Read the article. Choose the right answer.
1. The Dutch government resigned because of a benefits scandal. [True/False/Not given] = True
2. All the families accused had in fact committed fraud. [True/False/Not given] = False
3. Second nationality was treated as a risk indicator. [True/False/Not given] = True
4. The writer sees algorithms as completely neutral tools. [True/False/Not given] = False
5. The EU AI Act treats some systems used in public services as high-risk. [True/False/Not given] = True
6. The AI Act has already been changed several times. [True/False/Not given] = Not given

=== READING · DISCUSS | Your answers
? Answer in your own words. Then compare with the model answer.
1. Why does the writer say the lessons "are not only about technology"? = Because the system reflected political choices: a hard line on fraud and acceptance of false positives; people decided how it worked and how much to trust it.
2. Explain "a set of decisions frozen into code". = Human choices about data, priorities and thresholds are built into the algorithm, so it repeats those choices automatically.
3. What are the arguments for and against the AI Act, according to the article? = For: it adds safeguards like human oversight and transparency. Against: it may create bureaucracy and uses vague definitions.
4. Who do you think should be accountable when an automated system harms people? = Open answer: for example, the organisation that uses it, because it chose to rely on the output.

=== EXERCISE 3 | Rewrite with inversion
? Complete the second sentence with an inverted conditional.
1. If they had checked the data, they would have found the bias. — ___ the data, they would have found the bias. = Had they checked
2. If you should need any help, call us. — ___ any help, call us. = Should you need
3. If we were to ban all such systems, costs would rise. — ___ all such systems, costs would rise. = Were we to ban
4. If it hadn't been for the auditor, the error would have continued. — Had it ___ for the auditor, the error would have continued. = not been
5. Without human review, the damage would be worse. — Were it ___ for human review, the damage would be worse. = not

=== SPEAKING · DECIDE | Human or machine?
Decide whether each decision should be automated, assisted or human-only. Justify with inverted conditionals.
- Who gets a mortgage.
- Which CVs reach a recruiter.
- Which patients are seen first in an emergency room.

=== SPEAKING · DEBATE AND STORIES | Over to you
- Debate: "Every automated decision about a person should have a human in the loop." Choose a side; your teacher takes the other side.
- Argue the opposite: if you distrust algorithms, argue they are fairer than humans — and vice versa.
- Tell your own story: a time a computer system made a decision about you. Was it fair?

=== WRAP-UP | 60 seconds
In 60 seconds: imagine you could write one law about algorithms. Explain it, using at least two inverted conditionals.`,
  shortTask: { instructions: "Complete each sentence with an inverted conditional or an expression from the class.",
    questions: ["___ I known about the bias, I would never have used the tool.", "___ you require further information, please contact us.", "___ we to automate the process, we would save time.", "Were it not ___ the safeguards, the system would be dangerous.", "Nobody understands how it works — it's a black ___.", "Biased training ___ leads to biased results.", "The alarm turned out to be a false ___.", "When in doubt, err on the side of ___."],
    answers: ["Had", "Should", "Were", "for", "box", "data", "positive", "caution"] },
  longTask: { instructions: "Use at least five inverted conditionals and five expressions from the class.", writing: "Write a formal report for a public authority considering an automated system to process applications. Assess the benefits and risks and recommend safeguards.", minWords: 300 },
  speakingTask: { questions: ["Should machines ever make final decisions about people's lives? Give a reasoned opinion.", "Describe a situation in the past that would have ended differently had one decision been different. Use inverted conditionals."] },
},
/* ---------------------------------------------------------------- 17 */
{
  title: "Read all about it",
  topic: "News, headlines and bias · articles for generic and specific reference",
  slidesText: `=== Read all about it
style: dark
sub: The press, a free press, press freedom. Three tiny words — a, the and nothing — and how they change meaning. Plus: how news is made, framed and sometimes bent.

=== TODAY | By the end of this class, you can…
1) use a, the and zero article for generic and specific reference
2) handle tricky cases (the media, society, the elderly, a Mr Smith)
3) analyse headlines, framing and bias in the news
4) discuss the future of journalism precisely

=== WARM-UP | Let's talk
- Where do you get your news: papers, TV, podcasts, social media?
- Do you pay for any news? Why (not)?
- Have you ever shared a story that turned out to be false?

=== NEW WORDS · 1 OF 2 | News and bias
| Expression | Meaning | Example
|---|
| framing | the way a story is presented | The framing made the protesters look violent.
| clickbait | headlines designed to make you click | "You won't believe what happened next" is pure clickbait.
| an echo chamber | a space where you only hear views like yours | Social media can become an echo chamber.
| editorial line | a publication's general political position | The paper's editorial line is pro-business.
| sensationalism | making news more shocking than it is | Sensationalism sells, but it damages trust.
| a scoop | an important story published first | The reporter got a scoop on the merger.
| a paywall | a barrier you pay to get past | The article is behind a paywall.
| impartial | not supporting any side | The BBC is required to be impartial.

=== NEW WORDS · 2 OF 2 | Journalism
| Expression | Example
|---|
| a source / an anonymous source | According to an anonymous source, the deal is off.
| fact-check | Every claim was fact-checked before publication.
| issue a correction | The newspaper issued a correction the next day.
| investigative journalism | Investigative journalism is expensive but vital.
| a news desert | Many rural areas have become news deserts.
| hold power to account | The role of the press is to hold power to account.

=== EXERCISE 1 | Choose the expression
? Choose the best expression.
1. "Doctors HATE this one simple trick!" is a classic example of [clickbait/a scoop]. = clickbait
2. If you only follow people who agree with you, you live in an [echo chamber/editorial line]. = echo chamber
3. The local paper closed, and the town became a [news desert/paywall]. = news desert
4. The same event looked completely different because of the [framing/impartial]. = framing
5. After readers complained, the paper [issued a correction/held power to account]. = issued a correction
6. Public broadcasters are expected to be [impartial/sensationalism]. = impartial

=== GRAMMAR · ARTICLES | Generic and specific reference
| Use | Pattern | Example
|---|
| all of a kind, general | zero + plural / uncountable | Journalists need sources. · Information is power.
| a typical member (any one) | a / an + singular | A journalist must protect her sources.
| a species, invention or institution as a whole | the + singular | The printing press changed the world. · The press is under pressure.
| groups described by adjectives | the + adjective | the elderly, the unemployed, the rich
| abstract nouns in general vs specific | zero vs the | Society has changed. · the society we live in
| someone unknown to the speaker | a + name | A Mr Kowalski called for you.
> Specific with of / relative clause: Freedom is precious — but the freedom of the press is under threat.
> Fixed uses: the media, the news, the public, on the radio, on television (no article).

=== EXERCISE 2 | Choose the article
? Choose the best option.
1. [Democracy/The democracy] depends on informed citizens. = Democracy
2. [The internet/Internet] has transformed how news is made. = The internet
3. The new law will hurt [the poor/poor] most. = the poor
4. [A good editor/The good editor] knows when to cut a sentence. = A good editor
5. [The trust/Trust] in the media has fallen in many countries. = Trust
6. [The trust/Trust] that readers placed in the paper was destroyed by the scandal. = The trust

=== READING · 1 OF 2 | The business of truth
> For most of the twentieth century, the newspaper was a remarkably good business. Advertisers paid for access to readers, readers paid a modest price for the paper, and the profits funded, among other things, expensive investigative journalism. The internet broke this model. Advertising moved to search engines and social platforms; readers came to expect news for free. In many countries, hundreds of local papers have closed, leaving news deserts where nobody covers the council meeting or the local court.
> The industry's response has been varied. Some publishers have retreated behind paywalls and found that a loyal minority will pay for quality. Others rely on donations or foundations. Others still have chased clicks, discovering that outrage and sensationalism generate more traffic than careful reporting. The result is a news landscape of extremes: some of the best journalism ever produced, published alongside an unprecedented volume of noise.

=== READING · 2 OF 2 | The business of truth
> Bias is often discussed as if it were a matter of lies. More often it is a matter of selection and framing. Two newspapers can report the same unemployment figures accurately and still leave readers with opposite impressions: one headline stresses that unemployment has fallen, the other that the number of long-term unemployed has risen. Neither is false; each reflects an editorial line.
> Research on trust suggests that audiences are not naive about this. Many people say they distrust "the media" in general while trusting the specific outlets they use — an attitude that can easily harden into an echo chamber. Reading at least one source whose editorial line you dislike is an uncomfortable but effective corrective.
> The public, ultimately, gets the journalism it is prepared to support. A free press is not free to produce. If citizens want reporters to hold power to account, somebody, somewhere, has to pay for the time that holding power to account requires.

=== READING · CHECK | True, false or not given?
? Read the article. Choose the right answer.
1. Advertising once helped to pay for investigative journalism. [True/False/Not given] = True
2. Every publisher has responded to the internet with a paywall. [True/False/Not given] = False
3. Outrage tends to attract more traffic than careful reporting. [True/False/Not given] = True
4. According to the writer, bias is usually the result of lying. [True/False/Not given] = False
5. Many people trust the outlets they use more than the media in general. [True/False/Not given] = True
6. The writer works for a paywalled newspaper. [True/False/Not given] = Not given

=== READING · DISCUSS | Your answers
? Answer in your own words. Then compare with the model answer.
1. How did the internet "break" the newspaper business model? = Advertising moved to search engines and social platforms, and readers began to expect news for free, so papers lost both sources of income.
2. How can two accurate headlines give opposite impressions? = They select and emphasise different facts from the same data, for example falling unemployment versus rising long-term unemployment.
3. What does "A free press is not free to produce" mean? = The press may be politically free, but journalism costs money, so someone has to pay for it.
4. Which outlet with an editorial line you dislike could you read this week? = Open answer: for example, a newspaper with the opposite political position to my usual one.

=== EXERCISE 3 | Correct the article
? Choose a, the, or – (no article).
1. [The/A/–] press has a duty to inform the public. (the institution) = The
2. [–/The/A] journalists should check every fact. (all journalists, in general) = –
3. [A/The/–] good headline is short and clear. (any typical one) = A
4. The government promised to help [the/–/an] unemployed. (the group) = the
5. [The/–/A] freedom of speech in this country is under threat. (specific: of + noun) = The

=== SPEAKING · REFRAME IT | Same facts, different story
Your teacher gives you a set of facts. Write two headlines with opposite framing — both accurate.
- Fact: the city's bus fares rose 10%; buses now run 20% more often.
- Fact: the company cut 300 jobs; profits rose 15%.
- Compare: which words create the bias?

=== SPEAKING · DEBATE AND STORIES | Over to you
- Debate: "Governments should fund local journalism." Choose a side; your teacher takes the other side.
- Argue the opposite: if you get news from social media, defend newspapers — and vice versa.
- Tell your own story: a news story that changed your opinion — or misled you.

=== WRAP-UP | 60 seconds
In 60 seconds: describe your news diet. Use the generic article correctly at least three times.`,
  shortTask: { instructions: "Complete each sentence with a, an or the, or an expression from the class.",
    questions: ["The reform will hit ___ middle class hardest.", "___ internet has changed journalism forever.", "The charity supports ___ homeless in the city. (the group)", "___ good reporter never reveals her sources. (any one)", "\"Ten facts that will SHOCK you\" is classic ___.", "If you only follow people like you, you live in an echo ___.", "The article is behind a ___, so I can't read it.", "The paper issued a ___ after the mistake."],
    answers: ["the", "The", "the", "A", "clickbait", "chamber", "paywall", "correction"] },
  longTask: { instructions: "Use articles accurately for generic and specific reference and five expressions from the class.", writing: "Write an essay: \"Who should pay for journalism?\" Discuss advertising, subscriptions, public funding and donations, and give your conclusion.", minWords: 300 },
  speakingTask: { questions: ["Compare how two news outlets report the same story. What differences in framing do you notice?", "Do you trust the media in your country? Explain why or why not."] },
},
/* ---------------------------------------------------------------- 18 */
{
  title: "Little did they know",
  topic: "Turning points and coincidences in history · negative and restrictive inversion",
  slidesText: `=== Little did they know
style: dark
sub: No sooner had the message been sent than the world changed. Little did the crew know what awaited them. Historical turning points — told with the drama of inversion.

=== TODAY | By the end of this class, you can…
1) use negative and restrictive inversion: Little did…, No sooner… than, Hardly… when, At no time…, Seldom…
2) use inversion after Only when / Only after / Not until
3) tell a historical story with suspense and style
4) discuss chance, coincidence and turning points in history

=== WARM-UP | Let's talk
- Which moment in history would you most like to have witnessed?
- Do you believe history is shaped by great individuals or by chance?
- Can you think of a small mistake that changed history?

=== NEW WORDS · 1 OF 2 | Turning points
| Expression | Meaning | Example
|---|
| a turning point | a moment of decisive change | 1989 was a turning point for Central Europe.
| a twist of fate | an unexpected event that changes things | By a twist of fate, the letter arrived a day late.
| on the brink (of) | very close to (something bad) | The world was on the brink of war.
| avert (a disaster) | prevent | His decision averted a catastrophe.
| a near miss | an accident that almost happened | It was a near miss — the planes passed within metres.
| in the nick of time | at the last possible moment | The message arrived in the nick of time.
| unwittingly | without knowing | He unwittingly started a revolution.
| a watershed | an event after which nothing is the same | The election was a watershed in the country's history.

=== NEW WORDS · 2 OF 2 | Chance and history
| Expression | Example
|---|
| serendipity | Many discoveries are the result of serendipity.
| counterfactual | Counterfactual history asks "what if?".
| in retrospect | In retrospect, the warning signs were obvious.
| a chain of events | A chain of events led to the collapse.
| go down in history (as) | The day went down in history as Black Monday.
| keep a cool head | He kept a cool head when everyone else panicked.

=== EXERCISE 1 | Choose the expression
? Choose the best expression.
1. The two superpowers were [on the brink of/in the nick of time] nuclear war. = on the brink of
2. His calm decision [averted/unwittingly] a disaster. = averted
3. The ambulance arrived [in the nick of time/on the brink] — another minute would have been too late. = in the nick of time
4. Penicillin was discovered largely by [serendipity/a near miss]. = serendipity
5. [In retrospect/A turning point], we should have seen the crisis coming. = In retrospect
6. The fall of the Berlin Wall was a [watershed/twist of fate] in European history. = watershed

=== GRAMMAR · NEGATIVE AND RESTRICTIVE INVERSION | Drama and emphasis
| Adverbial | Pattern | Example
|---|
| Little | Little + auxiliary + subject + verb | Little did he know that the alarm was false.
| No sooner… than / Hardly… when | No sooner + had + subject + past participle… than | No sooner had the meeting started than the power failed.
| At no time / Under no circumstances | + auxiliary + subject | At no time did he consider retreating.
| Seldom / Rarely | + auxiliary + subject | Seldom has a single decision mattered so much.
| Only when / Only after / Not until | the inversion is in the second (main) clause | Only when the data arrived did they realise the danger.
> Use no sooner… than (not then) and hardly / scarcely… when.
> This is formal or dramatic: great for speeches, stories and essays; too heavy for a chat.

=== EXERCISE 2 | Choose the form
? Choose the correct form.
1. Little [did they realise/they realised] how close they had come to disaster. = did they realise
2. No sooner had the ship left port [than/when] the storm began. = than
3. Hardly had he sat down [when/than] the phone rang. = when
4. At no time [was the public/the public was] told the truth. = was the public
5. Only after the war [did historians discover/historians discovered] the letters. = did historians discover
6. Seldom [has one man/one man has] changed so much with a single decision. = has one man

=== READING · 1 OF 2 | The man who didn't press the button
> Shortly after midnight on 26 September 1983, alarms sounded in a secret bunker south of Moscow. The Soviet early-warning system was reporting that the United States had launched a missile; minutes later, it reported four more. The officer on duty, Lieutenant Colonel Stanislav Petrov, had a clear procedure: report the attack to his superiors, who would have very little time to decide on a response. Little did the world know how close it had come.
> Petrov did not follow the procedure. Something about the data seemed wrong to him. A real American first strike, he reasoned, would surely involve hundreds of missiles, not five; the satellite system was new and, in his view, not entirely reliable; and ground radar had not confirmed the launches. At no time, he later said, was he certain. He reported a system malfunction instead.
> Only after an agonising wait did it become clear that he was right. The satellites had misinterpreted sunlight reflecting off high clouds as the flash of missile launches.

=== READING · 2 OF 2 | The man who didn't press the button
> Seldom has so much depended on a single person's judgement in a few minutes. Yet Petrov was neither rewarded nor widely celebrated at the time. The incident was embarrassing for the Soviet military, and it remained secret until the 1990s. Not until then did the wider world learn of the night when, as many later put it, a lieutenant colonel "saved the world". Petrov himself rejected the label; he had, he said, simply been in the right place at the right time.
> Historians of the Cold War point out that the danger of that autumn was not only technical. Tensions between the superpowers were unusually high; a Korean airliner had been shot down weeks earlier, and a large NATO exercise followed in November. Had Petrov passed the false alarm up the chain of command, nobody can say for certain what would have happened. That is the problem with counterfactual history: we can never run the experiment again.
> What the story does illustrate is the limit of automated certainty. The system was confident. The human was not — and his doubt was exactly what was needed.

=== READING · CHECK | True, false or not given?
? Read the article. Choose the right answer.
1. The system reported five missiles in total. [True/False/Not given] = True
2. Petrov followed the official procedure exactly. [True/False/Not given] = False
3. Petrov said he was completely sure it was a false alarm. [True/False/Not given] = False
4. The false alarm was caused by sunlight reflecting off clouds. [True/False/Not given] = True
5. Petrov received a medal from the Soviet government immediately. [True/False/Not given] = False
6. Petrov later wrote a book about the incident. [True/False/Not given] = Not given

=== READING · DISCUSS | Your answers
? Answer in your own words. Then compare with the model answer.
1. What made Petrov doubt the alarm? = A real first strike would involve hundreds of missiles, not five; the satellite system was new and unreliable; and ground radar had not confirmed the launches.
2. Why wasn't Petrov celebrated at the time? = The incident was embarrassing for the Soviet military and was kept secret until the 1990s.
3. What is "the problem with counterfactual history" mentioned in the article? = We can never repeat history to test what would have happened if one decision had been different.
4. What does the story teach us about humans and automated systems? = Open answer: for example, that human doubt and judgement are an important check on confident machines.

=== EXERCISE 3 | Rewrite with inversion
? Complete the second sentence with inversion so it means the same.
1. They didn't know that the alarm was false. — Little ___ that the alarm was false. = did they know
2. As soon as he arrived, the meeting was cancelled. — No sooner had he arrived ___ the meeting was cancelled. = than
3. The public was never told the truth. — At no time ___ told the truth. = was the public
4. They understood the danger only when the report arrived. — Only when the report arrived ___ the danger. = did they understand
5. A decision has rarely mattered so much. — Rarely ___ a decision mattered so much. = has

=== SPEAKING · TELL IT DRAMATICALLY | Turning points
Choose a historical event (or a turning point in your own life). Tell it like a documentary narrator.
- Use at least three inversions: Little did…, No sooner…, Only when…
- Build suspense: hold back the key fact until the end.
- Finish with a counterfactual: Had… not happened, …

=== SPEAKING · DEBATE AND STORIES | Over to you
- Debate: "History is shaped by chance more than by great individuals." Choose a side; your teacher takes the other side.
- Argue the opposite of what you really believe about the role of individuals.
- Tell your own story: a twist of fate that changed your life.

=== WRAP-UP | 60 seconds
In 60 seconds: describe a moment when you were in the right place at the right time. Use at least two inversions.`,
  shortTask: { instructions: "Complete each sentence with the correct word for inversion, or an expression from the class.",
    questions: ["Little ___ she know that she would never return.", "No sooner had we left ___ it started to rain.", "Hardly had I sat down ___ the alarm went off.", "At no ___ did the government admit its mistake.", "Only after the war ___ the truth come out.", "The rescue team arrived in the nick of ___.", "In ___, the warning signs were obvious.", "The discovery was pure ___ — nobody was looking for it."],
    answers: ["did", "than", "when", "time", "did", "time", "retrospect / hindsight", "serendipity / chance"] },
  longTask: { instructions: "Use at least six different types of inversion and five expressions from the class.", writing: "Write a narrative history article about a turning point (in world history, your country's history or your family's history). Build suspense, then reflect on what might have happened otherwise.", minWords: 300 },
  speakingTask: { questions: ["Tell the story of a historical turning point you find fascinating. Use inversion for drama.", "Is it better to trust a system or your own judgement? Use an example."] },
},
/* ---------------------------------------------------------------- 19 */
{
  title: "Plain English",
  topic: "Jargon, bureaucracy and clarity · register: Latinate words versus phrasal verbs",
  slidesText: `=== Plain English
style: dark
sub: "Please be advised that your application has been unsuccessful." Or: "Sorry — you didn't get it." When to sound formal, when to sound human, and how to switch with precision.

=== TODAY | By the end of this class, you can…
1) switch between Latinate verbs (postpone, investigate) and phrasal verbs (put off, look into)
2) recognise and rewrite jargon, bureaucratese and corporate clichés
3) choose the right register for the reader and the situation
4) edit a text for clarity without losing precision

=== WARM-UP | Let's talk
- What's the most confusing letter or email you've ever received?
- Which business buzzwords annoy you most?
- Is formal language more polite, or just more distant?

=== NEW WORDS · 1 OF 2 | Clarity and jargon
| Expression | Meaning | Example
|---|
| jargon | special words that outsiders don't understand | The report was full of legal jargon.
| gobbledygook | language that is complicated and meaningless | The contract was pure gobbledygook.
| bureaucratese | the heavy style of official documents | Translate this bureaucratese into English, please.
| a buzzword | a fashionable word, often empty | "Synergy" is a classic buzzword.
| convoluted | far too complicated | The sentence is convoluted — split it into two.
| succinct | clear and short | Her summary was succinct and useful.
| obfuscate | make something deliberately unclear | The statement seemed designed to obfuscate.
| reader-friendly | easy for readers to use and understand | The new forms are much more reader-friendly.

=== NEW WORDS · 2 OF 2 | Corporate clichés
| Cliché | Plain version
|---|
| leverage our synergies | work together
| circle back | talk about it again later
| reach out | contact
| going forward | from now on
| a learning opportunity | a mistake
| right-sizing | job cuts

=== EXERCISE 1 | Choose the expression
? Choose the best expression.
1. The letter was so full of [jargon/succinct] that I needed a lawyer to understand it. = jargon
2. That sentence has four clauses and two brackets — it's completely [convoluted/reader-friendly]. = convoluted
3. A good executive summary is [succinct/obfuscated]: one page, no padding. = succinct
4. "Right-sizing" is a euphemism for [job cuts/a learning opportunity]. = job cuts
5. The company's statement seemed designed to [obfuscate/circle back], not to inform. = obfuscate
6. "Let's [circle back/leverage] on this next week" means "Let's talk about it again later." = circle back

=== GRAMMAR · REGISTER | Latinate or phrasal?
| Formal (Latinate) | Neutral / informal (phrasal) | Note
|---|
| postpone | put off | Formal: The meeting has been postponed.
| investigate | look into | Neutral: We'll look into it.
| tolerate | put up with | I won't put up with this.
| establish / discover | find out | We need to find out what happened.
| reduce | cut down on / cut back | We're cutting back on travel.
| eliminate / remove | get rid of | Let's get rid of the jargon.
| commence / terminate | start / end | The contract terminates on 30 June.
> Plain words are often clearer and warmer; keep Latinate verbs for legal, academic and official texts.
> Mixing registers by mistake sounds odd: "We regret to inform you that the meeting's been put off".

=== EXERCISE 2 | Match the register
? Choose the word that fits the register.
1. (Formal letter) The council will [investigate/look into] your complaint within 14 days. = investigate
2. (Chat with a colleague) Can we [put off/postpone] the call till tomorrow? I'm swamped. = put off
3. (Contract) This agreement shall [terminate/end up] on 31 December. = terminate
4. (Email to a friend) I'm trying to [cut down on/reduce] coffee. = cut down on
5. (Academic paper) The study aims to [establish/find out] whether the effect is causal. = establish
6. (Talking to your team) I won't [put up with/tolerate] rudeness in meetings — it stops now. = put up with

=== READING · 1 OF 2 | The war on gobbledygook
> In 1979, a campaigner named Chrissie Maher stood in Parliament Square in London and publicly shredded hundreds of government forms. The protest launched the Plain English Campaign, which has spent decades fighting what it calls "gobbledygook, jargon and misleading public information". Its annual awards still name and shame the most baffling sentences produced by public bodies and companies.
> The problem it attacks is not that official writing is formal, but that it is often unclear. A sentence such as "In the event that the aforementioned documentation is not received by the deadline stipulated, the application will be deemed to have been withdrawn" can be rewritten as "If we don't get your documents by the deadline, we'll treat your application as withdrawn." Nothing has been lost except the fog.
> Governments have gradually taken note. In the United States, the Plain Writing Act of 2010 requires federal agencies to use clear communication that the public can understand. Several European administrations have rewritten standard letters and forms, often discovering that clearer letters reduce phone calls and errors.

=== READING · 2 OF 2 | The war on gobbledygook
> Why do people write badly in the first place? Sometimes it is habit: they copy the templates they inherited. Sometimes it is fear: vague, impersonal language feels safer, particularly when the news is bad. "Your post has been identified as surplus to requirements" spares the writer from writing "We are making you redundant." And sometimes, uncomfortably, jargon serves to obfuscate — to make a decision harder to question.
> Corporate language has its own version of the problem. When a company announces that it is "right-sizing to unlock synergies going forward", employees rarely feel informed; they feel managed. Buzzwords signal membership of a group, but they also put up a barrier against everyone outside it.
> None of this means abolishing formal English. A contract needs precision, and precision sometimes requires technical terms. The skill is to know your reader. Ask who will read the text, what they need to do, and which words they would use themselves. Then, as the campaigners advise, write as if you were explaining it face to face — and cut whatever you would not say out loud.

=== READING · CHECK | True, false or not given?
? Read the article. Choose the right answer.
1. The Plain English Campaign began with a public protest in London. [True/False/Not given] = True
2. The writer believes official writing should never be formal. [True/False/Not given] = False
3. The rewritten example sentence loses important information. [True/False/Not given] = False
4. Clearer letters can lead to fewer phone calls and errors. [True/False/Not given] = True
5. The Plain Writing Act applies to private companies. [True/False/Not given] = Not given
6. Corporate buzzwords can exclude people outside a group. [True/False/Not given] = True

=== READING · DISCUSS | Your answers
? Answer in your own words. Then compare with the model answer.
1. According to the writer, what is the real problem with official writing? = Not that it is formal, but that it is unclear.
2. Give three reasons the article offers for why people write badly. = Habit (copying old templates), fear (vague language feels safer, especially with bad news) and sometimes a wish to obfuscate decisions.
3. Why do employees feel "managed" rather than "informed" by corporate jargon? = The language hides the real meaning, such as job cuts, so it feels like manipulation rather than honest communication.
4. Rewrite in plain English: "We are leveraging our learnings to optimise outcomes going forward." = We're using what we've learnt to do better from now on.

=== EXERCISE 3 | Change the register
? Complete the second sentence with a phrasal verb that means the same.
1. We will investigate the matter. — We'll look ___ it. = into
2. The event has been postponed. — The event has been put ___. = off
3. I can no longer tolerate the noise. — I can't put up ___ the noise any more. = with
4. We must establish who sent the email. — We need to find ___ who sent the email. = out
5. Please remove all unnecessary words. — Please get rid ___ all unnecessary words. = of

=== SPEAKING · EDIT IT | Translate the fog
Rewrite each sentence in plain English, then in very formal English. Compare with your teacher's version.
- "Due to unforeseen circumstances, the service will be temporarily unavailable."
- "We're reaching out to circle back on the deliverables."
- "Your request cannot be actioned at this present moment in time."

=== SPEAKING · DEBATE AND STORIES | Over to you
- Debate: "Legal documents should be written so that a 12-year-old can understand them." Choose a side; your teacher takes the other side.
- Argue the opposite: if you love plain English, defend formal language — and vice versa.
- Tell your own story: the worst piece of jargon you've encountered at work.

=== WRAP-UP | 60 seconds
In 60 seconds: explain your job to a 10-year-old, then to a government inspector. Notice how your words change.`,
  shortTask: { instructions: "Complete each sentence with a phrasal verb particle, a Latinate verb, or an expression from the class.",
    questions: ["(formal) The meeting has been ___ until next week. (= put off)", "(informal) Can you look ___ why the printer isn't working?", "(formal) The police will ___ the incident. (= look into)", "I can't put up ___ his complaining any more.", "The contract is full of legal ___ that nobody understands.", "A good summary is short and ___.", "\"Synergy\" is a typical corporate ___.", "The sentence is so ___ that I had to read it three times."],
    answers: ["postponed", "into", "investigate", "with", "jargon", "succinct", "buzzword", "convoluted"] },
  longTask: { instructions: "Write two versions of the same message (one formal, one plain and friendly), then a short commentary on the differences.", writing: "Your organisation is closing a service. Write (a) a formal letter to customers and (b) a plain, friendly email to the same customers. Then explain which you would actually send and why.", minWords: 300 },
  speakingTask: { questions: ["Describe the jargon used in your industry. Is it useful or a barrier?", "Explain a complex part of your job in plain English, as if to a new colleague."] },
},
/* ---------------------------------------------------------------- 20 */
{
  title: "You are what you eat",
  topic: "Food, memory and identity · dependent prepositions",
  slidesText: `=== You are what you eat
style: dark
sub: A recipe steeped in history. A dish synonymous with home. Food, memory and who we are — and the small prepositions that advanced speakers never get wrong.

=== TODAY | By the end of this class, you can…
1) use adjectives and nouns with dependent prepositions (steeped in, averse to, conducive to)
2) use verbs with dependent prepositions (attribute to, abstain from, revel in)
3) talk about food, memory and cultural identity with nuance
4) describe a dish or a meal that means something to you

=== WARM-UP | Let's talk
- Which dish reminds you most of your childhood?
- What food from your country do foreigners find strange?
- Has your diet changed since you left home (or since your parents' generation)?

=== NEW WORDS · 1 OF 2 | Food and identity
| Expression | Meaning | Example
|---|
| comfort food | food that makes you feel safe and happy | Pierogi are my ultimate comfort food.
| a staple | a basic food eaten regularly | Rice is a staple across much of Asia.
| heritage | traditions passed down through generations | Food is a central part of cultural heritage.
| a culinary tradition | a style of cooking typical of a place | Georgia has a rich culinary tradition.
| an acquired taste | something you learn to like over time | Fermented herring is an acquired taste.
| nostalgia / nostalgic | longing for the past | The smell of baking makes me nostalgic.
| authentic | real, original | Is fusion food less authentic?
| appropriation | taking another culture's things without respect | The debate about food appropriation is heated.

=== NEW WORDS · 2 OF 2 | Taste and texture
| Expression | Example
|---|
| savoury / bland | The soup was savoury but a bit bland.
| tangy / pungent | A tangy sauce, a pungent cheese.
| melt in your mouth | The cake literally melts in your mouth.
| an aroma | The aroma of fresh bread filled the kitchen.
| hearty | A hearty stew is perfect in winter.
| a palate | Her palate is very refined.

=== EXERCISE 1 | Choose the expression
? Choose the best expression.
1. When I'm stressed, I want my grandmother's soup — it's my [comfort food/appropriation]. = comfort food
2. Potatoes were a [staple/palate] of the Polish diet for centuries. = staple
3. Blue cheese is an [acquired taste/aroma] — I hated it as a child. = acquired taste
4. The [aroma/heritage] of coffee drifted out of the café. = aroma
5. After the hike we had a [hearty/bland] meal of stew and bread. = hearty
6. The smell of that cake makes me [nostalgic/authentic] for my childhood. = nostalgic

=== GRAMMAR · DEPENDENT PREPOSITIONS | Fixed partners
| Preposition | Adjectives and nouns | Verbs
|---|
| in | steeped in, rooted in, engrossed in | revel in, indulge in, result in
| to | averse to, conducive to, akin to, an aversion to | attribute to, adhere to, subscribe to
| of | indicative of, reminiscent of, wary of | deprive of, consist of
| from | distinct from, exempt from | abstain from, stem from, derive from
| with | synonymous with, fraught with, at odds with | grapple with, tamper with
| on / for | intent on, a penchant for, a craving for | dwell on, hinge on, account for
> After a preposition, use -ing: She's averse to trying new food. (not: averse to try)
> Some change meaning: result in (cause) vs result from (be caused by).

=== EXERCISE 2 | Choose the preposition
? Choose the correct preposition.
1. The recipe is steeped [in/of] history. = in
2. A noisy restaurant is hardly conducive [to/for] conversation. = to
3. The smell was reminiscent [of/to] my grandmother's kitchen. = of
4. For many people, Christmas is synonymous [with/to] carp and poppy-seed cake. = with
5. He attributes his long life [to/for] a diet of fish and vegetables. = to
6. Many people abstain [from/of] meat during Lent. = from

=== READING · 1 OF 2 | The taste of memory
> In one of the most famous passages in literature, Marcel Proust's narrator dips a small cake, a madeleine, into a cup of lime-blossom tea, and is suddenly flooded with memories of his childhood. The scene is so well known that "a Proustian moment" has become shorthand for the power of a taste or smell to bring the past back to life.
> Scientists have since offered a partial explanation. Smell, which accounts for much of what we experience as flavour, is processed in brain regions closely linked to emotion and memory. That may be why the aroma of a particular soup can transport us more vividly than a photograph. Taste memories are often rooted in early childhood, and they tend to be strikingly emotional — reminiscent not only of a dish but of a person, a kitchen, a season.
> It is hardly surprising, then, that food is fraught with questions of identity. For migrants, cooking the dishes of home is often a way of holding on to a culture that is otherwise slipping away. Many people who have moved abroad describe the first time they found their national bread or cheese in a foreign supermarket as an almost absurdly emotional experience.

=== READING · 2 OF 2 | The taste of memory
> Yet food traditions are rarely as old or as pure as they appear. Tomatoes, now synonymous with Italian cooking, arrived in Europe from the Americas after the 16th century; potatoes, a staple across Central and Eastern Europe, followed a similar route. The "authentic" national dishes we feel so strongly about are often the result of trade, migration, invasion and borrowing.
> This makes the contemporary debate about culinary appropriation more complicated than it first appears. Critics argue that it is unfair when restaurants profit from a cuisine while showing little respect for the people who created it, or when dishes are "rediscovered" by fashionable chefs long after migrants were mocked for eating them. Others counter that cuisines have always evolved through mixing, and that strict rules about who may cook what would deprive us of some of the world's best food.
> Perhaps the most persuasive position is the least dramatic: curiosity combined with credit. Cook whatever you like, but know where it comes from — and be wary of claiming that any dish belongs to one people forever.

=== READING · CHECK | True, false or not given?
? Read the article. Choose the right answer.
1. In Proust's novel, the narrator's memories are triggered by a cake dipped in tea. [True/False/Not given] = True
2. Scientists believe smell has little connection with memory. [True/False/Not given] = False
3. Tomatoes have been used in Italian cooking since ancient Roman times. [True/False/Not given] = False
4. Proust himself loved madeleines as a child. [True/False/Not given] = Not given
5. Some critics object when restaurants profit from a cuisine without respect for its creators. [True/False/Not given] = True
6. The writer argues that people should only cook their own national food. [True/False/Not given] = False

=== READING · DISCUSS | Your answers
? Answer in your own words. Then compare with the model answer.
1. What is "a Proustian moment"? = A sudden, vivid return of memories triggered by a taste or smell.
2. Why can a smell be more powerful than a photograph? = Smell is processed in brain areas closely linked to emotion and memory, so it brings back feelings, not just images.
3. Why are food traditions "rarely as old or as pure as they appear"? = Many ingredients and dishes came from trade, migration and borrowing; for example, tomatoes and potatoes came from the Americas.
4. What is your position on culinary appropriation? = Open answer: for example, I agree with curiosity combined with credit: cook anything, but respect and acknowledge its origins.

=== EXERCISE 3 | Add the preposition
? Complete each sentence with the correct preposition.
1. The village is steeped ___ tradition. = in
2. She has a real aversion ___ spicy food. = to
3. The flavour is distinct ___ anything I've tasted before. = from
4. Many of our problems stem ___ a poor diet. = from
5. The new menu is at odds ___ the restaurant's traditional image. = with

=== SPEAKING · YOUR DISH | Food and memory
Describe a dish that means something to you. Use at least four dependent prepositions.
- What is it, and who made it? What is it reminiscent of?
- What does it taste, smell and feel like?
- Is it "authentic"? Where does it really come from?

=== SPEAKING · DEBATE AND STORIES | Over to you
- Debate: "Chefs should not cook cuisines from cultures that are not their own." Choose a side; your teacher takes the other side.
- Argue the opposite: if you love fusion food, defend tradition — and vice versa.
- Tell your own story: a Proustian moment you've had.

=== WRAP-UP | 60 seconds
In 60 seconds: describe the perfect meal for your last day on Earth — and why it matters to you.`,
  shortTask: { instructions: "Complete each sentence with the correct dependent preposition or an expression from the class.",
    questions: ["The festival is deeply rooted ___ local history.", "I'm not averse ___ trying new dishes.", "The scent of cinnamon is reminiscent ___ Christmas.", "He attributes his success ___ hard work.", "Many people abstain ___ alcohol in January.", "For me, my mother's soup is the ultimate comfort ___.", "Olives are an acquired ___.", "Rice is a ___ food in much of the world."],
    answers: ["in", "to", "of", "to", "from", "food", "taste", "staple"] },
  longTask: { instructions: "Use at least ten different dependent prepositions and five expressions from the class.", writing: "Write a personal essay or a food column: \"A dish that tells my story\". Describe the dish, the memories attached to it, and what it says about identity and change.", minWords: 300 },
  speakingTask: { questions: ["Describe a taste or smell that brings back a strong memory.", "Is food an important part of national identity? Give examples from your country."] },
},
/* ---------------------------------------------------------------- 21 */
{
  title: "Science under scrutiny",
  topic: "Replication, peer review and trust in research · cohesion: the former / the latter, such, this + noun",
  slidesText: `=== Science under scrutiny
style: dark
sub: This finding could not be replicated. Such results should be treated with caution. Why some famous studies collapsed — and how to link ideas so your writing flows.

=== TODAY | By the end of this class, you can…
1) use reference words for cohesion: the former / the latter, such (a), this / these + noun
2) use summary nouns (this problem, these findings, this approach) to connect sentences
3) discuss replication, peer review and trust in science
4) evaluate a scientific claim critically and fairly

=== WARM-UP | Let's talk
- Do you trust scientists? More or less than ten years ago?
- Have you ever changed a habit because of a study you read about?
- Why do you think some studies get huge media attention?

=== NEW WORDS · 1 OF 2 | Research and replication
| Expression | Meaning | Example
|---|
| replicate | repeat a study and get the same result | Other labs failed to replicate the effect.
| the replication crisis | the discovery that many results can't be repeated | Psychology was at the centre of the replication crisis.
| statistically significant | unlikely to be due to chance | The result was statistically significant but small.
| p-hacking | analysing data until something looks significant | P-hacking can make random noise look like a discovery.
| publication bias | journals publishing positive results more often | Publication bias hides failed experiments.
| pre-registration | stating your plan before collecting data | Pre-registration makes p-hacking harder.
| retract | officially withdraw a published paper | The journal retracted the paper.
| robust | strong, reliable under different tests | The effect proved robust across 20 countries.

=== NEW WORDS · 2 OF 2 | Trust and scepticism
| Expression | Example
|---|
| scepticism / sceptical | Healthy scepticism is part of science.
| a consensus | There is a strong scientific consensus on climate change.
| self-correcting | Science is slow but self-correcting.
| overstate / overclaim | The press release overstated the findings.
| a landmark study | It was once considered a landmark study.
| shaky ground | The theory now rests on shaky ground.

=== EXERCISE 1 | Choose the expression
? Choose the best expression.
1. When other labs repeated the experiment, they couldn't [replicate/retract] the results. = replicate
2. Journals prefer exciting results, which leads to [publication bias/pre-registration]. = publication bias
3. Testing dozens of variables until one "works" is called [p-hacking/consensus]. = p-hacking
4. After the fraud was discovered, the journal [retracted/replicated] the article. = retracted
5. The effect held up in every country — it's very [robust/shaky]. = robust
6. The press release [overstated/self-corrected] the findings: the effect was tiny. = overstated

=== GRAMMAR · COHESION | Refer back, move forward
| Device | Use | Example
|---|
| the former / the latter | refer to the first / second of two things | Two theories exist: priming and chance. The former is now doubted; the latter is gaining support.
| such (a) + noun | "of this kind" | Such claims need strong evidence. · Such a result is rare.
| this / these + summary noun | summarise the previous idea | Many studies failed to replicate. This problem…
| summary nouns | approach, trend, finding, issue, development, phenomenon | These findings suggest… · This approach has limits.
| one / ones, do so | avoid repetition | Researchers were asked to share data; few did so.
> A summary noun is clearer than a bare this: This failure shocked the field. (better than: This shocked the field.)
> Such comes before a: such a claim (not: a such claim).

=== EXERCISE 2 | Choose the cohesive device
? Choose the best option.
1. Psychology and physics were both studied. [The former/The first one] had far more failures to replicate. = The former
2. [Such a/A such] dramatic result should have raised suspicion. = Such a
3. Many journals now require data sharing. [This development/This it] has improved transparency. = This development
4. The team was asked to pre-register, and they [did so/did such]. = did so
5. Coffee and tea were compared. Only [the latter/the later] showed a small effect. = the latter
6. Small samples, flexible analysis, publication bias: [these problems/such problem] are well known. = these problems

=== READING · 1 OF 2 | When famous findings fall
> In 2015, a large collaboration of psychologists published the results of an ambitious project. They had attempted to repeat one hundred studies from respected journals, following the original methods as closely as possible. Fewer than half of the replications produced results as convincing as the originals. This finding, published in the journal Science, did not show that the original researchers were dishonest; in most cases, there was no suggestion of fraud. It did, however, suggest that something about the way research was conducted and published was seriously wrong.
> Several problems were identified. Many studies used small samples, which make chance findings more likely. Researchers often had considerable freedom in how they analysed their data, and such flexibility, even when used in good faith, increases the risk of false positives. Above all, journals were more interested in surprising positive results than in careful null ones. This bias meant that the studies which reached print were not a fair sample of the experiments that had actually been carried out.

=== READING · 2 OF 2 | When famous findings fall
> Some of the casualties were well known outside academia. Ideas that had featured in bestselling books and popular talks — that particular postures could change your hormones, for instance, or that willpower runs out like fuel in a tank — became the subject of fierce debate when large replication attempts found much weaker or no effects. The former claim, in particular, provoked a public argument that went far beyond the usual quiet disagreements of scholarly journals.
> Defenders of science point out that the crisis is also evidence of a system working as it should, if slowly. Science is supposed to be self-correcting, and these corrections came from scientists themselves. Reforms such as pre-registration, larger samples and open data have since been widely adopted. Critics reply that self-correction which takes decades is cold comfort for those who built careers, policies or personal habits on shaky ground.
> For the rest of us, the lesson is not to distrust science but to distinguish between a single striking study and a robust body of evidence. The latter deserves our confidence; the former deserves our curiosity — and our patience.

=== READING · CHECK | True, false or not given?
? Read the article. Choose the right answer.
1. The 2015 project tried to replicate one hundred studies. [True/False/Not given] = True
2. Most of the replications were as convincing as the originals. [True/False/Not given] = False
3. The project showed that most original researchers had committed fraud. [True/False/Not given] = False
4. Journals tended to prefer surprising positive results. [True/False/Not given] = True
5. All the authors of the original studies accepted the new results. [True/False/Not given] = Not given
6. The writer advises us to distrust science in general. [True/False/Not given] = False

=== READING · DISCUSS | Your answers
? Answer in your own words. Then compare with the model answer.
1. Why was the 2015 finding so significant if there was no fraud? = It suggested that the normal way research was done and published produced many unreliable results, even without dishonesty.
2. How did publication bias distort the scientific record? = Journals published surprising positive results more often, so the published studies were not a fair sample of all the experiments carried out.
3. Explain both sides of the "self-correcting" argument. = Defenders say scientists found and fixed the problems themselves; critics say correction took too long and harmed people who relied on false results.
4. Why does the writer say a single study deserves "curiosity" rather than "confidence"? = One striking result may not replicate; only a robust body of evidence from many studies justifies confidence.

=== EXERCISE 3 | Link the ideas
? Complete the second sentence with one cohesive word.
1. Two methods were tested: surveys and interviews. The ___ were cheaper; the latter gave richer data. = former
2. The study had only 20 participants. ___ a small sample cannot support big conclusions. = Such
3. Many results could not be repeated. ___ problem is called the replication crisis. = This
4. We asked them to share their data, but they refused to do ___. = so
5. Researchers compared sugar and salt. Only the ___ affected blood pressure in the trial. = latter

=== SPEAKING · EVALUATE | Trust or test?
Your teacher reads three headlines. For each one, decide what you'd need to know before believing it.
- "Standing like a superhero for two minutes makes you more confident, study finds."
- "Large international study of 40,000 people confirms the benefits of regular exercise."
- "Scientists discover one food that halves the risk of dementia."

=== SPEAKING · DEBATE AND STORIES | Over to you
- Debate: "The media should not report on single studies." Choose a side; your teacher takes the other side.
- Argue the opposite of your real view on trusting experts.
- Tell your own story: a "scientific fact" you believed that turned out to be wrong.

=== WRAP-UP | 60 seconds
In 60 seconds: summarise today's article. Use the former / the latter, such and at least two summary nouns.`,
  shortTask: { instructions: "Complete each sentence with a cohesive device (former, latter, such, this, so) or an expression from the class.",
    questions: ["We tested two drugs. The ___ worked; the latter had no effect.", "Tea and coffee were compared. Only the ___ improved concentration.", "___ claims require extraordinary evidence.", "Many labs couldn't repeat the study. ___ failure raised serious doubts.", "They were asked to publish their data, and they did ___.", "Other researchers failed to ___ the results.", "The journal ___ the paper after errors were found.", "Analysing data until something looks significant is called p-___."],
    answers: ["former", "latter", "Such", "This", "so", "replicate", "retracted", "hacking"] },
  longTask: { instructions: "Use at least eight cohesive devices (the former / the latter, such, this / these + summary noun, do so) and five expressions from the class.", writing: "Write an essay: \"Should we trust science that keeps changing its mind?\" Discuss the replication crisis, the reforms that followed and what ordinary people should do.", minWords: 300 },
  speakingTask: { questions: ["How do you decide whether to believe a scientific claim you read in the news?", "Explain a scientific idea you find fascinating, using cohesive devices to link your points."] },
},
/* ---------------------------------------------------------------- 22 */
{
  title: "In praise of idleness",
  topic: "Rest, boredom and doing nothing · verbless and participle clauses: Once finished…, If in doubt…, Having rested…",
  slidesText: `=== In praise of idleness
style: dark
sub: Left alone with our thoughts, most of us reach for a phone. Once bored, the mind starts to wander — and that may be the point. Rest, boredom and the art of doing nothing, with compact clauses that make writing elegant.

=== TODAY | By the end of this class, you can…
1) use participle clauses: Feeling tired, … / Having finished, … / Left alone, …
2) use verbless clauses: If in doubt, … / Once finished, … / Though exhausted, …
3) avoid dangling participles
4) discuss rest, boredom, productivity and the culture of busyness

=== WARM-UP | Let's talk
- When did you last do absolutely nothing? How did it feel?
- Is "I'm so busy" a complaint or a boast where you live?
- Where do you get your best ideas: at a desk, in the shower, on a walk?

=== NEW WORDS · 1 OF 2 | Rest and busyness
| Expression | Meaning | Example
|---|
| idleness | the state of doing nothing | Idleness is not the same as laziness.
| downtime | time to relax and recover | Everyone needs some downtime.
| burnout | exhaustion caused by long-term stress | She took a month off to recover from burnout.
| the cult of busyness | the belief that being busy shows your value | The cult of busyness makes rest feel like failure.
| to recharge | to recover energy | I go to the mountains to recharge.
| to unwind | to relax after effort or stress | He unwinds by cooking.
| hustle culture | the idea that you should work all the time | Hustle culture glorifies eighteen-hour days.
| guilt-free | without feeling guilty | a guilt-free afternoon on the sofa

=== NEW WORDS · 2 OF 2 | Boredom and the wandering mind
| Expression | Example
|---|
| mind-wandering | Mind-wandering can lead to creative ideas.
| to daydream | As a child she daydreamed for hours.
| restless / restlessness | Boredom often feels like restlessness.
| to idle away (the hours) | We idled away the afternoon by the lake.
| fallow (a fallow period) | A fallow period can prepare the ground for new work.
| a eureka moment | The idea came in a eureka moment in the bath.

=== EXERCISE 1 | Choose the expression
? Choose the best expression.
1. After two years of seventy-hour weeks, he suffered from [burnout/downtime]. = burnout
2. I go for long walks at the weekend to [recharge/hustle]. = recharge
3. Some people boast about never resting — that's the [cult of busyness/fallow period]. = cult of busyness
4. Staring out of the window, she began to [daydream/unwind]. = daydream
5. The solution came to him suddenly, in a [eureka moment/guilt-free moment]. = eureka moment
6. After the exams we [idled away/hustled away] a whole week at the beach. = idled away

=== GRAMMAR · COMPACT CLAUSES | Say more with fewer words
| Structure | Use | Example
|---|
| present participle (-ing) | same time, or reason | Feeling exhausted, she cancelled her plans.
| perfect participle (having + pp) | completed earlier | Having finished the report, he did nothing for an hour.
| past participle | passive meaning | Left alone, children invent their own games.
| conjunction + participle | when, while, after, before, since | When asked about her secret, she said: naps.
| verbless clause | subject and be left out | If in doubt, rest. · Though tired, she kept going. · Once finished, close the laptop.
| with + noun + participle | background circumstance | With the phones switched off, the room fell silent.
> The hidden subject must be the subject of the main clause. Walking home, the idea came to me is wrong (the idea wasn't walking). Correct: Walking home, I had an idea.

=== EXERCISE 2 | Choose the best clause
? Choose the correct option.
1. [Having finished/Finishing] the marathon an hour earlier, she was lying on the grass. = Having finished
2. [Left/Leaving] to themselves, most people check their phones within minutes. = Left
3. [If in doubt/If doubt], take a break before you decide. = If in doubt
4. [Asked/Asking] why he never works weekends, he simply smiled. = Asked
5. [Though exhausted/Though exhausting], she finished the chapter. = Though exhausted
6. [Sitting on the train, I had a brilliant idea./Sitting on the train, a brilliant idea came to me.] = Sitting on the train, I had a brilliant idea.

=== READING · 1 OF 2 | The lost art of doing nothing
> In 1932, the philosopher Bertrand Russell published an essay with a deliberately provocative title: In Praise of Idleness. Convinced that modern societies worshipped work for its own sake, he argued that a shorter working day would leave people happier, kinder and more curious. Nearly a century later, many of us work no fewer hours, and our spare moments have been colonised by screens. Waiting for a bus, standing in a queue, lying awake at night — few of these moments now pass without a glance at a phone.
> The urge to fill every gap is surprisingly strong. In one well-known experiment, published in the journal Science in 2014, volunteers were left alone in a bare room for up to fifteen minutes with nothing to do but think. Many found it unpleasant. Given the option of giving themselves a mild electric shock to pass the time, a striking number of participants — around two thirds of the men and a quarter of the women — chose to do so at least once.

=== READING · 2 OF 2 | The lost art of doing nothing
> Yet boredom may be more useful than it feels. Neuroscientists have described a set of brain regions, often called the default mode network, that becomes more active when we are not focused on a task. Freed from immediate demands, the mind wanders: it replays memories, imagines the future and makes unexpected connections. Researchers in Britain found that people asked to do a deliberately dull task, such as copying numbers from a phone book, afterwards came up with more creative ideas than those who had not been bored first.
> None of this means that idleness guarantees genius. Once unoccupied, the mind can just as easily slide into worry as into invention. But a life with no empty moments leaves no room for either. Seen in this light, the most productive thing you do this week might be to sit by a window, phone in another room, and let your thoughts go wherever they please.

=== READING · CHECK | True, false or not given?
? Read the article. Choose the right answer.
1. Russell argued that people should work shorter hours. [True/False/Not given] = True
2. Today, most people work far fewer hours than in Russell's time. [True/False/Not given] = False
3. In the 2014 study, every participant chose to give themselves a shock. [True/False/Not given] = False
4. More men than women chose the electric shock. [True/False/Not given] = True
5. The people who copied numbers were paid more than the others. [True/False/Not given] = Not given
6. The writer claims that idleness always leads to creativity. [True/False/Not given] = False

=== READING · DISCUSS | Your answers
? Answer in your own words. Then compare with the model answer.
1. Why does the writer mention Russell's essay at the start? = To show that the argument for working less is old, and that despite it we still work long hours and fill our free time.
2. What does the electric shock experiment suggest about people? = Many people find being alone with their thoughts so uncomfortable that they prefer mild pain to doing nothing.
3. How might boredom help creativity, according to the article? = When we are not focused on a task, the mind wanders and makes new connections, so people who were bored first produced more creative ideas.
4. Why does the writer add that idleness doesn't guarantee genius? = Because an empty mind can also fill with worry; the point is to leave room for thinking, not to promise results.

=== EXERCISE 3 | Make it compact
? Complete each sentence with one word.
1. ___ finished the report, he went for a long walk. = Having
2. If in ___, sleep on it. = doubt
3. ___ alone in a quiet room, many people feel uneasy. = Left
4. Though ___, she refused to take a day off. (tire) = tired
5. When ___ about his routine, the writer said he naps every afternoon. (ask) = asked

=== SPEAKING · DEBATE | Busy or balanced?
- Debate: "Being busy is a sign of success." Choose a side; your teacher takes the other side.
- Argue the opposite of your real view on four-day working weeks.
- Should schools teach children how to be bored?

=== SPEAKING · STORY | Over to you
Tell the story of a eureka moment — yours or someone else's — that came during rest. Use at least three compact clauses: Having…, Left…, Once…, If in doubt…

=== WRAP-UP | 60 seconds
In 60 seconds: give your advice for a better balance between work and rest. Use at least four participle or verbless clauses.`,
  shortTask: { instructions: "Complete each sentence with one word to make a participle or verbless clause, or an expression from the class.",
    questions: ["___ finished all her emails, she switched off the laptop.", "If in ___, ask your teacher.", "___ alone, the children built a den in the garden.", "Though ___ (exhaust), he kept running.", "When ___ (ask) about the delay, the manager apologised.", "After a year of eighty-hour weeks, she suffered from ___.", "I spend Sundays in the forest to ___ my batteries.", "The idea came to him in a ___ moment in the shower."],
    answers: ["Having", "doubt", "Left", "exhausted", "asked", "burnout", "recharge", "eureka"] },
  longTask: { instructions: "Use at least eight participle or verbless clauses (Having…, Left…, Once…, If in doubt…, with + noun + participle) and five expressions from the class.", writing: "Write an opinion article: \"In praise of doing nothing\". Argue for or against making time for idleness and boredom, using examples from your own life and from the article.", minWords: 300 },
  speakingTask: { questions: ["Describe how you rest and recharge. Is it enough?", "Do you think modern work culture leaves enough room for boredom and rest? Give reasons."] },
},
/* ---------------------------------------------------------------- 23 */
{
  title: "Metaphors we live by",
  topic: "How metaphor shapes thought · conceptual metaphor and idiom: time is money, argument is war, ideas are food",
  slidesText: `=== Metaphors we live by
style: dark
sub: We spend time, attack arguments and digest ideas. Metaphor is not decoration — it is how we think. Discover the hidden images in everyday English, and use them with precision.

=== TODAY | By the end of this class, you can…
1) recognise conceptual metaphors behind everyday idioms
2) use families of metaphor: time is money, argument is war, ideas are food, life is a journey
3) extend, mix and avoid clichéd metaphors
4) discuss how language may shape the way we think

=== WARM-UP | Let's talk
- Think of a metaphor in your language that doesn't work in English.
- Is life a journey, a game, a battle or a story? Why?
- Do politicians use metaphors to persuade? Give an example.

=== NEW WORDS · 1 OF 2 | Talking about metaphor
| Expression | Meaning | Example
|---|
| a metaphor | describing one thing as another | "A sea of troubles" is a metaphor.
| a conceptual metaphor | a deep pattern of thought behind many expressions | ARGUMENT IS WAR lies behind "attack", "defend", "win".
| literal / figurative | exact meaning / imaginative meaning | "Heavy heart" is figurative.
| a dead metaphor | so common we no longer notice it | "The leg of a table" is a dead metaphor.
| a mixed metaphor | two images that clash | "We'll burn that bridge when we come to it."
| a cliché | an overused expression | "At the end of the day" has become a cliché.
| to frame (an issue) | present it in a particular way | The debate was framed as a war on crime.
| vivid / striking | strong and memorable | a vivid image

=== NEW WORDS · 2 OF 2 | Metaphor families
| Conceptual metaphor | Everyday expressions
|---|
| TIME IS MONEY | spend, waste, save, invest time · run out of time · borrowed time
| ARGUMENT IS WAR | attack a position · defend a claim · shoot down an idea · win or lose an argument
| IDEAS ARE FOOD | half-baked · food for thought · digest · hard to swallow · raw facts
| LIFE IS A JOURNEY | at a crossroads · go nowhere · off track · a dead end · come a long way
| UNDERSTANDING IS SEEING | I see · a clear explanation · shed light on · a murky issue

=== EXERCISE 1 | Which family?
? Choose the right conceptual metaphor.
1. "That theory is hard to swallow." [IDEAS ARE FOOD/TIME IS MONEY] = IDEAS ARE FOOD
2. "She shot down every proposal." [ARGUMENT IS WAR/LIFE IS A JOURNEY] = ARGUMENT IS WAR
3. "I'm at a crossroads in my career." [LIFE IS A JOURNEY/UNDERSTANDING IS SEEING] = LIFE IS A JOURNEY
4. "You're wasting my time." [TIME IS MONEY/IDEAS ARE FOOD] = TIME IS MONEY
5. "Can you shed some light on this?" [UNDERSTANDING IS SEEING/ARGUMENT IS WAR] = UNDERSTANDING IS SEEING
6. "Their relationship is going nowhere." [LIFE IS A JOURNEY/TIME IS MONEY] = LIFE IS A JOURNEY

=== GRAMMAR · USING METAPHOR WELL | Patterns and pitfalls
| Point | Example
|---|
| stay inside one family | We've come a long way, but there's still a road ahead. (journey + journey)
| avoid mixed metaphors | Not: We need to nip this in the bud before it snowballs.
| extend a metaphor for effect | If the economy is a patient, these reforms are surgery, not a sticking plaster.
| simile vs metaphor | like / as = simile: She fought like a lion. · Metaphor: She is a lion in negotiations.
| refresh a cliché | Not "food for thought" but "a whole meal of thought".
| signal it in formal writing | so to speak · as it were · figuratively speaking
> A dead metaphor is safe in any register; a vivid new one draws attention, so use it where you want impact.

=== EXERCISE 2 | Spot the better sentence
? Choose the sentence with a consistent metaphor.
1. [The plan is still half-baked; it needs more time in the oven./The plan is still half-baked; it needs more fuel.] = The plan is still half-baked; it needs more time in the oven.
2. [We won the battle, but lost the war./We won the battle, but missed the boat.] = We won the battle, but lost the war.
3. [She attacked his claim and he defended it./She attacked his claim and he digested it.] = She attacked his claim and he defended it.
4. [We're running out of time, so let's not waste any more./We're running out of time, so let's not digest any more.] = We're running out of time, so let's not waste any more.
5. [The project hit a dead end, so we changed direction./The project hit a dead end, so we changed the recipe.] = The project hit a dead end, so we changed direction.
6. [Her explanation shed light on a murky issue./Her explanation shed light on a half-baked issue.] = Her explanation shed light on a murky issue.

=== READING · 1 OF 2 | The images we think with
> In 1980, the linguist George Lakoff and the philosopher Mark Johnson published a short book with a large ambition. Metaphors We Live By argued that metaphor is not a decorative device reserved for poets but a basic tool of everyday thought. Consider how English speakers talk about arguments: we attack weak points, defend positions, shoot down objections and win or lose. Lakoff and Johnson suggested that such expressions are not isolated idioms but surface signs of a deeper pattern, ARGUMENT IS WAR, which shapes how we actually conduct disagreements.
> Imagine, they proposed, a culture in which argument was understood as a dance, with partners aiming at a balanced and elegant performance. People there would argue differently, and might not even recognise what we do as arguing at all. The metaphor, in other words, does not merely describe the activity; it partly defines it.

=== READING · 2 OF 2 | The images we think with
> Later research has tested how far metaphors can steer judgement. In a series of experiments published in 2011, psychologists at Stanford asked people to read a short report about rising crime in an imaginary city. For some readers, crime was described as a beast preying on the city; for others, as a virus infecting it. The rest of the report was identical. Those who read about a beast were more likely to recommend catching and jailing criminals, while those who read about a virus more often favoured investigating causes and reforming society. Strikingly, few participants identified the metaphor as the reason for their choice.
> Scholars still debate the size of such effects, and no one believes a single word can override a lifetime of beliefs. But the lesson for anyone who writes or speaks in public is clear. Choosing a metaphor means choosing a frame, and every frame lets some things in while leaving others out.

=== READING · CHECK | True, false or not given?
? Read the article. Choose the right answer.
1. Lakoff and Johnson believed metaphor is mainly a tool for poets. [True/False/Not given] = False
2. They imagined a culture where argument is seen as a dance. [True/False/Not given] = True
3. The book became a bestseller in many countries. [True/False/Not given] = Not given
4. In the 2011 study, the two groups read completely different reports. [True/False/Not given] = False
5. Readers of the "beast" version preferred tougher policing. [True/False/Not given] = True
6. Most participants said the metaphor had influenced their decision. [True/False/Not given] = False

=== READING · DISCUSS | Your answers
? Answer in your own words. Then compare with the model answer.
1. What is the main claim of Metaphors We Live By? = That metaphor is a basic part of everyday thinking, and deep patterns like ARGUMENT IS WAR shape how we understand and do things.
2. Why do the authors imagine a culture where argument is a dance? = To show that a different metaphor would lead to a different way of arguing, so the metaphor partly defines the activity.
3. What did the crime experiment show? = Describing crime as a beast or a virus changed which solutions people preferred, even though the facts were the same.
4. What does the writer mean by "every frame lets some things in while leaving others out"? = Each metaphor highlights some aspects of an issue and hides others, so the choice of metaphor guides what we notice and think.

=== EXERCISE 3 | Complete the idiom
? Write one word.
1. Your idea is interesting, but it's still half-___. = baked
2. That's an interesting point — it gives me food for ___. = thought
3. She completely shot ___ my proposal in the meeting. = down
4. We're running ___ of time; let's decide now. = out
5. After five years, I feel I'm at a ___ in my career. = crossroads

=== SPEAKING · REFRAME | Change the picture
Take one issue (immigration, climate change, illness, education) and describe it with two different metaphors, e.g. a war vs a journey. How does each metaphor change the solutions people would choose?

=== SPEAKING · DEBATE AND STORIES | Over to you
- Debate: "Politicians should be banned from using war metaphors." Agree or disagree?
- Argue the opposite of your real view on whether language shapes thought.
- Tell a story about a turning point in your life using the LIFE IS A JOURNEY family.

=== WRAP-UP | 60 seconds
In 60 seconds: describe your week using only one metaphor family (journey, war, food or money) — consistently, with no mixing.`,
  shortTask: { instructions: "Complete each sentence with one word from a metaphor family or an expression from the class.",
    questions: ["Don't ___ your time on things that don't matter.", "Her plan was ___-baked and fell apart quickly.", "This book gave me a lot of food for ___.", "He tried to ___ his position, but the evidence was against him.", "The negotiations have reached a dead ___.", "Her clear explanation ___ light on the problem.", "\"We'll burn that bridge when we come to it\" is a ___ metaphor.", "\"The leg of a table\" is a ___ metaphor: nobody notices it any more."],
    answers: ["waste", "half", "thought", "defend", "end", "shed", "mixed", "dead"] },
  longTask: { instructions: "Use at least ten metaphorical expressions from at least three families, one extended metaphor, and no mixed metaphors.", writing: "Write an essay: \"Do the words we use shape the way we think?\" Use examples from English, from your own language and from the article.", minWords: 300 },
  speakingTask: { questions: ["Choose a metaphor for your life so far and explain it in detail.", "Give an example of how the media or politicians frame an issue with a metaphor. What does it hide?"] },
},
/* ---------------------------------------------------------------- 24 */
{
  title: "Last words",
  topic: "Legacy, endings and memorable speeches · tone and register across the course · course review",
  slidesText: `=== Last words
style: dark
sub: Endings stay with us. How a story, a speech or a course finishes shapes how we remember all of it. Look back at the C2 course, review its structures, and choose your own last words with care.

=== TODAY | By the end of this class, you can…
1) review the key structures of C2 part 2 and choose them for effect
2) control tone and register: formal, neutral, warm, ironic
3) discuss legacy, endings and how we remember experiences
4) write and deliver a short, memorable closing speech

=== WARM-UP | Let's talk
- What's the best ending of a film or book you know? Why does it work?
- How would you like to be remembered at work, or by your friends?
- What's one thing this course has changed in the way you use English?

=== NEW WORDS · 1 OF 2 | Legacy and endings
| Expression | Meaning | Example
|---|
| a legacy | what you leave behind for others | Her real legacy is the students she trained.
| to bid farewell | to say goodbye (formal) | He bid farewell to the team after thirty years.
| a swan song | a final performance or work | The album proved to be the band's swan song.
| poignant | causing a sharp feeling of sadness | a poignant final scene
| closure | a feeling that something has properly ended | The apology gave the family some closure.
| to go out on a high | to finish at a moment of success | She retired after winning — going out on a high.
| bittersweet | happy and sad at the same time | Graduation is always bittersweet.
| to come full circle | to end where you began | The story comes full circle in the last chapter.

=== NEW WORDS · 2 OF 2 | Tone and register
| Tone | Signals | Example
|---|
| formal | Latinate verbs, passives, no contractions | It is with great regret that we announce…
| neutral | clear, standard, some contractions | We're sorry to say that…
| warm | personal pronouns, direct address, emotion | I can't tell you how much this means to me.
| ironic | saying the opposite, understatement | Well, that went brilliantly. (it didn't)
| understated | less than the truth, for effect | It was not the worst day of my life. (it was great)

=== EXERCISE 1 | Choose the expression
? Choose the best expression.
1. She retired after her best season ever, [going out on a high/coming full circle]. = going out on a high
2. The final scene, with the empty chair, was deeply [poignant/understated]. = poignant
3. Leaving the city where I grew up was [bittersweet/closure]: sad, but exciting. = bittersweet
4. The novel ends in the same café where it began — it comes [full circle/to closure]. = full circle
5. The concert turned out to be the singer's [swan song/legacy]; she never performed again. = swan song
6. "It is with great regret that we announce…" is [formal/ironic]. = formal

=== GRAMMAR · C2 REVIEW | Structures for effect
| Structure | Effect | Example
|---|
| hedging and boosting | precise confidence | It could be argued that… · There is compelling evidence that…
| negative inversion | drama, emphasis | Never had I felt so proud. · Little did we know…
| inverted conditionals | formal elegance | Had I known then what I know now, …
| nominal relative clauses | focus | What matters most is not the ending but the journey.
| compact clauses | economy | Having reached the end, we can look back.
| cohesion devices | flow | Two paths lay ahead; the latter proved wiser.
| register choice | tone | bid farewell (formal) · say goodbye (neutral) · head off (informal)
| consistent metaphor | memorability | We have come a long way, and the road goes on.

=== EXERCISE 2 | Choose for effect
? Choose the best option.
1. [Never had I/Never I had] felt so nervous before a speech. = Never had I
2. [Had I known/If I had knew] how hard it would be, I might not have started. = Had I known
3. [What matters/That matters] most is how you finish. = What matters
4. [Having finished/Finished having] the course, she felt ready for anything. = Having finished
5. Formal: The company [bids farewell to/says bye to] its founder. = bids farewell to
6. Warm: [I can't tell you how grateful I am./Gratitude is hereby expressed.] = I can't tell you how grateful I am.

=== READING · 1 OF 2 | Why endings matter
> In a famous series of experiments in the 1990s, the psychologist Daniel Kahneman and his colleagues asked volunteers to hold a hand in painfully cold water for sixty seconds. In a second trial, they held a hand in the same water for sixty seconds, followed by an extra thirty seconds during which the water was warmed very slightly. Objectively, the second trial contained more discomfort. Yet when asked which experience they would rather repeat, most people chose the longer one. What they remembered was not the total amount of pain but, above all, how it ended.
> Kahneman called this the peak-end rule: we judge an experience largely by its most intense moment and its final moment. A holiday with a wonderful last day is remembered more fondly than a better holiday that ended with a lost suitcase. A course, a career or a relationship may be judged in the same lopsided way.

=== READING · 2 OF 2 | Why endings matter
> Perhaps this is why final words carry such weight. In 1939, the baseball player Lou Gehrig, forced to retire by the illness that now often bears his name, told a packed stadium that he considered himself "the luckiest man on the face of the earth". Few people remember his statistics; many remember that sentence.
> Endings also reveal what we value. Bronnie Ware, an Australian palliative care worker, wrote about the regrets her patients most often expressed near the end of their lives. High on the list was wishing they had had the courage to live a life true to themselves, rather than the life others expected of them; not one, she noted, wished they had spent more time at the office.
> So, as this course comes full circle, it is worth asking not only what you have learned, but how you want this chapter to end — and which last words you would like to be remembered by.

=== READING · CHECK | True, false or not given?
? Read the article. Choose the right answer.
1. In the second trial, the volunteers felt less discomfort overall. [True/False/Not given] = False
2. Most volunteers chose to repeat the longer trial. [True/False/Not given] = True
3. According to the peak-end rule, we remember the total amount of pain. [True/False/Not given] = False
4. Gehrig's speech was broadcast in many countries. [True/False/Not given] = Not given
5. Bronnie Ware wrote about her patients' regrets. [True/False/Not given] = True
6. Some of her patients wished they had worked more. [True/False/Not given] = False

=== READING · DISCUSS | Your answers
? Answer in your own words. Then compare with the model answer.
1. Why did most people prefer the longer, more painful trial? = Because it ended less badly, and people remember an experience mainly by its peak and its ending, not its total.
2. How could the peak-end rule affect how we judge a holiday or a course? = A good or bad final moment can change our memory of the whole experience, even if most of it was different.
3. Why does the writer mention Lou Gehrig? = To show that a few final words can be remembered far longer than a whole career of achievements.
4. What do the regrets in Bronnie Ware's account suggest about our values? = That at the end people value being true to themselves more than work or other people's expectations.

=== EXERCISE 3 | Complete
? Write one word.
1. ___ had I imagined I would give a speech in English. = Never
2. ___ I known how much I would enjoy it, I would have started sooner. = Had
3. ___ I will remember most is the people. = What
4. The story comes full ___ in the final chapter. = circle
5. He decided to retire after the title, going out on a ___. = high

=== SPEAKING · YOUR SPEECH | Last words
Prepare a 90-second closing speech for this course. Use at least one inversion, one inverted conditional, one nominal relative clause and one consistent metaphor. Deliver it to your teacher. Which line is the most memorable?

=== SPEAKING · LOOK BACK, LOOK AHEAD | Over to you
- Which class or topic in this course will you remember, and why?
- Debate: "How something ends matters more than how it begins." Agree or disagree?
- What is the legacy you would like to leave — at work, in your family, or in your community?

=== WRAP-UP | 60 seconds
In 60 seconds: say goodbye to this course in two registers — first formally, then warmly.`,
  shortTask: { instructions: "Complete each sentence with one word: a structure from the C2 review or an expression from the class.",
    questions: ["___ had she spoken so openly in public.", "___ we known about the delay, we would have taken the train.", "___ surprised me most was how quickly the year passed.", "___ completed the final exam, the students celebrated.", "Retiring at the top of her career, she went out on a ___.", "Graduation day was ___: happy, but sad to say goodbye.", "The album turned out to be the band's swan ___.", "The apology finally gave the family some ___."],
    answers: ["Never", "Had", "What", "Having", "high", "bittersweet", "song", "closure"] },
  longTask: { instructions: "Use at least eight different structures from the C2 review (inversion, inverted conditionals, nominal relative clauses, compact clauses, cohesion, hedging, consistent metaphor) and control your register.", writing: "Write a farewell speech or letter (to a team, a class or a place you are leaving). Look back, say what it meant, and end with memorable last words.", minWords: 300 },
  speakingTask: { questions: ["Give a short farewell speech for this course, first in a formal and then in a warm register.", "How would you like to be remembered? Explain what legacy means to you.", "Which structure or expression from this course will you use most in the future? Why?"] },
},
];
