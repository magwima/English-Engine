/* A1 (Beginner) course, part 2: classes 13–24 for the Psotek Classroom library, written as slides in the text format of
   src/classroom-slides.js (the same style as the teacher's own decks). They build on part 1 (a1.mjs) with new everyday topics
   and one small piece of grammar each. Exercises carry their answers after " = ". All texts are original.
   Build the SQL with: node content/build-slide-levels.mjs a1-2 a2-2 */

export const level = "A1";
export const part = 2;

// only appended to the A1 syllabus, after the topics that are already there
export const syllabus = {
  topics: [
    ["My week", "Days, months and dates · in, on and at for time."],
    ["How often?", "Habits and routines · always, usually, sometimes, never."],
    ["What's the matter?", "The body, feeling ill and the pharmacy · instructions (Take…, Don't…)."],
    ["At the hotel", "Booking and checking in · Can I…? Could you…?"],
    ["Big, small, old, new", "Describing things and places · adjectives before nouns · very and really."],
    ["On the phone", "Phone calls, spelling and numbers · me, him, her, us, them."],
    ["Let's celebrate!", "Birthdays, parties and invitations · Would you like to…? Let's…"],
    ["Whose is this?", "Things we own · Anna's bag · whose · mine, yours, his, hers."],
    ["In the kitchen", "Food at home and recipes · How much? How many? · some and any."],
    ["A different day", "Usually I…, but today I'm… · the present simple and the present continuous."],
    ["Questions, questions", "Getting to know people · who, what, where, when, why, how, which."],
    ["My English story", "Looking back and looking forward · course review."],
  ].map(([title, summary]) => ({ title, summary })),
};

// small fix to the A1 intro so it matches a 24-class course (nothing happens if the teacher has changed these words)
export const introReplace = [["In 12 classes", "In 24 classes"]];

