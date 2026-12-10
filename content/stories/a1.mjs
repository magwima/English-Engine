/* Reading: ten A1 stories for every A1 student (Dec 2026). Original stories, 160–230 words each:
   present simple, "there is / are", "can", simple past only where it is very common; short sentences.
   Build: node content/stories/build-stories.mjs content/stories/a1.mjs -> content/stories/a1.sql (adds only stories that aren't there yet). */
export const level = "A1";
export const stories = [
{
  id: "story-a1-01", art: "cup",
  title: "Anna's Favourite Café",
  description: "Every morning, Anna goes to the same small café. One day, something is different.",
  words: ["every morning", "a waiter", "a cup of", "usually", "today", "friendly"],
  body: `Anna lives in Kraków. She is thirty years old and she works in a bank. Every morning, she goes to a small café near her office. The café is called "Mała Kawa".

Anna usually arrives at half past seven. She sits by the window. The waiter's name is Piotr. He is tall and friendly, and he always says, "Good morning, Anna! A cup of coffee with milk?" Anna always says, "Yes, please." She drinks her coffee and reads the news on her phone. Then she goes to work.

Today is different. Anna arrives at half past seven, but Piotr isn't there. There is a new waitress. Her name is Zofia.

"Good morning," says Zofia. "What would you like?"

Anna is surprised. "A cup of coffee with milk, please," she says. "Where is Piotr?"

Zofia smiles. "Piotr is on holiday. He is in Spain this week. But he left a note for you."

She gives Anna a small piece of paper. It says: "Anna — coffee with milk, by the window, every day at 7:30. She likes the small cake on Fridays."

Anna laughs. Today is Friday.

Zofia brings her a coffee with milk and a small cake. "It's on the house," she says.

Anna thinks it is a very good morning.`,
},
{
  id: "story-a1-02", art: "key",
  title: "Where Are My Keys?",
  description: "Tomek is late for work, and he can't find his keys. His little daughter can help.",
  words: ["late", "to look for", "under", "on the table", "in my pocket", "to find"],
  body: `It is Monday morning. Tomek is late for work. His bus is at eight o'clock, and it is ten to eight now. He has his bag, his phone and his coat. But where are his keys?

"Where are my keys?" he says. He looks on the table in the kitchen. They aren't there. He looks under the sofa. There is a sock and an old pen, but there are no keys.

He looks in his coat. He looks in his bag. He looks in the bathroom and in the bedroom. Nothing.

His daughter, Lena, is five years old. She is eating her breakfast. She watches her father. He runs from room to room.

"Tata," she says.

"Not now, Lena. I'm late. I can't find my keys!"

"Tata," she says again.

"What?"

"Your keys are in your hand."

Tomek looks at his hand. He has his phone in one hand and, yes, his keys in the other hand. They were there all the time.

Lena laughs and laughs. Tomek laughs too. He gives her a big kiss.

"Thank you, Lena. You are very clever."

He runs to the bus stop. The bus is late too, so he is happy.

In the evening, Tomek puts a small box by the door. On the box, Lena writes: "KEYS". Now, every day, the keys go in the box.`,
},
{
  id: "story-a1-03", art: "train",
  title: "The Wrong Train",
  description: "Marek wants to go to Gdańsk to see his grandmother. But is he on the right train?",
  words: ["a ticket", "a platform", "to get on", "to get off", "the next station", "a mistake"],
  body: `Marek is a student. He lives in Warsaw. This weekend, he wants to visit his grandmother. She lives in Gdańsk, near the sea.

On Saturday morning, Marek goes to the station. He buys a ticket to Gdańsk. The train is at nine o'clock from platform four. He is very tired, because he was at a party last night. He gets on the train, finds a seat and falls asleep.

When he wakes up, it is eleven o'clock. He looks out of the window. There are mountains. There is snow.

"That's strange," he thinks. "There are no mountains near Gdańsk."

A woman sits next to him. She has a big bag and a pair of skis.

"Excuse me," says Marek. "Is this the train to Gdańsk?"

The woman laughs. "No! This is the train to Zakopane. Gdańsk is in the north. Zakopane is in the south."

Marek is very red. It is a big mistake. He gets off at the next station and calls his grandmother.

"Babcia, I'm sorry. I'm on the wrong train. I'm near the mountains!"

His grandmother laughs. "Oh, Marek! Just like your grandfather. He did the same thing in 1975."

Marek gets the next train back to Warsaw, and then the train to Gdańsk. He arrives at nine o'clock in the evening. His grandmother has soup and cake for him. And this time, he stays awake.`,
},
{
  id: "story-a1-04", art: "umbrella",
  title: "The Yellow Umbrella",
  description: "It's raining, and Ewa has a big yellow umbrella. A stranger at the bus stop doesn't have one.",
  words: ["it's raining", "a bus stop", "wet", "to share", "a stranger", "next week"],
  body: `It is Tuesday afternoon, and it is raining. It is raining a lot. Ewa is at the bus stop. She has a big yellow umbrella. It is her favourite umbrella.

A man comes to the bus stop. He doesn't have an umbrella. He doesn't have a coat. He is very wet. His hair is wet, his shirt is wet, and his shoes are wet.

Ewa looks at him. He looks sad.

"Would you like to share my umbrella?" she asks.

"Oh, yes, please! Thank you," he says.

They stand under the yellow umbrella. His name is Adam. He is a teacher at the school on Długa Street. Ewa is a nurse at the hospital. They talk about the weather, about their jobs, about their favourite food. Adam likes pizza. Ewa likes pierogi.

The bus is late. They talk for twenty minutes. Ewa doesn't mind. She thinks Adam is funny.

The bus comes. Ewa and Adam get on the bus. Adam gets off at the school. Ewa gets off at the hospital.

Next Tuesday, it is sunny. Ewa is at the bus stop. Adam comes. He has a big yellow umbrella.

"It isn't raining," says Ewa.

"I know," says Adam. "But now I have an umbrella. Would you like to have coffee with me?"

Ewa smiles. "Yes, please."`,
},
{
  id: "story-a1-05", art: "shoe",
  title: "New Shoes",
  description: "Kasia buys beautiful new shoes for a party. There is only one small problem.",
  words: ["to buy", "a size", "too small", "comfortable", "a party", "to dance"],
  body: `Kasia has a party on Saturday. It is her friend Ola's birthday. Kasia wants new shoes for the party.

On Friday, she goes to a shoe shop in the city centre. There are a lot of shoes: black shoes, white shoes, red shoes, shoes for sport and shoes for parties. Kasia sees a pair of beautiful red shoes. She loves them.

"Can I try these, please?" she asks.

"Of course. What size?" says the shop assistant.

"Thirty-eight."

"Sorry, we only have thirty-seven."

Kasia tries the shoes. They are a little small. But they are very beautiful. "They're OK," she says. She buys them.

On Saturday, she goes to the party in her new red shoes. Everyone says, "Kasia, your shoes are beautiful!" She is very happy.

Then the music starts. Kasia loves dancing. She dances for ten minutes. Her feet hurt. She dances for twenty minutes. Her feet really hurt. After thirty minutes, she can't dance. She sits on a chair.

Ola comes and sits next to her. "What's wrong?"

"My shoes are too small," says Kasia. "They're beautiful, but they aren't comfortable."

Ola laughs. She goes to her bedroom and comes back with a pair of old white trainers. "Size thirty-eight," she says.

Kasia puts on the trainers. They are very comfortable. She dances all night.`,
},
{
  id: "story-a1-06", art: "suitcase",
  title: "A Big Suitcase",
  description: "Grandpa Józef visits his son in London. His suitcase is very, very heavy. What is inside?",
  words: ["heavy", "an airport", "inside", "to open", "a present", "a son"],
  body: `Józef is seventy-five years old. He lives in a small village in Poland. His son, Paweł, lives in London with his wife and two children. Józef visits them every December.

This year, Józef has a very big suitcase. It is very, very heavy.

At the airport in Kraków, the woman at the desk looks at the suitcase. "Twenty-nine kilos," she says. "That's a lot. What's inside?"

"Presents," says Józef, and he smiles.

In London, Paweł meets his father at the airport. He takes the suitcase. "Tata! What's in here? Stones?"

"Presents," says Józef again.

At home, the children are very excited. "Open it, Dziadek! Open it!"

Józef opens the suitcase. Inside, there are two jars of honey from his bees. There are five kilos of apples from his garden. There is a big piece of smoked cheese from the market. There is bread from the village bakery. There are three jars of pickled cucumbers, a box of pierogi, and a big poppy seed cake.

There are only two shirts and one pair of trousers for Józef.

Paweł's wife laughs. "There are shops in London, you know."

"Yes," says Józef. "But they don't have my apples."

That evening, they eat everything. The children love the cake. Paweł eats the pickled cucumbers and closes his eyes. "It tastes like home," he says.`,
},
{
  id: "story-a1-07", art: "book",
  title: "My English Notebook",
  description: "Magda is fifty-two and starts learning English. Every day she writes one sentence in a notebook.",
  words: ["to learn", "a notebook", "a sentence", "every day", "a word", "to remember"],
  body: `Magda is fifty-two years old. She lives in Lublin with her husband and their old cat, Pan Mruczek. She works in a flower shop.

Her daughter, Ania, lives in Ireland. Ania's husband is Irish. His name is Liam. He doesn't speak Polish, and Magda doesn't speak English. When they visit, Magda and Liam smile a lot, but they can't talk.

In January, Magda decides to learn English. She buys a small green notebook. Every day, she learns new words and writes one sentence in English.

On the first day, she writes: "My name is Magda."

On the second day: "I have a cat."

After one week: "I work in a flower shop. I like roses."

Some days are difficult. She can't remember the words. English is strange: "knife" has a "k", but you don't say it! But she writes one sentence every day.

In July, Ania and Liam come to Lublin. At the airport, Magda takes a deep breath.

"Hello, Liam," she says. "How are you? Was your flight OK? I am very happy to see you."

Liam's mouth is open. Then he gives her a big hug. "Magda! Your English is great!"

That evening, they talk for two hours. It isn't perfect, but it doesn't matter.

Magda's notebook is full now. She has a new one. It is blue.`,
},
{
  id: "story-a1-08", art: "mountain",
  title: "A Day in the Mountains",
  description: "Three friends walk in the mountains. The weather is beautiful — then it changes.",
  words: ["a map", "a path", "sunny", "cold", "a hut", "hot chocolate"],
  body: `It is Saturday, and it is sunny. Ola, Bartek and Kuba are friends. They are in Zakopane for the weekend. Today, they want to walk in the mountains.

At eight o'clock, they start. They have a map, water, sandwiches and chocolate. The path is easy at first. There are trees and a small river. The birds are singing.

"This is beautiful," says Ola.

After two hours, the path is more difficult. There are big stones. They are tired, but they are happy. At twelve o'clock, they sit and eat their sandwiches. They can see all the mountains.

Then Kuba looks at the sky. "Look. Black clouds."

The weather changes very fast. The wind is strong. It is cold. Then it starts to rain, and then it starts to snow — in June!

"What can we do?" says Bartek.

Ola looks at the map. "There is a mountain hut. It is near, about twenty minutes."

They walk fast. They are wet and cold. Then they see a small wooden house with a light in the window.

Inside the hut, it is warm. There is a big fire. There are a lot of people: walkers, families, an old man with a dog. A woman gives them three cups of hot chocolate.

They sit by the fire and drink. Outside, it snows. Inside, everyone talks and laughs.

"This is the best part of the day," says Kuba.`,
},
{
  id: "story-a1-09", art: "envelope",
  title: "A Letter for Mrs Nowak",
  description: "A young postman has a letter for an old woman. She doesn't get many letters.",
  words: ["a postman", "a letter", "an address", "to wait for", "alone", "to write back"],
  body: `Michał is twenty-two years old. He is a postman in a small town. Every day, he takes letters to people's houses.

Mrs Nowak lives at number twelve, Lipowa Street. She is eighty-eight years old. She lives alone with a lot of plants. Every day, she waits at her window for the postman. But she doesn't get letters. Only bills.

"Nothing for you today, Mrs Nowak," Michał says every day. "Sorry."

"Never mind," she says. "Maybe tomorrow."

One day in December, there is a letter for Mrs Nowak. A real letter, with a stamp from Canada and a beautiful handwritten address.

Michał runs to number twelve. "Mrs Nowak! A letter for you! From Canada!"

Mrs Nowak opens the letter. Her hands are shaking. She reads it, and then she starts to cry.

"Is everything OK?" asks Michał.

"Yes," she says. "It's from my brother, Stefan. He lives in Toronto. We are old, and we don't write. Fifty years! Now he writes to me."

"That's wonderful!" says Michał.

"But my eyes are bad. Can you help me write back?"

So, every Friday after work, Michał sits in Mrs Nowak's kitchen. She talks, he writes. She gives him tea and cake.

Now, every month, there is a letter from Canada for number twelve, Lipowa Street. And every month, Mrs Nowak is waiting at the window.`,
},
{
  id: "story-a1-10", art: "plane",
  title: "My First Flight",
  description: "Jan is forty and he is afraid of flying. Today, he must get on a plane.",
  words: ["afraid of", "a plane", "a seat", "to fly", "a window", "the clouds"],
  body: `Jan is forty years old. He is a mechanic in Poznań. He likes cars, football and fishing. He doesn't like planes. He is afraid of flying. He never flies. He goes on holiday by car.

But this year, his sister is getting married. The wedding is in Barcelona. It is very far by car — two days. Jan must fly.

On the day of the flight, Jan is very nervous. At the airport, he drinks three coffees. He doesn't eat. His hands are cold.

On the plane, his seat is by the window. "Oh no," he thinks. Next to him, there is a little girl. She is about seven years old.

"Is this your first time on a plane?" she asks.

"Yes," says Jan. "I'm afraid."

"Don't be afraid," says the girl. "I fly a lot. My dad lives in Spain. Give me your hand."

The plane starts. It is very loud. Jan closes his eyes. The girl holds his hand. "Look!" she says. "Open your eyes!"

Jan opens his eyes and looks out of the window. The plane is above the clouds. The sun is shining. The clouds are white, like snow. It is beautiful.

"Wow," he says.

The flight is two hours and thirty minutes. Jan and the girl talk all the time. Her name is Zosia.

At the wedding, his sister asks, "How was the flight?"

Jan smiles. "Fantastic. I want to fly again."`,
},
];
