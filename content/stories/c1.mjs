/* Reading: ten C1 stories for every C1 student (Dec 2026). Original stories, 470–580 words each:
   a wider range of idiom and register, inversion and cleft sentences, more implied meaning; workplace and ideas.
   Build: node content/stories/build-stories.mjs content/stories/c1.mjs -> content/stories/c1.sql (adds only stories that aren't there yet). */
export const level = "C1";
export const stories = [
{
  id: "story-c1-01", art: "envelope",
  title: "The Email That Was Never Sent",
  description: "A finance director writes a furious resignation letter at midnight. What happens to it says more about her than about the company.",
  words: ["to sleep on it", "to burn your bridges", "to vent", "a knee-jerk reaction", "in the heat of the moment", "to have the last word", "to bite your tongue", "on reflection"],
  body: `At eleven minutes past midnight, Beata finished the best piece of writing of her career. It was eight hundred words long, addressed to the entire board, and it began: "Having spent eleven years watching this company reward mediocrity, I hereby resign."

What followed was devastating. She named names. She quoted, word for word, the CEO's comment in that afternoon's meeting — that the finance team "could be replaced by a decent spreadsheet". She listed every bonus paid to managers who had missed their targets and every request for extra staff that had been ignored. She ended with a line she was particularly proud of: "I wish you the leadership you deserve."

Her finger was hovering over "send" when her phone buzzed. It was her father, who was seventy-eight and had never in his life sent a message after nine o'clock.

"Can't sleep. Are you awake?"

She called him. He had been reading an old diary, he said, and had found the entry for the day in 1983 when he resigned from the shipyard in Gdańsk. He'd had good reason to, but he had done it in a rage, in front of everyone, and had enjoyed every second of it. It had taken him four years to find another job in his field.

"Why are you telling me this now?" she asked, a little too sharply.

"I don't know," he said. "I just had a feeling."

She didn't tell him about the email. But after they hung up, she saved it as a draft and went to bed.

In the morning, she read it again. In daylight, it read differently. Every fact was true, and every sentence was justified. And yet, she realised, it wasn't really a letter of resignation at all. It was a performance. It was written not to leave but to win: to have the last word, to make the board feel as small as she had felt at four o'clock the previous afternoon. It would feel wonderful for about a day. After that, she would be the woman who sent The Email — in an industry where everyone knew everyone, and where people have very long memories.

So she did something that didn't come naturally to her. She bit her tongue. She made a list instead, of what she actually wanted: a team big enough to do the job, a seat in the meetings where decisions about her department were made, and an apology she knew she would never get.

She asked for a meeting with the CEO and calmly presented the first two points, with figures. She left the third one out.

To her surprise, he agreed to one and a half of them. It was not a triumph. But it was something.

Eighteen months later, she did leave, for a better position with a competitor. Her resignation letter was four lines long and thanked everyone for the opportunity. At her leaving party, the CEO made a speech about her professionalism, and she smiled politely throughout, thinking about the other letter.

She has never deleted it. It's still in her drafts folder, under the title "Do not send". Every now and then, when a meeting goes badly, she opens it and reads it — and then, on reflection, closes it again. It has become, she says, the most useful thing she has ever written: a reminder that the right to say something and the wisdom to say it are rarely the same thing.`,
},
{
  id: "story-c1-02", art: "branch",
  title: "The Intern Who Asked Why",
  description: "A logistics company has done things the same way for twenty years. A twenty-year-old intern asks one question too many.",
  words: ["the status quo", "to rock the boat", "to take something for granted", "legacy", "a blind spot", "to stand your ground", "to be met with", "to stem from"],
  body: `There is a particular silence that falls over a meeting room when a junior person asks a question nobody can answer. Wiktor, a twenty-year-old intern at a logistics firm in Poznań, produced that silence on his ninth day.

The meeting was about a new warehouse. A senior manager was explaining, for the third time, that every pallet had to be checked by hand twice, once on arrival and once before dispatch, and signed off on paper by two different people.

"Why?" asked Wiktor.

Twelve people turned to look at him. The manager blinked. "Because that's the procedure."

"Yes, but why is it the procedure? The scanners already record everything. Is there a reason we need the paper as well?"

Nobody knew. A few people laughed, a little uncomfortably. Someone muttered that the intern would learn. The meeting moved on.

Most interns would have let it go. It was not, after all, an intern's place to rock the boat. But Wiktor was the kind of person who couldn't leave a question unanswered, and so, over the next fortnight, in his own time, he went looking for the reason.

It took him to the basement archive, a dusty room nobody had visited in years. There, in a folder from 2004, he found the origin of the rule. Twenty years earlier, before the company had scanners, a lorry full of televisions had disappeared somewhere between the warehouse and a client in Berlin. Nobody could prove who had signed for it. The insurance company refused to pay. In response, the director at the time had introduced the double paper check. It had made perfect sense in 2004.

The director had retired in 2009. The scanners had arrived in 2011. The paper check had simply carried on, unquestioned, like a habit everyone had inherited and no one had chosen. Wiktor did a rough calculation: across four warehouses, it was costing the company the equivalent of nine full-time salaries a year.

He wrote it all up in two pages, with the 2004 memo attached, and sent it to his supervisor. His supervisor, to her credit, didn't dismiss it. She sent it upwards.

Not everyone was pleased. Some managers took it personally, as if the intern had accused them of wasting money for two decades, which, strictly speaking, he had. One of them argued that the paper check "kept people careful". Wiktor, nervous but polite, stood his ground: he asked whether there had been any losses since the scanners arrived that the paper had caught and the scanners hadn't. There had been none.

The rule was dropped six months later, after a trial in one warehouse. Errors didn't go up. Overtime went down.

Wiktor is a junior manager now. He still asks why, though he has learnt to ask it more diplomatically. And he keeps a copy of the 2004 memo pinned above his desk, not as a trophy, but as a warning. Every organisation, he says, is full of rules that stem from a problem nobody remembers. The danger isn't that people are lazy. It's that they're loyal to decisions whose reasons died long ago — and the longer a rule survives, the more it starts to look like common sense.`,
},
{
  id: "story-c1-03", art: "book",
  title: "A Translator's Confession",
  description: "A literary translator makes a deliberate change to a famous novel. Twenty years later, the author finds out.",
  words: ["to take liberties with", "to lose something in translation", "faithful to", "a nuance", "to own up to", "a dilemma", "to be at odds with", "to strike a balance"],
  body: `For twenty-two years, Marianna Zielińska had kept a secret about the book that made her name.

She had been thirty-one, and the job had seemed impossible: translating into Polish a celebrated American novel, famous for its long, dark sentences and its relentlessly bleak final chapter. The narrator, a widower, ends the book alone in a hospital car park at dawn, having decided not to visit his dying brother. The last line, in English, was brutal in its simplicity: "And I drove home."

Marianna translated every line faithfully, struggling for months over nuances that seemed to disappear between the two languages. But when she reached the final sentence, she stopped.

In Polish, she felt, the line landed differently. Polish readers of that era, she believed, would read it not as quiet devastation but as plain coldness — a man who simply didn't care. She spent three weeks trying alternatives. In the end, she made a decision she told no one about. She added three words. In her version, the narrator "drove home, slowly, the long way" — hinting, she hoped, at hesitation, at regret, at the possibility that he might turn around.

The Polish edition was a sensation. Critics praised the translation for capturing "the hidden tenderness of the original". Several mentioned the final line specifically. Marianna said nothing. Her career took off.

Then, last spring, the author, now in his eighties, visited Kraków for a literary festival. Marianna, by then a well-known translator, was asked to interview him on stage. In the green room beforehand, a Polish journalist mentioned the famous final line, translating it back into English for him: "slowly, the long way".

The author frowned. "That's not what I wrote."

Marianna's heart stopped. She had a few seconds to decide whether to change the subject or own up to it. To her own surprise, she chose the second option. She told him everything: the weeks of doubt, the three words, her fear that Polish readers would misunderstand his narrator.

He didn't say anything for a long time. Then, unexpectedly, he laughed.

"Do you know," he said, "my editor begged me to add almost exactly that. I refused. I was thirty-eight and very proud of being bleak." He shook his head. "For forty years, people have told me the ending is too cruel. Apparently, in Poland, it isn't."

On stage, he told the audience the story himself. Some members of the audience were delighted; a few translators were appalled. The debate that followed in the Polish press was lively and occasionally bitter. Was she a traitor to the text, or its most loyal reader?

Marianna still isn't sure. She knows that what she did was, by any professional standard, wrong. She also knows that translation always involves a dilemma: be faithful to the words, or be faithful to what the words do to a reader. No translator ever fully strikes that balance.

What she has stopped doing is pretending. In her current work, she writes short notes at the back of every book, explaining her most difficult choices. Her readers, it turns out, love them — and her author, before he flew home, asked if she would write one for his novel, too.`,
},
{
  id: "story-c1-04", art: "train",
  title: "The Commuter Experiment",
  description: "A psychology lecturer decides to say good morning to the same stranger on the train every day for a year. The results surprise everyone, including her.",
  words: ["to keep yourself to yourself", "an unspoken rule", "to warm to someone", "a social norm", "to break the habit of a lifetime", "out of character", "to grow on someone", "counterintuitive"],
  body: `Dr Ewa Malinowska had spent years teaching students about loneliness in modern cities. She could quote the studies: how most people underestimate how much strangers would enjoy talking to them, how we keep ourselves to ourselves out of a mistaken belief that others want to be left alone. In January, slightly embarrassed by how rarely she followed her own advice, she decided to run an experiment on herself.

Every weekday, she took the 7:40 tram from her estate to the university. Every weekday, the same middle-aged man in a grey anorak got on at the second stop and stood by the doors, scowling at his phone. They had shared a tram for four years without exchanging a word. Her plan was simple: for one year, she would say "good morning" to him every day. Nothing more. She would keep notes.

Day one: no reaction. He looked at her as if she had sneezed on him.

Day six: a nod.

Day fifteen: a muttered "morning" in reply, after which he turned noticeably towards the window. She wrote in her notebook: "Subject appears to find the experiment intrusive." She almost gave up.

By March, the nod had become a habit. By April, he had started saying it first. In May, the tram broke down between stops, and they ended up walking the last kilometre together in awkward silence until, somewhere near the bridge, he asked what she did. She told him. He laughed for the first time. "So I'm research," he said.

His name was Grzegorz. He was a bus mechanic, a widower, and, as she discovered over the following months, an expert on birds, cheap red wine and the history of Polish trams. He had been convinced, he admitted later, that she was either selling something or slightly unwell.

Nothing dramatic happened. There was no romance, no great revelation. They simply talked for twelve minutes every morning. He brought her a newspaper article about owls. She lent him a book. When she was ill for a week in October, he asked a neighbour of hers, whom he'd never spoken to before, whether she was all right.

At the end of the year, Ewa read through her notes and found something she hadn't expected. The data about Grzegorz was mildly interesting. The data about herself was far more striking. She had been in a better mood on tram days than on non-tram days. She had started greeting the woman at the bakery, the cleaner in her building, the student who sat at the back of her lectures. Quite out of character, she had begun to look forward to Monday mornings.

She wrote it up for a popular magazine, changing Grzegorz's name. The article went viral, with readers sharing their own stories of strangers who had become fixtures in their lives.

The research conclusion she drew was a slightly counterintuitive one. The barrier to connection, she wrote, is rarely the other person's unwillingness. It's the first awkward fifteen days — the ones in which you feel foolish, and in which, statistically, most of us give up.

Grzegorz read the article. On Monday morning, he got on the tram, nodded at her and said, "Good morning, Doctor. I've decided to take part in the second year of the study."`,
},
{
  id: "story-c1-05", art: "shoe",
  title: "The Cobbler's Apprentice",
  description: "A successful IT consultant walks away from her career to learn to repair shoes. Her family thinks she has lost her mind.",
  words: ["burnout", "a career change", "to take the plunge", "job satisfaction", "to make ends meet", "a calling", "to second-guess", "with your own hands"],
  body: `When Aleksandra told her parents that she was leaving her job as an IT consultant to become an apprentice to a seventy-four-year-old cobbler in Lublin, her mother cried and her father asked whether she had been seeing a psychiatrist.

She had, in fact. That was partly the point.

On paper, Aleksandra's career had been a success. At thirty-four, she was earning more than both her parents combined. She worked on large projects for international banks, travelled constantly and had a title nobody in her family could pronounce. She had also, for the previous eighteen months, been waking up at four in the morning with her heart racing, and crying in the car park before meetings. Her doctor used the word "burnout". Aleksandra preferred to think of it as a misunderstanding: she had spent ten years building things that nobody could touch, for people she never met, and she could no longer remember why.

The cobbler's shop was on a side street near her flat. She had taken a pair of boots there to be repaired and had stayed for an hour, watching Pan Henryk work: the smell of leather and glue, the small precise movements of his hands, the satisfaction on his face when a worn-out heel became new. The boots she collected a week later were better than when she'd bought them. When she asked how much she owed, he named a price so low that she was embarrassed.

She kept going back. She brought shoes that didn't really need repairing, just to watch him. Eventually, he asked, a little gruffly, whether she wanted to learn or just to stare.

Taking the plunge took her another six months. She saved enough money to live on for a year, gave notice and started at the shop on a Monday in March.

It was much harder than she had imagined. Her hands, so quick on a keyboard, were clumsy. She cut herself constantly. Pan Henryk was a demanding teacher who said very little and redid most of her work without comment. Financially, she struggled to make ends meet. More than once, especially on the days when an old colleague posted photos from a conference in Singapore, she found herself second-guessing everything.

But she slept through the night for the first time in two years. And slowly, she got better. Customers began to ask for her by name. An elderly man cried when she rescued the shoes he had worn at his wedding fifty years earlier. Something she had made with her own hands was going to be walked in, every day, by someone she had actually met. The feeling was hard to describe, and impossible to put in a spreadsheet.

Pan Henryk retired last year and left her the shop. She still repairs shoes, but she has also built a website, set up an online booking system and started running weekend workshops for burnt-out office workers who want to learn a craft. They are always full.

She doesn't describe it as a calling. That sounds too grand, she says. She describes it as finally doing work that is the right size for a human being — work where you can see, at the end of the day, exactly what you've done.

Her mother has stopped crying. She now brings all her neighbours' shoes.`,
},
{
  id: "story-c1-06", art: "plane",
  title: "Turbulence",
  description: "Two strangers, one an airline pilot, are seated together on a delayed flight. A conversation about fear changes how both of them think about their jobs.",
  words: ["to be terrified of", "to put something into perspective", "a near miss", "to keep a straight face", "to let your guard down", "irrational", "to open up", "to come to terms with"],
  body: `The flight from Warsaw to Lisbon had been delayed for three hours, and by the time it took off, the passenger in seat 14C was gripping the armrests so hard that his knuckles had gone white.

The woman in 14D noticed, and said nothing for the first twenty minutes. Then the plane hit a patch of turbulence, and the man made a sound that was halfway between a gasp and a prayer.

"It's completely normal," she said gently. "Think of it like a car on a gravel road. Uncomfortable, but not dangerous."

He looked at her with the particular irritation of a frightened person being told to relax. "With respect, you have no idea whether it's dangerous."

"Actually," she said, "I do. I fly these for a living."

Her name was Joanna, and she had been a pilot for nineteen years. She was travelling to Lisbon on her day off, to visit her sister.

He stared at her, then laughed, slightly hysterically. His name was Rafał. He was a cardiac surgeon. He had performed, at his own estimate, over three thousand operations on people's hearts, and he was terrified of flying.

They spent the next three hours talking. He asked her everything: about engines, about weather, about what the strange noises were and why the wings bounced like that. She answered patiently, and with a certain amused pleasure, since passengers almost never asked. Gradually, he let go of the armrests.

Then, somewhere over France, she asked him a question in return. "Doesn't it frighten you? Holding someone's heart in your hands?"

He was quiet for a moment. "It used to. Now it only frightens me when it should."

It was her turn to open up. Three years earlier, she told him, she had had a near miss on approach to Frankfurt: another aircraft on the same runway, a sudden decision, a go-around that had lasted ninety seconds and that she had replayed in her head every night for months. Nobody on board had known. She had kept a straight face, made a calm announcement about "a little extra time in the air", and landed safely twenty minutes later. Then she had sat in the cockpit after everyone had left, shaking.

"Did you talk to anyone?" he asked.

"No. Pilots don't." She shrugged. "You come to terms with it. Or you don't."

He nodded slowly. Surgeons, he said, had exactly the same problem. You were expected to be calm, certain, slightly superhuman. Fear was something passengers and patients had. Professionals had procedures.

"It's funny," Joanna said. "I can explain to you exactly why your fear is irrational. And you could probably explain to me why mine isn't."

They exchanged numbers when the plane landed, though neither really expected to use them.

Six months later, Rafał sent her a photo. He was sitting in the window seat of a plane, holding a coffee, not gripping anything. Underneath, he'd written: "Turbulence over the Alps. Thought of gravel roads."

She replied with a photo of a leaflet from her airline's new peer-support programme for pilots, which she had helped to set up after their conversation. "Thought of you," she wrote. "Professionals are allowed to be frightened. We just need someone in the next seat."`,
},
{
  id: "story-c1-07", art: "suitcase",
  title: "Everything I Own",
  description: "A young architect decides to fit her whole life into one suitcase for a year. What she discovers has less to do with things than she expected.",
  words: ["minimalism", "to declutter", "to cling to", "sentimental value", "to make do with", "peace of mind", "to go overboard", "a double-edged sword"],
  body: `It started with a broken washing machine.

Ola, a twenty-nine-year-old architect, was offered a year-long contract in Copenhagen just as her flat in Wrocław flooded. Standing in two centimetres of water, surrounded by boxes of things she couldn't remember buying, she made a decision that her friends found either inspiring or ridiculous, depending on who you asked. She would move to Denmark with one suitcase. Everything else would go.

Decluttering took two months. The easy part was the obvious waste: four identical black jumpers, a bread maker she had used twice, dozens of cables for devices she no longer owned. The difficult part was everything with sentimental value. She found she was clinging to objects not because she loved them but because she felt guilty about letting them go: a vase from an aunt she disliked, a stack of birthday cards, her grandfather's broken watch.

She photographed the sentimental things before giving them away. It helped more than she'd expected. The memory, it turned out, lived in the photo just as well as in the object, and took up considerably less space.

In Copenhagen, she lived in a small rented room and made do with what she had: three outfits, a laptop, a pair of good walking shoes and one book, which she exchanged at a second-hand shop every fortnight. For the first few months, it felt wonderful. She spent less time choosing what to wear, less time cleaning, less time shopping. She had more money, and an odd lightness she described to her sister as "peace of mind with no furniture".

Then, around month five, something shifted. She noticed that she had stopped inviting people round, because she had only one chair. She had stopped cooking, because she owned one pan. She had begun to feel a strange pride in owning so little — and a strange judgement of people who owned more. On a video call, a friend asked, carefully, whether she might have gone a little overboard.

It was a fair question, and it stung. Ola realised she had simply swapped one obsession for another. In Wrocław, she had measured her life by what she owned. In Copenhagen, she was measuring it by what she didn't. Either way, she was still thinking far too much about things.

So she bought a second chair, then four more, then a big cheap table from a flea market. She started hosting Sunday dinners for the other foreigners in her building. Her room filled up with people, which, she decided, was the right kind of clutter.

When the contract ended, she didn't go back to one suitcase, and she didn't go back to boxes of guilt either. Her flat in Wrocław is small and fairly empty, but it has enough plates for twelve and a table that seats eight.

Minimalism, she says now, is a double-edged sword. Getting rid of things you don't need is liberating. Turning it into an identity is just another way of being owned by your possessions. The real question was never "how little can I live with?" but "what do I want my space to make possible?"

In her case, the answer was dinner. She still has her grandfather's broken watch. She's decided some things are worth the space.`,
},
{
  id: "story-c1-08", art: "mountain",
  title: "The Rescue That Didn't Happen",
  description: "A mountain rescuer makes the hardest decision of her career: to stop climbing towards someone who needs help.",
  words: ["to weigh up", "to call off", "a split-second decision", "to live with yourself", "hindsight is 20/20", "to put lives at risk", "to second-guess yourself", "the benefit of the doubt"],
  body: `Mountain rescuers are trained to make one calculation above all others: whether the risk of reaching someone is greater than the risk of leaving them. Monika Gąsienica had made it hundreds of times in twelve years with the Tatra rescue service. She had never got it wrong. Until, possibly, the night in February she still dreams about.

The call came at four in the afternoon. A Czech climber had fallen on a gully below the Mięguszowiecki peaks and broken his leg. His partner had reached a ledge with signal. The weather was turning, and the helicopter couldn't fly. Monika and three colleagues set off on foot.

By eight o'clock, they were two hundred metres below the injured man. They could hear him calling. They could see his headtorch. Between them was a slope of fresh snow that had been building up all day — exactly the kind of slope that the avalanche forecast had been warning about since the morning.

Monika stood at the bottom of it for a long time, weighing it up. If they crossed and the slope held, they would reach him within the hour. If it didn't hold, four rescuers and possibly the climber would die.

Her colleague Paweł, the youngest in the team, wanted to go. "We're so close," he kept saying. "We can hear him."

She called it off.

It was not a split-second decision. It took eleven minutes, the longest of her life. They dug a snow shelter, kept talking to the climber's partner by radio and waited for the weather to clear. At dawn, the helicopter got through. The climber was alive — barely, severely hypothermic, and he lost two toes to frostbite. But he lived.

At ten o'clock that morning, the slope they had refused to cross released a large avalanche.

Everyone told her she had made the right call. The official review said so too. And yet, for months afterwards, she couldn't stop second-guessing herself. Hindsight, people kept reassuring her, made the decision obvious. What they didn't understand was that hindsight worked in both directions. The avalanche happened at ten, not at eight. There was no way to know whether the slope would have held for the hour they needed. If the climber had died in the night, the same decision would have been judged very differently — and so, more importantly, would she.

What finally helped was meeting him. The climber, Jakub, came to Zakopane the following summer, walking with a slight limp, and asked to see her. She expected anger, or at least a question about the toes. Instead, he thanked her for not coming.

"I heard you," he said. "I heard the radio. When you said you weren't crossing, I hated you for about an hour. And then I thought: these people are deciding whether to die for me. I'm not sure I'd have given me the benefit of the doubt."

Monika now teaches new rescuers. She tells them about that night, and about the slope, and she tells them something the manuals don't. The right decision, she says, doesn't always feel like the right decision. Sometimes it feels like failure for a very long time. The job isn't to make choices you'll feel good about. It's to make choices you can live with — even on the nights when you aren't sure.`,
},
{
  id: "story-c1-09", art: "cup",
  title: "The Tea Ceremony",
  description: "A Polish manager is sent to close a deal in Kyoto. She has studied the culture for months — and still gets everything wrong.",
  words: ["a cultural faux pas", "to lose face", "to read between the lines", "to be taken aback", "to save the day", "a misunderstanding", "to tread carefully", "humility"],
  body: `Magdalena had prepared for the Kyoto trip more thoroughly than for anything in her career. She had read four books on Japanese business culture, taken a course in basic phrases, practised bowing in front of the mirror and memorised a list of things never to do: never write in red ink, never blow your nose in public, never stick chopsticks upright in rice. Her company, a mid-sized manufacturer of medical equipment from Katowice, was hoping to sign its first contract in Asia. Her director had made it very clear that the future of the export department depended on it.

On the first day, she made eleven cultural faux pas before lunch. She kept a list.

She handed over her business card with one hand. She arrived precisely on time, which was apparently slightly late, as everyone else was early. She praised the client's English, which turned out to be a backhanded compliment. In the meeting, she asked directly whether they wanted to sign, and was met with a long, polite silence that she later understood was a firm no. She returned to her hotel convinced that she had ruined everything.

The client's representative, Mr Nakamura, was in his sixties and spoke excellent, formal English. He had been courteous throughout, and impossible to read. On the second day, to her surprise, he invited her to a tea ceremony.

She treaded very carefully. She knelt in the right place, turned the bowl the right number of times and said nothing she wasn't sure of. It went well, she thought, until the very end, when her legs, which had been folded under her for forty minutes, simply refused to work. She tried to stand, lost her balance and fell sideways into a paper screen.

There was a terrible silence. She was certain she had caused the client to lose face, along with her own.

And then Mr Nakamura began to laugh. Not politely, but helplessly, until his eyes were wet. After a moment, the tea master joined in. Finally, so did Magdalena.

Over dinner that night, he explained something the books hadn't. He had been taken aback, he said, by how hard she was trying. Every gesture had been correct and slightly stiff, as if she were taking an exam. It had made it very difficult to know who she actually was, or whether her company could be trusted when something went wrong. "The screen," he said, "was the first honest thing that happened all week."

They talked for three hours, about their families, about his years studying in Germany, about Polish poetry, which he loved. She learned to read between the lines a little: that "this will be difficult" meant no, that "we will consider it" might mean yes, that relationships came before contracts, not after.

The deal was signed four months later, after two more visits.

Magdalena still uses the books, and she still believes that preparation matters. But she tells colleagues going abroad for the first time that cultural knowledge is not a costume. People forgive mistakes far more easily than they forgive a performance. What saved the day in Kyoto wasn't the right bow or the correct phrase. It was humility — and a paper screen that, she was relieved to hear, was easily repaired.`,
},
{
  id: "story-c1-10", art: "key",
  title: "The Landlord's Key",
  description: "A retired judge rents out the flat he grew up in. When his tenant stops paying, he faces a decision the law can't make for him.",
  words: ["to be within your rights", "to turn a blind eye", "to give someone the benefit of the doubt", "to take advantage of", "a grey area", "to bend the rules", "compassion", "to make an exception"],
  body: `For forty years, Judge Stanisław Kowalski had applied the law to other people's lives. He had a reputation for being strict but fair, and for having no patience with people who told him their situation was "complicated". Every situation, he liked to say, was complicated. That was why there were rules.

When he retired, he decided to rent out the small flat in Przemyśl where he had grown up. His parents had died years ago, and the flat had stood empty. A young woman called Iryna answered the advertisement. She was a refugee from Ukraine, a pharmacist by training who was working as a cleaner while her qualifications were recognised. She had a six-year-old son. Her references were good. He signed the contract and gave her the key — the same heavy brass key he had carried to school as a boy.

For eight months, the rent arrived on the first of every month, to the złoty. In the ninth month, it didn't arrive.

He waited a week, then sent a polite reminder. She replied the same day, apologising: she had lost one of her cleaning jobs, and would pay as soon as she could. In the tenth month, nothing came. In the eleventh, a small part payment and another apology.

His former colleagues, when he mentioned it, were unanimous. He was entirely within his rights to start the eviction process. If he didn't, she would take advantage of him. The law was clear, and so was the contract. He had spent his whole career telling people exactly that.

And yet he hesitated. One afternoon, without quite knowing why, he took the train to Przemyśl and knocked on the door of his childhood home.

Iryna opened it, and her face went white. She assumed he had come to throw them out. Behind her, he saw the small kitchen where his mother had made soup every Sunday. Her son was doing his homework at the same table where Stanisław had done his. On the wall where his father's calendar used to hang, there was a child's drawing of a house with a big brass key.

She explained, in careful Polish, that her pharmacy qualification would be recognised in two months. She had an offer of a job at a pharmacy in the town, starting as soon as the paperwork came through. Until then, she was cleaning twelve hours a day and still falling short.

He had heard a thousand stories like this from the bench, and he had learnt to distrust most of them. He asked to see the job offer. She showed him the letter.

On the train home, he thought about the law and about grey areas. He had always believed that bending the rules was a kind of weakness — that compassion, applied inconsistently, became unfairness. But he also knew, if he was honest, that the law had never been designed to decide what a person should do. It only decided what they were allowed to do.

He made an exception. He wrote her a letter suspending the rent until her new job began, with the arrears to be paid back slowly over a year. He did not tell his former colleagues.

She paid back every złoty, three months early. Each payment arrived with a drawing from her son, usually of a house, always with a key. The judge keeps them in a folder, filed, as he would say, under "complicated".`,
},
];
