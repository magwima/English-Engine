/* A1 (Beginner) course for the Psotek Classroom library: a syllabus and 12 classes, written as slides in the text format of
   src/classroom-slides.js (the same style as the teacher's own decks). Exercises carry their answers after " = ";
   students see an answer only after they answer, and every exercise works as a one-question quiz.
   Written for adult beginners: short sentences, the most useful words, lots of speaking about their own life.
   All texts are original. Build the SQL with: node content/build-slide-levels.mjs a1 a2 */

export const level = "A1";

export const syllabus = {
  intro: `Welcome to the A1 course. This is the start of your English. In 12 classes you learn to talk about yourself, your family, your day, your home, your work and your free time.

Every class has the same shape. We start with a few easy questions, learn about 10 new words, look at one small piece of grammar, read a short text and do exercises on the screen. You see straight away if your answer is right. Then we speak: about you, your life and your plans.

After each class you get homework: a short task (10–15 minutes), a short piece of writing and a speaking task where you record 2–3 answers on your phone. Your teacher listens and gives you feedback.

The aim of A1: you can introduce yourself, ask and answer simple questions, and understand short, clear texts about everyday life. Don't worry about mistakes. Speak!`,
  topics: [
    ["Hello! Nice to meet you", "Names, countries and jobs · the verb be (I am, you are, he is)."],
    ["My family", "Family words · have got / has got · my, your, his, her."],
    ["My day", "Daily routines and the time · the present simple (I, you, we, they)."],
    ["Food and drink", "Food words and ordering in a café · a, an, some · I'd like…"],
    ["My home, my town", "Rooms, furniture and places in town · there is / there are · in, on, next to."],
    ["Shopping", "Shops, clothes, numbers and prices · How much…? · this, that, these, those."],
    ["Free time", "Hobbies and sports · like, love, hate + -ing · he / she + -s."],
    ["At work", "Jobs and the workplace · do / does questions · can and can't."],
    ["Getting around", "Transport and directions · Go straight on, turn left · How do you get to work?"],
    ["Weather and clothes", "The weather, seasons and clothes · the present continuous (what's happening now)."],
    ["Last weekend", "Talking about the past · was / were · the past simple (worked, went, had)."],
    ["My next holiday", "Travel words and plans · I want to, I'd like to, I'm going to · course review."],
  ].map(([title, summary]) => ({ title, summary })),
};

