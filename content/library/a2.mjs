/* A2 (Elementary) course for the Psotek Classroom library: a syllabus and 12 classes, written as slides in the text format of
   src/classroom-slides.js (the same style as the teacher's own decks). The teacher's own three A2 classes (lib-a2-t1…t3:
   in/on/at + -ing or to, holiday plans with going to, unusual jobs) come first in the course, so these 12 don't repeat them.
   Exercises carry their answers after " = "; every exercise works as a one-question quiz.
   All texts are original. Build the SQL with: node content/build-slide-levels.mjs a1 a2 */

export const level = "A2";

export const syllabus = {
  intro: `Welcome to the A2 course. You already know the basics. Now we make your English bigger: more words, more tenses, and longer conversations about your life, your work and the world around you.

Every class has the same shape. We start with warm-up questions, learn about 10 new words and one piece of grammar, read a short article, email or story, and do exercises on the screen — you see straight away if your answer is right. Then we speak: role-plays, stories and your opinions.

After each class you get homework: a short task (10–15 minutes), a piece of writing (30–45 minutes) and a speaking task where you record 2–3 answers on your phone. Your teacher listens and gives you feedback.

The aim of A2: you can talk about the past, the present and the future, describe people and places, compare things, give simple advice and deal with everyday situations at work, in shops and when you travel.`,
  topics: [
    ["In, on, at · doing or to do?", "A quick test: prepositions of time and place, and verbs with -ing or to."],
    ["Holiday plans", "Christmas, New Year and your plans · going to and the present continuous."],
    ["Not your usual 9 to 5", "Unusual jobs, work phrases and the little words we forget (a, an, the)."],
    ["People in my life", "Describing people · What does she look like? What is he like?"],
    ["Life stories", "Famous and ordinary lives · the past simple: questions, negatives and irregular verbs."],
    ["A day to remember", "Telling a story · the past continuous and the past simple (when, while)."],
    ["Bigger, better, the best", "Comparing cities, products and jobs · comparatives and superlatives."],
    ["At the doctor's", "Health, the body and feeling ill · should and shouldn't."],
    ["Have you ever…?", "Experiences · the present perfect with ever and never, and the past simple."],
    ["Shopping online", "Orders, deliveries and returns · just, already and yet · making a complaint."],
    ["Food around the world", "Recipes and food from different countries · much, many, a lot of, a few, a little."],
    ["Rules at work and at home", "Rules and duties · have to, don't have to, must, mustn't, can."],
    ["The world in 2050", "Technology and the future · will, won't and might."],
    ["What if…?", "Everyday decisions and money · the first conditional (If it rains, I'll…)."],
    ["How life has changed", "Life then and now · used to · a look back at the course."],
  ].map(([title, summary]) => ({ title, summary })),
};

