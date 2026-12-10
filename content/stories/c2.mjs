/* Reading: ten C2 stories for every C2 student (Dec 2026). Original stories, 520–650 words each:
   literary style, subtle irony, idiom and register shifts, ideas worth arguing about.
   Build: node content/stories/build-stories.mjs content/stories/c2.mjs -> content/stories/c2.sql (adds only stories that aren't there yet). */
export const level = "C2";
export const stories = [
{
  id: "story-c2-01", art: "book",
  title: "The Last Speaker",
  description: "A linguist travels to a mountain village to record the final speaker of a dying dialect — and is forced to ask who the recording is really for.",
  words: ["on the verge of", "to bear witness", "to preserve", "an irony not lost on", "to fall into disuse", "to be steeped in", "nostalgia", "to grapple with"],
  body: `When Dr Agata Lis first heard of Pani Weronika, she was described, with the casual cruelty of academic shorthand, as "the last speaker". Somewhere in the Beskid mountains, in a village reached by a single unpaved road, lived an eighty-nine-year-old woman who still spoke a dialect that had otherwise fallen into disuse two generations ago. When she died, the language would die with her. Agata had eighteen months of funding, a recorder worth more than her car and a deep, faintly guilty sense of urgency.

Weronika received her in a kitchen that smelt of woodsmoke and dried mushrooms. She was small, sharp-eyed and entirely unimpressed. When Agata explained the project, the old woman listened politely and then asked a question no ethics committee had prepared her for.

"And who," she said, in Polish, "will you be talking to, once I'm dead?"

Agata had a speech ready about heritage, about linguistic diversity, about future generations. She delivered it. Weronika let her finish, then poured the tea.

"So you will be talking to nobody," she said. "In a very expensive way."

The irony was not lost on Agata. She had built her career on the idea that every language was a unique way of understanding the world, and that its loss was a loss for humanity. But sitting in that kitchen, she began to grapple with a less comfortable thought: that she was here not to preserve a living language but to embalm a dead one — and that the old woman knew it.

Over the following months, the recordings piled up: songs, prayers, lists of words for snow, for mud, for the eleven different kinds of silence that, Weronika insisted, existed between two people who had been married for a long time. Agata transcribed them meticulously. But what struck her most was not the vocabulary. It was the way Weronika switched between the dialect and ordinary Polish depending on the subject. Love, weather and insults were in the dialect. Money, doctors and politics were in Polish. Her language, Agata realised, wasn't a museum exhibit. It was a map of where power had been in her life.

Late one evening, Weronika's great-granddaughter, a teenager called Kinga, came home from school while they were recording. She listened for a while from the doorway, then asked, in a mixture of embarrassment and curiosity, what one of the words meant. Weronika told her. Kinga laughed and tried to say it. Her pronunciation was terrible.

The next week, Kinga was there again. And the week after that.

Agata's final report contained over four hundred hours of carefully archived recordings, steeped in exactly the kind of detail her funders wanted. It also contained a short appendix that her supervisor advised her to remove, on the grounds that it was "not methodologically sound". It described a fifteen-year-old girl, sitting in a kitchen every Thursday, laughing at her own mistakes, learning to insult her friends in a language her own parents had never spoken.

Agata did not remove it.

Weronika died the following winter, at ninety. Technically, the dialect died with her; there is no longer anyone alive who learnt it as a first language. But there is a teenager in the Beskids who uses about two hundred words of it, mostly for weather and insults, and who has started teaching them to her friends on social media, with growing and slightly alarming success.

Agata still doesn't know how to classify that. It is not preservation in any sense her discipline would recognise. It might be nostalgia. It might be a joke. Or it might be what languages have always done, long before linguists arrived with their recorders: refuse, stubbornly and imperfectly, to be finished.`,
},
{
  id: "story-c2-02", art: "postcard",
  title: "A Forgery of the Heart",
  description: "An art restorer discovers that the painting she has loved since childhood is a fake. Its owner doesn't want to know.",
  words: ["to authenticate", "provenance", "to be taken in", "to turn a blind eye", "a white lie", "to come clean", "intrinsic value", "a moot point"],
  body: `The painting had hung in the hall of the Kraków museum for as long as Zofia could remember. A small, dark landscape, supposedly by a minor nineteenth-century master: a river at dusk, a single figure on a bridge, a light in a distant window. As a child, she had stood in front of it every Sunday, inventing stories about the figure on the bridge. It was, quite literally, the reason she had become a restorer.

Thirty years later, she was asked to clean it.

It took her four days to notice that something was wrong, and another two weeks to be certain. Under ultraviolet light, the cracks in the varnish were too regular. A paint sample revealed a pigment that had not been manufactured until 1920, forty years after the painter's death. The provenance, when she traced it, dissolved into a series of increasingly vague sales in the 1930s. The painting was a forgery — a very good one, almost certainly by the same skilled hand that had fooled several Central European museums in the interwar years.

She took her findings to the director, Dr Kamiński, an elegant man nearing retirement who had championed the painting for decades and written two articles about it. She expected shock. Instead, he listened with an expression she could not read, then closed the folder.

"Have you told anyone else?"

She hadn't.

"Then I'd ask you to consider whether you need to."

He was not, he explained carefully, asking her to lie. He was asking her to think about what the truth would accomplish. The painting had given pleasure to hundreds of thousands of visitors. Its beauty had not changed in the past two weeks. Schoolchildren still stood in front of it and made up stories, as she once had. If it were taken down and labelled a fake, it would not become uglier, merely worthless. Was that, he asked, a gain for anyone except the auction houses?

It was a seductive argument, and for a few days, she was nearly taken in by it. What, after all, was the intrinsic value of a signature? If nobody could tell the difference by looking, perhaps whether it was "real" was a moot point.

But she kept coming back to the figure on the bridge. She had spent her childhood believing that a particular man, in a particular century, had seen that dusk and stood on that bridge and wanted, for some reason, to paint it. That belief had been part of what she loved. The forger had not simply copied a style. He had stolen a story, and the museum, by turning a blind eye, would be selling it on.

There was also the matter of the other museums. If this painting was by the same forger, others might be too — and every curator who discovered one quietly and said nothing was making the next discovery less likely.

In the end, she wrote her report. Dr Kamiński, to his credit, didn't block it; he simply didn't sign it. The painting was removed for six months.

It came back, to her surprise, in a better position. It now hangs at the entrance to a small exhibition about forgery, under a label that tells the whole story: the painter it imitates, the forger who probably painted it, the scientists who exposed him, and the restorer who once stood in front of it as a child.

Visitor numbers have tripled. Children still stand in front of it, inventing stories about the figure on the bridge. Now, though, they also invent stories about the man who painted him — which, Zofia thinks, is a more interesting game anyway.`,
},
{
  id: "story-c2-03", art: "umbrella",
  title: "In Praise of Doing Nothing",
  description: "A productivity consultant is forced to spend three weeks doing absolutely nothing. It is the most difficult assignment of her life.",
  words: ["to be at a loose end", "idleness", "restlessness", "to while away", "guilt-ridden", "to unwind", "to be hard-wired", "a paradox"],
  body: `Dominika Szulc had built a lucrative career on the principle that time was the only truly scarce resource. Her workshops, attended by managers from Warsaw to Frankfurt, taught people to break their days into fifteen-minute blocks, eliminate "dead time", and measure output with the cheerful ruthlessness of a factory inspector. Her bestselling book was called Every Minute Counts. She had once, on a flight to Dubai, timed how long it took the cabin crew to serve drinks and sent the airline a suggestion.

Then she broke her leg falling off a stepladder while reorganising her pantry, and her doctor, who had read her book and disliked it intensely, prescribed three weeks of complete rest at her parents' house in the countryside. No laptop. No phone except for emergencies. "Doctor's orders," he said, with what she later suspected was considerable pleasure.

The first three days were torture. Dominika had never in her adult life been at a loose end. She did not know how to sit without a purpose. Her restlessness was physical, like an itch. She counted the tiles on the kitchen floor (two hundred and four). She reorganised her mother's spice rack. She wrote, from memory, a revised plan for the second edition of her book. She felt guilt-ridden, irritable and strangely frightened, as if the silence might reveal something she would rather not hear.

On the fourth day, it rained. With nothing else to do, she sat on the covered porch and watched it. She had no idea how long she sat there. At some point, she noticed that she had been listening to the different sounds the rain made on the roof, on the leaves, on the overturned bucket by the shed. She noticed that she had not checked the time. She noticed, with some alarm, that she was enjoying it.

Over the following fortnight, something in her slowly unwound. She whiled away whole afternoons with her father, who had been retired for ten years and whom she had always privately considered rather lazy. He was, it turned out, a remarkable listener, and knew the names of every bird in the valley. She read novels, not business books. She fell asleep in the afternoon and woke up without guilt. Most surprisingly, ideas began to arrive — not the tidy, scheduled ideas of her workshops, but strange, sideways thoughts about her clients, her marriage, the shape of her life, that seemed to come from nowhere, usually while she was staring at the hedge.

She later found the research that explained it. The brain, it turns out, is not hard-wired to work at full capacity all day; some of its most important work — making connections, processing memories, imagining the future — happens precisely when we are doing nothing in particular. The paradox was almost comic. She had spent ten years teaching people to eliminate the very time in which their best thinking took place.

The second edition of her book was never written. Instead, she published a short, slightly embarrassed essay with the title "I Was Wrong About Minutes". It was, by some distance, the most widely read thing she had ever written.

Her workshops still exist, though they are rather different now. They begin with fifteen minutes in which nobody is allowed to do anything at all. Participants find it excruciating. Dominika watches them shift in their chairs and check their phones and smiles, because she remembers the first three days. She also knows what usually happens on the fourth.`,
},
{
  id: "story-c2-04", art: "train",
  title: "The Interpreter",
  description: "At a tense international summit, a young interpreter must decide whether to translate a diplomat's insult exactly as it was said.",
  words: ["verbatim", "to tone down", "a diplomatic incident", "to be caught off guard", "to overstep the mark", "with impunity", "discretion", "to have the presence of mind"],
  body: `Interpreters at international summits are supposed to be invisible. Their voices, flattened by headphones and conference-room acoustics, are meant to carry meaning without carrying personality. Natalia Wrona had spent eleven years cultivating that invisibility, interpreting between Polish, English and Russian in rooms where the stakes were high and the vocabulary dry. She took pride in never being noticed.

On the second afternoon of a regional energy summit in Vienna, she was noticed by everyone.

The talks had been going badly since breakfast. Late in the afternoon, after a long and fruitless exchange about gas pipelines, one of the delegates — a senior diplomat famous for his temper — leaned back from the microphone and said, quietly but quite clearly, a sentence in Russian that was not on the agenda. It was a crude insult about the opposing minister's intelligence, couched in an idiom involving a goat and a village well, and it was clearly not intended to be interpreted.

Natalia was caught off guard. She had perhaps two seconds to decide.

The professional rules were unambiguous: render the speaker's words faithfully, verbatim if possible. An interpreter who tones things down is no longer neutral; she has taken a side, however well-meaning. She had defended this principle in countless arguments with friends who felt that interpreters ought to "help". If a diplomat chose to insult someone, that was his responsibility, not hers.

But she also knew exactly what would happen if she translated it word for word into the opposing minister's earpiece. The minister, who was not famous for his patience either, would walk out. The talks would collapse. There would be a diplomatic incident, and newspapers on both sides would have the goat on their front pages by morning. Somewhere, in a month or two, a few thousand people in a small town would have a colder winter than necessary.

In the end, she did something she had never done before. She switched her microphone to the channel reserved for interpreters to address the chair, and said, in a perfectly neutral voice: "The interpreter notes that the delegate's last remark appears not to have been intended for the record. Does the delegate wish it to be interpreted?"

There was a long silence. The diplomat stared at the interpreters' booth. For a moment, she thought she had overstepped the mark catastrophically. Then, to everyone's astonishment, he laughed — briefly, gruffly — and said, into his microphone, "No. Strike it."

The meeting went on. Nobody outside the room ever heard about the goat.

Her senior colleague, a veteran with thirty years' experience, took her aside afterwards. She expected to be told off. Instead, he said that he had done something similar only twice in his career, and that both times he had spent a sleepless night afterwards wondering if he had been right. The principle of neutrality, he said, existed for good reasons; the people with power should not be able to hide behind their interpreters, nor insult others with impunity, safe in the belief that their words would be softened. But the profession had always depended, quietly, on the presence of mind to notice when a sentence wasn't a statement at all, just a man forgetting where he was.

"You didn't change his words," he said. "You gave him the chance to change them himself. That's the difference between discretion and censorship. Hold on to it."

She has. She has never had to use it again. But she still has the transcript of that afternoon, in which, at 16:47, a single line reads: "Remark withdrawn by the delegate." It is, she says, her favourite sentence she has ever interpreted, precisely because she didn't.`,
},
{
  id: "story-c2-05", art: "mountain",
  title: "The Mastery Problem",
  description: "A world-class violinist, at the peak of her career, realises she has not enjoyed playing for years.",
  words: ["the pursuit of excellence", "to hit a plateau", "to go through the motions", "a prodigy", "to have nothing left to prove", "to rekindle", "deliberate practice", "the law of diminishing returns"],
  body: `By the age of forty, Maria Ionescu had played in every major concert hall in Europe. She had been a prodigy at seven, a competition winner at sixteen and a household name in Romania by twenty-five. Critics described her technique as "beyond reproach" and her interpretation of the Brahms concerto as "definitive". She practised six hours a day, every day, as she had for thirty-three years.

She first noticed the problem in a hotel room in Hamburg. She was warming up before a concert, playing a scale she had played perhaps a hundred thousand times, when she realised she could not remember the last time she had enjoyed it. Not the concert, the applause, the reviews — she still felt those, faintly. The playing itself. The physical act of drawing a bow across a string had become something she did the way other people brushed their teeth.

At first, she put it down to tiredness. But the feeling persisted, and over the following months, she began to understand it. She had hit a plateau so high that no one else could see it. Every hour of practice now made her perhaps a fraction of one percent better, in ways audible only to her and to two or three critics. She was well into the territory of diminishing returns. She was going through the motions at a level of perfection that made the motions invisible, even to herself.

The cruellest part was that she had nothing left to prove, and therefore no reason to stop. The pursuit of excellence, which had once felt like climbing, now felt like guarding a summit — and summits, she noticed, are cold and lonely places where nothing grows.

What finally broke the spell was a child. Her niece, Ilinca, eight years old, was learning the violin in Cluj, badly, with the cheerful incompetence of a child who has not yet been told it matters. Maria visited at Christmas and, reluctantly, agreed to listen to her play a folk song. It was dreadful: out of tune, rhythmically chaotic, the bow skidding off the strings. Ilinca played it with her eyes shut and a smile of pure, uncomplicated joy.

Maria went home and did something she had not done since childhood. She played for an hour without a plan. No scales, no repertoire, no deliberate practice targeting her weaknesses. She improvised. She played folk tunes her grandmother had sung. She made mistakes on purpose, to hear what they sounded like. At one point she laughed out loud, alone in her apartment, at a terrible wrong note.

It did not rekindle everything at once. But it was a crack in the ice.

Over the next two years, she made changes that worried her agent: fewer concerts, more chamber music with friends, a recording of Romanian folk songs that the critics found charming but "unexpected". She took up teaching, not prodigies but adult beginners — lawyers, nurses, a retired bus driver — who played terribly and loved it. She cut her practice to four hours.

Her technique, she admits, is perhaps one percent less beyond reproach than it was. She suspects the critics have noticed. She has stopped caring. What she has gained is harder to measure: the experience, which she had almost forgotten, of music as something that happens to you rather than something you produce.

Mastery, she now tells her students, is a wonderful thing to pursue and a dangerous thing to achieve. The danger isn't failure. It's arriving at the top of the mountain and forgetting that the point was never the summit. The point was the climb, and the view, and the cold air in your lungs on the way up.`,
},
{
  id: "story-c2-06", art: "envelope",
  title: "The Ghostwriter",
  description: "For fifteen years, Piotr has written the memoirs of famous people. Then he is hired to write the life story of a man he despises.",
  words: ["to ghostwrite", "to whitewash", "to put words in someone's mouth", "a conflict of interest", "to have qualms about", "to sell out", "self-serving", "a Faustian bargain"],
  body: `Piotr Gajewski's name appeared on none of the eleven books he had written. He was a ghostwriter, and a good one: discreet, fast and gifted at turning the rambling recollections of footballers, singers and business leaders into memoirs that sounded more like them than they did. He had long ago made peace with the invisibility. It paid well, and he told himself that his real books, the novels he would write one day, would carry his name.

The phone call came on a Tuesday. A publisher wanted him to ghostwrite the memoir of Ryszard Wolski — a property developer who had spent the 1990s acquiring half of Piotr's hometown through deals that were, at best, legally ingenious. In the process, he had evicted dozens of families, including, in 1998, Piotr's own grandmother. She had died in a small rented room two years later. The fee for the book was three times Piotr's usual rate.

He had qualms. Of course he did. He told the publisher he needed a week to think about it, and spent most of that week arguing with himself in the bath.

The argument for refusing was obvious. Taking the job would mean spending months putting words in the mouth of a man he despised — helping him whitewash a career that had caused real harm. It was, by any measure, a conflict of interest so large it was almost comic.

The argument for accepting was less noble, and more interesting. Somebody was going to write this book. If not Piotr, then someone who didn't know or care about the families on Kościelna Street. Would it not be better, he asked himself, to be inside the story than outside it — to be the person shaping it, quietly, from within?

He knew, even as he made the argument, that it was partly self-serving. The fee would clear his debts. It would also buy him a year to write his novel. It had the shape, he thought, of a Faustian bargain, though he was not sure yet who would end up paying.

He took the job.

Wolski turned out to be both more and less monstrous than Piotr had imagined. He was charming, funny, generous with his time and almost entirely without reflection. He told his story as an epic of risk and vision in which the evicted families appeared, if at all, as "difficulties with the old tenants". Piotr listened, recorded and, one afternoon, quite deliberately, asked about Kościelna Street.

Wolski paused. "That was a hard year," he said. "A lot of old people. I didn't enjoy that part."

"Do you remember any of them?"

There was a long silence. "No," said Wolski, and for a moment he looked genuinely unsettled — as if he had just noticed a room in his own house that he'd never entered.

The finished memoir was polished and readable, and Wolski was delighted with it. But it contained one chapter that the publisher had not expected: four careful pages about Kościelna Street, written in Wolski's voice, in which the developer admitted that he could not remember the names of the people he had evicted, and wondered, briefly and uncomfortably, whether he ought to.

Wolski signed off on it. Piotr never knew whether he had really read it.

Did he sell out? He still doesn't know. The novel, which he wrote in the year the fee bought him, is about a ghostwriter. His grandmother is in it, under her real name. This time, his name is on the cover.`,
},
{
  id: "story-c2-07", art: "key",
  title: "Probability",
  description: "A statistician who has spent her life calculating risk receives a diagnosis that comes with a number attached.",
  words: ["the odds", "to beat the odds", "a margin of error", "to take something at face value", "to defy", "to live with uncertainty", "a sense of agency", "cold comfort"],
  body: `Dr Halina Brzezińska had spent thirty years explaining to people that they misunderstood numbers. She was a statistician, and she had a particular fondness for the moment, in her lectures, when she revealed that a test with ninety-nine percent accuracy could still be wrong most of the time, or that the odds of dying in a plane crash were lower than the odds of being killed by a vending machine. People, she liked to say, were very bad at living with uncertainty. They wanted yes or no. The world offered only probably.

Then, at fifty-eight, she was told by a kind young oncologist that she had a five-year survival rate of thirty-two percent.

She had expected to take the number at face value. She was, after all, the person who knew what it meant. She knew that it was an average drawn from thousands of patients with different ages, different treatments and different luck. She knew that it described the past, not her future; that the margin of error was wide; that a percentage was not a sentence. For the first few days, she discussed it with her husband in the calm, careful voice she used for students.

Then, on the fifth night, she woke at three in the morning and found that she could not think of anything except the number. Thirty-two. Sixty-eight. The two figures sat in the dark like a pair of strangers at the foot of the bed.

It was a humbling discovery. Knowing how probability worked was, it turned out, cold comfort. Her expertise was very good at describing a crowd. It had nothing at all to say about the one person in that crowd she actually cared about.

So she did what she always did when she didn't understand something: she studied it. She read the original research behind her number and discovered, with professional irritation, that it was nine years old, based on treatments since superseded, and calculated on a population significantly older and sicker than she was. Her own, adjusted estimate — calculated, she admitted, with an emotional interest that would have failed any peer review — was somewhat better. Not good. Better.

But the real change was not in the number. It was in her relationship to it. She noticed that the statistic had made her feel like a passenger in her own life, waiting to discover which of two boxes she would fall into. And yet there were things within her control: the treatment she chose, how she spent her days, how much she walked, who she saw. None of them would let her defy the odds by force of will — she had no patience for that kind of thinking — but they gave her back a sense of agency. She stopped asking which box she was in. She started asking what she wanted to do while the question remained open.

She wrote about it, eventually, in a short essay for a medical journal, addressed to doctors who deliver numbers to patients. Give the number, she advised, if the patient wants it. But give its age, its population and its limits as well. And remember that you are handing a crowd to a person — and the person will always, at three in the morning, mistake herself for the average.

That was six years ago. She is, by her own sardonic description, "a data point in the thirty-two percent". She has never felt that she beat the odds. Odds aren't beaten. They simply describe what happens to people, and one of the things that happened to her was more time.

She is still teaching. The vending machine statistic is still in her first lecture. But she has added a new slide at the end, a single line on a white background: "Probability describes everyone. It predicts no one."`,
},
{
  id: "story-c2-08", art: "cup",
  title: "Small Talk",
  description: "A brilliant but awkward engineer is told he will only be promoted if he masters small talk. He approaches the problem like an engineer.",
  words: ["to make small talk", "to break the ice", "to come across as", "a social lubricant", "to read the room", "stilted", "to be at ease", "to miss the point"],
  body: `In his annual review, Michał Jankowski was told two things. The first was that he was the most technically gifted engineer in the company, and that his work on the new water-filtration system had saved a major contract. The second was that he would not be promoted to team leader until he learnt to make small talk.

"Clients find you…" His manager searched for a diplomatic word. "Efficient."

Michał was baffled, then offended, then intrigued. He had always considered small talk a pointless social ritual, the conversational equivalent of a handshake: something people did because they had always done it, conveying no information whatsoever. Talking about the weather when everyone could see the weather seemed to him not merely boring but slightly dishonest. Nevertheless, he wanted the promotion. So he approached small talk the only way he knew how: as an engineering problem.

He read eleven books on the subject. He made spreadsheets. He classified conversational openings by risk and reward, and developed what he called a "decision tree" for moving from greeting to substantive discussion in under four minutes. He practised in front of the mirror and, more alarmingly, on the receptionist, who began to avoid the lifts.

The results were not encouraging. His small talk was technically flawless and profoundly stilted. He asked about people's weekends with the intensity of a police interview. He came across as a man reading from an invisible script, which, to be fair, he was. A client in Gdańsk told his manager, not unkindly, that talking to Michał felt "like being surveyed".

The breakthrough came from an unexpected direction. Waiting for a delayed train in Katowice, he found himself sitting next to an elderly woman who was attempting, and failing, to get a ticket machine to accept her card. Without thinking about his decision tree, he helped. The machine was broken in an interesting way, and he spent ten minutes explaining to her, with genuine enthusiasm, exactly why. She asked questions. He answered them. She told him her late husband had been a railway engineer, and they talked for forty minutes about signalling systems in the 1970s, until her train came.

On the platform, she shook his hand. "You're very easy to talk to," she said.

He sat on his own train in mild shock, trying to work out what had happened. Slowly, he realised that he had been missing the point. He had been treating small talk as a set of correct sentences, when it was really an act of attention. Its function wasn't to exchange information. It was a social lubricant whose real message was simply: I am interested in you, and you are safe with me. You could not fake that with a script. But you could do it with curiosity, which he had in abundance — he had simply never thought to point it at people.

He abandoned the spreadsheets. In meetings, he stopped asking how people's weekends were and started asking about the things he genuinely wanted to know: how their factory had been designed, why they had chosen that supplier, what had gone wrong the last time. People, it turned out, loved talking about their work to someone who was actually listening. He learnt, slowly, to read the room — to notice when someone was tired, or worried, or about to say something important.

He got the promotion eight months later. He is still not entirely at ease with talk about the weather. But he has found a compromise that satisfies his sense of honesty: when a client mentions the rain, he asks them how it affects their drainage. It is, he says, a far better icebreaker than anyone would believe.`,
},
{
  id: "story-c2-09", art: "plane",
  title: "The Metaphor Machine",
  description: "A speechwriter for a prime minister discovers that the most powerful line she ever wrote has been used to justify something she finds abhorrent.",
  words: ["to coin a phrase", "to take on a life of its own", "to resonate with", "to twist someone's words", "rhetoric", "to backfire", "to disown", "unintended consequences"],
  body: `Karolina Mazur had written thousands of sentences for other people to say, but only one had become famous. In 2019, working as a speechwriter for a newly elected prime minister, she had coined a phrase for a speech about immigration and labour shortages: "A country is not a house to be locked. It is a garden to be tended." The line had resonated with almost everyone. It was quoted in newspapers, printed on posters, painted on a wall in Łódź. Teachers used it in civics classes. For a few months, she was quietly, anonymously proud.

Then, four years later, after a change of government, she heard it again — in a speech announcing a policy she found abhorrent.

The new minister quoted it word for word and then continued: "And every gardener knows that some plants must be removed so that others can grow." The policy that followed involved a dramatic tightening of residency rules and the deportation of several thousand people who had lived in the country for years.

Karolina listened to it on the radio in her kitchen and felt physically sick. She had written the metaphor as an argument for openness, for care, for the idea that a nation was something living that you nurtured rather than defended. Now it was being used, with complete fluency, to argue the opposite. And the worst part — the part that kept her awake that night — was that the twist was not illegitimate. Gardeners did remove plants. Tending did involve weeding. She had built a metaphor that could cut in both directions, and she had simply assumed that everyone would use the blade she preferred.

Her first instinct was to disown the phrase publicly, in an angry newspaper column. She drafted it. Re-reading it the next morning, she realised it would accomplish very little. The phrase had long since taken on a life of its own; it didn't belong to her any more than a coin belongs to the mint. Any attempt to claim it back would look like what it was: a speechwriter complaining that people had twisted her words, which was, after all, what rhetoric had always done.

Instead, she did something more uncomfortable. She went back through all the speeches she had ever written and looked at her favourite metaphors with fresh, suspicious eyes. A country as a family. The economy as an engine. Politics as a journey. Each image smuggled in a whole set of assumptions — about who belonged, who was in charge, where everyone was going. A family has parents and children; who, then, are the children? An engine has parts that can be replaced. Journeys have destinations, and people who fall behind. She had chosen these metaphors because they were vivid and memorable. She had rarely asked what else they carried.

She now teaches a course on political rhetoric at a university in Warsaw. On the first day, she writes her famous line on the board and asks the students to use it to argue for something she would hate. They always manage within five minutes.

Metaphors, she tells them, are the most powerful tool a speechwriter has, precisely because they make an argument without seeming to make one. That is also why they so often backfire. The unintended consequences of a beautiful sentence are rarely visible on the day it is written. They become visible years later, in someone else's mouth.

The wall in Łódź is still painted with her line. Someone has added, underneath, in smaller letters: "Who decides what's a weed?" She has never found out who wrote it. She considers it the best edit she has ever received.`,
},
{
  id: "story-c2-10", art: "suitcase",
  title: "What Remains",
  description: "Sorting through her late father's belongings, a woman finds evidence of a life he never told anyone about.",
  words: ["to piece together", "to come to light", "to be none the wiser", "a double life", "to reconcile", "to bear a grudge", "to set the record straight", "to lay something to rest"],
  body: `Her father had been, by every account including his own, an entirely ordinary man. Andrzej Nowicki had worked for thirty-four years as an accountant in a cement factory in Opole. He had married once, raised two daughters, grown tomatoes, followed the local football team with unrewarded loyalty and died, at seventy-nine, in his armchair, during the second half of a match. At the funeral, the priest struggled to find much to say beyond the tomatoes.

It was Ewa, the elder daughter, who found the suitcase. It was at the back of the garage, behind the lawnmower, an old brown leather case with a broken clasp that he must have hidden, she later realised, very deliberately. Inside, there were letters — perhaps two hundred of them — written in French, tied in bundles with string. There were photographs of a woman Ewa had never seen, standing on a beach she didn't recognise. There was a child's drawing signed "Luc, 1987". And there was a bank book recording a small payment, every month, for twenty-two years, to an account in Lyon.

It took her six weeks to piece it together. Her French was poor, and the letters were painful to read in more ways than one. In 1984, on a work trip to an industrial fair in France, her father had met a widowed teacher called Hélène. What followed was not, as Ewa first feared, a double life in the cinematic sense. He had not been secretly visiting Lyon. As far as she could tell, he had seen Hélène only three more times. But there had been a child, Luc, born the following year — and for over two decades, her father had sent money, and letters, to a son he barely knew, while at home his wife and daughters were none the wiser.

Ewa's first reaction was fury, on behalf of her mother, who had died eight years earlier. Then came a stranger feeling: grief, of a new and complicated kind, for a man she evidently hadn't known at all. Her sister, Kasia, refused to read the letters and said she would bear a grudge for the rest of her life. Ewa wasn't sure what she felt. The father in the letters was tender, guilty, funny and sad in ways the father in the armchair had never been. She could not reconcile the two men. She began to suspect that she wasn't supposed to.

She found Luc on social media in an afternoon. He was thirty-seven, an engineer in Lyon, married with two children. She wrote to him, deleted it, and wrote again. He replied within the hour. He had known about her and Kasia his whole life, he wrote. He had always wondered whether they knew about him.

They met in Kraków the following spring, halfway between their lives. He had her father's hands and, unsettlingly, his laugh. He told her that the letters had arrived every month until 2007, and then stopped, without explanation. He had assumed for years that he'd been forgotten. Ewa showed him the last bundle: drafts, unsent, from 2007 to 2019. Their father had kept writing. He had simply stopped posting.

Neither of them knows why. They have stopped needing to. Luc came to Opole in the summer and stood at the grave for a long time. Kasia, to everyone's surprise, came too.

Ewa sometimes thinks about setting the record straight — telling the priest, perhaps, that there was more to her father than tomatoes. But she has decided that the story belongs to the three of them now. It has been laid to rest, not by being solved, but by being shared. The brown suitcase lives in her spare room. Every so often, Luc's children, on their visits, ask to look at the photographs of the beach. They are, after all, part of what remains.`,
},
];