export const classes = [
/* ---------------------------------------------------------------- 1 */
{
  title: "Hello! Nice to meet you",
  topic: "Introductions · countries and jobs · the verb be",
  slidesText: `=== Hello! Nice to meet you
style: dark
sub: Names, countries and jobs — and the most important verb in English: be.

=== TODAY | By the end of this class, you can…
1) say your name, where you are from and what you do
2) use I am, you are, he is, she is
3) ask: What's your name? Where are you from?
4) introduce a friend

=== WARM-UP | Let's start
- Hello! What's your name?
- Where are you from?
- How do you say "hello" in your language?
> Hello! My name is Anna. I'm from Poland. I'm a teacher.

=== NEW WORDS · 1 OF 2 | Countries and nationalities
| Country | Nationality | Example
|---|
| Poland | Polish | I'm from Poland. I'm Polish.
| Ukraine | Ukrainian | Olena is from Ukraine. She's Ukrainian.
| Romania | Romanian | Andrei is Romanian.
| Germany | German | My boss is German.
| Spain | Spanish | Is she Spanish?
| the UK | British | He's from the UK. He's British.
| the USA | American | They are American.

=== NEW WORDS · 2 OF 2 | Jobs
| Job | Where? | Example
|---|
| a teacher | at a school | I'm a teacher.
| a doctor | in a hospital | She's a doctor.
| a manager | in an office | He's a manager.
| an engineer | in a factory or office | I'm an engineer.
| a student | at a university | Are you a student?
| an accountant | in an office | My sister is an accountant.
| a shop assistant | in a shop | He's a shop assistant.
> a + job: a teacher, a doctor · an + a, e, i, o, u: an engineer, an accountant

=== EXERCISE 1 | Countries and nationalities
? Choose the right word.
1. I'm from Poland. I'm [Poland/Polish]. = Polish
2. Olena is from [Ukraine/Ukrainian]. = Ukraine
3. Andrei is [Romania/Romanian]. = Romanian
4. Hans is from Germany. He's [German/Germany]. = German
5. They are from [the USA/American]. = the USA
6. Is Maria [Spain/Spanish]? = Spanish

=== GRAMMAR · THE VERB BE | I am, you are, he is
| + | − | ?
|---|
| I am (I'm) Polish. | I'm not German. | Am I late?
| You are (you're) a student. | You aren't a doctor. | Are you a student?
| He / She / It is (he's) a manager. | She isn't Spanish. | Is he a manager?
| We / They are (we're) from Ukraine. | They aren't British. | Are they from Ukraine?
> Short answers: Are you a teacher? — Yes, I am. / No, I'm not.

=== EXERCISE 2 | am, is or are?
? Choose am, is or are.
1. I [am/is/are] from Romania. = am
2. She [am/is/are] a doctor. = is
3. We [am/is/are] students. = are
4. [Am/Is/Are] you Polish? = Are
5. My name [am/is/are] Tom. = is
6. They [am/is/are] engineers. = are
7. He [am/is/are] not British. = is
8. Where [am/is/are] you from? = are

=== EXERCISE 3 | a or an?
? Write a or an.
1. She's ___ engineer. = an
2. I'm ___ teacher. = a
3. He's ___ accountant. = an
4. My brother is ___ doctor. = a
5. Are you ___ student? = a
6. Kasia is ___ office manager. = an

=== READING | First day at the language school
> Hi! My name is Olena. I'm 34 and I'm from Ukraine. I live in Kraków now. I'm an accountant.
> This is my teacher, Mark. He's from the UK. He's very friendly.
> This is my classmate, Andrei. He's Romanian. He's an engineer.
> And this is Paula. She's Spanish. She's a student at the university.
> We are all in the same English class. It's on Monday and Wednesday at six o'clock. Our classroom is small, but it's nice.

=== READING · QUESTIONS | True or false?
? Read the text. Is it true or false?
1. Olena is from Ukraine. [True/False] = True
2. Olena is a teacher. [True/False] = False
3. Mark is British. [True/False] = True
4. Andrei is Spanish. [True/False] = False
5. Paula is a student. [True/False] = True
6. The class is on Friday. [True/False] = False

=== EXERCISE 4 | Questions and answers
? Make the question. Write one word.
1. What's ___ name? — My name is Paula. = your
2. Where ___ you from? — I'm from Spain. = are
3. What ___ you do? — I'm an engineer. = do
4. ___ you Polish? — Yes, I am. = Are
5. How ___ are you? — I'm 34. = old
6. ___ he your teacher? — No, he isn't. = Is

=== USEFUL PHRASES | Hello and goodbye
| Phrase | When?
|---|
| Nice to meet you. | when you meet someone for the first time
| How are you? — I'm fine, thanks. And you? | when you meet a friend
| See you on Wednesday! | when you go
| Sorry, can you say that again? | when you don't understand
| How do you spell it? | for names and words

=== SPEAKING · ABOUT YOU | Nice to meet you
- What's your name? How do you spell it?
- Where are you from? Where do you live now?
- What do you do?
- Introduce a friend or a person in your family: This is… He's / She's…
- Your teacher says a famous name. Where is he or she from? What does he or she do?

=== WRAP-UP | You in 60 seconds
Say five sentences about you: your name, your country, your city, your job — and one more thing.
> Example: My name is Piotr. I'm from Poland. I live in Gdańsk. I'm a manager. I'm 40.`,
  shortTask: { instructions: "Write am, is, are, a or an.",
    questions: ["I ___ from Poland.", "She ___ a manager.", "They ___ Ukrainian.", "He's ___ engineer.", "___ you a student?", "My mother is ___ teacher.", "We ___ not British.", "Where ___ Andrei from?"],
    answers: ["am", "is", "are", "an", "Are", "a", "are", "is"] },
  longTask: { instructions: "Use I'm, he's, she's and three new words.", writing: "Write about you and two people you know (40–60 words): names, countries, cities and jobs. Example: My name is… I'm from… This is my friend… He's…", minWords: 40 },
  speakingTask: { questions: ["Introduce yourself: your name, your country, your city and your job.", "Talk about a friend or a person in your family. Who is he or she? Where is he or she from? What does he or she do?"] },
},
/* ---------------------------------------------------------------- 2 */
{
  title: "My family",
  topic: "Family · have got / has got · my, your, his, her",
  slidesText: `=== My family
style: dark
sub: Mothers, brothers, cousins — and how to talk about the people you love.

=== TODAY | By the end of this class, you can…
1) name the people in your family
2) say what you have got: I've got two sisters
3) use my, your, his, her, our, their
4) talk about a family photo

=== WARM-UP | Let's start
- Is your family big or small?
- Who do you live with?
- Have you got a photo of your family on your phone?

=== NEW WORDS · 1 OF 2 | The family
| Man | Woman | Both
|---|
| father (dad) | mother (mum) | parents
| son | daughter | children (one child)
| brother | sister | —
| husband | wife | —
| grandfather | grandmother | grandparents
| uncle | aunt | cousin

=== NEW WORDS · 2 OF 2 | More family words
| Word | Meaning | Example
|---|
| married | with a husband or wife | I'm married. My wife is Ola.
| single | not married | My brother is single.
| an only child | no brothers or sisters | I'm an only child.
| a twin | a brother or sister born on the same day | Marta and Ewa are twins.
| a pet | an animal at home | We've got a pet — a cat called Kiki.
| old / young | many years / not many years | My grandmother is old, but my nephew is very young.

=== EXERCISE 1 | Who is it?
- a) my mother's mother
- b) my father's brother
- c) my aunt's son or daughter
- d) my sister's son
- e) my mother's husband
- f) my brother's daughter
? Match the word with the meaning.
options: a b c d e f
1. my grandmother = a
2. my uncle = b
3. my cousin = c
4. my nephew = d
5. my father = e
6. my niece = f

=== GRAMMAR · HAVE GOT | I've got, she's got
| + | − | ?
|---|
| I / you / we / they have got (I've got) a sister. | I haven't got a brother. | Have you got children?
| He / she has got (she's got) two sons. | He hasn't got a car. | Has she got a dog?
> Short answers: Have you got a pet? — Yes, I have. / No, I haven't. · Has he got a sister? — Yes, he has. / No, he hasn't.

=== GRAMMAR · MY, YOUR, HIS… | Whose is it?
| I → my | you → your | he → his | she → her | we → our | they → their
|---|
| my brother | your mum | his wife | her husband | our children | their dog
> Anna's brother = her brother · Tom's sister = his sister. The 's means "of": Anna's car = the car of Anna.

=== EXERCISE 2 | have got or has got?
? Choose the right form.
1. I [have got/has got] two brothers. = have got
2. My sister [have got/has got] a baby. = has got
3. [Have/Has] you got a pet? = Have
4. We [haven't got/hasn't got] a car. = haven't got
5. [Have/Has] your father got a brother? = Has
6. They [have got/has got] three children. = have got

=== EXERCISE 3 | my, his, her, our, their
? Write the word.
1. I'm married. ___ wife is Ola. = My
2. Tom has got a sister. ___ name is Jane. = Her
3. Anna has got a husband. ___ name is Piotr. = His
4. We've got a dog. ___ dog is called Max. = Our
5. My parents live in Lviv. ___ flat is small. = Their
6. Hi Mark! Is this ___ son? = your

=== READING | Andrei's family photo
> This is a photo of my family. We are at my grandmother's house in Cluj, in Romania.
> The man with the glasses is my father, Mihai. He's 62. The woman next to him is my mother, Elena. She's a doctor.
> I've got one sister. Her name is Ioana. She's married and she's got two children — a boy and a girl. They're my nephew and niece. Her husband, Dan, isn't in the photo. He's at work!
> I'm not married, but I've got a girlfriend, Paula. She's Spanish.
> Oh, and the small dog is Bobo. He's our family pet. He's 12 — very old for a dog!

=== READING · QUESTIONS | True or false?
? Read the text. Is it true or false?
1. The photo is at Andrei's house. [True/False] = False
2. Andrei's mother is a doctor. [True/False] = True
3. Andrei has got two sisters. [True/False] = False
4. Ioana has got two children. [True/False] = True
5. Andrei is married. [True/False] = False
6. Bobo is a young dog. [True/False] = False

=== READING · YOUR ANSWERS | Answer the questions
? Answer in a short sentence. Then see the answer.
1. What's Andrei's father's name? = His name is Mihai.
2. Where is Dan? = He's at work.
3. Where is Andrei's girlfriend from? = She's from Spain. (She's Spanish.)
4. How old is Bobo? = He's 12.

=== SPEAKING · YOUR FAMILY | Tell me about your family
- Have you got brothers or sisters? What are their names?
- Have you got children? How old are they?
- Who is the oldest person in your family? Who is the youngest?
- Have you got a pet? What's its name?
- Show a family photo on your phone. Say three sentences about it.

=== WRAP-UP | Your family in 60 seconds
Talk about three people in your family. Use I've got / he's got / she's got and my, his, her.
> Example: I've got one brother. His name is Marek. He's got two children.`,
  shortTask: { instructions: "Write have, has, haven't, hasn't, my, his, her or their.",
    questions: ["I ___ got two sisters.", "Maria ___ got a son and a daughter.", "My parents ___ got a dog. They don't like animals.", "Tom is married. ___ wife is Irish.", "Ola has got a brother. ___ brother is a teacher.", "I live with ___ parents.", "My grandparents live in a small town. ___ house is very old.", "He ___ got a car. He goes to work by bus."],
    answers: ["have", "has", "haven't", "His", "Her", "my", "Their", "hasn't"] },
  longTask: { instructions: "Use have got / has got, my, his and her, and five family words.", writing: "Write about your family (50–70 words). Who is in your family? What are their names and jobs? Where do they live?", minWords: 50 },
  speakingTask: { questions: ["Describe a photo of your family. Who is in it?", "Tell me about one person in your family. What's his or her name, job and age?"] },
},
/* ---------------------------------------------------------------- 3 */
{
  title: "My day",
  topic: "Daily routines · telling the time · the present simple",
  slidesText: `=== My day
style: dark
sub: Getting up, going to work, having dinner — your day in English.

=== TODAY | By the end of this class, you can…
1) say the time
2) talk about your daily routine
3) use the present simple: I work, we start, they don't…
4) ask: What time do you get up?

=== WARM-UP | Let's start
- What time is it now?
- Are you a morning person or an evening person?
- What do you do first in the morning: coffee, phone or shower?

=== NEW WORDS · 1 OF 2 | What time is it?
| Time | We say
|---|
| 7:00 | seven o'clock
| 7:15 | quarter past seven
| 7:30 | half past seven
| 7:45 | quarter to eight
| 7:10 | ten past seven
| 7:50 | ten to eight
> In the morning (a.m.) · in the afternoon · in the evening (p.m.) · at night

=== NEW WORDS · 2 OF 2 | Daily routine
| Verb | Example
|---|
| get up | I get up at seven o'clock.
| have a shower | I have a shower in the morning.
| have breakfast | We have breakfast at half past seven.
| go to work | I go to work by tram.
| start / finish work | I start work at nine and finish at five.
| have lunch | I have lunch at one o'clock.
| get home | I get home at six.
| cook dinner | My husband cooks dinner.
| watch TV | We watch TV in the evening.
| go to bed | I go to bed at eleven.

=== EXERCISE 1 | What time is it?
? Choose the right time.
1. 8:30 is [half past eight/half past nine] = half past eight
2. 6:15 is [quarter to six/quarter past six] = quarter past six
3. 9:45 is [quarter to ten/quarter past nine] = quarter to ten
4. 11:00 is [eleven o'clock/one o'clock] = eleven o'clock
5. 4:50 is [ten to five/ten past four] = ten to five
6. 2:10 is [ten past two/ten to two] = ten past two

=== GRAMMAR · THE PRESENT SIMPLE | Things we do every day
| + | − | ?
|---|
| I / you / we / they work. | I don't (do not) work on Sunday. | Do you work in an office?
| I get up at seven. | We don't have breakfast. | What time do you get up?
> Short answers: Do you cook? — Yes, I do. / No, I don't.
> Time words: at seven o'clock · in the morning · on Monday · at the weekend · every day

=== EXERCISE 2 | My morning
- a) breakfast
- b) a shower
- c) up
- d) to work
- e) TV
- f) to bed
? Match the verb with the right word.
options: a b c d e f
1. get … = c
2. have a … (in the bathroom) = b
3. have … (in the kitchen) = a
4. go … (by bus) = d
5. watch … = e
6. go … (at 11 p.m.) = f

=== EXERCISE 3 | at, in or on?
? Choose the right word.
1. I get up [at/in/on] seven o'clock. = at
2. We have dinner [at/in/on] the evening. = in
3. I don't work [at/in/on] Sunday. = on
4. They go to the gym [at/in/on] the weekend. = at
5. I have lunch [at/in/on] one o'clock. = at
6. I read [at/in/on] the afternoon. = in

=== READING | A day in my life
> Hi, I'm Kasia. I'm a nurse in a hospital in Poznań. My day starts very early!
> I get up at half past five. I have a shower and a cup of coffee. I don't have breakfast at home. I go to work by bike — it's only ten minutes.
> I start work at quarter to seven. I have breakfast with my colleagues at nine o'clock. Lunch is at one.
> I finish work at three o'clock in the afternoon. Then I go to the shop and I get home at four. My husband and I cook dinner together at six.
> In the evening we watch TV or read. I go to bed at ten o'clock. My husband goes to bed at midnight — he's an evening person!

=== READING · QUESTIONS | True or false?
? Read the text. Is it true or false?
1. Kasia gets up at half past five. [True/False] = True
2. She has breakfast at home. [True/False] = False
3. She goes to work by bus. [True/False] = False
4. She finishes work at three o'clock. [True/False] = True
5. Kasia and her husband cook dinner together. [True/False] = True
6. Kasia goes to bed at midnight. [True/False] = False

=== EXERCISE 4 | Questions about your day
? Write the missing word.
1. What time ___ you get up? = do
2. ___ you have breakfast at home? = Do
3. I ___ work on Saturday. I stay at home. = don't
4. What time do you ___ work? — At nine. = start
5. Do you watch TV in the evening? — Yes, I ___. = do
6. Do you cook dinner? — No, I ___. = don't

=== SPEAKING · YOUR DAY | Ask and answer
- What time do you get up on Monday? And on Sunday?
- Do you have breakfast? What do you have?
- How do you go to work?
- What time do you start and finish work?
- What do you do in the evening?
- Find one thing you and your teacher both do every day.

=== WRAP-UP | Your perfect Sunday in 60 seconds
Talk about your perfect Sunday from morning to night. Use times.
> Example: I get up at ten o'clock. I have breakfast in bed…`,
  shortTask: { instructions: "Write at, in, on, do or don't.",
    questions: ["I get up ___ half past six.", "We don't work ___ Sunday.", "I watch TV ___ the evening.", "What time ___ you finish work?", "I ___ have breakfast. I only have coffee.", "They go to the cinema ___ the weekend.", "___ you go to work by car?", "I have lunch ___ one o'clock."],
    answers: ["at", "on", "in", "do", "don't", "at", "Do", "at"] },
  longTask: { instructions: "Use the present simple, times and six routine verbs.", writing: "Write about a normal working day (60–80 words), like Kasia's: what you do and what time you do it.", minWords: 60 },
  speakingTask: { questions: ["Describe your normal morning, from getting up to starting work.", "What do you do in the evening after work?"] },
},
/* ---------------------------------------------------------------- 4 */
{
  title: "Food and drink",
  topic: "Food and drink · ordering in a café · a, an, some · I'd like",
  slidesText: `=== Food and drink
style: dark
sub: What do you eat? What would you like? Ordering in a café in English.

=== TODAY | By the end of this class, you can…
1) name food and drink you like
2) use a, an and some
3) order in a café: I'd like a coffee, please
4) ask: Can I have the bill, please?

=== WARM-UP | Let's start
- What do you usually have for breakfast?
- Tea or coffee?
- What's your favourite food?

=== NEW WORDS · 1 OF 2 | Food and drink
words: bread · cheese · eggs · an apple · rice · chicken · fish · vegetables · soup · a sandwich · cake · water · juice · milk · tea · coffee
| Breakfast | Lunch | Dinner
|---|
| bread, eggs, cheese | soup, a sandwich | chicken, rice, vegetables
| coffee with milk | water | a glass of juice

=== NEW WORDS · 2 OF 2 | In a café
| Word or phrase | Meaning
|---|
| a menu | the list of food and drink
| a waiter / a waitress | the person who brings the food
| I'd like… (I would like) | a polite way to say "I want"
| Can I have…? | a polite question when you order
| the bill | the paper that says how much to pay
| delicious | very, very good to eat
| hungry / thirsty | you want to eat / you want to drink

=== EXERCISE 1 | Breakfast, lunch or drink?
? Find the drink.
1. Which is a drink? [juice/bread/cheese] = juice
2. Which is a drink? [rice/milk/soup] = milk
3. Which is a drink? [an apple/tea/an egg] = tea
4. Which is a drink? [water/chicken/cake] = water
5. Which is a drink? [fish/a sandwich/coffee] = coffee
6. Which is a drink? [vegetables/cheese/juice] = juice

=== GRAMMAR · A, AN, SOME | One thing or more?
| a / an + one thing | some + more things | some + things you can't count
|---|
| a sandwich, an apple, an egg | some apples, some eggs | some bread, some water, some rice
> Questions: Have you got any milk? — Yes, there's some in the fridge. · Negative: I haven't got any bread.
> I'd like a coffee, please. · Can I have some water, please?

=== EXERCISE 2 | a, an or some?
? Choose the right word.
1. I'd like [a/an/some] apple, please. = an
2. Can I have [a/an/some] water? = some
3. I have [a/an/some] egg for breakfast. = an
4. We need [a/an/some] bread. = some
5. She'd like [a/an/some] sandwich. = a
6. Can I have [a/an/some] vegetables with the fish? = some

=== READING | At the Green Café
> Waiter: Good morning! Are you ready to order?
> Olena: Yes. I'd like a cheese sandwich, please.
> Waiter: And to drink?
> Olena: Can I have a cup of tea with milk?
> Waiter: Of course. And for you, sir?
> Mark: Hmm… I'm very hungry. I'd like the chicken soup and some bread, please.
> Waiter: Anything to drink?
> Mark: Just some water, please. I'm thirsty!
> (Twenty minutes later)
> Mark: That was delicious! Can we have the bill, please?
> Waiter: Sure. That's twenty-four złoty, please.

=== READING · QUESTIONS | True or false?
? Read the text. Is it true or false?
1. Olena would like a cheese sandwich. [True/False] = True
2. Olena drinks coffee. [True/False] = False
3. Mark is not hungry. [True/False] = False
4. Mark has chicken soup and bread. [True/False] = True
5. Mark drinks juice. [True/False] = False
6. The bill is 24 złoty. [True/False] = True

=== EXERCISE 3 | In the café
? Write the missing word.
1. Are you ready to ___? = order
2. I'd ___ a coffee, please. = like
3. ___ I have some water, please? = Can
4. Can we have the ___, please? = bill
5. This cake is ___ — very, very good! = delicious
6. I'm ___. Can I have a glass of water? = thirsty

=== USEFUL PHRASES | Polite English in a café
| Phrase | 
|---|
| Excuse me! | to call the waiter
| Could I see the menu, please? | at the start
| What do you recommend? | when you don't know what to choose
| For here or to take away? | the waiter asks: eat in the café or at home?
| Can I pay by card? | at the end

=== SPEAKING · ROLE-PLAY | In a café
- You are the customer. Your teacher is the waiter.
- Customer: order food and a drink. Ask one question about the menu.
- Waiter: ask "Anything else?" and say the price.
- Then change roles.

=== SPEAKING · ABOUT YOU | Food and you
- What do you have for breakfast, lunch and dinner?
- What food do you not like?
- What's a typical food from your country?
- Do you cook? What do you cook?

=== WRAP-UP | Your favourite café in 60 seconds
Talk about your favourite café or restaurant. Where is it? What do you have there?`,
  shortTask: { instructions: "Write a, an, some or the right café word (like, Can, bill, order, menu).",
    questions: ["I'd like ___ orange juice, please.", "Can I have ___ bread, please?", "I'd ___ a cup of tea, please.", "___ I have the chicken, please?", "Can we have the ___, please? We want to pay.", "Are you ready to ___?", "Could I see the ___, please?", "I eat ___ apple every day."],
    answers: ["an", "some", "like", "Can", "bill", "order", "menu", "an"] },
  longTask: { instructions: "Use a, an and some, and eight food words.", writing: "Write about what you eat and drink on a normal day (50–70 words). What do you have for breakfast, lunch and dinner?", minWords: 50 },
  speakingTask: { questions: ["Order in a café: say what you would like to eat and drink, and ask for the bill.", "Talk about a typical food from your country. What's in it? When do you eat it?"] },
},
/* ---------------------------------------------------------------- 5 */
{
  title: "My home, my town",
  topic: "Rooms, furniture and places · there is / there are · in, on, next to",
  slidesText: `=== My home, my town
style: dark
sub: Where do you live? What's in your flat — and what's near it?

=== TODAY | By the end of this class, you can…
1) name rooms, furniture and places in a town
2) use there is and there are
3) say where things are: in, on, under, next to, opposite
4) describe your home and your street

=== WARM-UP | Let's start
- Do you live in a house or a flat?
- Do you live in a big city, a small town or a village?
- What's your favourite room at home?

=== NEW WORDS · 1 OF 2 | At home
| Room | What's in it?
|---|
| the kitchen | a fridge, a cooker, a table
| the living room | a sofa, a TV, an armchair
| the bedroom | a bed, a wardrobe, a lamp
| the bathroom | a shower, a bath, a mirror
| the balcony | plants, two chairs

=== NEW WORDS · 2 OF 2 | In town
| Place | What do you do there?
|---|
| a supermarket | buy food
| a bank | get money
| a pharmacy | buy medicine
| a post office | send letters and parcels
| a park | walk, run, relax
| a bus stop | wait for the bus
| a station | take a train
| a café | have a coffee

=== EXERCISE 1 | Where is it?
- a) the kitchen
- b) the bathroom
- c) the bedroom
- d) the living room
? Which room is it in? Choose the letter.
options: a b c d
1. a fridge = a
2. a shower = b
3. a sofa = d
4. a bed = c
5. a cooker = a
6. a wardrobe = c
7. a mirror = b
8. a TV = d

=== GRAMMAR · THERE IS / THERE ARE | What's in my flat?
| | one thing | more things
|---|
| + | There's (there is) a sofa. | There are two bedrooms.
| − | There isn't a garden. | There aren't any shops.
| ? | Is there a lift? — Yes, there is. | Are there any parks? — No, there aren't.

=== GRAMMAR · WHERE IS IT? | in, on, under, next to, opposite
| Word | Example
|---|
| in | The milk is in the fridge.
| on | The phone is on the table.
| under | The cat is under the bed.
| next to | The bank is next to the café.
| opposite | The park is opposite my flat.
| between | The pharmacy is between the bank and the post office.

=== EXERCISE 2 | there is or there are?
? Choose the right form.
1. [There is/There are] a big park near my flat. = There is
2. [There is/There are] three bedrooms. = There are
3. [There isn't/There aren't] a lift in my building. = There isn't
4. [Is there/Are there] a bank near here? = Is there
5. [Is there/Are there] any shops in your street? = Are there
6. [There isn't/There aren't] any chairs on the balcony. = There aren't

=== EXERCISE 3 | in, on, under, next to
? Write the word.
1. My keys are ___ my bag. = in
2. Your coffee is ___ the table. = on
3. The dog is sleeping ___ the table. = under
4. The café is ___ the bank. They're neighbours. = next to
5. The park is ___ my flat — I see it from my window. = opposite
6. The post office is ___ the pharmacy and the bank. = between

=== READING | My new flat
> Hi Mum!
> I'm in my new flat in Wrocław! It's small, but I love it. There are two rooms — a living room and a bedroom — and a small kitchen and bathroom. There isn't a bath, but there's a big shower.
> In the living room there's a sofa, a table and a TV. There's a balcony too, with plants and two chairs. The view is beautiful!
> My street is quiet. There's a supermarket next to my building and a nice café opposite. The bus stop is two minutes away. There aren't any parks near here, but the river is ten minutes on foot.
> Come and visit soon! Love, Ola

=== READING · QUESTIONS | True or false?
? Read the text. Is it true or false?
1. Ola's flat is big. [True/False] = False
2. There are two rooms and a kitchen. [True/False] = True
3. There's a bath in the bathroom. [True/False] = False
4. The supermarket is next to her building. [True/False] = True
5. There's a park near the flat. [True/False] = False
6. The bus stop is near. [True/False] = True

=== SPEAKING · YOUR HOME | Tell me about your home
- How many rooms are there in your flat or house?
- What's in your living room?
- Is there a balcony or a garden?
- What's near your home? Is there a supermarket? A park?
- What's your street like — quiet or busy?

=== SPEAKING · GAME | Find the difference
Your teacher describes a room. Draw it! Then describe your kitchen to your teacher. Your teacher draws it.

=== WRAP-UP | Your town in 60 seconds
Say what there is in your town. Use there is, there are and three places.
> Example: In my town there's a big park and there are a lot of cafés. There isn't a cinema.`,
  shortTask: { instructions: "Write is, are, isn't, aren't, in, on, under or next to.",
    questions: ["There ___ a supermarket in my street.", "There ___ two bathrooms in our house.", "There ___ any shops in my village. I go to the town.", "Is ___ a bank near here?", "The milk is ___ the fridge.", "The book is ___ the table.", "My cat sleeps ___ the bed.", "The pharmacy is ___ the post office."],
    answers: ["is", "are", "aren't", "there", "in", "on", "under", "next to"] },
  longTask: { instructions: "Use there is / there are, in / on / next to and eight new words.", writing: "Write an email to a friend about your home and your street (60–80 words), like Ola's email.", minWords: 60 },
  speakingTask: { questions: ["Describe your flat or house. How many rooms are there? What's in them?", "What's near your home? Talk about three places."] },
},
/* ---------------------------------------------------------------- 6 */
{
  title: "Shopping",
  topic: "Shops, clothes, numbers and prices · How much…? · this, that, these, those",
  slidesText: `=== Shopping
style: dark
sub: How much is it? Can I try it on? Numbers, prices and clothes.

=== TODAY | By the end of this class, you can…
1) say numbers and prices
2) ask: How much is this? How much are these?
3) use this, that, these and those
4) buy clothes in a shop

=== WARM-UP | Let's start
- Do you like shopping?
- Do you buy clothes in shops or online?
- What's the last thing you bought?

=== NEW WORDS · 1 OF 2 | Numbers and prices
| Number | We say
|---|
| 13 / 30 | thirteen / thirty
| 15 / 50 | fifteen / fifty
| 99 | ninety-nine
| 120 | a hundred and twenty
| 1,500 | one thousand five hundred
| €4.50 | four euros fifty
| £12.99 | twelve pounds ninety-nine
| 35 zł | thirty-five złoty

=== NEW WORDS · 2 OF 2 | Clothes
words: a shirt · a T-shirt · a dress · a skirt · a jacket · a coat · a jumper · jeans · trousers · shoes · trainers · a bag
| Phrase | Meaning
|---|
| Can I try it on? | Can I put it on to see if it's good?
| It's too big / too small. | It isn't the right size.
| What size are you? | small, medium, large / 38, 40…
| cheap / expensive | not much money / a lot of money

=== EXERCISE 1 | Numbers
? Choose the right number.
1. thirteen [13/30] = 13
2. fifty [15/50] = 50
3. eighty-eight [88/68] = 88
4. a hundred and twelve [120/112] = 112
5. nineteen [19/90] = 19
6. two thousand [2,000/200] = 2,000

=== GRAMMAR · THIS, THAT, THESE, THOSE | Near or far?
| | near me | far from me
|---|
| one thing | this jacket | that jacket
| more things | these shoes | those shoes
> How much is this jacket? — It's 200 złoty. · How much are these shoes? — They're 150 złoty.
> Jeans and trousers are always plural: These jeans are nice. How much are they?

=== EXERCISE 2 | is or are? this or these?
? Choose the right word.
1. How much [is/are] this T-shirt? = is
2. How much [is/are] these trainers? = are
3. [This/These] jeans are too big. = These
4. I like [that/those] dress over there. = that
5. [This/These] bag is very expensive. = This
6. Are [that/those] shoes on sale? = those

=== READING | At the shop
> Shop assistant: Hello! Can I help you?
> Andrei: Yes, please. How much is this jacket?
> Shop assistant: It's two hundred and forty złoty.
> Andrei: Hmm, that's expensive. And how much are those jackets over there?
> Shop assistant: Those are on sale. They're a hundred and twenty złoty.
> Andrei: Great. Can I try the blue one on?
> Shop assistant: Of course. What size are you?
> Andrei: Large, I think.
> (Five minutes later)
> Andrei: It's too small. Have you got it in extra large?
> Shop assistant: Yes, here you are.
> Andrei: Perfect! I'll take it. Can I pay by card?
> Shop assistant: Yes, of course.

=== READING · QUESTIONS | True or false?
? Read the text. Is it true or false?
1. The first jacket is 240 złoty. [True/False] = True
2. Andrei thinks it's cheap. [True/False] = False
3. The jackets on sale are 120 złoty. [True/False] = True
4. Andrei tries on a black jacket. [True/False] = False
5. Size large is too small. [True/False] = True
6. Andrei pays by card. [True/False] = True

=== EXERCISE 3 | In a clothes shop
? Write the missing word.
1. Can I ___ you? = help
2. How ___ is this coat? = much
3. Can I try it ___? = on
4. What ___ are you? — Medium. = size
5. It's too small. Have you got it in a bigger size? — Yes, here you ___. = are
6. Can I pay by ___? — Yes, of course. = card

=== USEFUL PHRASES | In a shop
| Phrase | Meaning
|---|
| I'm just looking, thanks. | I don't need help now.
| Where are the fitting rooms? | Where can I try clothes on?
| I'll take it. | I want to buy it.
| Have you got this in blue? | the same thing, another colour
| Can I have a bag, please? | for your shopping

=== SPEAKING · ROLE-PLAY | Buying clothes
- Your teacher is a shop assistant. The prices are on the board.
- You: buy a jacket and a pair of shoes. Ask the price and try them on. One thing is too big!
- Then change roles.

=== SPEAKING · ABOUT YOU | Shopping and you
- Where do you buy clothes?
- What's your favourite shop? Why?
- What's expensive in your country? What's cheap?
- What are you wearing today? How much was it?

=== WRAP-UP | Your shopping list in 60 seconds
You have 500 złoty. What do you buy? Say what and how much.`,
  shortTask: { instructions: "Write is, are, this, these, much, try or size.",
    questions: ["How much ___ these jeans?", "How much ___ this bag?", "I like ___ shoes. Can I try them on?", "How ___ is that coat?", "Can I ___ on this dress?", "What ___ are you? — Medium.", "___ T-shirt is too small. Have you got a large?", "Those trainers ___ very expensive."],
    answers: ["are", "is", "these", "much", "try", "size", "This", "are"] },
  longTask: { instructions: "Use this / these, prices and six clothes words.", writing: "Write a short dialogue in a clothes shop (60–80 words) between you and a shop assistant. Ask about prices, sizes and paying.", minWords: 60 },
  speakingTask: { questions: ["Buy a jacket in a shop: ask the price, ask to try it on and say how you want to pay.", "What clothes do you like wearing? Where do you buy them?"] },
},
/* ---------------------------------------------------------------- 7 */
{
  title: "Free time",
  topic: "Hobbies and sports · like, love, hate + -ing · he / she + -s · how often",
  slidesText: `=== Free time
style: dark
sub: What do you like doing at the weekend? Hobbies, sports and how often you do them.

=== TODAY | By the end of this class, you can…
1) talk about hobbies and sports
2) use like, love, don't like, hate + -ing
3) use he / she + -s: she plays, he watches
4) say how often: always, usually, sometimes, never

=== WARM-UP | Let's start
- What do you do at the weekend?
- Do you like sport? Which sports?
- What's your hobby?

=== NEW WORDS · 1 OF 2 | Hobbies and sports
| play | go | do
|---|
| play football | go swimming | do yoga
| play tennis | go running | do exercise
| play the guitar | go shopping | do the gardening
| play computer games | go to the cinema | do puzzles
> Other hobbies: read books · cook · dance · take photos · listen to music · meet friends

=== NEW WORDS · 2 OF 2 | How often?
| Word | % | Example
|---|
| always | 100% | I always go swimming on Saturday.
| usually | 80% | I usually meet friends on Friday.
| often | 60% | We often go to the cinema.
| sometimes | 40% | I sometimes play computer games.
| hardly ever | 10% | He hardly ever cooks.
| never | 0% | I never go running!
> I always play… · She is always busy. (after am / is / are)

=== EXERCISE 1 | play, go or do?
? Choose the right verb.
1. I [play/go/do] tennis on Monday. = play
2. We [play/go/do] swimming at the weekend. = go
3. I [play/go/do] yoga every morning. = do
4. They [play/go/do] the guitar. = play
5. I [play/go/do] running in the park. = go
6. Do you [play/go/do] computer games? = play

=== GRAMMAR · LIKE + -ING | I love swimming
| 😍 | 🙂 | 😐 | 🙁 | 😡
|---|
| I love cooking. | I like reading. | I don't mind shopping. | I don't like running. | I hate ironing.
> like + -ing: swim → swimming · dance → dancing · read → reading

=== GRAMMAR · HE / SHE + -S | She plays, he watches
| I / you / we / they | he / she / it
|---|
| I play tennis. | She plays tennis.
| They watch films. | He watches films.
| We go to the gym. | She goes to the gym.
| I don't like football. | He doesn't like football.
| Do you like jazz? | Does she like jazz?
> -s: plays, reads · -es: watches, goes, does · y → -ies: studies

=== EXERCISE 2 | The -s rule
? Choose the right form.
1. My brother [play/plays] football. = plays
2. They [watch/watches] TV every evening. = watch
3. She [go/goes] to the gym on Tuesday. = goes
4. He [don't/doesn't] like cooking. = doesn't
5. [Do/Does] your sister like dancing? = Does
6. We [read/reads] books on holiday. = read

=== READING | Two friends, two weekends
> Tomasz and Marek are friends, but their weekends are very different.
> Tomasz loves sport. On Saturday he always gets up at seven and goes running in the park. In the afternoon he plays tennis with his brother. He hardly ever watches TV — he thinks it's boring.
> Marek doesn't like sport at all. He usually gets up at eleven! He loves cooking, so on Saturday he often goes to the market and makes a big lunch for his family. In the evening he plays the guitar or reads a book. He sometimes goes to the cinema with his girlfriend.
> On Sunday they meet for coffee. Tomasz talks about his tennis. Marek talks about his food. They're very happy!

=== READING · QUESTIONS | True or false?
? Read the text. Is it true or false?
1. Tomasz loves sport. [True/False] = True
2. Tomasz often watches TV. [True/False] = False
3. Marek gets up early on Saturday. [True/False] = False
4. Marek loves cooking. [True/False] = True
5. Marek plays the guitar. [True/False] = True
6. They meet on Saturday evening. [True/False] = False

=== EXERCISE 3 | About Tomasz and Marek
? Write one word.
1. Tomasz ___ running in the park on Saturday. = goes
2. Tomasz ___ watches TV. (10%) = hardly ever
3. Marek ___ like sport. = doesn't
4. Marek loves ___. (cook) = cooking
5. Marek ___ goes to the cinema. (40%) = sometimes
6. ___ Tomasz play tennis? — Yes, he does. = Does

=== SPEAKING · SURVEY | Find out if your teacher…
- …loves cooking. (Do you love cooking?)
- …never goes running.
- …plays an instrument.
- …goes to the cinema every month.
- …hates shopping.
- Then answer the same questions about you. Tell your teacher about a friend: Anna loves cooking. Piotr never goes running.

=== SPEAKING · ABOUT YOU | Your free time
- What do you usually do on Saturday?
- What do you love doing? What do you hate doing?
- What does your best friend do in his or her free time?

=== WRAP-UP | Your weekend in 60 seconds
Talk about your perfect weekend. Use love, like, always and sometimes.`,
  shortTask: { instructions: "Write the right form of the verb in brackets, or does / doesn't.",
    questions: ["My sister ___ tennis on Fridays. (play)", "He ___ to the gym every day. (go)", "I love ___. (swim)", "We don't like ___ TV. (watch)", "She ___ like football. She thinks it's boring.", "___ your brother play the guitar?", "My dad ___ films every evening. (watch)", "I hate ___ in the morning. (run)"],
    answers: ["plays", "goes", "swimming", "watching", "doesn't", "Does", "watches", "running"] },
  longTask: { instructions: "Use like / love / hate + -ing and four how-often words.", writing: "Write about your free time and the free time of a friend or a person in your family (60–80 words). What do you both do? How often?", minWords: 60 },
  speakingTask: { questions: ["What do you love doing in your free time? How often do you do it?", "Talk about a friend's hobbies. What does he or she do at the weekend?"] },
},
/* ---------------------------------------------------------------- 8 */
{
  title: "At work",
  topic: "Jobs and the workplace · do / does questions · can and can't",
  slidesText: `=== At work
style: dark
sub: What do you do? Where do you work? What can you do?

=== TODAY | By the end of this class, you can…
1) talk about your job and your company
2) ask questions with do and does
3) say what you can and can't do
4) answer simple questions in a job interview

=== WARM-UP | Let's start
- What do you do?
- Do you work in an office, at home or in another place?
- Do you like your job? Why?

=== NEW WORDS · 1 OF 2 | At work
| Word | Example
|---|
| a company | I work for a big IT company.
| a colleague | My colleagues are very nice.
| a boss | My boss is from Germany.
| a meeting | We have a meeting every Monday.
| a customer / a client | I talk to customers on the phone.
| an email | I write a lot of emails.
| a computer | I work on a computer all day.
| a salary | money you get every month for your work

=== NEW WORDS · 2 OF 2 | Work verbs
| Verb | Example
|---|
| work for / work in | I work for a bank. I work in marketing.
| answer the phone | A receptionist answers the phone.
| help | I help customers.
| make | Our company makes cars.
| sell | We sell software.
| travel | I travel to Berlin every month.
| use | I use English at work.

=== EXERCISE 1 | Jobs
- a) a receptionist
- b) a driver
- c) a chef
- d) a nurse
- e) a programmer
- f) a sales manager
? Who is it? Choose the letter.
options: a b c d e f
1. I cook food in a restaurant. = c
2. I write computer programs. = e
3. I answer the phone and say hello to visitors. = a
4. I help doctors in a hospital. = d
5. I drive a lorry. = b
6. I sell our products to big companies. = f

=== GRAMMAR · QUESTIONS WITH DO / DOES | What do you do?
| | Question | Answer
|---|
| you | What do you do? | I'm an engineer.
| you | Where do you work? | I work for Orange.
| he / she | What does she do? | She's a nurse.
| he / she | Does he travel for work? | Yes, he does. / No, he doesn't.
> In questions with does the verb has no -s: Does she work? (not: Does she works?)

=== GRAMMAR · CAN / CAN'T | What can you do?
| + | − | ?
|---|
| I can speak English. | I can't drive. | Can you use Excel?
| She can cook very well. | He can't swim. | Can they come to the meeting?
> Can is the same for all people: I can, she can, they can. No -s! · Short answers: Yes, I can. / No, I can't.

=== EXERCISE 2 | do or does? can or can't?
? Choose the right word.
1. Where [do/does] you work? = do
2. What [do/does] your wife do? = does
3. [Do/Does] he use English at work? = Does
4. I [can/can't] speak Spanish. I only know "hola"! = can't
5. She's a chef. She [can/can't] cook very well. = can
6. [Can/Does] you use Excel? = Can

=== READING | A job interview
> Manager: Good morning, Ms Bondarenko. Please sit down.
> Olena: Thank you.
> Manager: So, where do you work now?
> Olena: I work for a small company in Kraków. I'm an accountant.
> Manager: What do you do every day?
> Olena: I prepare reports and I answer emails from clients. I also help my boss in meetings.
> Manager: Do you use English at work?
> Olena: Yes, I do. Our clients are from Germany and the UK.
> Manager: Can you speak German?
> Olena: No, I can't. But I can speak Ukrainian, Polish, Russian and English.
> Manager: Wonderful. And can you use Excel?
> Olena: Yes, I can. I use it every day.

=== READING · QUESTIONS | True or false?
? Read the text. Is it true or false?
1. Olena works for a big company. [True/False] = False
2. She's an accountant. [True/False] = True
3. She writes emails to clients. [True/False] = True
4. She doesn't use English at work. [True/False] = False
5. She can speak German. [True/False] = False
6. She can use Excel. [True/False] = True

=== EXERCISE 3 | Interview questions
? Write one word.
1. Where ___ you work? = do
2. What ___ your company make? = does
3. ___ you speak English? — Yes, I can. = Can
4. ___ she travel for work? — No, she doesn't. = Does
5. I'm sorry, I ___ come to the meeting. I'm at the doctor's. = can't
6. My colleague ___ six languages! = speaks / can speak

=== SPEAKING · ROLE-PLAY | A job interview
- Your teacher is the manager and asks five questions: Where do you work? What do you do? Can you…?
- You: answer about your real job — or a dream job!
- Then change roles.

=== SPEAKING · ABOUT YOU | Your work
- What does your company do?
- What do you do every day at work?
- How many colleagues have you got?
- Can you work from home?
- What can you do very well? What can't you do?

=== WRAP-UP | Your job in 60 seconds
Talk about your job: where you work, what you do every day and one thing you can do well.`,
  shortTask: { instructions: "Write do, does, can, can't, doesn't or the right form of the verb.",
    questions: ["What ___ you do?", "Where ___ your husband work?", "She ___ for a bank. (work)", "___ you use a computer at work?", "I ___ drive, so I go to work by bus.", "He ___ like meetings. He thinks they're boring.", "___ you speak German? — Yes, a little.", "Our company ___ software. (sell)"],
    answers: ["do", "does", "works", "Do", "can't", "doesn't", "Can", "sells"] },
  longTask: { instructions: "Use the present simple, can / can't and six work words.", writing: "Write about your job or a dream job (60–80 words): your company, your colleagues, what you do every day and what you can do.", minWords: 60 },
  speakingTask: { questions: ["Tell me about your job. Where do you work and what do you do every day?", "What can you do well? What can't you do? Talk about three things."] },
},
/* ---------------------------------------------------------------- 9 */
{
  title: "Getting around",
  topic: "Transport and directions · imperatives · How do you get to work?",
  slidesText: `=== Getting around
style: dark
sub: Buses, trams and trains — and how to ask the way in a new city.

=== TODAY | By the end of this class, you can…
1) talk about transport: by bus, by car, on foot
2) say how you get to work and how long it takes
3) ask for and give directions
4) understand simple instructions: turn left, go straight on

=== WARM-UP | Let's start
- How do you get to work or school?
- How long does it take?
- Do you like driving?

=== NEW WORDS · 1 OF 2 | Transport
| How? | Example
|---|
| by car | I go to work by car.
| by bus / by tram | She goes to school by tram.
| by train | We travel to Warsaw by train.
| by bike | He goes everywhere by bike.
| by taxi | Let's go by taxi — it's late.
| on foot (= walk) | I walk to work. I go on foot.
> It takes twenty minutes. · How long does it take? · a ticket · a stop · a station · the traffic

=== NEW WORDS · 2 OF 2 | Directions
| Phrase | Meaning
|---|
| Go straight on. | don't turn
| Turn left. / Turn right. | ⬅ / ➡
| Take the first street on the left. | the first street, on the left side
| It's on the corner. | where two streets meet
| at the traffic lights | 🚦
| Cross the road. | go to the other side
| It's near / far. | a short / long way

=== EXERCISE 1 | How do they go?
? Choose the right word.
1. I go to work [by/on] bus. = by
2. She walks to school. She goes [by/on] foot. = on
3. It's late. Let's take a [taxi/foot]. = taxi
4. We travel to Berlin [by/on] train. = by
5. How long does it [take/go]? = take
6. I always buy a [ticket/traffic] on my phone. = ticket

=== GRAMMAR · INSTRUCTIONS | Turn left! Don't turn right!
| Do it | Don't do it
|---|
| Turn left at the traffic lights. | Don't turn right.
| Go straight on. | Don't cross here.
| Take the number 4 tram. | Don't take the bus — it's slow.
> Instructions have no "you": Turn left. (not: You turn left.)
> Asking the way: Excuse me, where's the station? · How do I get to the museum? · Is there a pharmacy near here?

=== EXERCISE 2 | Directions
? Choose the right word.
1. [Go/Goes] straight on. = Go
2. Turn [left/leave] at the traffic lights. = left
3. Take the second street [on/in] the right. = on
4. The bank is [on/at] the corner. = on
5. [Don't/Not] cross here. It's dangerous. = Don't
6. Excuse me, how do I [get/go] to the station? = get

=== READING | How do you get to work?
> We asked three people in Gdańsk: How do you get to work?
> Ewa, 29, designer: "I go by bike. It takes fifteen minutes. In winter, I take the tram. I never drive — the traffic is terrible!"
> Mykola, 41, engineer: "I drive to work. My factory is outside the city, and there aren't any buses. It takes forty minutes. I listen to English podcasts in the car!"
> Agnieszka, 52, teacher: "I walk to work. My school is very near — only ten minutes on foot. I love walking. It's my exercise every day."

=== READING · QUESTIONS | Who is it?
- a) Ewa
- b) Mykola
- c) Agnieszka
? Ewa, Mykola or Agnieszka? Choose the letter.
options: a b c
1. This person walks to work. = c
2. This person goes by bike. = a
3. This person listens to podcasts. = b
4. There aren't any buses to this person's work. = b
5. This person takes the tram in winter. = a
6. This person's journey is the longest. = b

=== EXERCISE 3 | Asking the way
? Write the missing word.
1. Excuse me, ___ is the station? = where
2. ___ straight on and turn left. = Go
3. Is it ___? — No, it's only five minutes on foot. = far
4. How ___ does it take? — About twenty minutes. = long
5. Turn right ___ the traffic lights. = at
6. The museum is ___ the corner, next to the café. = on

=== SPEAKING · MAP GAME | Where is it?
Look at a map of your town on your phone. Your teacher chooses a place. Give directions from this building. Your teacher says where they are.

=== SPEAKING · ABOUT YOU | Transport and you
- How do you get to work? How long does it take?
- Is the public transport good in your city?
- What's the best way to travel in your country: car, train or bus?
- Have you got a car or a bike?

=== WRAP-UP | Your journey in 60 seconds
Describe your journey from home to work or school: how, how long and one thing you see on the way.`,
  shortTask: { instructions: "Write by, on, at, take, Turn, long or far.",
    questions: ["I go to work ___ tram.", "She doesn't drive. She goes ___ foot.", "Turn left ___ the traffic lights.", "How ___ does it take? — Half an hour.", "Is the station ___? — No, it's very near.", "___ right at the bank.", "It's late. Let's ___ a taxi.", "The café is ___ the corner."],
    answers: ["by", "on", "at", "long", "far", "Turn", "take", "on"] },
  longTask: { instructions: "Use by / on foot, It takes… and five direction phrases.", writing: "A friend is visiting you. Write a message (60–80 words): how to get from the station to your home.", minWords: 60 },
  speakingTask: { questions: ["How do you get to work or school? How long does it take?", "Give directions from your home to your favourite café or shop."] },
},
/* ---------------------------------------------------------------- 10 */
{
  title: "Weather and clothes",
  topic: "Weather, seasons and clothes · the present continuous",
  slidesText: `=== Weather and clothes
style: dark
sub: It's raining, it's cold, I'm wearing my big coat. What's happening now?

=== TODAY | By the end of this class, you can…
1) talk about the weather and the seasons
2) say what people are wearing
3) use the present continuous: I'm wearing, it's raining
4) know the difference: I work (every day) or I'm working (now)

=== WARM-UP | Let's start
- What's the weather like today?
- What's your favourite season? Why?
- What are you wearing today?

=== NEW WORDS · 1 OF 2 | The weather
| Word | Example
|---|
| sunny / the sun | It's sunny today. 🌞
| rainy / it's raining | Take an umbrella — it's raining. 🌧
| cloudy | It's cloudy, but it isn't raining. ☁
| windy | It's very windy by the sea. 💨
| snowy / it's snowing | Look! It's snowing! ❄
| hot / warm / cold | It's 30 degrees — very hot!
> spring · summer · autumn · winter

=== NEW WORDS · 2 OF 2 | Clothes for the weather
| Word | Example
|---|
| a scarf | I always wear a scarf in winter.
| a hat | It's sunny. Wear a hat!
| gloves | My hands are cold. Where are my gloves?
| boots | I wear boots in the snow.
| shorts | In summer I wear shorts.
| sunglasses | It's sunny. I need my sunglasses.
| an umbrella | It's raining. Take an umbrella.
| a raincoat | a coat for the rain

=== EXERCISE 1 | What do you need?
? Choose the right thing.
1. It's raining. Take [an umbrella/sunglasses]. = an umbrella
2. It's very cold. Wear [gloves/shorts]. = gloves
3. It's sunny and hot. Wear [a hat/boots]. = a hat
4. It's snowing. Wear [boots/sandals]. = boots
5. It's windy and cold. Wear [a scarf/a T-shirt]. = a scarf
6. In summer I wear [shorts/a coat]. = shorts

=== GRAMMAR · THE PRESENT CONTINUOUS | What's happening now?
| + | − | ?
|---|
| I'm (am) wearing a coat. | I'm not wearing a hat. | Am I talking too fast?
| He's / She's / It's (is) raining. | It isn't snowing. | Is it raining?
| We're / They're (are) waiting. | They aren't working today. | What are you doing?
> -ing: wear → wearing · make → making · sit → sitting · swim → swimming

=== GRAMMAR · EVERY DAY OR NOW? | I work or I'm working?
| Every day (present simple) | Now (present continuous)
|---|
| I usually wear jeans to work. | Today I'm wearing a suit.
| It often rains in November. | Look! It's raining.
| She works in an office. | She isn't working today — she's at home.
> Now words: now · today · at the moment · Look! · Listen!

=== EXERCISE 2 | Every day or now?
? Choose the right form.
1. Look! It [snows/is snowing]. = is snowing
2. I usually [wear/am wearing] jeans. = wear
3. Today she [wears/is wearing] a dress. = is wearing
4. It often [rains/is raining] in autumn. = rains
5. Shh! The baby [sleeps/is sleeping]. = is sleeping
6. What [do you do/are you doing] now? = are you doing

=== READING | A message from London
> Hi Kasia!
> I'm writing this in a café in London. It's eleven o'clock in the morning and it's raining — of course! I'm wearing my raincoat and my new boots, and I'm drinking a big cup of tea.
> The weather here is crazy. In the morning it was sunny, and now it's cold and windy. People here always carry an umbrella.
> My friend Lisa is sitting next to me. She's reading a guidebook. We're planning our afternoon: maybe a museum, because it's dry inside!
> What's the weather like in Kraków? Is it snowing?
> Love, Marta

=== READING · QUESTIONS | True or false?
? Read the text. Is it true or false?
1. Marta is writing in a hotel. [True/False] = False
2. It's raining in London now. [True/False] = True
3. Marta is drinking coffee. [True/False] = False
4. Lisa is reading a guidebook. [True/False] = True
5. They're planning to go to the park. [True/False] = False
6. Marta is wearing boots. [True/False] = True

=== EXERCISE 3 | What are they doing?
? Write the verb in the present continuous (am / is / are + -ing).
1. Marta ___ a message. (write) = is writing
2. It ___ in London. (rain) = is raining
3. They ___ in a café. (sit) = are sitting
4. I ___ a scarf today. (wear) = am wearing / 'm wearing
5. We ___ our afternoon. (plan) = are planning / 're planning
6. Lisa ___ a book. (read) = is reading

=== SPEAKING · DESCRIBE | What are they wearing?
- Look at your teacher, or at people in a photo. What's he wearing? What's she wearing?
- Your teacher shows a photo of a street. What's the weather like? What are people doing?
- Guess the person: your teacher shows a photo of a group of people. Describe what someone is wearing. Your teacher guesses who it is.

=== SPEAKING · ABOUT YOU | Weather and you
- What's the weather like in your country in winter? And in summer?
- What do you usually wear to work?
- What are you doing this week that's different?

=== WRAP-UP | A message in 60 seconds
Tell a friend in another country about now: where you are, the weather, what you're wearing and what you're doing.`,
  shortTask: { instructions: "Write the present continuous (am / is / are + -ing) or the present simple.",
    questions: ["Look! It ___. (snow)", "I ___ a coat today because it's cold. (wear)", "In summer it usually ___ hot in Spain. (be)", "My sister ___ at the moment. She's on holiday. (not work)", "What ___ you doing now?", "We often ___ jeans to work. (wear)", "Listen! The children ___. (sing)", "It ___ a lot in November. (rain)"],
    answers: ["is snowing / 's snowing", "am wearing / 'm wearing", "is", "isn't working / is not working", "are", "wear", "are singing", "rains"] },
  longTask: { instructions: "Use the present continuous, weather words and clothes words.", writing: "Write a message to a friend, like Marta's (60–80 words): where are you, what's the weather like, what are you wearing and doing?", minWords: 60 },
  speakingTask: { questions: ["What's the weather like today? What are you wearing?", "Talk about your favourite season. What's the weather like and what do you do?"] },
},
/* ---------------------------------------------------------------- 11 */
{
  title: "Last weekend",
  topic: "Talking about the past · was / were · the past simple",
  slidesText: `=== Last weekend
style: dark
sub: Where were you? What did you do? Your first steps into the past.

=== TODAY | By the end of this class, you can…
1) use was and were
2) use the past simple: worked, played, went, had
3) ask: What did you do at the weekend?
4) tell a short story about your weekend

=== WARM-UP | Let's start
- Was your weekend good?
- Where were you on Saturday evening?
- What day was yesterday?

=== NEW WORDS · 1 OF 2 | Past time words
| Word | Example
|---|
| yesterday | I was at home yesterday.
| last night | I watched a film last night.
| last weekend | Last weekend we visited my parents.
| last week / last month / last year | I started this course last month.
| two days ago | I bought this phone two days ago.
| on Saturday | On Saturday I played football.

=== NEW WORDS · 2 OF 2 | Irregular verbs
| Now | Past | Example
|---|
| go | went | We went to the cinema.
| have | had | I had pizza for dinner.
| see | saw | I saw my friends.
| eat | ate | We ate in a restaurant.
| get up | got up | I got up at ten.
| buy | bought | She bought new shoes.
| make | made | He made a cake.
| do | did | What did you do?
> Regular verbs + -ed: work → worked · play → played · visit → visited · stay → stayed

=== GRAMMAR · WAS / WERE | Where were you?
| + | − | ?
|---|
| I / he / she / it was at home. | I wasn't (was not) at work. | Was it good?
| you / we / they were in Gdańsk. | They weren't (were not) tired. | Where were you?
> Short answers: Was it nice? — Yes, it was. / No, it wasn't.

=== EXERCISE 1 | was or were?
? Choose was or were.
1. I [was/were] at home on Sunday. = was
2. We [was/were] in the mountains. = were
3. The film [was/were] very good. = was
4. [Was/Were] you at work yesterday? = Were
5. My parents [wasn't/weren't] at home. = weren't
6. It [wasn't/weren't] cold last weekend. = wasn't

=== GRAMMAR · THE PAST SIMPLE | What did you do?
| + | − | ?
|---|
| I worked / I went. | I didn't work. / I didn't go. | Did you work?
| She played tennis. | She didn't play. | Did she play?
| They had lunch. | They didn't have lunch. | What did they have?
> After didn't and did, the verb is NOT in the past: I didn't go (not: didn't went). · Did you see…? (not: Did you saw…?)

=== EXERCISE 2 | Past forms
- a) went
- b) had
- c) saw
- d) bought
- e) ate
- f) made
? What's the past? Choose the letter.
options: a b c d e f
1. go = a
2. buy = d
3. see = c
4. have = b
5. eat = e
6. make = f

=== READING | Andrei's weekend
> Last weekend was great! On Friday evening I was very tired, so I stayed at home and watched a film. I went to bed early.
> On Saturday I got up at nine and played tennis with my friend Tomasz. He won, of course! In the afternoon I went to the city centre and bought a present for my sister — it was her birthday on Sunday.
> On Sunday my family had lunch at my sister's flat. She made a big cake. We ate too much! In the evening I didn't do anything. I was on the sofa with a book.
> Today is Monday and I'm at work again. I'm tired again too!

=== READING · QUESTIONS | True or false?
? Read the text. Is it true or false?
1. On Friday Andrei went out with friends. [True/False] = False
2. He played tennis on Saturday. [True/False] = True
3. Andrei won the tennis. [True/False] = False
4. He bought a present for his sister. [True/False] = True
5. His mother made a cake. [True/False] = False
6. On Sunday evening he read a book. [True/False] = True

=== EXERCISE 3 | Questions about Andrei
? Write one word.
1. What ___ Andrei do on Friday? — He watched a film. = did
2. Did he go to bed late? — No, he ___. = didn't
3. Who ___ he play tennis with? — Tomasz. = did
4. ___ his sister's birthday on Sunday? — Yes, it was. = Was
5. Where ___ they have lunch? — At his sister's flat. = did
6. ___ they eat a lot? — Yes, they did! = Did

=== SPEAKING · ABOUT YOU | Your last weekend
- Where were you on Saturday?
- What did you do on Saturday morning? And in the evening?
- Did you see your friends or family?
- What did you eat?
- Was it a good weekend? Why?

=== SPEAKING · GAME | Two true, one false
Say three sentences about last week: two are true and one is false. Your teacher asks questions with Did you…? and guesses the false one. Then swap.

=== WRAP-UP | Your weekend in 60 seconds
Tell the story of your last weekend: Friday, Saturday and Sunday. Use was / were and five past verbs.`,
  shortTask: { instructions: "Write was, were, did, didn't or the past form of the verb in brackets.",
    questions: ["I ___ at home yesterday evening.", "We ___ to the cinema last night. (go)", "My friends ___ tired after the party.", "She ___ a new phone two days ago. (buy)", "What ___ you do at the weekend?", "I ___ see the film. Was it good?", "They ___ pizza for dinner. (have)", "I ___ my parents on Sunday. (visit)"],
    answers: ["was", "went", "were", "bought", "did", "didn't", "had", "visited"] },
  longTask: { instructions: "Use was / were, six past verbs and three time words (yesterday, last…, ago).", writing: "Write about your last weekend (60–80 words), like Andrei's story.", minWords: 60 },
  speakingTask: { questions: ["What did you do last weekend? Talk about Saturday and Sunday.", "Tell me about a nice day last month. Where were you and what did you do?"] },
},
/* ---------------------------------------------------------------- 12 */
{
  title: "My next holiday",
  topic: "Travel and holidays · I want to, I'd like to, I'm going to · course review",
  slidesText: `=== My next holiday
style: dark
sub: Where are you going? What would you like to do? And a look back at the course.

=== TODAY | By the end of this class, you can…
1) talk about holidays and travel
2) say what you want to do: I want to, I'd like to
3) talk about plans: I'm going to visit…
4) use English from the whole course in one conversation

=== WARM-UP | Let's start
- Where do you usually go on holiday?
- Do you like the beach, the mountains or cities?
- Where were you on your last holiday?

=== NEW WORDS · 1 OF 2 | Holidays
| Word | Example
|---|
| the beach / the sea | I love swimming in the sea.
| the mountains | We go walking in the mountains.
| a hotel / a campsite | We stay in a small hotel.
| a passport | Don't forget your passport!
| a suitcase | My suitcase is very heavy.
| a flight | The flight is at 6 a.m.
| sightseeing | We go sightseeing in Rome.
| relax | On holiday I want to relax.

=== NEW WORDS · 2 OF 2 | Travel verbs
| Verb | Example
|---|
| book (a hotel, a flight) | I booked the hotel online.
| pack | I pack my suitcase the night before.
| fly | We're going to fly to Lisbon.
| stay | We're going to stay for a week.
| visit | I'd like to visit Paris.
| take photos | I take a lot of photos on holiday.

=== EXERCISE 1 | Holiday words
- a) a passport
- b) a suitcase
- c) a campsite
- d) sightseeing
- e) a flight
- f) the beach
? Match the word with the meaning.
options: a b c d e f
1. you put your clothes in it = b
2. you need it to go to another country = a
3. you sleep in a tent there = c
4. looking at famous places = d
5. a journey by plane = e
6. sand and the sea = f

=== GRAMMAR · WANT TO, WOULD LIKE TO, GOING TO | Wishes and plans
| I want to… / I'd like to… (a wish) | I'm going to… (a plan — I decided)
|---|
| I want to see the Eiffel Tower. | I'm going to fly to Paris in May.
| I'd like to visit Japan one day. | We're going to stay with friends.
| Would you like to come? — Yes, I'd love to! | Are you going to book a hotel?
> I'd like to = I would like to (more polite than I want to).
> going to: I'm going to · he's going to · we're going to · I'm not going to

=== EXERCISE 2 | Wish or plan?
? Choose the right word.
1. I'd like [to visit/visit] Italy. = to visit
2. We're [going/go] to fly to Spain on Monday. = going
3. [Would/Do] you like to come with us? = Would
4. She's going to [stay/staying] in a hotel. = stay
5. I [want/am want] to learn to surf. = want
6. Are you going [to book/book] a flight? = to book

=== READING | Holiday plans
> Hi Andrei,
> Guess what? I've got a holiday in July! My husband and I are going to fly to Portugal for ten days. We booked the flights last week. We're going to stay in Lisbon for five days and then go to the beach in the south.
> In Lisbon I'd like to go sightseeing and take a lot of photos. My husband wants to eat fish every day! I'd also like to try surfing, but I'm a little scared.
> We aren't going to take a big suitcase — only two small bags.
> And you? Where are you going this summer? Would you like to come for a weekend? There's a lot of space at the beach!
> Olena

=== READING · QUESTIONS | True or false?
? Read the text. Is it true or false?
1. Olena's holiday is in July. [True/False] = True
2. They're going to travel by train. [True/False] = False
3. They're going to stay in Lisbon for ten days. [True/False] = False
4. Olena's husband wants to eat fish. [True/False] = True
5. Olena would like to try surfing. [True/False] = True
6. They're going to take a big suitcase. [True/False] = False

=== EXERCISE 3 | Course review
? Choose the right word. Everything is from our course!
1. She [is/are] an engineer. = is
2. I've got two brothers. [His/Their] names are Jan and Adam. = Their
3. He [work/works] in a bank. = works
4. [There is/There are] a park near my flat. = There is
5. How much [is/are] these shoes? = are
6. Look! It [rains/is raining]. = is raining
7. Last weekend I [go/went] to the mountains. = went
8. I'd like [to travel/travel] to Japan. = to travel

=== SPEAKING · ABOUT YOU | Your next holiday
- Where would you like to go on holiday? Why?
- Have you got plans for this year? Where are you going to go?
- Who are you going to travel with?
- What are you going to do there?
- What do you always pack in your suitcase?

=== SPEAKING · LOOK BACK | Your English now
- What can you say in English now that you couldn't say before the course?
- What was your favourite class?
- What are you going to do to practise English every week?

=== WRAP-UP | Your dream holiday in 60 seconds
Talk about your dream holiday: where, who with, how you're going to travel and three things you'd like to do there.`,
  shortTask: { instructions: "Write to, going, like, would, want or the right holiday word.",
    questions: ["I'd like ___ visit London.", "We're ___ to stay in a hotel.", "Would you ___ to come with us?", "___ you like a coffee?", "I ___ to relax on the beach.", "Don't forget your ___! You need it at the airport.", "I'm going to ___ my suitcase tonight.", "We ___ the flights online last week."],
    answers: ["to", "going", "like", "Would", "want", "passport", "pack", "booked"] },
  longTask: { instructions: "Use going to, I'd like to and eight words from the course.", writing: "Write an email to a friend about your next holiday (70–90 words), like Olena's email: where, when, who with, and what you'd like to do.", minWords: 70 },
  speakingTask: { questions: ["Talk about your plans for your next holiday. Where are you going to go and what are you going to do?", "Where would you like to travel one day? Why?", "What can you do in English now? What do you want to learn next?"] },
},
];