export const classes = [
/* ---------------------------------------------------------------- 1 */
{
  title: "People in my life",
  topic: "Describing people · appearance and personality · look like / be like",
  slidesText: `=== People in my life
style: dark
sub: Tall or short? Friendly or shy? How to describe the people you know.

=== TODAY | By the end of this class, you can…
1) describe what people look like
2) describe what people are like (their personality)
3) understand the difference: What does she look like? / What is she like?
4) describe a friend, a colleague or a famous person

=== WARM-UP | Let's start
- Who is your best friend? How long have you known each other?
- Who do you look like in your family — your mother or your father?
- What's the most important quality in a friend?

=== NEW WORDS · 1 OF 2 | Appearance — what people look like
| Word | Example
|---|
| tall / short / medium height | My brother is very tall — almost two metres.
| slim / overweight | She's slim and very sporty.
| long / short / curly / straight hair | Ola has long, curly hair.
| fair / dark hair | My son has got fair hair, like me.
| a beard / a moustache | My boss has got a grey beard.
| glasses | He wears glasses for reading.
| in his / her twenties, thirties… | She's in her thirties — about 35.
| good-looking | He's a good-looking man.

=== NEW WORDS · 2 OF 2 | Personality — what people are like
| Word | Meaning
|---|
| friendly | nice and kind to people
| shy | quiet; doesn't like talking to new people
| funny | makes people laugh
| hard-working | works a lot and does a good job
| lazy | doesn't like working
| generous | likes giving things to other people
| relaxed | calm, not stressed
| bossy | always tells other people what to do
| reliable | you can trust them; they always do what they say

=== EXERCISE 1 | What are they like?
- a) shy
- b) generous
- c) reliable
- d) bossy
- e) funny
- f) lazy
? Choose the right word for each person.
options: a b c d e f
1. Marek always tells jokes. Everybody laughs. = e
2. Ania doesn't talk much at parties. She goes red when people look at her. = a
3. My uncle always pays for dinner and buys presents for everyone. = b
4. Tom always tells his colleagues what to do — even his boss! = d
5. Kasia always finishes her work on time. You can trust her. = c
6. My cousin sleeps until twelve and never helps at home. = f

=== GRAMMAR · LOOK LIKE OR BE LIKE? | Two different questions
| Question | Asks about | Answer
|---|
| What does she look like? | appearance (eyes, hair, body) | She's tall with short dark hair.
| What is she like? | personality | She's friendly and very funny.
| Who does he look like? | family resemblance | He looks like his father.
> Word order: She's got long dark hair. (not: hair long dark) · He's tall and slim. · She's in her forties.
> has got + hair, eyes, a beard · is + tall, slim, friendly, in his thirties

=== EXERCISE 2 | Look like or be like?
? Choose the right question.
1. — She's tall with blue eyes. [What does she look like?/What is she like?] = What does she look like?
2. — He's kind and very hard-working. [What does he look like?/What is he like?] = What is he like?
3. — He looks like his mother. [Who does he look like?/What is he like?] = Who does he look like?
4. — She's got curly hair and glasses. [What does she look like?/What is she like?] = What does she look like?
5. — They're friendly but a bit bossy. [What do they look like?/What are they like?] = What are they like?

=== EXERCISE 3 | has got or is?
? Choose the right word.
1. My manager [is/has got] a beard. = has got
2. She [is/has got] in her twenties. = is
3. Piotr [is/has got] very tall. = is
4. My daughter [is/has got] long fair hair. = has got
5. Our new colleague [is/has got] very friendly. = is
6. He [is/has got] glasses. = has got

=== READING | My new colleagues
> Hi Kasia!
> I started my new job on Monday. The office is great, and my colleagues are really interesting.
> My manager, Ewa, is in her forties. She's tall and slim, with short grey hair and big glasses. She's very hard-working — she's always the first person in the office. At first I thought she was bossy, but she's actually very kind and generous. On my first day she bought coffee for the whole team!
> I sit next to Mykola. He's from Ukraine, and he's about my age. He's got dark hair and a beard, and he always wears colourful shirts. He's really funny — he tells jokes all day — but he's also very reliable. When I have a problem, I ask him.
> The only person I don't know well is Adam. He's quite shy and doesn't talk much in meetings. He looks a bit like your brother!
> I think I'm going to like it here.
> Ola

=== READING · QUESTIONS | True or false?
? Read the email. Is it true or false?
1. Ewa is in her thirties. [True/False] = False
2. Ewa is the first person in the office. [True/False] = True
3. Ola still thinks Ewa is bossy. [True/False] = False
4. Mykola has got a beard. [True/False] = True
5. Mykola is funny but not reliable. [True/False] = False
6. Adam talks a lot in meetings. [True/False] = False

=== READING · YOUR ANSWERS | Answer the questions
? Answer in one or two sentences. Then see the model answer.
1. What does Ewa look like? = She's tall and slim, with short grey hair and big glasses.
2. Why does Ola think Ewa is generous? = Because she bought coffee for the whole team on Ola's first day.
3. What is Mykola like? = He's funny and reliable.
4. Who does Adam look like? = He looks a bit like Kasia's brother.

=== SPEAKING · GUESS WHO | Describe a famous person
Think of a famous person. Describe what he or she looks like and what he or she is like. Don't say the name! Your teacher asks questions and guesses. Then swap.

=== SPEAKING · ABOUT YOU | People in your life
- Describe your best friend. What does he or she look like? What is he or she like?
- Who do you look like in your family?
- Describe a good manager. What is he or she like?
- Which three words describe you? Do your friends agree?

=== WRAP-UP | Someone special in 60 seconds
Describe a person who is important to you: appearance, personality and why you like him or her.`,
  shortTask: { instructions: "Complete with a word from the class: like, look, got, is, shy, generous, reliable, funny, bossy, in.",
    questions: ["What does your sister ___ like? — She's tall and slim.", "What is your boss ___? — He's very relaxed.", "My brother has ___ curly hair.", "She ___ in her thirties.", "Tom is very ___. He always makes us laugh.", "My grandmother is very ___. She gives presents to everybody.", "He's very ___ at parties. He doesn't talk to new people.", "You can trust Ania. She's very ___.", "My dad is ___ his sixties.", "Our team leader is a bit ___. She always tells us what to do."],
    answers: ["look", "like", "got", "is", "funny", "generous", "shy", "reliable", "in", "bossy"] },
  longTask: { instructions: "Use look like / be like, five appearance words and five personality words.", writing: "Write an email to a friend about a new colleague, neighbour or classmate (80–100 words). What does he or she look like? What is he or she like?", minWords: 80 },
  speakingTask: { questions: ["Describe your best friend: what he or she looks like and what he or she is like.", "Which three words describe your personality? Give an example for each."] },
},
/* ---------------------------------------------------------------- 2 */
{
  title: "Life stories",
  topic: "Biographies · the past simple: questions, negatives and irregular verbs",
  slidesText: `=== Life stories
style: dark
sub: Born, grew up, moved, became… How to tell the story of a life.

=== TODAY | By the end of this class, you can…
1) use life-event words: be born, grow up, move, retire
2) use the past simple with irregular verbs
3) ask past questions: When did she…? Where did he…?
4) tell the story of your life — or someone else's

=== WARM-UP | Let's start
- Where were you born? Where did you grow up?
- Who is a famous person from your country? What do you know about his or her life?
- What was an important year in your life?

=== NEW WORDS · 1 OF 2 | Life events
| Phrase | Example
|---|
| be born | I was born in 1988 in Lublin.
| grow up | I grew up in a small village.
| go to school / university | She went to university in Kraków.
| get a job | He got his first job when he was 19.
| move (to) | We moved to Warsaw in 2015.
| meet (someone) | I met my wife at work.
| get married | They got married in 2010.
| have children | They had two children.
| become | She became a manager in 2020.
| retire | My dad retired last year.

=== NEW WORDS · 2 OF 2 | Irregular verbs
| Verb | Past | Verb | Past
|---|
| become | became | leave | left
| begin | began | meet | met
| buy | bought | speak | spoke
| come | came | teach | taught
| grow | grew | think | thought
| know | knew | win | won

=== EXERCISE 1 | The past form
? Choose the right past form.
1. grow [grew/growed] = grew
2. leave [leaved/left] = left
3. become [became/becomed] = became
4. teach [teached/taught] = taught
5. meet [met/meeted] = met
6. win [winned/won] = won
7. think [thought/thinked] = thought
8. begin [began/begun] = began

=== GRAMMAR · PAST SIMPLE QUESTIONS | When did she…?
| Question | Answer
|---|
| When did she move to London? | In 2015.
| Where did you grow up? | In a small village near Lublin.
| Why did he leave his job? | Because he wanted to start a company.
| Did they get married? | Yes, they did. / No, they didn't.
> After did, use the normal verb: Did you meet…? (not: Did you met…?)
> Negatives: I didn't go to university. · She didn't know English.
> Who questions: Who met Ola at the airport? — Andrei did. (no did when who is the subject)

=== EXERCISE 2 | Make the question
? Choose the right question.
1. [Where did you grow up?/Where you grew up?] = Where did you grow up?
2. [When did she born?/When was she born?] = When was she born?
3. [Did he went to university?/Did he go to university?] = Did he go to university?
4. [Why did they move?/Why they moved?] = Why did they move?
5. [What did you study?/What you did study?] = What did you study?
6. [How did you meet?/How you met?] = How did you meet?

=== READING | A life in music: Zbigniew's story
> Zbigniew was born in 1951 in a small village near Rzeszów. His family was poor, and they didn't have a radio at home. But his grandfather had an old violin, and when Zbigniew was six, he began to play it.
> He grew up quickly. At fifteen he left the village and went to a music school in Kraków. He didn't know anyone there, and the first year was very difficult. But he practised every day, and in 1972 he won a national competition.
> After that, he became a violinist in an orchestra. He travelled all over Europe and met his wife, Helena, in Vienna. She was a pianist. They got married in 1979 and had two daughters.
> Zbigniew retired from the orchestra in 2016. But he didn't stop playing. Now he teaches children in the same village where he grew up. "My grandfather gave me music," he says. "Now I'm giving it back."

=== READING · QUESTIONS | True or false?
? Read the text. Is it true or false?
1. Zbigniew's family had a radio. [True/False] = False
2. He started playing the violin at six. [True/False] = True
3. He went to music school in Warsaw. [True/False] = False
4. He won a competition in 1972. [True/False] = True
5. He met his wife in Vienna. [True/False] = True
6. He stopped playing when he retired. [True/False] = False

=== EXERCISE 3 | Questions about Zbigniew
? Write the missing word.
1. Where ___ Zbigniew born? — In a village near Rzeszów. = was
2. When ___ he begin to play the violin? — When he was six. = did
3. Did he know anyone in Kraków? — No, he ___. = didn't
4. What did he ___ in 1972? — A national competition. = win
5. Where did he ___ Helena? — In Vienna. = meet
6. What ___ he do now? — He teaches children. = does

=== SPEAKING · INTERVIEW | Your life story
Interview your teacher. Ask past simple questions and take notes. Then tell your teacher three interesting things you learned — and answer the same questions about you.
- Where were you born? Where did you grow up?
- What did you study? When did you get your first job?
- When did you move to this city? Why?
- What was the best year of your life? Why?

=== SPEAKING · ABOUT YOU | Lives we admire
- Tell your own story: a person in your family with an interesting life. What did he or she do?
- Who is a famous person you admire? What do you know about his or her life?

=== WRAP-UP | Your life in 60 seconds
Tell your life story in five important years. Example: 1990 — I was born. 2008 — I went to university…`,
  shortTask: { instructions: "Write the past simple of the verb in brackets, or did / didn't / was.",
    questions: ["I ___ up in a small town near the sea. (grow)", "Where ___ you born?", "She ___ her husband at university. (meet)", "When ___ you move to Kraków?", "He ___ his job in 2019 and started his own company. (leave)", "We ___ know anyone in the city at first.", "My mother ___ English at a school for 30 years. (teach)", "They ___ married in 2015. (get)"],
    answers: ["grew", "were", "met", "did", "left", "didn't", "taught", "got"] },
  longTask: { instructions: "Use eight past simple verbs (four irregular) and five life-event phrases.", writing: "Write the life story of a person in your family or a famous person (80–100 words), like Zbigniew's story.", minWords: 80 },
  speakingTask: { questions: ["Tell me your life story in one minute: where you were born, where you grew up and three important events.", "Tell me about an interesting person in your family. What did he or she do?"] },
},
/* ---------------------------------------------------------------- 3 */
{
  title: "A day to remember",
  topic: "Telling a story · the past continuous and the past simple · when and while",
  slidesText: `=== A day to remember
style: dark
sub: I was walking to work when… How to tell a good story in English.

=== TODAY | By the end of this class, you can…
1) use the past continuous: I was walking, they were waiting
2) use it with the past simple: I was cooking when the phone rang
3) use story words: suddenly, then, luckily, in the end
4) tell a short story about something that happened to you

=== WARM-UP | Let's start
- What were you doing at eight o'clock yesterday evening?
- Do you remember a day when something surprising happened?
- Do you like telling stories? Who tells good stories in your family?

=== NEW WORDS · 1 OF 2 | Things that happen
| Phrase | Example
|---|
| lose (something) | I lost my keys on the bus.
| find | Luckily, a man found my wallet.
| break | I fell and broke my arm.
| drop | She dropped her phone in the river!
| miss (a bus, a flight) | We missed the last train.
| run out of | We ran out of petrol on the motorway.
| get lost | We got lost in Venice.
| happen | What happened?

=== NEW WORDS · 2 OF 2 | Story words
| Word | Use it… | Example
|---|
| suddenly | for a surprise | Suddenly, the lights went out.
| luckily | for something good | Luckily, I had an umbrella.
| unfortunately | for something bad | Unfortunately, the shop was closed.
| then / after that | for the next thing | Then we called a taxi.
| in the end | for the last thing | In the end, we arrived at midnight.
| while | at the same time | While I was waiting, I read a book.

=== EXERCISE 1 | Story words
? Choose the best word.
1. I was walking home. [Suddenly/Luckily], it started to rain. = Suddenly
2. I lost my wallet. [Luckily/Unfortunately], someone found it. = Luckily
3. We wanted to buy tickets. [Unfortunately/Luckily], they were sold out. = Unfortunately
4. We had dinner. [Then/While] we went for a walk. = Then
5. [While/Then] I was cooking, the phone rang. = While
6. We waited for three hours. [In the end/Suddenly], the plane left at ten. = In the end

=== GRAMMAR · THE PAST CONTINUOUS | was / were + -ing
| + | − | ?
|---|
| I / he / she was working. | She wasn't listening. | Was it raining?
| you / we / they were waiting. | They weren't sleeping. | What were you doing?
> We use it for an action in progress at a time in the past: At 8 o'clock I was having dinner.

=== GRAMMAR · LONG ACTION + SHORT ACTION | when and while
| Long action (past continuous) | Short action (past simple)
|---|
| I was walking to work | when I saw an old friend.
| While we were having dinner, | the lights went out.
| She was driving home | when her phone rang.
> The long action is the background. The short action interrupts it.

=== EXERCISE 2 | Past continuous or past simple?
? Choose the right form.
1. I [walked/was walking] in the park when I saw a fox. = was walking
2. While she was shopping, someone [stole/was stealing] her bag. = stole
3. What [did you do/were you doing] at 10 p.m. last night? = were you doing
4. We were watching TV when the doorbell [rang/was ringing]. = rang
5. It [rained/was raining] when we left the cinema. = was raining
6. He [broke/was breaking] his leg while he was skiing. = broke

=== READING | The wrong train
> Last March I was travelling from Warsaw to Gdańsk for an important meeting. I was very tired because I was working late the night before.
> When I got on the train, I found my seat and sat down. A man next to me was reading a newspaper and a woman was talking on the phone. I closed my eyes for a minute… and fell asleep.
> When I woke up, the train wasn't moving. I looked out of the window and saw a sign: Kraków! I was on the wrong train — I was going south, not north!
> I called my boss. Luckily, she was laughing when she answered. "Don't worry," she said. "We can do the meeting online." While I was waiting for the next train, I did the meeting from a café at the station, with a coffee and a big piece of cake.
> In the end, it was one of my best meetings. Now I always check the train twice!

=== READING · QUESTIONS | True or false?
? Read the story. Is it true or false?
1. The writer was going to Gdańsk for a holiday. [True/False] = False
2. The writer was tired. [True/False] = True
3. A man was talking on the phone. [True/False] = False
4. The writer woke up in Kraków. [True/False] = True
5. The boss was angry. [True/False] = False
6. The meeting happened online. [True/False] = True

=== EXERCISE 3 | Complete the story
? Write the verb in the past continuous or the past simple.
1. Last March I ___ from Warsaw to Gdańsk. (travel) = was travelling
2. A man next to me ___ a newspaper. (read) = was reading
3. I closed my eyes and ___ asleep. (fall) = fell
4. When I woke up, the train ___ moving. (not be) = wasn't / was not
5. Luckily, my boss ___ when she answered. (laugh) = was laughing
6. While I ___ for the next train, I did the meeting online. (wait) = was waiting

=== SPEAKING · STORY CHAIN | Continue the story
Your teacher starts a story: "I was walking home late last night when…". You and your teacher take turns: add one sentence each time. Use a story word every time!

=== SPEAKING · ABOUT YOU | Your stories
- Tell your own story: a day when something went wrong. What were you doing when it happened?
- Have you ever been on the wrong bus or train? What happened?
- What were you doing on New Year's Eve last year?

=== WRAP-UP | Your story in 60 seconds
Tell a short story. Start with "I was … when …" and finish with "In the end, …".`,
  shortTask: { instructions: "Write the past continuous or the past simple of the verb in brackets, or when / while.",
    questions: ["I ___ dinner when my phone rang. (cook)", "While we were walking in the park, it ___ to rain. (start)", "She was driving to work ___ she saw the accident.", "What ___ you doing at 9 a.m. yesterday?", "They ___ TV when the lights went out. (watch)", "___ I was waiting for the bus, I read the news.", "He ___ his phone while he was running. (drop)", "We ___ the last train, so we took a taxi. (miss)"],
    answers: ["was cooking", "started", "when", "were", "were watching", "While", "dropped", "missed"] },
  longTask: { instructions: "Use the past continuous and the past simple, when / while and four story words.", writing: "Write a story that begins: \"It was a normal Monday morning. I was … when …\" (80–100 words).", minWords: 80 },
  speakingTask: { questions: ["Tell me about a day when something surprising happened. What were you doing when it happened?", "What were you doing at this time yesterday? And last Saturday evening?"] },
},
/* ---------------------------------------------------------------- 4 */
{
  title: "Bigger, better, the best",
  topic: "Comparing cities, products and jobs · comparatives and superlatives",
  slidesText: `=== Bigger, better, the best
style: dark
sub: Is Kraków nicer than Warsaw? What's the best phone? How to compare things.

=== TODAY | By the end of this class, you can…
1) compare two things: cheaper than, more expensive than
2) say which is the best: the biggest, the most beautiful
3) use as … as: It's not as big as Warsaw
4) give your opinion about places and products

=== WARM-UP | Let's start
- What's the most beautiful city in your country?
- Is your city bigger or smaller than your hometown?
- Which is better: a big city or a small town?

=== NEW WORDS · 1 OF 2 | Describing places
| Adjective | Opposite
|---|
| big | small
| busy | quiet
| modern | old / historic
| expensive | cheap
| safe | dangerous
| clean | dirty
| crowded (full of people) | empty
| exciting | boring

=== NEW WORDS · 2 OF 2 | Describing products
| Adjective | Example
|---|
| fast / slow | This laptop is very fast.
| light / heavy | My new phone is really light.
| useful | This app is very useful for learning English.
| reliable | Japanese cars are very reliable.
| easy to use | The new system is easy to use.
| good value | It's not cheap, but it's good value.

=== GRAMMAR · COMPARATIVES | cheaper than, more expensive than
| Adjective | Comparative | Example
|---|
| short: cheap, fast | + -er: cheaper, faster | The train is faster than the bus.
| ends in -e: safe, nice | + -r: safer, nicer | My street is quieter and safer.
| one vowel + consonant: big, hot | double: bigger, hotter | Warsaw is bigger than Kraków.
| ends in -y: busy, easy | -ier: busier, easier | London is busier than Dublin.
| long: expensive, modern | more + adj: more expensive | Taxis are more expensive than trams.
| good / bad | better / worse | The weather is better in Spain.
> not as … as: Kraków is not as big as Warsaw. (= Kraków is smaller.)

=== EXERCISE 1 | Make the comparative
? Choose the right form.
1. Warsaw is [biger/bigger] than Gdańsk. = bigger
2. A taxi is [expensiver/more expensive] than a bus. = more expensive
3. My new job is [better/gooder] than my old job. = better
4. The city centre is [busier/busyer] in the evening. = busier
5. The weather today is [worse/badder] than yesterday. = worse
6. Is English [easier/more easy] than German? = easier

=== GRAMMAR · SUPERLATIVES | the biggest, the most beautiful
| Adjective | Superlative | Example
|---|
| cheap, fast | the cheapest, the fastest | It's the cheapest phone in the shop.
| big, hot | the biggest, the hottest | July is the hottest month.
| busy, easy | the busiest, the easiest | Friday is the busiest day.
| expensive, beautiful | the most expensive | It's the most beautiful city in Poland.
| good / bad | the best / the worst | This is the best pizza in town!
> in + place: the tallest building in the world · of + group: the youngest of my brothers

=== EXERCISE 2 | Comparative or superlative?
? Choose the right form.
1. This is [the most/more] expensive hotel in the city. = the most
2. My flat is [smaller/the smallest] than yours. = smaller
3. It's [the best/better] film I've seen this year. = the best
4. Is Gdańsk [colder/the coldest] than Kraków in winter? = colder
5. Monday is [busier/the busiest] day of the week. = the busiest
6. The bus is not as fast [as/than] the train. = as

=== READING | Three phones, one choice
> I need a new phone for work, and I'm choosing between three.
> The Nova S is the cheapest — only 900 złoty. It's lighter than the others and very easy to use. But the camera isn't as good as on the other phones, and the battery is the worst: it lasts only one day.
> The Pixa 8 costs 2,500 złoty. It's more expensive than the Nova, but the camera is much better, and the battery lasts two days. It's also faster. My colleague has one and says it's very reliable.
> The Ultra Pro is the most expensive — 5,000 złoty! It has the best camera and the biggest screen. But it's also the heaviest, and honestly, I don't need a phone that's bigger than my hand.
> For me, the Pixa is the best choice. It isn't the cheapest, but it's the best value.

=== READING · QUESTIONS | Which phone?
- a) the Nova S
- b) the Pixa 8
- c) the Ultra Pro
? Which phone is it? Choose the letter.
options: a b c
1. It's the cheapest. = a
2. It has the best camera. = c
3. It's the lightest. = a
4. The writer is going to buy it. = b
5. It's the heaviest. = c
6. Its battery is the worst. = a

=== EXERCISE 3 | Write the right form
? Write the comparative or superlative of the word in brackets.
1. The Pixa is ___ than the Nova. (expensive) = more expensive
2. The Ultra Pro has ___ screen. (big) = the biggest
3. The Nova's battery is ___ than the Pixa's. (bad) = worse
4. The Pixa is ___ than the Nova. (fast) = faster
5. For the writer, the Pixa is ___ choice. (good) = the best
6. The Nova is ___ phone of the three. (light) = the lightest

=== SPEAKING · DEBATE | City or countryside?
Debate: "Life in a big city is better than life in a small town." Choose a side; your teacher takes the other side. Use comparatives: cheaper, safer, more exciting…

=== SPEAKING · ABOUT YOU | Compare
- Compare your city with another city you know.
- What's the best restaurant in your town? Why?
- What's the most useful app on your phone?
- Argue the opposite: if you love your phone, say why life without a smartphone is better.

=== WRAP-UP | The best in 60 seconds
Talk about "the best" things in your life: the best holiday, the best food, the best day of the week — and say why.`,
  shortTask: { instructions: "Write the comparative or the superlative of the word in brackets, or than / as.",
    questions: ["The train is ___ than the bus. (fast)", "This is ___ hotel in the city. (expensive)", "My new flat is ___ than my old flat. (big)", "Today is ___ day of the year! (hot)", "His English is ___ than mine. (good)", "The weather was ___ than last week. (bad)", "Kraków is smaller ___ Warsaw.", "My town is not as busy ___ the capital."],
    answers: ["faster", "the most expensive", "bigger", "the hottest", "better", "worse", "than", "as"] },
  longTask: { instructions: "Use five comparatives, three superlatives and not as … as.", writing: "Compare two cities you know, or two products you are choosing between (80–100 words). Which is better for you, and why?", minWords: 80 },
  speakingTask: { questions: ["Compare the city where you live now with another city you know. Which do you prefer and why?", "What's the best thing you bought this year? Why is it better than the one you had before?"] },
},
/* ---------------------------------------------------------------- 5 */
{
  title: "At the doctor's",
  topic: "Health, the body and feeling ill · should and shouldn't · giving advice",
  slidesText: `=== At the doctor's
style: dark
sub: What's the matter? I've got a headache. You should rest. Health in English.

=== TODAY | By the end of this class, you can…
1) name parts of the body
2) say what's wrong: I've got a cold, my back hurts
3) give advice with should and shouldn't
4) talk to a doctor or a pharmacist

=== WARM-UP | Let's start
- How often do you go to the doctor?
- What do you do when you've got a cold?
- What do you do to stay healthy?

=== NEW WORDS · 1 OF 2 | What's the matter?
| Problem | Example
|---|
| a headache / a stomach ache | I've got a terrible headache.
| a toothache / an earache | I've got a toothache. I need a dentist.
| a sore throat | I've got a sore throat. I can't speak.
| a cold / the flu | It's only a cold, not the flu.
| a cough | My cough is worse at night.
| a temperature | She's got a temperature — 39 degrees.
| (my back) hurts | My back hurts after the gym.
| feel sick / dizzy | I feel sick. I want to lie down.
| be allergic to | I'm allergic to cats.

=== NEW WORDS · 2 OF 2 | At the doctor's and the pharmacy
| Word | Meaning
|---|
| an appointment | a time to see the doctor
| a prescription | a paper from the doctor to get medicine
| medicine / a tablet | what you take when you're ill
| take (medicine) | Take two tablets a day.
| rest | stay in bed or relax; don't work
| sick leave | days at home from work because you're ill
| get better | Get better soon!

=== EXERCISE 1 | What's the problem?
- a) a toothache
- b) a sore throat
- c) a temperature
- d) a cough
- e) a stomach ache
- f) a headache
? Match the sentence with the problem.
options: a b c d e f
1. My head hurts. I can't think. = f
2. I ate too much pizza. Now I feel terrible. = e
3. I can't eat. I need a dentist! = a
4. It hurts when I speak or eat. = b
5. I'm very hot — it's 38.5 degrees. = c
6. I can't stop coughing at night. = d

=== GRAMMAR · SHOULD / SHOULDN'T | Giving advice
| + | − | ?
|---|
| You should drink more water. | You shouldn't go to work. | Should I take a tablet?
| She should see a doctor. | He shouldn't eat so much sugar. | What should I do?
> should + verb (no "to"): You should rest. (not: You should to rest.) · should is the same for all people.
> Other ways to give advice: Why don't you…? · If I were you, I'd…

=== EXERCISE 2 | should or shouldn't?
? Choose the best advice.
1. I've got a terrible toothache. — You [should/shouldn't] see a dentist. = should
2. I've got a temperature. — You [should/shouldn't] go to work. = shouldn't
3. My back hurts. — You [should/shouldn't] carry heavy bags. = shouldn't
4. I can't sleep. — You [should/shouldn't] drink coffee in the evening. = shouldn't
5. I'm always tired. — You [should/shouldn't] go to bed earlier. = should
6. I've got a sore throat. — You [should/shouldn't] drink hot tea with honey. = should

=== READING | At the doctor's
> Doctor: Good morning. Please sit down. What's the matter?
> Paula: I don't feel very well. I've got a sore throat and a bad cough. And last night I had a temperature.
> Doctor: How long have you had the cough?
> Paula: About four days. It's worse at night.
> Doctor: Are you allergic to any medicine?
> Paula: No, I'm not.
> Doctor: OK, let me look at your throat… Yes, it's very red. It's the flu. You should stay in bed for three or four days and drink a lot of water. You shouldn't go to work — your colleagues don't want the flu too!
> Paula: Should I take antibiotics?
> Doctor: No, antibiotics don't help with the flu. Here's a prescription for something for your throat. Take one tablet three times a day after meals. And I'm giving you sick leave until Friday.
> Paula: Thank you, doctor.
> Doctor: You're welcome. Get better soon!

=== READING · QUESTIONS | True or false?
? Read the dialogue. Is it true or false?
1. Paula has got a sore throat. [True/False] = True
2. She has had the cough for two weeks. [True/False] = False
3. Paula is allergic to some medicine. [True/False] = False
4. The doctor thinks it's the flu. [True/False] = True
5. The doctor gives her antibiotics. [True/False] = False
6. She should take the tablets after meals. [True/False] = True

=== EXERCISE 3 | At the doctor's
? Write the missing word.
1. I'd like to make an ___ with Dr Nowak, please. = appointment
2. What's the ___? — I've got a headache. = matter
3. Here's a ___. Take it to the pharmacy. = prescription
4. ___ two tablets a day, after breakfast and dinner. = Take
5. I'm ___ to penicillin. = allergic
6. Get ___ soon! = better

=== SPEAKING · ROLE-PLAY | Doctor and patient
- You are the patient. Choose a problem: a bad back, a cold, a toothache, you can't sleep…
- Your teacher is the doctor and asks questions and gives advice with should and shouldn't.
- Then change roles.

=== SPEAKING · ADVICE CIRCLE | What should I do?
Your teacher says a small problem: "I'm always tired." "I eat too much chocolate." "I sit at my computer all day." Give advice: You should… Why don't you…? If I were you, I'd…

=== WRAP-UP | Healthy advice in 60 seconds
Give five pieces of advice for a healthy life. Use should and shouldn't.`,
  shortTask: { instructions: "Write should, shouldn't or a health word from the class.",
    questions: ["You've got a temperature. You ___ go to work today.", "You ___ drink more water. It's good for you.", "I've got a ___ throat. It hurts when I speak.", "I need to see a dentist. I've got a ___.", "My ___ hurts. I can't sit at my desk for long.", "I'd like to make an ___ with the doctor.", "Take this ___ to the pharmacy.", "What ___ I do? — Rest and drink tea."],
    answers: ["shouldn't", "should", "sore", "toothache", "back", "appointment", "prescription", "should"] },
  longTask: { instructions: "Use should / shouldn't, Why don't you…? and six health words.", writing: "Your friend writes: \"I'm always tired and stressed, I sleep badly and I've got headaches.\" Write an email with advice (80–100 words).", minWords: 80 },
  speakingTask: { questions: ["Tell me about the last time you were ill. What was the matter and what did you do?", "Give advice to a colleague who works too much and never sleeps enough."] },
},
/* ---------------------------------------------------------------- 6 */
{
  title: "Have you ever…?",
  topic: "Experiences · the present perfect with ever and never · present perfect or past simple",
  slidesText: `=== Have you ever…?
style: dark
sub: Have you ever eaten sushi? Have you ever met a famous person? Talking about experiences.

=== TODAY | By the end of this class, you can…
1) talk about experiences with the present perfect
2) use ever and never
3) use past participles: been, seen, eaten, met
4) say when it happened with the past simple

=== WARM-UP | Let's start
- What's the most interesting place you've visited?
- What's something you have never done but want to do?
- What's the strangest food you have eaten?

=== NEW WORDS · 1 OF 2 | Experiences
| Phrase | Example
|---|
| travel abroad | I've travelled abroad many times.
| try (new food) | Have you ever tried octopus?
| meet a famous person | I've never met a famous person.
| win a prize | She has won a prize for her photos.
| go skiing / diving | Have you ever been diving?
| ride a horse | I've ridden a horse once.
| fly in a helicopter | He has flown in a helicopter!
| run a marathon | My boss has run five marathons.

=== NEW WORDS · 2 OF 2 | Past participles
| Verb | Past | Participle | Verb | Past | Participle
|---|
| be | was / were | been | go | went | gone / been
| see | saw | seen | write | wrote | written
| eat | ate | eaten | fly | flew | flown
| meet | met | met | ride | rode | ridden
| do | did | done | win | won | won
> Regular verbs: past = past participle: visited, tried, travelled

=== EXERCISE 1 | The past participle
? Choose the past participle.
1. see [saw/seen] = seen
2. eat [ate/eaten] = eaten
3. write [wrote/written] = written
4. fly [flew/flown] = flown
5. be [was/been] = been
6. do [did/done] = done

=== GRAMMAR · THE PRESENT PERFECT | Have you ever…?
| + | − | ?
|---|
| I've (have) been to Paris. | I haven't been to Rome. | Have you ever been to Rome?
| She's (has) eaten sushi. | He's never eaten sushi. | Has she ever eaten sushi?
> We use the present perfect for experiences in our life, when we don't say when.
> been to = went and came back: I've been to Italy. · gone to = went and is still there: She's gone to Italy.

=== GRAMMAR · PRESENT PERFECT OR PAST SIMPLE? | Ever or when?
| Present perfect (no time) | Past simple (a finished time)
|---|
| Have you ever been to London? | When did you go there?
| Yes, I've been there twice. | I went there in 2019.
| I've met a famous person. | I met him at the airport last year.
> First question: Have you ever…? Then details: When did you…? Who did you…? Was it…?

=== EXERCISE 2 | Which tense?
? Choose the right form.
1. [Have you ever been/Did you ever go] to Spain? = Have you ever been
2. Yes, I [have been/went] there last summer. = went
3. I [have never eaten/never ate] snails. = have never eaten
4. She [has met/met] her husband in 2012. = met
5. [Have you seen/Did you see] the new Bond film? = Have you seen
6. Yes, I [have seen/saw] it on Friday. = saw

=== READING | Bucket lists
> A bucket list is a list of things you want to do before you die. We asked two people about theirs.
> Ewa, 45: "I've done a lot of things on my list. I've been to New York, I've run a half marathon and I've learned to dance salsa. Last year I flew in a hot-air balloon over Turkey. It was amazing! But I've never been to Asia. I'd love to see Japan."
> Dmytro, 28: "My list is still very long! I've never travelled outside Europe and I've never been on a plane for more than three hours. But I've done some crazy things. I've swum in a frozen lake in January — my friends did it too, so I said yes! And in 2021 I met my favourite footballer at a petrol station. He was very friendly. Next on my list? Learn to ride a motorbike."

=== READING · QUESTIONS | Ewa or Dmytro?
- a) Ewa
- b) Dmytro
? Who is it? Choose the letter.
options: a b
1. This person has been to New York. = a
2. This person has never been outside Europe. = b
3. This person has swum in a frozen lake. = b
4. This person flew in a balloon last year. = a
5. This person has never been to Asia. = a
6. This person met a footballer. = b

=== EXERCISE 3 | Complete the questions and answers
? Write the missing word.
1. ___ you ever been to Japan? = Have
2. Has Ewa ___ run a marathon? — A half marathon, yes. = ever
3. Dmytro has ___ been on a long flight. = never
4. When ___ Ewa fly in a balloon? — Last year. = did
5. I've ___ my favourite singer. It was amazing! = met
6. Have you ever ___ a horse? = ridden

=== SPEAKING · FIND SOMEONE WHO | Have you ever…?
Ask your teacher, then answer yourself. When the answer is "Yes, I have!", ask two more questions in the past simple: When? Where? Was it good?
- …has been to three or more countries
- …has eaten something very strange
- …has met a famous person
- …has broken a bone
- …has won a prize or a competition

=== SPEAKING · ABOUT YOU | Your bucket list
- Tell your own story: the most exciting experience of your life. When was it? What happened?
- What's on your bucket list? Say three things you have never done but want to do.

=== WRAP-UP | Your experiences in 60 seconds
Say three things you have done and three things you have never done. Give one detail for each with the past simple.`,
  shortTask: { instructions: "Write the present perfect or the past simple of the verb in brackets, or ever / never / been.",
    questions: ["Have you ___ eaten Indian food?", "I've ___ been to the USA, but I'd like to go.", "She ___ to Paris three times. (be)", "We ___ to Rome in 2018. (go)", "Have you ever ___ a famous person? (meet)", "I ___ that film last week. It was great. (see)", "He has ___ to Spain. He's coming back on Monday. (go)", "Has your company ever ___ a prize? (win)"],
    answers: ["ever", "never", "has been / 's been", "went", "met", "saw", "gone", "won"] },
  longTask: { instructions: "Use the present perfect for experiences and the past simple for details.", writing: "Write your bucket list (80–100 words): three things you have done (and when) and three things you have never done but want to do.", minWords: 80 },
  speakingTask: { questions: ["Tell me about the most exciting thing you have ever done. When did you do it?", "What are three things you have never done but would like to do? Why?"] },
},
/* ---------------------------------------------------------------- 7 */
{
  title: "Shopping online",
  topic: "Orders, deliveries and returns · just, already and yet · making a complaint",
  slidesText: `=== Shopping online
style: dark
sub: Your parcel has just arrived — but it's the wrong size. Orders, returns and polite complaints.

=== TODAY | By the end of this class, you can…
1) talk about online orders, deliveries and returns
2) use the present perfect with just, already and yet
3) write a short, polite complaint
4) solve a problem on the phone with a shop

=== WARM-UP | Let's start
- What was the last thing you bought online?
- Do you prefer shopping online or in a shop? Why?
- Have you ever had a problem with an online order?

=== NEW WORDS · 1 OF 2 | Online shopping
| Word | Example
|---|
| order (v / n) | I ordered a jacket on Monday. · Your order number is 4471.
| a parcel | The parcel is at the parcel locker.
| delivery | Delivery is free for orders over 100 złoty.
| deliver | They delivered it to my office.
| track (an order) | You can track your parcel in the app.
| a receipt | Keep the receipt.
| a refund | I sent it back and got a refund.
| return / send back | You can return it within 14 days.
| damaged | The box was damaged and the cup was broken.

=== NEW WORDS · 2 OF 2 | Problems and solutions
| Phrase | Meaning
|---|
| It's the wrong size / colour. | not what you ordered
| It hasn't arrived. | it isn't here
| It doesn't work. | it's broken
| I'd like to exchange it. | change it for another one
| I'd like a refund, please. | I want my money back
| I'm afraid… | a polite way to say bad news

=== EXERCISE 1 | Online shopping words
? Choose the right word.
1. Can I [track/receipt] my order in the app? = track
2. The [parcel/refund] is too big for my letterbox. = parcel
3. The phone was broken, so I asked for a [refund/delivery]. = refund
4. [Delivery/Receipt] takes two or three days. = Delivery
5. The box was [damaged/tracked] and the glass was broken. = damaged
6. You can [return/order] the shoes within 30 days. = return

=== GRAMMAR · JUST, ALREADY, YET | The present perfect for news
| Word | Meaning | Example
|---|
| just | a very short time ago | Your parcel has just arrived.
| already | before now — sooner than we thought | I've already paid. · Have you already sent it?
| yet (− and ?) | until now — at the end of the sentence | It hasn't arrived yet. · Have you sent it yet?
> just and already go between has / have and the verb. yet goes at the end.

=== EXERCISE 2 | just, already or yet?
? Choose the right word.
1. I've [just/yet] ordered a pizza. It's coming in 30 minutes. = just
2. My parcel hasn't arrived [already/yet]. = yet
3. Have you returned the shoes [yet/just]? = yet
4. Don't pay — I've [already/yet] paid. = already
5. The courier has [just/yet] called. He's outside. = just
6. We haven't got a refund [already/yet]. = yet

=== READING | A complaint email
> To: help@shopnova.pl
> Subject: Order 58213 — wrong size and late delivery
> Dear Customer Service,
> I ordered a pair of running shoes (size 42) on your website on 2 March. Your website said delivery takes two days, but the parcel only arrived yesterday — ten days later.
> I have just opened the box and, unfortunately, the shoes are size 44, not 42. I have already checked my order confirmation, and I definitely ordered size 42.
> I would like to exchange the shoes for the right size. If size 42 is not available, I would like a full refund. I haven't used the shoes yet, and I still have the receipt and the box.
> Could you please tell me how to send them back? I hope you can solve this problem quickly.
> Yours faithfully,
> Andrei Popescu

=== READING · QUESTIONS | True or false?
? Read the email. Is it true or false?
1. Andrei ordered size 44. [True/False] = False
2. The delivery was late. [True/False] = True
3. He has checked his order confirmation. [True/False] = True
4. He has already worn the shoes. [True/False] = False
5. First, he wants to exchange the shoes. [True/False] = True
6. He doesn't have the receipt. [True/False] = False

=== EXERCISE 3 | Polite phrases for a complaint
? Write the missing word.
1. I'd like to ___ them for a smaller size. = exchange
2. If that's not possible, I'd like a full ___. = refund
3. My parcel hasn't ___ yet. = arrived
4. I'm ___ the item is damaged. = afraid
5. ___ you please tell me how to send it back? = Could
6. I still have the ___ and the box. = receipt

=== SPEAKING · ROLE-PLAY | On the phone to customer service
- You are the customer. Choose a problem: wrong colour, broken item, the parcel hasn't arrived. Be polite but firm!
- Your teacher works for the shop, asks for the order number and offers a solution: exchange, refund or a discount.
- Then change roles.

=== SPEAKING · ABOUT YOU | Shopping and you
- What do you buy online and what do you buy in shops?
- Tell your own story: a time when an order went wrong. What happened in the end?
- Debate: "In ten years, nobody will go to shops." Agree or disagree?

=== WRAP-UP | Your to-do list in 60 seconds
Say three things you have already done this week, and three things you haven't done yet.`,
  shortTask: { instructions: "Write just, already, yet or a word from the class.",
    questions: ["My parcel has ___ arrived — the courier left five minutes ago.", "Have you sent the email ___?", "Don't worry, I've ___ paid for it.", "I haven't got my refund ___.", "Can I ___ these trousers? They're too small.", "The box was ___, and the plate inside was broken.", "You can ___ your order in our app.", "I'd like a ___, please. I don't want another one."],
    answers: ["just", "yet", "already", "yet", "exchange / return", "damaged", "track", "refund"] },
  longTask: { instructions: "Use just / already / yet and five phrases from the email.", writing: "Write a polite complaint email to an online shop (80–100 words). Something you ordered was wrong, broken or late. Say what you would like the shop to do.", minWords: 80 },
  speakingTask: { questions: ["Call a shop: your order hasn't arrived yet. Explain the problem and say what you want.", "What have you already done this week? What haven't you done yet?"] },
},
/* ---------------------------------------------------------------- 8 */
{
  title: "Food around the world",
  topic: "Recipes and food from different countries · much, many, a lot of, a few, a little",
  slidesText: `=== Food around the world
style: dark
sub: Pierogi, sarmale, borscht… How much flour? How many eggs? Talking about food and recipes.

=== TODAY | By the end of this class, you can…
1) use countable and uncountable nouns
2) ask How much…? and How many…?
3) use a lot of, a few, a little, not much, not many
4) explain a simple recipe from your country

=== WARM-UP | Let's start
- What's a typical dish from your country?
- Can you cook? What's your best dish?
- What food from another country do you love?

=== NEW WORDS · 1 OF 2 | In the kitchen
| Word | Example
|---|
| flour | You need 500 grams of flour.
| butter / oil | Fry the onion in a little oil.
| salt / pepper / sugar | Add some salt and pepper.
| an onion / garlic | Cut the onion into small pieces.
| a potato / a tomato | We need a few potatoes.
| meat / beef / pork | Sarmale have pork and rice inside.
| a spoon / a pan / a pot | Cook the soup in a big pot.

=== NEW WORDS · 2 OF 2 | Cooking verbs
| Verb | Example
|---|
| cut | Cut the potatoes into pieces.
| mix | Mix the flour and the eggs.
| boil | Boil the pierogi for three minutes.
| fry | Fry the onion until it's golden.
| bake | Bake the cake for 40 minutes.
| add | Add a little salt.
| serve | Serve with sour cream.
> Recipe words: first · then · next · after that · finally

=== EXERCISE 1 | Cooking verbs
- a) bake
- b) boil
- c) fry
- d) mix
- e) cut
- f) serve
? Match the instruction with the verb.
options: a b c d e f
1. Put the pasta in hot water for 10 minutes. = b
2. Put the cake in the oven. = a
3. Cook the eggs in a pan with oil. = c
4. Put the flour, eggs and milk together. = d
5. Make the bread into small pieces with a knife. = e
6. Put the food on plates for your guests. = f

=== GRAMMAR · COUNTABLE OR UNCOUNTABLE? | How much? How many?
| | Countable (you can count: one egg, two eggs) | Uncountable (no plural: flour, milk)
|---|
| ? | How many eggs do we need? | How much flour do we need?
| a lot | a lot of eggs | a lot of flour
| a small amount | a few eggs | a little flour
| − | not many eggs | not much flour
| any | Are there any eggs? | Is there any flour?
> a lot of works with both. In questions and negatives we often use much / many: How much sugar? I don't eat much meat.

=== EXERCISE 2 | much, many, a few, a little
? Choose the right word.
1. How [much/many] eggs do you need? = many
2. How [much/many] milk is there? = much
3. Add [a few/a little] salt. = a little
4. I need [a few/a little] tomatoes. = a few
5. There isn't [much/many] butter left. = much
6. We haven't got [much/many] potatoes. = many

=== READING | Grandma's pierogi
> My grandmother makes the best pierogi in the world. This is her recipe for pierogi ruskie — with potatoes and cheese.
> For the dough you need 500 grams of flour, one egg, a little salt and about 250 ml of warm water. Mix everything and make a soft dough. Don't add too much water!
> For the filling, boil about one kilo of potatoes. Fry two onions in a little butter until they are golden. Then mix the potatoes with 300 grams of white cheese, the onions, and some salt and pepper. My grandma also adds a lot of black pepper — that's her secret.
> Next, cut small circles from the dough, put a spoon of filling in each one and close them. Boil the pierogi in a big pot of water for three or four minutes. Finally, serve them with fried onion or sour cream.
> How many pierogi can you eat? My record is twenty-two!

=== READING · QUESTIONS | True or false?
? Read the recipe. Is it true or false?
1. You need a lot of eggs for the dough. [True/False] = False
2. You should add a lot of water to the dough. [True/False] = False
3. The filling has potatoes, cheese and onions. [True/False] = True
4. Grandma's secret is a lot of black pepper. [True/False] = True
5. You boil the pierogi for ten minutes. [True/False] = False
6. You can serve them with sour cream. [True/False] = True

=== EXERCISE 3 | Questions about the recipe
? Write one word.
1. How ___ flour do you need? — 500 grams. = much
2. How ___ eggs do you need? — Only one. = many
3. Fry the onions in a ___ butter. = little
4. ___ the potatoes and the cheese together. = Mix
5. ___ the pierogi in a big pot of water. = Boil
6. ___, serve them with sour cream. = Finally

=== SPEAKING · YOUR RECIPE | Teach us a dish
Explain how to make a dish from your country. Use first, then, next, finally — and How much / How many. Your teacher asks questions.

=== SPEAKING · ABOUT YOU | Food and you
- How much coffee do you drink a day?
- How many times a week do you cook?
- What food don't you eat much of? Why?
- Debate: "Home-cooked food is always better than restaurant food." Agree or disagree?

=== WRAP-UP | Your fridge in 60 seconds
Say what's in your fridge now: a lot of…, a few…, a little…, not much…, not many…`,
  shortTask: { instructions: "Write much, many, a few, a little, a lot or a cooking verb (boil, fry, bake, mix).",
    questions: ["How ___ sugar do you take in your coffee?", "How ___ people are coming to dinner?", "I've got ___ eggs — maybe three or four.", "Add ___ salt — not too much!", "She drinks a ___ of tea — about eight cups a day.", "___ the potatoes in water for 20 minutes.", "___ the cake in the oven for 40 minutes.", "There isn't ___ milk. Can you buy some?"],
    answers: ["much", "many", "a few", "a little", "lot", "Boil", "Bake", "much"] },
  longTask: { instructions: "Use much / many / a few / a little, five cooking verbs and first, then, finally.", writing: "Write the recipe for your favourite dish from your country (80–100 words), like Grandma's pierogi.", minWords: 80 },
  speakingTask: { questions: ["Explain how to make a typical dish from your country, step by step.", "Talk about your eating habits: what do you eat a lot of, and what don't you eat much of?"] },
},
/* ---------------------------------------------------------------- 9 */
{
  title: "Rules at work and at home",
  topic: "Rules and duties · have to, don't have to, must, mustn't, can, can't",
  slidesText: `=== Rules at work and at home
style: dark
sub: You have to wear a badge. You mustn't smoke. You don't have to wear a tie. Talking about rules.

=== TODAY | By the end of this class, you can…
1) talk about rules and duties
2) use have to and don't have to
3) use must, mustn't and can / can't
4) explain the rules of your workplace or your home

=== WARM-UP | Let's start
- What are the rules in your office or school?
- Did you have a lot of rules at home when you were a child?
- Is there a rule at work you don't like?

=== NEW WORDS · 1 OF 2 | Rules at work
| Phrase | Example
|---|
| wear a uniform / a badge | Nurses have to wear a uniform.
| a dress code | Our dress code is smart casual.
| be on time | You must be on time for meetings.
| work overtime | I sometimes have to work overtime.
| take a break | You can take a 30-minute break.
| work shifts | Doctors often work night shifts.
| ask permission | You have to ask permission to work from home.
| allowed / not allowed | Phones aren't allowed in the lab.

=== NEW WORDS · 2 OF 2 | Jobs at home
| Phrase | Example
|---|
| do the washing-up | I do the washing-up after dinner.
| do the laundry | We do the laundry on Saturday.
| take out the rubbish | My son takes out the rubbish.
| tidy (your room) | You have to tidy your room!
| hoover / vacuum | I hoover the flat once a week.
| make the bed | I make the bed every morning.

=== GRAMMAR · HAVE TO / DON'T HAVE TO | Necessary or not?
| | Example | Meaning
|---|
| have to / has to | I have to start work at 8. | it's necessary
| don't / doesn't have to | You don't have to wear a tie. | it isn't necessary — you can, but it's OK if you don't
| Do you have to…? | Do you have to work on Saturdays? | is it necessary?
| had to (past) | I had to work late yesterday. | it was necessary

=== GRAMMAR · MUST / MUSTN'T / CAN / CAN'T | Rules and permission
| | Example | Meaning
|---|
| must | You must wear a helmet. | a strong rule (often written)
| mustn't | You mustn't smoke here. | it's not allowed — don't do it!
| can | You can park here. | it's allowed
| can't | You can't use your phone in the exam. | it's not allowed
> Be careful! You mustn't = don't do it. You don't have to = it's not necessary. They are very different!

=== EXERCISE 1 | mustn't or don't have to?
? Choose the right meaning.
1. You [mustn't/don't have to] smoke in the building. It's dangerous. = mustn't
2. It's Saturday! I [mustn't/don't have to] get up early. = don't have to
3. You [mustn't/don't have to] pay — the museum is free on Mondays. = don't have to
4. Passengers [mustn't/don't have to] stand near the doors. = mustn't
5. She [mustn't/doesn't have to] wear a suit. Her office is very relaxed. = doesn't have to
6. You [mustn't/don't have to] tell anyone the password. = mustn't

=== EXERCISE 2 | Which rule?
? Choose the right word.
1. In my job I [have to/has to] wear a uniform. = have to
2. My wife [have to/has to] work night shifts. = has to
3. [Do/Does] you have to work at the weekend? = Do
4. Yesterday I [have to/had to] stay late at work. = had to
5. You [can/must] take a break when you want. = can
6. Visitors [can't/don't have to] go into the factory without a badge. = can't

=== READING | Two workplaces
> Marek works in a factory that makes car parts. "There are a lot of rules," he says. "We have to wear a uniform, safety glasses and special shoes. We must wear a helmet in some areas. We mustn't use our phones near the machines — it's dangerous. We work shifts, so I sometimes have to start at six in the morning. But we don't have to work overtime if we don't want to, and the canteen is very good!"
> Zofia works for a small marketing agency. "Our office is very relaxed. We don't have to wear a suit — some people wear shorts in summer! We don't have to be in the office at nine; we can start any time between eight and ten. We can work from home two days a week. But we have to be at the team meeting every Monday, and we mustn't miss a deadline. Our clients are very important."

=== READING · QUESTIONS | Marek or Zofia?
- a) Marek
- b) Zofia
? Who is it? Choose the letter.
options: a b
1. This person has to wear special shoes. = a
2. This person can work from home. = b
3. This person sometimes has to start at 6 a.m. = a
4. This person doesn't have to wear a suit. = b
5. This person mustn't use a phone near machines. = a
6. This person mustn't miss a deadline. = b

=== EXERCISE 3 | Complete the rules
? Write the missing word or words.
1. In Marek's factory, workers ___ wear safety glasses. = have to / must
2. Zofia ___ start at nine — she can start at eight or ten. = doesn't have to
3. Marek ___ work overtime if he doesn't want to. = doesn't have to
4. In Zofia's office you ___ work from home two days a week. = can
5. Marek ___ use his phone near the machines. = mustn't / can't
6. Zofia's team ___ be at the meeting every Monday. = have to / must

=== SPEAKING · ABOUT YOU | Your rules
- What do you have to do at work every day? What don't you have to do?
- What were the rules in your house when you were a child?
- Who has to do the housework in your home?
- Debate: "Companies should have a dress code." Agree or disagree?
- Argue the opposite: say why your least favourite rule is a good rule.

=== SPEAKING · GAME | Guess the job
Say three rules for a job, but don't say the job: "I have to wear a uniform. I mustn't be late. I can't wear jewellery." Your teacher guesses. Then swap.

=== WRAP-UP | Your rules in 60 seconds
Make three rules for the perfect office or the perfect home: one with must, one with mustn't and one with don't have to.`,
  shortTask: { instructions: "Write have to, has to, don't have to, doesn't have to, must, mustn't, can or had to.",
    questions: ["It's a holiday tomorrow, so I ___ go to work.", "You ___ smoke in the hospital. It's not allowed.", "My brother is a pilot. He ___ wear a uniform.", "You ___ park here. It's free and it's allowed.", "Last week I ___ work every evening because of a big project.", "She ___ cook tonight — they're eating out.", "Drivers ___ stop at a red light.", "Do you ___ wear a suit at work?"],
    answers: ["don't have to", "mustn't", "has to", "can", "had to", "doesn't have to", "must / have to", "have to"] },
  longTask: { instructions: "Use have to, don't have to, must, mustn't and can.", writing: "Write about the rules in your workplace, school or home (80–100 words). Which rules are good? Which would you like to change?", minWords: 80 },
  speakingTask: { questions: ["Explain the rules at your workplace or school. What do you have to do and what don't you have to do?", "What did you have to do at home when you were a child?"] },
},
/* ---------------------------------------------------------------- 10 */
{
  title: "The world in 2050",
  topic: "Technology and the future · will, won't and might · predictions",
  slidesText: `=== The world in 2050
style: dark
sub: Will robots do our jobs? Will we live on Mars? Talking about the future.

=== TODAY | By the end of this class, you can…
1) talk about technology in your life
2) make predictions with will and won't
3) use might when you are not sure
4) say how sure you are: definitely, probably, I don't think…

=== WARM-UP | Let's start
- What technology do you use every day?
- What did people use 30 years ago instead of a smartphone?
- What will your job look like in 20 years?

=== NEW WORDS · 1 OF 2 | Technology
| Word | Example
|---|
| a robot | Robots will clean our houses.
| artificial intelligence (AI) | AI can translate texts in seconds.
| an electric car | Electric cars are quieter than petrol cars.
| a self-driving car | Self-driving cars don't need a driver.
| a smart watch | My smart watch counts my steps.
| online / offline | I'm offline at the weekend.
| download / upload | Download the app and upload your photo.
| invent / an invention | Who invented the telephone?

=== NEW WORDS · 2 OF 2 | Talking about the future
| Phrase | How sure?
|---|
| definitely / certainly | 100%
| probably | 80%
| might / may | 50% — maybe
| probably won't | 20%
| definitely won't | 0%
> Word order: People will probably work less. · People probably won't use cash. · I don't think people will live on Mars.

=== EXERCISE 1 | Technology words
? Choose the right word.
1. A [robot/smart watch] can work in a factory 24 hours a day. = robot
2. I can't call you — I'm [offline/online] in the mountains. = offline
3. You don't need a driver in a [self-driving/electric] car. = self-driving
4. Can you [download/invent] the document and send it to me? = download
5. The light bulb was a great [invention/robot]. = invention
6. My [smart watch/robot] tells me when to stand up. = smart watch

=== GRAMMAR · WILL / WON'T | Predictions
| + | − | ?
|---|
| People will live longer. | We won't (will not) use cash. | Will robots do our jobs?
| It'll be hotter. | Cars won't need drivers. | Yes, they will. / No, they won't.
> will + verb (no "to"): Robots will clean. (not: will to clean, not: will cleans)

=== GRAMMAR · MIGHT | When you're not sure
| Example | Meaning
|---|
| I might change my job next year. | maybe I'll change it
| It might rain later. | it's possible
| We might not go on holiday this year. | maybe we won't go
> might + verb, the same for all people: she might, they might. No -s!

=== EXERCISE 2 | will, won't or might?
? Choose the best word.
1. I'm 100% sure. Robots [will/might] do more jobs in the future. = will
2. I'm not sure. I [might/will] go to the party. = might
3. People definitely [won't/will] stop using the internet. = won't
4. Take an umbrella — it [might/won't] rain. = might
5. Do you think cars [will/might not] fly one day? = will
6. I don't know yet. We [might/will] move to Gdańsk. = might

=== READING | Five predictions for 2050
> What will life be like in 2050? We asked experts. Here are their ideas.
> 1. Work: Robots and AI will do many boring jobs, like checking documents. But people won't lose all their jobs — new jobs will appear, just like after the invention of the computer.
> 2. Transport: Most new cars will be electric, and many will drive themselves. In big cities, people probably won't need their own car at all.
> 3. Money: We will definitely use less cash. Some experts think coins and notes might disappear completely.
> 4. Health: People will live longer. Your smart watch might call the doctor before you know you're ill!
> 5. Space: A few people might live on the Moon or Mars. But don't pack your suitcase yet — it will be very, very expensive.
> Not everyone agrees. "Experts made predictions in 1990 too," says one professor. "They said we would all have flying cars. I'm still waiting!"

=== READING · QUESTIONS | True or false?
? Read the article. Is it true or false?
1. The experts think people will lose all their jobs. [True/False] = False
2. Most new cars will be electric. [True/False] = True
3. Some experts think coins and notes might disappear. [True/False] = True
4. A smart watch might call your doctor. [True/False] = True
5. Living on Mars will be cheap. [True/False] = False
6. The professor has a flying car. [True/False] = False

=== EXERCISE 3 | Make predictions
? Write will, won't or might.
1. In 2050 people ___ live longer. (100% sure) = will
2. We ___ use cash in the future. (0%) = won't
3. I ___ buy an electric car next year. (50%) = might
4. AI ___ do boring jobs. (100%) = will
5. Self-driving cars ___ be cheap for a long time. (0%) = won't
6. Some people ___ live on the Moon. (maybe) = might

=== SPEAKING · DEBATE | Robots at work
Debate: "In 2050, robots will be better teachers than people." Choose a side; your teacher takes the other side. Then argue the opposite of what you really think!

=== SPEAKING · ABOUT YOU | Your future
- What technology can't you live without?
- How will your job change in the next 10 years?
- What might you do next year? (a new job, a new hobby, a trip…)
- Will you buy an electric car one day? Why or why not?

=== WRAP-UP | Your life in 2050 in 60 seconds
Make five predictions about your own life in 2050. Use will, won't, might and probably.`,
  shortTask: { instructions: "Write will, won't, might or a technology word.",
    questions: ["I'm sure people ___ live longer in the future.", "I'm not sure, but I ___ change my job next year.", "Don't worry, it ___ rain today. The sky is blue.", "In the future, ___ cars won't need a driver.", "My phone can ___ the app in two seconds.", "Robots ___ probably do many factory jobs.", "Take a coat. It ___ be cold later.", "Who ___ the internet? (past)"],
    answers: ["will", "might", "won't", "self-driving", "download", "will", "might", "invented"] },
  longTask: { instructions: "Use will, won't, might, probably and definitely.", writing: "Write about life in your country in 2050 (80–100 words). Think about work, transport, money and homes.", minWords: 80 },
  speakingTask: { questions: ["Make three predictions about the world in 2050. How sure are you?", "How do you think your job or your daily life will change in the next ten years?"] },
},
/* ---------------------------------------------------------------- 11 */
{
  title: "What if…?",
  topic: "Everyday decisions and money · the first conditional · unless, when and as soon as",
  slidesText: `=== What if…?
style: dark
sub: If I save money, I'll go to Japan. If it rains, we'll stay in. Talking about possible results.

=== TODAY | By the end of this class, you can…
1) talk about money and everyday decisions
2) use the first conditional: If I…, I'll…
3) understand the difference between if and when
4) give advice about money and plans

=== WARM-UP | Let's start
- Do you save money every month? What for?
- Do you prefer paying by card or with cash?
- What do you do if you have a free afternoon and it's raining?

=== NEW WORDS · 1 OF 2 | Money
| Word | Example
|---|
| save (money) | I save 500 złoty a month for a holiday.
| spend (on) | I spend too much on coffee.
| borrow (from) | Can I borrow 50 złoty from you?
| lend (to) | I lent my brother some money.
| a loan | We got a loan from the bank to buy a flat.
| afford | I can't afford a new car.
| earn | She earns a good salary.
| a discount | Students get a 20% discount.
| pay back | I'll pay you back on Friday.

=== NEW WORDS · 2 OF 2 | borrow or lend?
| borrow = take (for a time) | lend = give (for a time)
|---|
| Can I borrow your pen? | Can you lend me your pen?
| I borrowed money from the bank. | The bank lent me money.

=== EXERCISE 1 | Money words
? Choose the right word.
1. Can I [borrow/lend] your umbrella? = borrow
2. Can you [borrow/lend] me 20 złoty? = lend
3. I can't [afford/earn] a holiday this year. = afford
4. How much do you [spend/save] on food every week? = spend
5. I'll [pay back/borrow] the money next month. = pay back
6. With this card you get a 10% [discount/loan]. = discount

=== GRAMMAR · THE FIRST CONDITIONAL | If + present, will + verb
| If + present simple (a possible situation) | will / won't + verb (the result)
|---|
| If I save 200 złoty a month, | I'll have 2,400 złoty in a year.
| If it rains tomorrow, | we won't go to the beach.
| If you don't hurry, | you'll miss the bus.
| What will you do | if you don't get the job?
> After if, use the present: If it rains (not: If it will rain).
> unless = if not: You'll miss the bus unless you hurry.
> when (I'm sure it will happen) vs if (maybe): When I get home, I'll call you. · If I have time, I'll call you.

=== EXERCISE 2 | The first conditional
? Choose the right form.
1. If it [rains/will rain], we'll stay at home. = rains
2. If you save money, you [buy/'ll buy] a car next year. = 'll buy
3. I'll call you if I [have/will have] time. = have
4. If we [don't/won't] leave now, we'll be late. = don't
5. You'll pass the exam [unless/if] you study. = if
6. [When/If] I get home tonight, I'll cook dinner. (I'm sure) = When

=== READING | The money challenge
> Last January, Ola and her partner Tomasz made a plan. "We wanted to go to Japan," says Ola, "but the flights are expensive, and we couldn't afford it. So we made some rules."
> Their rules were simple. If they eat out, they'll go only once a week. If they want new clothes, they'll wait 30 days before they buy them — "usually we don't want them anymore!" says Tomasz. And every time one of them buys a coffee in a café, they'll put the same amount of money in a special "Japan" bank account.
> "At first it was hard," says Ola. "Tomasz spends a lot on coffee. But after three months, we had 4,000 złoty."
> Now they have almost enough. "If we save for two more months, we'll book the flights in June," says Tomasz. "And if we find a discount, we'll stay longer. Unless I drink too much coffee, of course!"

=== READING · QUESTIONS | True or false?
? Read the text. Is it true or false?
1. Ola and Tomasz could afford the flights in January. [True/False] = False
2. If they want new clothes, they wait 30 days. [True/False] = True
3. They eat out every day. [True/False] = False
4. Tomasz spends a lot on coffee. [True/False] = True
5. After three months they had 4,000 złoty. [True/False] = True
6. They have already booked the flights. [True/False] = False

=== EXERCISE 3 | Finish the sentence
? Write the verb in the right form.
1. If they ___ for two more months, they'll book the flights. (save) = save
2. If they find a discount, they ___ longer. (stay) = 'll stay / will stay
3. If Tomasz ___ a coffee, they put money in the account. (buy) = buys
4. If you don't spend so much, you ___ more money. (have) = 'll have / will have
5. I ___ you the money if you need it. (lend) = 'll lend / will lend
6. ___ you don't pay me back, I won't lend you money again! = If

=== SPEAKING · CHAIN GAME | If… then…
Start: "If I win the lottery, I'll buy a house." The next person continues: "If I buy a house, I'll have a big garden." "If I have a big garden…" How long can the chain be?

=== SPEAKING · ABOUT YOU | Money and decisions
- What will you do if you have a free weekend?
- What are you saving for? What will you do if you get it?
- Do you lend money to friends? What will you do if they don't pay you back?
- Debate: "Children should get pocket money only if they help at home." Agree or disagree?

=== WRAP-UP | Your plan in 60 seconds
Say three things you will do if you have more time, more money or more energy this year.`,
  shortTask: { instructions: "Write the right form of the verb in brackets, or if / unless / when / borrow / lend.",
    questions: ["If it ___ tomorrow, we'll go to the cinema. (rain)", "If you save money, you ___ to Japan next year. (go)", "I'll be late ___ I leave now. (if not)", "___ I finish work today, I'll call you. (I'm sure I'll finish)", "Can I ___ your car on Saturday?", "Can you ___ me 100 złoty until Friday?", "If we ___ hurry, we'll miss the train. (not)", "If she gets the job, she ___ very happy. (be)"],
    answers: ["rains", "'ll go / will go", "unless", "When", "borrow", "lend", "don't", "'ll be / will be"] },
  longTask: { instructions: "Use the first conditional at least five times, and five money words.", writing: "Write about something you are saving for or would like to buy (80–100 words). What will you do to save? What will happen if you get it?", minWords: 80 },
  speakingTask: { questions: ["What will you do this weekend if the weather is good? And if it's bad?", "Talk about something you are saving for. What will you do to get it?"] },
},
/* ---------------------------------------------------------------- 12 */
{
  title: "How life has changed",
  topic: "Life then and now · used to · a look back at the course",
  slidesText: `=== How life has changed
style: dark
sub: I used to have long hair. We didn't use to have the internet. Life then and now — and your English then and now.

=== TODAY | By the end of this class, you can…
1) talk about the past with used to and didn't use to
2) compare life in the past and life now
3) use grammar from the whole course in one conversation
4) plan your next step in English

=== WARM-UP | Let's start
- What did you look like ten years ago?
- What games did you play when you were a child?
- What's the biggest change in your life in the last five years?

=== NEW WORDS · 1 OF 2 | Then and now
| Word | Example
|---|
| childhood | I had a happy childhood in the countryside.
| a teenager | When I was a teenager, I loved rock music.
| nowadays | Nowadays everyone has a smartphone.
| in the past | In the past, people wrote letters.
| change (v / n) | My town has changed a lot. · It was a big change.
| a landline | We used to have a landline at home.
| a cassette / a CD | I used to listen to cassettes.
| still / not … anymore | I still live in the same town. · I don't smoke anymore.

=== NEW WORDS · 2 OF 2 | Phrases for changes
| Phrase | Example
|---|
| get used to | I can't get used to working from home.
| be different from | Life now is very different from my childhood.
| It's easier / harder to… | It's easier to travel now.
| Things were better / worse when… | Things were cheaper when I was young.

=== GRAMMAR · USED TO | Habits and states in the past
| + | − | ?
|---|
| I used to play football every day. | I didn't use to like vegetables. | Did you use to have long hair?
| She used to live in Lviv. | We didn't use to have a car. | Where did you use to live?
> used to = something was true or happened often in the past, but not now.
> Not for one time in the past: I went to Paris in 2010. (not: I used to go to Paris in 2010.)
> didn't use to / did you use to (no -d!)

=== EXERCISE 1 | used to or the past simple?
? Choose the right form.
1. When I was a child, I [used to/use to] play in the street every day. = used to
2. I [didn't use to/didn't used to] like coffee. = didn't use to
3. [Did you use to/Did you used to] have a dog? = Did you use to
4. Last year we [used to go/went] to Spain for a week. (one time) = went
5. My dad [used to smoke/smoked] but he stopped in 2010. = used to smoke
6. I [still/anymore] live in the same street. = still

=== READING | My grandmother's town
> My grandmother, Halina, is 82. Last weekend I asked her about her life when she was young.
> "Everything used to be different," she said. "We didn't use to have a fridge, so we kept milk in a cold room under the house. There was only one telephone in our village — in the post office! If you wanted to call your cousin in the city, you had to book a time.
> "People used to walk everywhere. We didn't use to have a car until 1975. Children used to play outside all day, and nobody worried.
> "Some things were better. People used to talk to their neighbours more. Nowadays everyone is looking at a phone! But some things are much better now. Life is easier, and the doctors are wonderful. And I can call you on video — I love that!"
> I'm not sure I could live without the internet. But I'd like to try living like my grandmother for one week. Maybe.

=== READING · QUESTIONS | True or false?
? Read the text. Is it true or false?
1. Halina's family used to have a fridge. [True/False] = False
2. There used to be one telephone in the village. [True/False] = True
3. They got a car in 1975. [True/False] = True
4. Halina thinks everything was better in the past. [True/False] = False
5. She thinks people used to talk to their neighbours more. [True/False] = True
6. Halina doesn't like video calls. [True/False] = False

=== EXERCISE 2 | Then and now
? Write used to, didn't use to or the right word.
1. People ___ write letters. Now they send messages. = used to
2. We ___ have a car when I was a child. We walked everywhere. = didn't use to
3. ___ you use to play outside? = Did
4. I don't smoke ___. I stopped five years ago. = anymore
5. ___, everyone has a smartphone. = Nowadays
6. It took me a long time to get ___ to the new job. = used

=== EXERCISE 3 | Course review
? Choose the right form. Everything is from this course!
1. What does your brother [look like/like look]? = look like
2. I [was cooking/cooked] when the phone rang. = was cooking
3. Kraków is [smaller/the smallest] than Warsaw. = smaller
4. You [should/should to] see a doctor. = should
5. [Have you ever/Did you ever] been to Japan? = Have you ever
6. My parcel hasn't arrived [yet/already]. = yet
7. How [much/many] eggs do we need? = many
8. If it [rains/will rain], we'll stay at home. = rains

=== SPEAKING · ABOUT YOU | Then and now
- Tell your own story: what did you use to do as a teenager that you don't do now?
- What didn't you use to like that you like now?
- How has your city changed in the last ten years?
- Debate: "Life was better 50 years ago." Choose a side; your teacher takes the other side.

=== SPEAKING · LOOK BACK | Your English then and now
- What couldn't you say in English before this course? What can you say now?
- Which class did you like best? Why?
- What will you do to keep practising? Make a plan for the next three months.

=== WRAP-UP | Then and now in 60 seconds
Talk about yourself ten years ago and now: three things you used to do and three things you do now.`,
  shortTask: { instructions: "Write used to, didn't use to, use, still, anymore or nowadays.",
    questions: ["I ___ have long hair, but now it's short.", "We ___ have a TV. We read books in the evening.", "Did you ___ walk to school?", "I ___ live in the same flat — I've lived here for 20 years.", "He doesn't play football ___. His knee hurts.", "___, people work from home more often.", "My grandparents ___ go to the cinema every Saturday.", "She ___ like fish, but now she loves it."],
    answers: ["used to", "didn't use to", "use to", "still", "anymore", "Nowadays", "used to", "didn't use to"] },
  longTask: { instructions: "Use used to / didn't use to, nowadays, still and not … anymore.", writing: "Write about how your life has changed in the last 10 or 20 years (90–110 words): your home, your work, your free time and technology.", minWords: 90 },
  speakingTask: { questions: ["Talk about your childhood: where did you use to live, and what did you use to do?", "How is your life different now from ten years ago?", "What can you do in English now that you couldn't do before? What's your next goal?"] },
},
];
