/* A2 (Elementary) course, part 2: classes 13–24 for the Psotek Classroom library, written as slides in the text format of
   src/classroom-slides.js (the same style as the teacher's own decks). They build on part 1 (a2.mjs) with new everyday topics
   and one piece of grammar each. Exercises carry their answers after " = ". All texts are original.
   Build the SQL with: node content/build-slide-levels.mjs a1-2 a2-2 */

export const level = "A2";
export const part = 2;

// only appended to the A2 syllabus, after the topics that are already there
export const syllabus = {
  topics: [
    ["Home sweet home", "Renting, moving and describing a flat · the present perfect with for and since."],
    ["Fit and healthy", "Sport, exercise and staying healthy · adverbs (slowly, well, hard)."],
    ["Can I give you a hand?", "Offers, promises and helping people · will and Shall I…?"],
    ["Lost and found", "Travel problems and lost things · something, anything, nobody, everywhere."],
    ["In the news", "Everyday news and events · the past simple or the present perfect?"],
    ["Is it OK if…?", "Asking for permission at work and at home · Can I…? Could I…? Do you mind if…?"],
    ["At the airport", "Flights, check-in and travel plans · the present continuous for future arrangements."],
    ["Big decisions", "Choosing a course, a flat or a job · will or going to?"],
    ["Who invented it?", "Inventions and everyday objects · the passive (is made, was invented)."],
    ["Friends for life", "Friendship and relationships · phrasal verbs (get on with, fall out, catch up)."],
    ["So do I!", "Likes, dislikes and opinions · so do I, neither do I, too and either."],
    ["My English journey", "Looking back and looking forward · course review."],
  ].map(([title, summary]) => ({ title, summary })),
};