export const classes = [
/* ---------------------------------------------------------------- 13 */
{
  title: "My week",
  topic: "Days, months and dates · in, on and at for time",
  slidesText: `=== My week
style: dark
sub: On Monday, in May, at 8 o'clock. Talk about your week, your year and important dates.

=== TODAY | By the end of this class, you can…
1) say the days, the months and dates (the first of May)
2) use in, on and at with time
3) talk about your week
4) ask: When is your birthday?

=== WARM-UP | Let's start
- What day is it today?
- What is your favourite day of the week? Why?
- When is your birthday?

=== NEW WORDS · 1 OF 2 | Days and months
| Days | Months
|---|
| Monday, Tuesday, Wednesday | January, February, March, April
| Thursday, Friday | May, June, July, August
| Saturday, Sunday (the weekend) | September, October, November, December
> Days and months start with a capital letter: Monday, May.

=== NEW WORDS · 2 OF 2 | Dates
| Number | Date | We say
|---|
| 1 | 1st | the first
| 2 | 2nd | the second
| 3 | 3rd | the third
| 4 | 4th | the fourth
| 12 | 12th | the twelfth
| 20 | 20th | the twentieth
| 31 | 31st | the thirty-first
> We write: 3 May. We say: the third of May.

=== EXERCISE 1 | Days, months, dates
? Choose the right answer.
1. The day after Monday is [Tuesday/Thursday]. = Tuesday
2. The month after June is [July/January]. = July
3. Saturday and Sunday are [the weekend/the week]. = the weekend
4. 1st = the [first/one] = first
5. 3rd = the [third/three] = third
6. The last month of the year is [December/November]. = December

=== GRAMMAR · IN, ON, AT | Time
| in | on | at
|---|
| months: in May | days: on Monday | times: at 8 o'clock
| years: in 2025 | dates: on 3 May | at the weekend
| seasons: in summer | on my birthday | at night
| in the morning / afternoon / evening | on Monday morning | at lunchtime
> Every day, next week, last year — no preposition: I go to work every day.

=== EXERCISE 2 | in, on or at?
? Choose the right word.
1. I start work [at/on] 9 o'clock. = at
2. My birthday is [in/on] June. = in
3. We have English [on/in] Wednesday. = on
4. I sleep [at/in] night. = at
5. I go swimming [in/on] the morning. = in
6. The party is [on/at] 5 May. = on

=== READING | Kasia's week
> Hi! I'm Kasia. I work in a bank in Poznań. My week is very busy.
> On Monday and Wednesday I go to the gym at 7 in the morning. I start work at 9. On Tuesday evening I have an English class. On Thursday I have lunch with my mum.
> Friday is my favourite day. In the evening I meet my friends in a café. At the weekend I sleep a lot! On Sunday I visit my grandparents.
> My birthday is on 15 August. In August I usually go to the sea with my family.

=== READING · QUESTIONS | True or false?
? Read the text. Is it true or false?
1. Kasia works in a shop. [True/False] = False
2. She goes to the gym on Monday and Wednesday. [True/False] = True
3. She has an English class on Tuesday evening. [True/False] = True
4. Her favourite day is Monday. [True/False] = False
5. She visits her grandparents on Sunday. [True/False] = True
6. Her birthday is in July. [True/False] = False

=== EXERCISE 3 | Complete
? Write in, on or at.
1. Kasia starts work ___ 9. = at
2. She has lunch with her mum ___ Thursday. = on
3. She meets her friends ___ the evening. = in
4. She sleeps a lot ___ the weekend. = at
5. Her birthday is ___ 15 August. = on

=== SPEAKING · ABOUT YOU | Your week
- What do you do on Monday morning?
- What time do you start work or school?
- What do you do at the weekend?
- When is your birthday? What do you do on your birthday?

=== SPEAKING · GAME | Birthday line
Ask everyone: "When is your birthday?" Stand in a line from January to December. Then say your date: "My birthday is on the second of March."

=== WRAP-UP | Your week in 60 seconds
Talk about your week from Monday to Sunday. Use in, on and at.`,
  shortTask: { instructions: "Write in, on or at, or a day or month.",
    questions: ["I get up ___ 7 o'clock.", "We have a meeting ___ Monday.", "My birthday is ___ April.", "I read ___ the evening.", "The party is ___ 12 June.", "I don't work ___ the weekend.", "The day after Friday is ___.", "The month after March is ___."],
    answers: ["at", "on", "in", "in", "on", "at", "Saturday", "April"] },
  longTask: { instructions: "Use in, on and at at least six times. Write days and times.", writing: "Write about your week (50–70 words). What do you do on each day? What time?", minWords: 50 },
  speakingTask: { questions: ["When is your birthday? What do you usually do?", "Talk about your week: what do you do on Monday, Wednesday and Friday?"] },
},
/* ---------------------------------------------------------------- 14 */
{
  title: "How often?",
  topic: "Habits and routines · always, usually, sometimes, never",
  slidesText: `=== How often?
style: dark
sub: I always drink coffee. I never eat breakfast. I sometimes go to the gym. Talk about your habits.

=== TODAY | By the end of this class, you can…
1) use always, usually, often, sometimes, never
2) put these words in the right place
3) ask: How often do you…?
4) talk about your healthy and unhealthy habits

=== WARM-UP | Let's start
- Do you drink coffee or tea in the morning?
- Do you do sport?
- Do you cook at home?

=== NEW WORDS · 1 OF 2 | How often?
| Word | % | Example
|---|
| always | 100% | I always drink coffee in the morning.
| usually | 80% | I usually walk to work.
| often | 60% | We often eat pizza.
| sometimes | 40% | I sometimes go to the cinema.
| hardly ever | 10% | I hardly ever watch TV.
| never | 0% | I never eat meat.

=== NEW WORDS · 2 OF 2 | Habits
| Word or phrase | Example
|---|
| every day / every week | I read every day.
| once a week | I go swimming once a week.
| twice a month | We see my parents twice a month.
| healthy | Vegetables are healthy.
| unhealthy | Too much sugar is unhealthy.
| go to bed | I go to bed at eleven.
| do exercise | I do exercise three times a week.

=== EXERCISE 1 | How often?
? Choose the right word.
1. 100% = [always/never] = always
2. 0% = [never/often] = never
3. 40% = [sometimes/always] = sometimes
4. one time a week = [once/twice] a week = once
5. two times a month = [twice/once] a month = twice
6. Fruit and vegetables are [healthy/unhealthy]. = healthy

=== GRAMMAR · WORD ORDER | Where does always go?
| Verb | Position | Example
|---|
| most verbs | before the verb | I always get up at 7. · She never eats meat.
| be | after be | I'm always tired on Monday. · He is never late.
| questions | How often do you…? | How often do you go to the gym?
| answers | every day, once a week… at the end | I go to the gym twice a week.
> Not: I go always… → I always go…

=== EXERCISE 2 | The right order
? Choose the right sentence.
1. [I always drink tea./I drink always tea.] = I always drink tea.
2. [She is never late./She never is late.] = She is never late.
3. [We sometimes eat out./We eat sometimes out.] = We sometimes eat out.
4. [He usually walks to work./He walks usually to work.] = He usually walks to work.
5. [I'm often tired./I often am tired.] = I'm often tired.
6. [How often do you cook?/How often you cook?] = How often do you cook?

=== READING | Two brothers
> Marek and Paweł are brothers, but they are very different.
> Marek is very healthy. He always gets up at 6. He usually runs in the park before work. He never drinks cola and he hardly ever eats sweets. He goes to bed at 10 every day.
> Paweł is different. He usually gets up at 9 and he never does exercise. He often eats pizza and he always drinks three coffees a day. He sometimes goes to bed at 2 in the morning!
> But Paweł is always happy, and Marek is often tired. "Maybe I'm the healthy one!" says Paweł.

=== READING · QUESTIONS | True or false?
? Read the text. Is it true or false?
1. Marek always gets up at 6. [True/False] = True
2. Marek often drinks cola. [True/False] = False
3. Paweł never does exercise. [True/False] = True
4. Paweł drinks one coffee a day. [True/False] = False
5. Paweł is always happy. [True/False] = True
6. Marek is never tired. [True/False] = False

=== EXERCISE 3 | Write the word
? Write always, usually, often, sometimes or never.
1. Marek ___ drinks cola. (0%) = never
2. Paweł ___ drinks three coffees a day. (100%) = always
3. Marek ___ runs before work. (80%) = usually
4. Paweł ___ eats pizza. (60%) = often
5. Paweł ___ goes to bed at 2 a.m. (40%) = sometimes

=== SPEAKING · SURVEY | How often do you…?
Ask your teacher: How often do you… cook? do exercise? eat sweets? read a book? go to the cinema? Write the answers. Then answer the same questions. Who is healthier?

=== SPEAKING · ABOUT YOU | Your habits
- What do you always do in the morning?
- What do you never do?
- Are you more like Marek or Paweł? Why?

=== WRAP-UP | 60 seconds
Say five things about your habits: one always, one usually, one often, one sometimes and one never.`,
  shortTask: { instructions: "Write always, usually, often, sometimes, never, or a word from the class.",
    questions: ["I ___ eat meat. I'm a vegetarian. (0%)", "She ___ drinks tea in the morning. (100%)", "We ___ go to the cinema. (40%)", "He is ___ late. He's very punctual. (0%)", "I go to the gym ___ a week. (one time)", "We see my parents ___ a month. (two times)", "Too much sugar is ___.", "How ___ do you cook?"],
    answers: ["never", "always", "sometimes", "never", "once", "twice", "unhealthy", "often"] },
  longTask: { instructions: "Use always, usually, often, sometimes and never.", writing: "Write about your healthy and unhealthy habits (50–70 words).", minWords: 50 },
  speakingTask: { questions: ["What do you usually do in the morning?", "What do you never do? Why?"] },
},
/* ---------------------------------------------------------------- 15 */
{
  title: "What's the matter?",
  topic: "The body, feeling ill and the pharmacy · instructions (Take…, Don't…)",
  slidesText: `=== What's the matter?
style: dark
sub: I've got a headache. My back hurts. Take this twice a day. Talk about how you feel — and understand simple instructions.

=== TODAY | By the end of this class, you can…
1) name parts of the body
2) say what's wrong: I've got a cold. My head hurts.
3) understand and give instructions: Take…, Drink…, Don't…
4) ask for help at the pharmacy

=== WARM-UP | Let's start
- How do you feel today?
- What do you do when you have a cold?
- Do you often go to the doctor?

=== NEW WORDS · 1 OF 2 | The body
| Word | Word | Word
|---|
| head | eye / eyes | ear / ears
| nose | mouth | tooth / teeth
| neck | back | stomach
| arm | hand | leg
| foot / feet | knee | throat

=== NEW WORDS · 2 OF 2 | What's the matter?
| Problem | Example
|---|
| a headache | I've got a headache.
| a cold | She's got a cold.
| a sore throat | I've got a sore throat.
| a temperature | He's got a temperature — 39°!
| a cough | I've got a bad cough.
| … hurts | My back hurts. · My feet hurt.
| feel sick / tired | I feel sick.
| tablets / medicine | Take two tablets.

=== EXERCISE 1 | Body and health
? Choose the right word.
1. You see with your [eyes/ears]. = eyes
2. You walk with your [legs/arms]. = legs
3. My head hurts. I've got a [headache/cough]. = headache
4. My throat hurts. I've got a [sore throat/temperature]. = sore throat
5. One foot, two [feet/foots]. = feet
6. One tooth, two [teeth/tooths]. = teeth

=== GRAMMAR · INSTRUCTIONS | Take… Don't…
| Do this (+) | Don't do this (−)
|---|
| Take one tablet three times a day. | Don't take more than six tablets.
| Drink a lot of water. | Don't drink alcohol.
| Stay in bed. | Don't go to work.
| Go to the doctor. | Don't eat a lot today.
> Instructions = the verb with no subject: Take… (not: You take…). Negative: Don't + verb.
> Polite: Please sit down.

=== EXERCISE 2 | Good advice
? Choose the best instruction.
1. I've got a cold. — [Drink hot tea./Drink cold cola.] = Drink hot tea.
2. I've got a temperature. — [Stay in bed./Go running.] = Stay in bed.
3. My eyes hurt. — [Don't use your phone./Use your phone a lot.] = Don't use your phone.
4. I feel sick. — [Don't eat a big dinner./Eat a big dinner.] = Don't eat a big dinner.
5. My tooth hurts. — [Go to the dentist./Eat sweets.] = Go to the dentist.
6. I'm very tired. — [Go to bed early./Watch TV all night.] = Go to bed early.

=== READING | At the pharmacy
> Pharmacist: Good morning. Can I help you?
> Ola: Yes, please. I don't feel well. I've got a sore throat and a bad cough.
> Pharmacist: Have you got a temperature?
> Ola: No, I haven't. But my head hurts a little.
> Pharmacist: OK. Take these tablets for your throat — one tablet three times a day. And this is for your cough. Take one spoon in the evening.
> Ola: Thank you. Can I go to work?
> Pharmacist: Yes, but drink a lot of water and tea. And don't talk too much!
> Ola: That's difficult — I'm a teacher!

=== READING · QUESTIONS | True or false?
? Read the text. Is it true or false?
1. Ola has got a sore throat. [True/False] = True
2. Ola has got a temperature. [True/False] = False
3. Her head hurts a little. [True/False] = True
4. She takes the throat tablets once a day. [True/False] = False
5. The pharmacist says: drink a lot of water. [True/False] = True
6. Ola is a doctor. [True/False] = False

=== EXERCISE 3 | Complete
? Write one word.
1. My back ___. (hurt) = hurts
2. I've ___ a cold. = got
3. ___ take more than six tablets a day! = Don't
4. ___ a lot of water. = Drink
5. My feet ___. (hurt) = hurt

=== SPEAKING · ROLE-PLAY | At the pharmacy
You have a problem (a headache, a cold, a bad back…). Your teacher is the pharmacist, asks: "What's the matter?" and gives three instructions. Then change: you are the pharmacist.

=== SPEAKING · ABOUT YOU | Health
- What do you do when you've got a cold?
- What's your best advice for a headache?
- Do you take medicine or drink tea with honey?

=== WRAP-UP | 60 seconds
Give five instructions to a friend with a bad cold: three "Do" and two "Don't".`,
  shortTask: { instructions: "Write one word.",
    questions: ["My head hurts. I've got a ___.", "I've got a ___ throat. I can't talk.", "She's got a ___ — 39 degrees!", "Don't ___ to work. Stay in bed.", "___ one tablet three times a day.", "My feet ___ after the long walk.", "One tooth, two ___.", "You hear with your ___."],
    answers: ["headache", "sore", "temperature", "go", "Take", "hurt", "teeth", "ears"] },
  longTask: { instructions: "Use at least five instructions (Take…, Drink…, Don't…) and five body or health words.", writing: "Your friend is ill. Write a message (50–70 words) with good advice.", minWords: 50 },
  speakingTask: { questions: ["What do you do when you have a cold?", "Give advice to a friend with a headache. Use Take…, Drink… and Don't…"] },
},
/* ---------------------------------------------------------------- 16 */
{
  title: "At the hotel",
  topic: "Booking and checking in · Can I…? Could you…?",
  slidesText: `=== At the hotel
style: dark
sub: Can I have a room for two nights? Could you call a taxi, please? Polite questions for hotels and travel.

=== TODAY | By the end of this class, you can…
1) book a hotel room
2) ask politely: Can I…? Could you…?
3) check in and ask for help at reception
4) answer: Yes, of course. / Sorry, I'm afraid…

=== WARM-UP | Let's start
- Do you like hotels? Or do you prefer a flat?
- What do you need in a good hotel room?
- When was your last trip?

=== NEW WORDS · 1 OF 2 | At the hotel
| Word | Example
|---|
| reception | Please go to reception.
| a single / double room | I'd like a double room.
| a key / key card | Here's your key card.
| check in / check out | Check-out is at 11 o'clock.
| a booking / book | I've got a booking. · I'd like to book a room.
| breakfast is included | Breakfast is included in the price.
| the lift | The lift is on the left.
| a towel | Can I have another towel?
| Wi-Fi password | What's the Wi-Fi password?

=== NEW WORDS · 2 OF 2 | Polite answers
| Question | Answer
|---|
| Can I have a towel, please? | Yes, of course. Here you are.
| Could you call a taxi, please? | Sure. What time?
| Can I check out late? | I'm sorry, I'm afraid not.
| Is breakfast included? | Yes, it is. It's from 7 to 10.

=== EXERCISE 1 | Hotel words
? Choose the right word.
1. A room for one person is a [single/double] room. = single
2. You get your key at [reception/the lift]. = reception
3. You arrive at the hotel and [check in/check out]. = check in
4. Breakfast is in the price. It's [included/booking]. = included
5. I need to dry my hair. Can I have a [towel/key]? = towel
6. Our room is on the fifth floor. Let's take the [lift/reception]. = lift

=== GRAMMAR · CAN I…? COULD YOU…? | Polite questions
| Ask for something | Ask someone to do something
|---|
| Can I have a room, please? | Can you help me, please?
| Can I pay by card? | Could you call a taxi, please?
| Could I have the Wi-Fi password? | Could you repeat that, please?
> Can I…? = I want something. Could you…? = I want you to do something.
> Could is more polite than can. Always say please!
> After can / could: the verb with no to: Can I pay (not: Can I to pay).

=== EXERCISE 2 | Can I or Could you?
? Choose the best question.
1. You want a towel. [Can I have a towel, please?/Could you have a towel?] = Can I have a towel, please?
2. You want the receptionist to call a taxi. [Could you call a taxi, please?/Can I call you a taxi?] = Could you call a taxi, please?
3. You want to pay by card. [Can I pay by card?/Can I to pay by card?] = Can I pay by card?
4. You didn't understand. [Could you repeat that, please?/Can I repeat that?] = Could you repeat that, please?
5. You want breakfast in your room. [Could I have breakfast in my room?/Could you have breakfast?] = Could I have breakfast in my room?
6. You want help with your bags. [Could you help me, please?/Can I help you?] = Could you help me, please?

=== READING | Checking in
> Receptionist: Good evening! Welcome to the Hotel Riviera.
> Tom: Hello. I've got a booking. My name is Tom Brown.
> Receptionist: Ah yes, Mr Brown. A single room for two nights. Could I see your passport, please?
> Tom: Of course. Here you are. Is breakfast included?
> Receptionist: Yes, it is. Breakfast is from 7 to 10 in the restaurant. Here's your key card. Your room is 512, on the fifth floor. The lift is on the right.
> Tom: Thank you. Can I have the Wi-Fi password, please?
> Receptionist: Sure, it's on the card. Anything else?
> Tom: Yes. Could you call a taxi for me tomorrow at 7, please? I've got a meeting.
> Receptionist: No problem. Have a nice evening!

=== READING · QUESTIONS | True or false?
? Read the text. Is it true or false?
1. Tom has got a booking. [True/False] = True
2. He's got a double room. [True/False] = False
3. Breakfast is included. [True/False] = True
4. His room is on the fifth floor. [True/False] = True
5. The lift is on the left. [True/False] = False
6. Tom wants a taxi tomorrow at 7. [True/False] = True

=== EXERCISE 3 | Complete
? Write one word.
1. ___ I have a towel, please? = Can / Could
2. Could you ___ a taxi, please? = call
3. Is breakfast ___? = included
4. I'd like to ___ a room for two nights. = book
5. I'm sorry, I'm ___ not. = afraid

=== SPEAKING · ROLE-PLAY | At reception
You are a guest. Your teacher is the receptionist. Check in and ask for three things (a towel, the Wi-Fi password, a taxi, a late check-out…). Then change: you are the receptionist and answer politely.

=== SPEAKING · ABOUT YOU | Hotels
- What's important for you in a hotel?
- Tell us about a good or bad hotel you stayed in.
- Do you like hotel breakfasts?

=== WRAP-UP | 60 seconds
You are at a hotel. Ask five polite questions with Can I…? and Could you…?`,
  shortTask: { instructions: "Write one word.",
    questions: ["___ I pay by card, please?", "Could you ___ me with my bags, please?", "I'd like a ___ room for me and my wife.", "You get your key at ___.", "Is breakfast ___ in the price?", "Check-___ is at 11 o'clock. Please leave your room before then.", "Our room is on floor 8, so we take the ___.", "Could you ___ that, please? I didn't understand."],
    answers: ["Can / Could", "help", "double", "reception", "included", "out", "lift", "repeat"] },
  longTask: { instructions: "Use Can I…? and Could you…? at least four times.", writing: "Write an email to a hotel (50–70 words). Book a room and ask three polite questions.", minWords: 50 },
  speakingTask: { questions: ["Describe your perfect hotel room.", "You are at a hotel reception. Ask for three things politely."] },
},
/* ---------------------------------------------------------------- 17 */
{
  title: "Big, small, old, new",
  topic: "Describing things and places · adjectives before nouns · very and really",
  slidesText: `=== Big, small, old, new
style: dark
sub: A very old house. A really fast car. A small, quiet café. Describe things and places with adjectives.

=== TODAY | By the end of this class, you can…
1) use common adjectives and their opposites
2) put adjectives in the right place: a big house
3) make adjectives stronger with very and really
4) describe your phone, your home and your town

=== WARM-UP | Let's start
- Describe your phone in three words.
- Is your town big or small?
- What's your favourite café like?

=== NEW WORDS · 1 OF 2 | Opposites
| Adjective | Opposite
|---|
| big | small
| old | new / young
| cheap | expensive
| fast | slow
| hot | cold
| beautiful | ugly
| quiet | noisy
| easy | difficult
| clean | dirty

=== NEW WORDS · 2 OF 2 | Colours
| Colour | Example
|---|
| red, blue, green, yellow | a red car
| black, white, grey | a black coat
| brown, orange, pink, purple | a pink bag
| dark / light | a dark blue jacket

=== EXERCISE 1 | Opposites
? Choose the opposite.
1. big ↔ [small/old] = small
2. cheap ↔ [expensive/new] = expensive
3. fast ↔ [slow/cold] = slow
4. quiet ↔ [noisy/clean] = noisy
5. easy ↔ [difficult/ugly] = difficult
6. clean ↔ [dirty/beautiful] = dirty

=== GRAMMAR · ADJECTIVES | Where do they go?
| Rule | Example
|---|
| adjective + noun | a big house (not: a house big)
| be + adjective | The house is big.
| no -s for plurals | two big houses (not: bigs houses)
| very / really + adjective | It's very cold. · It's a really nice café.
| a or an? | a old car → an old car · an expensive phone
> Use an before a vowel sound: an old car, an easy test, an expensive hotel.

=== EXERCISE 2 | The right order
? Choose the right sentence.
1. [I've got a new phone./I've got a phone new.] = I've got a new phone.
2. [They are expensive shoes./They are expensives shoes.] = They are expensive shoes.
3. [It's a very old house./It's a house very old.] = It's a very old house.
4. [It's an old car./It's a old car.] = It's an old car.
5. [The café is really quiet./The café really quiet is.] = The café is really quiet.
6. [We've got two black cats./We've got two blacks cats.] = We've got two black cats.

=== READING | My favourite place
> My favourite place is a small café in the old town. It's very quiet and really beautiful. The walls are light green and there are old books everywhere.
> The coffee isn't cheap, but it's really good. The cakes are fantastic — my favourite is the chocolate cake. It's very big!
> The waiter is an old man with a white beard. He's very friendly. He always says, "Hello, young lady!" — and I'm 45!
> On Saturday mornings it's noisy, because there are a lot of people. So I go on Tuesday afternoon, when it's quiet. I sit by the big window and read.

=== READING · QUESTIONS | True or false?
? Read the text. Is it true or false?
1. The café is big and noisy every day. [True/False] = False
2. The walls are light green. [True/False] = True
3. The coffee is very cheap. [True/False] = False
4. The waiter is a young man. [True/False] = False
5. On Saturday morning it's noisy. [True/False] = True
6. She goes to the café on Tuesday afternoon. [True/False] = True

=== EXERCISE 3 | a or an?
? Write a or an.
1. It's ___ old book. = an
2. She's got ___ red bag. = a
3. It's ___ expensive car. = an
4. It's ___ really good café. = a
5. That's ___ easy question. = an

=== SPEAKING · GUESS | What is it?
Describe something in the room (or on your phone) with three adjectives and a colour. Don't say what it is! Your teacher guesses: "It's small, black and expensive…" — "Is it your phone?"

=== SPEAKING · ABOUT YOU | Places and things
- Describe your home: is it big or small, old or new?
- Describe your favourite place in your town.
- What's the most expensive thing you have?

=== WRAP-UP | 60 seconds
Describe your town with at least eight adjectives. Use very and really.`,
  shortTask: { instructions: "Write a, an, or an adjective (the opposite of the word in brackets).",
    questions: ["The shop is not cheap. It's ___. (cheap)", "My car is very ___. (fast)", "It's ___ old house.", "The test was ___. (easy)", "We live in a ___ street. (noisy)", "I've got ___ new job!", "The room is ___. Please clean it! (clean)", "It's ___ expensive restaurant."],
    answers: ["expensive", "slow", "an", "difficult", "quiet", "a", "dirty", "an"] },
  longTask: { instructions: "Use at least eight adjectives, very / really and a / an.", writing: "Describe your favourite place (50–70 words). What is it like?", minWords: 50 },
  speakingTask: { questions: ["Describe your home. What is it like?", "Describe your favourite café, shop or park."] },
},
/* ---------------------------------------------------------------- 18 */
{
  title: "On the phone",
  topic: "Phone calls, spelling and numbers · me, him, her, us, them",
  slidesText: `=== On the phone
style: dark
sub: Can I speak to Anna? Can you call me back? How do you spell that? Phone calls in English — and the words me, him, her, us, them.

=== TODAY | By the end of this class, you can…
1) say phone numbers and spell your name
2) use object pronouns: me, you, him, her, it, us, them
3) start and end a phone call
4) leave a simple message

=== WARM-UP | Let's start
- Do you like phone calls or messages?
- How many calls do you make every day?
- Can you spell your name in English?

=== NEW WORDS · 1 OF 2 | Phone phrases
| Phrase | Meaning
|---|
| Hello, this is… | say your name
| Can I speak to…, please? | ask for a person
| Just a moment. / Hold on. | wait, please
| She isn't here at the moment. | she's out
| Can I take a message? | I can write your message
| Can you call me back? | please phone me later
| How do you spell that? | say the letters, please
| Bye! / Speak soon! | end the call

=== NEW WORDS · 2 OF 2 | Numbers and letters
| We write | We say
|---|
| 0 | oh / zero
| 77 | double seven
| 501 222 914 | five oh one, double two two, nine one four
| @ | at
| . | dot
| anna.nowak@mail.com | anna dot nowak at mail dot com

=== EXERCISE 1 | Phone phrases
? Choose the right answer.
1. Can I speak to Tom, please? — [Just a moment./How do you spell that?] = Just a moment.
2. Sorry, Tom isn't here. — [Can I take a message?/Can I call me back?] = Can I take a message?
3. My name is Siobhan. — [How do you spell that?/Hold on me.] = How do you spell that?
4. @ = [at/dot] = at
5. 33 = [double three/three three double] = double three
6. Before you finish a call, you say: [Speak soon!/Hello, this is…] = Speak soon!

=== GRAMMAR · OBJECT PRONOUNS | me, him, her…
| Subject | Object | Example
|---|
| I | me | Call me tomorrow.
| you | you | I can hear you.
| he | him | Can I speak to him?
| she | her | I'll call her later.
| it | it | I love it!
| we | us | Can you help us?
| they | them | I see them every week.
> Object pronouns come after the verb or after a preposition: Call me. · Talk to her. · with them.

=== EXERCISE 2 | Choose the pronoun
? Choose the right word.
1. Where's Anna? I want to speak to [her/she]. = her
2. Tom isn't here. Can you call [him/he] later? = him
3. My parents live in Spain. I visit [them/they] in summer. = them
4. Please call [me/I] back. = me
5. We're lost! Can you help [us/we]? = us
6. This is my new phone. I love [it/its]! = it

=== READING | A message for Mr Kowalski
> Receptionist: Good morning, BestTravel. How can I help you?
> Sarah: Hello, this is Sarah Clark from London. Can I speak to Mr Kowalski, please?
> Receptionist: I'm sorry, he isn't here at the moment. He's in a meeting. Can I take a message?
> Sarah: Yes, please. Can he call me back this afternoon?
> Receptionist: Of course. How do you spell your name?
> Sarah: Clark — C-L-A-R-K.
> Receptionist: And your number?
> Sarah: It's 0044 7700 900 123.
> Receptionist: Thank you. I'll give him the message.
> Sarah: Thanks a lot. Bye!

=== READING · QUESTIONS | True or false?
? Read the text. Is it true or false?
1. Sarah is from London. [True/False] = True
2. Mr Kowalski is in a meeting. [True/False] = True
3. Sarah wants to call him back tomorrow. [True/False] = False
4. The receptionist takes a message. [True/False] = True
5. Sarah's name is spelled C-L-A-R-K-E. [True/False] = False
6. The receptionist will give him the message. [True/False] = True

=== EXERCISE 3 | Complete
? Write me, him, her, it, us or them.
1. Sarah wants Mr Kowalski to call ___ back. = her
2. The receptionist will give ___ the message. = him
3. We're in the office. You can visit ___. = us
4. Where are my keys? I can't find ___. = them
5. I don't understand this word. Can you spell ___? = it

=== SPEAKING · ROLE-PLAY | Phone call
Don't look at each other (or turn off the camera). Your teacher calls a company and asks for a person. You say the person isn't there and take a message (name, spelling, phone number). Then check: is the message correct? Then change.

=== SPEAKING · ABOUT YOU | Phones
- Who do you call most often?
- Do you prefer calls, messages or voice messages? Why?
- Spell your name and your email address.

=== WRAP-UP | 60 seconds
Leave a phone message: say your name, spell it, give your number and ask the person to call you back.`,
  shortTask: { instructions: "Write me, him, her, us, them, or a word from the class.",
    questions: ["Anna isn't here. Can I call ___ later?", "Where's Tom? I need to talk to ___.", "My grandparents are lovely. I visit ___ every Sunday.", "Can you help ___? We're lost.", "Can I speak to Ewa, please? — Just a ___.", "She isn't here. Can I take a ___?", "Please call me ___ this afternoon.", "How do you ___ your name?"],
    answers: ["her", "him", "them", "us", "moment", "message", "back", "spell"] },
  longTask: { instructions: "Use at least five object pronouns and three phone phrases.", writing: "Write a phone conversation (50–70 words): you call a company and leave a message.", minWords: 50 },
  speakingTask: { questions: ["Leave a phone message for a colleague: say who you are and what you need.", "Spell your name, your town and your email address."] },
},
/* ---------------------------------------------------------------- 19 */
{
  title: "Let's celebrate!",
  topic: "Birthdays, parties and invitations · Would you like to…? Let's…",
  slidesText: `=== Let's celebrate!
style: dark
sub: Would you like to come to my party? Let's go out on Friday! Invitations, parties and celebrations.

=== TODAY | By the end of this class, you can…
1) invite people: Would you like to…?
2) make suggestions: Let's…, What about…?
3) say yes or no politely
4) talk about birthdays and celebrations in your country

=== WARM-UP | Let's start
- How do you celebrate your birthday?
- What's your favourite celebration of the year?
- Do you like big parties or small dinners?

=== NEW WORDS · 1 OF 2 | Celebrations
| Word or phrase | Example
|---|
| a party | I'm having a party on Saturday.
| a present / a gift | I bought her a present.
| invite / an invitation | Thanks for the invitation!
| a guest | We have twenty guests.
| celebrate | How do you celebrate New Year?
| a cake / candles | There are 30 candles on the cake!
| Happy birthday! | Happy birthday, Tom!
| Congratulations! | You've got a new job? Congratulations!
| Cheers! | (when you drink together) Cheers!

=== NEW WORDS · 2 OF 2 | Yes and no
| Yes | No (politely)
|---|
| I'd love to! | I'm sorry, I can't.
| Great idea! | I'd love to, but I'm busy.
| That sounds fun. | Maybe another time?
| Sure, why not? | Thanks, but I've got other plans.

=== EXERCISE 1 | Celebration words
? Choose the right word.
1. It's your birthday? Happy [birthday/congratulations]! = birthday
2. You passed your exam? [Congratulations!/Cheers!] = Congratulations!
3. Thank you for the [invitation/guest]. I'd love to come. = invitation
4. I bought my mum a [present/party] for her birthday. = present
5. There were fifty [guests/candles] at the wedding. = guests
6. How do you [celebrate/invite] Christmas in your family? = celebrate

=== GRAMMAR · INVITATIONS AND SUGGESTIONS | Would you like to…? Let's…
| Structure | Example
|---|
| Would you like to + verb? | Would you like to come to my party?
| Do you want to + verb? (informal) | Do you want to go for a pizza?
| Let's + verb | Let's go to the cinema!
| What about + -ing / noun? | What about going to the park? · What about Friday?
| Why don't we + verb? | Why don't we invite Kasia?
> Would you like to come? (an invitation) ≠ Do you like coming? (a question about a habit).
> Let's go (not: Let's to go / Let's going).

=== EXERCISE 2 | Choose the right form
? Choose the right word.
1. Would you like [to come/coming] to my party? = to come
2. Let's [go/to go] out tonight! = go
3. What about [having/have] a picnic? = having
4. Why don't we [invite/inviting] your sister? = invite
5. [Would you like/Do you like] to have dinner with us on Friday? = Would you like
6. I'd love [to/for] come! = to

=== READING | An invitation
> Hi everyone!
> It's my 30th birthday next Saturday, 14 June, and I'd like to celebrate with you! Would you like to come to my party?
> It's at my flat at 7 p.m. There's food, music and a big chocolate cake (and 30 candles!). Please don't bring presents — just bring a smile. If you want, bring something to drink.
> After dinner, let's go dancing in the city centre. Why don't we take a taxi together?
> Please tell me by Wednesday: can you come?
> Love, Magda

=== READING · QUESTIONS | True or false?
? Read the text. Is it true or false?
1. Magda is 30 next Saturday. [True/False] = True
2. The party is in a restaurant. [True/False] = False
3. The party starts at 7 p.m. [True/False] = True
4. Magda wants a lot of presents. [True/False] = False
5. After dinner, they can go dancing. [True/False] = True
6. Guests must answer by Friday. [True/False] = False

=== EXERCISE 3 | Answer the invitation
? Write one word.
1. Would you like to come? — Yes, I'd ___ to! = love
2. I'm sorry, I ___. I'm working on Saturday. = can't
3. ___ go to the cinema tonight! = Let's
4. What about ___ a pizza? (order) = ordering
5. Thanks for the ___. See you on Saturday! = invitation

=== SPEAKING · ROLE-PLAY | Plans for the weekend
Invite your teacher to do three things this weekend. Your teacher invites you too: say yes to one invitation and no (politely) to two. Whose plan is the best?

=== SPEAKING · ABOUT YOU | Celebrations
- How do people in your country celebrate a birthday?
- What was your best party?
- What's a good present for a friend?

=== WRAP-UP | 60 seconds
Invite your teacher to your perfect party: when, where, what you do there. Use Would you like to…? and Let's…`,
  shortTask: { instructions: "Write one word.",
    questions: ["Would you like ___ come to my party?", "___ go to the beach on Sunday!", "What about ___ a film tonight? (watch)", "Why don't we ___ your brother? (invite)", "Yes, I'd ___ to!", "You've got a new baby? ___!", "Thank you for the ___ to your wedding.", "We had forty ___ at the party."],
    answers: ["to", "Let's", "watching", "invite", "love", "Congratulations", "invitation", "guests"] },
  longTask: { instructions: "Use Would you like to…? and Let's… and five words from the class.", writing: "Write an invitation to your party (50–70 words): when, where, what time and what to bring.", minWords: 50 },
  speakingTask: { questions: ["How do you celebrate your birthday?", "Invite a friend to do something this weekend. What do you suggest?"] },
},
/* ---------------------------------------------------------------- 20 */
{
  title: "Whose is this?",
  topic: "Things we own · Anna's bag · whose · mine, yours, his, hers",
  slidesText: `=== Whose is this?
style: dark
sub: Is this your umbrella? — No, it isn't mine. It's Tom's. Talk about who things belong to.

=== TODAY | By the end of this class, you can…
1) use 's for possession: Anna's bag, my parents' car
2) ask: Whose is this?
3) use mine, yours, his, hers, ours, theirs
4) talk about lost things

=== WARM-UP | Let's start
- What do you always have in your bag?
- Do you often lose things? What?
- What's your favourite thing? Why?

=== NEW WORDS · 1 OF 2 | Things we carry
| Word | Example
|---|
| keys | I can't find my keys!
| a wallet | My wallet is in my bag.
| an umbrella | Take an umbrella — it's raining.
| glasses / sunglasses | Whose sunglasses are these?
| a backpack | Her backpack is blue.
| a charger | Can I borrow your charger?
| headphones | These headphones are mine.
| a scarf | It's a red scarf.
| lost / find | I lost my keys. I can't find them.

=== NEW WORDS · 2 OF 2 | my or mine?
| my + noun | mine (no noun)
|---|
| It's my bag. | It's mine.
| It's your phone. | It's yours.
| It's his coat. | It's his.
| It's her scarf. | It's hers.
| It's our car. | It's ours.
| It's their house. | It's theirs.

=== EXERCISE 1 | Things we carry
? Choose the right word.
1. You put money and cards in a [wallet/charger]. = wallet
2. It's raining! Where's my [umbrella/scarf]? = umbrella
3. My phone is dead. Have you got a [charger/backpack]? = charger
4. I can't see without my [glasses/keys]. = glasses
5. I listen to music with my [headphones/wallet]. = headphones
6. I [lost/found] my keys yesterday. I can't find them anywhere! = lost

=== GRAMMAR · POSSESSION | 's and whose
| Rule | Example
|---|
| person + 's | Anna's bag · my brother's car
| plural -s + ' | my parents' house · the students' books
| irregular plural + 's | the children's toys · women's shoes
| Whose + noun? / Whose is it? | Whose keys are these? — They're Tom's.
| mine, yours, his, hers, ours, theirs | Is this your bag? — Yes, it's mine.
> Not: the bag of Anna → Anna's bag. Not: It's my → It's mine.
> Whose? (= of who?) ≠ Who's? (= who is?)

=== EXERCISE 2 | Choose the right form
? Choose the right word.
1. This is [Anna's/Annas] phone. = Anna's
2. [Whose/Who's] umbrella is this? = Whose
3. Is this your coat? — Yes, it's [mine/my]. = mine
4. That isn't her scarf. [Hers/Her] is red. = Hers
5. My [parents'/parent's] house is in the mountains. (two parents) = parents'
6. Is this car yours or [theirs/their]? = theirs

=== READING | The lost property box
> Every Friday, Mrs Nowak, the office manager, opens the lost property box. This week there are a lot of things in it.
> "Whose umbrella is this? It's black and very big." — "It's mine!" says Piotr. "Thank you!"
> "And these sunglasses?" — "They're Ewa's," says Marta. "Her old ones are broken, and these are new."
> "Whose charger is this?" Nobody answers. "Is it yours, Tomek?" — "No, mine is white. That's the boss's charger!"
> At the bottom of the box there's a pink scarf. "Is it yours, Mrs Nowak?" asks Piotr. She looks at it. "Oh! Yes, it's mine. I lost it in January!"

=== READING · QUESTIONS | True or false?
? Read the text. Is it true or false?
1. Mrs Nowak opens the box every Monday. [True/False] = False
2. The black umbrella is Piotr's. [True/False] = True
3. The sunglasses are Marta's. [True/False] = False
4. Tomek's charger is white. [True/False] = True
5. The charger in the box is the boss's. [True/False] = True
6. The pink scarf is Ewa's. [True/False] = False

=== EXERCISE 3 | Complete
? Write one word: whose, mine, yours, his, hers, ours, theirs, or a name + 's.
1. ___ keys are these? = Whose
2. Is this your pen? — Yes, it's ___. = mine
3. That's Tom's bag. It's ___. = his
4. This is Ewa's phone. It's ___. = hers
5. This is our car. It's ___. = ours

=== SPEAKING · GAME | Whose is it?
Everyone puts one thing in a box (a pen, keys, a scarf…). Take something out and ask: "Whose is this?" Guess the owner: "Is it yours, Anna?" — "No, it isn't mine. I think it's Tom's."

=== SPEAKING · ABOUT YOU | Your things
- What's in your bag today?
- What do you often lose?
- What's your favourite thing? Whose present was it?

=== WRAP-UP | 60 seconds
Show five things around you and say whose they are: "This is my…, that's my colleague's…, these are mine…".`,
  shortTask: { instructions: "Write one word.",
    questions: ["___ coat is this? — It's Marta's.", "Is this your phone? — Yes, it's ___.", "That isn't my bag. It's Tom's. It's ___.", "That's Ewa's car. It's ___.", "This is our flat. It's ___.", "My ___ house is big. (my mother and father)", "I keep my money and cards in my ___.", "My phone is dead. Where's my ___?"],
    answers: ["Whose", "mine", "his", "hers", "ours", "parents'", "wallet", "charger"] },
  longTask: { instructions: "Use 's, whose and mine / yours / his / hers at least six times.", writing: "Write about the things in your bag or on your desk (50–70 words). Whose are they? Where are they from?", minWords: 50 },
  speakingTask: { questions: ["What's in your bag today? Describe three things.", "Describe a thing you lost. Did you find it?"] },
},
/* ---------------------------------------------------------------- 21 */
{
  title: "In the kitchen",
  topic: "Food at home and recipes · How much? How many? · some and any",
  slidesText: `=== In the kitchen
style: dark
sub: Have we got any eggs? How much milk do we need? Cooking, shopping lists and a simple recipe.

=== TODAY | By the end of this class, you can…
1) use countable and uncountable nouns (eggs, milk)
2) ask How much…? and How many…?
3) use some and any
4) understand and give a simple recipe

=== WARM-UP | Let's start
- Do you like cooking? What do you cook?
- What's in your fridge right now?
- What's a typical dish from your country?

=== NEW WORDS · 1 OF 2 | Food at home
| Countable (1, 2, 3…) | Uncountable (no number)
|---|
| an egg, two eggs | milk
| a tomato, tomatoes | water
| an onion, onions | rice
| a potato, potatoes | pasta
| an apple, apples | sugar
| a carrot, carrots | butter
| a lemon, lemons | cheese

=== NEW WORDS · 2 OF 2 | In the kitchen
| Word | Example
|---|
| cut | Cut the onion.
| boil | Boil the water.
| fry | Fry the eggs.
| mix | Mix the flour and the milk.
| add | Add some salt.
| a pan / a pot | Put the pasta in a pot.
| the fridge | The milk is in the fridge.
| a recipe | This is my grandma's recipe.

=== EXERCISE 1 | Countable or uncountable?
? Choose the right answer.
1. milk [countable/uncountable] = uncountable
2. egg [countable/uncountable] = countable
3. rice [countable/uncountable] = uncountable
4. tomato [countable/uncountable] = countable
5. You make tea. First, you [boil/fry] the water. = boil
6. Put the milk in the [fridge/pan]. = fridge

=== GRAMMAR · SOME, ANY, HOW MUCH, HOW MANY | Food grammar
| Use | Example
|---|
| some (+ sentences) | There's some milk. · There are some eggs.
| any (− and ?) | There isn't any rice. · Are there any onions?
| How many + plural countable | How many eggs do we need?
| How much + uncountable | How much sugar do we need?
| a lot of (+ both) | We've got a lot of apples / a lot of cheese.
> Offers and requests use some: Would you like some tea? · Can I have some water?

=== EXERCISE 2 | Choose the right word
? Choose the right answer.
1. How [many/much] eggs do we need? = many
2. How [much/many] milk is there? = much
3. There are [some/any] tomatoes in the fridge. = some
4. We haven't got [any/some] rice. = any
5. Are there [any/some] onions? = any
6. Would you like [some/any] coffee? = some

=== READING | Grandma's pancakes
> My grandma makes the best pancakes in the world. Here's her recipe.
> You need: two eggs, some flour (about 200 grams), half a litre of milk, a little sugar and some butter. Do you want pancakes for four people? Then you need some more!
> First, mix the eggs, flour and milk in a big bowl. Add a little sugar. Then put some butter in a hot pan. Pour a little of the mix into the pan and fry for one minute. Turn the pancake over and fry for one more minute.
> Eat them with cheese, apples or jam. My grandma doesn't add any salt, but my grandpa always does!

=== READING · QUESTIONS | True or false?
? Read the text. Is it true or false?
1. You need three eggs. [True/False] = False
2. You need about 200 grams of flour. [True/False] = True
3. You need a litre of milk. [True/False] = False
4. You fry each side for one minute. [True/False] = True
5. You can eat the pancakes with jam. [True/False] = True
6. The grandma always adds salt. [True/False] = False

=== EXERCISE 3 | Complete
? Write some, any, much or many.
1. How ___ eggs do you need? = many
2. How ___ milk do you need? = much
3. There's ___ butter in the fridge. = some
4. Grandma doesn't add ___ salt. = any
5. Are there ___ apples? = any

=== SPEAKING · ROLE-PLAY | Shopping list
You and your teacher want to cook dinner for four people. Decide the dish together. Check the fridge (your teacher gives you a picture) and write a shopping list: "Have we got any…? How much… do we need?"

=== SPEAKING · ABOUT YOU | Cooking
- What can you cook?
- What's in your fridge now?
- Tell us a simple recipe from your country.

=== WRAP-UP | 60 seconds
Give a simple recipe: what you need, and three or four steps (First…, Then…, Eat it with…).`,
  shortTask: { instructions: "Write some, any, much, many, or a word from the class.",
    questions: ["How ___ apples do we need?", "How ___ water do you drink every day?", "There isn't ___ milk. Can you buy some?", "Would you like ___ cake?", "Are there ___ eggs in the fridge?", "First, ___ the water. Then add the pasta.", "___ the onion into small pieces.", "This is my mum's ___ for soup."],
    answers: ["many", "much", "any", "some", "any", "boil", "Cut", "recipe"] },
  longTask: { instructions: "Use some, any, How much and How many, and five kitchen words.", writing: "Write a recipe for a simple dish you like (50–70 words): what you need and what you do.", minWords: 50 },
  speakingTask: { questions: ["What do you usually cook at home?", "Explain how to make your favourite simple dish."] },
},
/* ---------------------------------------------------------------- 22 */
{
  title: "A different day",
  topic: "Usually I…, but today I'm… · the present simple and the present continuous",
  slidesText: `=== A different day
style: dark
sub: I usually work in the office, but today I'm working from home. Every day — or now? Two present tenses together.

=== TODAY | By the end of this class, you can…
1) choose the present simple (every day) or the present continuous (now)
2) use time words: usually, every day, now, today, at the moment
3) talk about a normal day and a different day
4) ask: What are you doing? / What do you do?

=== WARM-UP | Let's start
- What do you usually do on Monday morning?
- What are you doing right now?
- Is today a normal day for you?

=== NEW WORDS · 1 OF 2 | Time words
| Present simple (habits) | Present continuous (now)
|---|
| every day / every week | now / right now
| usually, often, never | at the moment
| on Mondays | today / this week
| in the morning | Look! / Listen!

=== NEW WORDS · 2 OF 2 | Everyday verbs
| Verb | Example
|---|
| wear | I usually wear a suit. Today I'm wearing jeans.
| work from home | She's working from home today.
| wait for | I'm waiting for the bus.
| have a break | We're having a break.
| sit / stand | He's sitting on the sofa.
| rain / snow | It's snowing!
| visit | I'm visiting my parents this week.
| stay | We're staying in a hotel.

=== EXERCISE 1 | Habit or now?
? Is it a habit or now?
1. every day [habit/now] = habit
2. at the moment [habit/now] = now
3. usually [habit/now] = habit
4. Look! [habit/now] = now
5. on Saturdays [habit/now] = habit
6. right now [habit/now] = now

=== GRAMMAR · PRESENT SIMPLE OR CONTINUOUS? | Every day or now
| Present simple | Present continuous
|---|
| I work in an office. | I'm working from home today.
| She usually wears a dress. | She's wearing jeans today.
| It rains a lot in November. | It's raining now.
| What do you do? (= your job) | What are you doing? (= now)
| Do you drink coffee? | Are you drinking coffee?
> Some verbs are almost never continuous: like, love, want, know, understand, need: I want a coffee (not: I'm wanting).

=== EXERCISE 2 | Choose the right form
? Choose the right answer.
1. I usually [walk/am walking] to work. = walk
2. Look! It [snows/is snowing]! = is snowing
3. She [is working/works] from home today. = is working
4. What [do you do/are you doing]? — I'm a nurse. = do you do
5. Shh! The baby [sleeps/is sleeping]. = is sleeping
6. I [want/am wanting] a cup of tea. = want

=== READING | Not a normal Monday
> Hi Mum! It's Monday, but it isn't a normal Monday.
> Usually I get up at 6, take the bus and work in the office all day. But today I'm working from home, because there's a lot of snow and the buses aren't running.
> At the moment I'm sitting in the kitchen with my laptop. I'm wearing my pyjamas and big socks! My cat is sleeping on my keyboard — she usually sleeps all day on the sofa, but today she wants to help me.
> Outside it's snowing again. The children next door are building a snowman. I usually have lunch with my colleagues, but today I'm making soup.
> Love, Ania

=== READING · QUESTIONS | True or false?
? Read the text. Is it true or false?
1. Ania usually works in the office. [True/False] = True
2. Today she is working from home. [True/False] = True
3. She usually gets up at 8. [True/False] = False
4. She's wearing a suit today. [True/False] = False
5. Her cat usually sleeps on the sofa. [True/False] = True
6. Today she's having lunch with her colleagues. [True/False] = False

=== EXERCISE 3 | Complete
? Write the verb in the present simple or continuous.
1. Ania usually ___ the bus. (take) = takes
2. Today she ___ from home. (work) = 's working / is working
3. Right now her cat ___ on the keyboard. (sleep) = 's sleeping / is sleeping
4. It ___ a lot in winter here. (snow) = snows
5. Today she ___ soup. (make) = 's making / is making

=== SPEAKING · PICTURES | What are they doing?
Your teacher shows photos of people. Say what they're doing now, and guess what they usually do: "She's running in the park. I think she usually runs every morning."

=== SPEAKING · ABOUT YOU | Normal day, different day
- What do you usually do on a Monday?
- What are you doing this week that's different?
- What are your family or friends doing right now, do you think?

=== WRAP-UP | 60 seconds
Compare a normal day and today: "Usually I…, but today I'm…". Say five pairs.`,
  shortTask: { instructions: "Write the verb in the present simple or present continuous.",
    questions: ["I usually ___ coffee in the morning. (drink)", "Look! It ___! (rain)", "She ___ in a bank. It's her job. (work)", "Shh! I ___ on the phone. (talk)", "We ___ to the gym on Mondays. (go)", "What ___ you doing right now?", "Today he ___ a suit — it's a big meeting. (wear)", "I ___ understand this word. Can you help? (not)"],
    answers: ["drink", "'s raining / is raining", "works", "'m talking / am talking", "go", "are", "'s wearing / is wearing", "don't"] },
  longTask: { instructions: "Use the present simple and the present continuous at least four times each.", writing: "Write a message to a friend (50–70 words) about today. What do you usually do? What are you doing today?", minWords: 50 },
  speakingTask: { questions: ["What do you usually do on a weekday?", "What are you doing this week? Is it a normal week?"] },
},
/* ---------------------------------------------------------------- 23 */
{
  title: "Questions, questions",
  topic: "Getting to know people · who, what, where, when, why, how, which",
  slidesText: `=== Questions, questions
style: dark
sub: Where are you from? What do you do? Why are you learning English? Ask the right questions — and get to know people.

=== TODAY | By the end of this class, you can…
1) use question words: who, what, where, when, why, how, which
2) ask How old…? How long…? How much…? What time…?
3) put words in the right order in questions
4) interview your teacher

=== WARM-UP | Let's start
- What's a good first question for a new person?
- What questions do you NOT like?
- Who is the most interesting person you know?

=== NEW WORDS · 1 OF 2 | Question words
| Question word | Asks about | Example
|---|
| who | a person | Who is your best friend?
| what | a thing | What's your name?
| where | a place | Where do you live?
| when | a time | When is your birthday?
| why | a reason (because…) | Why are you learning English?
| how | the way | How do you get to work?
| which | a choice | Which do you prefer, tea or coffee?

=== NEW WORDS · 2 OF 2 | How + …
| Question | Example answer
|---|
| How old are you? | I'm 34.
| How long does it take? | About twenty minutes.
| How much is it? | It's 15 złoty.
| How many brothers have you got? | Two.
| How often do you go? | Once a week.
| What time is it? | It's half past six.

=== EXERCISE 1 | Question words
? Choose the right question word.
1. [Where/When] do you live? — In Kraków. = Where
2. [Who/What] is your teacher? — Mrs Kowalska. = Who
3. [Why/How] are you tired? — Because I worked late. = Why
4. [When/Which] is the meeting? — On Friday. = When
5. How [old/long] are you? — I'm 28. = old
6. How [much/many] is this coffee? — 12 złoty. = much

=== GRAMMAR · QUESTION ORDER | QW + auxiliary + subject + verb
| Question word | Auxiliary / be | Subject | Verb…
|---|
| Where | do | you | live?
| What | does | she | do?
| When | did | they | arrive?
| Why | are | you | learning English?
| Where | are | you | from?
> With be, no do: Where are you from? (not: Where do you are from?)
> Who as the subject: no do: Who lives here? (not: Who does live here?)

=== EXERCISE 2 | The right order
? Choose the right question.
1. [Where do you work?/Where you work?] = Where do you work?
2. [What does she do?/What she does do?] = What does she do?
3. [Where are you from?/Where do you are from?] = Where are you from?
4. [Why are you learning English?/Why you are learning English?] = Why are you learning English?
5. [When did you arrive?/When you arrived?] = When did you arrive?
6. [Who lives next door?/Who does live next door?] = Who lives next door?

=== READING | Meet our new colleague
> This week we interviewed Diego, our new designer.
> Where are you from, Diego? — I'm from Valencia, in Spain.
> Why did you come to Poland? — My wife is Polish. We met in Barcelona five years ago.
> What do you do in your free time? — I play the guitar and I cook a lot of paella!
> How do you get to work? — By bike. It takes about fifteen minutes.
> Which do you prefer, Polish food or Spanish food? — That's a difficult question! I love pierogi, but paella is number one.
> What's the most difficult Polish word for you? — "Szczęście"! It means "happiness" — and I'm very happy here.

=== READING · QUESTIONS | True or false?
? Read the text. Is it true or false?
1. Diego is from Barcelona. [True/False] = False
2. His wife is Polish. [True/False] = True
3. He plays the guitar. [True/False] = True
4. He gets to work by car. [True/False] = False
5. His journey takes about fifteen minutes. [True/False] = True
6. He prefers Polish food to Spanish food. [True/False] = False

=== EXERCISE 3 | Ask Diego
? Write one question word.
1. ___ is Diego from? — Valencia. = Where
2. ___ did he come to Poland? — Because his wife is Polish. = Why
3. ___ does he get to work? — By bike. = How
4. ___ long does it take? — About fifteen minutes. = How
5. ___ does he do in his free time? — He plays the guitar. = What

=== SPEAKING · INTERVIEW | Interview your teacher
Write eight questions with eight different question words. Interview your teacher. Then tell your teacher about a friend or a colleague: "This is Marta. She's from…"

=== SPEAKING · GAME | Twenty questions
Think of a famous person. Your teacher asks yes / no questions (Is it a man? Is he from Europe? Does he sing?) and question-word questions. Can your teacher guess in twenty questions? Then swap.

=== WRAP-UP | 60 seconds
Ask your teacher five questions with five different question words.`,
  shortTask: { instructions: "Write one question word (who, what, where, when, why, how, which), or one word.",
    questions: ["___ do you live? — In Gdańsk.", "___ is your favourite actor? — Meryl Streep.", "___ are you learning English? — For my job.", "___ old is your son? — He's six.", "How ___ is this bag? — 90 złoty.", "How ___ sisters have you got? — Two.", "___ time does the film start? — At eight.", "___ do you prefer, the red one or the blue one?"],
    answers: ["Where", "Who", "Why", "How", "much", "many", "What", "Which"] },
  longTask: { instructions: "Write questions with at least six different question words, and the answers.", writing: "Interview a friend or family member (50–70 words). Write the questions and answers.", minWords: 50 },
  speakingTask: { questions: ["Introduce a friend or a family member: where they're from, what they do, what they like.", "Answer these questions about you: Where are you from? What do you do? Why are you learning English?"] },
},
/* ---------------------------------------------------------------- 24 */
{
  title: "My English story",
  topic: "Looking back and looking forward · course review",
  slidesText: `=== My English story
style: dark
sub: I was a beginner. Now I can talk about my life, my work and my plans. Look back at the course — and plan your next steps.

=== TODAY | By the end of this class, you can…
1) review the main grammar of the A1 course
2) talk about your past, present and future in English
3) say what you can do now
4) make a plan for A2

=== WARM-UP | Let's start
- Why did you start learning English?
- What was difficult at the start? What is easy now?
- What's your favourite English word?

=== NEW WORDS · 1 OF 2 | Learning
| Word or phrase | Example
|---|
| learn / study | I'm learning English. · I study every evening.
| practise | I practise with an app.
| remember / forget | I always forget this word!
| a mistake | Mistakes are OK!
| improve | My English is improving.
| understand | I understand a lot now.
| a goal | My goal is A2.
| proud of | I'm proud of my English.

=== NEW WORDS · 2 OF 2 | Past, present, future
| Time | Example
|---|
| past: was, went, started | I started this course in September.
| present: am, work, am learning | Now I'm learning new words every week.
| can | I can talk about my day.
| future: I'm going to… | I'm going to study A2 next year.
| would like to… | I'd like to visit London.

=== EXERCISE 1 | Learning words
? Choose the right word.
1. I always [forget/remember] new words — I need to write them down. = forget
2. I [practise/proud] English every day with an app. = practise
3. My [goal/mistake] for next year is A2. = goal
4. Don't worry about [mistakes/goals]. Just speak! = mistakes
5. My English is [improving/forgetting]. = improving
6. I'm very [proud of/proud for] my progress. = proud of

=== GRAMMAR · A1 REVIEW | The main structures
| Structure | Example
|---|
| be | I'm Polish. She's a doctor. Are you tired?
| present simple | I work in a bank. She doesn't eat meat.
| present continuous | I'm reading a good book at the moment.
| there is / there are | There's a park near my house.
| can / can't | I can swim, but I can't ski.
| past simple | I visited Paris last year. Did you go out?
| going to | I'm going to study A2.
| would like to | I'd like to travel to Japan.

=== EXERCISE 2 | A1 review
? Choose the right form.
1. She [is/are] a teacher. = is
2. He [doesn't/don't] like coffee. = doesn't
3. Look! The children [are playing/play] in the garden. = are playing
4. [There are/There is] two cafés near my office. = There are
5. I [can't/don't can] drive. = can't
6. We [went/goed] to the sea last summer. = went
7. Next year I'm going [to learn/learn] Spanish. = to learn
8. I'd like [to visit/visiting] New York. = to visit

=== READING | Joanna's English story
> When I started this course in September, I was very nervous. I knew only "hello", "thank you" and "OK". In the first class I didn't say anything!
> Now it's June and my English is much better. I can introduce myself, talk about my family and my job, and order food in a restaurant. Last month I went to Dublin for work, and I spoke English with my colleagues every day. I made a lot of mistakes, but they understood me!
> Every day I practise with an app on the bus, and on Sundays I watch a series in English with subtitles.
> What's next? In September I'm going to start A2. I'd like to read a book in English this summer — a short one!

=== READING · QUESTIONS | True or false?
? Read the text. Is it true or false?
1. Joanna started the course in September. [True/False] = True
2. In the first class she spoke a lot. [True/False] = False
3. She can order food in a restaurant now. [True/False] = True
4. She went to London last month. [True/False] = False
5. She practises with an app on the bus. [True/False] = True
6. She's going to start A2 in September. [True/False] = True

=== EXERCISE 3 | Joanna's story
? Write one word.
1. Joanna ___ very nervous in September. (be) = was
2. Now she ___ talk about her job. = can
3. Last month she ___ to Dublin. (go) = went
4. Every Sunday she ___ a series in English. (watch) = watches
5. In September she's going ___ start A2. = to

=== SPEAKING · LOOK BACK | Then and now
Tell your teacher: one thing you couldn't do in September and can do now; one class you liked; one mistake you often make. Your teacher asks questions.

=== SPEAKING · LOOK FORWARD | Your plan
- What are you going to do to practise English this summer?
- Where would you like to use your English?
- What's your goal for next year?

=== WRAP-UP | 60 seconds
Tell your English story: when you started, what you can do now, and what you're going to do next.`,
  shortTask: { instructions: "Write the right form of the verb in brackets, or one word.",
    questions: ["I ___ a beginner in September. (be)", "Now I ___ talk about my work in English.", "Last year we ___ to Italy. (go)", "She ___ English every day. (practise)", "Look! He ___ a book in English. (read)", "Next year I'm going ___ study A2.", "I'd ___ to visit Canada one day.", "I'm very proud ___ my progress."],
    answers: ["was", "can", "went", "practises", "'s reading / is reading", "to", "like", "of"] },
  longTask: { instructions: "Use the past simple, the present simple, can and going to.", writing: "Write your English story (60–80 words): when you started, what you can do now and your plans.", minWords: 60 },
  speakingTask: { questions: ["What can you do in English now that you couldn't do before?", "What are your plans for learning English next year?", "Which class or topic did you like most? Why?"] },
},
];
