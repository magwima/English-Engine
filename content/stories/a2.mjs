/* Reading: ten A2 stories for every A2 student (Dec 2026). Original stories, 230–310 words each:
   past simple and continuous, going to, comparatives, present perfect for experience; everyday topics.
   Build: node content/stories/build-stories.mjs content/stories/a2.mjs -> content/stories/a2.sql (adds only stories that aren't there yet). */
export const level = "A2";
export const stories = [
{
  id: "story-a2-01", art: "suitcase",
  title: "The Wrong Suitcase",
  description: "After a long flight, Paula takes her suitcase home. But when she opens it, it isn't hers.",
  words: ["to pick up", "by mistake", "to belong to", "a label", "to get in touch", "to swap"],
  body: `Paula was tired. Her flight from Dublin to Katowice was three hours late, and it was nearly midnight when she arrived. At the baggage belt, she saw her black suitcase, picked it up and took a taxi home.

At home, she opened the suitcase. On the top, there was a big pink hat. Under the hat there were two dresses, a pair of very tall boots and a book in Italian.

This wasn't her suitcase.

Paula looked at it again. It was the same colour and the same size. But on the handle there was a small label: "Giulia Romano", with a phone number. She took the wrong suitcase by mistake!

It was too late to call, so she sent a message: "Hi, I think I have your suitcase. Do you have mine?"

At seven in the morning, her phone rang. "Hello? It's Giulia! Yes, I have your suitcase! I'm so sorry. I was very tired too."

Giulia was staying at a hotel in the city centre. She was in Poland for her friend's wedding — and the pink hat was for the wedding.

They met at a café at nine o'clock to swap suitcases. They were both laughing.

"I was going to call the police," said Giulia. "Then I opened your suitcase and found six books, a cheese sandwich and a lot of socks. I thought: this person isn't dangerous."

They had breakfast together and talked for two hours. Giulia was a teacher from Bologna. Paula told her about her job in Dublin.

The next day, Paula bought a bright green label for her suitcase. And in the summer, she went to Bologna to visit her new friend.`,
},
{
  id: "story-a2-02", art: "cup",
  title: "The Best Pierogi in Town",
  description: "An old woman's small restaurant is going to close. Her grandson has an idea.",
  words: ["a recipe", "customers", "to close down", "to post online", "suddenly", "a queue"],
  body: `Mrs Halina had a small restaurant in Rzeszów for thirty years. She made pierogi by hand every morning: with cheese and potato, with meat, with cabbage, and in summer with fresh strawberries. Her recipe was from her mother.

But last year, the restaurant had problems. A big new shopping centre opened near the station, with fast food and bright lights. Young people went there. Every month, there were fewer customers at Mrs Halina's. She was seventy-two, and she was tired. In October, she decided to close down.

Her grandson, Kuba, was nineteen. He studied computer science, and he spent a lot of time on his phone. When he heard the news, he was sad. "Babcia, wait. Give me one week."

The next day, Kuba came to the restaurant with his phone. He filmed his grandmother's hands making pierogi. He filmed the steam from the pot, the melted butter and the fried onions. He filmed Mrs Halina telling the story of her mother's recipe. Then he posted the video online.

On the first day, two hundred people watched it. On the second day, five thousand. By the end of the week, half a million people saw the video.

On Saturday morning, Mrs Halina opened the door and stopped. There was a queue outside her restaurant — a long queue, all the way down the street. Students, families, tourists, and a man from a TV channel.

She made pierogi until ten at night.

The restaurant didn't close. Now Kuba works there at the weekends, and he posts a video every week. Mrs Halina is still tired, but she is happy. She has two young cooks now, and she is teaching them her mother's recipe.`,
},
{
  id: "story-a2-03", art: "train",
  title: "A Conversation on the Night Train",
  description: "On the night train from Kraków to Budapest, an old man tells Tomasz a story he will never forget.",
  words: ["a sleeper train", "a compartment", "to share", "a long time ago", "to get married", "to promise"],
  body: `Tomasz was on the night train from Kraków to Budapest. It was his first time on a sleeper train. His compartment was very small, with two beds, one small table and a window. He was sharing it with an old man.

The old man's name was Ferenc. He was Hungarian, and he spoke Polish quite well. He had a bottle of water, some bread and a very old photo.

"Is that your family?" asked Tomasz.

Ferenc smiled. "That's my wife, Krystyna. This photo is from 1968. She was Polish. I met her on this train."

Tomasz was surprised. "On this train?"

"Yes. A long time ago, I was a student in Kraków. I was going home for Christmas. She was sitting in my compartment, reading a book. We talked all night. In the morning, in Budapest, I asked for her address. She wrote it in my book."

"And then?"

"I wrote her a letter every week for two years. Then I went back to Kraków and asked her to marry me. We got married in 1970. We were married for fifty-one years."

"Were?" asked Tomasz quietly.

"She died two years ago. Before she died, she asked me to make this journey one more time. For her. I promised."

They didn't say anything for a few minutes. The train was moving through the dark countryside. Then Ferenc took out a book. On the first page, in blue ink, there was an address in Kraków.

"Her handwriting," he said.

In the morning, in Budapest, they said goodbye. Tomasz never forgot that night. Now, when he travels by train, he always talks to the person next to him.`,
},
{
  id: "story-a2-04", art: "envelope",
  title: "The Job Interview",
  description: "Daria has an important job interview. Everything goes wrong before she gets there.",
  words: ["a job interview", "nervous", "to spill", "to miss the bus", "to be honest", "to get the job"],
  body: `Daria had a job interview at ten o'clock on Wednesday. It was for a job at a big travel company. She really wanted this job, and she was very nervous.

She got up at six. She ironed her best white shirt, put on her black trousers and practised her answers in front of the mirror.

At eight o'clock, she was drinking coffee in the kitchen when her cat jumped on the table. The coffee went all over her white shirt.

She changed into a blue shirt. It wasn't as nice, but it was clean.

At nine, she ran to the bus stop. She was just in time to see her bus leaving. The next bus was in twenty minutes.

She took a taxi. The traffic was terrible. She arrived at the office at five past ten, with her hair everywhere and her face red.

The manager was a woman called Mrs Kowalczyk. "Good morning. Are you OK?"

Daria thought for a second. Then she decided to be honest. "Not really," she said. "My cat spilled coffee on my shirt, I missed the bus and the taxi was stuck in traffic. I'm sorry I'm late."

Mrs Kowalczyk laughed. "Well, in this job, things go wrong every day. Flights are cancelled, hotels lose bookings, customers are angry. Tell me — what did you do when everything went wrong this morning?"

"I didn't stop," said Daria. "I found a different way."

The interview lasted an hour. It was easier than she expected.

On Friday, Mrs Kowalczyk called. Daria got the job.

She still has the white shirt with the coffee on it. She never wears it, but she keeps it for luck.`,
},
{
  id: "story-a2-05", art: "key",
  title: "The House on the Hill",
  description: "When their grandfather dies, two brothers find an old key and a mystery.",
  words: ["an old key", "to inherit", "to find out", "a drawer", "a secret", "to be locked"],
  body: `When their grandfather died, Adam and Robert inherited his house. It was an old wooden house on a hill outside Nowy Sącz, with a big garden and a view of the mountains. They hadn't been there since they were children.

One Saturday, they drove there to clean the house. It was full of old things: furniture, books, letters, tools and hundreds of jars of honey.

In the kitchen, there was an old desk. In the bottom drawer, Robert found a small iron key with a red ribbon. There was a piece of paper with it. Their grandfather's handwriting said: "For the boys. You know where."

"What does it mean?" asked Adam. "Know where?"

They tried the key in every door in the house. It didn't open anything. They tried the desk, the wardrobe, and the old car in the garage. Nothing.

Then Robert remembered something. When they were children, their grandfather had a wooden box under the big apple tree. It was always locked. "That's for later," he always said, and he laughed.

They ran into the garden. The apple tree was still there, much bigger now. Under the tree, behind some bushes, there was the box. It was old and green, but it was still locked.

The key opened it.

Inside, there were two old pocket knives, two fishing lines and two letters. Each letter started: "If you are reading this, you are grown men now. Go fishing in the river behind the house. It's the best place in the world. I always wanted to take you."

The brothers sat under the tree for a long time.

Then they went fishing. They didn't catch anything, but they decided to keep the house.`,
},
{
  id: "story-a2-06", art: "plane",
  title: "Twenty-Four Hours in Rome",
  description: "Kamil has one day in Rome before his flight home. He wants to see everything — and he learns something about travel.",
  words: ["sightseeing", "to plan", "crowded", "to get lost", "a local", "to relax"],
  body: `Kamil was in Italy for a conference. On the last day, he had twenty-four hours free in Rome before his flight home. He was very excited. He made a plan: the Colosseum at eight, the Vatican at eleven, the Trevi Fountain at three, the Pantheon at five, and dinner near the Spanish Steps.

At eight o'clock, the Colosseum was very crowded. There was a long queue in the hot sun. He waited for two hours. At the Vatican, the queue was even longer. He took a photo of the outside and left.

By two o'clock, he was hot, tired and hungry. He was walking quickly to the Trevi Fountain when he got lost in some small streets. His phone battery was dead.

He stopped in a small square. There was a little café with three tables. An old man was sitting at one table, reading a newspaper.

"Sit down," said the old man in English. "You look like a tourist who is trying to see everything."

Kamil laughed and sat down. The old man's name was Luigi. He ordered two coffees and a plate of bread and tomatoes for them.

"Rome is not a list," said Luigi. "Rome is a place to sit. Look around."

So Kamil looked. The yellow walls. Washing hanging from the windows. Children playing football. A woman singing in a kitchen. He listened to Luigi's stories about the city for three hours.

He didn't see the Trevi Fountain or the Pantheon. But on the plane home, he wasn't sad. It was the best day of his trip.

Now, when Kamil travels, he still makes a plan. But he always leaves one afternoon free — for sitting.`,
},
{
  id: "story-a2-07", art: "umbrella",
  title: "Lost in the Rain",
  description: "A little boy gets lost in a busy market in the rain. A street seller helps him find his mother.",
  words: ["to get lost", "a market", "a stall", "to cry", "to shout", "to be relieved"],
  body: `It was Saturday morning, and the market in Bucharest was very busy. There were stalls with fruit, vegetables, flowers, cheese and old books. Maria was there with her son, Andrei. He was five years old.

Then it started to rain. Everyone opened their umbrellas, and suddenly the market was a sea of umbrellas — black, blue, red, green. Maria stopped to buy tomatoes. When she turned around, Andrei wasn't there.

Andrei was standing between two stalls. He couldn't see his mother. He could only see umbrellas and legs. He started to cry.

A man at a flower stall saw him. His name was Mr Popescu, and he sold flowers at the market every Saturday for forty years.

"Hello," he said. "Are you lost?"

Andrei nodded. "I can't find my mama."

"What colour is her umbrella?"

Andrei thought. "Yellow. With white flowers."

Mr Popescu smiled. He lifted Andrei and put him on his shoulders. "Now you are the tallest person in the market. Look for the yellow umbrella."

Andrei looked. Black, blue, red, green, black, black...

"There!" he shouted. "YELLOW!"

Mr Popescu shouted too, very loudly: "MADAM WITH THE YELLOW UMBRELLA!"

Everyone at the market turned around. The yellow umbrella stopped. Maria ran to them. She was so relieved that she cried too.

"Thank you, thank you!" she said.

Mr Popescu gave Andrei a small sunflower. "For next time," he said. "Stay close to your mama's umbrella."

Every Saturday after that, Maria and Andrei bought flowers from Mr Popescu. Andrei always chose a sunflower.`,
},
{
  id: "story-a2-08", art: "shoe",
  title: "Ten Thousand Steps",
  description: "Leszek's doctor tells him to walk more. He decides to walk to work — and everything changes.",
  words: ["healthy", "to get fit", "to walk to work", "to notice", "a habit", "to feel better"],
  body: `Leszek was forty-five, and he worked in an office in Łódź. Every day, he drove to work, sat at his desk for nine hours, drove home and sat on the sofa. At the weekends, he watched football and ate crisps.

In March, he went to the doctor because he was always tired.

"You need to move more," said the doctor. "Try to walk ten thousand steps every day."

"Ten thousand?" said Leszek. "That's crazy."

But he bought some comfortable shoes and downloaded an app. The next Monday, he left his car at home and walked to work. It was four kilometres. It took fifty minutes. When he arrived, he was hot and his legs hurt. His colleagues laughed.

On Tuesday, it was a little easier. On Wednesday, it was raining, but he walked anyway.

After two weeks, he started to notice things. There was a bakery on the corner where they made fresh bread at seven o'clock. There was a park with a lake and some ducks. There was an old man who walked a very small dog every morning at the same time. They started to say "Good morning" to each other.

After two months, Leszek didn't need the app. Walking was a habit. He felt better. He slept better. He wasn't tired all the time. He lost eight kilos.

Then something unexpected happened. His colleague, Basia, asked, "Can I walk with you? I live near you." Then another colleague asked. Now, every morning, five people from the office walk to work together.

Last month, the doctor checked Leszek again. "What happened?" she asked. "You're a different man."

Leszek smiled. "I bought some new shoes."`,
},
{
  id: "story-a2-09", art: "postcard",
  title: "A Postcard from 1985",
  description: "A postcard arrives at a house in Gdynia — thirty-eight years late.",
  words: ["to arrive", "late", "a postcard", "to be delivered", "to look for", "to recognise"],
  body: `One morning in April, a postcard arrived at Zofia's flat in Gdynia. On the front, there was a picture of the beach in Sopot. On the back, someone wrote: "Dear Jadzia, the weather is wonderful. I miss you. See you on Sunday. Love, Edek." The date on the stamp was 12 July 1985.

There was a note from the post office with it: "We are sorry. This postcard was found behind an old machine during repairs."

Zofia didn't know any Jadzia or Edek. She moved into this flat in 2010. But she was curious. Who were these people? Were they still alive?

She posted a photo of the postcard on a local Facebook group: "Do you know Jadzia and Edek? They lived at this address in 1985."

The next day, she had two hundred comments. Many people wanted to help. A woman remembered a Jadwiga who worked at the bakery. A man said that his father knew an Edward who played the accordion.

After a week, a young man sent her a message. "I think Jadzia is my grandmother. Her name is Jadwiga Nowicka. She lived at your address until 1990. My grandfather's name was Edward. He died in 2015."

Zofia took the postcard to Jadwiga's house. She was eighty-one years old. When she saw the postcard, she put her hand on her heart.

"This is Edek's writing," she said. "I remember that summer. He was working in Sopot, and I was here with our baby. I waited for a letter every day. I thought he forgot."

She read the postcard again and again. Then she laughed and cried at the same time.

"Thirty-eight years late," she said. "But it arrived."`,
},
{
  id: "story-a2-10", art: "mountain",
  title: "The Snowman Competition",
  description: "A small village in the mountains has a snowman competition every winter. This year, there's a new family.",
  words: ["a competition", "a winner", "to build", "to join", "to feel welcome", "a neighbour"],
  body: `Every winter, the small village of Brzegi, near the Tatra mountains, has a snowman competition. It's on the first Sunday of January. Every family builds a snowman in front of their house, and the winner gets a big cake from the village bakery.

This year, there was a new family in the village. The Shevchenkos came from Ukraine in the spring: Oksana, her husband Ivan, and their twin daughters, who were eight. The girls went to the village school and learned Polish very quickly. But Oksana and Ivan didn't know many people. They often felt alone.

In December, the girls came home from school very excited. "Mama! There's a snowman competition! Can we join?"

Oksana wasn't sure. "It's for the village families," she said.

But on Sunday morning, the girls were already outside in the snow. Ivan went to help them. Then Oksana went too.

They built the biggest snowman in the village. It had a carrot nose, black buttons made of stones and Ivan's old hat. Then the girls had an idea. They gave the snowman a scarf in blue and yellow, and next to it they built a smaller snowman with a red and white scarf. The two snowmen were holding hands.

People walked past and stopped. They took photos. An old neighbour, Mrs Gąsienica, came out with hot tea for everyone.

In the afternoon, the judges came. They looked at all the snowmen for a long time. Then they announced the winner: the Shevchenko family.

The whole village clapped.

That evening, Oksana shared the cake with all the neighbours. For the first time, she felt really welcome. Now, she's helping to organise next year's competition.`,
},
];
