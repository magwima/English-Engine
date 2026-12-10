/* Reading: ten B1 stories for every B1 student (Dec 2026). Original stories, 280–380 words each.
   Build: node content/stories/build-stories.mjs content/stories/b1.mjs -> content/stories/b1.sql (adds only stories that aren't there yet). */
export const level = "B1";
export const stories = [
{
  id: "story-b1-01", art: "cup",
  title: "The Café That Paid It Forward",
  description: "A tired student, a strange coffee bill, and a habit that spread across a whole street in Kraków.",
  words: ["make someone's day", "a gesture", "pay for", "a regular", "a stranger", "hesitate"],
  body: `Ola was twenty-two, tired and almost out of money. It was the end of the month, and she had exactly nine złoty in her pocket. She went into a small café near her university, ordered the cheapest coffee and opened her purse.

"It's already paid," said the barista, a tall man called Tomek.

"Sorry?"

"The man before you paid for two. He said: give it to the next person who looks like they need it." Tomek smiled. "You looked like you needed it."

Ola laughed, a little embarrassed. She looked around, but the man was gone. It was such a small gesture, but it really made her day. She sat by the window and finished her essay in two hours, which never happened.

The next week she had her first salary from a part-time job. She went back to the café, ordered one coffee and paid for two. "For the next person," she said. Tomek wrote "1 coffee waiting" on a little blackboard by the till.

Something strange happened after that. People saw the blackboard and asked about it. Some of them paid for a coffee too. A builder paid for five. An old lady paid for one every Friday. Students, nurses and a homeless man called Pan Józef started to come in and ask, a bit shyly, "Is there a coffee waiting?"

Tomek told the story to the owner of the bakery next door, and soon the bakery had a blackboard too: "1 bread roll waiting." Then the flower shop: "1 tulip waiting — for someone who needs a smile."

Two years later, a local newspaper wrote about "the street that pays it forward". The journalist wanted to find the first man, the one who started it all. Nobody knew his name.

Ola is a teacher now. She still goes to the café on the last day of every month, when she knows students have no money. She doesn't hesitate. She pays for two, and she never waits to see who gets the second one.`,
},
{
  id: "story-b1-02", art: "envelope",
  title: "The Wrong Candidate",
  description: "An HR manager is about to reject a job application — until one small detail changes her mind.",
  words: ["a CV", "an interview", "reject", "on second thought", "a change of heart", "experience"],
  body: `Agnieszka had been an HR manager for eleven years, and she could read a CV in thirty seconds. On Monday morning she had sixty-three applications for one job: office coordinator at a logistics company in Wrocław.

By eleven o'clock she had a "yes" pile of six and a "no" pile of fifty-seven. She was about to send the rejection emails when one CV fell off the desk.

It belonged to Marek, forty-eight years old. For twenty years he had been a bus driver. No office experience, no degree, and a strange photo of himself wearing a bus driver's hat. She had rejected him in three seconds.

On second thought, she picked it up and read it again, slowly this time. Under "Achievements" Marek had written: "In twenty years, I was never late. I learned the names of 400 regular passengers. When the route changed, I made a map for the old people on my bus, because the company's map was too small to read."

Agnieszka sat back in her chair. The job was not really about computers. It was about organising people, remembering details and solving problems before anyone noticed them. She had just read the best description of an office coordinator she had ever seen — from a man who had never worked in an office.

She moved Marek's CV to the "yes" pile. Her colleague laughed. "A bus driver? Seriously?"

The interview was unusual. Marek was nervous, and he didn't know some words, like "stakeholder". But when Agnieszka asked, "What would you do if two managers wanted the same meeting room at the same time?", he smiled. "That's easy. That's every day on the number 14 bus."

He got the job. Three years later, he runs the whole office, and the managers say they don't know how they lived without him.

Agnieszka changed one thing in her work after that. Now she never rejects anyone in the first thirty seconds. "I had a change of heart about CVs," she says. "A CV tells you what people did. It doesn't always tell you what they can do."`,
},
{
  id: "story-b1-03", art: "suitcase",
  title: "The Suitcase from Lisbon",
  description: "Two identical suitcases, one airport, and a mistake that ends in a wedding invitation.",
  words: ["identical", "luggage", "by mistake", "it dawned on me", "a close call", "return"],
  body: `When Kasia landed in Lisbon, she was tired and in a hurry. She took her black suitcase from the luggage belt, jumped into a taxi and went straight to her hotel. It was only when she opened it that it dawned on her: these were not her clothes.

Instead of her summer dresses, there was a man's grey suit, three white shirts, a pair of very shiny shoes and a small velvet box. Inside the box was a ring.

Kasia sat on the bed. Somewhere in Lisbon, a man had her suitcase, full of her sandals and her sun cream, and she had his ring. She looked at the label. It said "D. Ferreira" and a phone number.

She called. A man answered in a panic, speaking very fast Portuguese, then English. "Do you have a black suitcase? With a ring? Please tell me you have the ring!"

His name was Duarte. He was getting married on Saturday — in two days. He had flown back from a work trip in Warsaw, and their suitcases were identical. He had been to the airport twice and called the airline five times.

"Don't worry," said Kasia. "Your ring is safe. And I'd really like my sandals back."

They met in a café by the river an hour later. Duarte almost cried when he saw the box. "You could have kept it," he said. "Nobody would know."

"I would know," said Kasia.

He insisted on paying for her dinner, and while they ate, he told her about his fiancée, Inês, and how they met in a bookshop. Kasia told him about her job and her first time in Portugal. They laughed about the identical suitcases. It had been a close call for him — and a lucky one for her, because by the end of the evening she had a list of the best places in Lisbon that no tourist ever finds.

On Friday, a card arrived at her hotel. It was a wedding invitation, with a note: "The woman who saved our wedding must be at our wedding."

She went. She danced until two in the morning. Now she ties a bright yellow ribbon to every suitcase she owns.`,
},
{
  id: "story-b1-04", art: "train",
  title: "The Last Train to Gdańsk",
  description: "A missed train, an angry passenger, and a conductor who decides to bite his tongue.",
  words: ["bite your tongue", "in the heat of the moment", "apologise", "a conductor", "delayed", "kind"],
  body: `It was eleven at night at Warsaw Central, and the last train to Gdańsk was forty minutes late. The platform was cold and full of tired, angry people.

When the train finally arrived, a man in an expensive coat ran to the conductor, Pan Stefan, and started shouting. He had an important meeting at eight in the morning. The train company was a joke. The country was a joke. And Pan Stefan, personally, was the biggest joke of all.

Pan Stefan had worked on trains for thirty years. He had heard worse. He wanted to tell the man that he wasn't the train driver, that he hadn't caused the delay and that he had a family too, waiting for him at home. Instead, he bit his tongue.

"I'm very sorry, sir," he said. "It's a terrible night. Let me find you a quiet seat."

He found the man a seat in an empty compartment. Later, he brought him a cup of tea from his own flask. The man didn't say thank you. He just took the tea and looked out of the window.

At two in the morning, somewhere near Malbork, the man came to find him. He looked different — smaller, somehow.

"I want to apologise," he said. "I said those things in the heat of the moment. The meeting tomorrow is with a doctor. My wife is in hospital in Gdańsk. I'm scared, and I shouted at the first person I saw."

Pan Stefan nodded. "I know," he said. "Nobody shouts like that about a train."

They talked until the train arrived, about hospitals, about wives, about the sea. When they got off, the man shook his hand for a long time.

Three months later, a letter arrived at the train company's office, addressed to "the conductor with the tea, the 22:15 to Gdańsk". The man's wife was home and well. Inside the envelope was a photo of the two of them on the beach in Sopot, and one line: "Thank you for not shouting back."

Pan Stefan keeps the photo in his uniform pocket. On bad nights, when someone shouts at him, he touches it, and he bites his tongue.`,
},
{
  id: "story-b1-05", art: "mountain",
  title: "Sixty Seconds on Kasprowy",
  description: "Two friends, a beautiful mountain, and the one-minute decision that saved them both.",
  words: ["a split-second decision", "a storm", "turn back", "think twice", "the top", "safe"],
  body: `Marta and her best friend Julia had planned the hike for months. They wanted to walk from Zakopane to the top of Kasprowy Wierch and see the sunrise over the Tatra mountains. They started at four in the morning, with head torches, sandwiches and a lot of excitement.

At first the weather was perfect. The sky was clear and the stars were incredibly bright. By seven they could see the top — only forty minutes away.

Then Marta noticed the clouds. They were dark grey, and they were moving fast from the west. The wind became colder. In the distance, there was a sound like a heavy truck: thunder.

"It's fine," said Julia. "We're almost there. We'll be at the top in forty minutes, and there's a café. We can wait inside."

Marta stopped. She remembered something her grandfather, a mountain guide, always said: "The mountain will still be there tomorrow. Make sure you are too." In the Tatras, storms come quickly, and the top of a mountain is the worst place to be when lightning starts.

"Julia, I think we should go back."

"Are you serious? After three hours?"

They argued for a minute. It was the longest minute of their friendship. Then Julia looked at the sky again, and she didn't need to think twice. "OK," she said. "Let's go. Fast."

They turned back and walked down quickly. Twenty minutes later, the storm hit. The rain was so heavy that they could hardly see. They waited it out under the roof of a mountain hut, wet and shaking, drinking hot tea.

That evening they read the news. Lightning had hit the ridge near the top of Kasprowy at the exact time they would have been there. Several hikers were taken to hospital. Fortunately, nobody died.

Julia was quiet for a long time. Then she said, "Thank you for being boring."

They went back the next summer, on a perfect day, and watched the sunrise from the top. Marta took a photo of Julia with her arms in the air. Julia still calls it "the photo that almost didn't happen".`,
},
{
  id: "story-b1-06", art: "postcard",
  title: "The Postcard from 1998",
  description: "A postcard arrives twenty-eight years late — and brings two old friends back together.",
  words: ["get in touch", "lose touch", "a postcard", "nostalgic", "a reunion", "regret"],
  body: `One Tuesday morning, Ewa found a strange postcard in her letterbox. On the front, there was a faded photo of the Eiffel Tower. On the back, someone had written in blue pen: "Ewa! Paris is amazing. I miss you already. Write back!! Love, Sylwia. 14 July 1998."

There was a short note from the post office: they had found the card behind an old sorting machine during building work, and they were very sorry for the delay.

Ewa sat down on the stairs. Sylwia. They had been best friends at school in Łódź — completely inseparable. In the summer of 1998, Sylwia's family moved to France. They promised to write every week. But Sylwia never wrote, or that's what Ewa believed. She was hurt, then angry, then she just forgot. They lost touch.

Now, twenty-eight years later, she understood. Sylwia had written. The card had been lost. And Sylwia had probably waited for an answer that never came, and thought that Ewa didn't care.

Ewa felt nostalgic and sad at the same time. That evening she searched for Sylwia online. It took two hours, three wrong Sylwias and one very confused woman in Marseille, but finally she found her: a dentist in Lyon, with two teenage sons and the same big smile.

Ewa wrote a long message. She attached a photo of the postcard. "I'm sorry I never answered," she wrote. "I only got your card today."

The answer came at midnight. "Ewa!!! I can't believe it. I thought you were angry with me. I've regretted not calling you for twenty-eight years."

They talked on video for three hours that weekend, laughing and crying. They talked about teachers, first boyfriends, their parents and the songs they used to listen to.

In the spring, they had a reunion in Paris. They stood in front of the Eiffel Tower and asked a tourist to take their photo. Then Ewa wrote a postcard to Sylwia and gave it to her by hand. "Just to be safe," she said.`,
},
{
  id: "story-b1-07", art: "key",
  title: "The Key under the Mat",
  description: "A new neighbour, a locked door and a question: how much do you trust a stranger?",
  words: ["a neighbour", "trust", "lock yourself out", "borrow", "suspicious", "get to know"],
  body: `When Daniel moved into his new flat in Poznań, he didn't know anyone in the building. People said "dzień dobry" on the stairs, but nobody stopped to talk. His neighbour across the hall was an older woman, Pani Krystyna, who always looked at him a little suspiciously through her glasses.

One rainy Friday evening, Daniel came home from work and realised he had locked himself out. His keys were on the kitchen table, he could see them through the window. His phone battery was dead. The locksmith would cost three hundred złoty, and he couldn't even call one.

He knocked on Pani Krystyna's door. She opened it just a little. "Yes?"

He explained, feeling stupid. She listened, then she disappeared. A minute later she came back with a towel, a phone charger and a cup of tea. "Come in," she said. "You can't wait on the stairs like a cat."

While his phone charged, they talked. She had been a chemistry teacher for forty years. Her husband had died five years before, and her son lived in Canada. She showed him photos of her grandchildren, who called her "Babcia" with a funny accent.

The locksmith came at nine and opened the door in two minutes. When Daniel went to say goodbye, Pani Krystyna gave him something: a spare key to her own flat.

"I'm old," she said. "If one day I don't answer the door, I want someone to check. And you should give me a key too. You obviously need a responsible adult."

Daniel laughed. He thought twice about it — did he really trust a woman he had known for three hours? Then he went to the hardware shop the next day and had a key cut for her.

That was four years ago. They have used the keys many times: when he went on holiday and she watered his plants, when she was ill and he brought her soup, and once when she locked herself out and he finally had the chance to bring her a towel.

Now, on Sundays, they have lunch together. She still corrects his grammar when he talks about chemistry.`,
},
{
  id: "story-b1-08", art: "umbrella",
  title: "The Umbrella Exchange",
  description: "A rainy Monday, a broken umbrella and a stranger who refuses to say goodbye to his.",
  words: ["pouring with rain", "share", "a gesture", "awkward", "give back", "feel sorry for"],
  body: `It was pouring with rain in Rzeszów, the kind of rain that comes sideways. Anna was standing at a bus stop with an umbrella that had just turned inside out and broken. She was wet, late for a job interview and close to tears.

A man in a long coat was standing next to her under a huge green umbrella. He looked at her broken one and said, "That's not an umbrella any more. That's modern art."

She laughed despite everything. He moved closer so that his umbrella covered them both. It was a little awkward — two strangers standing shoulder to shoulder, saying nothing. The bus was late.

"Where are you going?" he asked.

"To an interview. At the bank on Grunwaldzka Street. I look like I swam there."

When the bus came, he got on with her. He got off at her stop, even though it wasn't his. He walked her to the door of the bank, under the green umbrella, and then he did something strange: he gave it to her.

"I can't take your umbrella," she said.

"You can give it back," he said. "Leave it at the café on the corner. Tell them it's for Piotr." And he walked away into the rain with no umbrella at all.

The interview went well. She got the job. That afternoon she took the green umbrella to the café on the corner. The waitress smiled when Anna said "for Piotr".

"He does this all the time," the waitress said. "He saw someone getting wet, felt sorry for them and gave them his umbrella. We have a box of umbrellas here that people brought back. He buys a new one every time."

Anna looked at the box. There were at least fifteen umbrellas inside, and a little sign: "Need one? Take one. Bring it back when the sun comes out."

Now Anna works at the bank on Grunwaldzka Street. On rainy days she looks out of the window at the people running past with newspapers over their heads, and she keeps one extra umbrella under her desk. It's green.`,
},
{
  id: "story-b1-09", art: "plane",
  title: "Thirty Days in Japan",
  description: "A woman who was afraid of flying decides to take the biggest trip of her life.",
  words: ["be afraid of", "brave", "jet lag", "a challenge", "get used to", "proud"],
  body: `For forty-one years, Bożena had never been on a plane. She was afraid of flying — not a little afraid, but really, terribly afraid. When her friends went to Spain or Greece, she took the train to the Baltic Sea. "It's beautiful," she always said. "Why go further?"

The truth was that she wanted to go much further. Since she was a teenager, she had dreamed of Japan: the temples, the cherry blossom, the trains that are never late. She had a whole shelf of books about it. She even learned some Japanese from an app, every evening for six years.

Her fiftieth birthday was coming. Her daughter, Zuzia, gave her an envelope. Inside was a ticket: Warsaw to Tokyo, one month in April. "You're always saying 'one day'," said Zuzia. "One day is now."

Bożena almost gave the ticket back. She couldn't sleep for a week. Then she made a plan. She went to a special course for people who are afraid of flying. She learned how planes work and why turbulence is normal, and she practised breathing exercises.

On the day of the flight, her hands were shaking. Zuzia came with her to the airport and held her hand until the gate. For the first hour of the flight, Bożena didn't move. Then a flight attendant brought her a cup of tea, and she looked out of the window and saw the clouds from above for the first time. She started to cry — not because she was afraid, but because it was so beautiful.

Japan was everything she had imagined, and more. She had terrible jet lag for three days, and it took her a week to get used to the crowds in Tokyo. But she saw the cherry blossom in Kyoto, she slept in a traditional inn and she used her Japanese to order noodles. The owner of the restaurant was so surprised that he gave her a free dessert.

When she came home, Zuzia met her at the airport. "Well?" she asked. "Was it worth it?"

Bożena showed her a list on her phone. It said: "Next: Iceland. Then Peru."

"I'm still afraid of flying," she said. "But I'm more proud than afraid."`,
},
{
  id: "story-b1-10", art: "book",
  title: "The Teacher Who Didn't Correct",
  description: "A shy student, a strict teacher, and the day the red pen stayed in the drawer.",
  words: ["make mistakes", "confidence", "encourage", "fluent", "a turning point", "correct"],
  body: `Michał was the quietest student in his English class. He knew a lot of grammar and he did all his homework perfectly, but when he had to speak, he froze. Every time he opened his mouth, he heard his old teacher's voice in his head: "Wrong. Again. Wrong."

At thirty-four, he needed English for his job in a big software company. His manager said that if he wanted a promotion, he had to present in English to the team in London. The idea made him feel sick.

So he found a new teacher, Pani Beata. In the first lesson she asked him about his weekend. He started, stopped, corrected himself three times and finally said nothing at all.

Pani Beata did something unusual. She put her pen down, closed her notebook and said: "For the next four weeks, I won't correct a single mistake. Not one. You just talk, and I listen."

Michał didn't believe her. But she kept her promise. He told her about his cat, his mother's terrible cooking, his favourite football team and his fear of presentations. He made hundreds of mistakes. She just nodded, laughed at his jokes and asked more questions. Slowly, something changed. He stopped thinking about every word. He started to enjoy it.

In the fifth week, she took out her red pen again. "Now," she said, "you're ready. You're fluent. Let's make you accurate." And she corrected only three things in the whole lesson — the three mistakes he made most often.

That was the turning point. Michał understood that mistakes weren't a disaster. They were just information: the next thing to learn.

Two months later, he gave his presentation in London. He made a few mistakes — he said "informations" twice — but nobody cared. The team asked lots of questions, and he answered all of them. He got the promotion.

He sent Pani Beata a photo from London: him, smiling, in front of a big screen. Under it he wrote, "Thank you for not correcting me. And thank you for correcting me." She printed it and put it on the wall of her classroom, where her new shy students can see it.`,
},
];