export const classes = [
/* ---------------------------------------------------------------- 13 */
{
  title: "Home sweet home",
  topic: "Renting, moving and describing a flat · the present perfect with for and since",
  slidesText: `=== Home sweet home
style: dark
sub: I've lived here for ten years. We've had this sofa since 2015. Talk about your home — and how long things have been true.

=== TODAY | By the end of this class, you can…
1) use the present perfect with for and since
2) ask How long have you…?
3) talk about renting, moving and your home
4) describe a flat for rent

=== WARM-UP | Let's start
- Do you live in a flat or a house?
- How long have you lived there?
- What do you like most about your home?

=== NEW WORDS · 1 OF 2 | Home
| Word or phrase | Example
|---|
| rent / the rent | We rent a flat. The rent is 2,500 złoty.
| a landlord | Our landlord is very nice.
| move (house) | We moved last year.
| furnished | The flat is furnished — it has a bed, a sofa and a table.
| a balcony | We eat breakfast on the balcony.
| a neighbour | Our neighbours are quiet.
| bills | The bills (gas, electricity) are extra.
| spacious | The living room is spacious.
| cosy | Our flat is small but cosy.

=== NEW WORDS · 2 OF 2 | for or since?
| for + a period of time | since + a point in time
|---|
| for ten years | since 2015
| for six months | since January
| for a week | since Monday
| for a long time | since I was a child

=== EXERCISE 1 | Home words
? Choose the right word.
1. Every month we pay the [rent/landlord]. = rent
2. The flat has a bed, a sofa and a table. It's [furnished/spacious]. = furnished
3. The person who owns our flat is the [landlord/neighbour]. = landlord
4. Electricity and gas are [bills/balconies]. = bills
5. The room is small but warm and nice. It's [cosy/spacious]. = cosy
6. We [moved/rented] to Gdańsk last year. = moved

=== GRAMMAR · PRESENT PERFECT WITH FOR AND SINCE | How long?
| Question | Answer
|---|
| How long have you lived here? | I've lived here for ten years.
| How long has she had her car? | She's had it since 2020.
| How long have you known Tom? | I've known him since school.
| How long have they been married? | They've been married for 25 years.
> Use the present perfect (have + past participle) for something that started in the past and is still true now.
> Not: I live here for ten years → I've lived here for ten years.

=== EXERCISE 2 | for or since?
? Choose the right word.
1. I've lived in this flat [for/since] five years. = for
2. She's worked here [since/for] 2021. = since
3. We've had our dog [for/since] six months. = for
4. I've known Marta [since/for] we were children. = since
5. They've been married [for/since] a long time. = for
6. He's been ill [since/for] Monday. = since

=== READING | The flat on Green Street
> Ewa and Bartek have lived in their flat on Green Street for six years. It's on the third floor and it has a small balcony with flowers. They've had the same landlord since they moved in, and he's very friendly.
> The flat isn't big — there's a living room, a bedroom, a small kitchen and a bathroom — but it's cosy. The rent is 2,800 złoty a month, and the bills are extra.
> But now there's a problem: they've had a baby! Little Zosia has lived with them since March, and the flat is too small. "We've looked for a new flat for two months," says Ewa. "We want a garden. But it isn't easy — and it's expensive!"

=== READING · QUESTIONS | True or false?
? Read the text. Is it true or false?
1. Ewa and Bartek have lived on Green Street for six years. [True/False] = True
2. The flat is on the first floor. [True/False] = False
3. They've had the same landlord since they moved in. [True/False] = True
4. The bills are included in the rent. [True/False] = False
5. Zosia has lived with them since March. [True/False] = True
6. They've found a new flat with a garden. [True/False] = False

=== EXERCISE 3 | How long?
? Write for or since, or the verb in the present perfect.
1. They've lived there ___ six years. = for
2. Zosia has lived with them ___ March. = since
3. They ___ for a new flat for two months. (look) = 've looked / have looked
4. Ewa and Bartek ___ the same landlord since they moved in. (have) = 've had / have had
5. I've known my best friend ___ 2010. = since

=== SPEAKING · INTERVIEW | How long have you…?
Ask your teacher: How long have you lived in your home? had your phone? known your best friend? worked or studied where you are now? Write the answers and report: "Anna has had her phone for two years."

=== SPEAKING · ABOUT YOU | Your home
- Describe your home: rooms, balcony, neighbours.
- What would you change about it?
- Would you prefer to rent or to buy? Why?

=== WRAP-UP | 60 seconds
Describe your home and use for and since at least three times.`,
  shortTask: { instructions: "Write for, since, or the verb in the present perfect, or a word from the class.",
    questions: ["I've lived here ___ 2018.", "We've had this car ___ three years.", "She ___ in this company since January. (work)", "How long ___ you known Tom?", "Every month we pay the ___ to our landlord.", "The flat is ___: it has a bed, a table and a sofa.", "Our ___ live next door. They're very friendly.", "Gas and electricity ___ are not included."],
    answers: ["since", "for", "'s worked / has worked", "have", "rent", "furnished", "neighbours", "bills"] },
  longTask: { instructions: "Use the present perfect with for and since at least five times.", writing: "Write an advert for your flat or house (80–100 words). Describe it and say how long you have lived there.", minWords: 80 },
  speakingTask: { questions: ["Describe your home. How long have you lived there?", "How long have you known your best friend? How did you meet?"] },
},
/* ---------------------------------------------------------------- 14 */
{
  title: "Fit and healthy",
  topic: "Sport, exercise and staying healthy · adverbs (slowly, well, hard)",
  slidesText: `=== Fit and healthy
style: dark
sub: She runs fast. He swims well. I work too hard! Talk about sport and staying healthy — and how people do things.

=== TODAY | By the end of this class, you can…
1) make adverbs from adjectives: quick → quickly
2) use irregular adverbs: well, fast, hard, late
3) talk about sport and exercise
4) give tips for a healthy life

=== WARM-UP | Let's start
- Do you do any sport? How often?
- Which sport do you like watching?
- What do you do to stay healthy?

=== NEW WORDS · 1 OF 2 | Sport and exercise
| play | go | do
|---|
| play football | go swimming | do yoga
| play tennis | go running | do exercise
| play basketball | go cycling | do judo
| play volleyball | go skiing | do pilates
> play + ball games · go + -ing · do + other activities

=== NEW WORDS · 2 OF 2 | Staying healthy
| Word or phrase | Example
|---|
| fit | She's very fit — she runs every day.
| a gym | I go to the gym twice a week.
| a coach / a trainer | My trainer is very strict.
| a match / a race | We won the match!
| win / lose | Did you win or lose?
| warm up | Always warm up before you run.
| a step counter | My step counter says 12,000 steps today.
| get in shape | I want to get in shape for summer.

=== EXERCISE 1 | play, go or do?
? Choose the right verb.
1. I [play/go] tennis on Saturdays. = play
2. We [go/do] swimming every week. = go
3. She [does/plays] yoga in the morning. = does
4. They [go/play] running in the park. = go
5. Before a race, always [warm up/win]. = warm up
6. I want to [get in shape/lose] before the summer. = get in shape

=== GRAMMAR · ADVERBS | How do you do it?
| Adjective (+ noun / be) | Adverb (+ verb)
|---|
| She's a quick runner. | She runs quickly.
| He's a careful driver. | He drives carefully.
| It's an easy exercise. | You can do it easily.
| He's a good swimmer. | He swims well. (irregular!)
| It's a fast car. | It goes fast. (same form)
| She's a hard worker. | She works hard. (same form)
> Most adverbs = adjective + -ly: slow → slowly, quiet → quietly, happy → happily.
> Not: He swims good → He swims well. · hardly = almost not (different meaning!).

=== EXERCISE 2 | Adjective or adverb?
? Choose the right word.
1. She speaks English very [well/good]. = well
2. Please drive [careful/carefully]. = carefully
3. He's a [quick/quickly] learner. = quick
4. We worked very [hard/hardly] for the match. = hard
5. The old man walked [slow/slowly] to the bus stop. = slowly
6. My brother runs very [fast/fastly]. = fast

=== READING | 10,000 steps
> Last January, Piotr was 45, he worked hard in an office all day and he never did sport. "I was tired all the time," he says. "I slept badly and I ate quickly at my desk."
> His doctor gave him a simple idea: walk 10,000 steps a day. Piotr bought a step counter. At first it was difficult. He walked slowly and only did 4,000 steps. But every week he walked a little more. He started to take the stairs, not the lift, and he walked to work.
> In April he went running for the first time. In September he ran a 5 km race. He didn't win, of course, but he finished happily — and he wasn't last!
> "Now I sleep well and I feel great," he says. "The secret? Start slowly, but don't stop."

=== READING · QUESTIONS | True or false?
? Read the text. Is it true or false?
1. Piotr did a lot of sport last January. [True/False] = False
2. He slept badly. [True/False] = True
3. The doctor told him to walk 10,000 steps a day. [True/False] = True
4. At first he did 10,000 steps every day. [True/False] = False
5. He ran a 5 km race in September. [True/False] = True
6. He won the race. [True/False] = False

=== EXERCISE 3 | Make an adverb
? Write the adverb.
1. slow → ___ = slowly
2. good → ___ = well
3. happy → ___ = happily
4. careful → ___ = carefully
5. hard → ___ = hard

=== SPEAKING · SURVEY | How fit are we?
Ask your teacher: How often do you do exercise? What sport do you play or do? How well do you sleep? Do you eat quickly or slowly? Then answer yourself. Who is fitter?

=== SPEAKING · ABOUT YOU | Healthy life
- Which sport can you do well?
- What's your best tip for staying healthy?
- Debate: "Walking is better than going to the gym." Agree or disagree?

=== WRAP-UP | 60 seconds
Give five tips for a healthy life. Use five different adverbs.`,
  shortTask: { instructions: "Write the adverb, or play / go / do, or a word from the class.",
    questions: ["She sings very ___. (good)", "Please speak ___. The baby is sleeping. (quiet)", "He drives too ___. (fast)", "I ___ yoga every Sunday.", "We ___ cycling in the mountains.", "They ___ football after school.", "Always ___ up before you run.", "She runs every day. She's very ___."],
    answers: ["well", "quietly", "fast", "do", "go", "play", "warm", "fit"] },
  longTask: { instructions: "Use at least six adverbs and play / go / do.", writing: "Write about your sport and exercise habits (80–100 words). What do you do, how often and how well?", minWords: 80 },
  speakingTask: { questions: ["What sport or exercise do you do? How well can you do it?", "What do you do to stay healthy? Give three tips."] },
},
/* ---------------------------------------------------------------- 15 */
{
  title: "Can I give you a hand?",
  topic: "Offers, promises and helping people · will and Shall I…?",
  slidesText: `=== Can I give you a hand?
style: dark
sub: Those bags look heavy — I'll help you! Shall I open the window? I promise I'll call you. Offering help and making promises.

=== TODAY | By the end of this class, you can…
1) make offers with I'll… and Shall I…?
2) make promises: I'll… / I won't…
3) accept and refuse help politely
4) make quick decisions: OK, I'll take the red one.

=== WARM-UP | Let's start
- When did you last help someone? What did you do?
- Do you like asking for help?
- What promises do people often break?

=== NEW WORDS · 1 OF 2 | Helping
| Word or phrase | Example
|---|
| give someone a hand | Can I give you a hand with that?
| carry | I'll carry your bag.
| heavy / light | This box is really heavy.
| lend | I'll lend you my umbrella.
| pick someone up | I'll pick you up from the station.
| promise | I promise I'll be on time.
| forget / remember | Don't forget to call me!
| That's very kind of you. | (when someone offers help)

=== NEW WORDS · 2 OF 2 | Accepting and refusing
| Accept | Refuse politely
|---|
| Yes, please. That's very kind. | No, thanks. I'm OK.
| Thanks a lot! | That's kind, but I can manage.
| That would be great. | Don't worry, it's fine.

=== EXERCISE 1 | Helping words
? Choose the right word.
1. This box is very [heavy/light]. Can you help me? = heavy
2. Can I give you a [hand/arm] with your bags? = hand
3. It's raining. I'll [lend/borrow] you my umbrella. = lend
4. Your train arrives at 6? I'll [pick you up/carry you] at the station. = pick you up
5. Thank you for helping — that's very [kind/heavy] of you. = kind
6. I [promise/forget] I'll call you tomorrow. = promise

=== GRAMMAR · WILL FOR OFFERS AND PROMISES | I'll help you!
| Use | Example
|---|
| offer (I decide now) | You look cold. I'll close the window.
| promise | I'll call you tomorrow. I won't be late.
| quick decision | Tea or coffee? — I'll have tea, please.
| Shall I…? (offer as a question) | Shall I carry your bag? · Shall I call a taxi?
| Shall we…? (suggestion) | Shall we go for a walk?
> Use 'll (will) for decisions at the moment of speaking: The phone's ringing. — I'll answer it!
> won't = will not: I won't tell anyone.

=== EXERCISE 2 | Offers and promises
? Choose the best answer.
1. I can't open this jar. — [I'll help you./I help you.] = I'll help you.
2. It's hot in here. — [Shall I open the window?/Do I open the window?] = Shall I open the window?
3. Please don't tell anyone. — [I won't tell anyone./I don't tell anyone.] = I won't tell anyone.
4. Tea or coffee? — [I'll have coffee, please./I'm having coffee.] = I'll have coffee, please.
5. The phone is ringing! — [I'll get it!/I get it!] = I'll get it!
6. It's late. [Shall we/Will we] go home? = Shall we

=== READING | A good neighbour
> Mrs Wiśniewska is 82 and lives alone on the fourth floor. Last winter she broke her leg, and the lift in her building didn't work.
> Her neighbour Kuba, a 25-year-old student, knocked on her door. "Hello! I'm going to the shop. Shall I buy you some bread and milk?" Mrs Wiśniewska smiled. "That's very kind of you!"
> After that, Kuba helped her every day. He carried her shopping and took her rubbish out. "I'll come every morning before university," he promised — and he did.
> When her leg was better, Mrs Wiśniewska made him a big apple cake. "I can't pay you," she said, "but I'll teach you to cook!" Now every Sunday they cook together. "She's the best teacher I've ever had," says Kuba.

=== READING · QUESTIONS | True or false?
? Read the text. Is it true or false?
1. Mrs Wiśniewska lives with her family. [True/False] = False
2. The lift in her building didn't work. [True/False] = True
3. Kuba offered to buy her bread and milk. [True/False] = True
4. Kuba helped her only once. [True/False] = False
5. Mrs Wiśniewska paid Kuba a lot of money. [True/False] = False
6. Now they cook together on Sundays. [True/False] = True

=== EXERCISE 3 | Complete
? Write one word.
1. ___ I carry your bag? = Shall
2. Don't worry, I ___ be late. I promise! = won't
3. You look tired. I ___ make dinner tonight. = 'll / will
4. That's very ___ of you! = kind
5. Can I give you a ___? = hand

=== SPEAKING · ROLE-PLAY | Can I help?
Your teacher gives you situations: a tourist is lost; a colleague has too much work; a friend is moving house; an old man has heavy bags. Offer help with I'll… and Shall I…? Your teacher accepts or refuses politely.

=== SPEAKING · ABOUT YOU | Helping and promises
- Who helps you most in your life?
- What promise did you make recently? Did you keep it?
- Debate: "You should always help strangers." Agree or disagree?

=== WRAP-UP | 60 seconds
Make three offers and two promises to your teacher.`,
  shortTask: { instructions: "Write one word.",
    questions: ["The phone's ringing! I ___ answer it.", "___ I open the window? It's very hot.", "I promise I ___ forget your birthday. (will not)", "It's raining. I'll ___ you my umbrella.", "That box looks heavy. Can I give you a ___?", "Your train arrives at 8? I'll pick you ___.", "Thank you! That's very ___ of you.", "___ we go for a coffee after class?"],
    answers: ["'ll / will", "Shall", "won't", "lend", "hand", "up", "kind", "Shall"] },
  longTask: { instructions: "Use I'll, I won't and Shall I…? at least five times.", writing: "Your friend is moving to a new flat next week. Write a message (80–100 words) offering help and making promises.", minWords: 80 },
  speakingTask: { questions: ["Tell a story about a time someone helped you.", "A friend is ill at home. What can you do for them? Use I'll… and Shall I…?"] },
},
/* ---------------------------------------------------------------- 16 */
{
  title: "Lost and found",
  topic: "Travel problems and lost things · something, anything, nobody, everywhere",
  slidesText: `=== Lost and found
style: dark
sub: I've looked everywhere, but I can't find it anywhere! Did anybody see anything? Talking about lost things and travel problems.

=== TODAY | By the end of this class, you can…
1) use something, anything, nothing, somebody, anybody, nobody, somewhere, anywhere, nowhere, everywhere
2) describe a lost item
3) report a problem at a lost property office
4) tell a short travel story

=== WARM-UP | Let's start
- What do you often lose?
- Have you ever lost something important on holiday?
- What do you do when you lose your keys?

=== NEW WORDS · 1 OF 2 | Lost things and travel problems
| Word or phrase | Example
|---|
| lose / lost | I lost my passport.
| find / found | Somebody found my wallet!
| a lost property office | Go to the lost property office.
| a suitcase / luggage | My luggage didn't arrive.
| a passport | Don't forget your passport!
| report | I want to report a lost bag.
| leave (something) | I left my phone on the train.
| steal / stolen | My bike was stolen.
| describe | Can you describe the bag?

=== NEW WORDS · 2 OF 2 | some-, any-, no-, every-
| | people | things | places
|---|
| some- (+) | somebody / someone | something | somewhere
| any- (− and ?) | anybody / anyone | anything | anywhere
| no- (= not any) | nobody / no one | nothing | nowhere
| every- (all) | everybody / everyone | everything | everywhere

=== EXERCISE 1 | Lost things
? Choose the right word.
1. I [left/lost] my phone on the bus — I put it on the seat and forgot it. = left
2. My bike isn't here! Somebody has [stolen/found] it. = stolen
3. My [luggage/passport] didn't arrive at the airport. = luggage
4. Go to the [lost property office/suitcase] at the station. = lost property office
5. Can you [describe/report] your bag? What colour is it? = describe
6. Good news! Somebody [found/lost] my wallet. = found

=== GRAMMAR · SOME-, ANY-, NO-, EVERY- | Who, what, where?
| Sentence | Example
|---|
| + some- | There's somebody at the door. · I want something to eat.
| − any- | I didn't see anybody. · I can't find it anywhere.
| ? any- | Is there anything in the bag? · Did anyone call?
| no- (with a + verb) | Nobody called. · There's nothing in the fridge.
| every- (singular verb) | Everybody is here. · Everything is OK.
> Don't use two negatives: I didn't see nobody → I didn't see anybody / I saw nobody.
> Offers use some-: Would you like something to drink?

=== EXERCISE 2 | Choose the right word
? Choose the right answer.
1. I can't find my keys [anywhere/somewhere]. = anywhere
2. Is there [anybody/somebody] here? Hello? = anybody
3. [Nobody/Anybody] called while you were out. = Nobody
4. I've looked [everywhere/nowhere] for my glasses! = everywhere
5. I didn't eat [anything/nothing] on the plane. = anything
6. Would you like [something/anything] to drink? = something

=== READING | The yellow suitcase
> Last summer, Monika flew from Warsaw to Lisbon for a holiday. When she arrived, she waited and waited, but her yellow suitcase didn't come. Everybody took their bags and left. Soon there was nobody there except her.
> She went to the lost luggage desk. "Can you describe your suitcase?" the man asked. "It's yellow, quite big, with a pink ribbon," she said. "Is there anything valuable in it?" "No — just clothes and three books."
> For three days Monika had nothing to wear except the clothes she was wearing. She looked for her suitcase everywhere online. Then, on the fourth day, somebody from the airline called. "We've found your suitcase — in Lima, Peru!"
> It arrived a week later, on her last day. "It had a better holiday than me," she laughs.

=== READING · QUESTIONS | True or false?
? Read the text. Is it true or false?
1. Monika's suitcase arrived in Lisbon with her. [True/False] = False
2. Soon nobody was there except Monika. [True/False] = True
3. There was something very expensive in the suitcase. [True/False] = False
4. For three days she had nothing else to wear. [True/False] = True
5. The suitcase went to Peru. [True/False] = True
6. The suitcase arrived on her first day. [True/False] = False

=== EXERCISE 3 | Complete
? Write one word: something, anything, nothing, somebody, anybody, nobody, everywhere, anywhere.
1. ___ took their bags and left. (all the people) = Everybody / Everyone
2. Is there ___ valuable in it? = anything
3. She had ___ to wear. = nothing
4. ___ from the airline called her. = Somebody / Someone
5. I can't find my phone ___. = anywhere

=== SPEAKING · ROLE-PLAY | Lost property
You lost something (a bag, a laptop, a jacket…) at the station. Your teacher works at the lost property office and asks questions: What is it? What colour? Where did you leave it? Is there anything inside? Then change.

=== SPEAKING · ABOUT YOU | Lost and found
- Tell us about something you lost. Did you find it?
- What's the strangest thing anybody has found in your home?
- Is there anywhere you always put your keys?

=== WRAP-UP | 60 seconds
Tell a short story about losing something. Use at least four words like somebody, anything, nowhere, everywhere.`,
  shortTask: { instructions: "Write one word with some-, any-, no- or every-, or a word from the class.",
    questions: ["I can't find my keys ___!", "Is there ___ in the fridge? I'm hungry.", "___ came to the meeting. The room was empty.", "___ is here. Let's start the lesson.", "There's ___ at the door. Can you open it?", "I ___ my umbrella on the train yesterday.", "My bike was ___ last night!", "Can you ___ the bag? What colour is it?"],
    answers: ["anywhere", "anything", "Nobody / No one", "Everybody / Everyone", "somebody / someone", "left", "stolen", "describe"] },
  longTask: { instructions: "Use at least six words with some-, any-, no- and every-.", writing: "Write a story (80–100 words) about a lost item on a trip. What happened? Did you find it?", minWords: 80 },
  speakingTask: { questions: ["Tell a story about something you lost. What happened?", "Describe your bag and what's in it right now."] },
},
/* ---------------------------------------------------------------- 17 */
{
  title: "In the news",
  topic: "Everyday news and events · the past simple or the present perfect?",
  slidesText: `=== In the news
style: dark
sub: A new bridge has opened! It opened on Monday. Have you heard the news? Talking about news — with the present perfect and the past simple.

=== TODAY | By the end of this class, you can…
1) choose the present perfect (news, no time) or the past simple (finished time)
2) give and react to news
3) understand short news stories
4) talk about recent events in your life

=== WARM-UP | Let's start
- How do you get the news: TV, radio, apps or friends?
- What's the best news you've heard this year?
- Do you read news in English?

=== NEW WORDS · 1 OF 2 | News words
| Word or phrase | Example
|---|
| the headlines | I only read the headlines.
| an article | There's an interesting article about it.
| happen | What happened?
| an accident | There was an accident on the motorway.
| a winner | The winner got 10,000 złoty.
| announce | The company has announced new jobs.
| increase / decrease | Prices have increased again.
| a storm | A storm hit the coast last night.
| a fire | Firefighters stopped the fire.

=== NEW WORDS · 2 OF 2 | Reacting to news
| Good news | Bad news | Surprising news
|---|
| That's great! | Oh no! | Really?
| Congratulations! | That's terrible. | No way!
| Lucky you! | I'm sorry to hear that. | Are you serious?

=== EXERCISE 1 | News words
? Choose the right word.
1. I don't read the articles, only the [headlines/winners]. = headlines
2. There was an [accident/increase] — two cars hit each other. = accident
3. The company has [announced/happened] 200 new jobs. = announced
4. Petrol prices have [increased/decreased] — it's more expensive now. = increased
5. My friend lost his job. — [I'm sorry to hear that./Lucky you!] = I'm sorry to hear that.
6. I've won the lottery! — [No way!/That's terrible.] = No way!

=== GRAMMAR · PRESENT PERFECT OR PAST SIMPLE? | News and details
| Present perfect (news, no time) | Past simple (details, finished time)
|---|
| A new bridge has opened in the city. | It opened on Monday morning.
| I've found a new job! | I found it last week.
| Have you heard the news? | When did you hear it?
| She's been to Japan three times. | She went there in 2019.
> With yesterday, last week, in 2020, ago, When…? use the past simple: I saw him yesterday (not: I've seen him yesterday).
> News often starts with the present perfect, then continues with the past simple.

=== EXERCISE 2 | Choose the right form
? Choose the right answer.
1. I [lost/'ve lost] my keys yesterday. = lost
2. Have you heard? Anna [has had/had] a baby! = has had
3. When [did you arrive/have you arrived]? = did you arrive
4. A storm [hit/has hit] the coast last night. = hit
5. I [have never been/never went] to Rome. = have never been
6. We [moved/have moved] here two years ago. = moved

=== READING | Local news
> Good news for cyclists! The city has opened a new bike path along the river. It opened on Saturday, and more than 3,000 people used it on the first day. "I've cycled to work every day this week," said one office worker. "It's fantastic!"
> Bad news for drivers: petrol prices have increased again. They went up by 20 groszy last week.
> And finally, a surprising story. A cat has travelled 300 kilometres to find its family! Mruczek got lost on a family holiday in the mountains in June. Last Tuesday, he arrived at the family's front door in Łódź — thin, tired, but happy. "We've never been so surprised!" said his owner.

=== READING · QUESTIONS | True or false?
? Read the text. Is it true or false?
1. The new bike path opened on Saturday. [True/False] = True
2. Only 300 people used it on the first day. [True/False] = False
3. Petrol prices have gone down. [True/False] = False
4. Mruczek got lost in June. [True/False] = True
5. Mruczek travelled 300 kilometres. [True/False] = True
6. The cat arrived home on Sunday. [True/False] = False

=== EXERCISE 3 | Complete
? Write the verb in the present perfect or past simple.
1. The city ___ a new bike path. (open — news) = 's opened / has opened
2. It ___ on Saturday. (open) = opened
3. Petrol prices ___ by 20 groszy last week. (go up) = went up
4. Mruczek ___ last Tuesday. (arrive) = arrived
5. Mruczek ___ lost on holiday in June. (get) = got

=== SPEAKING · NEWSROOM | Your news
Write three short news stories (good, bad, surprising) about your town, your company or your family. Start with the present perfect and add details in the past simple. Read them like a TV presenter. Your teacher reacts!

=== SPEAKING · ABOUT YOU | Your news
- What's new in your life? (I've started…, I've bought…)
- What did you do last weekend?
- Have you ever been in the news?

=== WRAP-UP | 60 seconds
Tell your teacher three pieces of news from your life this month, with details.`,
  shortTask: { instructions: "Write the verb in the present perfect or past simple, or a word from the class.",
    questions: ["I ___ a new job! I start on Monday. (find — news)", "We ___ to Spain last summer. (go)", "___ you ever been to London?", "She ___ her phone two days ago. (lose)", "There was an ___ on the motorway this morning.", "My sister has won! — Wow, ___!", "I only have time to read the ___.", "Prices have ___ again. Everything is more expensive."],
    answers: ["'ve found / have found", "went", "Have", "lost", "accident", "congratulations", "headlines", "increased"] },
  longTask: { instructions: "Use the present perfect for news and the past simple for details.", writing: "Write a short news article (80–100 words) about something that has happened in your town, at work or in your family.", minWords: 80 },
  speakingTask: { questions: ["What's new in your life this month? Give details.", "Tell us about an interesting news story you read or heard recently."] },
},
/* ---------------------------------------------------------------- 18 */
{
  title: "Is it OK if…?",
  topic: "Asking for permission at work and at home · Can I…? Could I…? Do you mind if…?",
  slidesText: `=== Is it OK if…?
style: dark
sub: Could I leave early today? Do you mind if I open the window? Is it OK if I bring a friend? Asking for permission politely.

=== TODAY | By the end of this class, you can…
1) ask for permission: Can I…? Could I…? Is it OK if I…? Do you mind if I…?
2) say yes and no politely
3) ask for permission at work, at home and in public places
4) understand signs: You can… / You can't…

=== WARM-UP | Let's start
- When did you last ask for permission? What for?
- What are you not allowed to do at work or at school?
- Is it OK to use your phone at dinner?

=== NEW WORDS · 1 OF 2 | Situations
| Word or phrase | Example
|---|
| leave early | Could I leave early today?
| borrow | Can I borrow your pen?
| use | Is it OK if I use your computer?
| take a day off | Could I take a day off on Friday?
| bring | Can I bring my dog?
| park | You can't park here.
| smoke | Smoking is not allowed.
| take photos | Can I take photos in the museum?
| allowed | Phones are not allowed in the exam.

=== NEW WORDS · 2 OF 2 | Answers
| Yes | No (politely)
|---|
| Sure. / Of course. | I'm sorry, but…
| Go ahead. | I'm afraid not.
| No problem. | I'd rather you didn't.
| Not at all. (to Do you mind if…?) | Actually, I do mind a bit.

=== EXERCISE 1 | Permission words
? Choose the right word.
1. Can I [borrow/lend] your pen? = borrow
2. Could I take a day [off/out] on Friday? = off
3. You can't [park/smoke] your car here. = park
4. Phones are not [allowed/borrowed] in the exam. = allowed
5. Can I take a photo? — [Go ahead./I'm afraid.] = Go ahead.
6. Do you mind if I sit here? — [Not at all./Yes, sure.] = Not at all.

=== GRAMMAR · ASKING FOR PERMISSION | From informal to very polite
| Structure | Example
|---|
| Can I + verb? (informal) | Can I use your phone?
| Could I + verb? (polite) | Could I leave early today?
| Is it OK if I + present? | Is it OK if I open the window?
| Do you mind if I + present? (very polite) | Do you mind if I sit here?
> Answer to Do you mind if…? — Not at all / No, go ahead = YES, you can! (I don't mind.)
> After if, use the present: Is it OK if I bring (not: if I will bring) my friend?

=== EXERCISE 2 | Choose the right form
? Choose the right answer.
1. [Could I/Could I to] leave early today? = Could I
2. Is it OK if I [bring/will bring] my sister? = bring
3. Do you mind if I [open/to open] the window? = open
4. Do you mind if I sit here? — No, [go ahead/I do]. = go ahead
5. [Can I/Do I can] use your charger? = Can I
6. You [can't/don't] smoke in this building. = can't

=== READING | First day at the office
> It was Ola's first day at a new company. She wanted to be very polite.
> At 9 o'clock she asked her manager, "Could I have the Wi-Fi password, please?" — "Sure, here it is."
> At 11 she asked her colleague, "Do you mind if I open the window? It's very hot." — "Not at all. Go ahead."
> At lunchtime she asked, "Is it OK if I eat at my desk?" — "I'm afraid not. Food isn't allowed at the desks, but there's a nice kitchen."
> At 4 o'clock she remembered something. "Could I leave at 4:30 today? I've got a doctor's appointment." — "Of course. No problem."
> At home her husband asked, "So, how was your first day?" Ola smiled. "Very good. Everybody said yes — almost!"

=== READING · QUESTIONS | True or false?
? Read the text. Is it true or false?
1. Ola asked for the Wi-Fi password. [True/False] = True
2. Her colleague didn't want the window open. [True/False] = False
3. Ola can eat at her desk. [True/False] = False
4. There's a kitchen in the office. [True/False] = True
5. Ola wanted to leave early for a doctor's appointment. [True/False] = True
6. Her manager said no. [True/False] = False

=== EXERCISE 3 | Complete
? Write one word.
1. ___ I borrow your umbrella? = Can / Could
2. Is it OK ___ I park here? = if
3. Do you ___ if I close the door? = mind
4. — Not at ___. Go ahead. = all
5. I'm ___ not. Food isn't allowed here. = afraid

=== SPEAKING · ROLE-PLAY | Can I…?
Your teacher gives you cards with places (an office, a museum, a plane, a friend's home) and things you want to do. Ask for permission. Your teacher says yes or no politely — and gives a reason. Then swap.

=== SPEAKING · ABOUT YOU | Rules
- What do you need to ask permission for at work?
- What rules did your parents have when you were a child?
- Is it OK to use your phone in a restaurant? At the cinema? At a wedding?

=== WRAP-UP | 60 seconds
Ask your teacher for permission for five things, from informal to very polite.`,
  shortTask: { instructions: "Write one word.",
    questions: ["___ I use your phone? Mine is dead.", "Is it OK ___ I bring my son to the party?", "Do you ___ if I sit here?", "Do you mind if I open the window? — Not at ___.", "Could I take a day ___ next Monday?", "Can I ___ your pen? I'll give it back.", "Phones aren't ___ in the exam room.", "I'm ___ not. You can't park here."],
    answers: ["Can / Could", "if", "mind", "all", "off", "borrow", "allowed", "afraid"] },
  longTask: { instructions: "Use Can I…?, Could I…?, Is it OK if…? and Do you mind if…?", writing: "Write an email to your manager or teacher (80–100 words) asking for permission for two or three things.", minWords: 80 },
  speakingTask: { questions: ["Ask your manager for a day off. Be polite and give a reason.", "What are people not allowed to do in your workplace or school?"] },
},
/* ---------------------------------------------------------------- 19 */
{
  title: "At the airport",
  topic: "Flights, check-in and travel plans · the present continuous for future arrangements",
  slidesText: `=== At the airport
style: dark
sub: I'm flying to Rome on Friday. We're meeting the client at 10. Talk about travel and your fixed plans for the future.

=== TODAY | By the end of this class, you can…
1) use the present continuous for future arrangements
2) understand airport words and announcements
3) check in and go through security
4) talk about your plans for next week

=== WARM-UP | Let's start
- When did you last fly? Where to?
- Do you like airports? Why, or why not?
- What are you doing this weekend?

=== NEW WORDS · 1 OF 2 | At the airport
| Word or phrase | Example
|---|
| check in | We need to check in two hours before.
| a boarding pass | Here's your boarding pass.
| hand luggage | Only one piece of hand luggage, please.
| security | Put your laptop in a tray at security.
| a gate | The flight leaves from gate 12.
| board / boarding | Boarding starts at 9:40.
| delayed / cancelled | Our flight is delayed by an hour.
| take off / land | The plane took off late but landed on time.
| a window / aisle seat | Can I have a window seat?

=== NEW WORDS · 2 OF 2 | Announcements
| You hear… | It means…
|---|
| Flight LO281 is now boarding at gate 7. | Go to gate 7 now.
| This is the final call for… | Hurry! Last chance!
| The flight is delayed. | It's late.
| Please have your boarding pass ready. | Get it out now.

=== EXERCISE 1 | Airport words
? Choose the right word.
1. Show your [boarding pass/gate] before you get on the plane. = boarding pass
2. At [security/check-in], you put your bag through a machine. = security
3. The plane leaves from [gate/aisle] 15. = gate
4. Our flight is [delayed/landed] — it's leaving two hours late. = delayed
5. I like looking outside. Can I have a [window/aisle] seat? = window
6. The plane will [land/board] in Rome at 14:20. = land

=== GRAMMAR · PRESENT CONTINUOUS FOR THE FUTURE | Fixed plans
| Sentence | Why
|---|
| I'm flying to Rome on Friday. | I've got the ticket.
| We're meeting the client at 10 tomorrow. | It's in the calendar.
| She's staying at the Hilton. | She's booked the hotel.
| What are you doing this weekend? | asking about plans
| I'm not working on Monday. | negative
> Use the present continuous + a future time (tomorrow, on Friday, next week) for arrangements: plans with a time, place or other people.
> The present simple is for timetables: The plane leaves at 9:40.

=== EXERCISE 2 | Choose the right form
? Choose the right answer.
1. I [am flying/fly] to London tomorrow. I've got my ticket. = am flying
2. What [are you doing/do you do] on Saturday evening? = are you doing
3. The train [leaves/is leaving] at 8:15 every morning. (timetable) = leaves
4. We [are meeting/meet] Tom for lunch on Friday. = are meeting
5. She [isn't coming/doesn't come] to the party tomorrow. She's ill. = isn't coming
6. Our flight [lands/is landing] at 22:30. (timetable) = lands

=== READING | A busy week
> Hi Marta,
> Thanks for your message! Sorry, I can't meet you this week — I'm travelling for work.
> On Monday I'm flying to Frankfurt. The plane leaves at 6:50 (I hate early flights!). I'm meeting two clients in the afternoon and I'm staying at a hotel near the airport.
> On Wednesday I'm taking the train to Munich for a conference. I'm giving a presentation on Thursday morning — I'm a bit nervous!
> I'm flying back on Friday evening, and on Saturday I'm not doing anything. Are you free on Sunday? Let's have brunch!
> Love, Kasia

=== READING · QUESTIONS | True or false?
? Read the text. Is it true or false?
1. Kasia is travelling for work this week. [True/False] = True
2. She's flying to Frankfurt on Tuesday. [True/False] = False
3. Her plane leaves very early. [True/False] = True
4. She's going to Munich by plane. [True/False] = False
5. She's giving a presentation on Thursday. [True/False] = True
6. She's busy on Saturday. [True/False] = False

=== EXERCISE 3 | Complete
? Write the verb in the present continuous.
1. On Monday Kasia ___ to Frankfurt. (fly) = 's flying / is flying
2. She ___ two clients in the afternoon. (meet) = 's meeting / is meeting
3. She ___ at a hotel near the airport. (stay) = 's staying / is staying
4. On Saturday she ___ anything. (not / do) = isn't doing / is not doing
5. ___ Kasia working on Saturday? — No, she isn't. = Is

=== SPEAKING · DIARY | Find a time
You and your teacher each have a busy diary for next week. Find a time to meet for coffee: "What are you doing on Tuesday afternoon?" — "I'm seeing the dentist."

=== SPEAKING · ROLE-PLAY | Check-in
You are a passenger; your teacher works at check-in and asks: Where are you flying to? Can I see your passport? Window or aisle? Any luggage? Then change.

=== WRAP-UP | 60 seconds
Tell your teacher your plans for next week: five arrangements with days and times.`,
  shortTask: { instructions: "Write the verb in the present continuous, or a word from the class.",
    questions: ["I ___ to Paris next Friday. (fly)", "We ___ my parents on Sunday. (visit)", "What ___ you doing tomorrow evening?", "She ___ to the party. She's ill. (not / come)", "Please show your boarding ___ at the gate.", "The flight leaves from ___ 22.", "Our flight is ___ — we have to wait three hours.", "Put your laptop in the tray at ___."],
    answers: ["'m flying / am flying", "'re visiting / are visiting", "are", "isn't coming / is not coming", "pass", "gate", "delayed", "security"] },
  longTask: { instructions: "Use the present continuous for the future at least six times.", writing: "Write an email to a friend (80–100 words) about your plans for next week or your next trip.", minWords: 80 },
  speakingTask: { questions: ["What are you doing this weekend? Give details.", "Describe your last trip by plane or train. What happened at the airport or station?"] },
},
/* ---------------------------------------------------------------- 20 */
{
  title: "Big decisions",
  topic: "Choosing a course, a flat or a job · will or going to?",
  slidesText: `=== Big decisions
style: dark
sub: I'm going to change my job. — Really? I think you'll be happier! Plans and decisions, predictions and promises — will or going to?

=== TODAY | By the end of this class, you can…
1) choose will or going to
2) talk about plans and decisions
3) make predictions with evidence (going to) and opinions (will)
4) give advice about a big decision

=== WARM-UP | Let's start
- What's the biggest decision you made last year?
- Do you make decisions quickly or slowly?
- What are you going to do next year?

=== NEW WORDS · 1 OF 2 | Decisions
| Word or phrase | Example
|---|
| decide | I've decided to learn Spanish.
| a decision | It was a difficult decision.
| make up your mind | I can't make up my mind!
| choose / a choice | You have two choices.
| an advantage / a disadvantage | One advantage is the salary.
| a risk | Starting a business is a risk.
| change your mind | I wanted the red one, but I changed my mind.
| pros and cons | Let's write the pros and cons.

=== NEW WORDS · 2 OF 2 | will or going to?
| going to | will
|---|
| a plan (I decided before) | a decision now
| I'm going to buy a car next month. | Oh, it's raining. I'll take an umbrella.
| a prediction with evidence | an opinion about the future
| Look at the clouds! It's going to rain. | I think it'll be a good year.

=== EXERCISE 1 | Decision words
? Choose the right word.
1. I can't make up my [mind/decision]. Red or blue? = mind
2. I wanted pizza, but I [changed my mind/made my mind]. Pasta, please! = changed my mind
3. Let's write the [pros and cons/risks and choices] of the job. = pros and cons
4. A big [advantage/risk] of this flat is the balcony. = advantage
5. Starting a business is a [risk/choice] — you can lose money. = risk
6. It was a difficult [decision/decide]. = decision

=== GRAMMAR · WILL OR GOING TO? | Plans and predictions
| Situation | Form | Example
|---|
| a plan, decided before | going to | We're going to move to Kraków in May.
| a decision now | will | The blue one? OK, I'll take it.
| prediction with evidence (I can see it) | going to | Look out! You're going to fall!
| opinion or guess (I think…) | will | I think you'll love the new job.
| promise / offer | will | I'll help you. I won't tell anyone.

=== EXERCISE 2 | will or going to?
? Choose the best answer.
1. I've bought the paint. I ['m going to/'ll] paint the kitchen on Saturday. = 'm going to
2. The phone's ringing. — I ['ll/'m going to] answer it. = 'll
3. Look at that sky! It ['s going to/'ll be going to] snow. = 's going to
4. I think you ['ll/'re going to] like Kraków. (opinion) = 'll
5. We've decided. We ['re going to/'ll] sell the car. = 're going to
6. Don't worry, I ['ll/'m going to] lend you the money. (offer now) = 'll

=== READING | Stay or go?
> Anna is 29. She works in a bank in Wrocław and has a good salary. But she isn't happy. "I love cooking," she says. "I want to open a small café."
> Last month she made a list of pros and cons. Pros: she'll be her own boss and she'll do what she loves. Cons: it's a big risk, and she's going to lose her good salary.
> Her parents think it's a bad idea. "You'll lose all your money!" says her dad. But her friend Kuba says, "I think you'll be great. Everybody loves your cakes!"
> Anna has made up her mind. "I'm going to work at the bank for one more year and save money. Then I'm going to open the café. It's going to be difficult, but I'll never know if I don't try!"

=== READING · QUESTIONS | True or false?
? Read the text. Is it true or false?
1. Anna works in a bank. [True/False] = True
2. She is very happy in her job. [True/False] = False
3. Her parents think the café is a good idea. [True/False] = False
4. Kuba thinks she'll be great. [True/False] = True
5. Anna is going to open the café next month. [True/False] = False
6. She's going to save money first. [True/False] = True

=== EXERCISE 3 | Complete
? Write will ('ll) or going to.
1. Anna has decided. She's ___ open a café. = going to
2. Her dad thinks she ___ lose her money. = 'll / will
3. Look at those clouds — it's ___ rain. = going to
4. Is that bag heavy? I ___ carry it for you. = 'll / will
5. We've booked the tickets. We're ___ fly to Spain in July. = going to

=== SPEAKING · ADVICE | Help me decide!
Your teacher gives you three people with big decisions (study abroad or stay at home? buy a flat or rent? change job or stay?). Write the pros and cons with your teacher, then give advice: "I think you'll… If you stay, you're going to…".

=== SPEAKING · ABOUT YOU | Your plans
- What are you going to do next year?
- What's a decision you can't make up your mind about?
- Debate: "It's better to try and fail than not to try." Agree or disagree?

=== WRAP-UP | 60 seconds
Tell your teacher two plans for next year (going to) and two predictions about your future (will).`,
  shortTask: { instructions: "Write 'll or going to, or a word from the class.",
    questions: ["We've decided. We're ___ get married next year!", "It's cold. I ___ close the window.", "Look at that man! He's ___ fall!", "I think you ___ like this film. It's great.", "I can't make up my ___. Which one is better?", "I wanted tea, but I changed my ___. Coffee, please!", "Let's write the pros and ___.", "Starting a business is a big ___."],
    answers: ["going to", "'ll / will", "going to", "'ll / will", "mind", "mind", "cons", "risk"] },
  longTask: { instructions: "Use will and going to at least four times each.", writing: "Write about a big decision you are making or made (80–100 words). What are the pros and cons? What are you going to do?", minWords: 80 },
  speakingTask: { questions: ["What are your plans for next year?", "Talk about a big decision in your life. What did you decide and why?"] },
},
/* ---------------------------------------------------------------- 21 */
{
  title: "Who invented it?",
  topic: "Inventions and everyday objects · the passive (is made, was invented)",
  slidesText: `=== Who invented it?
style: dark
sub: The first text message was sent in 1992. Post-it notes were invented by accident. Everyday objects and their surprising stories — with the passive.

=== TODAY | By the end of this class, you can…
1) use the passive in the present and past: is made, was invented
2) talk about inventions and everyday objects
3) say where things are made and what they are made of
4) tell the story of an invention

=== WARM-UP | Let's start
- What's the most important invention in your life?
- What things do you use every day?
- Could you live without your phone for a week?

=== NEW WORDS · 1 OF 2 | Inventions
| Word or phrase | Example
|---|
| invent / an invention | Who invented the telephone?
| an inventor | She's a famous inventor.
| discover | Penicillin was discovered in 1928.
| design | This chair was designed in Denmark.
| produce / make | These phones are made in China.
| use | Smartphones are used by billions of people.
| by accident | It was invented by accident.
| made of | It's made of plastic / glass / wood / metal.

=== NEW WORDS · 2 OF 2 | Materials
| Material | Example
|---|
| plastic | a plastic bottle
| glass | a glass window
| wood / wooden | a wooden table
| metal | a metal spoon
| paper | a paper bag
| cotton | a cotton T-shirt

=== EXERCISE 1 | Invention words
? Choose the right word.
1. Alexander Graham Bell [invented/discovered] the telephone. = invented
2. Penicillin was [discovered/designed] by Alexander Fleming. = discovered
3. The person who invents something is an [inventor/invention]. = inventor
4. This table is [made of/made by] wood. = made of
5. Some great ideas happen by [accident/invention]. = accident
6. A T-shirt is usually made of [cotton/glass]. = cotton

=== GRAMMAR · THE PASSIVE | is made, was invented
| Active | Passive
|---|
| They make these phones in China. | These phones are made in China.
| People use smartphones every day. | Smartphones are used every day.
| Bell invented the telephone in 1876. | The telephone was invented by Bell in 1876.
| Someone sent the first text message in 1992. | The first text message was sent in 1992.
> Present passive: am / is / are + past participle. Past passive: was / were + past participle.
> Use by + person when the person is important: It was invented by Bell.

=== EXERCISE 2 | Active or passive?
? Choose the right form.
1. Coffee [is grown/grows] in Brazil. = is grown
2. The telephone [was invented/invented] in 1876. = was invented
3. These shoes [are made/make] in Italy. = are made
4. The first text message [was sent/sent] in 1992. = was sent
5. Millions of emails [are written/write] every second. = are written
6. The Eiffel Tower [was built/built] in 1889. = was built

=== READING | The note that didn't stick
> In 1968, a scientist called Spencer Silver was working at the company 3M in the USA. He wanted to make a very strong glue. But something went wrong: his glue was very weak! Things could be stuck on with it, but they could also be taken off easily. Nobody knew what to do with it.
> Six years later, his colleague Art Fry had a problem. He sang in a church choir, and the small pieces of paper in his song book always fell out. Then he remembered Silver's weak glue. He put a little on his papers — and they stayed in the book, but could be moved again!
> The first "Post-it notes" were sold in 1980. Today they are used in offices and homes all over the world, and they are made in many colours. A mistake became one of the most famous office products in history.

=== READING · QUESTIONS | True or false?
? Read the text. Is it true or false?
1. Spencer Silver wanted to make a very strong glue. [True/False] = True
2. His glue was very strong. [True/False] = False
3. Art Fry sang in a choir. [True/False] = True
4. The papers fell out of Art Fry's book after he used the glue. [True/False] = False
5. Post-it notes were first sold in 1980. [True/False] = True
6. Post-it notes are only made in yellow. [True/False] = False

=== EXERCISE 3 | Write the passive
? Write the verb in the passive (present or past).
1. The glue ___ in 1968. (make) = was made
2. The first Post-it notes ___ in 1980. (sell) = were sold
3. Today Post-it notes ___ all over the world. (use) = are used
4. They ___ in many colours. (make) = are made
5. The telephone ___ by Bell. (invent) = was invented

=== SPEAKING · QUIZ | When was it invented?
Guess the year and the country: the bicycle, the light bulb, the internet, the smartphone, chocolate bars, jeans. Use the passive: "I think it was invented in…" Your teacher has the answers!

=== SPEAKING · ABOUT YOU | Things you use
- Look around: what is made of plastic, wood or metal?
- Where were your clothes made today? Check the labels!
- What invention would you like to see in the future?

=== WRAP-UP | 60 seconds
Describe one object you use every day: what it's made of, where it's made and when it was invented (guess!).`,
  shortTask: { instructions: "Write the verb in the passive, or a word from the class.",
    questions: ["Rice ___ in many Asian countries. (grow)", "This bridge ___ in 1890. (build)", "The first email ___ in 1971. (send)", "These bags ___ in Poland. (make)", "My grandmother's table is made ___ wood.", "Penicillin was ___ by Alexander Fleming.", "He found the answer by ___. He wasn't looking for it.", "The person who invents something is an ___."],
    answers: ["is grown", "was built", "was sent", "are made", "of", "discovered", "accident", "inventor"] },
  longTask: { instructions: "Use the passive at least five times (present and past).", writing: "Write about an invention you think is very important (80–100 words). When and where was it invented? How is it used today?", minWords: 80 },
  speakingTask: { questions: ["What's the most important invention in your life? Why?", "Describe something in your home: what it is made of and where it was made."] },
},
/* ---------------------------------------------------------------- 22 */
{
  title: "Friends for life",
  topic: "Friendship and relationships · phrasal verbs (get on with, fall out, catch up)",
  slidesText: `=== Friends for life
style: dark
sub: We get on really well. We fell out last year, but now we've made up. Friendship — and the phrasal verbs people use every day.

=== TODAY | By the end of this class, you can…
1) use common phrasal verbs about relationships
2) describe your friends and how you met
3) talk about problems in a friendship
4) say what makes a good friend

=== WARM-UP | Let's start
- How did you meet your best friend?
- How often do you see your friends?
- Do you have friends from other countries?

=== NEW WORDS · 1 OF 2 | Phrasal verbs
| Phrasal verb | Meaning | Example
|---|
| get on (well) with | have a good relationship | I get on well with my sister.
| fall out (with) | stop being friends after an argument | They fell out about money.
| make up | be friends again after an argument | We had a fight, but we made up.
| catch up (with) | talk about the news since last time | Let's meet and catch up!
| hang out (with) | spend free time together | We hang out at the weekend.
| meet up (with) | meet by arrangement | Let's meet up on Friday.
| look after | take care of | Can you look after my cat?
| count on | trust someone to help | You can always count on me.

=== NEW WORDS · 2 OF 2 | A good friend is…
| Adjective | Meaning
|---|
| loyal | always supports you
| honest | tells the truth
| funny | makes you laugh
| reliable | does what they say
| generous | likes to give and share
| a good listener | listens to your problems

=== EXERCISE 1 | Phrasal verbs
? Choose the right word.
1. I get [on/off] well with my colleagues. = on
2. They fell [out/up] and didn't speak for a year. = out
3. We had an argument, but now we've made [up/out]. = up
4. I haven't seen you for ages! Let's catch [up/on]. = up
5. Can you look [after/for] my dog this weekend? = after
6. You can always count [on/in] me. = on

=== GRAMMAR · PHRASAL VERBS | Verb + small word
| Type | Example
|---|
| no object | We fell out. · They made up.
| + preposition + object | I get on with my boss. · Look after the kids.
| past simple | We fell out (fall → fell). · We met up (meet → met).
| questions | Do you get on with your neighbours?
| negative | I don't hang out with them anymore.
> The small word changes the meaning: look after (take care of) ≠ look for (try to find).
> Learn phrasal verbs in full sentences, not alone.

=== EXERCISE 2 | Choose the right form
? Choose the right answer.
1. Do you [get on with/get with on] your parents? = get on with
2. Last year we [fell out/falled out]. = fell out
3. Who [looks after/looks for] your children when you work? = looks after
4. I'm [looking for/looking after] my keys. Have you seen them? = looking for
5. We [met up/meeted up] for coffee yesterday. = met up
6. They don't [hang out/hang off] together anymore. = hang out

=== READING | Thirty years of friendship
> Ewa and Gosia met on their first day at school in 1994. They were six years old. "Gosia gave me half of her sandwich," says Ewa. "That was it — friends for life!"
> They hung out every day as children and went to the same university. Then, at 25, they fell out. "It was about a boyfriend," laughs Gosia. "A stupid reason!" They didn't speak for two years.
> One day, Ewa saw Gosia in a café in Warsaw. "I was nervous, but I said hello. We talked for three hours. We made up that day."
> Now they live in different cities, but they meet up twice a year and call each other every Sunday to catch up. "I can always count on her," says Ewa. "She's honest, funny and the best listener in the world."

=== READING · QUESTIONS | True or false?
? Read the text. Is it true or false?
1. Ewa and Gosia met at university. [True/False] = False
2. Gosia shared her sandwich with Ewa. [True/False] = True
3. They fell out about a boyfriend. [True/False] = True
4. They didn't speak for ten years. [True/False] = False
5. They made up in a café. [True/False] = True
6. Now they live in the same city. [True/False] = False

=== EXERCISE 3 | Complete
? Write one word.
1. Ewa and Gosia hung ___ every day as children. = out
2. At 25 they fell ___. = out
3. They made ___ in a café. = up
4. They call every Sunday to catch ___. = up
5. "I can always count ___ her." = on

=== SPEAKING · INTERVIEW | Your best friend
Ask your teacher: How did you meet your best friend? How often do you meet up? Do you ever fall out? What do you do when you hang out? Then answer the same questions about your best friend.

=== SPEAKING · ABOUT YOU | Friendship
- What makes a good friend? Choose your top three adjectives.
- Is it possible to be friends with your boss?
- Debate: "Online friends are real friends." Agree or disagree?

=== WRAP-UP | 60 seconds
Describe your best friend: how you met, what you do together and why they're a good friend. Use four phrasal verbs.`,
  shortTask: { instructions: "Write one word to complete the phrasal verb, or an adjective from the class.",
    questions: ["I get ___ well with my brother.", "They fell ___ and stopped talking.", "We had a fight, but we made ___ the next day.", "Let's meet and catch ___ next week!", "Can you look ___ my plants while I'm on holiday?", "You can count ___ me. I'll always help you.", "She always tells the truth. She's very ___.", "He always does what he says. He's very ___."],
    answers: ["on", "out", "up", "up", "after", "on", "honest", "reliable"] },
  longTask: { instructions: "Use at least six phrasal verbs from the class.", writing: "Write about your best friend or an old friend (80–100 words). How did you meet? What do you do together?", minWords: 80 },
  speakingTask: { questions: ["Describe your best friend. How did you meet?", "What makes a good friend? Give examples."] },
},
/* ---------------------------------------------------------------- 23 */
{
  title: "So do I!",
  topic: "Likes, dislikes and opinions · so do I, neither do I, too and either",
  slidesText: `=== So do I!
style: dark
sub: I love pizza. — So do I! I can't swim. — Neither can I. Agree and disagree naturally, and find what you have in common.

=== TODAY | By the end of this class, you can…
1) agree with So do I / Neither do I
2) disagree with Really? I don't. / Oh, I do.
3) use too and either
4) find things in common with other people

=== WARM-UP | Let's start
- What food do you love? What food do you hate?
- Do you prefer the mountains or the sea?
- What do you and your best friend have in common?

=== NEW WORDS · 1 OF 2 | Likes and dislikes
| Strong + | + | − | Strong −
|---|
| I love… | I like… | I don't like… | I hate…
| I'm crazy about… | I'm into… | I'm not into… | I can't stand…
| I'm a big fan of… | I enjoy… | I don't enjoy… | I really dislike…

=== NEW WORDS · 2 OF 2 | Things in common
| Word or phrase | Example
|---|
| have in common | We have a lot in common.
| the same as | My phone is the same as yours.
| different from | My taste is different from my sister's.
| both | We both like jazz.
| agree / disagree | I agree with you.
| prefer | I prefer tea to coffee.

=== EXERCISE 1 | Likes and dislikes
? Choose the right word.
1. I [can't stand/am crazy about] spiders. They're horrible! = can't stand
2. She's [crazy about/can't stand] football — she watches every match. = crazy about
3. We [both/same] like cooking. = both
4. We have a lot [in common/the same]. = in common
5. I [prefer/agree] tea to coffee. = prefer
6. My opinion is different [from/as] yours. = from

=== GRAMMAR · SO DO I, NEITHER DO I | Agreeing and disagreeing
| You say | Agree | Disagree
|---|
| I love pizza. | So do I. / Me too. | Really? I don't.
| I don't like jazz. | Neither do I. / Me neither. | Oh, I do!
| I'm tired. | So am I. | I'm not.
| I can't swim. | Neither can I. | I can.
| I went to Spain last year. | So did I. | I didn't.
> Use the same auxiliary: do, am, can, did, have…
> too (+) and either (−) at the end: I like it too. · I don't like it either.

=== EXERCISE 2 | Agree!
? Choose the right answer to agree.
1. I love chocolate. — [So do I./Neither do I.] = So do I.
2. I don't eat meat. — [Neither do I./So do I.] = Neither do I.
3. I'm hungry. — [So am I./So do I.] = So am I.
4. I can't drive. — [Neither can I./Neither do I.] = Neither can I.
5. I went to the concert. — [So did I./So went I.] = So did I.
6. I don't like horror films. — I don't like them [either/too]. = either

=== READING | Perfect flatmates?
> Last month, Ola needed a flatmate. She met three people.
> First was Kamil. "I love cooking," said Ola. "So do I!" said Kamil. "I don't like loud music." — "Neither do I." Perfect! But then Kamil said, "I've got three cats." Ola is allergic to cats.
> Next was Paula. "I'm a big fan of jazz," said Paula. "Really? I'm not," said Ola. "And I get up at 5 a.m. every day," Paula added. "Oh, I don't!" said Ola. Not perfect.
> Last was Zosia. "I hate cleaning," said Zosia. "So do I," laughed Ola. "But I like a clean flat." — "So do I!" They both wanted a quiet flat, they both worked from home, and neither of them had pets.
> Zosia moved in the next week. They haven't got everything in common — but they've got the important things!

=== READING · QUESTIONS | True or false?
? Read the text. Is it true or false?
1. Kamil and Ola both love cooking. [True/False] = True
2. Ola is allergic to cats. [True/False] = True
3. Ola is a big fan of jazz. [True/False] = False
4. Ola gets up at 5 a.m. every day. [True/False] = False
5. Zosia and Ola both hate cleaning. [True/False] = True
6. Zosia has got a dog. [True/False] = False

=== EXERCISE 3 | Complete
? Write one word.
1. I love cooking. — So ___ I! = do
2. I can't stand loud music. — Neither ___ I. = can
3. I'm tired. — So ___ I. = am
4. I didn't like the film. — Neither ___ I. = did
5. I don't eat fish. — I don't eat it ___. = either

=== SPEAKING · FIND SOMEONE | We have a lot in common!
Say sentences about you: "I love horror films." "I can't swim." "I went to the sea last summer." Your teacher answers: "So do I!" or "Really? I don't." Then swap. How much do you have in common?

=== SPEAKING · ABOUT YOU | Opinions
- What do you and your family have in common?
- What's something you can't stand?
- Would you prefer a flatmate who is the same as you or different from you?

=== WRAP-UP | 60 seconds
Tell your teacher five things you and they have in common, and one thing that is different.`,
  shortTask: { instructions: "Write one word.",
    questions: ["I love coffee. — So ___ I!", "I don't like Mondays. — Neither ___ I.", "I'm hungry. — So ___ I.", "I can't dance. — Neither ___ I.", "I went to London last year. — So ___ I!", "I don't like fish, and my wife doesn't like it ___.", "We ___ like hiking. (the two of us)", "I can't ___ spiders. They're horrible!"],
    answers: ["do", "do", "am", "can", "did", "either", "both", "stand"] },
  longTask: { instructions: "Use So do I / Neither do I, too, either, both and in common.", writing: "Write about you and a friend or family member (80–100 words). What do you have in common? What's different?", minWords: 80 },
  speakingTask: { questions: ["What do you and your best friend have in common?", "Talk about three things you love and three things you can't stand."] },
},
/* ---------------------------------------------------------------- 24 */
{
  title: "My English journey",
  topic: "Looking back and looking forward · course review",
  slidesText: `=== My English journey
style: dark
sub: I've learned so much this year. I used to be shy; now I speak in meetings. If I practise every day, I'll reach B1! Look back at the A2 course — and plan the next step.

=== TODAY | By the end of this class, you can…
1) review the key grammar of the A2 course
2) talk about your progress in English
3) give advice to a new learner
4) make a plan for B1

=== WARM-UP | Let's start
- What's the most useful thing you've learned this year?
- When do you use English outside class?
- What's still difficult for you?

=== NEW WORDS · 1 OF 2 | Learning
| Word or phrase | Example
|---|
| make progress | I've made a lot of progress.
| confident | I feel more confident now.
| fluent | I'd like to be fluent one day.
| vocabulary | My vocabulary is bigger now.
| pronunciation | My pronunciation is getting better.
| practise / revise | I revise new words every weekend.
| give up | Don't give up!
| a level | My next level is B1.

=== NEW WORDS · 2 OF 2 | Tips for learners
| Tip | Why
|---|
| Watch series with English subtitles. | You hear real English.
| Learn words in sentences. | You remember them better.
| Speak, even with mistakes. | You get confident.
| Use English every day, even for 10 minutes. | Little and often works.

=== EXERCISE 1 | Learning words
? Choose the right word.
1. I've made a lot of [progress/level] this year. = progress
2. I'm not shy anymore. I feel more [confident/fluent]. = confident
3. I know many more words. My [vocabulary/pronunciation] is bigger. = vocabulary
4. Learning English is hard, but don't [give up/make up]! = give up
5. I [revise/fluent] new words every Sunday. = revise
6. My next [level/progress] is B1. = level

=== GRAMMAR · A2 REVIEW | The key structures
| Structure | Example
|---|
| past simple / past continuous | I was walking home when it started to rain.
| present perfect | I've lived here since 2019. Have you ever been to Italy?
| comparatives / superlatives | Kraków is bigger than Gdańsk. It's the best city!
| should / have to | You should rest. I have to work tomorrow.
| will / going to | I'm going to study B1. I think it'll be fun.
| first conditional | If I practise, I'll improve.
| used to | I used to be shy.
| passive | It was made in Italy.

=== EXERCISE 2 | A2 review
? Choose the right form.
1. I [was cooking/cooked] when the phone rang. = was cooking
2. I've worked here [since/for] 2020. = since
3. This is the [best/better] book I've ever read. = best
4. You [should/should to] see a doctor. = should
5. If it [rains/will rain], we'll stay at home. = rains
6. I [used to/use to] live in Lublin. = used to
7. This phone [was made/made] in Korea. = was made
8. Look at the clouds — it's [going to/will] rain. = going to

=== READING | A letter to a new student
> Dear new student,
> Last year I was exactly like you. I used to be very shy. I understood a lot, but I couldn't speak. In my first class, my hands were shaking!
> This year I've made a lot of progress. I've read two books in English, I've watched three series with English subtitles, and last month I gave a presentation at work — in English! My pronunciation isn't perfect, but people understand me.
> My advice? Speak, even when you make mistakes. You should learn words in sentences, not alone. And use English every day — if you practise for ten minutes a day, you'll be surprised.
> Next year I'm going to start B1. I think it'll be harder, but I'm not going to give up!
> Good luck! — Tomek

=== READING · QUESTIONS | True or false?
? Read the text. Is it true or false?
1. Tomek used to be very shy. [True/False] = True
2. In his first class he spoke a lot. [True/False] = False
3. He has read two books in English. [True/False] = True
4. He gave a presentation in English last month. [True/False] = True
5. He says you should learn words alone, not in sentences. [True/False] = False
6. He's going to start B1 next year. [True/False] = True

=== EXERCISE 3 | Tomek's letter
? Write one word.
1. Tomek ___ to be very shy. = used
2. He ___ made a lot of progress this year. = has / 's
3. If you practise every day, you ___ be surprised. = 'll / will
4. You ___ learn words in sentences. (advice) = should
5. He's going ___ start B1 next year. = to

=== SPEAKING · LOOK BACK | Then and now
Tell your teacher: one thing you used to find difficult, one thing you've learned this year, and your favourite class. Your teacher asks follow-up questions.

=== SPEAKING · LOOK FORWARD | Advice and plans
- Give three tips to a new A2 student.
- What are you going to do to keep practising this summer?
- Debate: "The best way to learn English is to live abroad." Agree or disagree?

=== WRAP-UP | 60 seconds
Tell your English journey: where you were, what you've learned, and where you're going next.`,
  shortTask: { instructions: "Write the right form of the verb in brackets, or one word.",
    questions: ["I ___ to be shy, but now I'm confident.", "I've studied English ___ three years.", "If I practise every day, I ___ improve. (will)", "You ___ watch series with subtitles. It helps! (advice)", "I was reading when my phone ___. (ring)", "This is the ___ class I've ever had! (good)", "I've made a lot of ___ this year.", "Learning a language is hard, but don't give ___!"],
    answers: ["used", "for", "'ll / will", "should", "rang", "best", "progress", "up"] },
  longTask: { instructions: "Use at least five different structures from the A2 review table.", writing: "Write a letter to a new A2 student (100–120 words). Describe your English journey and give advice.", minWords: 100 },
  speakingTask: { questions: ["What have you learned in English this year? What can you do now?", "What advice would you give to a new A2 student?", "What are your plans for learning English next year?"] },
},
];
