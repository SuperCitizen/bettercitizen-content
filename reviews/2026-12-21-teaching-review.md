# Teaching review: the curriculum against the veteran professor

*21 December 2026. Reviewed: every pack in `packs/` as it stood that day (55 packs, 204 lessons, the same set as release 2026.12.18), against lesson spec 1.1.0. This is a review, not an edit: nothing in `packs/` was changed and nothing was committed.*

Chris asked for a review of all the packs and curriculum, to find where it can "do a better job of conveying things the way a professor would, in college, who's been doing this for 40 years", grounded in the most-viewed YouTube videos of professors teaching this material.

**In brief**

- The curriculum is strong on everything the lesson standard asks for. Its weaknesses are, overwhelmingly, things the standard does not ask for. That makes them cheap to fix at the source.
- **Nothing is asked before it is told.** Every one of 23 independent reviewers reported it. Cold opens pose a puzzle and answer it in the same paragraph; checks confirm what was just explained. The best lecturers do the reverse: the room commits first, and its own answer becomes the lesson.
- **The lecture scripts already teach better than the pages**, because the listening standard requires a map, a recall prompt, pauses and a return to the opening, and the reading standard does not. The quickest gain in the whole curriculum is to carry the lecture's moves back to the page.
- **Cases are named, not carried.** Lessons run to nineteen cases, or 21 orders and statutes in 570 words. A veteran takes one case and stays with it, then changes one fact and asks again.
- **On contested ground the positions are stated fairly and never meet.** Add each position's hardest case, one exchange, the split between facts and values, and a symmetry test. About a dozen lessons, mostly the third "policy landscape" lesson of an issue pack, have a narrator sentence that carries a view or leave one side unspoken; those should be attributed or cut first.
- **Videos compress the lesson instead of choosing one idea; multiple-choice answers can still be picked by length in 68 percent of questions; the coach's "seeds" are answer keys.** One assessment (`socialism`, lesson 1) keys an answer that contradicts its lesson.

Contents: §1 how this was done · §2 the rubric and the eighteen lectures behind it · §3 cross-cutting findings and what they mean for the lesson standard · §4 the highest-value fixes, ranked · §5 eight sample rewrites · §6 every pack, one by one · §7 summary.

## 1. How this was done

**The lectures.** I searched YouTube itself (48 queries, each sorted by view count and limited to videos over twenty minutes) for professors teaching American government, the Constitution and constitutional law, political philosophy, political economy and civics. Every view count below is the figure the Video checker connector reported for that video on 21 December 2026. Eighteen lectures were then watched in full through the Video checker (`get_video`: complete timestamped transcript plus key frames; `get_frames` where a slide or the board mattered). I watched five myself (Sandel episode 1, Duane, Shapiro, Arnn, Goluboff); three helper agents watched the other thirteen and wrote timestamped technique notes, and I checked a sample of their claims against the transcripts with `search_transcript` (nine of nine were there; their timestamps mark the start of a 30-to-60-second caption block, so a moment can fall up to a minute after its stamp). Nothing in §2 comes from memory or from a web page about a lecture. The connector's helper went offline for a few minutes mid-run and came back; all eighteen lectures were fetched in full. One helper could not fetch a last batch of extra close-up frames for two lectures (Haidt, Reich); no observation depends on them.

**What "most viewed" turned up.** Sorted honestly by views, the top of the list is not the introductory American government course. It is political philosophy (Sandel), international relations (Mearsheimer), a law professor on the Fifth Amendment (Duane) and political economy (Wolff, Gruber). The most-viewed session of an actual constitutional law class that I found has about 126,000 views (Goluboff on *Marbury*); Harvard's own American Government course lectures sit near 70,000. I kept a few lower-viewed lectures because they are the closest to what the packs teach: a constitutional law class, a class on reading a case, and two Yale American history courses. Left out on purpose: explainer channels (Crash Course, Heimler, Khan Academy), interviews and podcasts (the Hoover Institution's Sowell conversations, the Sarah Paine episodes), exam-coaching lectures on the Indian constitution (which dominate raw view counts for "constitution lecture"), and lectures outside the subject (Sapolsky's biology course).

**A caution about the sample.** Several of the most-viewed lectures are advocacy: Mearsheimer, Wolff, Friedman, Haidt and Arnn each argue a thesis and tell the room what to think. BetterCitizen does not. The rubric takes their technique and, on contested ground, treats them as counter-examples; the model there is the teachers who withhold the verdict (Sandel, Goluboff, Gruber on his kidney case, Coughlin, Stoler). Nothing here borrows a lecture's wording or its structure.

**The content review.** Twenty-three reviewer agents each read a group of packs in full (every lesson's reading version, its lecture script, its assessment and its video script, plus the pack introduction) against the same brief: the twelve-point rubric, the house standards (`LESSON_SPEC.md` 1.1.0, which matches the connector's `get_lesson_spec`; `VIDEOS.md`), and a rule that every finding must quote the passage verbatim. I then checked their work. Every quoted passage was tested mechanically against the file it was said to come from: 343 of 346 matched word for word, and the three others are passages the script could not match as one string (two quotations joined across paragraphs or files, and one set out over several lines). I also read a sample of the lessons myself to see whether the judgments held (§6 lists what I checked). The task named `AGENTS.md` and `CONTENT.md` in this repo; neither exists here (`CONTENT.md` is in the app repo). The standards this repo does keep are `LESSON_SPEC.md`, `STYLE.md`, `LECTURES.md`, `VIDEOS.md` and `COMPONENTS.md`.

**Out of scope.** Fact-checking and currency (the 4 November review covered those), the reference collections (glossary, issues, ideologies, people), and formatting.

## 2. The rubric, and the lectures behind it

### The lectures

| # | Lecture | Teacher | Views (21 Dec 2026) | Watched by |
| --- | --- | --- | --- | --- |
| 1 | [Justice, episode 1: The Moral Side of Murder](https://youtu.be/kBdfcR-8hEY) (Harvard) | Michael Sandel | 42,987,238 | me |
| 2 | [Why is Ukraine the West's Fault?](https://youtu.be/JrMiSQAGOS4) (University of Chicago) | John Mearsheimer | 30,466,123 | helper |
| 3 | [Don't Talk to the Police](https://youtu.be/d-7o9xYp7eE) (Regent Law; the Fifth Amendment) | James Duane | 22,025,049 | me |
| 4 | [Opposition to Paying for Capitalism's Crisis](https://youtu.be/-6DLT9MHO4M) (The New School) | Richard Wolff | 9,746,354 | helper |
| 5 | [Justice, episode 2: Putting a Price Tag on Life](https://youtu.be/0O2Rq4HJBxw) (Harvard) | Michael Sandel | 6,238,295 | helper |
| 6 | [Power and Politics in Today's World, lecture 1](https://youtu.be/BDqvzFY72mg) (Yale) | Ian Shapiro | 4,100,817 | me |
| 7 | [14.01 Principles of Microeconomics, lecture 1](https://youtu.be/_OkTw766oCs) (MIT) | Jonathan Gruber | 3,524,100 | helper |
| 8 | [Constitution 101, lecture 1](https://youtu.be/oU5gasRxYdU) (Hillsdale) | Larry Arnn | 2,783,423 | me |
| 9 | [The Original Intent of the Constitution](https://youtu.be/CCTlS9_07us) (The Great Courses) | Mark Stoler | 2,329,248 | helper |
| 10 | [The Coming Collapse of the Middle Class](https://youtu.be/akVL7QY0S8A) (UC Berkeley, Jefferson Lecture) | Elizabeth Warren | 1,453,425 | helper |
| 11 | [Introduction: What is Political Philosophy?](https://youtu.be/xhm55mIdSuk) (Yale) | Steven B. Smith | 1,289,615 | helper |
| 12 | [Is Capitalism Humane?](https://youtu.be/27Tf8RN3uiM) (lecture at Cornell) | Milton Friedman | 1,247,480 | helper |
| 13 | [How to Read a Case](https://youtu.be/u9FDzeoT7SU) (UVA Law) | Anne Coughlin | 969,829 | helper |
| 14 | [Two Incompatible Sacred Values in American Universities](https://youtu.be/Gatn5ameRr8) (Duke) | Jonathan Haidt | 773,237 | helper |
| 15 | [Wealth and Poverty, class 1](https://youtu.be/1f2blKai7HA) (UC Berkeley) | Robert Reich | 597,248 | helper |
| 16 | [The Civil War and Reconstruction, lecture 1](https://youtu.be/QXXp1bHd6gI) (Yale) | David Blight | 403,241 | helper |
| 17 | [The American Revolution, lecture 1](https://youtu.be/shTBSGoYtK0) (Yale) | Joanne Freeman | 388,005 | helper |
| 18 | [Marbury v. Madison: a mock class](https://youtu.be/DwL91cY_0Qg) (UVA Law) | Risa Goluboff | 125,758 | me |

The helpers' full notes (about 500 to 900 words a lecture, every observation timestamped) are in the shared notes folder for this session group, as `professor-lectures-set1.md`, `-set2.md` and `-set3.md`.

### What they do that makes it land

Twelve points. Each gives what the best of these teachers do, with a link to the moment; what the house standard already asks; and the test the reviewers applied. Where a famous lecturer does the opposite, that is noted too, because the weak moments were as instructive as the strong ones.

**R1. Commit before you teach.** The room is made to guess, vote or feel a contradiction before anything is explained, and its own wrong guess becomes the evidence. Sandel polls the hall on his first dilemma ninety seconds in [Sandel 1 1:38](https://youtu.be/kBdfcR-8hEY?t=98) and does not name a principle for another eleven minutes [Sandel 1 13:06](https://youtu.be/kBdfcR-8hEY?t=786). Warren asks what a forecaster in 1970 would have predicted [Warren 7:42](https://youtu.be/akVL7QY0S8A?t=462), then breaks the forecast with four guess-and-reveal rounds [Warren 15:59](https://youtu.be/akVL7QY0S8A?t=959). Reich has the room vote on where the gains went [Reich 22:06](https://youtu.be/1f2blKai7HA?t=1326) before he shows the chart [Reich 23:58](https://youtu.be/1f2blKai7HA?t=1438). Duane reads out a short news item, warns of a quiz [Duane 1:00](https://youtu.be/d-7o9xYp7eE?t=60), and sixteen minutes later most of the room misremembers it [Duane 17:18](https://youtu.be/d-7o9xYp7eE?t=1038): their error is his argument. Freeman says aloud what the room already believes and has a letter contradict it inside 75 seconds [Freeman 1:15](https://youtu.be/shTBSGoYtK0?t=75). Shapiro shows two film clips from the same country thirty years apart ([Shapiro 3:51](https://youtu.be/BDqvzFY72mg?t=231), [Shapiro 9:50](https://youtu.be/BDqvzFY72mg?t=590)) and only then states the course's questions [Shapiro 20:33](https://youtu.be/BDqvzFY72mg?t=1233). The counter-examples are just as clear: Gruber spends eleven minutes on definitions before his first puzzle [Gruber 3:08](https://youtu.be/_OkTw766oCs?t=188), and Blight ten on logistics [Blight 0:01](https://youtu.be/QXXp1bHd6gI?t=1).
*The house standard:* requires a cold open and calls the Checkpoint "predict, then reveal", but places checks "after roughly every major section", and a lecture's think-pause is a question, a pause, "then the answer".
*Test:* before the central idea is explained, is the learner made to predict, choose or notice a puzzle? Does the cold open pose a problem the lesson then solves, or a scene that is dropped?

**R2. One case, carried deep.** They spend minutes on one case, with names, days and what each person knew, before asking anything of it, and it carries the session. Sandel gives the lifeboat case five minutes of plain fact [Sandel 1 29:28](https://youtu.be/kBdfcR-8hEY?t=1768) before he asks for a verdict [Sandel 1 34:34](https://youtu.be/kBdfcR-8hEY?t=2074). Goluboff and Coughlin each spend a whole hour inside one opinion ([Goluboff 8:53](https://youtu.be/DwL91cY_0Qg?t=533), [Coughlin 6:37](https://youtu.be/u9FDzeoT7SU?t=397)); Coughlin catches herself adding a dramatic verb the text does not support and takes it back [Coughlin 17:49](https://youtu.be/u9FDzeoT7SU?t=1069). Gruber's one auction carries eight minutes [Gruber 17:51](https://youtu.be/_OkTw766oCs?t=1071). Warren holds the same four-person family through every comparison [Warren 14:51](https://youtu.be/akVL7QY0S8A?t=891). The historians add a rule of their own: tell it as the people in it lived it, not knowing how it ends [Freeman 37:55](https://youtu.be/shTBSGoYtK0?t=2275). The weak version is the roll-call: seven thinkers in a minute [Smith 25:25](https://youtu.be/xhm55mIdSuk?t=1525), or a run of facts with no room between them [Stoler 7:42](https://youtu.be/CCTlS9_07us?t=462).
*The house standard:* "concrete before abstract: name the year, the state, the case, the person, the dollar figure, then the rule." It asks for concreteness, not depth.
*Test:* does each hard idea get one case developed far enough to reason from, or a string of name-checks? In history, is the outcome read backward as inevitable?

**R3. Vary one fact and ask again.** After a rule, they change one fact and ask whether the answer changes; that is how the room finds what the rule turns on. Sandel's driver becomes a bystander [Sandel 1 4:03](https://youtu.be/kBdfcR-8hEY?t=243), then a man at a lever [Sandel 1 8:52](https://youtu.be/kBdfcR-8hEY?t=532), then a doctor and a surgeon ([Sandel 1 9:56](https://youtu.be/kBdfcR-8hEY?t=596), [Sandel 1 10:36](https://youtu.be/kBdfcR-8hEY?t=636)); later, consent is added [Sandel 1 38:45](https://youtu.be/kBdfcR-8hEY?t=2325), then a lottery [Sandel 1 42:39](https://youtu.be/kBdfcR-8hEY?t=2559), then a change of mind [Sandel 1 44:50](https://youtu.be/kBdfcR-8hEY?t=2690). Goluboff moves the appointment to a tavern [Goluboff 16:46](https://youtu.be/DwL91cY_0Qg?t=1006) and then rewrites the statute's term of office [Goluboff 21:54](https://youtu.be/DwL91cY_0Qg?t=1314). Sandel adds the case that cuts against the room's instinct [Sandel 2 12:09](https://youtu.be/0O2Rq4HJBxw?t=729); Reich sweetens his offer and polls again [Reich 1:09:01](https://youtu.be/1f2blKai7HA?t=4141); Coughlin presses the rule with three precedents whose outcomes feel wrong [Coughlin 55:56](https://youtu.be/u9FDzeoT7SU?t=3356).
*The house standard:* a challenge check "applies the idea to a case the section did not discuss". One new case, not a controlled variation.
*Test:* after a rule, does the lesson change one variable and re-ask, or give the rule, a confirming example, and move on?

**R4. Use first, name second.** The term arrives after the room has reasoned with the thing. Sandel's two labels come after twelve minutes of cases [Sandel 1 13:52](https://youtu.be/kBdfcR-8hEY?t=832). Goluboff names a doctrine only after the hypothetical that needs it [Goluboff 18:20](https://youtu.be/DwL91cY_0Qg?t=1100). Gruber lets students raise objections and then gives each its technical name ([Gruber 20:39](https://youtu.be/_OkTw766oCs?t=1239), [Gruber 22:07](https://youtu.be/_OkTw766oCs?t=1327)). Where they slip, it shows: Smith defines his key term [Smith 13:37](https://youtu.be/xhm55mIdSuk?t=817) five minutes before illustrating it [Smith 18:28](https://youtu.be/xhm55mIdSuk?t=1108), and Coughlin's one stumble is jargon ahead of its gloss [Coughlin 3:51](https://youtu.be/u9FDzeoT7SU?t=231).
*The house standard:* the lecture spec has it ("say what happens in plain verbs, then name it"). The reading spec says "define a term on first use".
*Test:* are terms introduced after the learner has used the idea, and reused? How many new terms does a section introduce?

**R5. Read the source slowly, and let it overturn something.** Goluboff has a student read the opinion aloud and stops at every phrase the room cannot yet read [Goluboff 9:54](https://youtu.be/DwL91cY_0Qg?t=594); later two students read out the Court's quotation of Article III and the article itself, and the class finds what was left out [Goluboff 31:11](https://youtu.be/DwL91cY_0Qg?t=1871). Arnn takes one clause of the Declaration a word at a time [Arnn 5:08](https://youtu.be/oU5gasRxYdU?t=308) and reads its list of grievances against the Constitution's structure [Arnn 3:06](https://youtu.be/oU5gasRxYdU?t=186). Freeman sets the scene, reads, then says it again plainly [Freeman 1:15](https://youtu.be/shTBSGoYtK0?t=75), and proves a point with witnesses from opposing camps [Freeman 19:37](https://youtu.be/shTBSGoYtK0?t=1177). Blight reads the part of a famous speech that nobody quotes [Blight 10:34](https://youtu.be/QXXp1bHd6gI?t=634). Stoler puts the passage on screen, reads it, and ties it to the structure it explains [Stoler 17:58](https://youtu.be/CCTlS9_07us?t=1078). Coughlin shows how to infer what was argued from what the court rejects [Coughlin 19:58](https://youtu.be/u9FDzeoT7SU?t=1198).
*The house standard:* "overturn an assumption with the text"; reading level 2 must "put a primary document in front of the reader at length and ask a question only it can answer". Level 3 has no such duty.
*Test:* where a text carries the point, is it read (what does this word do? what is missing?) or quoted and at once paraphrased?

**R6. Ask at the hinge, wait, and use the wrong answer.** Goluboff tells a student she is not supposed to know the term yet [Goluboff 10:24](https://youtu.be/DwL91cY_0Qg?t=624), says she will wait for hands [Goluboff 26:31](https://youtu.be/DwL91cY_0Qg?t=1591), and thanks a wrong answer and asks for another [Goluboff 33:59](https://youtu.be/DwL91cY_0Qg?t=2039). Coughlin leaves a silence of about half a minute, then builds on a half-right reply [Coughlin 42:56](https://youtu.be/u9FDzeoT7SU?t=2576). Gruber turns each raw objection into a named category [Gruber 20:39](https://youtu.be/_OkTw766oCs?t=1239) and tells one student plainly that his point belongs to the other question [Gruber 24:37](https://youtu.be/_OkTw766oCs?t=1477). Sandel asks a student what follows from the room's own vote [Sandel 2 44:49](https://youtu.be/0O2Rq4HJBxw?t=2689). Reich reads the faces and says a fifth of the room is lost and that it will come back [Reich 37:18](https://youtu.be/1f2blKai7HA?t=2238). Most of the famous lecturers never check understanding at all, and one treats agreeing as having understood [Wolff 44:19](https://youtu.be/-6DLT9MHO4M?t=2659).
*The house standard:* checks "answerable by applying", distractors that are "plausible near misses", explanations that "teach the distinction", a recall pair, think-pauses "taken from the lesson's checks first".
*Test:* do checks sit where the next idea is needed? Does each wrong choice encode a real confusion, and does the explanation say why it tempts? Does the free-response seed make the learner test their own answer?

**R7. Show the skeleton, recap at the joints, keep a refrain.** Goluboff gives away the ending and the three questions that lead to it [Goluboff 12:33](https://youtu.be/DwL91cY_0Qg?t=753), recaps before the close [Goluboff 51:19](https://youtu.be/DwL91cY_0Qg?t=3079), and asks one question again and again ([Goluboff 20:44](https://youtu.be/DwL91cY_0Qg?t=1244), [Goluboff 42:56](https://youtu.be/DwL91cY_0Qg?t=2576)). Coughlin's anchor question is said at the start [Coughlin 2:12](https://youtu.be/u9FDzeoT7SU?t=132), cashed in mid-way [Coughlin 26:45](https://youtu.be/u9FDzeoT7SU?t=1605) and returned to at the end [Coughlin 1:03:43](https://youtu.be/u9FDzeoT7SU?t=3823). Mearsheimer hands over a frame for any causal story before his content [Mearsheimer 9:35](https://youtu.be/JrMiSQAGOS4?t=575) and reuses his first diagram as his conclusion [Mearsheimer 37:57](https://youtu.be/JrMiSQAGOS4?t=2277). Reich's unanswered question links four sections ([Reich 20:14](https://youtu.be/1f2blKai7HA?t=1214), [Reich 59:35](https://youtu.be/1f2blKai7HA?t=3575)). Smith's sections each open with the question the last one created [Smith 12:01](https://youtu.be/xhm55mIdSuk?t=721). Arnn carries one distinction from the sixth minute [Arnn 6:10](https://youtu.be/oU5gasRxYdU?t=370) to the last [Arnn 33:38](https://youtu.be/oU5gasRxYdU?t=2018).
*The house standard:* the lecture must give "the promise and the map" and a gather. The reading version has no equivalent; it asks only that each section be "an argument or a mechanism, not a topic label".
*Test:* at any point could a learner say what question is being answered? Is there a line that returns?

**R8. One homely analogy, and say where it breaks.** Goluboff's snack for floor against ceiling [Goluboff 36:12](https://youtu.be/DwL91cY_0Qg?t=2172). Gruber says where models differ from physical laws [Gruber 8:10](https://youtu.be/_OkTw766oCs?t=490). Coughlin offers a silent film for the court's test [Coughlin 41:44](https://youtu.be/u9FDzeoT7SU?t=2504) and points out where the court's own metaphor fails [Coughlin 41:13](https://youtu.be/u9FDzeoT7SU?t=2473). Freeman says what her tour-guide founder cannot show [Freeman 32:58](https://youtu.be/shTBSGoYtK0?t=1978). The weaker lecturers stack images and never qualify one ([Stoler 6:40](https://youtu.be/CCTlS9_07us?t=400), and every analogy in lectures 2, 4 and 10).
*The house standard:* "one concrete analogy per hard idea, then say where it breaks". Already a rule; the test is whether it is kept.
*Test:* one analogy, carried, with its limit stated?

**R9. Numbers a person can hold; read the figure for the learner.** Wolff, with no slides, turns a rate into a fraction of every family [Wolff 14:30](https://youtu.be/-6DLT9MHO4M?t=870) and a bailout into dollars per household [Wolff 50:21](https://youtu.be/-6DLT9MHO4M?t=3021). Blight turns a death toll into candles on a field [Blight 36:10](https://youtu.be/QXXp1bHd6gI?t=2170). Warren fixes one rule for every number [Warren 8:32](https://youtu.be/akVL7QY0S8A?t=512), says what each line on a chart is [Warren 9:03](https://youtu.be/akVL7QY0S8A?t=543) and owns a chart's defect [Warren 11:32](https://youtu.be/akVL7QY0S8A?t=692). Reich describes the axes before showing the data [Reich 17:22](https://youtu.be/1f2blKai7HA?t=1042), gives two numbers at a time [Reich 20:55](https://youtu.be/1f2blKai7HA?t=1255), and spends four minutes on how such figures mislead [Reich 48:00](https://youtu.be/1f2blKai7HA?t=2880). Even Sandel loses the room with seven figures in a minute [Sandel 2 7:14](https://youtu.be/0O2Rq4HJBxw?t=434).
*The house standard:* for the ear, "one number a sentence". For the page, a figure is to be "introduced in prose" and its "meaning read afterward"; number density in prose is not addressed.
*Test:* how many numbers in the densest paragraph? Are figures converted to a human unit? Is each figure read?

**R10. On contested ground: each side in its holder's voice, its hardest case put to it, facts split from values, and a symmetry test.** Sandel hears the minority first [Sandel 1 34:34](https://youtu.be/kBdfcR-8hEY?t=2074), states a theory at its best in its author's terms before testing it [Sandel 2 1:06](https://youtu.be/0O2Rq4HJBxw?t=66), and says honestly that the question is not yet answered [Sandel 2 51:18](https://youtu.be/0O2Rq4HJBxw?t=3078). Gruber separates what happens from what should [Gruber 18:55](https://youtu.be/_OkTw766oCs?t=1135). Reich marks the line between the data and the judgment [Reich 25:08](https://youtu.be/1f2blKai7HA?t=1508) and withdraws a loaded adverb aloud [Reich 57:12](https://youtu.be/1f2blKai7HA?t=3432). Goluboff says her readings are not better than the Court's, only that the Court's were not required [Goluboff 37:22](https://youtu.be/DwL91cY_0Qg?t=2242), and sends students away to test their view on laws they like and laws they dislike [Goluboff 53:43](https://youtu.be/DwL91cY_0Qg?t=3223). Friedman's version of that test is that an excuse granted to one group must be granted to the other [Friedman 26:56](https://youtu.be/27Tf8RN3uiM?t=1616). Coughlin labels her own lean [Coughlin 57:37](https://youtu.be/u9FDzeoT7SU?t=3457) and then restores the other side [Coughlin 59:44](https://youtu.be/u9FDzeoT7SU?t=3584). Duane gives a police officer half his time and the last word [Duane 26:26](https://youtu.be/d-7o9xYp7eE?t=1586). Stoler sets out the historians' rival readings first and labels his own account an interpretation [Stoler 2:04](https://youtu.be/CCTlS9_07us?t=124). Haidt shows a mechanism on ground nobody contests before applying it where they do [Haidt 10:14](https://youtu.be/Gatn5ameRr8?t=614). The counter-examples: a rival reading called nonsense [Arnn 2:05](https://youtu.be/oU5gasRxYdU?t=125), the majority view given only in its weakest form [Mearsheimer 27:33](https://youtu.be/JrMiSQAGOS4?t=1653), opponents done as impressions [Wolff 22:11](https://youtu.be/-6DLT9MHO4M?t=1331), a room made to chant [Haidt 53:14](https://youtu.be/Gatn5ameRr8?t=3194).
*The house standard:* steel-man each position in its own terms, the same verbs for every side, paired examples, no verdicts, and once in a contested lecture the listener is asked for the best case for the side they find less convincing. Strong rules already. What they do not ask is that the positions *meet*.
*Test:* do the perspectives answer each other, or sit in parallel tabs? Is each given its hardest case? Is the factual dispute separated from the value dispute? Is there a symmetry test?

**R11. Make it matter to this learner, with candour.** Sandel warns the room what the course may cost them [Sandel 1 17:15](https://youtu.be/kBdfcR-8hEY?t=1035). Shapiro notices that half his room was not born when his story starts [Shapiro 2:39](https://youtu.be/BDqvzFY72mg?t=159) and says his is not the only way to teach it [Shapiro 21:08](https://youtu.be/BDqvzFY72mg?t=1268). Smith voices the sceptic's case against his own course and leaves it standing [Smith 2:34](https://youtu.be/xhm55mIdSuk?t=154). Coughlin admits the expert's blind spot in her first sentence [Coughlin 0:02](https://youtu.be/u9FDzeoT7SU?t=2) and says at the end what she left out [Coughlin 1:02:57](https://youtu.be/u9FDzeoT7SU?t=3777). Gruber says exactly when the derivation he is skipping will come [Gruber 13:24](https://youtu.be/_OkTw766oCs?t=804). Friedman and Mearsheimer both make the room's own history the example ([Friedman 38:03](https://youtu.be/27Tf8RN3uiM?t=2283), [Mearsheimer 24:23](https://youtu.be/JrMiSQAGOS4?t=1463)).
*The house standard:* a "Why this matters" callout exists; the voice is "a teacher who knows the material cold and likes the listener".
*Test:* does the lesson touch something the learner will meet in their own life, and say honestly what is simplified or unknown?

**R12. Close by gathering, returning and opening.** Sandel ends by turning the room's own answers into the three questions the course must now answer [Sandel 1 50:12](https://youtu.be/kBdfcR-8hEY?t=3012). Goluboff recaps, then opens the question her next class is about [Goluboff 52:31](https://youtu.be/DwL91cY_0Qg?t=3151). Stoler ends on four questions the framers left open [Stoler 30:12](https://youtu.be/CCTlS9_07us?t=1812). Friedman returns to his opening question with the reframing he gave it [Friedman 43:40](https://youtu.be/27Tf8RN3uiM?t=2620); Coughlin returns to her anchor [Coughlin 1:03:43](https://youtu.be/u9FDzeoT7SU?t=3823); Arnn to his first story [Arnn 31:38](https://youtu.be/oU5gasRxYdU?t=1898). The weak closes are logistics [Gruber 33:04](https://youtu.be/_OkTw766oCs?t=1984), an abrupt stop [Freeman 40:13](https://youtu.be/shTBSGoYtK0?t=2413), or three false endings [Blight 38:39](https://youtu.be/QXXp1bHd6gI?t=2319).
*The house standard:* a closing section on "what is settled and what is still contested, pointing to the next lesson"; the lecture's gather, and its close "back at the opening image".
*Test:* does the close return to the opening with the new understanding? Is what is "not settled" a real question the next lesson answers?

## 3. Cross-cutting findings

Twenty-three reviewers read different packs and wrote without seeing each other's notes. They came back with the same handful of patterns, most of them with counts. That agreement is the strongest evidence in this report, and it points somewhere specific: **most of what holds the curriculum back is not careless writing. It is what the lesson standard does not ask for.** The lessons do what the standard says. Where the standard is silent, they mostly do not.

The floor is high. Mean scores across the 55 packs, by rubric point:

| R1 commit first | R2 one case deep | R3 vary a fact | R4 use, then name | R5 read the source | R6 questions | R7 skeleton | R8 analogy | R9 numbers | R10 contested | R11 stakes | R12 close |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 3.0 | 3.2 | 3.6 | 3.0 | 3.0 | 3.6 | 4.1 | 3.1 | 3.2 | 3.7 | 3.7 | 3.6 |

A 3 means "competent, with a clear gain available". Nothing averages below that, and structure (R7), stakes (R11) and the handling of contested ground (R10) are real strengths. The scores come from 23 reviewers who are each strict in their own way, so read them for the pattern across rubric points, not to rank one pack against another to a decimal. The reviewers logged 289 findings (105 High, 181 Medium, 3 Low). The High findings cluster on four points: one case carried deep (R2, 31), commit before you teach (R1, 28), contested ground (R10, 24) and vary one fact (R3, 21).

Each finding below says what was found, shows it, and says whether it calls for a change to the lesson standard.

### 3.1 Nothing is asked before it is told

*Every one of the 23 reviewers reported this. It is the single most repeated finding.*

The lessons open well. Most cold opens are real puzzles. But the puzzle is answered in the same paragraph, and the first question the learner is asked comes after the explanation it tests. Measured across the corpus: the first check in a lesson arrives, at the median, 27 percent of the way in; only 12 of 204 lessons have one in the first 15 percent. Reviewers who counted found no check that precedes its telling in pack after pack: 0 of 54 in `the-american-home`, 0 of 40 in the first half of `america-in-the-world`, 0 of 38 in `presidency`, 0 of 25 across the three elections packs, 29 of 30 after the telling in the local-government and parties packs.

What it looks like. `packs/free-speech/lessons/02-the-hard-cases.mdx` opens on a father burying his son while a church pickets the funeral, a jury that awards him millions, and then, with no pause: "In *Snyder v. Phelps* (2011), the Supreme Court took the verdict away, 8–1". `packs/america-in-the-world/lessons/03-civil-war-and-reconstruction.mdx` builds the South's forecast about Britain ("Southern leaders expected that dependence to bring Britain in.") and breaks it in the next paragraph's first words: "The bet failed step by step." `packs/immigration/lessons/01-how-it-works.mdx` poses why the 1965 law's sponsors were wrong about who would come and answers it in three words: "chain sponsorship compounds". The level 1 lesson on the First Amendment gives a ten-year-old the one case every ten-year-old already has a view on, students sent home over armbands, and delivers the Court's ruling before asking who should win.

The lessons that do ask first are the ones reviewers singled out as the best openings: `packs/taxes/lessons/01-how-it-works.mdx` ("so before you look at the bars, commit to a guess"), `federal-budget` lesson 1, `healthcare` lesson 1, `climate` lesson 1.

What the professors do: R1. Sandel polls before he names anything; Warren, Reich and Duane each make the room commit and then use its error.

**Does this call for a change to the standard? Yes, and it is the most valuable single change.** The standard makes a predict-first check hard to write. `checks.count` places checks "one after roughly every major section". `checks.apply` says a check "must be answerable from what the reader just read". `reading.cold-open` asks for "a scene or a puzzle" and does not ask that the puzzle be left standing. The Checkpoint is described as "Predict, then reveal" and is used almost only to confirm. For the ear, `listening.figures` turns a guessing game into "one run described", so the lectures of the two lessons that do ask for a guess state the answer. Proposed:

- A new rule, `checks.commit`: one check comes before the lesson's central idea is explained. It asks the learner to predict, choose or rule on the opening case, using only the cold open and what earlier lessons taught. It does not count toward the two to four.
- `checks.apply` exempts it.
- `reading.cold-open` adds: leave the open's question standing; do not give the outcome in the open.
- For a worked count or a table that carries the lesson's pattern: show the first round or the bare table, ask, then read it.
- `listening`: at least one think-pause comes before its reveal, on a question the listener has not been told the answer to.

Much of the fix is cheap: move a question above its answer.

### 3.2 The lecture is the better-taught version, and the page has not inherited it

*Reported by 21 of the 23 reviewers, usually with the same two counts.*

The listening versions are real talks. Because `order.listening` requires it, every lecture has a promise and a map, think-pauses, a recall prompt, a gather, and a close "back at the opening image". On contested lessons each asks once for the best case for the side the listener finds less convincing. The reading versions have none of these duties, and it shows in the counts: lecture closes return to the opening in 9 of 9, 10 of 10, 7 of 7 lessons, group after group, while the reading versions do so in 0 of 9, 2 of 10, 0 of 7. Reviewers also found dozens of places where the lecture has already fixed a teaching problem that the page still has: a question placed before a reveal, an organising sentence, a number cut, a better order. In the level 2 editions the lecture asks where the page tells in 9 of 10 lessons; in the level 1 editions, 7 of 15.

The page's closes, meanwhile, run to template. Forty-seven lessons close under a heading that is a variant of "What this lesson is not" or "does not settle"; 35 use the sentence form "A defensible position …"; 16 put an app route such as `/me/positions/new` in the lesson text.

**Does this call for a change to the standard? Yes: give the reading order the listening rules it lacks.**

- `reading.closing` adds: return to the opening case with what the reader now knows, then name the open question the next lesson takes up. (One line. `order.listening` already says it.)
- `reading.verbs-first`: the reading twin of `listening.verbs-first` ("say what happens in plain verbs, then name it"). Today `reading.define` says only "define a term on first use", which permits the bolded term, then its definition, then its case. See 3.6.
- A contested reading version carries, as a check, the question the lecture already asks: state the best case for the side you find less convincing.
- Workflow: a "back-port" pass. For each lesson, list every question the lecture asks before a reveal and every place it returns to the opening; the page should have a check or a sentence in the same place. The per-pack sections in §6 name many of these one by one.

### 3.3 Cases are named, not carried, and lessons cover too much

*The most common High finding (R2).*

The standard asks for concreteness and gets it: years, states, cases, dollar figures. It does not ask for depth, and the result is the roll-call. `packs/free-speech/lessons/02-the-hard-cases.mdx` names nineteen cases; `packs/bill-of-rights/lessons/02-incorporation.mdx` puts eight in one sentence that ends "jury trial (*Duncan*, 1968), and double jeopardy (*Benton*, 1969)", in a lesson that tells Gary Duncan's own case well and could let it stand for the wave. `packs/presidency/lessons/02-executive-orders.mdx` names 21 orders, statutes and cases in about 570 words. *Marbury v. Madison* is cited in two foundations packs and narrated in neither. In `the-administrative-state` no rule is followed through the rule-making pipeline; each station gets a different example. In `supreme-court` lesson 1 no petition is followed through the Court.

Three things in the standard feed this. `neutrality.pair-examples` produces runs of one-clause examples (pair, pair, pair). `listening.contested` asks for "who holds it", which becomes a list of four to eight names in every stream profile of the ideology packs. And nothing limits scope: lessons in the history packs take four topics plus a close in about 3,000 words, so at least one section in each is a run of name-checks.

Where a lesson does carry one case, reviewers called it the pack's best teaching without being asked to: the map war in `gerrymandering` lesson 2, the two veterans in `the-american-home` lesson 4, the Mexico City policy in `presidency`, Arizona's Proposition 211 in `dark-money`.

**Standard: yes.** `reading.concrete` adds: carry one case through the lesson, far enough to reason from (who, when, what was at stake, what they did not yet know), and send the other cases to a table or timeline. Pair examples across parties, then develop one from each side. "Who holds it" is one voice and one quoted sentence, not a list. One lesson, one question: a lesson that needs four topics is two lessons.

### 3.4 On contested ground the positions sit side by side and never meet

*The most common finding by count (R10), in a part of the curriculum that is already strong.*

The steel-manning is good. Positions are stated in their holders' terms, with the same verbs, and many lessons already go beyond the rule: `the-american-home`, the elections packs, `voter-id-and-mail-ballots` lesson 2 and `america-in-the-world` lesson 10 give each position a falsifier ("what would change it") or a hardest question, such as "Its hardest question: how did the effect travel if few lenders saw the maps?" That device is the best thing in the house on contested ground.

What is missing is contact. In `PerspectiveTabs` each position speaks and none answers. In the three ideology packs one reviewer counted 18 attacks by one stream on another and no replies. Where there are three positions, the third is often written as the referee, and gets the last word: "Both camps overstate." In `supreme-court` lesson 2 the three schools of interpretation are never made to decide the same case. The symmetry test (does your rule give the same answer when the other party benefits?) exists in the lectures and in the coach's socratic seeds, and in almost no reading version: 0 of 6 lessons in `presidency`, 0 of 7 contested lessons in the elections packs, though the paired facts are already in those packs.

Three sharper problems inside this one:

- **Narrator verdicts in the third lesson of issue packs.** The "policy landscape" lessons are where the argument thins and the narrator's voice starts to carry a view. Examples the reviewers quoted: `packs/climate/lessons/03-the-policy-landscape.mdx` ("When one center fails — as the federal center just did, twice in a decade — the system retains working parts."); `packs/gerrymandering/lessons/03-where-the-courts-have-landed.mdx`, where the lesson's own voice coins a critical reading of three decisions ("Read *Rucho*, *Alexander*, and *Callais* together and a strategic loop emerges — call it the *Rucho* two-step") that the same lesson's video and assessment correctly attribute to critics; and narrator accounts that lean one way in `healthcare` 3, `taxes` 3, `federal-budget` 3, `dark-money` 3, `lobbying` 3 and `housing` 3. In the level 1 `constitution-basics-1` lesson 3 the narrator settles Madison against Jefferson by calling Article V the sensible middle. These are few, and each is one or two sentences, but they are the places a critic would quote. §4 lists them.
- **The ideology packs are not held to the same standard as each other.** Each promises its strongest outside critics in its third lesson; none of the three reviewed together delivers more than a sentence or two, because in all nine lessons the `perspectives:` are the tradition's own streams. `libertarianism` runs a canonical argument in full and faces an empirical test; `american-conservatism` quotes four of its thinkers; `american-progressivism` quotes no progressive in three lessons; `communitarianism` quotes no communitarian for more than two words; `socialism` alone meets its strongest outside critic, and there the believer's own argument is the thinnest thing in the lesson. The 4 November review raised unequal accountability across these packs; it is still there, seen now from the teaching side.
- **The two reform books concede facts but do not test inferences.** See 3.10.

What the professors do: R10. Sandel hears the minority first and puts each side its hardest case. Gruber splits what happens from what should. Goluboff, Friedman and the house's own socratic seeds all use the symmetry test.

**Standard: yes.** `neutrality.steel-man` ends "Steel-man and stop", which yields parallel briefs. Keep the stop (no verdict) and add contact:

- Each position names its hardest case or what would change its mind. (Make the house's own "hardest question" line the pattern.)
- One exchange is carried to a rejoinder, or all positions are put to one shared case.
- The lesson says which part of the disagreement evidence could settle and which part is a difference of values.
- One check hands the learner the symmetry test.
- A third position is a position, not the umpire.
- An ideology pack's cross-spectrum lesson carries the tradition's outside critics as its perspectives, with the tradition's reply; and the five ideology packs get a parity pass together.
- A "landscape" lesson is defined: one through-case, and each position reads the same table.

### 3.5 A rule is given one confirming example, when one changed fact would teach it

*R3: the strongest teaching in the curriculum where it appears, and missing where it matters most.*

The checks are often excellent at this: the caterer and the speechwriter in `free-speech`, the census base year in `america-in-the-world`. The first half of that pack scored a 5. But doctrine is usually reported as a row of holdings. `packs/federalism-2/lessons/01-who-decides.mdx` has four commerce cases that already differ by one fact each, and reports four holdings with no check between 31 and 85 percent of the lesson. `packs/presidency/lessons/04-hire-fire-pardon.mdx` invents a mayor and a parks commissioner, a perfect vehicle, drops it after five sentences, and gives the removal cases as four holdings in one paragraph. `bill-of-rights` lesson 2 tells the learner the incorporation test and never lets them run it. `three-branches` lesson 2, in a pack the standard lists as an exemplar, practises Justice Jackson's three categories on one category only.

**Standard: a small addition.** `checks.vary`: at least one check in a lesson changes one fact of a case the lesson has already taught and asks whether the answer changes. §5 shows the removal passage rewritten this way.

### 3.6 Terms arrive before the thing they name

*R4: tied for the lowest mean score.*

"**Fusion** (cross-nomination) lets two parties nominate the *same* candidate": term, gloss, then the case. Seven of nine lessons in the second foundations group have a section that bolds three or more new terms; the first `how-bills-become-law` lesson has eight in one section. `wealth-and-power` lesson 1 puts eight terms and a history of who coined them between its opening puzzle and its answer. `voting-systems-overview` delivers Arrow's theorem as four bolded conditions when its own table could show one failing first. The quantities each issue pack turns on (elasticity in `taxes`, r against g in `federal-budget`, the discount rate in `climate`, adverse selection in `healthcare`) are named and never worked.

**Standard: yes, the `reading.verbs-first` rule in 3.2,** plus a soft ceiling: a section introduces no more than three new terms, and each is used again within the section.

### 3.7 Documents are quoted, not read

*R5: tied for the lowest mean score.*

The level 2 editions exist to put documents in front of the reader, and four of their eleven "Read the document" passages are followed at once by a question only the text can answer; reviewers called those the best moments in the set. Five are explained by the narrator first, three so fully that the question is already answered. At level 3 the standard asks nothing, and a reviewer of the issue packs found that 0 of 9 lessons put a clause before the reader with a question about it: birthright citizenship is taught without the Citizenship Clause's words being construed.

**Standard: yes.** Extend the level 2 rule to level 3 wherever a text carries the point, and say where the question goes: directly under the document, before any sentence that explains it.

### 3.8 The page has no ceiling on numbers

*R9. The lectures solved this by rule; the page has no rule.*

`listening.numbers` says "one number a sentence", and the lectures keep to it. The reading versions of the same lessons have paragraphs of ten to 28 figures: 28 in `taxes` lesson 3, 35 in `federal-budget` lesson 3, twenty-odd in `voter-id-and-mail-ballots` lesson 3, 10 to 23 in every lesson of the second half of `america-in-the-world`. In that pack the one number that runs through every lesson (American output per person against Britain's) changes unit from lesson to lesson: a percentage of Britain's, then "percent more", then "times". Tables that carry a lesson's pattern are "read" in a sentence.

**Standard: yes.** A `reading.numbers` rule: no more than three figures in a paragraph of prose, the rest in a table; one unit held through a lesson (and through a pack, for a running series); convert a rate to something a person can hold; when a table is read, name the one row that matters.

### 3.9 Videos compress the lesson; assessments can be passed by length; seeds are answer keys

**Videos.** `VIDEOS.md` asks for "the one idea the lesson turns on". In 160 of 204 videos the number of scenes is within one of the lesson's number of sections, and reviewers who read past the count agreed: most videos are the lesson in miniature, scene by section, ending on an inventory ("The lesson has the numbers the Constitution never fixed and the Supreme Court's 2024 ruling in Loper Bright.") and never on a question. The handful built on one idea and one case are the ones that leave a viewer wanting the lesson. Two rules in `VIDEOS.md` pull toward coverage: up to three stops, each of which must be taught before it is asked, and "every perspective the lesson gives gets a turn". The standard already permits naming the perspectives and deferring them; scripts rarely take that option. At reading level 1 a video of 320 to 410 words is half the lesson.

*Standard: yes.* One idea, one case, one stop by default. In a contested pack, name the positions in a sentence and say the lesson gives each its case. End the hand-off on the question the lesson answers. A shorter target at level 1.

**Assessments.** The free responses are the strongest questions in the curriculum. The multiple choice is uneven. Measured across all 696 multiple-choice questions: the correct choice is strictly the longest in 471 (68 percent), and at least twice the average distractor in 29 percent; in 13 packs it is the longest in every question. That is better than the 92 percent the November review found, and the 1.1.0 validator now warns on it, but a learner can still pass many assessments without reading. The in-lesson QuickChecks are not covered by the warning. Older assessments, usually a pack's first, still have recall stems and distractors nobody holds. One is wrong against its own lesson: `packs/socialism/assessments/01-what-it-believes.yaml` q1 keys an answer that defines democratic socialism the way the lesson defines social democracy, which is the confusion the lesson exists to remove (I checked this against the lesson myself). Also worth a look: the correct answer is choice `b` in 47 percent of questions and `a` in at least three-quarters of the questions in four packs, and a search of the app and the core found no shuffling of choices.

**Socratic seeds.** The spec's own example of a seed is one line: "Ask what the second lock is, and who holds its key." In pack after pack the seeds are model answers of 110 to 260 words. The best questions in the curriculum (vary the case; argue the other side; would your answer change if the other party held the office) are in those seeds, addressed to the coach, when they could be asked of the learner in the lesson.

*Standard: yes.* Make the length rule an error and extend it to QuickCheck. Define the seed: a line of questioning of a sentence or two that makes the learner vary the case or attack their own answer, never the answer. A MatchUp does not stand in for the last application check.

### 3.10 The two reform books

The books argue a case in their author's voice, by design, and they are candid: every chapter concedes an unfavourable fact. The teaching problem is one level up. The inference that carries a chapter is often not put to the hardest case the book itself contains, and in the ranked-choice book three checks key the author's inference as the right answer when the rival reading printed in the same lesson is not among the choices. Objections are deferred ("the math chapter", "the objections chapter": 14 mentions in the first half of the score-voting book) and five forward promises in the first half of the ranked-choice book are not kept by the chapter they name; each dropped item is an objection. The author always has the last word. The back halves of both books re-teach earlier chapters where they could ask the reader to retrieve them. Most chapters have no assessment (29 of 37), so most of their videos have no stops.

*Standard: yes, for `tags: [book]`.* A chapter that names an objection works it once in miniature, on the chapter's own numbers. One rejoinder is given in the objector's voice. No check keys a contested inference as fact. Every "next chapter" pointer is checked against that chapter. A later chapter retrieves what an earlier one taught.

### 3.11 What does not need the standard changed

- **The recall pair.** Named in spec 1.0.0; present in 27 of 204 lessons, all in the newest packs. Adoption, not a new rule.
- **Analogy with its limit.** Already `reading.analogy`. Kept in the level 1 editions and `the-american-home` (several 5s) and almost nowhere else: 0 of 8 foundations lessons, 0 of 5 in the first half of `america-in-the-world`, 0 of 9 chapters in the back half of the ranked-choice book say where an image stops fitting.
- **Pack arcs.** Refrains that repeat without accumulating (the three-kinds sort in `america-in-the-world`, the lever list in `the-american-home`), the same opening case in four lessons across the money-in-politics packs, hand-offs that promise a question the next lesson drops. Editorial coordination.
- **People fade as packs near the present.** Early lessons open on named people; late ones on a rate, a memo or a statute.

## 4. The highest-value fixes, ranked

Ranked by how much each would improve a typical learner's understanding, weighing how central the idea is, how many lessons it touches and how cheap it is. Part A is the standard and the workflow; Part B is specific lessons. File paths are relative to `packs/`.

### A. Changes to the standard and the workflow

1. **Add a commit-first check and leave the cold open's question standing** (3.1). Touches nearly every lesson; many fixes are a question moved above its answer.
2. **Run a back-port pass from lecture to page, and give the reading order a return to its opening** (3.2). The better version is already written.
3. **Require one case carried per lesson, and one question per lesson** (3.3).
4. **On contested ground, make the positions meet: hardest case, one exchange, facts split from values, a symmetry check** (3.4).
5. **Remove or attribute the narrator sentences that carry a view** (3.4; listed under B2). Small in words, large in risk for a nonpartisan product.
6. **Use first, name second on the page; cap new terms per section** (3.6).
7. **A vary-one-fact check** (3.5).
8. **Read documents at level 3; put the question directly under the document** (3.7).
9. **A number rule for the page** (3.8).
10. **Videos: one idea, one case, one stop, end on a question** (3.9).
11. **Assessments: enforce the length rule, cover QuickChecks, define the seed, fix answer-letter skew** (3.9).
12. **Rules for book packs: work the named objection, one rejoinder, honour pointers, retrieve instead of re-teaching** (3.10).
13. **A parity pass across the five ideology packs** (3.4).

### B. Specific lessons

1. **`socialism/assessments/01-what-it-believes.yaml` q1.** The keyed answer contradicts the lesson. Rewrite q1 to q3 on the lesson's two-axis map (§5 has a rewritten q1).
2. **Narrator sentences on contested ground.** Attribute or cut, and where a side is missing give it in its own terms: `climate/lessons/03-the-policy-landscape.mdx`; `gerrymandering/lessons/03-where-the-courts-have-landed.mdx` (the *Callais* majority's own case); `healthcare/lessons/03-the-policy-landscape.mdx`; `taxes/lessons/03-the-policy-landscape.mdx`; `federal-budget/lessons/03-the-policy-landscape.mdx`; `dark-money/lessons/03-the-policy-landscape.mdx`; `lobbying/lessons/03-the-policy-landscape.mdx`; `housing/lessons/03-the-policy-landscape.mdx` (the federal homelessness order in its holders' voice); `constitution-basics-1/lessons/03-how-it-changes.mdx`; `america-in-the-world/lessons/10-since-2008.mdx` (the self-reliance refrain); `political-parties/lessons/02-the-strongest-cases.mdx`; `libertarianism/lessons/01-what-it-believes.mdx`; `emergency-powers/lessons/03-reform-and-the-permanent-emergency.mdx`; `citizens-united/lessons/02-the-strongest-cases.mdx`; `foreign-policy/lessons/01-how-it-works.mdx` (the executive's case on war powers in its holders' voice).
3. **`three-branches/lessons/02-checks-and-balances.mdx`** (an exemplar pack). Tell *Youngstown* as a case; practise Jackson's three categories on all three.
4. **Tell *Marbury* once.** It is cited in `constitution-basics/lessons/03-the-unwritten-constitution.mdx` and `three-branches` and narrated in neither. Needs a sourced account; the politics of 1800 and the missing commission make it the best single story in the subject.
5. **`federalism/lessons/federal-vs-state.mdx`.** Filburn's verdict arrives in the sentence that poses the question; thirteen cases where *Printz* alone would teach.
6. **`bill-of-rights/lessons/02-incorporation.mdx`.** Let the learner run the incorporation test on the grand-jury clause, whose facts the pack already holds.
7. **`presidency/lessons/04-hire-fire-pardon.mdx`** (rewritten in §5) and **`05-what-stops-a-president.mdx`** (tell Nixon's sixteen days in sequence; it is the one case where all three checks bore on a president).
8. **`supreme-court/lessons/02-judicial-review-and-its-critics.mdx`.** Make the three schools decide the same case. **`01-how-the-court-works.mdx`:** follow one petition through the funnel (needs a sourced case).
9. **`the-administrative-state/lessons/01-how-rules-actually-get-made.mdx`.** Follow one rule through the pipeline. **`02-the-constitutional-fight.mdx`:** 23 cases and two checks; pose the same-morning *Slaughter* and *Cook* pair as a question.
10. **`political-psychology/lessons/02-team-sports-and-motivated-reasoning.mdx`.** Run the signature experiment on the reader before describing it; all 24 checks in the pack follow the telling.
11. **`media-literacy/lessons/02-the-verification-toolkit.mdx`.** Put a page in front of the learner, and carry the opening image through all four moves. **`reading-the-numbers/lessons/01-how-polls-work-and-fail.mdx`:** let the learner hold the misconception first; stop announcing in the stem that an error is present.
12. **`free-speech/lessons/02-the-hard-cases.mdx`** (rewritten in §5). Work *Snyder*; nineteen cases is three lessons.
13. **`voting-rights/lessons/01-the-long-expansion.mdx`.** Let the learner find the gap in the Fifteenth Amendment's sentence; show one person taking the literacy test.
14. **`political-parties/lessons/01-what-parties-actually-are.mdx`.** "Why exactly two" is answered by naming a law before the learner has used it.
15. **`voting-systems-overview/lessons/01-the-five-systems.mdx`.** Count all five systems on the same 100 ballots (three are never counted); then show one of Arrow's conditions failing on that table.
16. **The load-bearing quantity in each issue pack.** Work elasticity (`taxes/lessons/02`), r against g on a number (`federal-budget/lessons/02`), adverse selection (`healthcare/lessons/01`), the discount rate as a choice the learner makes (`climate/lessons/02`), the gold standard through one week in New York (`america-in-the-world/lessons/05`).
17. **`communitarianism`** (the weakest pack on this rubric). Put a communitarian's own sentences before the reader, give the "constituted self" a case and an analogy, and bring in an outside critic.
18. **`american-progressivism/lessons/01-what-it-believes.mdx`** (quote a progressive; run the veil of ignorance instead of naming it) and **`american-conservatism/lessons/03-cross-spectrum.mdx`** (the outside critic exists only in the coach's seed).
19. **`the-american-home/lessons/04-the-postwar-boom.mdx`** (rewritten in §5), **`01`** (stay with the Freeman claim and the Otoe and Missouria) and **`05`** (four surveys; split it).
20. **`america-in-the-world/lessons/03`, `06` and `07`.** Stop at the forecast and ask; show a choice being made (Kennan against NSC 68 is one clause).
21. **Level 2 editions.** `federalism-2/lessons/01-who-decides.mdx` (the four commerce cases as one varied case); `bill-of-rights-2/lessons/01` (apply the speech tests); `how-bills-become-law-2/lessons/01` (the Section 7 question before its answer); `constitution-basics-2/lessons/01` (the clauses in full); `three-branches-2/lessons/02` (it has no document).
22. **Level 1 editions.** `bill-of-rights-1/lessons/02-the-first-amendment.mdx` (rewritten in §5); `constitution-basics-1/lessons/03` (Watson's ending given away); `how-bills-become-law-1/lessons/02` (the Juneteenth bill disappears in the lesson that needs it); `three-branches-1/lessons/02` (four term lengths, a reason for one).
23. **The ranked-choice book.** The center squeeze is conceded in the Alaska chapter and missing from the two chapters promised to weigh it; "the design lever works" rests on a comparison the book's own numbers undercut; chapter 16 re-teaches chapter 10; three checks key the author's inference.
24. **The score-voting book.** The simulation chapter concludes against its own table; the two formal concessions are answered on opposite assumptions; one checkable election is built and never carried.
25. **`city-councils/lessons/01-how-it-works.mdx`** and **`school-boards/lessons/01-how-it-works.mdx`.** Both ask their best questions one sentence after the answers; Boston's 79 percent vote is the natural opening puzzle and is spent as an aside.
26. **The money packs.** `money-in-politics-101/lessons/02` (let the learner derive four holdings from *Buckley*); `citizens-united/lessons/02` and `lobbying/lessons/02` (put the case first, then the positions); `dark-money/lessons/02` (vary a fact in the six-case table); `wealth-and-power/lessons/01` (a person before the vocabulary; give "basis" a number).
27. **`housing/lessons/03`** (the SB 9 and ADU experiment as a prediction), **`immigration/lessons/03`** (construe the Citizenship Clause), **`foreign-policy/lessons/02`** (the three schools argue over the lesson's own opening decision).
28. **`emergency-powers/lessons/02-the-statutory-emergency-state.mdx`** (the best pack on this rubric; this lesson is a docket sheet) and **`electoral-college/lessons/03`** (the organising idea arrives three-quarters in). On the house exemplar `electoral-college/how-it-works`: its lecture earns the label on this rubric; its reading version has no commit-first check, about fifteen episodes with none carried, and a recall-only assessment.

## 5. Sample rewrites

Eight passages, chosen to show the rubric's main points on real text: a reading open, the same moment for the ear, a perspectives section, a doctrine paragraph, a numbers paragraph, a level 1 open, an assessment question and a video. Each "before" is copied from the file. Each "after" uses only facts already in that lesson; where I have done arithmetic on the lesson's figures I say so. These are illustrations for an editor to judge, not drafts to paste: none has been through `validate_lesson`, and nothing in `packs/` was changed.

### 5.1 A cold open that asks before it tells (R1)

`packs/free-speech/lessons/02-the-hard-cases.mdx`

**Before**

> In March 2006, Albert Snyder buried his son Matthew, a twenty-year-old Marine killed in Iraq. A thousand feet from the funeral, members of the Westboro Baptist Church — who picket military funerals to proclaim that American war deaths are God's punishment for tolerating homosexuality — held signs reading "Thank God for Dead Soldiers." A jury awarded the grieving father millions for intentional infliction of emotional distress. In *Snyder v. Phelps* (2011), the Supreme Court took the verdict away, 8–1: what Westboro said, Chief Justice Roberts wrote, "in the whole context of how and where it chose to say it," was entitled to special protection that "cannot be overcome by a jury finding that the picketing was outrageous." Lesson 1 gave you clean categories and crisp tests. This lesson is about the cases where the doctrine produces results that many thoughtful people — including, each time, at least one sitting justice — find very hard to accept.

**After**

> In March 2006, Albert Snyder buried his son Matthew, a twenty-year-old Marine killed in Iraq. A thousand feet from the funeral, members of the Westboro Baptist Church held signs reading "Thank God for Dead Soldiers." They picket military funerals to proclaim that American war deaths are God's punishment for tolerating homosexuality. A jury awarded the grieving father millions for intentional infliction of emotional distress.
>
> The case reached the Supreme Court as *Snyder v. Phelps*. Before you read what the Court did, rule on it yourself. You have the closed list of unprotected categories from Lesson 1. Is this picketing on the list? And if it is not, may a jury still make the church pay because what it said, and where, was outrageous?
>
> `<Checkpoint question="Nine justices heard Snyder v. Phelps. Does the father keep his verdict? And how many of the nine do you expect to agree with you?">`
> The Court took the verdict away, 8–1, in 2011. What Westboro said, Chief Justice Roberts wrote, "in the whole context of how and where it chose to say it," was entitled to special protection that "cannot be overcome by a jury finding that the picketing was outrageous." If you ruled for the father, one justice was with you. If you ruled for the church and it cost you something to do it, you have found this lesson's subject: the cases where Lesson 1's clean categories produce results that many thoughtful people, including each time at least one sitting justice, find very hard to accept.
> `</Checkpoint>`
>
> Keep your ruling in mind. Each section that follows changes one fact of a case like this one and asks whether your answer changes with it.

**What changed.** Nothing was added but a question and a pause. The original gives the scene, the verdict, the vote and the moral in one paragraph, so the reader's first act is to be told. Here the reader rules first, using the tool the last lesson gave them, and the 8–1 lands on their own answer. The last sentence promises the method (R3) that the rest of the lesson should then keep: nineteen cases is too many to do that with, and hate speech alone would fill the lesson. Under today's `checks.apply` this check is allowed only because it draws on the previous lesson; the proposed `checks.commit` rule would make room for it everywhere.

### 5.2 The same moment for the ear: the pause before the reveal (R1, R6)

`packs/free-speech/lectures/02-the-hard-cases.md`

**Before**

> A jury awarded the grieving father millions, for intentional infliction of emotional distress.
> 
> In 2011, in Snyder v. Phelps, the Supreme Court took that verdict away. [beat] Eight to one.

**After**

> A jury awarded the grieving father millions, for intentional infliction of emotional distress.
>
> Then the case went to the Supreme Court. [beat] Nine justices.
>
> Last time, you were given a closed list. So rule on this one yourself. Does the father keep his verdict? And how many of the nine will agree with you? Take a moment.
>
> [long pause]
>
> The Court took the verdict away. [beat] Eight to one.

**What changed.** The lecture already pauses for thought several times, each time after it has stated the rule being tested ("Let's test the rule."). This pause comes before the reveal. It costs about fifteen seconds.

### 5.3 Perspectives that meet (R10)

`packs/free-speech/lessons/02-the-hard-cases.mdx`, the section "Who has the better argument?"

**Before.** Three `PerspectiveTabs` (civil-libertarian absolutist, dignity-and-equality school, contextual balancer), each a strong paragraph in its holder's terms. None answers another. The third opens:

> Both camps overstate. The real action is at boundaries the categories already draw: targeted, repeated harassment is punishable; a captive audience (a funeral, a workplace) changes the analysis; threats and incitement are crimes.

**After** (prose to follow the tabs; the tabs stay)

> Now put to each position the case that is hardest for it. All of them are in this lesson.
>
> *To the civil libertarian.* Your shield is viewpoint neutrality, and your evidence is a record of speech laws landing first on dissenters and minorities. The dignity school's charge is about who pays: the targets of hate propaganda carry the cost of a liberty that everyone enjoys. And on that school's account Canada, Germany and the United Kingdom have punished the worst of it for decades without sliding into general censorship. Which do you give up: the claim that such laws spread, or the claim that the cost to their targets is acceptable?
>
> *To the dignity-and-equality school.* Your evidence is those same countries. The civil libertarian asks who writes the definition and who enforces it, and the American record they cite is specific: sedition prosecutions of antiwar socialists, and Southern officials turning libel law on the civil-rights press. Canada's own Supreme Court upheld its law by one vote, 4–3. What in your rule stops officials who dislike a liberation movement from using it against that movement?
>
> *To the contextual balancer.* You say the labels differ more than the outcomes. Keegstra was convicted for what he taught. Under the American rule in this lesson, hatefulness by itself never qualifies. Is that a difference of label, or of outcome?
>
> Two questions are tangled together here, and they are different in kind. One is about facts: where hate-speech laws exist, do they spread to ordinary dissent, and do they protect the people they were written for? Evidence bears on that, and each side has named some. The other is about values: when a public assurance of equal standing and a rule against the state picking viewpoints cannot both be had, which gives way? No study settles that one.
>
> `<Checkpoint question="Write, in one sentence, the hate-speech rule you would accept. Now hand its enforcement to the official you trust least. Do you still accept it? Then take the rule you rejected: would you still reject it if it protected a group you belong to?">`
> There is no keyed answer. A civil libertarian who keeps the rule in both cases and a dignity theorist who keeps the law even in hostile hands each hold a position that survives the test. If your answer changed with who benefits, you have a preference about an outcome; the rule about speech is still to be written.
> `</Checkpoint>`

**What changed.** The tabs give each side its best case. This adds what the standard does not ask for: each side's hardest case, the split between the factual and the value dispute, and the symmetry test handed to the learner. The narrator still gives no verdict. The third position is questioned like the other two instead of refereeing them.

### 5.4 A doctrine taught by changing one fact (R3, R2, R4)

`packs/presidency/lessons/04-hire-fire-pardon.mdx`

**Before**

> Start on invented ground. A city charter lets the mayor appoint a parks commissioner and says nothing about firing her. Later the council protects her from removal except for cause, meaning for misconduct or neglect of duty, not over policy. Whether the mayor may fire her over policy turns on what the charter's silence means. The comparison breaks in one place: no charter carries two centuries of argument over its authors' intent.
>
> […]
>
> In *Myers* (1926), 6 to 3, Chief Justice Taft held the postmaster statute "in violation of the Constitution, and invalid." In [[case:humphreys-executor-v-united-states|Humphrey's Executor]] (1935) a unanimous Court held that Franklin Roosevelt could not remove a Federal Trade Commissioner over policy: Congress may protect members of "quasi legislative or quasi judicial agencies," bodies that act partly like a legislature and partly like a court. *Morrison v. Olson* (1988), 7 to 1, upheld protection for an independent counsel, a prosecutor appointed to investigate high officials, over Justice Scalia's lone dissent. Then the line moved toward the president: [[case:seila-law-v-cfpb|Seila Law]] (2020), 5 to 4, held that an agency run by a single director must have a head the president can remove at will.

**After**

> Start on invented ground. A city charter lets the mayor appoint a parks commissioner and says nothing about firing her. The mayor wants her gone over a disagreement about policy. Change one fact at a time, and rule each time before you read on.
>
> *First change.* The council passes a rule: the mayor may fire her only if the council consents. Does the charter's silence leave room for that rule?
>
> *Second change.* She is not a lone commissioner. She is one member of a board that writes rules and settles disputes, and the council's rule says a member may be fired for misconduct or neglect of duty, not over policy.
>
> *Third change.* The same protection, but she runs her agency alone.
>
> The Supreme Court has ruled on each of these, about the president. The first is *Myers* (1926): Woodrow Wilson had removed a postmaster although a statute required the Senate's consent, and the Court, 6 to 3, held the statute "in violation of the Constitution, and invalid." The second is *Humphrey's Executor* (1935): a unanimous Court held that Franklin Roosevelt could not remove a Federal Trade Commissioner over policy, because Congress may protect members of "quasi legislative or quasi judicial agencies," bodies that act partly like a legislature and partly like a court. The third is *Seila Law* (2020): 5 to 4, an agency run by a single director must have a head the president can remove at will.
>
> So after 1935 the answer turned on what kind of office it was, and by 2020 on one fact in particular: a seat on a board of that kind, or one person running an agency alone. *Morrison v. Olson* (1988) added a fourth variation, a prosecutor appointed to investigate high officials, and upheld that protection 7 to 1. Keep hold of your answer to the second change. On June 29, 2026, the Court changed its own.
>
> The comparison breaks in one place: no charter carries two centuries of argument over its authors' intent.

**What changed.** The lesson already invented the commissioner and already said where the analogy breaks; it then left her after five sentences and listed four holdings in a paragraph. Here she carries all four, each as one changed fact, and the reader rules before each case is named (R4). The case names, votes and quotations are the lesson's own. The line about 2026 points at *Trump v. Slaughter*, which the lesson takes up next.

### 5.5 Numbers a reader can hold, and a prediction before the finding (R9, R1)

`packs/the-american-home/lessons/04-the-postwar-boom.mdx`

**Before**

> Nobody disputes that ownership soared, families formed young and Black families were largely shut out of the new suburbs. The fight is over weights, and the evidence cuts both ways. The economist Daniel Fetter estimates that GI Bill loans explain 7.4 percent of the 1940 to 1960 rise in ownership, mostly by moving purchases earlier in life, yet by a rough extrapolation the broader change in mortgage terms could explain 40 percent. He also finds that ownership rose about 10 percentage points between 1940 and 1945, while wartime rules severely restricted building, and that wartime rent control explains at least a tenth of that rise.

**After**

> Nobody disputes that ownership soared, that families formed young, or that Black families were largely shut out of the new suburbs. The fight is over what caused the rise, and one finding sits in the middle of it. Before you read it, make a guess.
>
> Ownership went from 43.6 percent of households in 1940 to 61.9 percent in 1960: about 18 points. The Tolleys stood in Levitt's line in 1949. How many of those 18 points had already arrived by 1945, while wartime rules severely restricted building?
>
> `<Checkpoint question="Of the 18-point rise in homeownership between 1940 and 1960, about how much came by 1945?">`
> About 10 points, by the economist Daniel Fetter's estimate. More than half the rise came during the war, while wartime rules severely restricted building and before the postwar programs. Nobody in the line at Levittown had anything to do with it.
> `</Checkpoint>`
>
> Now take Fetter's other findings one at a time, in the same unit. GI Bill loans explain 7.4 percent of the whole rise, which is a little over one point of the 18, mostly by moving purchases earlier in life. By a rough extrapolation, he says, the broader change in mortgage terms could explain 40 percent: about seven points. And wartime rent control explains at least a tenth of the wartime rise: a point or more.
>
> About one point, about seven, about ten. Those who see a boom that policy designed cite the seven. Those who see circumstances that could not last cite the ten and the one. Each reading owes an account of the number it does not cite. The policy reading has to say why ownership rose ten points before its programs existed. The circumstance reading has to say what, if not policy, the seven points for mortgage terms are measuring.

**What changed.** The original puts four findings into two sentences, in three different units (a percentage of a rise, percentage points, a fraction of a part of the rise). The rewrite holds one unit, gives one number at a time, and makes the reader guess the finding the two readings fight over. It then gives each reading its hardest number, with no verdict. *Check before use:* the conversions to points (7.4 percent and 40 percent of 18.3 points; a tenth of ten points) are my arithmetic on the lesson's figures and should be checked against Fetter's papers.

### 5.6 At reading level 1: let the reader judge first (R1, R6)

`packs/bill-of-rights-1/lessons/02-the-first-amendment.mdx`

**Before**

> The principals heard about the plan and made a rule against armbands. The students wore them anyway, and they were sent home.
> 
> They had not shouted or stopped any class. They had only worn a strip of black cloth. Their families went to court, and the case went all the way to the Supreme Court. In 1969 the Court ruled 7 to 2 that the schools had been wrong.
> 
> Students do not give up their freedom of speech, the Court said, "at the schoolhouse gate."

**After**

> The principals heard about the plan and made a rule against armbands. The students wore them anyway, and they were sent home.
>
> They had not shouted or stopped any class. They had only worn a strip of black cloth.
>
> Their families went to court, and the case went all the way to the Supreme Court. Before you read what the Court said, decide for yourself.
>
> `<Checkpoint question="Who should win, the students or the schools? Say why.">`
>
> Maybe you picked the schools, because a school gets to make its own rules. That is the schools' side of the case, and it is a strong one. A school may stop speech that seriously gets in the way of class.
>
> Maybe you picked the students, because they bothered no one. That is the reason the Court gave. In 1969 it ruled 7 to 2 that the schools had been wrong. Two of the judges disagreed.
>
> `</Checkpoint>`
>
> Students do not give up their freedom of speech, the Court said, "at the schoolhouse gate."

**What changed.** Thirty-odd words and a question. Both likely answers are named and credited: the reader who sides with the school has found the limit the lesson teaches later on, and the reader who sides with the students has found the Court's reason. Level 1 allows two checks; the proposed commit-first check would not count against them.

### 5.7 An assessment question that tests the lesson's own distinction (R6)

`packs/socialism/assessments/01-what-it-believes.yaml`, q1

**Before**

```yaml
  - id: q1
    kind: multiple-choice
    text: "What is the most important conceptual distinction for understanding contemporary 'socialism' in U.S. political discourse?"
    choices:
      - id: a
        text: "There's no meaningful distinction; all socialism is the same."
      - id: b
        text: "The distinction between democratic socialism (markets + extensive social provision + worker rights) and 20th-century state socialism (state ownership + single-party rule)."
      - id: c
        text: "The distinction between pre-1917 and post-1917 socialism."
      - id: d
        text: "The distinction between European and American socialism."
    correct_choice_id: b
    explanation: "Democratic socialism (Sanders, DSA, European social democrats) and state socialism (Soviet, Chinese, Cuban) are substantively different traditions. Democratic socialists generally reject command economies, single-party rule, and abolition of all market exchange. They share some intellectual heritage with early state-socialist aspirations but explicitly view 20th-century state-socialist regimes as failed. The conflation of the two is the dominant misunderstanding in contemporary U.S. discourse."
    concepts: [socialism, democratic-socialism]
```

**After**

```yaml
  - id: q1
    kind: multiple-choice
    text: "A candidate calls herself a democratic socialist. Her platform keeps firms privately owned and competing in markets, raises taxes sharply, and pays for universal health care and child care. On this lesson's map, where does that platform sit?"
    choices:
      - id: a
        text: "Democratic socialism, because she would do it only through elections"
      - id: b
        text: "State socialism, because the state would take far more of national income"
      - id: c
        text: "Social democracy, because production stays in private hands"
      - id: d
        text: "Off the map, because no kind of socialism keeps markets"
    correct_choice_id: c
    explanation: "The map has two axes: how much social ownership, and by what political means. This platform changes who pays and what is provided, not who owns, so it is social democracy. (a) reads only the second axis: democratic means do not make a program democratic socialist unless it also seeks substantial social ownership. (b) mistakes taxes for ownership; high taxes socialize consumption, not the means of production. (d) is the conflation the lesson warns against: democratic socialists generally reject command economies and the abolition of all market exchange. The label a politician chooses does not move a platform on the map."
    concepts: [socialism, democratic-socialism, social-democracy]
```

**What changed.** The original's keyed answer describes democratic socialism as "markets + extensive social provision + worker rights", which is the lesson's definition of social democracy; its first distractor ("There's no meaningful distinction; all socialism is the same.") is not a view a learner holds; and the right answer is the longest choice by a wide margin. The rewrite is a new case, each wrong choice is one of the confusions the lesson names, the explanation says why each tempts, and the four choices are of similar length. *Check before use:* that `social-democracy` exists as a glossary slug.

### 5.8 A video built on one idea (the video standard's own test)

`packs/three-branches/videos/01-overview.md`

**Before.** Five scenes that follow the lesson's five sections in order (the layout; "herein granted"; separate is not isolated; the branch the Framers feared; the branch that grew), with three stops (`q2`, `q3`, `q4`), ending:

> The lesson has the numbers the Constitution never fixed and the Supreme Court's 2024 ruling in Loper Bright.

**After**

```markdown
---
schema: bettercitizen.video/v1
lesson: overview
---

## Half, a quarter, a few paragraphs

Open a copy of the Constitution, and do not read it yet. Look at how much room each branch gets. One of the first three articles takes up roughly half the original document. One runs about a quarter. One is a few short paragraphs. Which branch got which?

[pause]

Congress got half. The presidency got a quarter. The entire federal judiciary got the few paragraphs.

- Article I, Congress: roughly half
- Article II, the President: about a quarter
- Article III, the courts: a few paragraphs

> The layout of the Constitution is an argument.

## Two words

The Framers wrote the institutions in descending order of how much they expected each to matter. Now look at the first sentence of each article. Congress gets the legislative powers "herein granted": the ones listed. The President gets "the executive Power," with no equivalent limiting phrase.

- Congress: powers "herein granted"
- The President: "the executive Power"

> Congress has a list. The President's clause has no such limit.

[check q2]

## Why two words still matter

Does that unqualified wording grant a reservoir of authority beyond the powers Article Two goes on to list? That is one of the longest-running fights in constitutional law, and it sits underneath most modern disputes about presidential power.

- Two centuries of argument

## What the lesson adds

The lesson follows the layout to its surprise. The branch the Framers expected to dominate is not the branch that grew. It also has Madison's reason for dividing power at all, and why a shared power does not break the separation.

- Next: the branch that grew
```

**What changed.** One idea (the document's shape and wording make an argument), one example, one complication, one stop, and a hand-off that names a question instead of listing contents. About 215 spoken words against the original's five scenes. If `VIDEOS.md` ("Nothing is asked of the viewer except through a stop") is read as ruling out a posed question followed by a pause, that line is worth relaxing: it is the cheapest commit-first device a video has.

## 6. Pack by pack

One section for each of the 55 packs, written by the reviewer who read that pack in full and lightly reformatted here. Each has the same parts: scores on the twelve rubric points; what is strong; what is weak, most valuable first, each with the passage quoted, why it under-teaches and what a veteran professor would do; notes on the listening version, the assessment and the video; and the one passage whose rewrite would show the difference most clearly. The three largest packs were split between two reviewers and appear as two sections each.

**How far to trust these sections.** The reviewers were AI agents working from one brief. Three checks were made on them:

- *Quotations.* Each "Passage" was tested against the cited file by script: 343 of 346 match word for word. The three others are passages the script could not match as one string: two quotations joined across paragraphs or files, and one set out over several lines.
- *Judgments.* I read `three-branches` lesson 1 in full (all four files) and substantial parts of `free-speech` lesson 2 (reading and lecture), `supreme-court` lesson 1, `taxes` lesson 1, `three-branches-1` lesson 1 and `bill-of-rights-1` lesson 2, and compared what I saw with what the reviewers said. I also checked specific claims that looked strong enough to need it: the `socialism` answer key against its lesson (confirmed); that `communitarianism` quotes no communitarian for more than two words (confirmed); that `presidency` lesson 2 sets Executive Order 9981 beside 9066 and moves on (confirmed); the reviewer's arithmetic on the Maine count in the ranked-choice book (correct); the ownership figures in `the-american-home` lesson 4 (correct); and that `supreme-court` lesson 1 carries no case (confirmed). I found no judgment I disagreed with in that sample. That is a sample, not an audit: before acting on a finding, read the passage.
- *Calibration.* Reviewers were told the floor is high and to say what is strong. Most sections open with real praise, and the scores are not uniformly low. But 23 reviewers do not share one scale, so use the scores to see a pack's shape (which rubric points are its 2s and which its 5s), not to rank packs.

Recommendations marked "needs a sourced case" ask for a fact the pack does not contain; nothing here should be added to a lesson without its source.

### Scores

| Pack | R1 | R2 | R3 | R4 | R5 | R6 | R7 | R8 | R9 | R10 | R11 | R12 | Mean |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| three-branches | 3 | 2 | 3 | 3 | 4 | 3 | 4 | 2 | 3 | n/a | 3 | 4 | 3.1 |
| constitution-basics | 3 | 4 | 4 | 3 | 4 | 4 | 4 | 3 | 4 | 4 | 4 | 4 | 3.8 |
| bill-of-rights | 3 | 4 | 4 | 3 | 4 | 4 | 4 | 3 | 4 | 3 | 4 | 4 | 3.7 |
| federalism | 3 | 3 | 4 | 3 | 2 | 4 | 4 | 3 | 3 | 4 | 4 | 4 | 3.4 |
| how-bills-become-law | 3 | 3 | 4 | 2 | 2 | 3 | 5 | 3 | 3 | 4 | 4 | 4 | 3.3 |
| congress | 4 | 4 | 3 | 4 | 3 | 4 | 4 | 5 | 4 | 3 | 3 | 3 | 3.7 |
| three-branches-1 | 3 | 3 | 2 | 4 | 3 | 3 | 4 | 5 | 3 | n/a | 3 | 3 | 3.3 |
| constitution-basics-1 | 2 | 4 | 3 | 4 | 4 | 3 | 4 | 4 | 3 | 3 | 4 | 3 | 3.4 |
| bill-of-rights-1 | 3 | 4 | 4 | 4 | 3 | 4 | 4 | 5 | 4 | n/a | 4 | 3 | 3.8 |
| federalism-1 | 3 | 3 | 4 | 4 | 3 | 3 | 4 | 5 | 4 | 4 | 4 | 4 | 3.8 |
| how-bills-become-law-1 | 4 | 3 | 4 | 3 | 3 | 4 | 4 | 3 | 4 | 3 | 4 | 4 | 3.6 |
| three-branches-2 | 2 | 3 | 3 | 4 | 3 | 3 | 4 | 5 | 3 | n/a | 3 | 4 | 3.4 |
| constitution-basics-2 | 3 | 3 | 3 | 4 | 3 | 3 | 4 | 3 | 3 | n/a | 3 | 4 | 3.3 |
| bill-of-rights-2 | 3 | 4 | 3 | 4 | 3 | 3 | 4 | 3 | 4 | n/a | 4 | 4 | 3.5 |
| federalism-2 | 3 | 3 | 4 | 3 | 4 | 4 | 5 | 4 | 3 | n/a | 3 | 4 | 3.6 |
| how-bills-become-law-2 | 3 | 3 | 4 | 3 | 2 | 4 | 4 | 3 | 3 | n/a | 4 | 4 | 3.4 |
| presidency | 3 | 3 | 4 | 3 | 4 | 4 | 4 | 3 | 3 | 4 | 4 | 4 | 3.6 |
| supreme-court | 3 | 3 | 3 | 3 | 3 | 3 | 4 | 3 | 3 | 3 | 3 | 4 | 3.2 |
| the-administrative-state | 3 | 2 | 3 | 2 | 3 | 4 | 4 | 2 | 2 | 4 | 4 | 4 | 3.1 |
| emergency-powers | 4 | 4 | 4 | 4 | 5 | 4 | 4 | 4 | 3 | 4 | 3 | 5 | 4.0 |
| city-councils | 2 | 2 | 3 | 2 | 2 | 3 | 4 | 3 | 3 | n/a | 5 | 3 | 2.9 |
| school-boards | 2 | 3 | 4 | 3 | 2 | 4 | 4 | 3 | 3 | n/a | 5 | 4 | 3.4 |
| political-parties | 3 | 3 | 3 | 2 | 3 | 4 | 4 | 3 | 3 | 4 | 3 | 4 | 3.2 |
| primaries-and-caucuses | 3 | 3 | 4 | 2 | 2 | 4 | 4 | 2 | 3 | 4 | 3 | 3 | 3.1 |
| electoral-college | 3 | 3 | 3 | 4 | 4 | 4 | 4 | 3 | 3 | 4 | 4 | 4 | 3.6 |
| gerrymandering | 4 | 4 | 4 | 3 | 3 | 4 | 4 | 3 | 4 | 4 | 4 | 4 | 3.8 |
| voting-systems-overview | 3 | 3 | 4 | 3 | 3 | 3 | 4 | 3 | 3 | n/a | 4 | 4 | 3.4 |
| voting-rights | 3 | 3 | 4 | 3 | 4 | 4 | 5 | 3 | 4 | 4 | 4 | 4 | 3.8 |
| voter-id-and-mail-ballots | 3 | 4 | 4 | 3 | 3 | 4 | 4 | 3 | 3 | 4 | 4 | 4 | 3.6 |
| free-speech | 3 | 3 | 4 | 3 | 4 | 4 | 4 | 3 | 4 | 3 | 4 | 3 | 3.5 |
| money-in-politics-101 | 3 | 3 | 3 | 2 | 2 | 3 | 4 | 2 | 3 | n/a | 4 | 3 | 2.9 |
| citizens-united | 3 | 3 | 4 | 3 | 4 | 4 | 4 | 2 | 3 | 4 | 3 | 4 | 3.4 |
| pacs-and-super-pacs | 3 | 4 | 4 | 2 | 3 | 4 | 4 | 3 | 3 | 4 | 3 | 3 | 3.3 |
| dark-money | 3 | 3 | 3 | 2 | 3 | 3 | 4 | 3 | 3 | 4 | 3 | 3 | 3.1 |
| lobbying | 3 | 3 | 3 | 3 | 4 | 3 | 4 | 4 | 3 | 4 | 3 | 3 | 3.3 |
| wealth-and-power | 4 | 3 | 3 | 2 | 4 | 3 | 4 | 3 | 3 | 4 | 3 | 4 | 3.3 |
| american-conservatism | 3 | 2 | 3 | 2 | 3 | 4 | 4 | 2 | 3 | 3 | 3 | 3 | 2.9 |
| american-progressivism | 3 | 2 | 3 | 3 | 1 | 4 | 4 | 2 | 4 | 3 | 3 | 3 | 2.9 |
| libertarianism | 4 | 4 | 4 | 3 | 4 | 4 | 5 | 3 | 3 | 4 | 4 | 4 | 3.8 |
| socialism | 3 | 3 | 3 | 3 | 3 | 3 | 4 | 2 | 3 | 4 | 4 | 3 | 3.2 |
| communitarianism | 2 | 2 | 2 | 2 | 1 | 3 | 2 | 1 | 2 | 2 | 2 | 2 | 1.9 |
| political-psychology | 2 | 3 | 3 | 3 | 2 | 4 | 4 | 4 | 2 | 4 | 4 | 4 | 3.2 |
| taxes | 3 | 3 | 4 | 3 | 2 | 3 | 4 | 3 | 3 | 4 | 4 | 3 | 3.2 |
| federal-budget | 4 | 4 | 4 | 3 | 3 | 4 | 5 | 4 | 4 | 4 | 4 | 4 | 3.9 |
| healthcare | 3 | 4 | 4 | 2 | 2 | 4 | 4 | 2 | 3 | 3 | 4 | 3 | 3.2 |
| housing | 2 | 3 | 4 | 3 | 2 | 3 | 4 | 2 | 3 | 4 | 4 | 3 | 3.1 |
| immigration | 3 | 4 | 4 | 2 | 3 | 3 | 4 | 3 | 3 | 4 | 4 | 3 | 3.3 |
| climate | 4 | 4 | 4 | 3 | 3 | 4 | 4 | 3 | 4 | 3 | 4 | 3 | 3.6 |
| foreign-policy | 3 | 3 | 4 | 3 | 3 | 4 | 4 | 2 | 3 | 4 | 3 | 3 | 3.2 |
| media-literacy | 3 | 3 | 3 | 3 | 3 | 4 | 4 | 3 | 3 | 4 | 5 | 4 | 3.5 |
| reading-the-numbers | 3 | 4 | 4 | 3 | 3 | 4 | 4 | 4 | 3 | 3 | 4 | 4 | 3.6 |
| america-in-the-world | 2.5 | 3 | 5 | 3.5 | 4 | 4 | 4 | 3 | 3 | 4 | 3.5 | 3.5 | 3.6 |
| the-american-home | 3 | 3 | 4 | 4 | 3 | 4 | 5 | 5 | 3 | 4 | 4 | 4 | 3.8 |
| ranked-choice-voting-book | 3 | 3.5 | 3.5 | 4 | 3.5 | 3.5 | 3.5 | 3 | 3.5 | 3 | 4 | 3.5 | 3.5 |
| score-the-vote-book | 3 | 3 | 3.5 | 3 | 3.5 | 3 | 4 | 3 | 3 | 3 | 4 | 3.5 | 3.3 |
| **All packs (mean)** | **3.0** | **3.2** | **3.6** | **3.0** | **3.0** | **3.6** | **4.1** | **3.1** | **3.2** | **3.7** | **3.7** | **3.6** | |

R1 commit before you teach · R2 one case carried deep · R3 vary one fact · R4 use first, name second · R5 read the source · R6 questions and checks · R7 skeleton and refrain · R8 analogy with its limit · R9 numbers · R10 contested ground · R11 stakes and candour · R12 the close. "n/a" on R10 means the pack is not marked contested and has no two-sided passage. Split packs show the average of their two halves.

### Foundations (reading level 3)

#### three-branches — The three branches

level: intro · reading level: 3 · contested: no · lessons: 2

**Scores:** R1 3 · R2 2 · R3 3 · R4 3 · R5 4 · R6 3 · R7 4 · R8 2 · R9 3 · R10 n/a · R11 3 · R12 4

##### Strong
- The text is read, not quoted. `lessons/01-overview.mdx`: "Read the first two clauses again, side by side, because a one-word difference has fueled two centuries of argument." Madison's sentence gets the same slow treatment ("Notice the precision.").
- A table is read for the learner. `lessons/02-checks-and-balances.mdx`: "Read the table from the President's side: a veto sticks roughly 93 times out of 100, and pocket vetoes stick always."
- The opening case returns with a new meaning: "Truman handing back the steel mills in 1952 is the system's load-bearing habit, not a constitutional inevitability." Two checks also vary one fact (430 members voting, not 435; a bill left unsigned across an adjournment).

##### Weak
**1. Jackson's three boxes are practised on one box only** — rubric R3 · impact High
- Where: `packs/three-branches/lessons/02-checks-and-balances.mdx` (and q3 of `packs/three-branches/assessments/02-checks-and-balances.yaml`)
- Passage: "(Had Congress been silent, this would be a harder "zone of twilight" case.)"
- Why it under-teaches: Truman's seizure, the lesson's Checkpoint and assessment q3 all land in category three. The learner recognises the lowest ebb without finding what moves a case between boxes, and the one variation is given away in a parenthesis.
- What a veteran professor would do: Run the same export order three times, changing only what Congress has done: forbidden it (as now), said nothing, authorized it. Ask after each change, and say plainly that the silent-Congress version has no clean answer. Make assessment q3 a box-one or box-two case.

**2. The carrying case is three sentences long, and the other landmark cases are clauses** — rubric R2 · impact High
- Where: `packs/three-branches/lessons/02-checks-and-balances.mdx`
- Passage: "Truman lost because seizure fell in the third box — Congress had considered and rejected seizure authority."
- Why it under-teaches: The fact the holding turns on arrives as a clause four sections after the story. Marbury, Chadha and Clinton carry no facts at all, though the objectives name all three. The learner can recognise the names and reason from none of them.
- What a veteran professor would do: Tell Youngstown once, fully, as Truman lived it: the strike hours away, the shells running short, what Congress had refused him (needs a sourced case; the lesson asserts it without detail). Then walk that seizure through each section: could Congress have answered with the purse? what would box one have looked like? Tell Marbury in a paragraph or reduce it to a pointer (needs a sourced case).

**3. Two of lesson 1's three checks re-ask the example the paragraph above has just answered** — rubric R6 · impact Medium
- Where: `packs/three-branches/lessons/01-overview.mdx`
- Passage: "A President vetoing a bill is participating in legislation; a Senate confirming a judge is participating in staffing the judiciary — and both are features of the design, not breaches of it."
- Why it under-teaches: The Checkpoint that follows asks how Madison would answer a friend who calls the veto a violation; the agency Checkpoint likewise follows a paragraph that gives both answers. The learner repeats, and never finds the line between "partial agency" and the whole.
- What a veteran professor would do: Let the check carry the veto example instead of the paragraph. Add an invented case on the far side of the line (a president who sits as final judge of challenges to his own orders).

**4. Neither cold open asks for a guess, and the first states its own moral** — rubric R1 · impact Medium
- Where: `packs/three-branches/lessons/01-overview.mdx`
- Passage: "The layout is an argument."
- Why it under-teaches: The proportions (half, a quarter, a few paragraphs) are a ready-made prediction, and the lesson reads them for the learner. The first check arrives about 30 percent of the way into each lesson.
- What a veteran professor would do: After the three proportions, ask which branch the drafters expected to dominate and which dominates now; hold the answer for "Two centuries inverted the expectation." In lesson 2, stop after the Court's order and ask what Truman will do.

**5. Images are stacked, none carried, none bounded** — rubric R8 · impact Medium
- Where: `packs/three-branches/lessons/02-checks-and-balances.mdx`
- Passage: "the way pressure meets counter-pressure in an arch. The figure below inventories the arsenal; the rest of the lesson walks through it."
- Why it under-teaches: Arch, arsenal, gauntlet, "the only absolute move on the board", a referee's whistle, a "partisan motor": six images in one lesson, each a clause long, none said to break.
- What a veteran professor would do: Keep the arch (it rhymes with "load-bearing habit") and say where it breaks: stones cannot stop pushing, officials can. That limit is the Levinson and Pildes question the lesson closes on.

##### Listening version
Both lectures are rethought for the ear: three verbs to keep ("Write. Carry out. Interpret."), a reach-back the listener must answer first ("Where have you heard that combination before?"), a five-item memory test, closes back at the opening image. They also cut what the page should cut: the impeachment paragraph, thick with dates and names in the lesson, becomes two facts. One hinge is missed. `lectures/02-checks-and-balances.md` says "Listen for the same infraction in both." and then answers with no pause: "Set the two cases side by side, and the principle is symmetrical."

##### Assessment
The weakest of the three packs, and weaker than the lessons' own checks. Six of eight multiple-choice questions ask for a sentence the lesson states ("Which Supreme Court case established the principle of judicial review?"), and some distractors encode no real confusion ("Nothing — a veto is final"). Both seeds lead to the lesson's answer instead of testing the learner's: "And what happens to a branch's 'ambition' when its members' loyalty runs to a political party rather than to the institution?"

##### Video
`videos/_intro.md` asks the right question: "Why could a court say that to a President, and why did he comply?" `videos/02-checks-and-balances.md` never answers the second half. Both lesson videos are the lesson compressed in order (five scenes for five and six sections), and the hand-offs are inventories: "The lesson has the veto tally, the pocket veto, and the impoundment fights that reignited in 2025."

##### Rewrite candidate
- Where: `packs/three-branches/lessons/02-checks-and-balances.mdx` (the Checkpoint after Jackson's framework: its question, then its answer)
- Passage: "A statute expressly forbids exporting a technology. Citing national security, the President orders an agency to license the exports anyway. Under Jackson's framework, which category — and what follows for the order's chances in court?" Answer: "Category three: the President is acting *incompatibly with the expressed will of Congress*, so his power is "at its lowest ebb" — he must rely on his own constitutional powers *minus* Congress's powers over the matter. Since regulating foreign commerce is squarely an Article I power, a court would almost certainly strike the order down, exactly as the Court treated Truman's seizure. (Had Congress been silent, this would be a harder "zone of twilight" case.)"
- The rewrite should: Run the order three times, changing only what Congress has done, and ask before each answer. It should name the tempting wrong answer (national security puts the order in box one), say why it tempts, and admit that the silent-Congress version has no clean answer.

##### Other
- `lessons/01-overview.mdx` says "a one-word difference"; the phrase at issue, "herein granted", is two words (the video's scene title says "Two words").

#### constitution-basics — Constitution basics

level: intro · reading level: 3 · contested: no · lessons: 3

**Scores:** R1 3 · R2 4 · R3 4 · R4 3 · R5 4 · R6 4 · R7 4 · R8 3 · R9 4 · R10 4 · R11 4 · R12 4

(R10 is scored on the Equal Rights Amendment passages, which are contested ground inside a pack not flagged contested.)

##### Strong
- One case is carried until it forces its own questions. In `lessons/02-amending-the-constitution.mdx` the ERA runs from its text to a timeline to a symmetry test ("then do the four rescissions count too, by the same logic of deference to states' latest word?") and a check that withholds the verdict: "**It would force the question, not settle it.**"
- A source is read against its earlier draft. `lessons/preamble-and-articles.mdx`: "Morris cut the list and wrote "We the People of the United States."" The lecture makes it a question before the reveal: "What had Henry seen? Take a moment."
- One fact is varied across lesson and assessment. The Checkpoint (300–130, 60–40, a veto, 37 states) fails for "Three independent reasons, one answer"; assessment `q4-article-v-scenario` changes the numbers so the answer flips, and `q2-transplant-scenario` moves the whole text to a new country.

##### Weak
**1. Marbury's "genius" is asserted to a reader who has never been told the case** — rubric R2 · impact High
- Where: `packs/constitution-basics/lessons/03-the-unwritten-constitution.mdx`
- Passage: "The genius of the opinion was that it asserted the power while wielding it *against the Court's own jurisdiction* — handing Marshall's political rival Jefferson the immediate result he wanted, so there was nothing to defy."
- Why it under-teaches: Who sued, what he wanted and what Marshall refused are nowhere in this pack, nor in `three-branches`, which also leans on the case. A cold reader cannot unpack the sentence, so the lesson's largest unwritten rule is taken on trust, and its point (a power with no enforcer survives by being used where nobody can refuse) is lost.
- What a veteran professor would do: Tell the case in one paragraph as it was lived (needs a sourced case: the pack holds only the holding and the quotation). Stop before the ruling and ask: Marshall has "neither FORCE nor WILL" and a rival in the White House who could ignore an order, so what can he write that cannot be defied?

**2. The best contradiction in these packs is solved in its own paragraph, then parked for two sections** — rubric R1 · impact Medium
- Where: `packs/constitution-basics/lessons/02-amending-the-constitution.mdx`
- Passage: "Same article, same machinery, opposite outcomes. The difference comes down to a few sentences Congress did or didn't attach in the proposing resolution, and to questions the Supreme Court has deliberately refused to answer."
- Why it under-teaches: The learner is told the answer before feeling the puzzle. The pipeline and the convention then pass before deadlines return, and the first check is about Senate suffrage, not the puzzle.
- What a veteran professor would do: Stop at "opposite outcomes" and ask for a guess. Let each section remove one tempting answer: the pipeline removes the president and the Archivist ("a purely ministerial act"), the pay amendment removes age, and the deadline table becomes the reveal.

**3. Lesson 1 is an inventory whose first question arrives 47 percent of the way in, and Article V is then taught twice** — rubric R1 · impact Medium
- Where: `packs/constitution-basics/lessons/preamble-and-articles.mdx`
- Passage: "Since no one knew which states would ratify, listing them was impractical — but the effect was to declare that the Constitution's authority flows from a single national people, not from a compact of states."
- Why it under-teaches: The history and Preamble sections pass with nothing asked, and the lesson's best textual moment is read for the learner. Lesson 2 then re-explains both tracks and every threshold instead of asking for them back.
- What a veteran professor would do: Put the two drafts side by side and ask what changes when the list of states goes, as the lecture does. Cut Article V here down to Watson's story, and open lesson 2 by asking the learner for the four thresholds.

**4. Lesson 3 names before it uses, at the front and at the back** — rubric R4 · impact Medium
- Where: `packs/constitution-basics/lessons/03-the-unwritten-constitution.mdx`
- Passage: "two "soft guardrails" — *mutual toleration* (treating opponents as legitimate rivals, not enemies) and *institutional forbearance* (declining to exploit every power the rules technically allow)."
- Why it under-teaches: The first section opens on Dicey's term and Amar's test before the reader has reasoned with Fishbourn; the last adds Renan, then Levitsky and Ziblatt, in one paragraph. That is five works of scholarship in about 2,100 words, and the two closing terms are never used.
- What a veteran professor would do: The reader has already watched both habits: "the defeated Federalists simply handing over the machinery of state" in 1801, and the two-term convention holding from Washington through Hoover. Ask what the two have in common, then give the names. Keep one closing scholar.

**5. "When norms break, text grows" is tested only on cases that confirm it** — rubric R3 · impact Medium
- Where: `packs/constitution-basics/lessons/03-the-unwritten-constitution.mdx`
- Passage: "(codification can invite line-hunting at the new boundary, and forbearance resists drafting)"
- Why it under-teaches: Two confirming cases, then "The pattern is general". The rule's hardest case sits in a parenthesis in the closing section, and the learner never meets a norm that bends without being written down, though the lesson holds one: the blue slip, whose "strictness expands and contracts at the committee chair's discretion".
- What a veteran professor would do: After the third-term story, change the case: the blue slip keeps bending and nobody codifies it. Why not? The assessment's seed asks this ("never codified senatorial courtesy or cabinet"); it belongs in the lesson, before the pattern is called general.

##### Listening version
The lectures improve on the page in places worth copying back. `lectures/preamble-and-articles.md` holds Henry's objection as a question. `lectures/03-the-unwritten-constitution.md` warns that "a convention was a meeting" last time and is a rule now; the reading version never does. `lectures/02-amending-the-constitution.md` has the best close in these packs: "Article Five tells you that 38 is the number. [beat] It does not tell you whether all of those votes still count." Weakness: lecture 1's "Seven articles" section is the table re-voiced, some twenty clause names in two minutes ("in clauses known as full faith and credit, and privileges and immunities").

##### Assessment
Lessons 2 and 3 are transfer throughout, with distractors that are real confusions (a copied constitution will work "Identically, once its supreme court issues an equivalent of Marbury"). The free-response seeds make the learner test their own answer from both sides ("test yourself against symmetry"). Lesson 1 opens with two recall items, for example "Article I of the Constitution sets up which part of the federal government?".

##### Video
`videos/02-amending-the-constitution.md` is the best of the eight lesson videos: it opens on the contradiction, makes it the key line ("Same article, same machinery, opposite outcomes."), and ends undecided. `videos/preamble-and-articles.md` is the inventory in miniature (six scenes for seven sections) and leaves the lesson's best stories to the hand-off: "the student whose paper led to the Twenty-seventh Amendment". `videos/_intro.md` rests on a general claim when the pack owns a sharper hook: thirty-eight states and no amendment.

##### Rewrite candidate
- Where: `packs/constitution-basics/lessons/02-amending-the-constitution.mdx`
- Passage: "Thirty-eight states — exactly the number Article V requires — have voted at some point to ratify the Equal Rights Amendment. It is not in the Constitution. Meanwhile, an amendment that sat ignored for two centuries, ratified by a trickle of legislatures spread across ten presidencies, *is* — certified in 1992 without anyone seriously disputing it. Same article, same machinery, opposite outcomes. The difference comes down to a few sentences Congress did or didn't attach in the proposing resolution, and to questions the Supreme Court has deliberately refused to answer."
- The rewrite should: End the open on the contradiction and ask the reader to commit to an explanation before any is given. The lesson's map should then be the reader's own candidate answers (too old? the president? the courts? the paperwork?), so each section reads as a test of one.

#### bill-of-rights — The Bill of Rights

level: intro · reading level: 3 · contested: no · lessons: 3

**Scores:** R1 3 · R2 4 · R3 4 · R4 3 · R5 4 · R6 4 · R7 4 · R8 3 · R9 4 · R10 3 · R11 4 · R12 4

(R10 is scored on the Black and Frankfurter passage and the Ninth Amendment section, which are contested ground inside a pack not flagged contested.)

##### Strong
- One case carries the pack. Barron opens `lessons/first-ten-amendments.mdx`, returns ("Now back to John Barron's silted wharf."), is varied in a check ("once in 1850, once in 1965. Different outcomes. Why?"), reappears in assessment `q4-barron`, and is where lesson 2 starts.
- A prediction before the reveal, paid off later. `lessons/02-incorporation.mdx` asks of Cardozo's test "Is that the right question?" and adds "Hold the thought; the Court switches questions in 1968." The last check cashes it: Palko lost, Benton won, "same clause (double jeopardy), same words, opposite outcomes."
- `lessons/03-the-quiet-amendments.mdx` has headings that argue and a refrain ("The Third: quiet because it won"), and it reaches the learner's own life: "Read the third row's consequences off your phone".

##### Weak
**1. The learner is told the incorporation test and never runs it** — rubric R3 · impact High
- Where: `packs/bill-of-rights/lessons/02-incorporation.mdx`
- Passage: "As of mid-2026 only two guarantees remain unincorporated — the Fifth Amendment's grand-jury clause (*Hurtado* has never been overruled) and the Seventh Amendment's civil-jury right"
- Why it under-teaches: Both versions of the test are applied only to clauses the Court has already decided; the two still outside are reported as facts. The learner can recite what crossed and when, and has never had to decide whether anything is "fundamental to the American scheme of justice".
- What a veteran professor would do: After the Palko and Benton check, put the grand jury to both questions with facts the pack already has: civil-law countries "manage without juries or grand juries"; many states charge by prosecutor's information; "*Ramos*'s logic puts steady pressure on *Hurtado*". Ask which way each fact cuts under each test, and withhold the verdict. The assessment's free response does this; one round belongs in the lesson first.

**2. Lesson 1's first check asks about the Ninth and Tenth before the reader has been shown them** — rubric R6 · impact Medium
- Where: `packs/bill-of-rights/lessons/first-ten-amendments.mdx`
- Passage: "Which two amendments in the final ten are direct answers to his warning — and which half of the warning does each answer?"
- Why it under-teaches: The table of the ten comes after this check. A reader with no prior coursework cannot produce the Tenth, and the paragraph above has already given away the Ninth.
- What a veteran professor would do: Put the two texts in front of the reader and ask which answers which half of Hamilton's warning: a question only the text can answer. Or move it after the table as a reach-back, which is what the lecture does.

**3. Barron's ruling is given away in the sentence that poses his case** — rubric R1 · impact Medium
- Where: `packs/bill-of-rights/lessons/first-ten-amendments.mdx`
- Passage: "told him something that startles almost everyone who hears it today: the Bill of Rights did not apply to his case *at all*."
- Why it under-teaches: The lesson says the result "startles almost everyone" and does not let it startle this reader, whose own wrong ruling would have been its best evidence.
- What a veteran professor would do: Stop at "Barron sued" and ask the reader to decide the case. Give the holding next, and hold Marshall's reason ("No State shall") for the Barron section, so the reader can find those words opening the Fourteenth Amendment unprompted.

**4. The Ninth's two readings sit side by side and never meet** — rubric R10 · impact Medium
- Where: `packs/bill-of-rights/lessons/03-the-quiet-amendments.mdx`
- Passage: "Kurt Lash (*The Lost History of the Ninth Amendment*, 2009) reads it through [[term:federalism]]: the "rights retained by the people" are retained by the people *in their states*"
- Why it under-teaches: Barnett and Lash are each stated fairly and at their best, and neither is given the case that hurts it, so the learner can label the two and test neither. Lesson 2 shows the alternative: Black answers Frankfurter directly.
- What a veteran professor would do: Bring in the questions the assessment seed already holds: what disciplines a judge's choices under Barnett, and whether under Lash "the Ninth end up protecting majorities rather than dissenters". Add a symmetry test: would you keep your reading when it protects a right, or a state law, you dislike? No verdict.

**5. Anti-commandeering is named before the cases that would let the learner find it** — rubric R4 · impact Medium
- Where: `packs/bill-of-rights/lessons/03-the-quiet-amendments.mdx`
- Passage: "Then the Rehnquist Court found a real rule inside the truism: the **anti-commandeering doctrine**."
- Why it under-teaches: Term and rule arrive, then three confirming rows. The drone check names its one live variable ("with no federal funding attached") and its answer lists the alternatives without re-asking.
- What a veteran professor would do: Show the table's "What Congress tried" column first and ask what the three attempts share; name the doctrine after. After the drone check, attach funding and ask again, as the assessment's two-provision question does.

##### Listening version
The strongest lectures of the three packs, and real rewrites. `lectures/first-ten-amendments.md` regroups the list for the ear ("So do not carry ten things. Carry four."), moves the Hamilton question to where it can be answered, and draws a link the page leaves implicit: "Marshall had gone looking for three words, and here they are." `lectures/02-incorporation.md` adds a homely image the page lacks ("if the only referee is the player who fouled you, you do not have a referee"). One loss: lecture 2 drops the page's only prediction prompt, so the listener is told to hold Cardozo's question and is never asked to judge it.

##### Assessment
Lessons 2 and 3 ask for transfer in almost every item (counsel in 1950 and 1970; an $80,000 suit in two courthouses; a statute with one permitted and one forbidden provision), and the explanations name the misconception each distractor encodes. The free responses make the learner argue against themselves: "state the best objection to your own position". Lesson 1 opens with two recall items ("The Fourth Amendment protects against:").

##### Video
`videos/first-ten-amendments.md` is the whole lesson in six scenes, but Barron is its spine, and it has the best single move in the eight videos: "The Fourteenth Amendment, in 1868, uses those words: "No State shall."" `videos/02-incorporation.md` opens well and then compresses; Palko, the lesson's best example of the test deciding a life, appears only in the hand-off ("from Frank Palko, who lost in 1937, to Ramos in 2020"). `videos/_intro.md` poses the pack's question in one line: "What a right says is one question. Whom it binds is another."

##### Rewrite candidate
- Where: `packs/bill-of-rights/lessons/first-ten-amendments.mdx`
- Passage: "In the 1820s, John Barron co-owned what had been one of the most profitable wharves in Baltimore harbor. Then the city, grading streets and diverting streams, filled the water around his wharf with sand and silt until deep-draft ships could no longer dock there. Barron sued under the Fifth Amendment, which says private property shall not be taken for public use "without just compensation" — and in 1833 the Supreme Court, in an opinion by Chief Justice John Marshall, told him something that startles almost everyone who hears it today: the Bill of Rights did not apply to his case *at all*."
- The rewrite should: Tell Barron's loss as he lived it, with the clause's words in front of the reader, and stop for the reader's ruling before the Court's. The reveal should be Marshall's holding alone, with his textual reason held back as the question the second half of the lesson answers.

##### Other
- The seed in `assessments/02-incorporation.yaml` relies on a figure the lessons do not give ("roughly half the states charge"); lesson 1 says only "many states".

#### federalism — Federalism

level: intro · reading level: 3 · contested: no · lessons: 3

**Scores:** R1 3 · R2 3 · R3 4 · R4 3 · R5 2 · R6 4 · R7 4 · R8 3 · R9 3 · R10 4 · R11 4 · R12 4

##### Strong
- Lesson 2 carries one case from open to close. The drinking-age puzzle becomes the Dole test, then the yardstick for NFIB, in the same unit: "in *Dole*, South Dakota stood to lose less than half of one percent of its budget; here, the threatened Medicaid funds came to more than 10 percent of a typical state's entire budget" (`packs/federalism/lessons/02-the-price-of-federalism.mdx`).
- Two checks are true vary-one-fact exercises, one policy goal put through three mechanisms (drone bills in Lesson 1, prison codes in Lesson 2): "Same policy goal, three constitutional fates: in federalism, the *mechanism* is everything." (`packs/federalism/lessons/federal-vs-state.mdx`).
- The symmetry test is in the narration, not a disclaimer: "The same doctrine that shields a red state's sheriffs from federal gun mandates shields a blue city's police from federal immigration mandates; anticommandeering has no party." (`packs/federalism/lessons/federal-vs-state.mdx`). The pack's closing question also grows, from "*which government is acting, under which power, and who says so?*" in Lesson 1 to Lesson 3's added "Through which mechanism — command, condition, or preemption?" (`packs/federalism/lessons/03-federal-state-conflict-today.mdx`).

##### Weak
**1. The pack's founding case gives the verdict in the sentence that poses the question** — rubric R1 · impact High
- Where: `packs/federalism/lessons/federal-vs-state.mdx`
- Passage: "Under New Deal wheat quotas, Filburn's allotment was 11.1 acres; he planted 23, intending the excess mostly to feed his own livestock. The extra 239 bushels never left his farm — yet the penalty (49 cents a bushel, $117.11) was upheld unanimously."
- Why it under-teaches: The learner never gets to object that wheat which stays on the farm is not interstate commerce, so aggregation arrives as a fact to file, not as the answer to their own objection.
- What a veteran professor would do: Stop at "never left his farm" and ask whether this is commerce among the states. Give aggregation as the Court's reply. Then change one fact twice with the lesson's own cases, asking before telling: marijuana grown at home for medical use (Raich), then a gun near a school (Lopez). The five-row table then records what the learner worked out.

**2. Lesson 1 carries thirteen decided cases; where one would teach, three are listed** — rubric R2 · impact Medium
- Where: `packs/federalism/lessons/federal-vs-state.mdx`
- Passage: "*New York v. United States* (1992): Congress cannot force a state legislature to enact a federal program (there, "take title" to radioactive waste). *Printz v. United States* (1997): Congress cannot conscript state executive officers — the Brady Act's command that county sheriffs run federal gun background checks fell. *Murphy v. NCAA* (2018): the rule also bars Congress from *forbidding* states to legislate"
- Why it under-teaches: Each case is a holding and a parenthesis. A beginner can match names to rules but has nothing to reason from.
- What a veteran professor would do: Carry Printz alone, since the lesson already has the sheriffs and the background checks: Congress can require the check, so can it make the sheriff run it? Name the rule after the answer. Give New York and Murphy a clause each, and leave NFIB's percentages to Lesson 2.

**3. The coercion line gets two endpoints and no middle case** — rubric R3 · impact Medium
- Where: `packs/federalism/lessons/02-the-price-of-federalism.mdx`
- Passage: "Congress offers states a 4 percent bonus on federal transit grants if they lower default urban speed limits to 20 mph. Run the Dole test: does the condition survive, and which prong gives the challenger the best argument?"
- Why it under-teaches: The one worked case passes every prong, so it rehearses the list without showing what would flip the answer. The closing names the open ground ("where between half a percent and ten percent compulsion begins") and the learner has never stood on it.
- What a veteran professor would do: Keep the transit case and turn one dial at a time: the bonus becomes the loss of all existing transit money; the condition appears in guidance two years later; the condition becomes a housing code. The assessment already holds the last two (q1, q3); move one into the lesson.

**4. The three answers in Lesson 3 are never put their hardest case** — rubric R10 · impact Medium
- Where: `packs/federalism/lessons/03-federal-state-conflict-today.mdx`
- Passage: "Divergence is not a bug to be preempted but the system's method — marijuana policy, where states moved decades ahead of a frozen Congress, is the laboratory functioning exactly as advertised."
- Why it under-teaches: Each tab gets its best example. The reader is told "your answer to it deserves stress-testing against all three of these" and is handed nothing to test it with.
- What a veteran professor would do: Put to each position the case that hurts it most, from the pack's own material: to the states'-rights tab, Riker's "one overwhelming historical product" from Lesson 1 (the shelter of slavery and Jim Crow); to the nationalist, the same frozen Congress; to the functionalist, who decides which level does the job best. Then ask in the lesson what only the Lesson 1 assessment seed asks: "Would your analysis change if your preferred party controlled the other level of government?"

**5. The Tenth Amendment is counted, quoted and left** — rubric R5 · impact Medium
- Where: `packs/federalism/lessons/federal-vs-state.mdx`
- Passage: "The Tenth Amendment states the rule of the whole system in twenty-eight words: "The powers not delegated to the United States by the Constitution, nor prohibited by it to the States, are reserved to the States respectively, or to the people.""
- Why it under-teaches: The text is ornament. A paragraph later the lesson says of its own paraphrase of Article VI, "The italics carry the whole subject.", without showing the clause.
- What a veteran professor would do: Read it in three stops ("not delegated"; "nor prohibited by it to the States"; "or to the people"), then ask what only the text answers: does it name one reserved power? It does not, which is why every case here is fought over the federal list.

##### Listening version
- Talks, not the page re-voiced: a counted map, a real recall prompt ("At the start, I gave you three kinds of power. Can you still name them?") and a close on the opening image ("Only a price. And the price was enough.").
- Lesson 3's lecture closes the opening paradox, which the page never does: "Arizona enacted a law, inside a federal field. Colorado withdrew a law, and left federal law nothing to collide with." It also asks the contested-lesson question ("Now pick the one you find least convincing.").
- Lesson 1 puts eleven case names in the ear and still reveals Filburn first: "How can wheat that never leaves a farm be commerce among the states?" comes after the verdict and gets a `[beat]`. Lesson 2 turns the page's guess into a statement: "In fiscal 2024, the fifty states together drew about 34 percent of their revenue from Washington."

##### Assessment
- Lessons 2 and 3 are models: every multiple-choice item is a new case, explanations say why each wrong answer tempts ("Choice (a) is the formalism NFIB rejected"), and the free responses vary the case after the learner decides ("does your answer change if declining the conversion means forgoing a funding increase?").
- Lesson 1 opens with two recall items and filler distractors: "'Enumerated' powers are:" offers "Powers reserved for the President". Its video uses both as stops.

##### Video
- Lessons 2 and 3: one idea, one case, a clear hand-off.
- Lesson 1 is the lesson compressed. Scene 2 is three definitions ("The federal government has enumerated powers."), and the storefront puzzle is never answered: the case that explains it appears only in the hand-off ("from a national bank in 1819 to one farmer's wheat").

##### Rewrite candidate
- Where: `packs/federalism/lessons/03-federal-state-conflict-today.mdx`
- Passage: "*Arizona* shows the full toolkit in one opinion — §3 (state registration crime) fell to field preemption, §5(C) (work crime) and §6 (warrantless arrests) fell as obstacles to congressional design, while §2(B), the notorious "show me your papers" status-check provision, survived a facial challenge precisely because checking status with the federal government *assists* rather than obstructs the federal scheme."
- The rewrite should: Turn one sentence into four asked questions. Same state, same stated purpose, four provisions: the reader says whether each falls and why before being told, so field and obstacle are used before they are named and the survivor is a surprise. Then set Arizona beside Colorado, as the lecture does, so the cold open's paradox is closed on the page.

#### how-bills-become-law — How a bill becomes law

level: intro · reading level: 3 · contested: no · lessons: 3

**Scores:** R1 3 · R2 3 · R3 4 · R4 2 · R5 2 · R6 3 · R7 5 · R8 3 · R9 3 · R10 4 · R11 4 · R12 4

##### Strong
- Skeleton first, refrain throughout. Lesson 1 shows the whole gauntlet before any detail and states the line the pack runs on: "A bill must clear *all* of them; its opponents need to win at only *one*." (`packs/how-bills-become-law/lessons/from-idea-to-law.mdx`). Lesson 3 picks it up by name ("the asymmetry you met in Lesson 1"), and Lessons 1 and 2 each close on a question the next lesson answers.
- "Reading a death certificate" goes back over every case the pack has used and re-diagnoses each with the finished method: "The Epstein Files Transparency Act was never short of votes anywhere; it was short of a *scheduler*" (`packs/how-bills-become-law/lessons/03-why-bills-die.mdx`).
- The supermajority gets its hardest case on both sides and no verdict: 54 votes that failed in 2013, the 71-to-29 cloture of 1964, then "Both facts are the same mechanism." (`packs/how-bills-become-law/lessons/03-why-bills-die.mdx`).
- It tells the learner what to do with it: "When a bill you care about stalls, run the checklist in gate order before accepting anyone's spin" (`packs/how-bills-become-law/lessons/03-why-bills-die.mdx`).

##### Weak
**1. The gridlock interval is defined, never worked, and drawn on a second line that looks like the first** — rubric R2 · impact High
- Where: `packs/how-bills-become-law/lessons/03-why-bills-die.mdx`
- Passage: "Most policy, most of the time, sits inside the interval."
- Why it under-teaches: The section before sorted 100 senators by support for one bill. This one re-sorts them by preference and asks the learner to picture existing policies on the line, with no policy, no number and no check (the full passage is the rewrite candidate below). The objective is to "Use Krehbiel's pivotal-politics model to predict when gridlock holds and when it breaks"; a learner can repeat the phrase and cannot place a status quo.
- What a veteran professor would do: Use invented ground, as the standard allows: one dial set by law, a status quo, the setting the 51st senator wants and the setting the 60th wants. Ask whether the majority's bill passes. Slide the status quo and ask again. Then move the 60th senator. The term arrives after the second question; 1964 and 2013 become cases to place on the dial.

**2. The Senate section of Lesson 1 teaches one distinction and a dozen terms** — rubric R4 · impact Medium
- Where: `packs/how-bills-become-law/lessons/from-idea-to-law.mdx`
- Passage: "Two carve-outs came later, by majority-vote precedent rather than rule change: in November 2013 the Senate reduced cloture on executive-branch and most judicial nominations to a simple majority (the first "nuclear option"), and in April 2017 it extended that to Supreme Court nominations."
- Why it under-teaches: A beginner meeting cloture for the first time gets eight bolded terms in one section, plus Rule XXII, 1917, 1975, the rules-change threshold, a five-row table and the "Byrd bath". The distinction the section exists for (51 to pass, 60 to reach the vote) has to be dug out.
- What a veteran professor would do: Open with the case the section already has ("a funding bill backed by a House majority and a Senate majority still sat for six weeks"), ask why two majorities did not make a law, then name filibuster and cloture. Leave the nominations history to the table and the Byrd rule to Lesson 2, which teaches it again.

**3. Lesson 2's thesis is stated and never handed to the learner** — rubric R6 · impact Medium
- Where: `packs/how-bills-become-law/lessons/02-how-laws-really-get-made.mdx`
- Passage: "The table reads as a menu, and that is exactly how modern leadership uses it: pick the vehicle whose limits you can live with, given your vote count and your deadline. The choice of vehicle, more than the content of the idea, often decides whether an idea becomes law."
- Why it under-teaches: The lesson has two checks, both in its first two sections, and none after. The learner is told leaders choose from a menu and is never given a vote count and a deadline to choose with.
- What a veteran professor would do: Put the learner in the leader's chair there: 52 senators, September 25, three items (keep the government open, a tax credit, an election-law fix like the Electoral Count Reform Act). Which vehicle for each, and at what cost? Then change one fact (the majority falls to 49) and ask again.

**4. The pack's best case is one clause deep** — rubric R2 · impact Medium
- Where: `packs/how-bills-become-law/lessons/02-how-laws-really-get-made.mdx`
- Passage: "serious legislation that lacked a realistic standalone path to floor time, attached by leadership to the one train guaranteed to leave the station"
- Why it under-teaches: The cold open ("It never did. It rode.") makes the learner want to know why the Act had to ride, and the answer is an assertion. Which gate blocked it is exactly the diagnosis Lesson 3 teaches, and the case is never used for it.
- What a veteran professor would do: Tell the Act's path as its sponsors met it, ask the learner to name the gate, and bring it back in Lesson 3's "death certificate" list. Needs a sourced case: the lesson has the omnibus's dates and votes but nothing on why the Act could not move alone.

##### Listening version
- Well written for the ear, but the page section by section, with the same checks. Recall prompts are real ("At the start I gave you five kill points, in order. Can you still name them?").
- The lectures fix two things the page should take back. Lesson 3 marks the switch between the two lines of senators ("This time, line them up by the policy they prefer."). Lesson 1 drops the roll calls and tallies from the page's veto paragraph, which carries about twenty figures beginning "Of the 2,599 vetoes cast from 1789 through mid-2026, Congress has overridden 112".
- Every think-pause follows the telling. Nothing is asked before "Exactly 274 became public law.", and Lesson 2's pause on the menu is a recall question ("Which of these vehicles carried it?"), not a choice. Lesson 2 gives two cases at full strength and never asks the listener to state the best case for the one they find less convincing.

##### Assessment
- Lesson 1 is the weakest of the nine in these packs: three of four multiple-choice items are recall, with distractors nobody holds ("Who can formally introduce a bill in the U.S. House of Representatives?"; "A Supreme Court order compelling the committee to report the bill"). Its free response restates the lesson's own Bill A and Bill B Checkpoint.
- Lesson 3's q2 is the pack's best item: "A headline reads "Senate rejects climate bill, 56–44."" Its free response makes learners test their own answer ("what new pathology would you expect your choice to create?").

##### Video
- Lesson 1 works: two gates and one line ("A bill must clear all five. Its opponents need to win at one."). Lesson 2's third scene defines four terms in a row.
- Lesson 3 is complete at "From 51 to 59: a majority that cannot legislate." and then adds the lesson's hardest idea in two sentences: "Between the pivots lies the gridlock interval, the range of existing policies that cannot be changed." Cut that scene and name it in the hand-off.

##### Rewrite candidate
- Where: `packs/how-bills-become-law/lessons/03-why-bills-die.mdx`
- Passage: "Line the hundred senators up by policy preference and the institution's behavior is driven not by the median senator — the 51st, who would rule in a pure majority body — but by the **pivots**: the 60th senator, whose vote ends a filibuster, and the 67th, whose vote overrides a veto. Between the pivots lies what Krehbiel called the **gridlock interval**: the range of existing policies that *cannot be changed*, because any coalition large enough to want change is too small to clear the supermajority gates protecting the status quo. Most policy, most of the time, sits inside the interval."
- The rewrite should: Start from one invented policy on one dial and ask three questions before any term appears, changing one thing each time. Say plainly that this line sorts senators by what they want, not by how they vote on one bill. Only then name the pivots and the interval.

##### Other
- The passage above reads as if the interval ran from senator 60 to senator 67, a stretch the Scale figure labels "Filibuster-proof", while the lesson's own blocked majority (54) sits outside it. Worth an editor's check against Krehbiel.

#### congress — Congress

level: intro · reading level: 3 · contested: no · lessons: 3

**Scores:** R1 4 · R2 4 · R3 3 · R4 4 · R5 3 · R6 4 · R7 4 · R8 5 · R9 4 · R10 3 · R11 3 · R12 3

##### Strong
- One analogy per hard idea, each with its break stated: "The image breaks in one place. Real locks don't negotiate, but the chambers do." (`packs/congress/lessons/01-two-chambers.mdx`). The lock is carried (the filibuster becomes "a third lock"); the tournament and the hospital get the same treatment.
- The only place in these three packs where a wrong guess is used: "If one of those surprised you, notice which way you missed. A high guess for veterans is a guess about an older Congress" (`packs/congress/lessons/02-who-wins-seats.mdx`).
- The near miss is named, then taken apart with a figure that is read for the learner: "The tempting conclusion is that holding office makes someone nearly unbeatable. That's the near miss." and "Almost six in ten House members began by inheriting a seat their own party already held." (`packs/congress/lessons/02-who-wins-seats.mdx`).
- In Lesson 3 the case comes before the three labels, and a check's answer ("You can't tell.") becomes the next section's dispute: "Both accounts fit the roll calls. They disagree about what happens before the roll is called." (`packs/congress/lessons/03-who-runs-congress.mdx`).

##### Weak
**1. The best hypothetical in the pack is answered in the next line and never varied** — rubric R1 · impact Medium
- Where: `packs/congress/lessons/03-who-runs-congress.mdx`
- Passage: "Her party's leaders have made it a priority, and their whip has asked for her vote. How should she vote?"
- Why it under-teaches: The next line is "Political scientists describe three classic answers." The learner never finds out which model they already hold. And because Reyes's judgment and her party agree, the case cannot separate trustee from partisan.
- What a veteran professor would do: Put a Checkpoint after the question: yes or no, and the one reason that decided it. Introduce the three names as names for the reasons learners just gave. Then change one fact and ask again (the whip now wants a no). The "You can't tell" check then lands harder.

**2. Lesson 2 promises Fenno's answer and never goes back to the 16 percent** — rubric R12 · impact Medium
- Where: `packs/congress/lessons/02-who-wins-seats.mdx`
- Passage: "How Come We Love Our Congressmen So Much?" This lesson is about the answer."
- Why it under-teaches: The lesson explains the 95.9 percent. It never says why the same voters can disapprove of the institution and keep its members, and the closing gathers three findings without the puzzle. All three reading versions in this pack end the same way, on pointers ("Next in this pack: *Who runs Congress, and how do members decide how to vote?*").
- What a veteran professor would do: Return to it in the close, and ask the reader to answer Fenno before telling them. The lesson's own material does it: every tool in "Why incumbents win" (the casework, the bridge, the familiar name) attaches to one member and none to Congress, and in a safe seat most voters never face a real November choice. The lecture's close starts this ("So, back to Fenno's puzzle.").

**3. The safe-seat check repeats the worked example, and four real cases are a list of results** — rubric R3 · impact Medium
- Where: `packs/congress/lessons/02-who-wins-seats.mdx`
- Passage: "A House member represents a district that votes about 70–30 for her party. Which threat to her seat is most realistic?"
- Why it under-teaches: The text has just said that the member for a 70-to-30 district "has more to fear from a challenger in her own party", so the check can be answered by matching numbers. The four real primaries that follow are results without mechanism (three margins and one redistricting pairing): the idea is confirmed four times and never tested.
- What a veteran professor would do: Vary the invented district: at 52 to 48, whom does she fear? Then a senator from the same state. Then ask what the 70-to-30 member does when her primary voters and her November voters want different things. That question is the bridge to Lesson 3 (a delegate of whom?), which the pack does not build.

**4. Federalist No. 62 is an objective, and the reader never sees a word of it** — rubric R5 · impact Medium
- Where: `packs/congress/lessons/01-two-chambers.mdx`
- Passage: "In *Federalist* No. 62 he argued that a second chamber, distinct from the first and sharing its power, doubles the people's protection."
- Why it under-teaches: The objective is to "State the case for a second chamber made in Federalist No. 62". The learner gets a paraphrase and cannot test it against the text.
- What a veteran professor would do: Put two or three sentences of the essay in front of the reader (needs the sourced passage; the essay is already in the sources) and ask what only the text can answer: does either argument need the Senate to be *equal*, or only *second* and *slower*? That separates the case for two chambers from the case for equal votes, which the last section argues without the distinction.

##### Listening version
- The best of the three packs for the ear. Lesson 1 plants a phrase and brings it back ("Without its consent. Hold on to that phrase."), asks before it tells ("What would it take to move that bar: an amendment to the Constitution, an act of Congress signed by the president, or something less?") and closes on its opening ("For now, go back to Philadelphia. July 16, 1787. Five states to four.").
- Lesson 3 makes the listener work arithmetic the page simply states ("So how was 216 enough? Work it through."), and ties its recall prompt to the next idea ("A minute ago I gave you a gap. Can you name it?").
- Lesson 2 loses the page's guess and recites eleven percentages in six short paragraphs ("Women hold about 29 percent of the seats. Women are about 51 percent of the country."). Reyes gets a `[beat]` after "How should she vote?", not a pause.

##### Assessment
- The free responses are the strongest in these packs: "Make the strongest case for the side you *don't* hold first, then your own." and "describe one piece of evidence that would help you decide between them".
- Good transfer where it counts: an open seat in a lopsided district ("An open seat removes the incumbent, not the district's lean.") and a new Speaker count whose explanation varies a fact ("218 would have been needed").
- Recall items remain: "How does a member become chair of a House committee?" and "Which statement about the 119th Congress matches the data in this lesson?".

##### Video
- All three are the lesson scene for section (six scenes each; the lessons have five, six and five sections). Each ends with a "What the lesson adds" scene, which is worth copying elsewhere.
- Lesson 3's video names the three models without the case that makes them usable: "Should a member vote as the district wants, by her own judgment, or with her party? Political scientists call those the delegate, the trustee and the partisan." Reyes, the lesson's best example, is not in it.

##### Rewrite candidate
- Where: `packs/congress/lessons/03-who-runs-congress.mdx`
- Passage: "Start on neutral ground. Imagine Representative Dana Reyes, whose invented district mixes farm towns with one college city. A bill comes to the floor that would end a crop subsidy her district's farmers rely on and spend the money on research grants. Polls in her district run about two to one against it. She has studied the bill and thinks it's good policy. Her party's leaders have made it a priority, and their whip has asked for her vote. How should she vote?"
- The rewrite should: Keep the case and stop after the question for a committed answer and its reason. Let the three labels arrive as names for the reasons, then re-ask with one fact changed so that trustee and partisan come apart. It is a small change that shows the difference between naming three models and finding out which one you hold.

### Foundations, reading level 1 editions

#### three-branches-1 — The three branches

level: intro · reading level: 1 · contested: no · lessons: 3

**Scores:** R1 3 · R2 3 · R3 2 · R4 4 · R5 3 · R6 3 · R7 4 · R8 5 · R9 3 · R10 n/a · R11 3 · R12 3

##### Strong
- **One analogy, carried, with its limit turned into the next lesson's question.** `packs/three-branches-1/lessons/01-why-three-branches.mdx`: "On the playground, the three kids could do their jobs without ever talking to each other. The real branches cannot work that way." Kickball opens the lesson, returns as the fix, and its flaw hands off to lessons 2 and 3 (R8, R12).
- **A check placed before the telling.** Same file: "The first plan had a Congress, but no president and almost no national courts. Which jobs do you think went undone?" The reader derives the three jobs before the next section names them. Only two other checks of the 29 in these five packs ask ahead of the text (R1, R6).
- **A distractor that is the real confusion, answered by name.** Same file's QuickCheck: "Even a leader who won a fair vote would hold all three powers at once." (R6).

##### Weak

**1. Lesson 2 hands over four term lengths, gives a reason for only one, then asks for the lengths back** — rubric R3 · impact High
- Where: `packs/three-branches-1/lessons/02-who-does-what.mdx`
- Passage: "Match each office to how long a person holds it"
- Why it under-teaches: The lesson's last section holds the idea that would make every number reasonable (how soon you face the voters shapes what you dare to do) and spends it on judges alone. Two, six and four years and "no set term" then go into this MatchUp as facts to pair. The reader can recite the terms but cannot say what a term is for.
- What a veteran professor would do: Ask the judge question before answering it, as the lecture does ("Here is a hint."). Then run it back across the four offices: who faces the voters soonest, who never does, who can most safely make an unpopular choice this year? Then change one fact: suppose judges had to win an election every two years, like House members. Make the MatchUp an ordering by that idea.

**2. Lesson 2's page opens on scenery; the lecture has the open the page needs** — rubric R1 · impact Medium
- Where: `packs/three-branches-1/lessons/02-who-does-what.mdx`
- Passage: "Three buildings in Washington, D.C., tell the story of the three branches. Congress works in the Capitol, the big building with the white dome."
- Why it under-teaches: Nothing is at stake in the buildings, and the 1935 date that follows is never used. The lesson's real problem (where does your class's letter go?) arrives as a Checkpoint about 60 percent of the way in.
- What a veteran professor would do: Open as `lectures/02-who-does-what.md` does ("But where do you send it?"), treat the three buildings as three possible addresses, and end on the letter.

**3. The override case opens lesson 3 with four vote counts and is never tested against the rule it illustrates** — rubric R2 · impact Medium
- Where: `packs/three-branches-1/lessons/03-how-branches-check-each-other.mdx`
- Passage: "On December 28, the House voted 322 to 87 to pass the bill anyway, and on New Year's Day the Senate agreed, 81 to 13."
- Why it under-teaches: Four tallies arrive before the reader knows which number matters. Once two-thirds is taught, the page never asks whether those votes cleared it, and the closing section does not mention the case. The figure's 2,599 and 112 get one sentence and no human unit.
- What a veteran professor would do: Open on the puzzle with one number: the President said no, the bill became law anyway, the Senate voted 81 to 13. After the rule, hand it back (94 senators voted; is 81 at least two of every three?) and vary it (suppose 60 to 34). Close as the lecture does: "Congress picked up a tool."

**4. The fix is never stressed, and the game never returns in the lesson its flaw pointed to** — rubric R3 · impact Medium
- Where: `packs/three-branches-1/lessons/01-why-three-branches.mdx`
- Passage: "With the jobs split up like that, no one can cheat alone."
- Why it under-teaches: The word "alone" carries the idea and its weakness, and the reader is never asked to test it. Lesson 1 says the picture breaks because each real branch "can also block the others"; lesson 3, which is about blocking, never reopens the game.
- What a veteran professor would do: Ask right there what happens if the three kids are best friends on the same team; it is Madison's own point in this lesson ("one person or to a large group"). In lesson 3, reopen the game before the veto: the rule-maker writes a rule the play-caller thinks is unfair. What should each be able to do to the other?

##### Listening version
The lectures are rethought for the ear, and two teach better than the page: lecture 2 opens and closes on the holiday letter ("That is where your letter goes. And now you know why."), and lecture 3 walks the Christmas veto back through the override. Think-pauses precede reveals and the recall prompts are real. One weakness: `lectures/01-why-three-branches.md` asks "If men were angels. What did he mean by that?" and answers in the next breath, as the page does. It is the one question there worth a silence.

##### Assessment
Distractors are good where the question is a case: "Pass it again with more than half of the votes" (lesson 3) and "Congress, because it wrote the law" (lesson 2). But half of the twelve multiple-choice questions ask for one fact, such as "How many senators does each state have?" (`assessments/02-who-does-what.yaml`). Lesson 1's seed, "What could go wrong if the same person made a rule and also judged who broke it?", repeats what the lesson answered; it should test the learner's own example.

##### Video
`videos/02-who-does-what.md` is the lesson in miniature: one scene carries "House: 435 members, 2 years", "Senate: 2 per state, 6 years" and "President: 1 person, 4 years". Its one idea, the key line "A big group argues over the rules. One leader acts fast.", gets two sentences. Videos 1 and 3 follow the lesson's sections, partly under its headings. All three hand-offs say what the lesson adds.

##### Rewrite candidate
- Where: `packs/three-branches-1/lessons/02-who-does-what.mdx`
- Passage: "Federal judges are not elected. The President picks them, and the Senate has to approve them. After that, they have no set term, because the Constitution says they keep their jobs "during good Behaviour." Most of them serve until they retire or die. Why so long? A judge sometimes has to make a ruling that many people dislike, and the writers of the Constitution wanted judges to do that without fear of losing their jobs."
- The rewrite should: put the question to the reader before the reason; carry it back across the House member, the senator and the President using only the terms already in the lesson; and end by changing one fact (judges elected every two years) so the reader finds what "no set term" buys and what it costs.

#### constitution-basics-1 — Constitution basics

level: intro · reading level: 1 · contested: no · lessons: 3

**Scores:** R1 2 · R2 4 · R3 3 · R4 4 · R5 4 · R6 3 · R7 4 · R8 4 · R9 3 · R10 3 · R11 4 · R12 3

##### Strong
- **One case carries a whole lesson.** `packs/constitution-basics-1/lessons/03-how-it-changes.mdx`: "For Watson's amendment, the 38th yes came on May 7, 1992." Watson opens the lesson, numbers the amendments, dates the threshold and closes it (R2, R12).
- **The rule is varied until the reader finds what it turns on.** The Scale (37 against 38), the Checkpoint (30 states), and `assessments/03-how-it-changes.yaml`: "An amendment has 45 states ready to approve it, but only half of the Senate will vote for it. What happens?" (R3, R6).
- **Candour, and a seed that sends the learner to the people left out.** `lessons/01-who-wrote-it.mdx`: "The Constitution of 1787 did not end slavery. The delegates made deals that protected it." The seed: "Was anyone affected by it who had no say in it at all?" (R11, R6).
- **A source read phrase by phrase.** `lessons/02-whats-inside.mdx` prints the whole Preamble, glosses each goal and stops on one word: "*Posterity* means the people who come after you." It is the only full primary text in these five packs (R5).

##### Weak

**1. Watson's ending is given away before the mechanism that would let the reader work it out** — rubric R1 · impact High
- Where: `packs/constitution-basics-1/lessons/03-how-it-changes.mdx`
- Passage: "in 1992 the idea he had found became part of the Constitution"
- Why it under-teaches: By the third paragraph the reader knows he won, so the two steps arrive as a rule to remember, not as the key to a problem. Yet the open already holds what is needed to solve it: proposed by Congress in 1789, not enough states, no deadline.
- What a veteran professor would do: Stop the open at the C. Teach the two steps. Then ask which step was already done in 1789, which was not, and so whom Watson had to write to: Congress, the President, or lawmakers in the states. Only then give the ten years of letters and the 38th yes. Keep the grade for the last line; the video already holds it back.

**2. The Delaware question comes after the deal, and the one-vote margin passes unread** — rubric R6 · impact Medium
- Where: `packs/constitution-basics-1/lessons/01-who-wrote-it.mdx`
- Passage: "In the Senate, every state would get two members, no matter its size. The deal passed on July 16, 1787, by a vote of five states to four."
- Why it under-teaches: The reader is handed the deal, then asked why Delaware disliked the plan it replaced, which is hindsight. The one fact showing the deal nearly failed gets no question, so the outcome reads as settled in advance.
- What a veteran professor would do: Set out the two demands, then ask the Delaware question there, as the lecture does, and its mirror (you are a big state; why refuse equal votes?). Let the reader try to write a deal. Give the compromise. Then ask what happens to that summer if one state votes the other way.

**3. Lesson 2 has no case, and its key rule is checked by repeating its sentence** — rubric R2 · impact Medium
- Where: `packs/constitution-basics-1/lessons/02-whats-inside.mdx`
- Passage: "It means that no law made by Congress, by a state or by a city is allowed to go against the Constitution. If one does, a court can throw that law out."
- Why it under-teaches: The reader has never seen a law that goes against the Constitution, so the QuickCheck that follows ("A state passes a law that goes against the Constitution. What happens, and which article says so?") can only be answered by echo. The lesson is three lists (six goals, seven articles, three ideas) with no person or event in it.
- What a veteran professor would do: Give one invented case built from the lesson's next section, which names "the right to speak freely": a town rules that nobody may say anything bad about the mayor. Who wins, and who decides? Then change one fact: a town rule that is only unpopular (the library closes at five). Disliked is not the same as against the Constitution.

**4. The narrator settles Madison against Jefferson** — rubric R10 · impact Medium
- Where: `packs/constitution-basics-1/lessons/03-how-it-changes.mdx`
- Passage: "Both of them had a point. Rules that change too easily are hard to trust, and rules that can never change stop fitting the people who live under them. Article V sits in between: change is allowed, but only when most of the country agrees."
- Why it under-teaches: To say Article V "sits in between" is to call the present rule the sensible middle, which is the thing in dispute. The two men never answer each other, and the lesson's own figures are put to neither.
- What a veteran professor would do: Put each man's hardest fact from this lesson to him. To Madison: about 12,000 suggested and 27 added, and the Nineteenth not until 1920; is that rarely, or nearly never? To Jefferson: the Twenty-sixth "went from Congress to the Constitution in just 100 days"; so is the door too heavy, or was agreement missing? End on the assessment's seed: "Does your answer depend on who is doing the changing?"

##### Listening version
The lectures make two moves the page lacks: the Delaware question comes before the deal, and after the three-fifths count the listener is asked "So what did that counting do for the states with slavery?" with a long pause, which joins the two deals. Weaknesses: lecture 2 reads thirteen list items by ear (six goals, then seven articles), and lecture 3 answers the open question for the listener: "So who was right? Both of them had a point."

##### Assessment
The seeds are the best in these five packs: lesson 2's "Is there anything a government does near where you live that does not seem to fit any of the six goals?" tests the edge of the idea, and lesson 3's is a symmetry test. The multiple choice is weaker: "What is a constitution?" and "What is an amendment?" ask for a sentence back, and lesson 2's q4 is its in-lesson QuickCheck with a city for a state.

##### Video
`videos/03-how-it-changes.md` leaves a reason to open the lesson: "And it tells what became of Watson's grade." `videos/02-whats-inside.md` walks all five sections, and its hand-off promises more lists: "The lesson puts all six goals into plain words, lists what each of the seven articles does, and names three big ideas".

##### Rewrite candidate
- Where: `packs/constitution-basics-1/lessons/03-how-it-changes.mdx`
- Passage: "Nothing in the proposal said that time had run out. He wrote his paper to argue that the states could still approve it, and his teacher gave him a C. He did not give up. He spent the next ten years writing letters to lawmakers in state after state, and in 1992 the idea he had found became part of the Constitution. In 2017, his university changed his grade to an A."
- The rewrite should: end the open on the C and the question of whether Watson was right; move the ten years, the 38th yes and the changed grade to after "Two steps, and both are hard", where the reader can first work out which step was left and whom he had to persuade; and keep the grade as the lesson's last line.

##### Other
- R10 is scored on lesson 3's two-sided section only; the pack is not marked contested.

#### bill-of-rights-1 — The Bill of Rights

level: intro · reading level: 1 · contested: no · lessons: 3

**Scores:** R1 3 · R2 4 · R3 4 · R4 4 · R5 3 · R6 4 · R7 4 · R8 5 · R9 4 · R10 n/a · R11 4 · R12 3

##### Strong
- **An image that says who the Bill of Rights speaks to, with a limit that is itself the lesson.** `packs/bill-of-rights-1/lessons/01-why-a-bill-of-rights.mdx`: "A sign cannot stop anyone by itself. Rights on paper only work when courts enforce them and when people insist on them." (R8).
- **One case, varied three ways.** `lessons/02-the-first-amendment.mdx`: "A student who shouted through every lesson would not win the same case." Quiet becomes loud; the school becomes a parent, a website, a city; speaking becomes staying silent in the 1943 flag case (R2, R3).
- **A worry planted in lesson 1 and paid in lesson 3.** Lesson 1: "That worry did not go away, and you will see in the last lesson how the Bill of Rights answers it." The Ninth Amendment arrives as the answer to a question the reader has carried (R7, R12).
- **The confusion is named.** Lesson 2's QuickCheck: "A parent, a website and a friend may all be unfair, but the First Amendment does not apply to them." (R6).

##### Weak

**1. Lesson 2 gives the Court's verdict before the reader is asked to judge** — rubric R1 · impact High
- Where: `packs/bill-of-rights-1/lessons/02-the-first-amendment.mdx`
- Passage: "In 1969 the Court ruled 7 to 2 that the schools had been wrong."
- Why it under-teaches: This sentence is in the third paragraph. A school rule against something a student wants to wear is the one case in these five packs on which every reader already has a view, and the lesson spends it at once. The reader's own reasons (it is the school's rule; they bothered no one) are the two halves of the Court's test and could have been the evidence.
- What a veteran professor would do: Stop at "they were sent home." Ask who should win, and why. Name each answer: the school's-rule answer is the school's side, and it wins when speech disrupts class; the bothered-no-one answer is the Court's reason. Then give 7 to 2, note that two justices disagreed, and go on to the shouting student and the shirt.

**2. Lesson 3 teaches the rights of the accused as a list and cards, with Gideon's trial sitting unused beside it** — rubric R2 · impact High
- Where: `packs/bill-of-rights-1/lessons/03-the-other-nine.mdx`
- Passage: "Gideon's promise came from the Sixth Amendment. Half of the Bill of Rights, the Fourth through the Eighth Amendments, is about the police and the courts. Four of those five protect people the government suspects of a crime."
- Why it under-teaches: Gideon's story is told to its end in the open, then five amendments arrive as bullets and the only thing asked of Gideon is a number already given ("Which amendment gave Clarence Gideon the right to a lawyer?"). Nine amendments, the Fourteenth and ten flashcards share one short lesson. The reader can match a right to a number but has used none of them.
- What a veteran professor would do: Walk Gideon's own case down the list, one changed fact at a time, and have the reader rule before the amendment is named: the police search his room with no reason (Fourth); the judge orders him to the stand to confess (Fifth); the trial is held in secret with no jury (Sixth); after the jury says not guilty, Florida charges him again for the same break-in (Fifth). Replace the QuickCheck with the lecture's harder half ("And why did Florida have to obey it?"). The Second, Third, Ninth and Tenth could move to a fourth short lesson, which STYLE.md invites at this level.

**3. "Congress shall make no law" is read well, then stretched to a school without a word** — rubric R5 · impact Medium
- Where: `packs/bill-of-rights-1/lessons/02-the-first-amendment.mdx`
- Passage: "The First Amendment begins with the words "Congress shall make no law." Those words tell you something important. The amendment is a limit on the *government*."
- Why it under-teaches: A careful reader will object that a principal is not Congress. The answer is in lesson 3 ("no *state* may take away a person's life, liberty or property unfairly"), but lesson 3 applies it only to Florida. And the amendment is called "one sentence long" without the sentence being shown.
- What a veteran professor would do: Let the reader make the objection, promise the answer, and in lesson 3 go back for it: this is why a school in Iowa had to obey words that begin with "Congress". Consider printing the amendment (it is in the cited National Archives transcription; constitution-basics-1 does this with the Preamble) and asking the reader to find the five freedoms in it.

##### Listening version
All three are talks, not the page re-voiced. Lecture 1 adds a section built on recalling the image: "Which way did those signs face? Think back." Lecture 2 opens on the listener's own shirt and brings it back for the last test ("Let's try that rule on the shirt we began with."). Lecture 3 pauses before its reveal: "But why protect people who may have broken the law? Think about Gideon, and take a moment." The weakness is shared with the page: lectures 2 and 3 give the Court's answer inside the cold open ("In 1969, the Court ruled, 7 to 2, that the schools had been wrong."), so the case never gets the silence it deserves.

##### Assessment
`assessments/02-the-first-amendment.yaml` is the strongest of the fifteen: q3 moves the rule to a game company, with the distractor "No, because players under 18 have no rights" dealt with in the explanation, and q4 moves the flag case to a new school rule. Lesson 3 is weaker: "Police want to search a family's apartment. Which amendment says they need a good reason?" repeats the in-lesson backpack check. Lesson 1's seed argues one side of the question it follows ("If your school had a rule you thought was unfair, would it help to have your rights written down somewhere?"); it should press whichever of Madison and Mason the learner did not choose.

##### Video
Videos 2 and 3 are the best of the fifteen because each has one case and one idea, and video 3's scene on the states shows why the subject is not simple. Both still give the ending in scene two. Video 1's hand-off creates a real want: "A sign cannot stop anyone by itself, though. The lesson shows what makes rights on paper work." It also stacks two stops back to back.

##### Rewrite candidate
- Where: `packs/bill-of-rights-1/lessons/02-the-first-amendment.mdx`
- Passage: "The principals heard about the plan and made a rule against armbands. The students wore them anyway, and they were sent home. They had not shouted or stopped any class. They had only worn a strip of black cloth. Their families went to court, and the case went all the way to the Supreme Court. In 1969 the Court ruled 7 to 2 that the schools had been wrong."
- The rewrite should: stop after "they were sent home" and make the reader choose a side and give a reason; show how each likely reason is one half of the rule the Court went on to write; and only then give the vote and the schoolhouse gate line, so the ruling arrives as an answer to the reader's own argument.

#### federalism-1 — Federalism

level: intro · reading level: 1 · contested: no · lessons: 3

**Scores:** R1 3 · R2 3 · R3 4 · R4 4 · R5 3 · R6 3 · R7 4 · R8 5 · R9 4 · R10 4 · R11 4 · R12 4

##### Strong
- **A rule, then one fact changed, then the reader does the changing.** `packs/federalism-1/lessons/03-when-they-disagree.mdx`: five percent of highway money is an offer; all of a program's money is "a gun to the head". The Checkpoint then asks "Is that an offer or an order? What would make it unfair?" It is the best use of R3 in these five packs.
- **An analogy whose breaking point is the lesson's main idea.** `lessons/01-two-governments.mdx`: "A principal is the boss of the teachers and can change any classroom rule. The national government is not the boss of the states in that way." The assessment tests the break, not the likeness (R8).
- **A symmetry test, on the page and in the seed.** Lesson 3: "People often change sides, depending on which rule they like." The seed: "Would you still want one rule for the whole country if it turned out to be a rule you did not like?" State freedom gets a good use (Wyoming) and a bad one (Little Rock), with no verdict (R10).

##### Weak

**1. Which law wins in a clash is a rule and a catch in four sentences, with no case** — rubric R2 · impact High
- Where: `packs/federalism-1/lessons/02-who-does-what.mdx`
- Passage: "So when the two laws truly clash, the national law wins. There is a catch, though."
- Why it under-teaches: This is the hinge of the pack (lesson 3 turns on why Congress could not simply order the states), and the reader never sees either half happen. The assessment's q4 asks for the catch back as a sentence.
- What a veteran professor would do: Use two cases from this lesson's own lists and change one fact between them. First, a state prints its own dollars (the lesson's Checkpoint): coining money is on the national list, so the state loses. Second, Congress passes a law on something the lesson has left with the states, such as who runs the public schools: now the catch bites. Ask the reader to call each before stating the rule. Lesson 3's worry ("It was not clear that Congress had the power to order the states to change") then lands as the second case.

**2. Lesson 3 leaves its case at the halfway mark, and the two-sides panel reaches for a new example** — rubric R10 · impact High
- Where: `packs/federalism-1/lessons/03-when-they-disagree.mdx`
- Passage: "Your rights should not change at a state line. Some problems, such as dirty air, cross from one state into the next. One rule is easier to understand."
- Why it under-teaches: The lesson opened on a problem that crosses a state line (young people driving to a state with a lower age, then driving home). By the panel the reader has met seven cases and rulings in about 800 words, and the two arguments are given as three abstract reasons each, tied to none of them. The sides sit in two boxes and never meet.
- What a veteran professor would do: Argue the panel on the drinking age: South Dakota's case (its lawmakers chose nineteen, and a state is closer to its people) against the one-rule case (the drivers crossed the line). Then put to each side its hardest case from this lesson. To "let each state decide": Little Rock. To "one rule for all": Wyoming, which could not have gone first in 1869 if one rule had bound every state. Then the sentence about changing sides.

**3. The Tenth Amendment is the lesson's one sentence, and the reader never sees it** — rubric R5 · impact Medium
- Where: `packs/federalism-1/lessons/02-who-does-what.mdx`
- Passage: "It uses one sentence instead, which is the Tenth Amendment. In plain words, that sentence says this."
- Why it under-teaches: The lesson makes the sentence its hero and gives only a paraphrase, though the text sits in the lesson's own source list. The reader cannot see that the plain version's three parts are the sentence's three clauses.
- What a veteran professor would do: Print the amendment (constitution-basics-1 does this with the Preamble) and read three phrases against the plain version: "not delegated" (not handed over), "nor prohibited by it to the States" (not forbidden, which is the dollar bill case), "reserved" (kept). Then the question only the text answers: who are its last four words about?

**4. Lesson 1 asks its opening question and answers it in the same breath** — rubric R1 · impact Medium
- Where: `packs/federalism-1/lessons/01-two-governments.mdx`
- Passage: "Both friends live in the same country, so why are their rules different? The reason is that each state writes its own driving laws."
- Why it under-teaches: The reader has no time to guess, so a likely wrong idea (one government sets different ages for different places) never surfaces to be corrected. The first check comes more than halfway through.
- What a veteran professor would do: Hold the answer. Before the "Two governments in one ordinary day" figure, give its six items unsorted and ask which change at a state line. Reveal the figure, then name federalism.

##### Listening version
Lecture 3 has a frame the page lacks. It opens in the listener's life ("The first is an order. The second is an offer."), asks which one the law was before giving the Court's reasoning, and ends on it: "When Washington and a state disagree, listen for our two words." One weakness: its hinge question is followed by the map and no pause ("So what could Congress do? We will follow the story in four steps.").

##### Assessment
The seeds are strong: lesson 2's asks the learner to vary the case both ways (fifty states doing the job differently, then one faraway government doing it for everyone). Lesson 3's four multiple-choice questions all ask the lesson back ("Why did South Dakota lose its case in 1987?"); the offer-or-order tool is never tested on a new case. Lesson 1's q2, "What does federalism mean?", is the in-lesson QuickCheck ("What is federalism?") with nearly the same four choices.

##### Video
`videos/03-when-they-disagree.md` is the model for the set: one case, one idea (offer against order), one scene on where it goes too far, both arguments in the same verbs, and a hand-off that names Wyoming and Little Rock. `videos/02-who-does-what.md` has six scenes for the lesson's six sections and ends "The lesson has the full lists." The stamp, and the question of who runs everything not on the list, would be enough.

##### Rewrite candidate
- Where: `packs/federalism-1/lessons/02-who-does-what.mdx`
- Passage: "Sometimes a national law and a state law say opposite things. The Constitution has a rule for that problem. It calls itself, and the national laws made under it, "the supreme Law of the Land." Judges in every state must follow it. This rule is known as the Supremacy Clause. So when the two laws truly clash, the national law wins. There is a catch, though. A national law counts only if the Constitution gave the national government the power to make it. If Congress reaches past its list, a court can strike the law down."
- The rewrite should: start from two clashes built out of this lesson's own lists (the state's dollar bills; a national law about public schools) and ask the reader to call each before any rule; state the rule and its catch as what the two answers have in common; name the Supremacy Clause last.

##### Other
- R10 is scored on lesson 3's two-sided section only; the pack is not marked contested.

#### how-bills-become-law-1 — How a bill becomes law

level: intro · reading level: 1 · contested: no · lessons: 3

**Scores:** R1 4 · R2 3 · R3 4 · R4 3 · R5 3 · R6 4 · R7 4 · R8 3 · R9 4 · R10 3 · R11 4 · R12 4

##### Strong
- **The one lesson of these fifteen that makes the reader commit first.** `packs/how-bills-become-law-1/lessons/02-inside-congress.mdx`: "Start with a guess. Out of every 100 bills that members of Congress introduce, how many do you think become laws?" The answer comes in a unit a reader can hold ("fewer than 2 for every 100 bills") (R1, R9).
- **A line worth keeping, and a seed that makes the learner use it.** Same file: "The people who want a bill have to win at every stop, while the people who are against it only have to win at one." The seed: "If you wanted to stop a bill, which stop would you choose, and why might that be easier than winning a vote?" (R7, R6).
- **Near misses built into the open, and candour at the end.** `lessons/01-idea-to-bill.mdx`: "Neither can a petition, even one with more than a million names on it." The walk, the petition and the President are each ruled out before the member of Congress is named; the lesson then warns, "Do not be fooled by those three days." (R3, R11).

##### Weak

**1. The pack's one case disappears in the lesson that needs it most** — rubric R2 · impact High
- Where: `packs/how-bills-become-law-1/lessons/02-inside-congress.mdx` (the promise is in `packs/how-bills-become-law-1/pack.yaml`)
- Passage: pack.yaml: "Three short lessons that follow one real law, the Juneteenth holiday, from a long walk in Texas to the President's desk." Lesson 2: "A bill that gets out of committee goes to *the floor*"
- Why it under-teaches: Lesson 2 never mentions Juneteenth, Opal Lee or S. 475, and neither do its lecture, video or assessment. The hardest mechanics in the pack are met with "a bill". Lesson 1 says this bill passed both houses in two days; lesson 2 says most bills sit in committee until time runs out. Nobody asks how both can be true.
- What a veteran professor would do: Carry S. 475 through the three stops as the exception that shows the rule, using facts already in the pack: one page long; the Senate on June 15; the House the next day, 415 to 14, against the 218 it needed; the House voting on the Senate's own bill, so the words already matched. Then ask why this one did not sit. What happened to the idea in Congress before 2021 would be the true case for the committee stop: needs a sourced case.

**2. Lesson 1 brings six new terms in two paragraphs and weights the trivia like the idea** — rubric R4 · impact Medium
- Where: `packs/how-bills-become-law-1/lessons/01-idea-to-bill.mdx`
- Passage: "In the House of Representatives, a member introduces a bill by dropping it into a box called the hopper, which is attached to the tall desk at the front of the room."
- Why it under-teaches: Bill, sponsor, introducing, hopper and the two sets of letters arrive together. The MatchUp gives two of its four pairs to the hopper and the letters, and the lecture's one recall prompt is "Can you still name that box?" The thing worth recalling is who may introduce a bill.
- What a veteran professor would do: Keep the hopper as colour. Spend the MatchUp and the recall prompt on idea, bill and law, and give the letters a job on the case: S. 475, so where did it start?

**3. Lesson 3 shows all four endings before asking about the one a reader would get wrong** — rubric R1 · impact Medium
- Where: `packs/how-bills-become-law-1/lessons/03-the-presidents-desk.mdx`
- Passage: "Signing is the ending most people picture, but it is only one of four things that can happen at the President's desk."
- Why it under-teaches: What happens when the President does nothing is a question most readers would answer wrongly, and the wrong answer teaches. The figure answers it first; the Checkpoint then confirms.
- What a veteran professor would do: After signing and the veto, ask it. If the bill dies, a President could kill any bill by silence, with no reasons given. If it becomes a law, why would a President ever wait? Then give both endings and the one fact they turn on: "What matters is whether Congress is still meeting."

**4. One side speaks in Hamilton's words, the other has no voice, and neither meets the pack's own numbers** — rubric R10 · impact Medium
- Where: `packs/how-bills-become-law-1/lessons/03-the-presidents-desk.mdx`
- Passage: "Some people say the system is too slow. A problem can wait for years while a bill sits in a committee or runs into a filibuster."
- Why it under-teaches: The second side gets a named founder and a quoted line; the first gets "some people". The QuickCheck asks only what Hamilton would say. The pack already holds the hardest fact for each side and uses neither.
- What a veteran professor would do: Put those facts to them. To Hamilton's side: most bills are never voted down, they "just sit in the committee until time runs out"; is being left alone the same as failing to win people over? To the other side: Juneteenth cleared every stop in three days, 415 to 14; do the stops block what nearly everyone wants? A named voice of Hamilton's standing for the first side: needs a sourced quotation.

##### Listening version
Lecture 2 is the best of the fifteen: the guess is followed by a long pause before any number, the three stops are recalled ("Can you still name them, in order?") before the section that explains them, and the key line is said again in other words. Lecture 3 gives each side an attributed key line of the same shape. The weak spot is lecture 1's recall prompt, spent on the box.

##### Assessment
Lesson 2's free response and seed are the best in these five packs, and lesson 3's q3 asks for a reason ("Why can Congress not override a pocket veto?"). Three questions repeat an in-lesson activity or test trivia: lesson 3's q2 is its Checkpoint with ten days for twelve, its q4 is its OrderIt, and lesson 1's "A bill is numbered H.R. 2200. What does that tell you?" tests the letters.

##### Video
`videos/02-inside-congress.md` keeps the guess and a pause before the answer, so the commit-first move survives on screen. It then carries seven figures in about two minutes. `videos/01-idea-to-bill.md` gives three of its points to the box and the letters ("The hopper: the House's box for bills"). Video 3 follows the lesson section by section.

##### Rewrite candidate
- Where: `packs/how-bills-become-law-1/lessons/02-inside-congress.mdx`
- Passage: "Congress has two parts, and a bill has to pass both of them. Even that is not enough, though, because the House and the Senate have to pass the *same* bill, word for word. Often the two houses pass bills that are a little different. When that happens, members from both sides meet to work out one final set of words, and then each house votes one more time."
- The rewrite should: begin from the bill the reader knows (the Senate passed S. 475 on June 15 and the House voted on that same bill the next day) and ask why the House took up the Senate's bill; draw the same-words rule out of the answer; then show the slower path as what happens when the words differ.

##### Other
- `lessons/03-the-presidents-desk.mdx` says "You cannot vote yet", which names the reader's age; the house rule is that the text never does. The lecture has "Maybe you cannot vote yet."
- The same lesson teaches that a pocket veto cannot be overridden, then compares 2,599 vetoes with 112 overrides. If the total counts pocket vetoes, that is not like with like (also in three-branches-1, lesson 3).
- R10 is scored on lesson 3's two-sided section only; the pack is not marked contested.

### Foundations, reading level 2 editions

#### three-branches-2 — The three branches

level: intro · reading level: 2 · contested: no · lessons: 2

**Scores:** R1 2 · R2 3 · R3 3 · R4 4 · R5 3 · R6 3 · R7 4 · R8 5 · R9 3 · R10 n/a · R11 3 · R12 4

##### Strong
- Lesson 1 reads Madison instead of quoting him. `packs/three-branches-2/lessons/01-why-split-power.mdx` stops on what Federalist 47 omits ("Notice what the definition leaves out."), takes No. 51 a clause at a time ("Read the first two sentences slowly."), then asks a question that needs the passage's last sentence: "Which of the two did the Articles of Confederation fail at? Which was the complaint against the king?"
- One analogy, on neutral ground, carried to the end with its limit named: "The school example suggests a tidy fix, which is to give the three jobs to three different people. The real design is less tidy in two ways."
- Lesson 2's refrain explains. The override arithmetic returns at impeachment ("The explanation is the same two-thirds arithmetic that governs the veto.") and the close tests a scholar's claim against the opening: "The two overrides that opened this lesson point in the other direction".

##### Weak
**1. Lesson 2 has no document to read, and its one question about a text is answered in the sentence before it** — rubric R5 · impact High
- Where: `packs/three-branches-2/lessons/02-how-one-branch-stops-another.mdx`
- Passage: "The text of the Constitution settles less than either side would like, because it requires the Senate's consent while saying nothing about hearings, deadlines or reasons."
- Why it under-teaches: The Checkpoint that follows asks whether the text requires a vote on every nominee, after this sentence has said it does not, and the only text on the page is a ten-word fragment. Lesson 1 is the standard's named level-2 example; lesson 2 offers only short quoted phrases, each already explained.
- What a veteran professor would do: Print the whole appointments sentence of Article II, Section 2 (already a cited source). Tell 1987 (Bork voted down, 42 to 58) and 2016 (no action on Garland), then ask whether either Senate broke the sentence, and which words say so. Give the quoted sentence last, as the answer. The lecture already runs this way: "Answer from the words alone."

**2. The opening's pattern is handed over, and the first question comes halfway through** — rubric R1 · impact Medium
- Where: `packs/three-branches-2/lessons/02-how-one-branch-stops-another.mdx`
- Passage: "In both fights, members of the President's own party voted against him, and the totals could not have been reached without them."
- Why it under-teaches: This is the observation the lesson turns on, and the reader receives it before being asked anything. The first check sits at 49 percent of the lesson (45 percent in lesson 1).
- What a veteran professor would do: End the two stories on the vote counts and ask what had to be true of some members for totals like 97 to 1 and 81 to 13. Then the Scale. At impeachment, ask where the reader has met this number before stating the arithmetic.

**3. The power of the purse has two quotations and no case** — rubric R2 · impact Medium
- Where: `packs/three-branches-2/lessons/02-how-one-branch-stops-another.mdx`
- Passage: "Unlike a veto fight or an impeachment, which are rare events, the budget returns every year, and each return gives Congress another opportunity to attach conditions to what the executive branch may do."
- Why it under-teaches: Every other tool gets a paired case with names and votes. The one the lesson calls "the strongest weapon pointing the other way" gets none, so the learner cannot picture a condition being attached.
- What a veteran professor would do: Ask a question the quoted Article I clause can answer (a President orders a program Congress never funded; which words stop it?), then give one condition attached under a President of each party (needs a sourced case). Otherwise fold the section into the veto and say it is being skipped.

**4. The three vesting clauses are displayed with their meaning printed beneath and never compared** — rubric R5 · impact Medium
- Where: `packs/three-branches-2/lessons/01-why-split-power.mdx`
- Passage: "**Makes the law.** A House of 435 and a Senate of 100."
- Why it under-teaches: The section is headed "The text: three vesting clauses", yet each sentence is decoded in three bold words and nothing is asked of it. The Article I sentence in the figure contains "herein granted"; the Article II and III sentences beside it do not. A reader could find that unaided.
- What a veteran professor would do: Before the labels, ask what is the same in all three sentences and which one has two words the others lack. What scholars make of the difference needs a sourced line.

##### Listening version
- Lecture 1 is rethought for the ear. It adds a recall question the page lacks, applying Madison's definition to the opening case: "So by Madison's way of thinking, what is wrong with that school?"
- Lecture 2 puts the Advice and Consent question before its reveal, the reverse of the page. One pause is wasted on a question answered a sentence earlier: "But to force a bill into law over a veto, the Senate needs 67." is followed by "Sixty senators vote to override. Does the veto stand?"

##### Assessment
- 01 q4 (a state water board that writes, enforces and judges) is real transfer; q2 and q3 are recall: "Which of these phrases appears in the text of the Constitution?" Its seed varies a fact: "If the President had no veto at all, what could a determined Congress do to the executive branch over time?"
- 02 q2 is the best item in the pack; its explanation names the trap: "Choice d has the right verdict for the wrong reason".

##### Video
- 01 is the lesson compressed: six scenes for five sections, in order, and its first stop is the recall item q2. The principal with Federalist 47 would make a one-idea video.
- 02 covers four tools in two minutes. Sound-off mismatch: the narration says "In 2020, President Donald Trump, a Republican, vetoed the annual defense policy bill." and the point reads "2021: Senate 81 to 13".

##### Rewrite candidate
- Where: `packs/three-branches-2/lessons/02-how-one-branch-stops-another.mdx`
- Passage: "In 1987 a Senate with a Democratic majority voted down Robert Bork, whom Republican President Ronald Reagan had nominated to the Supreme Court, by 42 to 58. In 2016 a Senate with a Republican majority took no action at all on Merrick Garland, whom Democratic President Barack Obama had nominated to the same court that March. The seat remained open until 2017, when the Senate confirmed a new President's nominee by 54 to 45. Each side insisted that its own case was principled and that the other was not. The text of the Constitution settles less than either side would like, because it requires the Senate's consent while saying nothing about hearings, deadlines or reasons."
- The rewrite should: Put the full sentence from Article II in front of the reader first, tell the two cases as two uses of it, and ask what the words require before any narrator sentence says what they settle. Then vary one fact (a rejection with no hearing; a two-year wait) so the reader finds that the text sets a condition and nothing else.

#### constitution-basics-2 — Constitution basics

level: intro · reading level: 2 · contested: no · lessons: 2

**Scores:** R1 3 · R2 3 · R3 3 · R4 4 · R5 3 · R6 3 · R7 4 · R8 3 · R9 3 · R10 n/a · R11 3 · R12 4

##### Strong
- The Article V check asks for what is absent, which only the text can show. `packs/constitution-basics-2/lessons/02-why-so-hard-to-change.mdx`: "Read Article V again and list everyone who has a part in amending the Constitution. Who is missing that you might have expected to find?"
- The same lesson turns the rule around so the reader feels it: "Thirteen states are enough to block any amendment, however many people live in the other thirty-seven."
- Lesson 1 keeps one word, bargain, through its headings and uses it to make lesson 2 necessary. `packs/constitution-basics-2/lessons/01-why-it-looks-this-way.mdx`: "a bargain can be reopened only if the document allows it."

##### Weak
**1. The clauses said to avoid a word are shown as fragments with the meaning printed underneath** — rubric R5 · impact High
- Where: `packs/constitution-basics-2/lessons/01-why-it-looks-this-way.mdx`
- Passage: "*"three fifths of all other Persons"* Three-fifths of a state's enslaved population counted toward its seats in the House, and so toward its votes for President."
- Why it under-teaches: The section's claim is about wording: the delegates "avoided the word, and then wrote three clauses that protected the institution." A learner sees that only by reading a whole clause and working out who "all other Persons" must be. A few words of each clause, decoded by a panel title, turn the exercise into three facts.
- What a veteran professor would do: Print the counting clause of Article I, Section 2 whole from the cited transcription, untitled. Ask whom the sentence sorts into groups, who is left for "all other Persons", and why a drafter would choose that phrase. Then give the other two fragments and ask who is meant. The panel comes last.

**2. Watson and the Equal Rights Amendment differ in one fact, and the lesson states the difference as an afterthought** — rubric R3 · impact Medium
- Where: `packs/constitution-basics-2/lessons/02-why-so-hard-to-change.mdx`
- Passage: "It also shows why the Twenty-seventh Amendment could wait two centuries: Congress attached no deadline to it at all."
- Why it under-teaches: This is the hinge between the opening story and the live dispute, the one place the reader could find what the rule turns on. The five rescissions are also raised ("Five states, meanwhile, had voted to take back their earlier ratifications") and never used.
- What a veteran professor would do: Open the section by asking what differs between an amendment ratified 202 years on that nobody disputes and one that reached 38 states and is disputed. Then send the reader back to Article V to look for a deadline, and for a state changing its mind. Finding neither is why both sides claim the text. The lecture does the first half: "Why was that possible? Think back to what he noticed in 1982."

**3. Brutus and Madison are summarised as opposite answers to one question; their words show two different fears** — rubric R5 · impact Medium
- Where: `packs/constitution-basics-2/lessons/01-why-it-looks-this-way.mdx`
- Passage: "The two writers begin from the same fact, the size of the country, and reach opposite conclusions."
- Why it under-teaches: The narrator reads the documents before the Checkpoint asks the reader to. The summary also flattens them: Brutus fears "the great officers of government"; Madison fears "a majority of the whole". One worries about rulers, the other about the people's own majority.
- What a veteran professor would do: Put the Checkpoint directly under the passages and ask whom each writer names as the one who might abuse power. Then ask whether Madison's sentence answers Brutus's worry, and withhold a verdict; it sets up the Bill of Rights paragraph.

**4. Madison and Jefferson are quoted at length, paraphrased, and followed by a matching drill on fractions** — rubric R6 · impact Medium
- Where: `packs/constitution-basics-2/lessons/02-why-so-hard-to-change.mdx`
- Passage: "Madison's worry was that a constitution reopened too often would lose the respect that makes people obey it even when they lose an argument. Jefferson's worry was the opposite, that a constitution placed beyond reach would bind the living to the judgments of the dead."
- Why it under-teaches: Jefferson's coat is a ready-made analogy that is never examined, and Lutz's claim that change "moves elsewhere, chiefly into the courts" is the hardest idea and has no check. The MatchUp asks for "Two-thirds of each chamber".
- What a veteran professor would do: Ask the lecture's question ("In Jefferson's comparison, who is the man? And what is the coat?"), then put each man's hardest case to him from the lesson: for Madison, the rule that "had left the Articles impossible to repair"; for Jefferson, his own "frequent & untried changes". Replace the MatchUp with one transfer question on Lutz.

**5. Madison's tally is read for four of its ten states** — rubric R5 · impact Low
- Where: `packs/constitution-basics-2/lessons/01-why-it-looks-this-way.mdx`
- Passage: "Two of the largest states opposed the plan, and two of the smallest supported it."
- Why it under-teaches: The lesson says Madison "noted how narrowly the plan was adopted" and never has the reader count five ayes, four noes and one divided. Georgia, South Carolina, North Carolina and Massachusetts go unexplained.
- What a veteran professor would do: Ask how many delegations had to move for this to fail (one), then which votes fit the large-against-small story. Explain the misfits (needs a sourced line) or say the lesson is simplifying.

##### Listening version
- Both lectures ask where the page tells: "Who at the convention would want enslaved people counted in full? And who would want them not counted at all?" comes before the reveal, as does "how many states are enough to block it?"
- The inventory of articles is the weakest minute for a listener: "Article Four governs relations among the states. Article Five provides for amendments."

##### Assessment
- 02 q1 has a model distractor: seventeen, the number that blocks a convention call. Both free responses demand counter-evidence: "Name one piece of evidence that would count against your view."
- 01 q4 builds in finding 3. It quotes Brutus on officers escaping control and asks "How did Madison answer that kind of objection in Federalist No. 10?", though the keyed answer is about factions.

##### Video
- 02 is the best-shaped video in these five packs: Watson, two fractions, thirteen states, two dangers, an honest hand-off, and a closing question: "Which danger do you take more seriously, Madison's or Jefferson's?"
- 01 asks before telling ("Who wanted those people counted in full?" and a pause), which the page should borrow. Otherwise it follows the lesson's sections in order.

##### Rewrite candidate
- Where: `packs/constitution-basics-2/lessons/01-why-it-looks-this-way.mdx`
- Passage: "The first of these clauses is the one most often misread. It is tempting to assume that opponents of slavery wanted enslaved people counted in full, as a matter of dignity. The record shows the reverse. Delegates from South Carolina moved that enslaved people be counted "equally with the Whites," because a larger count meant more seats in Congress for states that gave those same people no vote and no rights. Several northern delegates argued that they should not be counted at all. Three-fifths was the figure the two sides settled on."
- The rewrite should: Start from the rule the reader already holds (House seats follow population) and ask who would want a full count and who would want none, before the misconception is named. Then show Madison's July 11 note as the document that settles it, and ask what a fraction tells you about what was being bargained over.

#### bill-of-rights-2 — The Bill of Rights

level: intro · reading level: 2 · contested: no · lessons: 2

**Scores:** R1 3 · R2 4 · R3 3 · R4 4 · R5 3 · R6 3 · R7 4 · R8 3 · R9 4 · R10 n/a · R11 4 · R12 4

##### Strong
- The Fourteenth Amendment check sits directly under the text and can be answered only from it. `packs/bill-of-rights-2/lessons/02-how-it-reached-the-states.mdx`: "Compare the first three words of this sentence with the first five words of the First Amendment. Who is being restrained in each, and why does the difference matter?"
- Lesson 1's close turns its opening into the next lesson's question. `packs/bill-of-rights-2/lessons/01-who-it-protects-you-from.mdx`: "which means that neither of the 1969 cases could have been brought when the amendments were new."
- Barron is one case carried. He opens lesson 2 and returns in the timeline caption: "The first to cross, in 1897, was the right John Barron had been denied in 1833."
- It reaches the learner's life: "Most of the government that a person actually meets is state or local: the police officer, the public school, the county courthouse."

##### Weak
**1. The lesson promises the reader can apply the speech tests and gives no chance to** — rubric R3 · impact High
- Where: `packs/bill-of-rights-2/lessons/01-who-it-protects-you-from.mdx`
- Passage: "Ugly ideas are protected under that test, and incitement to immediate violence is not."
- Why it under-teaches: Each test is stated, confirmed by the case that produced it, and left; the activity that follows matches amendment numbers to subjects. The reader never learns which word does the work, and is never told what the Klan leader said, so the test cannot be applied even to its own case.
- What a veteran professor would do: Vary one fact at a time. Same speaker and words: to a rally in a field, to an angry crowd outside a named building, in a pamphlet about next year. Armbands in silence, armbands with a walkout, armbands banned because a parent might be offended. Assessment q3 and q4 hold cases of this kind; that work belongs in the lesson. What was said at the rally needs a line from the cited opinion.

**2. Hamilton asks the reader two questions, and the lesson answers them for him and for his opponents before asking anything** — rubric R5 · impact Medium
- Where: `packs/bill-of-rights-2/lessons/01-who-it-protects-you-from.mdx`
- Passage: "Hamilton's argument was that the new government would hold only the powers the Constitution listed, and that nothing on that list allowed it to censor a newspaper or interfere with anyone's religion."
- Why it under-teaches: The passage from Federalist 84 is two rhetorical questions. A reader left with them would either agree, and then feel Mason's objection, or object, and discover which side they are on. The Checkpoint three paragraphs later asks for the assumption and the reply after both have been stated.
- What a veteran professor would do: Move the Checkpoint under the callout and ask it of the words: he says "no power" twice; what is he taking for granted? Then have the reader answer Hamilton's own question. Bring in "necessary and proper" only after that.

**3. "Congress shall make no law" is read for one point, and its plainest meaning waits for the last paragraph** — rubric R5 · impact Medium
- Where: `packs/bill-of-rights-2/lessons/01-who-it-protects-you-from.mdx`
- Passage: "A public school, a city police department and a state university are all parts of the government, and all of them are bound"
- Why it under-teaches: The reader has just been told to slow down on five words that name Congress. A reader who does will ask how a city came to be covered, and the QuickCheck's right answer is a city fine. The lesson knows (in 1791 the list "restrained only the federal government") but holds it for the close.
- What a veteran professor would do: Make it the carried puzzle. After the five words, point out that they say Congress, that the students were suspended by a school and the Klan leader convicted by a state, and ask the reader to hold on to that. Two sentences turn the closing paragraph from a caveat into an answer the reader has been waiting for.

**4. Which clause would you have chosen? The hardest step in incorporation is narrated past** — rubric R1 · impact Medium
- Where: `packs/bill-of-rights-2/lessons/02-how-it-reached-the-states.mdx`
- Passage: "Over many years the Court concluded that certain rights are so fundamental that no state can deny them without denying due process, and it identified those rights one case at a time."
- Why it under-teaches: This sentence is the doctrine, and it is odd: a clause about process carries speech, lawyers and guns. The reader has all three clauses in front of them and is never asked which looks like the natural carrier, so the Slaughter-House detour is an episode and Justice Thomas's objection at the close has nothing to land on.
- What a veteran professor would do: Ask a second question of the same sentence: three promises follow "No State shall"; which would Bingham have relied on? Tell the butchers' case as the door closing, name the oddity aloud, and return to the reader's guess when Thomas appears.

##### Listening version
- Lecture 1 repairs finding 2: it plays Hamilton's questions and asks "What is he taking for granted about the new federal government?" before any paraphrase. It also asks "What does neither test ask?" and varies a fact aloud: "Now change one word in the fourth situation."
- Lecture 2's recall prompt is exact: "Who had asked for it, and lost?"
- The four groups of amendments are a minute of list for the ear: "You find the Fifth's protection against forced self-incrimination, which means being made to speak against yourself."

##### Assessment
- 01 is the strongest for transfer in these packs: q3 and q4 put new facts to Brandenburg and Tinker, and q4 names the overreach: "Choice d goes too far: the same test would allow a restriction if real disruption were shown."
- 02 q2 and q4 are recall; q4's key is the lesson's sentence nearly word for word: "Each held that a right in the Bill of Rights is fundamental and so binds the states". Its seed finds the live question: "Under Black's approach, who would have decided?"

##### Video
- 02 is one case and one mechanism: the wharf, "No State shall", two paired rulings and a real open question.
- 01 repeats finding 3 in twenty seconds: "Congress shall make no law." is followed at once by the list of bound bodies.

##### Rewrite candidate
- Where: `packs/bill-of-rights-2/lessons/01-who-it-protects-you-from.mdx`
- Passage: "The two cases from 1969 each supplied one. In the Klan case, *Brandenburg v. Ohio*, the Court held that a state may not punish speech that merely advocates force or lawbreaking. It may punish such speech only when it is "directed to inciting or producing imminent lawless action and is likely to incite or produce such action." Ugly ideas are protected under that test, and incitement to immediate violence is not."
- The rewrite should: Tell the case with enough facts to apply the test, read the Court's sentence a clause at a time (directed to, imminent, likely), then change one fact three times and ask each time. Do the same for Tinker, and end on the lecture's question so the reader finds viewpoint neutrality unaided.

##### Other
- Lesson 2: "Gitlow lost his case, and the sentence that defeated him opened the door for nearly everyone who came after." The sentence quoted just before is the one that helped later speakers; a reader will not see how it defeated Gitlow.

#### federalism-2 — Federalism

level: intro · reading level: 2 · contested: no · lessons: 2

**Scores:** R1 3 · R2 3 · R3 4 · R4 3 · R5 4 · R6 4 · R7 5 · R8 4 · R9 3 · R10 n/a · R11 3 · R12 4

##### Strong
- The Federalist 45 check asks what kind of text the reader is holding. `packs/federalism-2/lessons/01-who-decides.mdx`: "Is the passage better read as a description of the Constitution or as a prediction about how it would work?" The lesson then tests that prediction, and "few and defined" returns at the close.
- The spending Checkpoint changes one fact and asks again. `packs/federalism-2/lessons/02-can-washington-make-a-state-go-along.mdx`: "Two years later Congress changes the law, so that a state that declines loses all of its federal education money." Its answer is candid: "the two cases give only rough guidance."
- The Printz check builds the symmetry test into the reading: "Would the outcome change if the federal program were one that you strongly supported?"
- The skeleton is announced and kept: "Washington may pay the state, it may try to order the state, and the state may try to resist."

##### Weak
**1. The four commerce cases already vary one fact at a time, and the lesson reports four holdings without asking once** — rubric R3 · impact High
- Where: `packs/federalism-2/lessons/01-who-decides.mdx`
- Passage: "[[term:commerce-clause]] is the name given to that single phrase in Article I, and its history can be told through four cases."
- Why it under-teaches: Wheat that never left the farm, a handgun in a school, six plants never sold: each case changes one fact of the last. The page gives facts and holding four times running, and no check falls between 31 and 85 percent of the lesson. A learner can list the four results and still not predict a fifth.
- What a veteran professor would do: Carry Filburn. Withhold the outcome and ask whether wheat fed to his own animals is commerce "among the several States". Give the "taken together" sentence, then ask the reader to use that rule on a gun carried into a school. Let them get Lopez wrong and say why it tempts. Then the six plants: Wickard or Lopez? The lecture does the last step ("Which earlier case does that sound like?"). Gibbons can shrink to two sentences.

**2. Three kinds of power are defined in three paragraphs and repeated in a figure; the Tenth Amendment is read closely four sections later** — rubric R4 · impact Medium
- Where: `packs/federalism-2/lessons/01-who-decides.mdx`
- Passage: "A third group belongs to both levels. Each can tax, borrow, build roads, set up courts and punish crimes, and these shared powers are called *concurrent powers*."
- Why it under-teaches: Enumerated, reserved, concurrent and the supremacy sentence arrive before the reader has used any of them. The amendment is quoted here and its real reading ("The amendment grants nothing.") waits for the near misses.
- What a veteran professor would do: Start from the charter the reader already holds. Put the Tenth Amendment's sentence in front and ask whether it gives the states anything; have them find the verb, then name "reserved". Introduce "concurrent" at McCulloch, where two governments' powers to tax collide. Move the panels to the end as a summary.

**3. Brandeis and Madison are quoted as a coda and never set against the lesson's own cases** — rubric R5 · impact Medium
- Where: `packs/federalism-2/lessons/02-can-washington-make-a-state-go-along.mdx`
- Passage: "Madison had offered a different defense in *Federalist No. 51*. Power in "the compound republic of America," he wrote, is divided first between two governments and then among the branches of each, and "a double security arises to the rights of the people.""
- Why it under-teaches: "Why let the states differ at all?" is the question a learner most wants answered, and it gets two quotations after every check has passed. "without risk to the rest of the country" and "double security" are claims the lesson's cases can test.
- What a veteran professor would do: Move Brandeis up to follow Cooper v. Aaron and ask who bore the risk in Little Rock, and who in Milwaukee. For Madison: which case here shows the second government protecting a right the first threatened, and which the reverse? No verdict; the closing's second question then lands.

**4. The two ends of the coercion line are in different units** — rubric R9 · impact Medium
- Where: `packs/federalism-2/lessons/02-can-washington-make-a-state-go-along.mdx`
- Passage: "Five percent of certain highway funds was mild encouragement and all of a state's Medicaid money was a gun to the head, and the Court has not said where the line falls between them."
- Why it under-teaches: A share of one grant and "over 10 percent of a State's overall budget" cannot sit on one scale, so the reader cannot feel the gap or place the Checkpoint's reading grant inside it.
- What a veteran professor would do: Hold one unit, share of the state's whole budget. Give South Dakota's loss on that scale (needs a sourced figure) and put both cases on a Scale the reader can slide; the lesson has no simulator yet. If the figure cannot be sourced, say the two ends are known in different units.

##### Listening version
- Lecture 1 adds the commitment the page lacks ("So who is right? Take a moment.") and plants a word it later pays off: "Keep the word valid in mind. We will need it near the end."
- Lecture 2 is the page re-voiced: eight case names and eight people in one listen. "The first of these cases, New York v. United States, came in 1992." is a line no listener keeps. Brandeis gets a cue ("Listen for the word laboratory.") and no question.

##### Assessment
- 01 has no item that puts a new activity to the commerce rule; q2 and q3 ask what a case decided ("Why did he lose anyway?"). Its seed is the best in the set because it pushes both ways: "what activity would not count? And if nothing reaches across state lines, who is left to regulate a national market?"
- 02 names "Apply the limits" as an objective and assesses only the lesson's own cases. Its seed is a symmetry test: "Would you still defend a state's right to go its own way if most states chose the opposite of what you want?"

##### Video
- 01 carries Filburn's wheat as its one example and ends on a line worth keeping: "Lopez says an edge exists. Raich shows how hard it is to find."
- 02 is the lesson in miniature, three moves and five cases. Its opening scene, "Is it still a choice?", carries a key line that answers a different question: "Washington may pay a state, try to order it, or meet resistance."

##### Rewrite candidate
- Where: `packs/federalism-2/lessons/01-who-decides.mdx`
- Passage: "**Wickard v. Filburn (1942).** A federal law tried to hold up the price of wheat by limiting how much each farmer could grow. Filburn, who ran a small dairy and poultry farm in Ohio, was allotted 11.1 acres of wheat for 1941 and sowed 23. He was penalized $117.11 for the 239 bushels he harvested from the extra land. Part of his wheat never left the farm, since he fed some of it to his animals and ground some into flour for his own household, and he argued that such wheat was not commerce among the states. The Court disagreed. His own effect on the demand for wheat "may be trivial by itself," it said, but his contribution, "taken together with that of many others similarly situated, is far from trivial." After *Wickard*, almost any activity that affected a national market when added up across the country appeared to lie within the reach of Congress."
- The rewrite should: Stop at Filburn's argument and ask the reader to rule. Give the Court's sentence and ask what "taken together" adds. Keep two of the four numbers, and replace the summary sentence with a request to try the rule on a gun in a school.

##### Other
- Lesson 2 names seven cases and describes two more disputes in about 1,800 words, the heaviest read in these packs for the stated reader.

#### how-bills-become-law-2 — How a bill becomes law

level: intro · reading level: 2 · contested: no · lessons: 2

**Scores:** R1 3 · R2 3 · R3 4 · R4 3 · R5 2 · R6 4 · R7 4 · R8 3 · R9 3 · R10 n/a · R11 4 · R12 4

##### Strong
- Lesson 1 replaces the textbook question with a better one and builds its sections on it. `packs/how-bills-become-law-2/lessons/01-why-most-bills-die.mdx`: "where bills stop, and who built the places where they stop."
- The asymmetry fits in one sentence: "The student has to win four times in a row, while anyone who opposes her needs to win only once, at whichever stop is easiest."
- Two real bills differ in one fact, and a slider lets the reader change it: "Move the slider from 50 to 60 and the bill's fate changes without a single voter changing their mind."
- The pack is a course. Lesson 1 ends on "how do large and controversial laws still get passed?" and lesson 2 opens on two 51-to-50 votes, then closes on something to use: "Ask which route the bill is on, how many votes that route requires, and what deadline is forcing a decision."

##### Weak
**1. The right question about Section 7 is asked after the lesson has answered it** — rubric R5 · impact High
- Where: `packs/how-bills-become-law-2/lessons/01-why-most-bills-die.mdx`
- Passage: "Committees, the House Rules Committee and the Senate filibuster all come from that clause, and none of them is mentioned anywhere in the Constitution."
- Why it under-teaches: The Checkpoint that follows begins "Using only the passage from Section 7" and asks which familiar steps it leaves out. This sentence has just listed them. What should be the reader's own discovery becomes a comprehension check on two paragraphs of narrator.
- What a veteran professor would do: Put the Checkpoint directly under the callout. Then ask where the missing steps come from before showing "Each House may determine the Rules of its Proceedings" as a second short document with its own question: who could change a rule made under this sentence? The lecture already runs this way: "you can answer it from those words alone."

**2. Hamilton's sentence in lesson 2 arrives last, already interpreted, with a "They" the reader cannot resolve and no question** — rubric R5 · impact Medium
- Where: `packs/how-bills-become-law-2/lessons/02-how-big-laws-pass.mdx`
- Passage: "Hamilton valued stable laws and distrusted "the excess of law-making." A law passed by 51 votes can be undone by the next 51, which is the kind of instability he feared. Yet the roadblocks that he praised are also the reason these routes exist, because a Congress that cannot use the front door will find a side one."
- Why it under-teaches: The lesson says the essay "can be read in support of either side" and then does both readings. The quoted sentence opens "They will consider every institution" and the page never says who "They" are. This is the lesson's only document, and nothing is asked of it.
- What a veteran professor would do: Move the passage to the top of the section, say whom Hamilton means, and ask whether a 51-vote reconciliation law is the kind of institution he praises or its opposite. Give the two views, then ask which would quote him and whether the other could. Assessment q4 ("fits least comfortably") is this question; it belongs in the lesson.

**3. The two laws that open lesson 2 are never opened** — rubric R2 · impact Medium
- Where: `packs/how-bills-become-law-2/lessons/02-how-big-laws-pass.mdx`
- Passage: "The first was the Inflation Reduction Act, and the second was the One Big Beautiful Bill Act. Neither had anything close to 60 supporters."
- Why it under-teaches: Neither law is named again. Reconciliation, the Byrd rule and who writes the bill are described in general ("often in private and often against a deadline"), so the learner has rules and no case to reason from.
- What a veteran professor would do: Follow one of the two laws: one provision challenged as "extraneous" and what became of it, who negotiated the final text, how long members had with it (each needs a sourced line). One sentence on the other law keeps the pairing.

**4. A bill that passed 427 to 1 could not get a vote: the lesson's best puzzle is an aside** — rubric R1 · impact Medium
- Where: `packs/how-bills-become-law-2/lessons/01-why-most-bills-die.mdx`
- Passage: "In November 2025, however, a petition collected its 218th signature and forced a vote on a bill that House leaders had not scheduled, and the bill then passed 427 to 1."
- Why it under-teaches: This fact holds the thesis (having the votes and getting a vote are different things), and it closes a paragraph that has just introduced four procedures.
- What a veteran professor would do: Open the section with it as a question: how can a bill with 427 supporters need 218 signatures to be voted on? Let the reader reason from the school chair "who never puts the proposal on the agenda", then name the stops.

**5. One section introduces eight procedural terms** — rubric R4 · impact Medium
- Where: `packs/how-bills-become-law-2/lessons/01-why-most-bills-die.mdx`
- Passage: "A committee that takes up a bill usually begins with a public hearing, where witnesses with different views testify, and then holds a mark-up session, in which members amend the text before voting on whether to send it to the full chamber."
- Why it under-teaches: Standing committee, hearing, mark-up, discharge petition, special rule, filibuster, cloture and conference committee arrive together, and only the filibuster and cloture are used again.
- What a veteran professor would do: Keep the names the argument needs and describe the rest in plain verbs. At each stop ask the lesson's own two questions: who built it, and who can halt a bill here without a vote?

##### Listening version
- Lecture 1 asks the Section 7 question in the right place, calls the school back at the committee stop ("This is the same move.") and gives the Senate its own section, a real rethinking.
- Lecture 2 does ask about Federalist 73, but the question echoes its cue. "Listen for the reason he gives at the end." is followed by "What is the good that comes from holding lawmaking back?" The harder question, which side can claim him, is answered by the narrator.

##### Assessment
- 01 q2 (56 supporters, a minority that will not end debate) is transfer with three near misses diagnosed. Its seed makes the learner test the claim: "Would either bill have passed if the Senate decided everything by simple majority?"
- 02 q2 and q3 put the tools to new situations, and q4 is a reading question on Federalist 73 that the lesson itself never asks.

##### Video
- 01 keeps one bill and a concrete hand-off: "lets you slide a bill's support from 50 senators to 60." It still walks the lesson's sections in order.
- 02 has one clean mechanism ("A debate with a time limit cannot be filibustered.") and then adds a second idea in the must-pass scene. Its hand-off promises "Then it reads Hamilton", which the lesson does only in the sense of finding 2.

##### Rewrite candidate
- Where: `packs/how-bills-become-law-2/lessons/01-why-most-bills-die.mdx`
- Passage: "That sentence creates three veto points and no more: the House, the Senate and the President. The two chambers must pass the same bill, and a President who objects can be overridden only by two-thirds of each chamber. Everything else that a bill runs into rests on a single clause two sections earlier: "Each House may determine the Rules of its Proceedings." Committees, the House Rules Committee and the Senate filibuster all come from that clause, and none of them is mentioned anywhere in the Constitution."
- The rewrite should: Ask first (who must act, and what is missing), make the reader look for where the missing steps come from before the rules clause appears, and then ask what follows from a rule a chamber wrote for itself. That last answer is what the later argument over flaw or design depends on.

##### Other
- Lesson 1's 2017 health bill "came to the Senate under special budget rules that required only a majority" and lost. Lesson 2 explains that route and never calls the case back, though it is the pack's one example of the 51-vote route failing.

### The presidency, the courts and the executive

#### presidency — The Presidency

level: intermediate · reading level: 3 · contested: yes · lessons: 6

**Scores:** R1 3 · R2 3 · R3 4 · R4 3 · R5 4 · R6 4 · R7 4 · R8 3 · R9 3 · R10 4 · R11 4 · R12 4

##### Strong
- **It reads a ruling against the headline it will produce.** `packs/presidency/lessons/03-the-veto-and-the-purse.mdx`: "Look at what the order did not do. It was a stay, which the Court said reflected its preliminary view". Lesson 4 then gives the reader a Fed headline to correct (R5, R11).
- **Lesson 1 makes the text do the work.** `packs/presidency/lessons/01-what-article-two-gives.mdx`: "Keep those two words, "herein granted", in mind." The treaty check can be answered only from the word "present" (R5, R3).
- **Facts are split from values, and limits owned.** `packs/presidency/lessons/06-how-strong-should-it-be.mdx`: "Evidence can price what political control costs and buys. Whether the price is worth paying, or whether the Constitution already decided, is the argument itself." (R10). The four questions put to every power give the pack a real skeleton (R7).

##### Weak

**1. Removal is taught as four holdings in one paragraph; the invented case that could derive it is dropped** — rubric R3 · impact High
- Where: `packs/presidency/lessons/04-hire-fire-pardon.mdx`
- Passage: "Whether the mayor may fire her over policy turns on what the charter's silence means. The comparison breaks in one place: no charter carries two centuries of argument over its authors' intent."
- Why it under-teaches: The mayor and commissioner never return. Two paragraphs on, four cases pass in 120 words, so the reader learns which way each cut, not which fact turned it.
- What a veteran professor would do: Keep the commissioner and change one fact at a time, asking "may the mayor fire her now, and what did your answer turn on?" before each ruling: one of five on a board that decides disputes (*Humphrey's*); a prosecutor investigating the mayor (*Morrison*); sole head of an agency (*Seila Law*); the official who sets interest rates (*Cook*).

**2. The symmetry test reaches the reader only in the pack's last sentence** — rubric R10 · impact High
- Where: `packs/presidency/lessons/06-how-strong-should-it-be.mdx`; `packs/presidency/lessons/02-executive-orders.mdx`
- Passage: "an answer to how strong the presidency should be that would not change if the other party held it." Lesson 2: "Nothing in the form separates EO 9981 from EO 9066; what they did separates them. So who can undo an order?"
- Why it under-teaches: In all six lessons the camps meet as one or two quoted objections each, unanswered, and no reading version has the reader test a rule on a use they like and one they dislike. Lesson 2 sets the perfect pair side by side and walks on. Until then the party-flip probes exist only in the coach's `socratic_seed`.
- What a veteran professor would do: Put the Pew question to the reader in lesson 1, before any theory. In lesson 2, stop and ask: "Write a rule for when a president may act with no statute. Does it let Truman's order through? Does it stop Roosevelt's?" Then test that rule on each lesson's "One use from each party" row, so lesson 6's chart lands on answers already given.

**3. The one case where all three checks bore on a president is scattered in clauses** — rubric R2 · impact High
- Where: `packs/presidency/lessons/05-what-stops-a-president.mdx`
- Passage: "The nearest miss was never impeached: Nixon resigned in 1974 before the House voted on three articles its Judiciary Committee had approved."
- Why it under-teaches: After the open, Nixon reappears in at least six separate places and never as a sequence, so the closing claim, "Every check here depends on someone choosing to use it", is asserted rather than seen.
- What a veteran professor would do: Tell July 24 to August 9, 1974 once, as lived: the 8 to 0 ruling, the committee's articles (July 27–30, in the lesson's source note), the choice to comply, the resignation. Then ask, before any doctrine: "No vote removed him. Which check stopped him?" Hang the three sections on the answer.

**4. Every puzzle is answered at once by the narrator; none of the 38 checks precedes the telling** — rubric R1 · impact Medium
- Where: `packs/presidency/lessons/03-the-veto-and-the-purse.mdx`
- Passage: "A majority sided against the president both times, and both vetoes stand: an override needs two-thirds of those voting, about 284 and 283 votes that day."
- Why it under-teaches: Five of six opens set a real puzzle, but the reader is never made to guess.
- What a veteran professor would do: Stop at "both vetoes stand" and put a Checkpoint there. Later, have the reader predict the pocket rescission from the pocket veto and the 45-day rule before naming it, then say where the parallel breaks (one is constitutional text, the other a disputed reading of a statute).

**5. The immunity check exercises the two easy tiers and skips the one that decides cases** — rubric R6 · impact Medium
- Where: `packs/presidency/lessons/05-what-stops-a-president.mdx`
- Passage: "a pardon he granted in his last week, and false statements on a loan application for his family business, filed before he took office."
- Why it under-teaches: The pardon is the opinion's named example and the loan predates office; both sort themselves. The middle tier and the no-motive rule get two sentences and no practice, yet assessment q2 tests exactly them.
- What a veteran professor would do: Vary one fact twice: move the statement into the term (the pending question in the lesson's own close), then add a motive and ask whether a court may weigh it.

**6. The capstone re-assembles the tabs instead of testing them: the arc builds in content, not in demand** — rubric R12 · impact Medium
- Where: `packs/presidency/lessons/06-how-strong-should-it-be.mdx`
- Passage: "the scholars Julian Davis Mortenson, Jed Shugerman, Christine Kexel Chabot, Caleb Nelson, Josh Chafetz, Louis Fisher and Arthur Schlesinger Jr.; and Justice Sotomayor, dissenting in *Slaughter*."
- Why it under-teaches: The full roll names twelve people; six scholars across the three rolls are never used again. Fifteen of the lesson's quotations already appeared in lessons 1 to 5, and its first check comes 54 percent in. The reader has met the same four-part tab six times and never argued with it.
- What a veteran professor would do: Open "Three answers" with the lesson's best device, the 2027 student-loan board now saved for the final check, and run each camp through it with the other two replying.

##### Listening version
- All six are real talks: map, pauses before every reveal, a recall prompt, and the least-convincing prompt. Lecture 6 asks at the open what the page holds to the end: "How strong should the presidency be, if you had to answer without knowing who would hold it?" Lectures 2 to 5 return to their opening scene; those reading versions do not.
- They follow the page section by section, and every pause is an after-the-telling check. Lecture 4's one natural commit point gets only a `[beat]`: "The mayor wants to fire her over policy. Can he?"

##### Assessment
- The pack's strongest files. Most items are new cases (420 voting; 98 senators present; a headline to correct), each explanation says why every distractor tempts, and the seeds hold the sharpest question: "Would your answer change if the president were of the other party?"
- Gains: seeds read as marking schemes ("Grade on four things") with the real probes last. Free responses for lessons 2 to 5 share a coverage template ("First, answer the pack's four questions for withholding appropriated money, using this lesson's record"); lesson 6's "Choose the position you find least convincing" is the model.

##### Video
- 6 of 6 are the lesson in miniature: five or six scenes for five or six sections, a sentence or two per camp, and an inventory to finish: "It has the near misses that were never orders, a table that puts the pack's four questions to the order, and each position's scholars and evidence, at full strength."
- Video 2's first two scenes are already a whole video. VIDEOS.md allows naming every perspective and saying the lesson gives each its case. `_intro.md` repeats video 1's first scene ("1,014 words"); the Pew flip is a better reason to care.

##### Rewrite candidate
- Where: `packs/presidency/lessons/04-hire-fire-pardon.mdx`
- Passage: "In *Myers* (1926), 6 to 3, Chief Justice Taft held the postmaster statute "in violation of the Constitution, and invalid." In [[case:humphreys-executor-v-united-states|Humphrey's Executor]] (1935) a unanimous Court held that Franklin Roosevelt could not remove a Federal Trade Commissioner over policy: Congress may protect members of "quasi legislative or quasi judicial agencies," bodies that act partly like a legislature and partly like a court. *Morrison v. Olson* (1988), 7 to 1, upheld protection for an independent counsel, a prosecutor appointed to investigate high officials, over Justice Scalia's lone dissent. Then the line moved toward the president: [[case:seila-law-v-cfpb|Seila Law]] (2020), 5 to 4, held that an agency run by a single director must have a head the president can remove at will."
- The rewrite should: carry the mayor and commissioner forward, changing one fact per step and asking for the reader's answer before each ruling; name "quasi legislative or quasi judicial" only once the reader needs it; and end by asking what *Slaughter*'s "no ifs, ands, or quasis" does to the line they drew.

##### Other
- Lesson 4 is three lessons in one (3,763 body words); the pardon section has no perspectives and no tie to removal.

#### supreme-court — The Supreme Court

level: intermediate · reading level: 3 · contested: yes · lessons: 3

**Scores:** R1 3 · R2 3 · R3 3 · R4 3 · R5 3 · R6 3 · R7 4 · R8 3 · R9 3 · R10 3 · R11 3 · R12 4

##### Strong
- Marbury is told as a case with a problem in it, then read: `packs/supreme-court/lessons/02-judicial-review-and-its-critics.mdx`, "Notice what Marshall purchased and what he paid." A learner can say why losing the case won the power.
- The same lesson says what its tabs hide ("originalism and living constitutionalism are rival theories of *meaning*, while Thayerian restraint is a theory of *who decides*") and gives restraint a symmetry test in its own voice: "it counseled against striking New Deal economic statutes in the 1930s and against striking gun regulations or abortion laws today."
- `packs/supreme-court/lessons/03-the-reform-debate.mdx` opens by setting the text against an assumption: "The number nine appears nowhere in the Constitution." Its headings argue, and the paragraph after the tabs separates an empirical dispute from one about sequencing.

##### Weak
**1. The three schools are never made to decide the same case** — rubric R3, R10 · impact High
- Where: `packs/supreme-court/lessons/02-judicial-review-and-its-critics.mdx`
- Passage: "The living constitutionalist's challenge to originalism is concrete: virtually everyone regards *Brown v. Board of Education* (1954) as correct, yet the Congress that proposed the Fourteenth Amendment itself ran segregated schools in the District of Columbia."
- Why it under-teaches: One school's hardest case appears, inside a rival's tab, with no reply; the other two are never pressed. The learner can label a school from a quotation but cannot predict its vote.
- What a veteran professor would do: After the tabs, carry the two cases the lesson already owns, *Brown* and *Dred Scott*, through all three schools. Ask first (*how does a Thayerian vote in 1954?* Was segregation "not open to rational question"?), then give each school's answer and the case that hurts it. The originalist reply to *Brown* needs a sourced argument. Bring in the assessment seed's question: would your confidence survive "its use by judges whose politics they oppose"?

**2. Lesson 3's best insight is announced after a table, not found** — rubric R1, R6 · impact High
- Where: `packs/supreme-court/lessons/03-the-reform-debate.mdx`
- Passage: "Read the table column by column and one asymmetry jumps out: the reforms easiest to enact (statutes) are the ones most feared as escalatory, while the reform with the broadest support (term limits) faces the highest legal bar."
- Why it under-teaches: Each lever's legal cost is told, then asked back: the QuickCheck "What would expanding the Supreme Court to thirteen justices legally require?" follows a paragraph beginning "Changing the Court's size, by contrast, is legally easy".
- What a veteran professor would do: Straight after the cold open, ask which needs a constitutional amendment: four more justices, or an eighteen-year limit. Most will guess expansion. Let the two lever sections correct the guess, and let the reader fill the "What it would take" column before seeing it. The lecture already asks first ("So what would it take, legally, to give it thirteen?").

**3. The emergency docket is a list of topics, and its defenders get one sentence** — rubric R2, R10 · impact Medium
- Where: `packs/supreme-court/lessons/01-how-the-court-works.mdx`
- Passage: "Major policies — on immigration, the census, COVID-era restrictions, and abortion — were effectively set or unset by orders issued at speed, sometimes near midnight, with no argument and no majority opinion to scrutinize."
- Why it under-teaches: Four name-checks give nothing to reason from. The critics then get Vladeck's count and Kagan's sentence; the defenders get one sentence.
- What a veteran professor would do: Follow one order. The lesson has S.B. 8, September 2021: who applied, how long the Court had, what the order left in force (needs sourced detail). Put Kagan's charge and the defenders' answers to that same order, in the matched build the lecture already uses.

**4. Four "collisions" in four paragraphs, then an eight-event timeline that is never read** — rubric R2, R9 · impact Medium
- Where: `packs/supreme-court/lessons/03-the-reform-debate.mdx`
- Passage: "First, the appointments wars: the blockade of [[person:merrick-garland]]'s 2016 nomination, which lapsed after 293 days without Senate action, and the sprint to confirm Amy Coney Barrett eight days before the 2020 election."
- Why it under-teaches: The first check comes a third of the way in. 1937, the episode both sides claim, gets one paragraph.
- What a veteran professor would do: Cut to two collisions. Tell 1937 forward, as senators lived it without knowing the Court would shift that spring, and ask in the lesson what the assessment asks: what does each posture take from "the plan failed, and arguably worked"?

##### Listening version
- Rethought for the ear, and in places better taught than the page. Lesson 1's lecture shows the emergency order before naming the docket ("An order arrives at 11:40 at night.") and gives critics and defenders the same build. Lesson 3's puts both key questions before their answers. Each has a real recall prompt.
- `packs/supreme-court/lectures/02-judicial-review-and-its-critics.md` holds the Marbury think-pause until the solution has been narrated: "So why was it strategically brilliant for Marshall to rule against Marbury, rather than for him? Take a moment." It belongs after "Either path diminishes the institution."

##### Assessment
- The transfer items are good and their distractors are real confusions: a headline that reads a cert denial as "upholds" (01 q1), the deepfake ban (02 q4), the two-part "Court Renewal Act" (03 q3). 01 q2 tests cold a rule lesson 1 leaves in a parenthesis: "four justices can force a case to be heard but cannot pause the ruling below while it is". That is the lesson's best vary-one-fact, and it belongs in the body.
- About five of twelve multiple-choice items recall a statistic or a document: "What did the 2021 Presidential Commission on the Supreme Court actually produce?" (03 q1). In several the right answer is much the longest.
- The seeds do what the lessons do not. 03 q5 ends: "what would the learner accept as evidence against their own side?"

##### Video
- All three are the lesson compressed, five scenes each. `packs/supreme-court/videos/02-judicial-review-and-its-critics.md` gives Marbury, Bickel and three schools in two minutes, then hands off with "The lesson gives each school its strongest telling, and its sharpest challenge to the others.", which the video has just attempted. Marbury alone, stopped at the trap, would leave the viewer wanting the lesson.

##### Rewrite candidate
- Where: `packs/supreme-court/lessons/02-judicial-review-and-its-critics.mdx`
- Passage: "Chief Justice John Marshall — who, in an irony no novelist would risk, had been Adams's Secretary of State and had failed to deliver the very commissions at issue — faced a trap. If the Court ordered Madison to hand over the commission, Jefferson would simply ignore the order, and the young Court would be exposed as powerless. If the Court refused, it would be confirming that the judiciary served at the executive's pleasure. Either path diminished the institution."
- The rewrite should: Stop here and make the reader choose (*you are Marshall: is there a third ruling?*) before the next paragraph's "found a third path" gives it away; today the Checkpoint asks "Why was it strategically brilliant" only after the lesson has explained why. Then vary one fact: had Marbury sued in a lower court first, would there have been a statute to strike? Keep every fact; change the order and who does the thinking.

##### Other
- `lessons/03-the-reform-debate.mdx`: both ethics examples concern justices from one wing of the Court; the pair-examples rule may want a second (needs a sourced case).

#### the-administrative-state — The Administrative State

level: advanced · reading level: 3 · contested: yes · lessons: 3

**Scores:** R1 3 · R2 2 · R3 3 · R4 2 · R5 3 · R6 4 · R7 4 · R8 2 · R9 2 · R10 4 · R11 4 · R12 4

##### Strong
- `packs/the-administrative-state/lessons/03-the-accountability-debate.mdx` lets a source overturn an assumption (the insult "came from inside the house"), and closes by returning to it and refusing "the lazy version of every position".
- It splits fact from value in so many words: "The numbers tell you the trade exists and its sign. They cannot tell you whether the trade is worth it; that is a judgment about what government is for."
- Several checks vary a fact (lesson 3's "Which critic objects to WHAT, exactly?"), and lesson 1 models the symmetry test: "the same lookback window will face whoever wins in 2028."

##### Weak
**1. On delegation, the check asks for a count, not a judgment** — rubric R2, R6 · impact High
- Where: `packs/the-administrative-state/lessons/02-the-constitutional-fight.mdx`
- Passage: "As of mid-2026, in how many cases has the Supreme Court ever struck down a federal statute as an unconstitutional delegation of legislative power?"
- Why it under-teaches: The lesson names 23 cases in about 2,900 words. On this front the learner can recite "Two, both in 1935" and has never applied the intelligible-principle test.
- What a veteran professor would do: The section already holds four real instructions: "requisite to protect the public health", "just, reasonable, and affordable", the Attorney General's choice under SORNA, and the "codes of fair competition". Lay them side by side before any outcome and ask which gives an agency a standard to steer by. Then reveal that only one failed.

**2. The removal front has no check, and its ready-made variation is narrated** — rubric R3, R6 · impact High
- Where: `packs/the-administrative-state/lessons/02-the-constitutional-fight.mdx`
- Passage: "Justice Barrett, dissenting, named the puzzle the two decisions leave together: "How can history support both a categorical rule and a carveout?""
- Why it under-teaches: The lesson's two checks sit at 21 and 47 percent; the front that changed in 2026 has none. Its natural vary-one-fact (same morning, an FTC commissioner out and a Fed governor in) arrives as the last quotation in four paragraphs of narration.
- What a veteran professor would do: After *Slaughter*, stop. *Officers who exercise executive power must be removable at will. An hour later the Court must decide whether a Fed governor can be fired. What does the rule predict?* Then *Cook*, then Barrett's question as the learner's own. Vary once more with the Tax Court judge the opinion left "for another day."

**3. No rule is followed through the pipeline** — rubric R2 · impact High
- Where: `packs/the-administrative-state/lessons/01-how-rules-actually-get-made.mdx`
- Passage: "Put the whole machine together as a sequence — most rules now run this gauntlet over two to four years:"
- Why it under-teaches: The first objective is to trace one rule from statute to code, but each station has its own example (net neutrality at comment, the ergonomics standard at the CRA, passive restraints in court).
- What a veteran professor would do: Carry one rule the whole way. The invented mezzanine rule from the first Checkpoint is neutral ground; the passive-restraint rule is the best real case (its earlier stations need sourced detail). At each station ask who can stop it here.

**4. The answer comes before the puzzle, and the open carries seven figures** — rubric R1, R8, R9 · impact Medium
- Where: `packs/the-administrative-state/lessons/01-how-rules-actually-get-made.mdx`
- Passage: "The catch sits in plain sight: a joint resolution requires the President's signature, and presidents do not sign death warrants for their own agencies' rules."
- Why it under-teaches: The record that would make a reader ask why (one rule in twenty years, sixteen in 2017, three, then twenty-two) comes a paragraph after the explanation. The cold open gives seven figures before the one that matters, the ratio, which is left to a caption ("34-to-1"). The CRA section also stacks five images (lever, recall button, death warrant, detonation, "salted earth").
- What a veteran professor would do: Lead with the record and ask what those years share; then the signature. In the open keep 72 and 2,441, state the ratio, and send page counts to the figure. The lecture does both ("So why did it overturn exactly one rule in its first twenty years?").

**5. Lesson 3 promises three circuits and files a presidential lever under Congress** — rubric R7, R6 · impact Medium
- Where: `packs/the-administrative-state/lessons/03-the-accountability-debate.mdx`
- Passage: "The reform position's second front is **personnel**, and here 2025–26 supplied the live experiment."
- Why it under-teaches: The circuits announced are expertise, President, Congress; the sections run expertise, Constitution, Congress. Schedule Policy/Career is taught as the congressional reformers' front, though their tab objects that the rival camp "would hand the administrative state to the President". The table then gives each lever's circuit as an answer, and no check follows the 37 percent mark.
- What a veteran professor would do: Take the lecture's structure: the personnel experiment in its own section, then "Which circuit does each one load?" before the table's third column is shown. Add lesson 1's symmetry move: would you accept at-will service for those 8,000 staff under a president you oppose?

##### Listening version
- The lectures re-order; they do not re-voice. Lesson 1 opens on the garage, not the statistics ("Picture the ladder in your garage. There is a federal safety standard behind it."), drops the order numbers and asks before telling. Lesson 3 gives the personnel experiment its own section and makes the listener sort levers into circuits.
- `packs/the-administrative-state/lectures/02-the-constitutional-fight.md` has too many names for the ear: "Now file the cases. Schechter, Gundy and Consumers' Research are delegation cases. Chevron and Loper Bright are deference cases." That paragraph carries twelve case names, and the removal front runs through six cases with no question. Ask the *Cook* prediction there.

##### Assessment
- The strongest files in the pack. 02 q4 (the FCC and content moderation) draws a distractor from each neighbouring doctrine and says why each tempts; 03 q5's seed ends on "who, by name, will the voter be able to blame?"
- Two items in 02 test status, not reasoning: "After the Supreme Court's 2025–26 term, what is the status of Humphrey's Executor v. United States (1935)?" Replace one with the Fed or Tax Court variation.

##### Video
- `packs/the-administrative-state/videos/02-the-constitutional-fight.md` is the lesson's section list: Black Monday, a scene per front, the open question; eight cases in about two minutes. Its hand-off, "The lesson walks all three fronts case by case.", describes what the video has just done. One front with one case would teach more: the same morning's *Slaughter* and *Cook*, or the herring fishermen and "Chevron is overruled."

##### Rewrite candidate
- Where: `packs/the-administrative-state/lessons/02-the-constitutional-fight.mdx`
- Passage: "The Fed's question did not stay open long. In **Trump v. Cook**, decided the same morning by 5 to 4, the Court denied the government's application to lift the order keeping Federal Reserve Governor Lisa Cook in office, so she stays while her suit goes on. The President had tried to fire her "for cause" in August 2025, citing allegations of mortgage fraud. The narrow ground was the statute: a Governor removable only for cause is owed notice and some chance to respond first, and she had neither. But the Court also rejected the argument, pressed by Justice Thomas in dissent and not by the government, that the Governors' protection is unconstitutional, resting the Fed's independence on its descent from the First and Second Banks. Justice Kavanaugh, concurring, gave the upshot: the Fed "may continue as an independent agency after Slaughter." Justice Barrett, dissenting, named the puzzle the two decisions leave together: "How can history support both a categorical rule and a carveout?""
- The rewrite should: Put the question first: state the *Slaughter* rule, ask the reader to apply it to a Fed governor, then give *Cook* and let Barrett's sentence name the gap between prediction and result. Keep the two grounds as the two answers a reader might have reached; drop the vote count and the concurrence.

##### Other
- `lessons/03-the-accountability-debate.mdx` calls June 3, 2026 "eight days before this lesson's vantage point", yet reports decisions of June 29, 2026.

#### emergency-powers — Emergency Powers

level: scholar · reading level: 3 · contested: yes · lessons: 3

**Scores:** R1 4 · R2 4 · R3 4 · R4 4 · R5 5 · R6 4 · R7 4 · R8 4 · R9 3 · R10 4 · R11 3 · R12 5

##### Strong
- It reads its sources. `packs/emergency-powers/lessons/01-the-constitution-of-emergency.mdx`: "The whole fight lives in that sentence's grammar. First, the passive voice: *shall not be suspended* — by whom? The clause never says." Lesson 2 does the same to the Insurrection Act: "Read the verbs of discretion".
- One case is carried through the pack. Merryman opens lesson 1, returns in Hamdi ("Merryman against the July 4 message, restaged 143 years later.") and closes lesson 3 ("John Merryman could tell you what two o'clock in the morning sounds like.").
- `packs/emergency-powers/lessons/03-reform-and-the-permanent-emergency.mdx` is the best contested teaching in these three packs: one history read three ways ("All three readings are factually accurate. They disagree about which fact is load-bearing."), a wound for each school, and a Checkpoint asking "what single additional fact would most change your answer?"

##### Weak
**1. The deployment litigation is a docket sheet, and its one hinge is never tested** — rubric R2, R3, R9 · impact High
- Where: `packs/emergency-powers/lessons/02-the-statutory-emergency-state.mdx`
- Passage: "In Oregon, Judge Karin Immergut blocked the Portland deployment in October (the en banc Ninth Circuit vacating a panel stay that had briefly cleared it) and entered a permanent injunction after trial on November 7, 2025."
- Why it under-teaches: Two paragraphs carry ten dates, six named judges and three cities. Telling the three statutes apart is an objective, yet this is the one major section with no check, and the question that would teach it is left as an image: "The loaded statute is still on the shelf."
- What a veteran professor would do: Follow Chicago alone (Judge Perry, *Trump v. Illinois*, withdrawal) and give the other cities a sentence. Then vary one fact: the same streets, but the President invokes §252 ("Whenever the President considers") in place of §12406 ("unable with the regular forces"). Does the Court's reasoning still bite? Both texts are on the page.

**2. Youngstown is used on the learner's behalf** — rubric R1, R2, R6 · impact Medium
- Where: `packs/emergency-powers/lessons/02-the-statutory-emergency-state.mdx`
- Passage: "Now run the lesson's statutes through it. The IEEPA tariffs were defended as **category one** — express delegation, maximum power."
- Why it under-teaches: The reader's first use of the framework is watching the lesson use it. The steel seizure gets one sentence, and the fact that makes it category three appears only inside a Checkpoint answer: "Truman, too, acted after Congress had rejected seizure authority".
- What a veteran professor would do: Tell the seizure as a case: what Truman faced, what Congress had declined to give him. Then hand over the three actions already taught (the tariffs, the Guard deployments, Lincoln's 1861 suspension) and ask the reader to place each before the lesson does.

**3. The Chadha arithmetic is told, then asked; the page never sets four against forty-eight** — rubric R1, R6, R12 · impact Medium
- Where: `packs/emergency-powers/lessons/02-the-statutory-emergency-state.mdx`
- Passage: "Run the arithmetic. To end an emergency the President wants to keep, Congress must pass a termination resolution *and override a veto*: two-thirds of both chambers, against a President defending his own declaration."
- Why it under-teaches: The Checkpoint that follows asks "what is the realistic vote threshold?", which the reader has just been handed. And only the lecture returns the closing count to the opening one ("A committee found four forgotten emergencies, and Congress built a machine to end them.").
- What a veteran professor would do: Move the Checkpoint above "Run the arithmetic." Replace the later check with a transfer from the lesson's own record: Congress "voted twice in 2019" to end the border emergency; under the 1976 text, what would those votes have done? End the page on four and forty-eight.

**4. The open promises three positions, the tabs deliver another three, and one gets a verdict** — rubric R10, R7 · impact Medium
- Where: `packs/emergency-powers/lessons/03-reform-and-the-permanent-emergency.mdx`
- Passage: "a theory that classifies every inconvenient emergency as creeping totalitarianism has stopped discriminating, and a concept that explains everything explains nothing. Keep the critique as a lens, not a verdict."
- Why it under-teaches: The open names "the three positions this lesson must hold at full strength" as warning, design defect and accounting convention. The warning is then set down in the narrator's voice before "Three programs, at full strength" begins, and judicial engagement arrives unannounced. Lesson 1 ranks once too: Rossiter's account is "the most *descriptively* honest of the three".
- What a veteran professor would do: Make the open promise what the lesson delivers: three places the constraint might live, with Agamben as the challenge each must answer. Attribute the 2020 criticism to named critics (needs sourcing) and give his defenders the reply.

**5. The default flip is described twice and never run on the pack's own emergencies** — rubric R3 · impact Medium
- Where: `packs/emergency-powers/lessons/03-reform-and-the-permanent-emergency.mdx`
- Passage: "Where the post-1985 NEA requires two-thirds of both chambers to *stop* an emergency, ARTICLE ONE requires simple majorities to *continue* one — congressional inaction, the most reliable force in American politics, switches sides."
- Why it under-teaches: The mechanism is stated once, mid-tab, then asked back as a description in the lesson ("The ARTICLE ONE Act's central design move is best described as…") and again in the assessment.
- What a veteran professor would do: Run two emergencies from lesson 2 through it. The 2019 border emergency, which majorities voted to end: what happens at day 30? The 1979 Iran emergency, renewed by every president: does it ever lapse? The second answer is the flexibility school's objection, and the reader finds it.

**6. The one number that touches an ordinary business stays at national scale** — rubric R9, R11 · impact Low
- Where: `packs/emergency-powers/lessons/02-the-statutory-emergency-state.mdx`
- Passage: "the government's refund program opened in April 2026 to return on the order of $166 billion to more than 330,000 importers, with interest"
- Why it under-teaches: After 1861 the pack never shows what a declaration does to one firm or one person.
- What a veteran professor would do: Divide it: on the lesson's own figures, about half a million dollars an importer on average, and say in a sentence what the declaration did to one firm's invoices.

##### Listening version
- The best lectures of the three packs. Lesson 1's recall prompt turns memory into the argument: "You have heard this exact disagreement once already in this lecture. Where? Think back." Lesson 2 drops the docket and ends on four against forty-eight.
- `packs/emergency-powers/lectures/03-reform-and-the-permanent-emergency.md` reads the falsification table aloud as nine conditions with no pause ("For flexibility, watch whether compliance tracks political cost, or court orders.") before the 2029 case that makes them usable. Put the case first.

##### Assessment
- The free responses are excellent. 01 q5 changes Lincoln's key fact ("Congress is in session but deadlocked") and its seed presses it: "deadlock is not absence".
- Eight of twelve multiple-choice items ask what a case or an author held, and three re-skin the lesson's own checks. 01 q3 moves the Ohio saboteur to Texas ("Every civilian court in Texas is open."), 02 q4 turns refineries into mines, and 03 q1 repeats the QuickCheck stem ("The ARTICLE ONE Act's central mechanism is best described as…"). Change the fact that decides the case: a citizen with no tie to enemy forces; a seizure bill Congress never took up.

##### Video
- Lessons 1 and 2 have the best videos in these packs because they choose. `packs/emergency-powers/videos/01-the-constitution-of-emergency.md` stays with Merryman and one sentence, and says what it left out ("adds Quirin and Hamdi, and sets three theories of the exception against each other"). 02 stays with the broken recall.
- `videos/03-reform-and-the-permanent-emergency.md` is the three tabs, each with its "They point to 2025 and 2026", and drops the lesson's distinctive move: one history read three ways.

##### Rewrite candidate
- Where: `packs/emergency-powers/lessons/02-the-statutory-emergency-state.mdx`
- Passage: "Its verified course: in *Newsom v. Trump*, a Ninth Circuit panel held on June 19, 2025 that the §12406 determination is judicially *reviewable* — rejecting the government's unreviewability claim — but only deferentially, and that the Los Angeles federalization was likely lawful; en banc rehearing was denied October 22. After a bench trial, Judge Charles Breyer held on September 2, 2025 that troops in Los Angeles had been used for civilian law enforcement in violation of the Posse Comitatus Act, and enjoined such use across California — an injunction the Ninth Circuit administratively stayed pending appeal."
- The rewrite should: Replace this and the two Oregon and Illinois sentences that follow with one deployment told as a sequence a reader can hold (a governor objects, a judge blocks, the Supreme Court declines to rescue it, the troops leave), with one date and the order's one sentence. End on the varied case: what changes if the President invokes §252?

### Local government, parties and elections

#### city-councils — How City Councils Work

level: intro · reading level: 3 · contested: no · lessons: 2

**Scores:** R1 2 · R2 2 · R3 3 · R4 2 · R5 2 · R6 3 · R7 4 · R8 3 · R9 3 · R10 n/a · R11 5 · R12 3

##### Strong
- Lesson 2 teaches its one distinction (service request or policy request) with two checks of rising difficulty, and the second changes the case until the edge of the rule shows: "A stop sign sounds like a rule change, but in most cities traffic-control devices follow engineering standards and a department traffic study" (`packs/city-councils/lessons/02-how-to-engage.mdx`).
- The same lesson's candour is what a veteran would say aloud: "It is not a promise that showing up changes outcomes — the evidence is that *organized, early, persistent* showing up changes outcomes".
- The lesson 2 lecture is a real rewrite for the ear. The six-row table becomes "Specific. Personal. Steady.", and the close hands the opening scene back changed: "You know now that the card is the fourth step, not the first." (`packs/city-councils/lectures/02-how-to-engage.md`).

##### Weak
**1. Lesson 1's two best questions are asked one sentence after their answers** — rubric R1, R6 · impact High
- Where: `packs/city-councils/lessons/01-how-it-works.mdx`
- Passage: "council-manager cities trade that for administrative professionalism and lower-temperature politics, at the cost of an executive no voter can fire."
- Why it under-teaches: The Checkpoint that follows asks who the "bum" is in a council-manager city, and the reader has just been told. The same happens before the at-large check, where "they can let a bare citywide majority win every seat" comes before "why, mechanically?". The learner confirms and never guesses.
- What a veteran professor would do: Ask the snow-removal question straight after the two forms are described and before "The form shapes the politics", so that paragraph answers the reader's own guess. For elections, give the city of 100,000 first and let the reader do the sum (70 percent, seven times) before the sentence that states it.

**2. The at-large rule gets one confirming case and is never varied** — rubric R3 · impact High
- Where: `packs/city-councils/lessons/01-how-it-works.mdx`
- Passage: "Districting converts geographic concentration into representation: the three neighborhoods anchor two or three districts where Latino voters are the majority and can elect their preferred candidates."
- Why it under-teaches: The word doing the work is "concentration", and nothing makes the reader find that out. They can leave believing that districts help minorities as such, which is the wrong rule.
- What a veteran professor would do: Keep the same city and change one fact: the 30 percent now live evenly across all seven districts. Ask again. Thirty percent of every district is still no seats, and now the reader knows what the rule turns on.

**3. Portland opens the lesson and is never used again** — rubric R2, R12 · impact Medium
- Where: `packs/city-councils/lessons/01-how-it-works.mdx`
- Passage: "rebooted itself with a 12-member council elected from four districts, a citywide mayor, and a professional city administrator"
- Why it under-teaches: Portland touches every section (state permission, form, election method) and is spent as a hook. Later ideas each get a fresh list of city names, and the closing section does not return to it, though the lecture does.
- What a veteran professor would do: Carry it. After Dillon: who could have stopped Portland? After the forms: an elected mayor with a professional administrator, so which box is that by the lesson's own test? (Needs a sourced line on who hires and fires the administrator.) After elections: three members a district is neither at-large nor single-member. Close on Portland.

**4. One sentence carries five percentages from two surveys that seem to contradict each other** — rubric R9 · impact Medium
- Where: `packs/city-councils/lessons/01-how-it-works.mdx`
- Passage: "the National League of Cities and ICMA report it grew from 48 percent of surveyed municipalities in 1996 to 55 percent by 2006, and ICMA's 2018 survey found council-manager (40 percent) edging mayor-council (38 percent) across all responding municipalities"
- Why it under-teaches: A reader sees 55 percent become 40 and cannot tell whether the form grew or shrank. The figures are given, not read.
- What a veteran professor would do: One number on one base (about four in ten, level with mayor-council), and either say in a clause why the earlier series counts differently or cut it.

**5. Preemption is the lesson's payoff, and its "textbook case" gets a clause** — rubric R2 · impact Medium
- Where: `packs/city-councils/lessons/01-how-it-works.mdx`
- Passage: "Alabama's 2016 nullification of Birmingham's $10.10 minimum wage, passed days after the city acted, is the textbook case."
- Why it under-teaches: This is where "creatures of the state" should stop being doctrine. Five preempted subjects and a Texas docket share the paragraph, so no one case is deep enough to reason from.
- What a veteran professor would do: Tell Birmingham in order (the city votes, days later the legislature acts), then ask which idea from the first section made that lawful and whether home rule would have saved the ordinance. Keep Texas as the escalation.

##### Listening version
- Lesson 2's lecture is the best file in the pack. Its recall prompt asks for the idea back on a harder case: "Bring that line back, because here is a harder case."
- Lesson 1's lecture keeps the tell-then-ask order: "The cost is an executive no voter can fire." comes just before "Who is the bum? Take a moment." It does close on Portland, which the page does not: "Then its voters picked up the menu, and ordered again."

##### Assessment
- Transfer is real: a stadium deal in place of snow removal, a dead tree against a cost-sharing program, and a free response that asks for "the strongest argument you can that moving them to even-year Novembers would NOT obviously improve representation".
- In all eight multiple-choice questions the right answer is the longest option (34 words against 11 to 13 in lesson 1's q4). That q4 is recall, with distractors nobody believes: "New England town meetings were abolished nationally in the twentieth century."
- Lesson 1's q3 is the lesson's own at-large Checkpoint with 30 percent changed to 35; use it for the even-spread variation. Both socratic seeds are answer keys of about 150 words, not an opening move for the coach.

##### Video
- Lesson 2's video is one idea with one example, and it has a plainer line than the lesson does: "A broken thing goes to the department. A broken rule goes to the council."
- Lesson 1's video carries two ideas (who can fire the executive, and the state's leash). It asks the snow-removal question before the answer, with a pause, which is the order the lesson should copy.

##### Rewrite candidate
- Where: `packs/city-councils/lessons/01-how-it-works.mdx`
- Passage: "Council members are elected three ways: **at-large** (every voter votes for every seat), **by district/ward** (the city is mapped into single-member districts), or **hybrid**. The choice looks procedural and is anything but. At-large systems — another Progressive reform, meant to make members serve "the whole city" — systematically advantage candidates with citywide name recognition and money, and they can let a bare citywide majority win every seat, shutting geographically concentrated minority communities out entirely. That arithmetic made at-large elections a central target of voting-rights litigation."
- The rewrite should: Start with the invented city of 100,000 and ask who wins the seven seats before any term is named. Let the reader work out the sweep, then name at-large and district, then spread the 30 percent evenly and ask again. Bring in the California figures that follow (36 cities, then 229) last, as what happened when that arithmetic met a statute.

##### Other
- Every named preemption case is a conservative state overriding a progressive city; "(and occasionally vice versa)" has no example, against the house rule on pairing examples.

#### school-boards — How School Boards Work

level: intro · reading level: 3 · contested: no · lessons: 2

**Scores:** R1 2 · R2 3 · R3 4 · R4 3 · R5 2 · R6 4 · R7 4 · R8 3 · R9 3 · R10 n/a · R11 5 · R12 4

##### Strong
- Lesson 2's checks change one fact and make the reader do arithmetic. The recall check gives four numbers and lets the learner find the point: "The recall's signature requirement is more than four times what it took to *win* the seat" (`packs/school-boards/lessons/02-how-to-engage.mdx`). The closed-session check reverses who wants secrecy and lands on "The law's line is topics, not comfort."
- Lesson 1's two-promises Checkpoint turns the governance chart into a tool for the next ballot: "Evaluating board candidates starts with sorting their promises into the right layer of the cake" (`packs/school-boards/lessons/01-how-it-works.mdx`).
- Lesson 1 gathers itself into one sentence a learner could repeat: "13,318 special-purpose governments, a state sovereign above them, a federal funder beside them, a hired executive below them, and an electorate of single digits choosing the whole thing".

##### Weak
**1. Boston's 79 percent is the lesson's best puzzle, and it is spent as an aside in section four** — rubric R1 · impact High
- Where: `packs/school-boards/lessons/01-how-it-works.mdx`
- Passage: "Boston's committee has been appointed since 1992 — and stayed appointed even after 79 percent of voters backed a return to elections in a 2021 advisory question, because the change requires state legislation that has not come."
- Why it under-teaches: The central idea (the state is sovereign and the board holds lent power) is delivered two sections earlier as doctrine. The fact that would make a learner feel it arrives later, in service of a different point.
- What a veteran professor would do: Put Boston before the layer-cake section as a question: 79 percent of a city voted to elect its school committee and it is still appointed, so who can say no to them? Let the reader guess (the mayor, a court), then teach the state layer. Chicago's "state-mandated transition" is the same fact from the other side, and the closing section can return to it.

**2. The money paragraph carries twelve numbers in three sentences** — rubric R9 · impact Medium
- Where: `packs/school-boards/lessons/01-how-it-works.mdx`
- Passage: "public K-12 took in **$981.8 billion**, of which states supplied about 45 percent, local sources about 42 percent — overwhelmingly the property tax — and the federal government 12.9 percent."
- Why it under-teaches: The next two sentences add a correction to the federal share, a relief total, a per-pupil figure and a two-state range. Nobody can hold all of that at once. The one idea (states and local taxes carry the schools) is buried.
- What a veteran professor would do: Hold one unit, the dollar: 45 cents state, 42 local, 13 federal, and 8 in an ordinary year. Keep $16,560 per pupil as the second unit and scale it once to a classroom (25 pupils is about $414,000, as a labeled illustration). Leave the rest to the figure.

**3. The "layer cake" is carried through the lesson and never said to break** — rubric R8 · impact Medium
- Where: `packs/school-boards/lessons/01-how-it-works.mdx`
- Passage: "the side that understands the layer cake tends to win the litigation even when it loses the shouting match"
- Why it under-teaches: A cake's layers do not reach into each other. The lesson's own figure shows that these do ("Each stream arrives with different strings"), and the hard cases are the ones where layers overlap.
- What a veteran professor would do: One sentence after the money figure on where the picture stops fitting: three layers pour into the one budget the board adopts, each with strings. Then give the reader one promise that sits on two layers to sort.

**4. The board's "characteristic failure mode" is a research summary with no case** — rubric R2 · impact Medium
- Where: `packs/school-boards/lessons/01-how-it-works.mdx`
- Passage: "effective boards focus on goals, policy, and oversight, while troubled ones micromanage operations — individual personnel cases, building-level decisions, vendor grudges — until no one can say who is accountable for results"
- Why it under-teaches: The learner will recognise the word "micromanage" and still not be able to spot it at a meeting, or say why it damages accountability.
- What a veteran professor would do: Move the assessment's own scenario into the lesson, before the rule: "A new board member starts calling principals directly to overrule classroom assignments and demands a say in hiring a middle-school librarian." Ask who parents should now blame if that school's results fall. Then name the division of labor, and vary it: the same member brings the same worry as a policy proposal at a public meeting.

**5. The lesson about reading the packet never puts a packet in front of the reader** — rubric R5, R2 · impact Medium
- Where: `packs/school-boards/lessons/02-how-to-engage.mdx`
- Passage: "The agenda packet runs dozens or hundreds of pages: staff reports, budget transfers, the superintendent's recommendations, contracts to ratify, policies up for first reading."
- Why it under-teaches: The document is described and never read. The lesson then moves through four unrelated hypotheticals (a budget, a cell-phone ban, an algebra class, a recall), so the closure in the cold open is never followed to its end.
- What a veteran professor would do: After the cold open, print a six-line invented agenda and ask which line is the school closure and how many meetings remain before it is final. Carry that one closure through the calendar, the right door and the ballot. Closed session then gets its variation from the lesson's own list: the vote to close a school stays public, and the sale of the building is among the "real-estate deals" a board may take behind doors.

##### Listening version
- Lesson 1's lecture closes better than its page. It returns to Chicago with the lesson's own number: "That city went 187 years without electing a single school board member." Lesson 2's starts in the packed boardroom and rewinds, a better order than the page's.
- Lesson 2's recall prompt asks for the idea applied, not repeated: "Suppose your issue is money, and the board adopts its budget in June. When was your moment?"
- Lesson 1's cold open is too dense for the ear: "The new board, seated in January 2025, had 21 members, and it was a hybrid: ten elected, alongside eleven the mayor still appointed." Two more dates follow in the next two sentences, and the point needs none of them.

##### Assessment
- Lesson 1's q1 extends the lesson's check with a third promise on the federal layer, which is honest transfer. Lesson 2's free response asks for a twelve-month plan with each step justified.
- Two questions are recall with distractors nobody would choose, for example "Because public commenters are required to cite page numbers." (lesson 2, q3). Lesson 2's q1 re-asks the lesson's closed-session Checkpoint with a library policy in place of the phone ban.
- The right answer is the longest option in all eight multiple-choice questions (49 words against 10 to 18 in lesson 1's q4). The seeds are answer keys, and lesson 1's brings in "Olson's logic", which the lesson never taught.

##### Video
- Both videos are the lesson in miniature. Lesson 1's has the layers, the one employee and turnout in successive scenes; "A school board employs exactly one person: the superintendent." opens a second idea in the third scene.
- The idea worth two minutes is already the key line of the second scene: "Sort each promise into its layer before you judge the candidate." Stay on the two candidates and hand the rest to the lesson.

##### Rewrite candidate
- Where: `packs/school-boards/lessons/01-how-it-works.mdx`
- Passage: "Here is the constitutional architecture, and it will feel familiar if you've worked through the city-councils pack — local control is real but delegated, leashed, and revocable. Education appears nowhere in the U.S. Constitution; under the Tenth Amendment's logic, every state constitution instead obligates the *state* to provide free public education. The state legislature is therefore the sovereign of K-12: it sets academic standards, graduation requirements, teacher certification, compulsory-attendance ages, testing regimes, and the funding formula — and it can redraw, merge, or take over districts."
- The rewrite should: Open with Boston's 79 percent as a question and let the reader guess who blocked it. Derive "power the state lent it" from Boston and Chicago, both already in the lesson, and only then list what the state sets. It should stand without the city-councils pack.

##### Other
- "it will feel familiar if you've worked through the city-councils pack" and "the same grammar as Dillon's Rule" lean on another pack; Dillon's Rule is not defined here.
- The claim that unions "long enjoyed outsized influence" is given through Anzia and Moe only. The pack is not marked contested, but that claim is, and no reply is stated.

#### political-parties — Political Parties

level: intro · reading level: 3 · contested: yes · lessons: 3

**Scores:** R1 3 · R2 3 · R3 3 · R4 2 · R5 3 · R6 4 · R7 4 · R8 3 · R9 3 · R10 4 · R11 3 · R12 4

##### Strong
- Lesson 2 puts to each camp the case that hurts it most, in parallel form: "Anti-party reformers must explain why the weakest-party era in American history coincided with the angriest politics, not the calmest." Its last Checkpoint runs one invented initiative past all three camps and sets the bar: "If you can reproduce all three reactions unprompted, you understand this lesson." (`packs/political-parties/lessons/02-the-strongest-cases.mdx`)
- Lesson 3 has a skeleton and a refrain: "All three camps call themselves reformers. The label tells you nothing; the bet tells you everything." It also reads a holding for what it leaves out: "it permitted fusion bans under the *federal* Constitution; it did not require them, and it left state constitutions open" (`packs/political-parties/lessons/03-the-reform-landscape.mdx`).
- Lesson 1 lets the text overturn an assumption in one line: "The only "Party" in the text is a litigant" (`packs/political-parties/lessons/01-what-parties-actually-are.mdx`).

##### Weak
**1. "Why exactly two", the question in the pack's own summary, is answered by naming a law before the learner has used it** — rubric R4, R3, R1 · impact High
- Where: `packs/political-parties/lessons/01-what-parties-actually-are.mdx`
- Passage: "The *mechanical effect*: in a [[term:plurality]], winner-take-all district, a party winning 15 percent everywhere wins nothing anywhere; dispersed support converts to zero seats."
- Why it under-teaches: The law, its author and both effects are named in one paragraph, with a single clause of example. Neither this section nor the next has a check with an answer. A learner can recite "Duverger" and still not predict what a third party should expect.
- What a veteran professor would do: Use an invented country of 100 districts with three parties at 43, 42 and 15 in every one, and ask how many seats the third wins. Then ask the reader: you prefer the 15 percent party and the other two are a point apart, so what do you do? Their answer is the psychological effect; name both effects afterward. Then pack the 15 percent into fifteen districts, which shows what "dispersed" was doing. Lesson 3 needs the same treatment: "a bloc of roughly 17 percent elects a member" arrives without its arithmetic and is never tried on a three-member district, though the bill allows "districts of three to five members".

**2. The pack's one result that breaks a forecast is reported, not predicted** — rubric R1 · impact High
- Where: `packs/political-parties/lessons/03-the-reform-landscape.mdx`
- Passage: "Using the states as a laboratory — some restrict party money severely, some barely at all — they found that legislatures in party-restricting states are *more* polarized, not less."
- Why it under-teaches: Most readers would guess the opposite, and that wrong guess is the teaching. The QuickCheck comes after the finding and asks the learner to predict what they have just been told.
- What a veteran professor would do: Before the finding, pose it: two groups of states, one clamping down on party money and one barely limiting it, so which has the more polarized legislatures? Commit. Then give the finding, the mechanism the authors offer, and the defenders' circumvention reply at the length the lesson already gives it.

**3. The third camp reframes the other two and they never answer; two narrator lines lean; there is no symmetry test** — rubric R10 · impact Medium
- Where: `packs/political-parties/lessons/02-the-strongest-cases.mdx`
- Passage: "the public's verdict is in: a record 45 percent of American adults now refuse to identify with either one"
- Why it under-teaches: That is the anti-party reading of the number in the narrator's voice, and the third tab later contradicts it ("Most "independents" lean, and leaners vote like loyalists."). The third tab also opens by correcting the other two ("The third camp says the first two are arguing about the wrong dial.") and no one replies. In lesson 3, "Squeeze the accountable channel, leave the unaccountable one open, and the result was Lesson 1's chart" states one camp's causal story before attributing it.
- What a veteran professor would do: Turn the "verdict" into a question for each camp (the lesson supplies two readings of the 45 percent and needs a sourced third), and give the first two camps a reply inside "Where the cases collide". Add a symmetry test from lesson 3's own facts: both 2016 fights are there (the superdelegates' "*potential*", and an RNC with "even *less* discretion to stop a nominee its leadership opposes"), so ask for a gatekeeping rule the reader would accept in both.

**4. Federalist 10 is quoted in five fragments and never read** — rubric R5 · impact Medium
- Where: `packs/political-parties/lessons/01-what-parties-actually-are.mdx`
- Passage: "The Constitution chose the second: "Extend the sphere, and you take in a greater variety of parties and interests," so that no single passion could assemble a durable national majority."
- Why it under-teaches: Each fragment is paraphrased at once, so the reader never has to work on Madison's sentence. The word that matters goes unremarked: Madison writes "parties" one paragraph after "Search the Constitution for political parties and you find nothing."
- What a veteran professor would do: Put that one sentence in front of the reader and ask what Madison expects a large republic to do to parties: fewer, or more? More and smaller, so that none is a majority. Then ask what the politicians of the 1790s built instead. That question is the hinge to Aldrich, and only the text can answer it.

**5. Seven party systems pass in a seven-entry timeline, each read backward from its outcome** — rubric R2 · impact Medium
- Where: `packs/political-parties/lessons/01-what-parties-actually-are.mdx`
- Passage: "The Whigs shatter over slavery; the new antislavery Republican Party wins the presidency on its second try with Lincoln in 1860."
- Why it under-teaches: A learner gets dates to recognise and no sense of what makes a coalition break. The 1850s is also the one case that tests the previous section (the number of major parties held while one was replaced), and the lesson does not connect them.
- What a veteran professor would do: Keep the timeline as reference and carry one hinge far enough to reason from (needs a sourced case beyond what the lesson holds). Join the sections with one question: Duverger predicts two, but does he say which two? The lesson's line "The two-party *system* is permanent; the two *coalitions* are not." is the answer the reader should reach.

##### Listening version
- Lesson 2's lecture is a model for contested ground. Every camp gets the same five questions: "who holds it, what it protects, what it argues, what it points to, and what it concedes". It also returns to 1950 at the close, which the page does not.
- Lesson 1's lecture spends its long pause on the easier question and gives the hinge none: "Now the harder question. Why did a design against parties fail so fast?" is followed at once by "Hold on to the answer the political scientist John Aldrich gives, because it organizes everything that follows."
- The six party systems, some fifteen names and dates, pass in well under two minutes of lesson 1's lecture, which then closes well on the Senate reading the Farewell Address.

##### Assessment
- Lesson 2's is the strongest. Its q2 builds the distractors from the other camps' evidence and says which camp each belongs to, and the free response asks "Could all three camps — responsible-party advocates, anti-party reformers, and the weak-parties / strong-partisanship diagnosticians — be substantially right at the same time?"
- Lesson 1's q1 and q4 are recall, with distractors that are not real confusions: "It mentions parties only to prohibit them, a ban that lapsed after the election of 1796."
- No question varies the Duverger or five-member-district arithmetic. No free response asks the learner to put the hardest case to the camp they chose. The right answer is the longest option in 11 of 12 questions.

##### Video
- Lesson 3's video is the model in this group: one idea ("The label tells you nothing. The bet tells you everything."), two worked examples, and a point for each side's prediction.
- Lesson 1's video walks the lesson in order (the Constitution, three faces, money) and defers the pack's own question to its last sentence: "The lesson also explains why there are exactly two, and walks through six party systems, with a disputed seventh."

##### Rewrite candidate
- Where: `packs/political-parties/lessons/01-what-parties-actually-are.mdx`
- Passage: "Most democracies have parties. Almost none have had the same two parties dominating every level of office since 1856. The classic explanation is **Duverger's law**, after the French political scientist Maurice Duverger, who observed that "the simple-majority single-ballot system favours the two-party system" — about as close, he ventured, as political science gets to a true sociological law. Two engines drive it. The *mechanical effect*: in a [[term:plurality]], winner-take-all district, a party winning 15 percent everywhere wins nothing anywhere; dispersed support converts to zero seats. The *psychological effect*: voters see that coming and desert third candidates in advance, voting for the lesser evil that can actually win — and donors and ambitious politicians make the same calculation, emptying third parties of talent before any ballots are cast."
- The rewrite should: Keep the first two sentences as the puzzle and ask the reader to guess the cause. Run the invented three-party country, let the reader's own tactical vote stand as the second effect, and vary the geography once. Name Duverger and the two effects last, with his sentence as the summary of what the reader has just done.

##### Other
- Both examples of a captured nomination are the Republican contest of 2016 (two tabs in lesson 2, and "a fact 2016 demonstrated vividly" in lesson 3). The house rule asks for a pair.
- Lessons 1 and 3 list three perspectives in frontmatter and have no PerspectiveTabs. In lesson 1 the camps appear only in the last paragraph.

#### primaries-and-caucuses — Primaries & Caucuses

level: intermediate · reading level: 3 · contested: yes · lessons: 3

**Scores:** R1 3 · R2 3 · R3 4 · R4 2 · R5 2 · R6 4 · R7 4 · R8 2 · R9 3 · R10 4 · R11 3 · R12 3

##### Strong
- The best check in the four packs: "The same fact — 28.5 percent of eligible voters participated in the 2016 primaries — appears in the defender's brief AND the reformer's brief. Construct both sentences." It comes before the reformer's case, converts the rate to "three in ten" and "seven in ten", and ends on "Most primary-reform arguments turn on exactly this choice of denominator." (`packs/primaries-and-caucuses/lessons/02-the-strongest-cases.mdx`)
- Lesson 2 splits facts from values in the open. Every case ends with "What would change this position", and the sorting table ends on "the *facts* of the system are mostly settled; the *weights* are not".
- Lesson 1's case-law check differs from its premise by one fact and names what the rule turns on: "The constitutional line is not how open the voting is — it's whether the state is commandeering the party's **nomination**." (`packs/primaries-and-caucuses/lessons/01-how-it-works.mdx`). Lesson 3 tests a columnist's claim both ways, asking for "the two strongest data points for that claim and the two strongest against it".

##### Weak
**1. The seven kinds of primary arrive as a reference table and a news digest; no voter is carried through them** — rubric R4, R9, R11 · impact High
- Where: `packs/primaries-and-caucuses/lessons/01-how-it-works.mdx`
- Passage: "The legislature then cancelled them outright: Act 7 put the 2026 House races back on the old all-candidate ballot, with an open primary on November 3 and runoffs on December 12, so the offices the reform was built around ran under the system it replaced."
- Why it under-teaches: The reader is trying to hold seven new categories when this arrives. Then "The stakes of the taxonomy are straightforward." tells what the reader could have worked out. The lecture drops Louisiana, loses nothing, and has the sentence the page lacks: "You do not need to memorize all seven. You need the direction they run in: from closed, to open, to systems that leave the party primary behind."
- What a veteran professor would do: Ask first which kind the reader's own state is. Hold one voter constant, a registered independent in a lopsided district, and walk her down the table: locked out, admitted if the party chooses, free to pick one, and at top-two there is no party primary to be locked out of. Give the direction sentence. Keep Louisiana to one line here, since its full story is already a row in lesson 3's scoreboard.

**2. 2016 is promised as "the test case each must explain", and the third camp never explains it** — rubric R2, R10 · impact High
- Where: `packs/primaries-and-caucuses/lessons/02-the-strongest-cases.mdx`
- Passage: "Keep that arc in mind as you read what follows, because every position below is, in part, a theory of *who should decide* — and 2016 is the test case each must explain."
- Why it under-teaches: The defender answers it, the reformer touches it, and the ranked-choice case does not mention it. The lecture makes the gap audible: "Then there is 2016. For this position, the presidential calendar is a sideshow." The cases never meet on one event, and the closing section does not return to it.
- What a veteran professor would do: Give each camp a paragraph on 2016 in the same slot. Lesson 1 already holds the advocate's material: "a front-runner can convert 40-percent wins into 100-percent delegate hauls, which is how Trump outran a divided field's combined vote share in 2016". Then use the pack's other 2016 story as a symmetry test ("after Sanders supporters objected that party officials had publicly committed to Clinton before anyone voted"): ask for a rule on party influence the reader would accept in both contests.

**3. Caucus realignment is given as a rule with three thresholds and no room to count** — rubric R2, R3 · impact Medium
- Where: `packs/primaries-and-caucuses/lessons/01-how-it-works.mdx`
- Passage: "Any candidate group below a **viability threshold** (15 percent of the room in most precincts; 25 percent where only two delegates are at stake; one-sixth where there are three) is declared non-viable, and its members get one chance to **realign**: join a viable group, combine with another non-viable group to reach 15 percent, or go home."
- Why it under-teaches: This is what makes a caucus different in kind, because second choices count, and the reader never watches it happen. The assessment has the room the lesson lacks ("Adams 45%, Brown 30%, Castillo 12%, Drake 8%").
- What a veteran professor would do: Run one invented precinct of 100 before any term: who is standing in a group too small to count, and what can they do? Then vary it, so the 12 and the 8 join and a third group becomes viable. Name viability and realignment afterward. Say that this is ranking done on foot, which is the bridge to the ranked ballots of lessons 2 and 3.

**4. Lesson 3 promises to score the three positions and then drops them** — rubric R7, R10 · impact Medium
- Where: `packs/primaries-and-caucuses/lessons/03-the-reform-debate.mdx`
- Passage: "Bring the three positions from Lesson 2 with you; every entry below is one of them winning or losing a round."
- Why it under-teaches: The fourteen-row table has no column for whose round it was, and the three readings after it do not name a camp. The learner is left with a chronicle. The lecture adds a closing section that places each position in one line; the page has nothing like it.
- What a veteran professor would do: After the table, take two rows (Alaska's 743 votes, Nevada's second vote) and the DNC's 2024 reordering from the section before, and ask whose win or loss each was. Then ask which camp has no rows at all. The lesson's own answer, "The boldest reform family is also the most dormant.", is the finding.

**5. The pack ends on a route and a slug** — rubric R12 · impact Medium
- Where: `packs/primaries-and-caucuses/lessons/03-the-reform-debate.mdx`
- Passage: "A useful next step: declare a position at `/me/positions/new` with `slug: primary-system`, then run a steel-man drill against the perspective you find least persuasive."
- Why it under-teaches: The last thing a learner reads in a three-lesson course is logistics. Juneau and its 743 votes, the pack's best image, do not come back. Lesson 1's page also closes without New Hampshire.
- What a veteran professor would do: End on the three-part position the previous paragraph sets out and one line back in Juneau, as the lecture does. Move the app pointer into a callout above the close.

##### Listening version
- All three lectures are rethought for the ear and all three return to their opening scene. Lesson 1's ends: "Two sovereigns. You know now where one ends, and where the other begins." Lesson 2 has a real recall prompt on the 28.5 percent and carries learning against herding out as the open question.
- Lesson 1 asks for the best case for the least convincing position after each has had only one line ("So take the one you find least convincing"). The listener has not yet heard the cases.
- Lesson 3 mixes two images in consecutive sentences: "Let's test the doors. A bill in Congress would require every state to elect its U.S. House members by ranked-choice voting. Which lever is being pulled?"

##### Assessment
- Lesson 1's is the best of the ten. It has the worked caucus room, a 14.9 percent candidate ("a cliff, not a slope"), and explanations that name the temptation: "Choice (c) is the classic confusion".
- Lesson 2's q4 carries the evidence discipline to an invented 2030 state, and its free response carries the denominator move to a new number.
- Lesson 3's is recall. "Which statement accurately summarizes the 2020–2026 reform scoreboard?" has distractors such as "Ranked-choice voting has spread without resistance; no state has banned it.", and the free response asks for the three fights the closing section lists. A new claim to test for and against, as the lesson's own Checkpoint does, would be the transfer question.

##### Video
- Lesson 1's video reorders well. It opens on New Hampshire and reaches "A nomination is run by two sovereigns at once." by the second scene. Then it compresses caucus mechanics, delegate math and the calendar into three more scenes.
- Lesson 2's video gives each camp the same verbs and a key line, but after opening on "Every position here is, in part, a theory of who should decide." only the defender's scene mentions 2016. Lesson 3's video is the lesson in four scenes.

##### Rewrite candidate
- Where: `packs/primaries-and-caucuses/lessons/01-how-it-works.mdx`
- Passage: "The stakes of the taxonomy are straightforward. Closed systems maximize the party's control over its own label and exclude the unaffiliated — now the largest bloc in the country, at a record 45 percent of adults in Gallup's 2025 averages. Open systems enfranchise independents at the price of **crossover voting** — including organized raiding of the other party's primary, much discussed and rarely decisive in the research. Top-two and top-four systems abolish the party primary as such: the first round is just a winnowing election, which is why two Democrats or two Republicans can face each other in November in a lopsided district."
- The rewrite should: Follow one independent voter in a lopsided district through three of the systems, asking each time whether she votes in the round that decides and what the party gave up to let her. Name crossover voting after the reader has seen it happen. End by asking which system the reader lives under.

##### Other
- Lesson 2's title, "The strongest case for and against", names two sides for a lesson with three positions.
- Lesson 3 says "Every proposal in this debate moves through one of three doors" under the heading "The three levers", and its checks then ask for "the two doors". No hard idea in the pack has a plain analogy with a stated limit.
- Lesson 3's closing mixes a forecast with its outcome in one sentence ("as of mid-2026, the forecast was more bans, more initiative fights, and a third Alaska vote that November, which the system went on to survive"), so a learner cannot tell when "now" is.

#### electoral-college — The Electoral College

level: intermediate · reading level: 3 · contested: yes · lessons: 4

**Scores:** R1 3 · R2 3 · R3 3 · R4 4 · R5 4 · R6 4 · R7 4 · R8 3 · R9 3 · R10 4 · R11 4 · R12 4

##### Strong
- **One distinction organises four lessons (R7).** `packs/electoral-college/lessons/01-how-it-works.mdx` keeps separating constitutional text from what states added ("Here is the structural point: none of this is in the Constitution."), and Lesson 2's first check reuses it: "Keeping the constitutional skeleton and the state-law muscle separate is the first discipline of this debate."
- **Every camp gets its hardest problem and its own falsifier (R10).** `packs/electoral-college/lessons/02-the-strongest-cases.mdx` splits values from evidence first ("No data settles that."), tabulates "Its hardest problem", and ends each case on "What evidence would change this position?"
- **History told forward, with candour (R2, R11).** `packs/electoral-college/lessons/03-how-its-played-out.mdx`: "Everyone expected the fifth justice to be David Davis, a genuine independent." And of its own list: "1824 is the founding entry of the inversion list, and the entry that needs an asterisk."
- **One place where the learner acts before being told (R1).** `packs/electoral-college/lessons/04-the-reform-debate.mdx`: "Feel the battleground problem for yourself before reading the legal fight."

##### Weak
**1. Lesson 3's organising idea arrives at the end, and is then drilled by re-pairing the table's own cells** — rubric R7 (and R1) · impact High
- Where: `packs/electoral-college/lessons/03-how-its-played-out.mdx`
- Passage: "Lay the five inversions side by side and the pattern is visible: they are not five instances of one failure but three different mechanisms misfiring."
- Why it under-teaches: This sits about three-quarters of the way through. The reader has been walked through nine elections without knowing what to sort them by, and the consolidation ("Before reading on, make sure the five-row table is actually yours") is a MatchUp that restates the table's last column.
- What a veteran professor would do: After the 1877 cold open, ask outright: five times the popular-vote loser won; is that one flaw five times? Name the three things to watch for (the arithmetic, the House fallback, a fight over which votes count) and have the reader classify each election as it arrives. Replace the MatchUp with cases the lesson holds but has not sorted: the 2020 flip ("Flip the three states Biden carried by a combined 42,918 votes and the count is 269–269") and Ohio 2004.

**2. The best questions are asked after their answers; the lectures already ask first** — rubric R1/R6 · impact Medium
- Where: `packs/electoral-college/lessons/03-how-its-played-out.mdx` (same pattern in `packs/electoral-college/lessons/01-how-it-works.mdx`)
- Passage: "Here is the crucial point: this was *not* a 12th Amendment contingent election. The contingent procedure triggers when no candidate wins a majority of appointed electors."
- Why it under-teaches: The Checkpoint a paragraph later asks "Why didn't the House just choose the 1876 winner one-state-one-vote, the way it had in 1824?", which the reader answers by looking up. In Lesson 1 the delegation-count scenario follows a callout that has already said "it's which party controls more *state delegations*". None of the pack's 12 checks asks for a prediction before the telling.
- What a veteran professor would do: Use the order `packs/electoral-college/lectures/03-how-its-played-out.md` already has: the certificates conflict, the Constitution is silent, then the question, then the trigger. Open the Bush v. Gore section with the friend's sentence ("The Supreme Court ruled 5–4 that Bush won Florida.") and promise two errors in it. For Lesson 1, see the rewrite candidate.

**3. The reformer is the only camp not put to its hardest case in its own section, and no one is asked a symmetry question** — rubric R10 · impact Medium
- Where: `packs/electoral-college/lessons/02-the-strongest-cases.mdx`
- Passage: "(Lesson 4 supplies one such tension: civil-rights organizations helped sink the 1979 direct-election amendment, reasoning that pivotal blocs in big winner-take-all states would lose leverage in a national pool.)"
- Why it under-teaches: The defender is made to "concede the campaign-attention data is uncomfortable" and the preservationist to concede "a live empirical question"; the reformer's hardest case is a parenthesis, and the fifty-Floridas objection is never answered. The reader's own rule is never tested on a case that cuts the other way.
- What a veteran professor would do: Give the reformer in the body what the lecture gives it ("And the cause carries a tension in its own history."), and a reply to fifty Floridas (needs a sourced reply; the pack has none). Then one check built from Lesson 3's fact that "John Kerry would have taken the presidency while George W. Bush won the popular vote by three million": does your frame give the same verdict on that outcome as on 2016?

**4. In the exemplar lesson, the 2022 act is a four-bullet briefing with no case and no check** — rubric R2/R3 · impact Medium
- Where: `packs/electoral-college/lessons/01-how-it-works.mdx`
- Passage: "- **Objections got harder.** Sustaining a floor objection in the joint session now requires one-fifth of each chamber to even be heard (previously: one representative plus one senator), and grounds are narrowed."
- Why it under-teaches: The reader can recognise "one-fifth" but cannot say what any of the four changes would have done to a real count.
- What a veteran professor would do: Replay two counts the pack already tells. 1876, when "rival state authorities mailed Congress *competing certificates*": which certificate must Congress accept now, and who decides? January 6, 2021, when objections came in under the "one-plus-one threshold": would they be heard today? The four fixes become the answers.

**5. Figures arrive a dozen to a paragraph** — rubric R9 · impact Medium
- Where: `packs/electoral-college/lessons/03-how-its-played-out.mdx`
- Passage: "The decisive margins: Michigan by 10,704 votes, Pennsylvania by 44,292, Wisconsin by 22,748 — 77,744 votes across three states, out of more than 136 million ballots, outweighing a national margin 37 times larger."
- Why it under-teaches: Its paragraph carries 14 numerals and the next 15; the figure that teaches (37 times) comes last.
- What a veteran professor would do: Keep one count and one ratio, as the lecture does ("fewer than 78,000 votes", then "a national margin 37 times larger"), and move the state margins into the five-row table. Same for the 2020 paragraph and Lesson 4's compact-status paragraph.

##### Listening version
All four are rethought for the ear. Lecture 1 plants a phrase ("Keep that phrase in your ear.") and collects on it at *Chiafalo* ("Justice Kagan's reasoning ran through the phrase I asked you to keep."), and plants a recall ("I will ask you for them later."). Lecture 3 moves the 1876 question ahead of its answer and rounds every figure. Each returns to its opening scene and asks once for the best case for the less convincing side. One weak stretch: Lecture 1's section on the count speaks the page's four bullets as a counted list, with no case and no pause ("One. Objections got harder.").

##### Assessment
Lesson 1's four multiple-choice questions are recall, and several distractors are confusions nobody holds ("The Supreme Court appoints the President under its Article III authority."); the lesson's in-text checks are harder than its test. Lessons 2 and 3 are much better: "A leaked 2032 strategy memo reads:" needs transfer, and "The 'nearly 4-to-1' Wyoming-versus-California figure measures which of these?" encodes the real confusion between vote weight and the chance of deciding the outcome. Lesson 4's q3 repeats a lesson sentence down to its answer ("2–2 — a sixteen-point landslide produces a tie."). The free-response seeds push in both directions (Lesson 3: "ask why the fixes always arrive after near-catastrophe rather than before").

##### Video
Lesson 3's is the model: one idea ("Five inversions in sixty elections, and not one failure repeated five times.") on two cases, then the hand-off. Lesson 1's is three ideas in five scenes and never returns to its December opening. The intro's key line, "Five elections went to the candidate with fewer votes.", states flatly what Lesson 3 teaches the learner to asterisk.

##### Rewrite candidate
- Where: `packs/electoral-college/lessons/01-how-it-works.mdx` (five consecutive source lines, each verbatim)
- Passage:

> This is the part of the machine most people have never looked at, and it is the part with the highest stakes. If no candidate wins an electoral-vote majority, the 12th Amendment moves the choice to Congress — under rules that have nothing to do with population:
>
> - **The House picks the President** from the top three electoral-vote recipients — but voting **one state, one vote**. California's 52-member delegation casts a single collective vote; Wyoming's lone member casts one too. Twenty-six state delegations make a majority.
> - **The Senate picks the Vice President** from the top two, each senator voting individually; 51 votes win.
> - If the House is still deadlocked on Inauguration Day (January 20), the 20th Amendment makes the Senate's choice for Vice President the **acting President** until the House resolves.
>
> > **Why this matters:** In a contingent election, the question isn't which party won more votes, or even more House seats — it's which party controls more *state delegations*. After the 2024 elections, Republicans controlled a majority of delegations even in cycles when Democrats held comparable national vote totals. Strategists in both parties keep a quiet count of delegation control for exactly this reason.

- The rewrite should: Open on the scenario the section now ends with (January 2029; 218 seats but 24 delegations against 217 seats and 26) and ask who is favoured before any rule is given, so the reader's likely "Party A" is what the one-state-one-vote rule corrects. Then change one fact from the same bullets (the House is still deadlocked on January 20: who acts as President?) and let the callout become the debrief, with 1968 as the year it nearly happened.

##### Other
- **Exemplar check, `how-it-works`.** It earns the label on the house standard and on R5, R7 and R11: the text-versus-state-law refrain, three surprises drawn from Article II, application checks. Against this rubric the reading version does not: no check precedes its idea, it name-checks about fifteen episodes without carrying one, the 2022 act is a list, the close is a bulleted preview, and its assessment is the weakest of the pack's four. Its lecture does earn it. For the page, `gerrymandering/the-strongest-cases` (one case every position must explain) and the "Same ballots, three winners" section of `voting-systems-overview/the-five-systems` are better models of R2 and R3.
- The pack's last paragraph is routing ("Declare a position at `/me/positions/new` with `slug: electoral-college`"). None of the four readings returns to its cold open, and Lesson 1's opening image ("opinion poll") is never given its limit, though by the lesson's own account most states now bind their electors.

#### gerrymandering — Gerrymandering

level: intermediate · reading level: 3 · contested: yes · lessons: 3

**Scores:** R1 4 · R2 4 · R3 4 · R4 3 · R5 3 · R6 4 · R7 4 · R8 3 · R9 4 · R10 4 · R11 4 · R12 4

##### Strong
- **One case that every position must explain (R2, R10).** `packs/gerrymandering/lessons/02-the-strongest-cases.mdx` opens on the 2025–26 map war and never lets go: "Every position claims the season as vindication — and every position has an entry it would rather not discuss." The tabs then name "The entry that stings". It is the best contested lesson of the nine I read.
- **Vary one fact and ask again (R3).** `packs/gerrymandering/lessons/01-what-it-is.mdx` works the efficiency gap on a table, reads it ("Party A wins a 53% majority of votes and a minority of seats."), then asks: "suppose 25 of District 1's Party A voters were swapped for 25 of District 3's Party B voters". `packs/gerrymandering/lessons/03-where-the-courts-have-landed.mdx` does the same with a year: "Same facts, opposite trajectory".
- **A check whose answer is that the case is contested (R6).** Lesson 2 on Utah: "All three try, which is what makes it a good test."
- **Cold opens that pose a problem the lesson solves (R1).** Lesson 3 sets out to explain a law "where courts order a district into existence in 2024 and ratify its destruction in 2026", and does.

##### Weak
**1. The idea *Rucho* turns on is five cases in one paragraph; the reader never tries to write the standard** — rubric R2/R6 · impact High
- Where: `packs/gerrymandering/lessons/03-where-the-courts-have-landed.mdx`
- Passage: "*Davis v. Bandemer* (1986) then held partisan-gerrymandering claims justiciable in principle, but no majority could say what the test was, and for eighteen years no plaintiff could win under it."
- Why it under-teaches: The reader is told that judges could not agree on a test without being made to feel why, so Roberts's holding and Kagan's reply ("workable, math-assisted standards") are both taken on trust. Lesson 1 gave the reader the tools; Lesson 3 does not hand them back.
- What a veteran professor would do: Before *Rucho*, return Lesson 1's five-district table and its 16% gap and seat the reader on the bench. Strike it down? At 9%? At 7%? If neutral simulated maps show geography alone producing part of it? Where in the Constitution is the number? Roberts's sentence then answers a problem the reader has had. Give Kagan the same courtesy with Lesson 1's last check (a map beating 49,900 of 50,000 neutral plans): could a court apply that? Cut *Gaffney* and *Gill* to a clause each.

**2. On *Callais* the narrator speaks the critics' reading; the majority's case is never given in its own terms** — rubric R10 · impact High
- Where: `packs/gerrymandering/lessons/03-where-the-courts-have-landed.mdx`
- Passage: "Read *Rucho*, *Alexander*, and *Callais* together and a strategic loop emerges — call it the *Rucho* two-step"
- Why it under-teaches: The loop is coined and asserted in the lesson's own voice, down to "the doctrine now resolves nearly every ambiguity in the map-drawer's favor"; the decision's defenders get one attributed sentence, the majority is quoted only for its test, and the dissent's charge ("eviscerate the law") closes the lesson. The same lesson's video and assessment attribute it ("Critics argue that the cases now form a loop."; "Critics describe a 'two-step'"). A reader leaves able to argue one side and only to recognise the other.
- What a veteran professor would do: Attribute as the video does, and give each side the same four things. For the majority: what it protects, and its strongest argument in its own words (needs a sourced passage from the majority opinion; the lesson quotes only its test), with O'Connor's *Shaw* warning as its lineage. Put the Louisiana sequence to the defenders and the thirty-year strait between §2 and *Shaw* to the critics. Bring assessment q5 ("make the strongest argument that the loop is the constitutionally CORRECT outcome") into the lesson as its last check.

**3. Lesson 2's page hands over each position's weak point under a label; its lecture makes the listener find it** — rubric R6/R10 · impact Medium
- Where: `packs/gerrymandering/lessons/02-the-strongest-cases.mdx`
- Passage: "**The concession a serious realist makes:** "Win elections to change the map" is circular when the map itself decides who wins elections — Wisconsin's assembly majority survived a statewide Democratic vote majority."
- Why it under-teaches: The reader watches three concessions being made. The realist section has no check at all, and the reader's own rule is never tested on both parties' maps.
- What a veteran professor would do: Do what `packs/gerrymandering/lectures/02-the-strongest-cases.md` does three times ("Now test this case where it is hardest."): state the realist's advice, ask what goes wrong when it meets a gerrymander, then give Wisconsin. Add one symmetry check from the table: write a rule for when a mid-decade redraw is legitimate, then apply it to Texas's August 2025 map and to Proposition 50. If the answers differ, on which difference (the lesson supplies voter approval and the 2030 return to the commission)?

**4. Lesson 1 defines the two moves, then shows the lab** — rubric R4/R1 · impact Medium
- Where: `packs/gerrymandering/lessons/01-what-it-is.mdx`
- Passage: "Gerrymandering is the **deliberate manipulation of district boundaries to produce partisan, racial, or incumbent-protection outcomes that diverge from what neutral line-drawing would produce**. Strip away the litigation and the cartography and there are only two moves:"
- Why it under-teaches: The lab is the pack's best teaching object, and the reader meets it already told what packing and cracking are and what each plan will show.
- What a veteran professor would do: Go from the 29-to-11 senate straight to the fifty voters with a wager: 30 for A, 20 for B, five districts of ten. Can B win a majority of the seats? Can A win all five? Run the lab, name the two moves the reader has just watched, and give the formal definition last. The variants section has the same order ("**Partisan gerrymandering** advantages a party."); the Lewis and O'Malley quotations could come first and the label after.

##### Listening version
The strongest lectures in this group, and in places better teaching than their pages. Lecture 2 puts a think-pause before each position's concession and reads Article I, §4 for what it omits ("Listen for who is named." and then "No court is named."), slower than the page reads it. Lecture 3 names its key word before relying on it ("The lawyer's word for that is justiciable. Keep the word."), asks the equal-population question before explaining it, cuts the post-*Callais* docket to a few sentences, and returns to Louisiana ("Section Two ordered it. Shaw, by way of Callais, undid it."). Lecture 1 turns the required steel-man prompt into a commitment ("So try something before you hear the arguments."). Weakness: Lecture 3 keeps the narrator-voiced loop ("A strategic loop emerges. Call it the Rucho two-step.") and gives the realist a key line that is the critics' point ("For the partisan realist: the partisan label now doubles as a racial-claim defense.").

##### Assessment
Lesson 1 is the weak one. "What are the two core mechanical moves of partisan gerrymandering?" is recall, with distractors that are not confusions ("Stacking and splitting", "Apportioning and reapportioning"); q3's correct choice does the sum inside the answer ("80 surplus + 135 losing = 215"), so nothing is computed; its seed only restates ("Consider the constitutional source of authority for each kind of claim"). Lesson 2's q1 tests an anecdote. The other free responses are the pack's best items: Lesson 2 asks for "the single episode from the 2025–26 mid-decade war that is HARDEST for your chosen perspective", and Lesson 3 asks the learner to defend the outcome the lesson leans against.

##### Video
Lesson 1's carries one idea ("A gerrymander is defined by what it does to votes, not by its shape.") on the fifty voters, and its last scene says what the lesson adds. Lessons 2 and 3 run one scene per lesson section (five and five). For Lesson 2 the every-perspective rule requires that; for Lesson 3 it is a choice, and two tracks, three eras and *Callais* in under three minutes is the lesson compressed. Lesson 3's video is more careful about attribution than its lesson.

##### Rewrite candidate
- Where: `packs/gerrymandering/lessons/03-where-the-courts-have-landed.mdx`
- Passage: "The Court's first instinct on partisan line-drawing was tolerance. *Gaffney v. Cummings* (1973) upheld a Connecticut plan openly drawn to lock in proportional "political fairness" between the parties — districting with political data and political goals, the Court said, is ordinary. *Davis v. Bandemer* (1986) then held partisan-gerrymandering claims justiciable in principle, but no majority could say what the test was, and for eighteen years no plaintiff could win under it. *Vieth v. Jubelirer* (2004) nearly ended the experiment: four justices (Scalia writing) would have declared such claims nonjusticiable outright; Justice Kennedy, concurring alone, kept the door ajar — no manageable standard *yet*, he wrote, but perhaps one would emerge. The political scientists took the invitation seriously: the efficiency gap, partisan symmetry, and ensemble simulations from Lesson 1 were built in large part to answer Kennedy."
- The rewrite should: Carry one question through the paragraph (how much partisan advantage is too much, and who says?) and make the reader attempt an answer on Lesson 1's own table before any case is named. *Bandemer*, Kennedy and the political scientists then appear as people who faced the reader's problem, and *Rucho* and its dissent arrive as two answers to it.

##### Other
- The term "strict scrutiny" is used in Lesson 3 ("triggers strict scrutiny when race predominates") and explained nowhere in the pack.
- Lesson 1's efficiency-gap check says the gap "would **shrink dramatically**" but never gives the new figure. By the table's own method it comes to 4% in Party A's favour (my arithmetic), so a reader who did the sum cannot confirm it, and "toward zero" hides that the sign flips.
- Lesson 3's aftermath paragraph (11 numerals, three states) buries its carried case; the page never returns to Louisiana, as its lecture does.

#### voting-systems-overview — Voting systems — a neutral overview

level: intermediate · reading level: 3 · contested: no · lessons: 2

**Scores:** R1 3 · R2 3 · R3 4 · R4 3 · R5 3 · R6 3 · R7 4 · R8 3 · R9 3 · R10 n/a · R11 4 · R12 4

##### Strong
- **"Same ballots, three winners" is the best single teaching sequence in these three packs (R2, R3, R9).** `packs/voting-systems-overview/lessons/01-the-five-systems.mdx` introduces a table on invented ground, counts it three ways, says why two counts differ ("The runoff and the instant runoff disagree because they choose *different finalists*"), then changes one fact: "Same 100 ballots, one change: Diaz's 13 voters rank Brooks second instead of Cruz."
- **Use first, name second (R4), in Lesson 1.** "voting for them can help elect the candidate you like *least* — the **spoiler effect**". The instant runoff is run before it is named.
- **Candour about a thin record (R11).** `packs/voting-systems-overview/lessons/02-tradeoffs-and-evidence.mdx`: "Strong causal claims about polarization or turnout should carry uncertainty bars." Of STAR: "No public election has tested it."
- **Opposed advocates answer each other and the verdict is withheld.** The pack is not marked contested, but on later-no-harm it does what R10 asks: "That is not a resolvable disagreement; it is a values choice wearing a math costume."

##### Weak
**1. Three of the five systems are never counted** — rubric R2/R3 · impact High
- Where: `packs/voting-systems-overview/lessons/01-the-five-systems.mdx`
- Passage: "The ballot lists every candidate with a checkbox: mark every one you find acceptable. No ranking, no scores, no limit. The winner is whoever collects the most checks."
- Why it under-teaches: After the demonstration the reader can trace plurality, a runoff and the instant runoff. Approval, score and STAR each get a paragraph of description and then adoption history, so Lesson 2's claims about them (min-max, the runoff that rescues middle scores, later-no-harm) concern machines the reader has never run.
- What a veteran professor would do: Keep the 100 ballots. Give each of the five blocs an approval cut-off and 0-to-5 scores consistent with the rankings already in the table (invented ground, like the table itself, so no sourced fact is needed). Ask who wins under each rule before showing it; at present even the first three are revealed ("Count these one stack of ballots three ways and you elect three different people:") before the reader is told to "Walk the instant runoff yourself". Then change one bloc's cut-off and ask again, as the Diaz check does. Move the adoption record into the at-a-glance table.

**2. Arrow's theorem is delivered as four bolded conditions; the reader never sees one fail** — rubric R4/R1 · impact High
- Where: `packs/voting-systems-overview/lessons/02-tradeoffs-and-evidence.mdx`
- Passage: "Every ordinal system you will ever meet violates at least one, usually IIA — which is the formal name for the spoiler problem."
- Why it under-teaches: Six new terms in two paragraphs (the four conditions, ordinal, cardinal), each defined in a parenthesis; the lesson introduces about fourteen. The reader can recite the theorem and its limits but has not felt why anyone would want IIA, or watched it break.
- What a veteran professor would do: Start from Lesson 1's table, where the instant runoff elects Cruz. Now Avery, who lost, withdraws. The table says Avery's 35 voters list Brooks next, so Brooks wins outright (my working from the lesson's table, not a claim the lesson makes). Should a loser's leaving change the winner? Collect the reader's yes or no on four plain wishes, phrased as the lecture phrases them ("No interference from a third candidate. No dictator."). Then name them, and state that no ranked rule grants all four.

**3. Four different electorates, with one name in three roles** — rubric R2/R8 · impact Medium
- Where: `packs/voting-systems-overview/lessons/01-the-five-systems.mdx` (and the figure in `packs/voting-systems-overview/lessons/02-tradeoffs-and-evidence.mdx`)
- Passage: "Brooks opens with 38 first choices — a comfortable win if this were a plurality count."
- Why it under-teaches: That Brooks is the simulator's round-one leader, who loses. Later in the same lesson a different Brooks "beats every rival head-to-head", and the assessment has a third who wins. Burlington is one election, the simulator's a second, the table a third, and Lesson 2 teaches center squeeze on a fourth ("L, on the left", "C, in the center"). Each idea gets a fresh electorate, so nothing accumulates.
- What a veteran professor would do: One electorate for the pack. Point the simulator at the table's ballots; show the squeeze on the table's Brooks, eliminated at 25 while beating everyone head-to-head; bring Burlington back last as the real instance, with its actual first-round shares (needs sourced figures from the cited tabulation; the lessons give only the head-to-head margins and Kiss's 48 percent).

**4. Strategy is graded by assertion: five verdicts, no ballot, no check** — rubric R3/R6 · impact Medium
- Where: `packs/voting-systems-overview/lessons/02-tradeoffs-and-evidence.mdx`
- Passage: "**Score** is the most strategic on paper: with any information about the front-runners, your optimal ballot is min-max — top score for your side of the race, zero for the other, nothing in between — which collapses [[term:score-voting]] into approval voting among strategic voters."
- Why it under-teaches: The section says the right questions are how often, how much information and how natural, then never lets the reader try a strategic move. Its only later test is a MatchUp on the bullets' own wording.
- What a veteran professor would do: One voter, one ballot. Take Lesson 1's "5/4/0 ballot" and say the race is between that voter's 5 and their 0. What should the 4 become, and what has the ballot turned into? Then STAR, same voter, when the two finalists are the candidates they have now both scored 5: what did flattening cost? The lesson's phrase "throws away your runoff voice among your 5s" becomes the reader's own finding.

**5. The evidence section gives conclusions without a case** — rubric R2/R11 · impact Medium
- Where: `packs/voting-systems-overview/lessons/02-tradeoffs-and-evidence.mdx`
- Passage: "Alaska 2022 is suggestive — and so is Alaska 2024, when the same rules elected a Republican to the same seat. Too few cases, too little time, for confident causal claims."
- Why it under-teaches: Neither lesson says what happened in Alaska in 2022, so suggestive of what? The neighbouring bullets likewise cite "Studies of U.S. RCV cities" and "surveys in adopting cities" with no study, figure or place. The reader is told to be cautious and given nothing to practise caution on.
- What a veteran professor would do: Tell one case fully (needs a sourced account of the two Alaska races) and ask what else would have to be true before calling the rule the cause. That makes the objective "without overreading it" something the reader does. Otherwise cut the bullet to what the lesson can show.

##### Listening version
Lecture 1 adapts the demonstration for someone who cannot see the table ("There are numbers in it, so we will go slowly."), restates the standings before the varied case and holds a five-second pause on it. Lecture 2 gives Arrow's conditions verbs first ("Second, if literally everyone prefers A to B, the outcome must not put B above A. That is unanimity."), the order the page should use. The weak stretches are lists for the ear: Lecture 2's five strategy verdicts back to back, its record section, and Lecture 1's adoption tour, about nine figures in under a minute ("743 votes, out of more than 320,000", "49 American jurisdictions", "Nineteen states"). Lecture 2's recall prompt asks for a label ("Which one?"), not a reason.

##### Assessment
Lesson 1's q3 is good: a new three-candidate count whose distractor (c) "describes a top-two runoff", the real confusion. But q1 and q4 are recall, q4 of adoption facts with invented distractors ("STAR voting is used statewide in Oregon"), and the seed supplies the scenario the question asks the learner to build ("Imagine a 3-way race where two candidates closest to each other politically split a majority of voters between them"). Lesson 2's four multiple-choice questions have distractors that are real confusions, but they restate the lesson; q4 puts Burlington's numbers in the stem and asks which property failed. None needs a new case, though the lesson's own check ("switch back to plurality") shows how. Lesson 2's q5 is the strongest item: "Pick the TWO properties from this lesson you would weight most heavily", "then name the strongest objection someone with different weights would raise."

##### Video
Lesson 1's is the lesson compressed: six scenes, five systems. It opens on Burlington's three winners, leaves it for a tour, and uses the simulator's election for its one count. One idea with one example would be a single stack of ballots counted three ways, ending on its own line: "A voting system is a choice about which information on the ballot counts." Lesson 2's gives Arrow, Gibbard–Satterthwaite, center squeeze and the values point a scene each, and shows the four conditions as four labels ("Independence of irrelevant alternatives"). Both hand off clearly.

##### Rewrite candidate
- Where: `packs/voting-systems-overview/lessons/02-tradeoffs-and-evidence.mdx`
- Passage: "State the theorem carefully, because it is overclaimed constantly. Arrow considered systems that take voters' *rankings* of three or more candidates and produce a collective ranking. He asked for four conditions, each individually hard to argue with: **unrestricted domain** (voters may rank candidates in any order they like); **unanimity** (if literally everyone prefers A to B, the outcome must not put B above A); **independence of irrelevant alternatives**, or IIA (whether the group ranks A above B should depend only on how voters compare A and B — not on where some third candidate C sits); and **non-dictatorship** (no single voter's ballot decides everything regardless of the rest). The theorem: no ranked voting system can satisfy all of them at once. Every ordinal system you will ever meet violates at least one, usually IIA — which is the formal name for the spoiler problem."
- The rewrite should: Open on Lesson 1's 100 ballots and a loser's withdrawal that changes the winner, and get the reader's agreement to four plain wishes before any is named. State the theorem as the discovery that the four cannot all be granted, with the names arriving last. Leave the "honest boundaries" paragraph that follows as it is.

##### Other
- Lesson 1's figure says "And a fourth rule would crown a fourth result: Brooks beats every rival head-to-head", but Brooks is already the runoff's winner in the same figure: a fourth rule, not a fourth result.
- Lesson 1's Duverger paragraph names a fourth term that is never used again ("the *effective number of parties*"), and its check asks what the psychological effect predicts after the paragraph has said.

#### voting-rights — Voting Rights in America

level: intermediate · reading level: 3 · contested: yes · lessons: 3

**Scores:** R1 3 · R2 3 · R3 4 · R4 3 · R5 4 · R6 4 · R7 5 · R8 3 · R9 4 · R10 4 · R11 4 · R12 4

##### Strong
- **One construction, read across four amendments, is the pack's spine, and contingency is kept.** `packs/voting-rights/lessons/01-the-long-expansion.mdx` re-reads its own Timeline against the story of progress: "every *date on it* is an expansion, and nearly every *gap between dates* contains a contraction" (R5, R2, R7).
- **The hinge question comes before the check, and the two sides answer the same three questions instead of sitting in tabs.** `packs/voting-rights/lessons/02-the-voting-rights-act.mdx`: "Is a 0.16 percent objection rate a cured disease or a working vaccine? Every argument in the rest of this lesson is a position on that question." The registration figure is given as common ground, then read both ways (R6, R10).
- **Checks change one fact and ask again.** Four removals after *Husted*; one conviction in two states; a 1980 objection against a 2026 judgment: "Same substantive outcome, radically different remedial value." (lesson 2, R3).
- **The pack ends on a test the learner can run on their own view.** `packs/voting-rights/lessons/03-the-live-debates.mdx`: "A defensible position on any of it names the error it tolerates, the error it refuses, and the evidence that would change its mind." (R7, R10).

##### Weak

**1. The pack's central idea is announced, so the learner never finds the gap in the sentence** — rubric R1 · impact High
- Where: `packs/voting-rights/lessons/01-the-long-expansion.mdx`
- Passage: "The 15th Amendment is a *negative* command — it forbids denying the vote *on account of race*. It does not grant anyone a vote, and it says nothing about devices that never mention race."
- Why it under-teaches: The cold open sets a real contradiction (6.7 percent, ninety-five years after the amendment) and the narrator dissolves it. The first check comes 34 percent of the way in, after the answer.
- What a veteran professor would do: Put the amendment in front of the reader where the lesson says it "is one sentence", and ask before telling: you are a state bound by this text and determined to keep your rolls as they were; what may you still do? The reader invents the poll tax and the test, the table confirms the guess, and only then does the term arrive. Repeat the move at the 19th and the 26th.

**2. The mechanism the pack turns on is taught in a table cell; nobody is seen taking the test** — rubric R2 · impact High
- Where: `packs/voting-rights/lessons/01-the-long-expansion.mdx`
- Passage: "The registrar chose the passage and graded the answer — discretion did the discriminating"
- Why it under-teaches: Four devices, three cases and fifty years pass in one table and one paragraph. Lesson 3's expander later argues "the literacy test was paperwork too", and the learner must judge that comparison without having watched the original work.
- What a veteran professor would do: Stay at one registrar's counter for three paragraphs, on invented neutral ground or with a named applicant (needs a sourced case): two applicants, the same passage, the same answer, different results; what the rejected one must prove, and to whom. Then change a fact (a written answer key; a statute that names race) and ask whether the 15th Amendment now bites. Bring assessment q1's question on *Guinn* into the lesson as a prediction.

**3. The machine arrives as a labelled parts list** — rubric R4 · impact Medium
- Where: `packs/voting-rights/lessons/02-the-voting-rights-act.mdx`
- Passage: "**Section 5** is the part with no precedent in American law: **preclearance**."
- Why it under-teaches: The problem is set well (the cat that always lost). The fix then comes as three bolded section numbers and about eight new terms in one section. Later, "the *Thornburg v. Gingles* (1986) framework" is a name with nothing in it.
- What a veteran professor would do: Stay with the Justice Department lawyer who has just won and watched the county adopt a new device, and ask what to change: who must prove, or when. Walk one polling-place move in one covered county through the sixty days, as the lecture does, name preclearance, then run the same move in an uncovered county next door. Say in two sentences what *Gingles* asks, or drop the name.

**4. *Husted* is a fight over a word the reader is never shown** — rubric R5 · impact Medium
- Where: `packs/voting-rights/lessons/03-the-live-debates.mdx`
- Passage: "the statute forbids removal *solely* for nonvoting, and Ohio's removals rested on nonvoting *plus* the unreturned notice and four more years of silence. The dissenters read the same word to mean nonvoting cannot be the proximate trigger at all"
- Why it under-teaches: The only statutory words quoted are "by reason of the person's failure to vote", which do not contain "solely". Both readings have to be taken on trust.
- What a veteran professor would do: Put the clause on the page (needs the exact sourced text), ask which word each side leans on, then go to the QuickCheck, which is already a good set of variations.

**5. The best application question comes before the positions it asks about** — rubric R10 · impact Medium
- Where: `packs/voting-rights/lessons/03-the-live-debates.mdx`
- Passage: "Who would each of this pack's three perspectives say bears the cost here — and of what error, exactly?"
- Why it under-teaches: The check sits 22 percent in. The pragmatist has not been described anywhere in the pack, and the tabs arrive at 73 percent. The felony and citizenship fronts then pass with no position applied to them, and no side is handed the fact that hurts it.
- What a veteran professor would do: Either make it an honest prediction (before you meet them, guess) or move it after the tabs, as the lecture does. Then put one hard fact to each: to the conservative, the dissent's point that "the overwhelming majority of people simply do not return government postcards"; to the expander, the entries "no one is curating".

**6. The numbers the learner must argue from cannot be compared** — rubric R9 · impact Low
- Where: `packs/voting-rights/lessons/02-the-voting-rights-act.mdx`
- Passage: "the Attorney General's objection rate fell from 14.2 percent of submitted changes in the first decade to 0.16 percent in the decade before 2006"
- Why it under-teaches: A dozen numerals in one paragraph: a rate over one decade beside a count over twenty-four years (700 changes, 1982 to 2006), with four reauthorisation dates between. The Checkpoint then asks for a reply "using only numbers from this section".
- What a veteran professor would do: Two numbers in one unit, from the lesson's own figures: about one submission in six hundred drew an objection; about thirty changes a year were blocked. Cut the list of years. Give the machine image its limit once: a machine has no politics, and the equal-sovereignty objection is that this one supervised some states and not others.

##### Listening version
- Rethought for the ear, not re-voiced. Lecture 1 regroups two sections as "Two fixes, each made twice"; lecture 2 walks one polling-place move through preclearance; lecture 3 moves the automatic-registration case to after the positions, where it can be answered.
- The recall prompts do work: "I said preclearance flipped two things. Can you still name them?" is then used to solve the 1980-versus-2026 puzzle. Each lecture asks once for the best case for the less convincing side and leaves it unanswered.
- Weakness: the openings ask and answer in one breath. `packs/voting-rights/lectures/03-the-live-debates.md`: "Now run the subtraction, twice. Between registered and voted, the gap is about eight points." A think-pause belongs there, and before 6.7 percent in lecture 1.

##### Assessment
- The free responses are the best part: a hypothetical 28th Amendment in the old grammar ("predict how much this text alone would change on the ground"), and a staffer who must draft a formula and then argue it would be struck down anyway.
- By my reading about 9 of 12 multiple-choice questions ask for a holding or a finding back: "What exactly did Shelby County v. Holder (2013) hold unconstitutional?" Lesson 2's own QuickCheck (the city that redraws its districts) is a better test than its assessment q1.
- Explanations do name what tempts ("Choice (d) describes Grovey's logic — the position the Court abandoned"). The socratic seeds are written as model answers, which hands the coach a conclusion to deliver; each should open with its question.

##### Video
- `packs/voting-rights/videos/02-the-voting-rights-act.md` is the model: one idea (who carries the burden, and when), one image ("The cat moves first"), the dispute left open, and a hand-off that names what the lesson adds.
- `packs/voting-rights/videos/03-the-live-debates.md` walks the lesson section by section. Its key line, "Which direction of error do you prefer, and who pays for it?", is never applied to the *Husted* scene that follows, where it would do the teaching.

##### Rewrite candidate
- Where: `packs/voting-rights/lessons/01-the-long-expansion.mdx`
- Passage: "The Civil War settled slavery; [[term:reconstruction]] tried to settle citizenship. The third of the [[term:civil-war-amendments]], ratified in 1870, is one sentence: the right of citizens to vote "shall not be denied or abridged by the United States or by any State on account of race, color, or previous condition of servitude." Under federal protection, Black men registered, voted, and won office across the South. Then federal protection left, and the South discovered the amendment's structural weakness. The 15th Amendment is a *negative* command — it forbids denying the vote *on account of race*. It does not grant anyone a vote, and it says nothing about devices that never mention race. Beginning in 1890, Southern constitutional conventions built the [[term:jim-crow]] electoral order on exactly that gap:"
- The rewrite should: keep every fact and turn the telling into a question. Show the sentence, have the reader look for what a determined state could still do under it, let the four devices arrive as answers, and carry one of them (the test, at one registrar's counter) far enough to reason from. The term "negative command" then names what the reader has just found.

##### Other
- Lessons 1 and 2 list three perspectives in frontmatter that the body never uses; lesson 2 argues restorationists against skeptics.
- Same-day registration's turnout effect is "roughly 3 to 7 percentage points" here and "three to five percentage points" in voter-id-and-mail-ballots lesson 1.

#### voter-id-and-mail-ballots — Voter ID & Mail Ballots

level: intermediate · reading level: 3 · contested: yes · lessons: 3

**Scores:** R1 3 · R2 4 · R3 4 · R4 3 · R5 3 · R6 4 · R7 4 · R8 3 · R9 3 · R10 4 · R11 4 · R12 4

##### Strong
- **Every position gets its claim, its value, its evidence, its concession and its falsifier.** `packs/voter-id-and-mail-ballots/lessons/02-the-strongest-cases.mdx` gives each camp "The concession a serious security advocate makes" and "What would change this position", so each meets the case that hurts it: "The marquee policy and the documented threat are mismatched." Taken alone this lesson is a 5 on R10, and the best contested-ground teaching in my three packs.
- **A near miss that matters, with the wrong answers named.** 608,000 Texans without ID measures "Exposure to the burden — how many registered voters lacked the documents — not how many were actually kept from voting", and "(d) confuses the venue with the evidence" (lesson 2, R6).
- **The ID grid is defined by what happens to the voter without the document, and the table is read before it is used.** `packs/voter-id-and-mail-ballots/lessons/01-how-it-works.mdx`: "Read the table's totals before its labels". The check then asks the reader to classify two new states (R9, R3).
- **A misstatement from each side of one statute.** `packs/voter-id-and-mail-ballots/lessons/03-the-policy-landscape.mdx`: "Both claims are technically true; neither is an honest summary of a 98-page statute." (R10).

##### Weak

**1. Lesson 2's cold open gives away its own best question** — rubric R1 · impact High
- Where: `packs/voter-id-and-mail-ballots/lessons/02-the-strongest-cases.mdx`
- Passage: "the fraud was real, organized, and outcome-scale — and it was *mail-ballot* fraud, the channel photo-ID laws do not touch; it was detected by the system's own statistics and stopped before a single illegitimate term was served; and the operative had worked, by his own account, in earlier cycles too, undetected."
- Why it under-teaches: All three readings are handed over before the learner has formed one. The Checkpoint a quarter of the way in then asks for "the mismatch in that argument", which the open has already stated, so it tests memory.
- What a veteran professor would do: Stop the open at "Dowless was indicted" and ask which side of the ID argument the episode helps. Most will say security. Then let each case claim Bladen in its own section (organised fraud exists; photo ID would not have touched it, and the statistics caught it; the rules existed and enforcement failed), and return at the close to what the first answer missed.

**2. The evidence all three concessions rest on is a roll-call; the method is three words** — rubric R2 · impact High
- Where: `packs/voter-id-and-mail-ballots/lessons/02-the-strongest-cases.mdx`
- Passage: "a panel of 1.6 billion voter-file observations, 2008–2018, exploiting staggered adoption, finding strict ID laws caused **no significant change in registration or turnout, overall or for any racial group — and no detectable reduction in fraud, and no improvement in confidence**"
- Why it under-teaches: The paragraph carries fifteen surnames and four journals. A learner can repeat "double null" but cannot say why this design outranks the 2017 study, or what an average of zero can hide, and both are needed to weigh either side's reply.
- What a veteran professor would do: One study, carried. Ask first how anyone could find out whether an ID law keeps people at home; let the reader see why comparing states with and without one fails; explain staggered adoption in two plain sentences (needs a sourced description). Then make the access reply concrete with the lesson's own point about anger: a law that keeps some voters home while it brings others out can average to nothing. Give the other studies a sentence each.

**3. The summary sets a rate against a stock** — rubric R9 · impact Medium
- Where: `packs/voter-id-and-mail-ballots/lessons/02-the-strongest-cases.mdx`
- Passage: "31 impersonation cases per billion ballots against 608,000 Texans without qualifying ID and rejection rates two to four times higher for young and nonwhite mail voters."
- Why it under-teaches: Incidents per ballot are weighed against people in one state, the comparison the lesson's own QuickCheck warned about. The paragraph behind it carries nineteen figures in at least four denominators.
- What a veteran professor would do: One unit throughout. Per million ballots, on the lesson's numbers: impersonation about 0.03; potential cases in the six contested states in 2020, under 19; mail ballots rejected, about 12,000. The access side's own falsifier ("within an order of magnitude of the rejection rates") then becomes something the reader can check. The narrator should own what the unit hides: fraud nobody detected is not in it.

**4. The two errors have a number each, and the lesson keeps them two sections apart** — rubric R10 · impact Medium
- Where: `packs/voter-id-and-mail-ballots/lessons/03-the-policy-landscape.mdx`
- Passage: "Kansas's experience (its proof-of-citizenship rule, in force 2013–2016, suspended about 30,000 registrations before federal courts struck it down in 2018)"
- Why it under-teaches: Lesson 2 ended on which error to fear, wrongful inclusion or wrongful exclusion. Lesson 3 holds a figure for each (Georgia's audit, 20 noncitizens among 8.2 million registrants; Kansas, about 30,000 registrations suspended) and makes Kansas an aside in "What to watch". Its three tabs are one-sentence readings that never touch.
- What a veteran professor would do: Put the two in one frame and let each camp answer the one that hurts it, with what is unknown said out loud (how many of the 30,000 were eligible citizens needs a sourced figure; the audit "says nothing about how those twenty registered").

**5. One mechanism lies under about twenty figures** — rubric R9 · impact Medium
- Where: `packs/voter-id-and-mail-ballots/lessons/03-the-policy-landscape.mdx`
- Passage: "Republicans hold 53 seats, Senator Murkowski was the lone Republican voting no, and one Republican did not vote — but ending debate takes 60, and on March 26 the motion to end debate on the bill's photo-ID amendment drew 53"
- Why it under-teaches: The idea is simple (a majority can start a bill; sixty must end debate) and the paragraph is a roll call. The courts paragraph before it does the same with six rulings.
- What a veteran professor would do: Two numbers, 53 and 60, and a question before the answer: the senators who voted to take the bill up could not pass it; why? The Democratic bills' 52–48 is the mirror case and belongs in the same breath. The tallies can go to a note.

**6. The bridge and the reader's own state are available, and the grid is taught on "State A" and "State B"** — rubric R11 · impact Medium
- Where: `packs/voter-id-and-mail-ballots/lessons/01-how-it-works.mdx`
- Passage: "State A requests photo ID but lets a voter without one sign an affidavit and cast a regular ballot. State B requires any of six listed documents, none necessarily with a photo"
- Why it under-teaches: The open says Idahoans vote "after showing a photo ID"; the table puts Idaho in the fallback row, and the lesson never notices. The first section, meanwhile, delivers three statutes and their contents as one 221-word list.
- What a veteran professor would do: Before the table, ask the reader to guess their own state's box and what happens there to a voter who forgot the card; then find it. Classify Idaho and Oregon. Follow one Ontario envelope through steps 4 and 5 of the Flow.

##### Listening version
- The lectures add teaching the pages lack. Lecture 2 puts the reformer's hardest case to the listener: "What does that suggest about where distrust comes from?" Lecture 3's recall names the tempting wrong answer: "Not Shelby. That case changed when a voting law gets reviewed, not whether it survives."
- Lecture 1 recalls the three planks at the point where they are needed and gives the classification five seconds.
- Weakness: lecture 2 inherits the give-away. The open says "It was mail-ballot fraud: the channel that photo-ID laws do not touch." and the first think-pause then asks "What is the mismatch?" Lecture 3's Congress stop still reads the tally: "On March 26, the motion to end debate on the bill's photo-ID amendment drew 53."

##### Assessment
- The free responses are strong: weight one error, then state the best consideration against yourself; design a package for sixty votes, then say why none can pass.
- The multiple-choice sets are weaker than the lessons' own checks. Several distractors are not live confusions: "The scandal never actually happened."; "The ballot is secretly counted anyway."; "A United Nations election-monitoring complaint". In lesson 3, q1 and q3 can be answered by picking the long option.
- The model is lesson 2 q2, whose explanation credits the tempting answer: "Option (c) is the serious security-side rejoinder".

##### Video
- `packs/voter-id-and-mail-ballots/videos/03-the-policy-landscape.md` opens on its best material and carries it for two scenes ("Read the statute"), then becomes the lesson in miniature: courts, a Senate count, three readings.
- `packs/voter-id-and-mail-ballots/videos/02-the-strongest-cases.md` gives each case a scene and leaves Bladen behind after the second. The lesson's own claim that all three camps cite Bladen would make the one-example video: the same facts, read three ways.
- 01 puts 36, 24, ten, fourteen, two-thirds and 1.2 percent into about two minutes.

##### Rewrite candidate
- Where: `packs/voter-id-and-mail-ballots/lessons/02-the-strongest-cases.mdx`
- Passage: "Hold the episode up to the light and you can see every argument in this lesson at once: the fraud was real, organized, and outcome-scale — and it was *mail-ballot* fraud, the channel photo-ID laws do not touch; it was detected by the system's own statistics and stopped before a single illegitimate term was served; and the operative had worked, by his own account, in earlier cycles too, undetected. Security advocates, access advocates, and standards reformers all cite Bladen County. They are all entitled to. The work of this lesson is to state each position as its smartest adherent would — and to lay the empirical record under all three."
- The rewrite should: end the open on the facts and a question, not on the three readings. Ask the reader to commit to which side Bladen helps, pay that commitment off once inside each case, and return to it at the close.

##### Other
- "risk-limiting audits", the reformer's main remedy, is named and never explained; "materiality provision", "facial challenge" and "results test" are used undefined in lesson 3's courts paragraph.
- The SB 202 Checkpoint says "Using the table", but its answer depends on facts the table does not hold ("poll workers may provide self-serve water").
- Lesson 3 ends on an app path in prose: "declare a position at `/me/positions/new` with `slug: voter-id-and-access`".

### Speech and money in politics

#### free-speech — Free Speech and the First Amendment

level: intermediate · reading level: 3 · contested: yes · lessons: 3

**Scores:** R1 3 · R2 3 · R3 4 · R4 3 · R5 4 · R6 4 · R7 4 · R8 3 · R9 4 · R10 3 · R11 4 · R12 3

##### Strong
- **A rule, then one changed fact.** `packs/free-speech/lessons/01-what-the-first-amendment-protects.mdx`: "Change the words to "right now," with an angry crowd visibly ready to move, and all three elements — intent, imminence, likelihood — can snap into place." The caterer and the speechwriter, and the memo and the letter ("The subject matter is identical; the capacity in which she spoke decides the case."), do the same in lesson 2 (R3).
- **Text is read where it carries the point.** Brandenburg's test is taken a word at a time ("Each italicized word kills a category of prosecution."), and `packs/free-speech/lessons/03-platforms-and-the-modern-square.mdx` sets Section 230's own heading against the neutrality myth: it "shows Congress encouraging moderation, not neutrality" (R5, R6).
- **Each major holding is followed by its dissent's best point, in a fair sentence.** `packs/free-speech/lessons/02-the-hard-cases.mdx`: "The dissent's worry, stated fairly: markets are full of arguably expressive services, so the line invites every vendor to recast refusal of service as refusal of message." (R10).
- **The hinge between lessons 2 and 3 is a real one.** "every rule here assumed the speech regulator was a government. The hardest modern problem inverts the assumption" (lesson 2, R12).

##### Weak

**1. Snyder opens the lesson, is settled in the same paragraph, and is never worked** — rubric R2 · impact High
- Where: `packs/free-speech/lessons/02-the-hard-cases.mdx`
- Passage: "In *Snyder v. Phelps* (2011), the Supreme Court took the verdict away, 8–1: what Westboro said, Chief Justice Roberts wrote, "in the whole context of how and where it chose to say it," was entitled to special protection"
- Why it under-teaches: The hardest case in the pack decorates the open. The lesson never says what "how and where" did the work, never gives the lone dissenter's argument, never runs the signs through lesson 1's tests, and its close does not come back to the father.
- What a veteran professor would do: Tell it up to the jury's verdict and stop: would you let the father keep it? Then test the picket against each category (a threat? fighting words at a thousand feet? defamation?). Move one fact at a time: the picket at the graveside, face to face; a sign with a false statement of fact about Matthew. Put the balancer's own sentence to the case ("a captive audience (a funeral, a workplace) changes the analysis") and ask how it squares with the result. What the Court made of distance and subject matter needs a sourced paragraph.

**2. The standards that decide two cases arrive between dashes** — rubric R4 · impact High
- Where: `packs/free-speech/lessons/03-platforms-and-the-modern-square.mdx`
- Passage: "so intermediate rather than strict scrutiny applied — the law had to serve an important government interest without burdening substantially more speech than necessary, where strict scrutiny would have demanded the least restrictive means of serving a compelling one — and the data-security interest carried it."
- Why it under-teaches: *TikTok*, *Paxton* and an assessment question all turn on which standard applies. The learner meets both standards, and "content neutral", in one aside, three-fifths of the way through the last lesson.
- What a veteran professor would do: Teach it with the switch the lesson already holds. Same statute, same app: justified by data collection, it is aimed at no message; justified by "covert content manipulation", it "would have raised content-based problems". Ask which of the two a court should look at harder, and why, before any label. Then name the standards and reuse them at once in *Paxton*, where the majority and Justice Kagan disagree about exactly that.

**3. Each position's hardest case is in the lesson and is never put to it** — rubric R10 · impact Medium
- Where: `packs/free-speech/lessons/02-the-hard-cases.mdx`
- Passage: "Canada, Germany, and the United Kingdom have punished the worst hate propaganda for decades without sliding into general censorship"
- Why it under-teaches: The three positions sit in tabs. Claims evidence could test (does it slide? on whom do such laws land?) are not separated from the claim about what a society owes its members, and nothing asks the reader to try a rule both ways.
- What a veteran professor would do: Put *Matal v. Tam* to the dignity school: a rule against disparagement that landed on an Asian-American band reclaiming a slur. Put the St. Paul family and Albert Snyder to the absolutist: who pays. Put *Keegstra* to the balancer: on the lesson's own rule a teacher's conspiracy theories meet no American category, so is it only the labels that differ? Then have the reader write a rule and run it on a speaker they despise and on one they support.

**4. The opening line is never put to the test that replaced it** — rubric R12 · impact Medium
- Where: `packs/free-speech/lessons/01-what-the-first-amendment-protects.mdx`
- Passage: "Cite the fire-in-a-theater line today and you are quoting a repudiated test from a case that is now a cautionary tale."
- Why it under-teaches: The learner is told a belief they hold is wrong, and is not shown. Schenck's leaflets are never run through Brandenburg's three words, and the close does not return to him.
- What a veteran professor would do: After *Hess*, hand the opening case back: Schenck mailed leaflets urging resistance to the draft; apply "directed", "imminent", "likely". The reader then reaches unaided the judgment that the result is one "almost no modern court would defend". Close on it. (What today's law says about an actual false shout in a theatre needs a sourced answer if the lesson wants to give one.) Give the page the lecture's two questions as its refrain.

**5. Lesson 2 is four lessons; two of them are rules to carry** — rubric R2 · impact Medium
- Where: `packs/free-speech/lessons/02-the-hard-cases.mdx`
- Passage: "Carry just the kernel: contributions may be limited; independent expenditures, by anyone, may not."
- Why it under-teaches: Nineteen cases in about 2,250 words. "Money, briefly" and the closing return to *Counterman* (taught in lesson 1) cannot be reasoned with at this length, and the MatchUps in lessons 1 and 2 then drill names against holdings ("make sure the pairings are automatic").
- What a veteran professor would do: Cut money to a pointer and drop the reprise; spend the words on Snyder and on one student case told as it happened. Replace each MatchUp with five one-line fact patterns: which test applies, and which fact is missing?

**6. Three pressure cases with different politics, and no rule is tried on all three** — rubric R10 · impact Medium
- Where: `packs/free-speech/lessons/03-platforms-and-the-modern-square.mdx`
- Passage: "coercion is unconstitutional in principle (*Vullo*) and nearly unreachable in practice without proof of causation (*Murthy*)."
- Why it under-teaches: The lesson holds a New York regulator and the NRA, federal agencies and COVID-era posts, and immigration enforcement and pro-Palestinian advocacy, and never asks the learner to hold one line across them. The Section 230 tabs also cite *Moody* and HB 20 a section before either is taught.
- What a veteran professor would do: One question after the jawboning Checkpoint: state your line between persuasion and coercion; does it give the same answer in *Vullo*, *Murthy* and *AAUP v. Rubio*? The same for carriage: would you accept HB 20's rule if it protected the speech you most want removed? Move the Section 230 tabs to after the NetChoice section.

##### Listening version
- The strongest of my three sets, and in places better taught than the page. Lecture 1 turns the lesson into two questions and keeps them to the last line: "Who is doing the punishing? And which test, on a short and closed list, does the speech meet?" Its recall prompt finds a link the page leaves unmade: "Breathing space. You have heard that phrase once already in this lecture. Where?"
- Lecture 3 is a real rethink. It carries its back half on "Forced to carry. Pressured to remove." and lets the page keep the border case, *Bantam Books*, the table and the timeline.
- Weakness: `packs/free-speech/lectures/02-the-hard-cases.md` stops Justice Jackson's sentence at "or other matters of opinion.", before the clause about forcing citizens to confess a belief, then supplies that clause as paraphrase; it is the half the section is about. The same lecture carries thirteen named cases.

##### Assessment
- The best in my set. All four multiple-choice questions for lessons 1 and 2 are new scenarios, and the distractors are confusions people actually have: "The speech is unprotected because an audience of two million makes lawless action likely."; "Wins only if he shows the blogger is not a professional journalist."
- Explanations name the trap: "Choice (c) is the subtle trap: falsity alone has never defined an unprotected category".
- The free responses make the learner sort a statute's three verbs through the tests, and argue both sides of Waldron before turning on their own. Small gain: lesson 3's q2 and q4 ask for holdings back ("Which statement accurately describes what the Supreme Court did in Moody v. NetChoice (2024)?").

##### Video
- `packs/free-speech/videos/02-the-hard-cases.md` is nearly one idea with one example (the category that is not there, *R.A.V.*, three positions) and is the right model. But Snyder disappears after the first scene; the viewer is never told why the father lost.
- `packs/free-speech/videos/03-platforms-and-the-modern-square.md` is the lesson compressed: six scenes, three cases in one of them ("Force and pressure"), two stops back to back, and a TikTok open that is not explained.
- 01 carries two ideas (whom the amendment binds; the closed list) and a third in Brandenburg.

##### Rewrite candidate
- Where: `packs/free-speech/lessons/02-the-hard-cases.mdx`
- Passage: "In March 2006, Albert Snyder buried his son Matthew, a twenty-year-old Marine killed in Iraq. A thousand feet from the funeral, members of the Westboro Baptist Church — who picket military funerals to proclaim that American war deaths are God's punishment for tolerating homosexuality — held signs reading "Thank God for Dead Soldiers." A jury awarded the grieving father millions for intentional infliction of emotional distress. In *Snyder v. Phelps* (2011), the Supreme Court took the verdict away, 8–1: what Westboro said, Chief Justice Roberts wrote, "in the whole context of how and where it chose to say it," was entitled to special protection that "cannot be overcome by a jury finding that the picketing was outrageous." Lesson 1 gave you clean categories and crisp tests. This lesson is about the cases where the doctrine produces results that many thoughtful people — including, each time, at least one sitting justice — find very hard to accept."
- The rewrite should: tell the funeral as the family and the jury met it and stop at the verdict, with a question to the reader. Then make the picket the worked case for lesson 1's tests, changing one fact at a time, and come back to Albert Snyder at the close with each of the three positions made to say what it tells him.

##### Other
- Lesson 1 names critics of *Sullivan* without their argument ("Justices Thomas and Gorsuch have each called for reconsidering *Sullivan*"); it needs one sourced sentence of their case.
- Lesson 1's perspectives paragraph ("Three readings of that omission are in play.") introduces three schools before the learner has a case to test them on.
- Lesson 3's summary table is followed at once by a Timeline; neither is read afterward.
- "Waldron's challenge to it remains unanswered by anything except the civil-libertarian wager" leans; the lecture's wording is more even.

#### money-in-politics-101 — Money in politics

level: intermediate · reading level: 3 · contested: no · lessons: 3

**Scores:** R1 3 · R2 3 · R3 3 · R4 2 · R5 2 · R6 3 · R7 4 · R8 2 · R9 3 · R10 n/a · R11 4 · R12 3

##### Strong
- The pack opens on two facts that cannot both be true and comes back with the answer. `lessons/01-the-flow-of-political-money.mdx`: "Both facts are true at once, and neither involved breaking any law." After the limits table: "the two right-hand columns — both creatures of 2010 court decisions — are where the \$290 million lives."
- Figures are read for the learner. `lessons/02-the-legal-framework.mdx`: "Read the middle column top to bottom and you watch *Buckley*'s regime lose walls one at a time".
- Lesson 3 makes the subject the learner's own, with candour. `lessons/03-give-thoughtfully.mdx`, on a teacher's recurring \$15: "Neither outcome is wrong — but it should be chosen, not discovered."

##### Weak

**1. Lesson 2 hands over four holdings the learner could have derived from *Buckley*** — rubric R3 (and R1) · impact High
- Where: `packs/money-in-politics-101/lessons/02-the-legal-framework.mdx`
- Passage: "capping the *number* of candidates a donor may max out to adds no anti-corruption protection — it just restricts participation"
- Why it under-teaches: After one good variation (your gift against your own billboard), four later cases each arrive as a result with a vote count. The learner can say who decided what and has never used the rule to predict one.
- What a veteran professor would do: Before each holding, change one fact and ask which of *Buckley*'s tracks it falls on: a corporation pays for the billboard (*Citizens United*); the gift goes to a group that only buys billboards (*SpeechNow*); the cap is on how many candidates, not how much to each (*McCutcheon*); the spender is the candidate's own party (*NRSC*). Then give the holding.

**2. Lesson 1 answers its puzzle in the sentence after posing it, then proceeds as five definitions** — rubric R1 and R4 · impact Medium
- Where: `packs/money-in-politics-101/lessons/01-the-flow-of-political-money.mdx`
- Passage: "most of those arguments go off the rails because the people having them are not talking about the same channel"
- Why it under-teaches: The reader gets the resolution before wondering how both numbers can be lawful. The three questions are announced, not found, and never asked aloud of any channel; the first check comes a third of the way in.
- What a veteran professor would do: Stop at "neither involved breaking any law" and ask what would have to be true of the \$290 million; the likely guesses are the three questions in the learner's words. Then carry that donor door by door, asking the same three each time, as the lecture does: "So run the three questions again. [beat] Not capped. Disclosed. Not coordinated."

**3. The section "is \$15.9 billion a lot?" asks "compared to what?" and never gives the comparison** — rubric R9 (and R1) · impact Medium
- Where: `packs/money-in-politics-101/lessons/01-the-flow-of-political-money.mdx`
- Passage: "given the trillions of dollars the federal government allocates, rationally self-interested investors should pour *far more* into elections than they do"
- Why it under-teaches: The only yardstick is "trillions". The one holdable number ("only about one in four published studies") is an aside, and the finding is never put to the lesson's own hardest case.
- What a veteran professor would do: Have the reader guess that share first (GuessTheShare is in the catalog), then ask whether one person's \$290 million is consumption and let Lessig's reply follow. A dollar comparison needs a sourced figure.

**4. The idea "everything rests on" has no plain analogy, while metaphors pass by** — rubric R8 · impact Medium
- Where: `packs/money-in-politics-101/lessons/02-the-legal-framework.mdx`
- Passage: ""entails only a marginal restriction upon the contributor's ability to engage in free communication" — the gift is the speech act; the amount is symbolic."
- Why it under-teaches: The split between contributing and spending is explained only in the Court's abstractions, while a wall, plumbing, a pipeline, a referee and a one-two punch pass by undeveloped and without a limit.
- What a veteran professor would do: One pair carried through all three lessons: handing a candidate money against buying your own megaphone (the lesson's billboard). It breaks when the megaphone's owner works with the candidate, which is Lesson 1's third question.

**5. The pack's best transfer problem is posed and never worked** — rubric R6 (and R11) · impact Medium
- Where: `packs/money-in-politics-101/lessons/03-give-thoughtfully.mdx`
- Passage: ""Triple match active for the next 2 hours!" — who would have to be putting up the matching money, through which of the five channels"
- Why it under-teaches: This is where the five-channel map meets the reader's inbox, and neither the reading, the lecture nor the assessment works it.
- What a veteran professor would do: Open the lesson on this email and ask for a prediction. Work it at the end with Lesson 1's numbers (one person may give a campaign committee \$3,500 per election, so who could match thousands of gifts?), and say what cannot be known because "no law verifies" a match.

##### Listening version
Rethought for the ear: think-pauses precede reveals, lecture 1 plants a fact and collects on it ("Hold on to that ban. We will need it later."), and all three close on the opening image, which the readings do not. The weakness is number load. Lecture 1's gather puts five figures in one paragraph, beginning "The candidate's committee takes 3,500 dollars per election from an individual, and itemizes the donor in public past 200 dollars."

##### Assessment
`assessments/02-the-legal-framework.yaml` q1 (a cap on a candidate's own money) is the model: a case the lesson did not work, and an explanation of why the tempting answers fail ("You cannot corruptly bargain with yourself"). Lesson 1's free response is answered by its own seed ("Both are legal. What's different about what the public can see?"). The correct choice is the longest in 9 of 10 multiple-choice questions.

##### Video
Video 2 is the best: one idea (the *Buckley* split), the 1907 open, a real hand-off. Video 1 is the lesson scene for scene, five scenes for five sections, down to every cap ("A national party can take 44,300 dollars a year. A traditional PAC can take 5,000 dollars a year.").

##### Rewrite candidate
- Where: `packs/money-in-politics-101/lessons/02-the-legal-framework.mdx`
- Passage: "Two months later the D.C. Circuit, sitting en banc, drew the syllogism's last line. **[[case:speechnow-org-v-fec]] (March 26, 2010)**: if independent spending cannot corrupt, then *contributions to a group that does nothing but independent spending* cannot corrupt either — so the \$5,000 cap on giving to such a group is unconstitutional."
- The rewrite should: Put the facts before the holding. A group that will only run its own ads wants gifts above \$5,000, and a contribution limit is *Buckley*'s surviving track: does this one survive? Let the reader reason from the premise quoted one paragraph earlier, then give the court and the name.

##### Other
- `videos/01-the-flow-of-political-money.md` promises "the party channel and the case that could widen it"; the lesson reports that case as decided.
- Lesson 2 uses "per curiam", "en banc", "facially" and "plurality" without saying what they mean.
- Loaded words for lawful conduct in a pack not marked contested: "That laundering pattern", "dutifully disclosed" (lesson 1).

#### citizens-united — Citizens United v. FEC

level: intermediate · reading level: 3 · contested: yes · lessons: 4

**Scores:** R1 3 · R2 3 · R3 4 · R4 3 · R5 4 · R6 4 · R7 4 · R8 2 · R9 3 · R10 4 · R11 3 · R12 4

##### Strong
- Lesson 1 carries one case deep and reads the record in the speakers' words. `lessons/01-what-it-held.mdx`: "Roberts pressed: "And if they didn't, you could ban it?"" and, at the reargument, ""The government's answer has changed," Kagan replied, to laughter in the courtroom."
- Every position gets its falsifier, and fact is split from value. `lessons/02-the-strongest-cases.mdx` asks of each "What evidence would change this position?" and then separates "**Reasonably settled:**" from "**Genuinely contested:**". Lesson 4 goes further and makes the sides answer each other.
- Lesson 3 varies the premise and asks again, 15 percent of the way in: "Suppose a future Supreme Court formally repudiates the premise that independent expenditures cannot corrupt. What happens to the Super PAC — without Congress passing anything?"

##### Weak

**1. Lesson 2 argues three positions with no case in front of them** — rubric R2 and R10 · impact High
- Where: `packs/citizens-united/lessons/02-the-strongest-cases.mdx`
- Passage: "Each tab below is the position compressed to the version its adherents would sign — read the two you find least sympathetic first:"
- Why it under-teaches: The positions are three parallel briefs, then tabs. They never decide the same facts, so a learner can recite each without seeing where they part or what each would do.
- What a veteran professor would do: Carry Lesson 1's case through. Put the 90-minute film and Roberts's 500-page book to each position. The maximalist's answer is easy, so spend the time on the other two: does the anti-corruption advocate ban the book? Does the equality advocate? Then give the maximalist the hardest fact the lesson has, Super PACs "founded by candidates' former aides". How the dissent answered the book question needs a sourced passage.

**2. The page narrates its best dilemma; the lecture poses it** — rubric R1 · impact Medium
- Where: `packs/citizens-united/lessons/01-what-it-held.mdx`
- Passage: "Why did that concession matter doctrinally — not just theatrically — to a Court already inclined toward as-applied caution?"
- Why it under-teaches: This check sits 85 percent of the way in, after "What fell" has supplied the reason. On the page the reader watches Stewart walk into the trap inside a 280-word paragraph; the lecture asks "Could the federal government ban that book?" before explaining anything.
- What a veteran professor would do: Break the paragraph at Roberts's question and hand it to the reader (see the rewrite candidate). The late check can then ask something new: which of the "narrow exits" would have saved the statute, and at what cost?

**3. The dissent speaks once, in a quip** — rubric R10 and R5 · impact Medium
- Where: `packs/citizens-united/lessons/02-the-strongest-cases.mdx`
- Passage: "Justice Stevens, closing his ninety-page dissent: "While American democracy is imperfect, few outside the majority of this Court would have thought its flaws included a dearth of corporate money in politics.""
- Why it under-teaches: The lesson says this sentence defeats only "a weak version of the other side", yet it is the dissent's only sentence in four lessons, against six passages of the majority. One side speaks for itself; the other arrives in paraphrase.
- What a veteran professor would do: Read one working passage of the dissent as closely as Lesson 1 reads the oral argument, ideally its reply on books or on why the corporate form matters, and ask a question only that text answers. Needs a sourced passage.

**4. The doctrine the next case turns on is named before it is used** — rubric R4 · impact Medium
- Where: `packs/citizens-united/lessons/04-the-disclosure-debate.mdx`
- Passage: "Six justices held that the "exacting scrutiny" compelled donor disclosure faces requires **narrow tailoring**, and found a "dragnet" collection unconstitutional on its face"
- Why it under-teaches: The sentence goes on to strict scrutiny and how the six divided, none of it in plain words. The next check expects the reader to apply it; its answer begins "Tailoring and interest."
- What a veteran professor would do: Use first. Set the two schemes side by side from the lesson's facts: California took every large charity's donor list for "generalized fraud-prevention convenience"; Arizona names only original donors above \$5,000 behind spending above \$50,000 on campaign media. Ask which demand fits its stated reason more closely. Then name that fit, and move the vote split to a note.

**5. No symmetry test until Lesson 4** — rubric R10 · impact Medium
- Where: `packs/citizens-united/lessons/01-what-it-held.mdx`
- Passage: "a conservative nonprofit corporation called Citizens United had a problem with a release date. It had produced *Hillary: The Movie* — a 90-minute documentary-style attack on Hillary Clinton"
- Why it under-teaches: The case arrives with a partisan valence, and the learner is never asked to hold the rule still and swap the speaker. Lesson 4 does it for donors, pairing "an LGBT-rights group in a hostile county" with "a traditional-marriage group in a hostile industry".
- What a veteran professor would do: One check after the holding. Make it a union-funded film against the Republican front-runner, thirty days before a primary. Same result under §203? Under the holding? Did your own view move? The holding covers "a corporation or a union", so the lesson's facts support it.

##### Listening version
Four strong scripts. Lecture 1 opens with the question the page only narrates; each asks once, with a five-second pause, for the best case for the side the listener finds least convincing; lecture 2's recall is real ("So what is each one betting on? See whether you can say all three."). Two weaknesses. Lecture 1 promises "Keep your answer. The next lecture will put it to work." and lecture 2 never picks it up. Lecture 4 asks the ear to order six decisions, two heard once ("Can you put them in order, and say which way each one pointed?"), which tests memory more than the idea.

##### Assessment
The free responses are the best in my three packs: `assessments/04-the-disclosure-debate.yaml` q5 has the learner argue same and different for the NAACP in 1958 and a donor in 2026, then name the evidence their line depends on. The multiple choice leans on recall ("What was the vote on the disclosure-and-disclaimer portion of Citizens United?"), and lesson 3 q4's distractors are not confusions ("It was abolished by the Electoral Count Reform Act."). The correct choice is the longest in 14 of 16.

##### Video
Video 3 picks one example for the wall and stays with it ("Take redboxing."). Video 2 gives four positions a few sentences each and no case, which follows from the lesson having none; with the film and the book it could show three answers to one question. Video 1 tells the book exchange and then leaves it (five scenes for five sections).

##### Rewrite candidate
- Where: `packs/citizens-united/lessons/01-what-it-held.mdx`
- Passage: "Then Chief Justice Roberts built the hypothetical that stuck — a 500-page book, one mention of a candidate, ending "and so vote for X." Stewart offered that the corporation could be required to publish it through a PAC; Roberts pressed: "And if they didn't, you could ban it?" The answer detonated the case: "If they didn't, we could prohibit the publication of the book using the corporate treasury funds.""
- The rewrite should: Stop at Roberts's question and give it to the reader: you are defending §203, so what do you answer, and what does each answer cost? Yes concedes book-banning; no leaves the film without a principled difference from the book. Then give Stewart's answer and Kagan's revision, so that "no limiting principle" names something the reader has just felt.

##### Other
- Narrator sentences that state one side's conclusion: "adding a public-choice twist the dissents never fully answered" (lesson 2), the heading "## The independence fiction" (lesson 3), and an unattributed check answer, "The exemption is the tell" (lesson 2). The lectures avoid the last two (a neutral section title, and "For the maximalist, the exemption is the tell.").
- Lesson 4's privacy case rests on *NAACP v. Alabama* told in three sentences, while the reformer's evidence gets a number a person can hold ("less than one donor per candidate"). One tail case told as it was lived would even that out; needs sourced detail.
- Lesson 3 gives "more than half" of \$4.5 billion and a "fuller accounting" of \$1.9 billion in one paragraph without saying they measure different things.

#### pacs-and-super-pacs — PACs & Super PACs

level: intermediate · reading level: 3 · contested: yes · lessons: 3

**Scores:** R1 3 · R2 4 · R3 4 · R4 2 · R5 3 · R6 4 · R7 4 · R8 3 · R9 3 · R10 4 · R11 3 · R12 3

##### Strong
- One case, read two ways, and returned to. `lessons/02-the-strongest-cases.mdx` opens on the Adelson checks ("Two people had, entirely lawfully, kept a major presidential candidacy alive.") and ends asking "what would American politics look like if the Adelson checks of January 2012 had been illegal — better, worse, or merely different?"
- A source read for the premise inside it. Same file, on *Buckley*'s sentence about independence: "That sentence contains a *testable premise*". Lesson 3 then tests it.
- Positions built to meet. The reformer's falsifier is written in the other camps' terms: "either chills genuinely independent groups (the defender's fear) or leaves workarounds so large the exercise is pointless (the restrictionist's prediction)".

##### Weak

**1. Lesson 2 tabulates the camps before the reader has reacted, and uses its best device last, as a sorting quiz** — rubric R1 and R4 · impact High
- Where: `packs/pacs-and-super-pacs/lessons/02-the-strongest-cases.mdx`
- Passage: "Three camps recur in every PAC fight, and it pays to see their architecture side by side before entering any of them."
- Why it under-teaches: What follows is a twelve-cell table of authorities and remedies ("Rewrite 11 CFR 109.21's conduct standards") the reader cannot yet read. The camps become three labels to learn, and the reader's own reaction to the Adelson story is never asked for.
- What a veteran professor would do: Straight after the Adelson story, put the lesson's own three sentences about the \$100 million (quoted in the rewrite candidate) and ask which is closest to the reader's reaction. Build each case, naming the camp as its section begins. End by asking for the best case for a sentence the reader did not pick. Table and tabs last.

**2. The field guide comes before any vehicle has been used** — rubric R4 · impact Medium
- Where: `packs/pacs-and-super-pacs/lessons/01-how-it-works.mdx`
- Passage: "The table below is the whole field guide; the rest of the lesson walks through it."
- Why it under-teaches: Seven vehicles by five columns arrive at once, and the first check waits until 46 percent. Lesson 3 does the same with the coordination test: a figure of all three prongs first, and a content prong given as four tests when its examples use one.
- What a veteran professor would do: Do on the page what lecture 1 does, four questions asked of one committee at a time ("Money in. Money out. Who sees the donors. And whether it may work with the candidate."), with the table last as a summary. In Lesson 3, start from the Texas answer in the cold open and name the content prong once the reader has found it.

**3. Lesson 3's variation changes three facts at once** — rubric R3 · impact Medium
- Where: `packs/pacs-and-super-pacs/lessons/03-the-coordination-debate.mdx`
- Passage: "Now change the vendor gap to 90 days with no firewall and have the firm reuse the campaign's private targeting data — all three prongs close, and the ad becomes an in-kind contribution."
- Why it under-teaches: The instinct is right, but with the window, the firewall and the private data changed together the reader cannot tell which one the conduct prong turns on.
- What a veteran professor would do: Change one at a time and ask each time whether the answer moves: the gap alone becomes 90 days; then the firewall goes; then the private data is used. The lesson's statement of the rule lets the reader decide each.

**4. The statute's words are quoted and not read against the regulation** — rubric R5 · impact Medium
- Where: `packs/pacs-and-super-pacs/lessons/03-the-coordination-debate.mdx`
- Passage: "Under federal law, an expenditure made "in cooperation, consultation, or concert, with, or at the request or suggestion of" a candidate is treated as a **contribution** to that candidate."
- Why it under-teaches: The lesson moves straight to the \$40 million consequence. The pack's dispute is the distance between these words and the regulation's conduct standards, and the reader never sees the two texts together.
- What a veteran professor would do: After redboxing, set them side by side. A campaign posts a box saying "*voters need to know*" for an allied group to find: is that a "suggestion" in the statute's words? What in the regulation makes the legal answer no? Then the reformer's and the defender's readings, both already in the lesson.

**5. Bipartisan facts, and no symmetry test** — rubric R10 · impact Medium
- Where: `packs/pacs-and-super-pacs/lessons/03-the-coordination-debate.mdx`
- Passage: "On March 20, 2024, the Federal Election Commission answered a question from a Democratic political committee in Texas, and quietly rewrote how presidential ground games work."
- Why it under-teaches: The lesson has the ingredients (a rule asked for by Texas Democrats and used at the largest scale by "America PAC, Elon Musk's [[term:super-pac]]"; redboxing found "thoroughly bipartisan") and never asks the reader to test their own judgment against them.
- What a veteran professor would do: One check after the canvassing section: judge the advisory opinion twice, once picturing who asked for it and once who used it most. If the verdict changes, which camp's argument was the reader using?

##### Listening version
The best listening of my three packs. Lecture 1 replaces the seven-row table with four questions put to each committee and ends by asking the listener to resolve the opening ("How can both be true? See whether you can say it."), which the page never does. Lecture 2 sets "Ground nobody owns" before any camp speaks and collects on a promise ("Keep that list of four. I will ask for it back."). One weakness: lecture 3's worked problem asks the ear to hold a 90-day window and two different 120-day ones, and no example uses the presidential one ("For presidential races, the window is 120 days.").

##### Assessment
`assessments/02-the-strongest-cases.yaml` q4 (a columnist's 80 percent rule) is a model: a new proposal to place, with an explanation of how each other camp would answer it. Lesson 3 q5 has the learner draft a fix and state the strongest objection to it. Weaker: lesson 1 q2 asks for a definition ("What is a hybrid PAC ('Carey committee')?"). In 12 of 12 multiple-choice questions the correct choice is the longest, usually by two or three times, so the set can be passed by length.

##### Video
Video 3 is a model for the standard: it takes the cold open's case and uses it to teach the test ("That is how the Texas answer worked."), then says what the lesson adds. Video 1 is one idea, two doors. Video 2 keeps the Adelson case to scene one; each camp could be asked what it sees in those two checks.

##### Rewrite candidate
- Where: `packs/pacs-and-super-pacs/lessons/02-the-strongest-cases.mdx`
- Passage: "<Checkpoint question="Classify each claim by camp: (a) 'The problem isn't the $100 million; it's that the candidate's college roommate is spending it.' (b) 'The problem is the $100 million.' (c) 'The problem is thinking $100 million of disclosed ads is a bigger threat than the same money moving somewhere you can't see it.'">"
- The rewrite should: Move the three sentences to the top, straight after the Adelson story, as a question to the reader (which is closest to your own reaction?) with no camp names. Let each section open by claiming its sentence, and close by asking for the best case for a sentence the reader did not choose.

##### Other
- Lesson 3's last sentence is an app instruction ("Declare a position at `/me/positions/new` with `slug: super-pacs`") and lesson 1 ends on an inventory ("You now own the machinery:"). Both lectures end on the opening case.
- Musk's 2024 total is "more than $291 million" here and "\$290 million" in the other two packs.
- Lesson 2's narrator says "adds a twist reformers rarely confront"; the lecture attributes it ("The defender also points to data").

#### dark-money — Dark Money

level: intermediate · reading level: 3 · contested: yes · lessons: 3

**Scores:** R1 3 · R2 3 · R3 3 · R4 2 · R5 3 · R6 3 · R7 4 · R8 3 · R9 3 · R10 4 · R11 3 · R12 3

##### Strong
- The organising distinction arrives in the first paragraph and is reused to the end (`lessons/01-how-it-flows.mdx`): "the *bribery* was the crime. The *secrecy* was not." It tells the learner what to look at before any term is defined.
- A measurement is taught as a measurement, defect owned. The same lesson keeps two metrics apart, quotes the source saying the larger one "necessarily — and perhaps substantially — underestimates the true scale," and leaves a habit: "Always ask what a campaign-finance statistic actually counts."
- In `lessons/02-the-disclosure-debate.mdx` the camps meet: each answers a hard precedent, each names its falsifier ("**What would change the reformer's mind:**"), and the framing favours nobody: "Neither side is making the frame up."

##### Weak
**1. The six-case table is the lesson's reasoning engine, but the rule is announced and no fact is varied to find what it turns on** — rubric R3 · impact High
- Where: `packs/dark-money/lessons/02-the-disclosure-debate.mdx`
- Passage: "Read the pattern: the Court has upheld every *electoral* disclosure regime it has squarely reviewed, while striking compelled exposure of *associational membership and donors* outside the electoral context — and it has kept a case-by-case harassment exemption alive as the bridge between the lines."
- Why it under-teaches: The rows differ on four things at once (who is exposed, to whom, for what activity, with what threat shown), and the learner is told which one matters instead of finding it. Placing the (c)(4) donor, the lesson's whole question, needs exactly that skill.
- What a veteran professor would do: Show the table, withhold the pattern, and ask what separates upheld from struck. Then change one fact at a time with the lesson's own cases: a membership list to a hostile state (NAACP, struck); a donor list to a regulator, kept private (Bonta, still struck: "the Court found chill anyway"); a petition signature made public (Doe v. Reed, upheld); money for election ads (Citizens United, upheld). Then pose the open row: a donor to a group that "among many activities, runs some ads".

**2. The doctrine the live question depends on is used four times and never unpacked** — rubric R4 · impact High
- Where: `packs/dark-money/lessons/02-the-disclosure-debate.mdx`
- Passage: "The first is *Bonta* on its facts: a blanket, non-electoral dragnet to a regulator, now subject to exacting scrutiny with narrow tailoring — and California's version failed facially."
- Why it under-teaches: The phrases "exacting scrutiny", "narrow tailoring", "facially" and "as-applied" first appear in a check's answer and are never explained on the page (the lecture glosses one: "In plainer words, a blanket demand will not do."). The lesson closes on whether Bonta's framework "will migrate into election-law review"; a learner who cannot say what tailoring demands can only recognise that sentence.
- What a veteran professor would do: Earn the terms from the check's own two demands: every nonprofit's full donor list to a consumer bureau, against donors over $10,000 who funded election ads. Ask what the government needs in each and how much more it collects; name that fit afterwards. Do facial and as-applied with Brown (one party excused) against Bonta (the whole rule struck).

**3. The opening case is dropped after one paragraph, and the mechanism is taught on a donor with no name** — rubric R2 · impact High
- Where: `packs/dark-money/lessons/01-how-it-flows.mdx`
- Passage: "The canonical dark-money structure is a relay in which each hop is individually legal and individually reported — and the *original source* disappears at the first handoff."
- Why it under-teaches: Ohio gave names, dates and sums; the pipeline then runs on "Nonprofit, Inc." The lesson never says how anyone learned FirstEnergy was the donor, the fact that would show the filings did not reveal it. The assessment's seed knows: "litigation or law enforcement prying records open (the Generation Now/Householder pattern)".
- What a veteran professor would do: Carry Ohio through. At each hop ask what an Ohio voter could have looked up while the ads ran, then how we know FirstEnergy's name at all. Keep W Spann for the super PAC hop, and end the reading version back in Ohio as the lecture does. (Generation Now's route to the ads needs a sourced detail.)

**4. Harlan's sentence holds both camps' readings and is not read** — rubric R5 · impact Medium
- Where: `packs/dark-money/lessons/02-the-disclosure-debate.mdx`
- Passage: "privacy in group association, he wrote, "may in many circumstances be indispensable to preservation of freedom of association, particularly where a group espouses dissident beliefs.""
- Why it under-teaches: Later the lesson says "The reformer says it protects the *harassed*, via an exemption; the privacy advocate says it protects *everyone*, via a default." Both readings live in this sentence ("in many circumstances"; "particularly where a group espouses dissident beliefs") and the learner is never sent back to it. The lecture cues the one word nobody disputes: "Listen for one word: indispensable."
- What a veteran professor would do: Stop on the sentence. Which words would each camp underline? Does "particularly" mean "only"? Do the same with Scalia's "short of unlawful action".

##### Listening version
Rethought for the ear, not re-voiced. Lesson 1's lecture asks its best question before the reveal ("You know how the pipeline works. What is wrong with the inference?"); the page asks it one paragraph after answering it ("The reported number fell *because* the laundering improved."). All three close on their opening scene; no reading version does. Lesson 2 asks a three-part question in a five-second silence: "Which camp objects to what, and on which precedent? Work it through."

##### Assessment
In 12 of 12 multiple-choice questions the correct choice is the longest (Lesson 3 q1: 252 characters against 62, 59 and 43), so a learner can pass by length. Some distractors are throwaways: "Inflation adjustment accounts for the difference." Lesson 2 q3 (what the Wood and Spencer study can and cannot show) is real transfer; q1 is the lesson's first check with the nouns changed. The seeds are 144 to 184-word model answers, not openings that make the learner vary their own answer.

##### Video
Lesson 1's hand-off says exactly what the lesson adds: "a shell company that lived about four months, which party the money favored in 2024, and where disclosure law stands." But the video is the lesson compressed, and it too leaves Ohio after scene one ("Now follow one check."); Ohio alone could carry two minutes. Lesson 2 gives each camp 51 to 70 words, as the video standard requires, and the viewer gets labels.

##### Rewrite candidate
- Where: `packs/dark-money/lessons/01-how-it-flows.mdx`
- Passage: "**Second: the regulations under that secure constitutional authority are full of holes — some recently patched, most not.** For *electioneering communications* (broadcast ads naming a candidate within 60 days of a general or 30 days of a primary), FEC rules require naming only donors who gave $1,000 or more "for the purpose of furthering" such ads — a purpose almost no donor ever states, which is why groups routinely report *zero* donors. The D.C. Circuit upheld that regulation in *Van Hollen v. FEC* (2016). For *independent expenditures* (express advocacy), the analogous purpose-string was struck down: in *CREW v. FEC* (D.D.C. 2018), Chief Judge Beryl Howell vacated the regulation as an impermissible narrowing of the statute, the Supreme Court declined to stay the ruling, and the D.C. Circuit affirmed in 2020."
- The rewrite should: Put the five words "for the purpose of furthering" in front of the reader and ask what a donor must do to stay unnamed, so the learner works out that silence is enough before seeing reports with zero donors. Give the two court outcomes a sentence each; cut the judge and the procedural history.

##### Other
- `lessons/03-the-policy-landscape.mdx`: a narrator sentence settles what Lesson 2 left to the camps: "Whatever your camp, this is the strongest single exhibit for the claim that the (c)(4) regime is not a considered policy equilibrium but an accident nobody is allowed to fix." Lesson 2's privacy advocate had said "A policy reaffirmed that many times is a choice."
- `lessons/02-the-disclosure-debate.mdx`: the privacy advocate answers Scalia but is never put to the pack's own hardest case, Lesson 1's Ohio; only the centrist mentions "a utility buying a bailout". The reformer faces no documented harmed donor (needs a sourced case).
- `lessons/02-the-disclosure-debate.mdx`: Bonta and Brown get no facts beyond a table row and a clause (needs sourced detail).

#### lobbying — Lobbying

level: intermediate · reading level: 3 · contested: yes · lessons: 3

**Scores:** R1 3 · R2 3 · R3 3 · R4 3 · R5 4 · R6 3 · R7 4 · R8 4 · R9 3 · R10 4 · R11 3 · R12 3

##### Strong
- A statutory definition is read slowly and turned over (`lessons/01-how-it-works.mdx`): "Read those elements again, because each one is a door out of the disclosure system." The learner leaves able to test a person against the statute.
- `lessons/02-the-strongest-cases.mdx` has the best check in these three packs. It sits at the hinge, before any camp speaks, takes a classmate's wrong inference seriously and says what it gets right: "The finding disciplines the vending-machine story; it does not vindicate the system."
- Same studies, three readings: the comparison table's row "Reads Baumgartner as", then one retiring senator through three tabs, then "Notice that no tab disputes a fact asserted in another." Facts are split from diagnosis with no verdict.

##### Weak
**1. Lesson 2 builds three positions in the abstract for three-quarters of its length, then shows the case that makes them clear** — rubric R1 · impact High
- Where: `packs/lobbying/lessons/02-the-strongest-cases.mdx`
- Passage: "To feel the difference, run one concrete case through all three lenses. A senator retires on Friday and joins a K Street firm on Monday as a "strategic adviser" — making no lobbying contacts, exactly as the two-year cooling-off period requires, while planning precisely who should make them:"
- Why it under-teaches: The scene arrives 78 percent of the way in. By then each camp has been delivered as a memo ("Core claim:", a program, "What would change this position:"), and the learner has never been asked what they think went wrong on Monday.
- What a veteran professor would do: Open with her; she is Lesson 1's Senator X. Ask whether anything went wrong, and what. Whatever the learner answers is one of the three camps and can be named as such. Then teach each camp as an answer to the scene, bringing in Baumgartner and Hall and Deardorff when a camp needs them.

**2. The pack's most discriminating evidence is one unsourced clause, told rather than predicted, and never put to the camps it hurts** — rubric R10 · impact High
- Where: `packs/lobbying/lessons/01-how-it-works.mdx`
- Passage: "studies of lobbyist earnings find that revolvers' fees drop sharply when their old boss leaves office, suggesting the asset is *access to specific people*, not just expertise."
- Why it under-teaches: This is the one finding that tests expertise (the transparency case: "the labor market for policy expertise working"; the centrist: "made her procedural knowledge artificially scarce") against access (the restrictionist). Lesson 2 never mentions it, so two camps are spared their hardest fact.
- What a veteran professor would do: Ask first: if she sells expertise, what happens to her fees when her old boss leaves office? If she sells access? Then reveal, with the study named and sized (needs the source named). In Lesson 2, put it to the transparency advocate and the centrist, as Baumgartner is already put to the restrictionist.

**3. Lesson 3 lists longer bans without asking whether a longer ban changes anything** — rubric R3 · impact High
- Where: `packs/lobbying/lessons/03-the-policy-landscape.mdx`
- Passage: "**Revolving-door extensions** (restriction-first). Stretch the Senate's two years and the House's one to five, or to a lifetime ban for members."
- Why it under-teaches: Lesson 1's rule was "The cooling-off period chills the phone call, not the career." Lesson 3 changes the ban's length and never tests what the rule turns on, so a learner will take "lifetime ban" to mean the senator cannot work in the business.
- What a veteran professor would do: Re-run Senator X. Two years becomes life: what may she do on Monday? By Lesson 1's rule, everything she did before. Now keep two years but cover advising and supervising: what changes? The learner finds that scope, not length, is the variable, which is why Lesson 2's restrictionist wants a ban "that reaches strategy and supervision, not just the phone call".

**4. The mechanism runs on a campaign with no client, provision or year, while the lesson's own fragments of one go unjoined** — rubric R2 · impact Medium
- Where: `packs/lobbying/lessons/01-how-it-works.mdx`
- Passage: "Here is how those definitions play out across a typical campaign. Click each stage and watch where the disclosure regime can see — and where it cannot:"
- Why it under-teaches: A typical campaign gives the learner nothing to ask about. Meanwhile the first check has a pharmaceutical company's adviser and the last has drug makers lobbying on Medicare reimbursement formulas, as unrelated examples.
- What a veteran professor would do: Make them one invented campaign and say it is invented: a drug maker wants one line of a reimbursement formula changed. The 15-percent adviser is stage two, the formula is the fine print, and Olson explains why nobody sits across the table. Or carry a real provision through the six stages (needs a sourced case).

##### Listening version
Lesson 2's lecture leads with the image the page holds back ("Picture a vending machine.") and has a true recall prompt ("Can you still name the four?"). Lesson 3's cues the timeline before the dates: "listen to the spacing between the dates, not only to the dates." But Lesson 2 keeps the page's order, so the senator arrives in the fifth of six sections, and Lesson 1 stocks vocabulary the argument does not yet need: "Three more kinds of that work have names, and the names are worth having."

##### Assessment
12 of 12 correct choices are the longest. Lesson 1 q2 grades trivia ("Where does the word 'lobbyist' actually come from?"), and the video stops on it. Lesson 1 q1, like the lesson's first check ("fails two of the three elements"), changes two facts at once, so the learner cannot see that each element alone is a way out. Lesson 1's free response depends on a figure that arrives in Lesson 2: "roughly 34 to 1". Lesson 3 q5 (one measure to pass, and what the choice says about your camp) is the best prompt in these packs; every seed is a model answer.

##### Video
Lesson 1 spends two of six scenes and its first stop on the Grant myth, not the idea the lesson turns on; the third scene ("Each test is a door out.") could carry it with the staffer as its example. Lesson 2's last line names the lesson's best asset instead of using it: "It also runs one retiring senator through all three lenses." The video could be that scene, with equal words per camp. All three are within one scene of their lesson's section count.

##### Rewrite candidate
- Where: `packs/lobbying/lessons/02-the-strongest-cases.mdx`
- Passage: "Four findings from Lesson 1 set the table, and it pays to have them crisp. First, Olson: concentrated interests organize and diffuse ones don't, so the pressure system over-represents producers over consumers, the organized over the unorganized — by arithmetic, not conspiracy. Second, Schattschneider's accent: Lee Drutman's accounting finds business interests spend about $34 on lobbying for every $1 spent by labor unions and public-interest groups combined, and 95 of the 100 biggest lobbying spenders are business organizations. Third, Baumgartner: that lopsided chorus mostly *fails to change policy* — the status quo is heavily favored, and when change comes it usually requires new arguments or new coalitions, not just new money. Fourth, Hall and Deardorff's "Lobbying as Legislative Subsidy" (2006): most lobbying is not persuasion of enemies or purchase of friends but a *gift of capacity to allies* — research, draft bill text, talking points, whip counts — that lets an overstretched, like-minded legislator do more of what both already wanted. Each camp accepts these findings. Each draws a different moral."
- The rewrite should: Replace five scholars in one paragraph with the senator's Monday, and bring in each finding at the moment a camp needs it to explain her. Show the subsidy as what a lobbyist hands a staffer on one provision, then name it.

##### Other
- `lessons/02-the-strongest-cases.mdx`: "Four findings from Lesson 1" is not so; Drutman's 34 to 1 and Hall and Deardorff first appear here.
- `lessons/03-the-policy-landscape.mdx`: "each major tightening (1946, 1995, 2007) followed exposure of abuse" generalises from the one abuse the pack shows, and Lesson 1 tells Abramoff as a charge sheet without asking which of the 2007 fixes touches what he did.
- `lessons/03-the-policy-landscape.mdx`: the narrator adopts one camp's diagnosis ("threatens incumbents' futures, which is also why it never reaches a floor vote") on a point Lesson 2 listed as contested.
- `lessons/01-how-it-works.mdx`: one comparison is inflation-adjusted ("an 11 percent increase over 2024 even after inflation") and the next is not ("about $1.5 billion in 1998"); "under five percent of the variance in outcomes" later becomes "under five percent of outcomes", a different claim.
- `lessons/01-how-it-works.mdx`: the four people named for abuse or loophole use (Abramoff, Ney, Manafort, Gingrich) are all associated with one party (needs a sourced case from the other).

#### wealth-and-power — Wealth and power

level: advanced · reading level: 3 · contested: yes · lessons: 3

**Scores:** R1 4 · R2 3 · R3 3 · R4 2 · R5 4 · R6 3 · R7 4 · R8 3 · R9 3 · R10 4 · R11 3 · R12 4

##### Strong
- Lesson 2 opens on two facts that seem unable both to be true, then spends the lesson resolving them (`lessons/02-does-wealth-actually-rule.mdx`): "Same evidence, opposite headline. The gap between those two readings is the lesson."
- The Gilens and Enns exchange is objection, reply and rejoinder, each in its holder's terms, and the narrator declines to score it: "The argument did not resolve; it clarified." It is the strongest passage in these three packs for camps actually meeting.
- Lesson 1 owns its headline number's defect (`lessons/01-the-wealth-defense-machine.mdx`): "the choice of denominator is itself where this argument is fought." The check that follows names each tempting error ("the kleptocracy error"; "hides behind a true premise").

##### Weak
**1. Eight terms and a history of who coined them stand between the 3.4 percent puzzle and its answer, and "oligarchy" is defined two ways** — rubric R4 · impact High
- Where: `packs/wealth-and-power/lessons/01-the-wealth-defense-machine.mdx`
- Passage: "(The earlier 2009 article describes "armies of professional, skilled actors" and "salaried advocates" but does not yet use the capitalized label — a small distinction worth getting right, because the coinage matters to the argument.)"
- Why it under-teaches: The open asks how 3.4 percent can be lawful. The next two sections answer other questions (who named the industry; three kinds of rule), and the mechanism starts a third of the way in. Oligarchy is first "a behavior, not a regime type" defined by wealth defense, then rule by a small group where "Wealth is one possible basis, not a defining one."
- What a veteran professor would do: Go straight from the open to buy, borrow, die. Once the learner has watched a fortune go untaxed lawfully, name what they saw ("income defense"), then use the ladder to place it: lawful, so not kleptocracy. Keep Winters's special sense of oligarchy for Lesson 2, where his argument is used, and cut the coinage note.

**2. Buy, borrow, die is stated three times in the abstract before a person appears, and "basis" never gets a number** — rubric R2 · impact High
- Where: `packs/wealth-and-power/lessons/01-the-wealth-defense-machine.mdx`
- Passage: "Read the flow as a relay, the way Lesson 1 of the dark-money pack reads its pipeline: at no step is anything concealed or illegal, and yet the income tax — the federal government's main instrument for taxing the rich — never touches the gain."
- Why it under-teaches: The keystone idea is a figure that resets, and the learner never sees a figure reset. The founder with $2 billion of stock arrives only in a check 60 percent of the way in, after a paragraph, a click-through and this recap have each told the same three steps. The analogy offered belongs to another pack.
- What a veteran professor would do: Start with her. She needs $40 million a year: sell or borrow? Let the learner price each choice. At her death, give the stock an invented starting figure, say it is invented, and ask what her children owe if they sell the next day. Then remove section 1014 and ask again. An inherited house would make the same point at a scale the learner may meet.

**3. In Lesson 3 each camp reads only the rows that suit it, though the lesson's own table holds a hard row for each** — rubric R10 · impact High
- Where: `packs/wealth-and-power/lessons/03-the-policy-landscape.mdx`
- Passage: "not stolen elections but a policy apparatus that bends every concentration-limiting instrument toward the rich, exactly as Winters, Hacker and Pierson, and Gilens and Page describe."
- Why it under-teaches: The table above shows an instrument that did not bend: the Merger Guidelines, "kept in effect by the new FTC and DOJ leadership (Feb. 2025)". The realist omits it. The skeptic explains the estate tax and Moore but not the domestic-shell exemption made by agency rule, and opens "Read the same map without the conspiracy", a view Lesson 1 said the rigorous realist does not hold. Three tabs, no reply.
- What a veteran professor would do: Take the table a row at a time and make all three explain it, starting each camp on its worst row: the realist on the guidelines that survived, the skeptic on a rule no coalition voted for. Hold Lesson 3 to Lesson 2's standard of objection, reply and rejoinder.

**4. The wealth tax is never run on a household, and "Two cents" is never explained** — rubric R9 · impact Medium
- Where: `packs/wealth-and-power/lessons/03-the-policy-landscape.mdx`
- Passage: "would levy a flat 2 percent a year on a household's net worth above $50 million and add a 1 percent surtax above $1 billion, for 3 percent at the top."
- Why it under-teaches: The opening paragraph carries eight figures and none becomes a bill somebody receives. Apportionment, called "functionally impossible", gets no worked case either.
- What a veteran professor would do: Bring back Lesson 1's founder: $2 billion of stock, never sold. At the bill's own rates that is 2 percent of $950 million plus 3 percent of $1 billion, $49 million a year, more than the $40 million she borrows to live on. Now the OECD's problems are hers: who values the stock, and what does she sell to pay? For apportionment, two invented states of equal population, one holding nine times the taxable wealth, each owing the same total: what happens to the rate?

##### Listening version
Lesson 1's lecture improves on the page's order: it holds the denominator argument for a last section that returns to the opening number ("Now back to the number we opened with. 3.4 percent."). It keeps the page's vocabulary-first start, which is harder on the ear: "Winters gave that apparatus a name in the 2011 book: the Income Defense Industry." Lesson 3 puts seven figures in its first ninety words and shrinks the estate section to callbacks a listener cannot unpack: "That figure is also the hinge for the dynasty trust."

##### Assessment
12 of 12 correct choices are the longest (Lesson 2 q2: 373 characters against 70, 93 and 100). Three of the twelve re-ask an in-lesson check with the wording changed (Lesson 1 q2 and q3, Lesson 2 q1), so they measure memory of the check. Real transfer: Lesson 1 q1 and q4, and Lesson 2 q3 (a city's vending permits). Lesson 1's free response asks the learner to defend a camp on "that withheld question", which the lesson names only in its last paragraph. Seeds run 238 to 263 words and read as answer keys.

##### Video
Lesson 1's is the best-shaped video in these packs: one number, one mechanism, and a return to the number ("The 3.4 percent measures tax against wealth growth"). Lesson 3's also chooses (four scenes for seven sections), but its last scene asks three camps to read a map the viewer has met in one sentence: "Three other tools for limiting concentration advanced: a global minimum tax, an ownership registry, new merger guidelines." Lesson 2's is a table of contents: three camps at 61 to 77 words each.

##### Rewrite candidate
- Where: `packs/wealth-and-power/lessons/01-the-wealth-defense-machine.mdx`
- Passage: "The keystone is **buy, borrow, die**, and its engine is **26 U.S.C. sec. 1014**. Section 1014 says that when you inherit an asset, its income-tax *basis* — the figure from which a future taxable gain is measured — resets to the asset's fair-market value at the owner's death. This is the **stepped-up basis**. Pair it with two further facts: unrealized gains are not income until you sell, and loan proceeds are not income at all. Now the three steps fall out. *Buy* and hold appreciating assets, paying no tax as they rise. *Borrow* against them to fund your life — the bank lends against the stock, and a loan is not taxable. *Die* holding the assets, at which point sec. 1014 erases every unrealized gain accrued over a lifetime, so the heirs inherit at the stepped-up value and the appreciation is never income-taxed by anyone."
- The rewrite should: Tell it as the founder's three decisions in order, with the learner choosing at each fork (sell or borrow; what the children owe) and a figure for basis that visibly resets. Name "stepped-up basis" and section 1014 only after the learner has watched the gain disappear, then vary one fact: no section 1014.

##### Other
- `lessons/02-does-wealth-actually-rule.mdx`: the finding "little or no independent influence." is quoted and not read, though "independent" is the word the Gilens and Enns exchange turns on; and "about 90% of the time" (a share of issues) sits beside "about 0.9" (a correlation) with no word that they differ.
- `lessons/02-does-wealth-actually-rule.mdx`: public choice is taught as eight names in five paragraphs with no case, while the realist gets carried interest ("a textbook specimen"); that specimen could serve all three camps.
- `lessons/01-the-wealth-defense-machine.mdx`: offshore wealth is "around three-quarters of it undeclared", yet the offshore world is "a wealth-*defense* story rather than a wealth-*crime* story"; by the lesson's own test, undeclared reads as evasion.
- `lessons/03-the-policy-landscape.mdx`: "direct taxes" is never given content (what counted as one), and the pivotal quantity in Lessons 2 and 3 is only ever "modestly more than half" (each needs a sourced sentence).

### Political traditions and political psychology

#### american-conservatism — American Conservatism

level: intermediate · reading level: 3 · contested: yes · lessons: 3

**Scores:** R1 3 · R2 2 · R3 3 · R4 2 · R5 3 · R6 4 · R7 4 · R8 2 · R9 3 · R10 3 · R11 3 · R12 3

##### Strong
- The three streams actually meet. `packs/american-conservatism/lessons/02-internal-disagreements.mdx` has each prosecute the other two in the second person, at equal length, and one objection is a built-in symmetry test: "whatever cultural machinery you build in Washington, the next administration inherits."
- Checks transfer and say what the case is for. The Checkpoint in `packs/american-conservatism/lessons/02-internal-disagreements.mdx` that pairs a child tax credit with a tariff ends: "The bundling is the point: bills like this are built to split the old coalition."
- The lecture plants a distinction and collects it. `packs/american-conservatism/lectures/01-what-it-believes.md`: "Notice that the glue comes in two kinds." Later: "I said Meyer's glue came in two kinds, one philosophical and one practical. Can you still say what each one was?"

##### Weak
**1. The tradition never meets its strongest outside critic; the critique exists only in the coach's notes** — rubric R10 · impact High
- Where: `packs/american-conservatism/lessons/03-cross-spectrum.mdx`; `packs/american-conservatism/assessments/03-cross-spectrum.yaml`
- Passage: "What divides them: progressivism generally treats traditional institutions (family structures, religious communities, gender roles) as objects of critique and reform; conservatism generally treats them as objects of conservation. This is the primary substantive disagreement."
- Why it under-teaches: That is the whole border with conservatism's main critic. The objective promises "where each tradition's strongest critique of conservatism lands" and the free response asks for one "in its strongest form", but the only statement of it is in the socratic_seed ("conservation of inherited institutions has historically meant conservation of inherited hierarchies and exclusions"). The progressivism pack drills this charge; here it is never put, so never answered.
- What a veteran professor would do: Put the charge to the tradition in its own pack, at the Burkean presumption. Lesson 1 (`packs/american-conservatism/lessons/01-what-it-believes.mdx`) has the material: Kirk's canon that "civilized society requires orders and classes", which his 1993 list drops. Ask why he cut it, and by what test a Burkean tells inherited wisdom from inherited power. Give the tradition's best reply (Burke the "reformer on India, Ireland, and America"), then the critic's rejoinder, and stop. A historical instance needs a sourced case.

**2. Lesson 1 names about thirty people, and the case behind the tradition's central claim is a clause** — rubric R2 · impact High
- Where: `packs/american-conservatism/lessons/01-what-it-believes.mdx`
- Passage: "*Reflections on the Revolution in France* (1790), written while most English observers still admired the Revolution, predicted its descent into terror and military despotism, and made the classic case against politics-by-first-principles: defending instead the slow work of inherited institutions."
- Why it under-teaches: The pack's hard idea is that institutions "encode knowledge that abstract reasoning cannot reproduce". Burke's forecast is its best evidence and it passes in a participle, so the learner can recite the claim and cannot test it.
- What a veteran professor would do: Tell 1790 as Burke lived it, before he knew the ending. Ask what the reader would have forecast, then give his forecast and his reason from the *Reflections* (in sources; needs a sourced quotation). Pay for it by cutting the Adams–Tocqueville–Hawthorne lineage and the Reader's Digest, John Birch and Santelli asides. Then vary the licensing-board QuickCheck once: the boards are five years old, not a century.

**3. The question that makes the streams derivable is buried in a QuickCheck explanation** — rubric R7 · impact Medium
- Where: `packs/american-conservatism/lessons/02-internal-disagreements.mdx`
- Passage: "The fastest sorting test for the three streams is their answer to the question 'who settles cultural questions, and how?'"
- Why it under-teaches: Each stream first arrives as "Core commitment", a list of names and bulleted "Key claims": a briefing to memorise. The question the positions follow from appears a third of the way in, only for readers who open an answer. The Ahmari–French fight that opens the lesson is that question in a live case, and it is dropped.
- What a veteran professor would do: Open on Ahmari against French (neutral rules against "fighting to win") and ask the sorting question of that fight before any stream is named. Let the learner predict a third answer, then meet it ("the parish, the family, and the local school"). Name the streams afterward, and close on the two men.

**4. The streams' own books are name-checked, never read** — rubric R5 · impact Medium
- Where: `packs/american-conservatism/lessons/02-internal-disagreements.mdx`
- Passage: "Contemporary intellectual figures: Yoram Hazony, Sohrab Ahmari, Gladden Pappin, Adrian Vermeule (in some moods), the *American Affairs* circle, [[person:jd-vance]] (politically), Marco Rubio (in some speeches), Reihan Salam."
- Why it under-teaches: Eight names with insider hedges give a learner nothing to reason with, and the stream's founding book gets "makes this case at book length". Of the seven works the lesson cites, it quotes one phrase, Ahmari's.
- What a veteran professor would do: One voice per stream and one short passage each from Deneen, Will and Hazony (in sources; needs sourced quotations), with a question only the passage answers: in this sentence, who is supposed to act? Cut each roll-call to the author quoted.

**5. The lesson sets a standard ("from its argument alone") and then tests titles and authors** — rubric R6 · impact Medium
- Where: `packs/american-conservatism/lessons/03-cross-spectrum.mdx`
- Passage: "If you can place a book on that continuum from its argument alone — without checking the author's politics — you understand this lesson."
- Why it under-teaches: The MatchUp that follows pairs "Why Liberalism Failed (Deneen, 2018)" with "Traditionalist conservatism": recall of labels the lesson has just supplied, the opposite of the skill it names.
- What a veteran professor would do: Strip the names. Give four unattributed statements of the arguments (the lesson's own paraphrases will do; real passages need sourced quotations) and ask which tradition wrote each. A learner who cannot tell Lilla from Deneen has proved the lesson's thesis on themselves. Put it before the borders are explained.

##### Listening version
Three strong scripts: promise and map, pauses before reveals, a planted recall, the steel-man pause, a close on the opening image. Lecture 1 is counted lists from end to end (six commitments, five thinkers, three streams, four developments, three readings, five keeps), so the listener carries tallies, not a case. Each stream's "who" is a roll-call, as in `packs/american-conservatism/lectures/02-internal-disagreements.md`: "Who speaks for it? Yoram Hazony. Sohrab Ahmari, whose essay opened this lecture. Gladden Pappin. Reihan Salam. And, in politics, JD Vance."

##### Assessment
Lessons 2 and 3 are mostly transfer; `packs/american-conservatism/assessments/03-cross-spectrum.yaml` q1 ("What can you safely infer about the speaker's ideology?", answer "Very little") is a model. `packs/american-conservatism/assessments/01-what-it-believes.yaml` is weaker: q1 and q2 are recall with throwaway distractors ("He converted to Catholicism late in life."; "Republicans and Democrats."), and the right answer is far the longest choice in q1 and q3.

##### Video
`packs/american-conservatism/videos/03-cross-spectrum.md` does what the standard asks: one example (the dying lodges) carries "Identical votes can conceal opposite premises." The other two compress the lesson section by section; `packs/american-conservatism/videos/01-what-it-believes.md` states the support-or-displace test without the governor's child benefit that makes it usable. `_intro.md` is sound.

##### Rewrite candidate
- Where: `packs/american-conservatism/lessons/01-what-it-believes.mdx`
- Passage: "**Inheritance of accumulated wisdom.** "Society is indeed a contract," Burke wrote in 1790 — but not a contract among the currently living: "a partnership not only between those who are living, but between those who are living, those who are dead, and those who are to be born." Institutions refined by generations of experience encode knowledge that abstract reasoning cannot reproduce. The presumption favors reform that respects the inherited structure over revolution from first principles — not opposition to change (Burke: "a state without the means of some change is without the means of its conservation") but skepticism of *root-and-branch* change."
- The rewrite should: Start with the lesson's own licensing-board case and make the reader decide before any Burke. Then read the contract sentence slowly (what work do "those who are dead" do?), state the presumption, vary one fact, and put the hardest case to it: an inherited arrangement that encoded power, not knowledge.

##### Other
- Lessons 1 and 3 declare `perspectives:` but give the streams no voice of their own (a closing bullet list in lesson 1), so the critic has no slot either.
- All three lectures close on their opening case; no reading version does. `packs/american-conservatism/lessons/03-cross-spectrum.mdx` could end by putting the usury cap to lesson 2's streams (who co-sponsors it, who votes no, on what premise) in place of "declare a position at `/me/positions/new`".

#### american-progressivism — American Progressivism

level: intermediate · reading level: 3 · contested: yes · lessons: 3

**Scores:** R1 3 · R2 2 · R3 3 · R4 3 · R5 1 · R6 4 · R7 4 · R8 2 · R9 4 · R10 3 · R11 3 · R12 3

##### Strong
- One local decision turns the family's deepest split into something the learner reasons through. `packs/american-progressivism/lessons/02-internal-disagreements.mdx`: "Predict how a New Deal liberal and an identity-justice progressive each argue — using each stream's own logic, not a caricature." A later check has the learner read the issue table for themselves.
- Lesson 3 gathers four borders into one usable rule, then tests it on a new case. `packs/american-progressivism/lessons/03-cross-spectrum.mdx`: "With conservatism the argument is about *change*; with libertarianism, about *markets*; with socialism, about *how far correction goes*."
- The lecture is rebuilt for the ear, not re-voiced. `packs/american-progressivism/lectures/01-what-it-believes.md`: "Six is a lot to carry by ear, so take them in three pairs."

##### Weak
**1. No progressive is ever quoted, and the tradition's central argument is named, not run** — rubric R5 · impact High
- Where: `packs/american-progressivism/lessons/01-what-it-believes.mdx`
- Passage: "The "veil of ignorance" thought experiment grounded a vision of justice as fairness, where principles are chosen by hypothetical contractors who don't know their own social position."
- Why it under-teaches: The reader learns the phrase, not what the contractors would choose or why. The libertarianism pack runs Nozick's Chamberlain argument for a full paragraph and states Rawls's difference principle, which this pack never does. Across three lessons no sentence of Croly, Dewey, Roosevelt, Rawls, Coates, Sandel or Reich appears. The thinkers are five index-card entries in sentence fragments ("Foundational for the early-1900s progressive movement."), checked by a MatchUp that hands the same phrases back.
- What a veteran professor would do: Run the veil before naming it, on the lesson's own case: choose how the two states fund their schools without knowing which district your child will be born in. Then name Rawls and quote him (in sources; needs a sourced quotation). Do the same for Roosevelt: put a sentence of the Commonwealth Club Address on the page (not yet in sources; needs a sourced quotation) and ask what "precondition" commits him to. Send the other thinkers to a table.

**2. The pack rehearses the charge against conservatism four times and gives the reply one sentence; its own hardest outside case is a parenthesis** — rubric R10 · impact High
- Where: `packs/american-progressivism/lessons/01-what-it-believes.mdx`; `packs/american-progressivism/lessons/03-cross-spectrum.mdx`
- Passage: "Conservatives, of course, contest each of these claims."
- Why it under-teaches: A section, a Checkpoint ("Reconstruct the progressive reply"), assessment q3 and a video scene all rehearse the prosecution of the Burkean presumption; nothing rehearses the answer. Lesson 3's objective ("the strongest critiques each tradition brings against progressivism") is met by "(Burkean caution, libertarian price signals, socialist ownership questions, communitarian belonging)".
- What a veteran professor would do: Run the symmetry test on the pack's own facts straight after the filibuster Checkpoint. In `packs/american-progressivism/lessons/02-internal-disagreements.mdx` the New Deal liberal defends universal programs because they "retain massive support": is that an argument from longevity? The abundance critique there says "procedural rules progressives themselves authored" now block building: does "inheritance earns scrutiny, not the benefit of the doubt" apply to those? Then give the traditionalist's charge the length the progressive's got, and withhold the verdict.

**3. The streams attack and nobody answers; the one case all three read differently is never carried** — rubric R10 · impact High
- Where: `packs/american-progressivism/lessons/02-internal-disagreements.mdx`; `packs/american-progressivism/assessments/01-what-it-believes.yaml`
- Passage: "**Against civic-republicanism:** it is too philosophical, too disconnected from the bread-and-butter issues that actually organize working-class politics. Important academically; less useful politically."
- Why it under-teaches: That is a dismissal, not a strongest case, and it gets no reply. Nor does the sharpest charge in the lesson, that the New Deal "excluded most Black workers by design": the New Deal liberal's answer ("tragic compromises that subsequent legislation has corrected") appears only in assessment explanations, never in the lesson. The empirical question (do universal programs reach the injured?) is never separated from the value question (is something owed to them specifically?).
- What a veteran professor would do: Carry Social Security in 1935 as the lesson's one case: who was left out, whose votes the bill needed, what later Congresses changed (the assessment has these), then each stream's reading and one rejoinder each. Then vary one fact in the down-payment case: suppose the universal program did close the racial wealth gap. Does the identity-justice progressive still object?

**4. Clinton's question opens lesson 2 and is never put to the three streams** — rubric R1 · impact Medium
- Where: `packs/american-progressivism/lessons/02-internal-disagreements.mdx`; `packs/american-progressivism/lectures/02-internal-disagreements.md`
- Passage: "if we broke up the big banks tomorrow, would that end racism? Would it end sexism? The crowd shouted no."
- Why it under-teaches: The best hinge question in the pack is answered by a crowd and left as scenery. The lecture closes "You can now give it in three voices" and never gives them.
- What a veteran professor would do: Ask the learner to answer Clinton before any stream is named. After each profile, return: how does this stream answer her, and what does it say the crowd missed? Make the three answers the close.

##### Listening version
The best rethinking for the ear in this group: six commitments regrouped as three pairs, a planted tension recalled later ("Think back to the six commitments, and to a tension I asked you to hold on to."), and in lecture 2 a sort-by-ear of four claims. One real weakness in `packs/american-progressivism/lectures/01-what-it-believes.md`: the steel-man pause sets the Burkean presumption against the progressive one, but the lecture has argued only the progressive side. For the other, the listener has "Conservatives contest each of those three claims."

##### Assessment
Lessons 2 and 3 are mostly transfer, and `packs/american-progressivism/assessments/02-internal-disagreements.yaml` q5 is the best free response in these packs: "state what each stream would have to concede for a synthesis position on reparations to be possible." `packs/american-progressivism/assessments/01-what-it-believes.yaml` is the weak one: q2 is list recall ("Which of these did the New Deal NOT include?"), q1's distractors are filler ("Hamiltonian commercialism and Jacksonian honor culture."), and q4 tests the Social Security exclusion, which lesson 1 mentions only in a closing bullet.

##### Video
All three are the lesson compressed scene by scene, with no example carried: `packs/american-progressivism/videos/02-internal-disagreements.md` gives each stream a scene and omits the down-payment case that makes them argue. `packs/american-progressivism/videos/01-what-it-believes.md` repeats the pack's asymmetry in small: the progressive charge gets a scene and a key line ("longevity is evidence of survival, not of wisdom"), and the other side gets "Conservatives contest each of these claims." `_intro.md` is sound.

##### Rewrite candidate
- Where: `packs/american-progressivism/lessons/01-what-it-believes.mdx`
- Passage: "Franklin Roosevelt (1882-1945) — not a theorist but the architect of the [[term:new-deal]] coalition. Roosevelt's framing in the 1932 Commonwealth Club Address treated economic security as a precondition for democratic citizenship. The New Deal — Social Security, NLRB, FDIC, securities regulation, public works — was both a response to crisis and a positive vision of economic citizenship." and "John Rawls (1921-2002) — *A Theory of Justice* (1971). Provided the canonical philosophical framework for modern liberal political thought. The "veil of ignorance" thought experiment grounded a vision of justice as fairness, where principles are chosen by hypothetical contractors who don't know their own social position. Foundational for late-20th-century progressive political philosophy."
- The rewrite should: Open with the reader choosing school-funding rules for the lesson's two states without knowing their own district, then name the veil and say what Rawls argues people would choose (sourced). Put one sentence of the Commonwealth Club Address on the page and read "precondition". End with the question Nozick's Chamberlain case puts back, so the argument is seen to have an opponent.

##### Other
- `packs/american-progressivism/lessons/01-what-it-believes.mdx` has no closing section on what is unsettled and ends "The next lesson examines these in detail."; lessons 1 and 3 carry the three perspectives only as a closing bullet list or not at all.
- `packs/american-progressivism/assessments/01-what-it-believes.yaml` q4's explanation gives a figure ("roughly 65% of Black workers nationally") that no lesson contains.

#### libertarianism — Libertarianism

level: intermediate · reading level: 3 · contested: yes · lessons: 3

**Scores:** R1 4 · R2 4 · R3 4 · R4 3 · R5 4 · R6 4 · R7 5 · R8 3 · R9 3 · R10 4 · R11 4 · R12 4

##### Strong
- The cold open makes the learner commit, then uses the commitment. `packs/libertarianism/lessons/01-what-it-believes.mdx`: "if D1 was just, and every step from D1 to D2 was a free choice by people spending shares you yourself certified as fairly theirs, what exactly is unjust about D2?" The lecture (`packs/libertarianism/lectures/01-what-it-believes.md`) holds a long pause on it before "The argument's own answer is: nothing."
- Facts are split from values, and the split is tested. `packs/libertarianism/lessons/02-internal-disagreements.mdx`: "Where Rothbard says the state is *wicked*, Friedman says it is *inefficient* — a difference with teeth, because evidence could change Friedman's mind but not Rothbard's." A QuickCheck then supplies the evidence and asks whose case falls.
- One case, carried and returned to. `packs/libertarianism/lessons/03-cross-spectrum.mdx` opens on Argentina, says "Hold both readings; the case study returns below", reads its scoreboard table four ways, the critics' included ("the wins are real but selective"), and ends with a check that makes the learner fault both overclaims.

##### Weak
**1. Lesson 1 promises the strongest replies to Chamberlain; lesson 3 sends the learner to the library** — rubric R10 · impact High
- Where: `packs/libertarianism/lessons/01-what-it-believes.mdx`; `packs/libertarianism/lessons/03-cross-spectrum.mdx`; `packs/libertarianism/assessments/03-cross-spectrum.yaml`
- Passage: "You do not have to accept the argument — Lesson 3 will give you the strongest replies — but you cannot understand [[ideology:libertarianism]] without feeling its pull."
- Why it under-teaches: The pack's best teaching makes the learner feel the argument, and then no critic is allowed to push on it. Lesson 3 gives Cohen two clauses and says "A serious student should read the exchange"; the Rawlsian reply is a phrase in two closing lists; the hardest case ("a hungry person's 'voluntary' agreement") sits in the assessment's socratic_seed.
- What a veteran professor would do: Vary one fact in the Chamberlain case and ask again, three times; each variation is a critic. D1 was not just: Nozick's own clause, "rectified where past injustice can be shown". The fans' children are born into D2: the background-conditions reply (needs a sourced statement from Rawls). One party has nothing to trade but labor: Cohen's "formal, not real". Then the libertarian rejoinders (Brennan; the bleeding-heart reply already in lesson 2), and stop.

**2. Lesson 3 opens with eighteen figures and dates in one paragraph, two inflation units, and no starting point for poverty** — rubric R9 · impact Medium
- Where: `packs/libertarianism/lessons/03-cross-spectrum.mdx`; `packs/libertarianism/lectures/03-cross-spectrum.md`
- Passage: "monthly inflation, which peaked at 25.5 percent in December 2023 after an initial devaluation, fell to between 2 and 2.5 percent by late 2025, with the annual rate down from a peak near 289 percent (April 2024) to roughly 31 percent; the government posted Argentina's first primary fiscal surplus since 2010; the poverty rate spiked brutally to 52.9 percent in the first half of 2024 before falling to 31.6 percent by mid-2025"
- Why it under-teaches: No reader holds this, and monthly and annual inflation share a sentence. The later Checkpoint's answer rests on poverty falling "below where Milei found it", a level the lesson never states, so the reader cannot check either op-ed against the record.
- What a veteran professor would do: Do what this lesson's own lecture does: "Here are four early numbers", one to a sentence, rounded ("nearly 53 percent"). Hold one unit, the monthly rate, and state the poverty rate Milei inherited (needs a sourced figure). Before the poverty number, ask: prices went from rising 25 percent a month to about 2; what do you expect happened to poverty in the first six months? The forecast first, then the data.

**3. The narrator defends the tradition before any critic has spoken, and one line carries a verdict** — rubric R10 · impact Medium
- Where: `packs/libertarianism/lessons/01-what-it-believes.mdx`; `packs/libertarianism/lessons/03-cross-spectrum.mdx`
- Passage: "its modern policy agenda (immigration liberalization, drug-war abolition, criminal-justice reform) is heavily about people other than its median adherent."
- Why it under-teaches: "What libertarianism is not" is four paragraphs of unattributed rebuttal, and neither sister pack gets an equivalent. In lesson 3, "The honest version is: never the presidency, repeatedly the argument" treats adoption as persuasion, and the lecture makes it a key line. A learner absorbs a favourable frame as fact.
- What a veteran professor would do: Attribute, and let the critic go first: one sentence of the charge, then what libertarians answer. State the scoreboard as fact (never above 3.3 percent; five lines carried into law by others) and leave whether that is winning the argument as a question, as the four readings of the table already do.

**4. Seven thinkers and as many new terms in one section, sealed by a matching drill** — rubric R4 · impact Medium
- Where: `packs/libertarianism/lessons/01-what-it-believes.mdx`
- Passage: "Buchanan, working the opposite temperament, founded public choice economics (*The Calculus of Consent*, 1962, with Gordon Tullock): analyze politicians and bureaucrats as the self-interested actors they are — "politics without romance," as he summarized the program — rather than as benevolent correctors of market failure."
- Why it under-teaches: The organising idea is excellent ("each thinker contributes a *different kind* of argument"), but of the six moves only Hayek against Nozick is exercised. The harm principle, public choice, the entitlement theory and the difference principle each arrive as a name and a definition, and the MatchUp hands the definitions back.
- What a veteran professor would do: Carry the hair braider already in the lesson (a $2,000 fine, 1,500 hours of training) through the canon, and name each idea after using it. Mill: who is harmed? Hayek: what can the board not know? Buchanan: who asked for 1,500 hours, and why? Nozick: whose rights? Each term then arrives as a label for a move the reader has just made.

##### Listening version
The best three scripts in this group. Lecture 1 opens on the case and waits before the reveal. `packs/libertarianism/lectures/02-internal-disagreements.md` tells Nozick's derivation as four ordered steps and plants its own recall ("Hold on to that. You will need it in a few minutes."). Lecture 3 repairs the page's number problem: four labelled figures, one to a paragraph, rounded. One flaw: `packs/libertarianism/lectures/01-what-it-believes.md` repeats the unkept promise ("The third lecture in this series gives the strongest replies to it.").

##### Assessment
`packs/libertarianism/assessments/02-internal-disagreements.yaml` is the best of the nine: distractors are named confusions and the explanation says so ("Option (a) is Hobbes, not Nozick"), and q4 asks which single question separates two streams. In `packs/libertarianism/assessments/01-what-it-believes.yaml` the first three questions are recall with giveaway distractors ("Pacifism in all circumstances."; "Which of these is NOT a libertarian position on civil liberties?"). `packs/libertarianism/assessments/03-cross-spectrum.yaml` q5 is a strong prompt, but its seed contains teaching the lesson owes the learner.

##### Video
`packs/libertarianism/videos/01-what-it-believes.md` opens on Chamberlain and the question, which is right, then spends four scenes compressing the rest; one scene varying the case would serve the viewer better. `packs/libertarianism/videos/03-cross-spectrum.md` keeps the decimals the lecture rounded ("Monthly inflation peaked at 25.5 percent in December 2023, and fell to between 2 and 2.5 percent by late 2025.") and carries four ideas in five scenes. `packs/libertarianism/videos/_intro.md` opens on a label, with its hook ("a basketball star and a box of quarters") a scene later.

##### Rewrite candidate
- Where: `packs/libertarianism/lessons/03-cross-spectrum.mdx`
- Passage: "The unbridgeable divide is property. G. A. Cohen's *Self-Ownership, Freedom, and Equality* (1995) — the sharpest socialist engagement with Nozick — argues that taking self-ownership seriously does not yield capitalist property in the external world, and that "liberty" for the propertyless is formal, not real. Jason Brennan's *Why Not Capitalism?* (2014) answers in kind. A serious student should read the exchange; it is the deepest single fault line on the spectrum, and both sides are at their best in it."
- The rewrite should: Deliver what lesson 1 promised. Bring Chamberlain back, change one fact at a time (an unjust D1; the next generation; a fan with nothing to sell but labor), and let Rawls and Cohen each speak in a sourced sentence before Brennan and the bleeding-heart stream reply. End on the question the exchange leaves open, not on a reading recommendation.

##### Other
- `packs/libertarianism/lessons/03-cross-spectrum.mdx`: the Checkpoint answer says poverty fell "below where Milei found it"; the lesson never gives that level.
- `packs/libertarianism/lessons/03-cross-spectrum.mdx`, alone in this pack, has no closing section on what is unsettled and ends on "declare a position at `/me/positions/new`"; its lecture ends on the case.
- `packs/libertarianism/lessons/02-internal-disagreements.mdx` rests Friedman's empirical case on a clause about "medieval Iceland's decentralized legal order"; how that order ended is only in `packs/libertarianism/assessments/02-internal-disagreements.yaml` ("submission to Norway in the 1260s"). It deserves telling as a case (needs a sourced case).

#### socialism — Socialism

level: intermediate · reading level: 3 · contested: yes · lessons: 3

**Scores:** R1 3 · R2 3 · R3 3 · R4 3 · R5 3 · R6 3 · R7 4 · R8 2 · R9 3 · R10 4 · R11 4 · R12 3

##### Strong
- R10 done properly. The tradition faces its hardest case and may not dodge it, and the exchange runs three moves: critic, the democratic socialist's two-part reply, the critic's rejoinder through Przeworski. `packs/socialism/lessons/02-internal-disagreements.mdx`: "The critic's question — is that coincidence, or does total economic power *require* total political power, as Hayek claimed? — deserves a straight answer, not a subject change." The critics are held to their limit too ("Mises won the argument he started."), and a check carries a symmetry test: "(Note the symmetry: "Denmark proves socialism works" commits the same family error in the other direction.)"
- A source that overturns a claim instead of decorating it. `packs/socialism/lessons/01-what-it-believes.mdx` sets a Danish prime minister against Sanders's use of Denmark: "Denmark is far from a socialist planned economy. Denmark is a market economy."
- One real commit-before-teach, `packs/socialism/lessons/03-cross-spectrum.mdx`: "Commit to a guess before you look; the size of your miss is the lesson." And `packs/socialism/lectures/02-internal-disagreements.md` asks at the hinge, before the answer: "Does it touch a worker-owned firm that sells in a real market?"

##### Weak
**1. The believer's own argument is the thinnest thing in "What socialism actually believes"** — rubric R10 (also R2, R8) · impact High
- Where: `packs/socialism/lessons/01-what-it-believes.mdx`
- Passage: "Profit, on this account, is not a reward for thrift or risk but unpaid labor time, which makes exploitation a structural feature of the wage relation rather than a misfortune of bad employers."
- Why it under-teaches: Surplus value, the argument that makes people socialists, gets three abstract clauses, no case and no analogy, and its rebuttal arrives in the next sentence. In Lesson 2 the critic gets steel, rails and tractors and a quoted Hayek. A learner can sort the four families and still not say what 914,191 voters thought was wrong.
- What a veteran professor would do: Take one of the cold open's garment workers through a day on invented, labelled figures: her wage, what the day's work sells for, who decides about the difference. Ask whose it is before the term appears. Then bring the critic's reply (thrift, risk, the 1870s) as a second voice, not the narrator's caveat. G. A. Cohen's *Why Not Socialism?* is in Lesson 3's sources and used nowhere; a passage in his voice belongs here (needs a sourced passage).

**2. The calculation problem is explained before the reader has tried to plan anything** — rubric R1 (also R6) · impact High
- Where: `packs/socialism/lessons/02-internal-disagreements.mdx`
- Passage: "Grant the planners every virtue — incorruptible, tireless, devoted to the common good — and the problem remains, because it is a problem of arithmetic, not motivation."
- Why it under-teaches: The conclusion is handed over before the arithmetic. The first check comes after Mises and Hayek are both explained and asks for them back, so the reader never discovers that asking people what they want fails.
- What a veteran professor would do: Seat the reader on the board first: you hold this year's steel; rails, bridges or tractors; no prices exist; what do you go on? Credit the answer most will give, a survey of what people need (it works for bread and shoes, as the lesson's own check answer says), show where it stops, and name Mises afterward. Ask again after Lange's scheme, before the three failures.

**3. Assessment 01 keys an answer that contradicts the lesson's map** — rubric R6 · impact High
- Where: `packs/socialism/assessments/01-what-it-believes.yaml`
- Passage: "The distinction between democratic socialism (markets + extensive social provision + worker rights) and 20th-century state socialism (state ownership + single-party rule)."
- Why it under-teaches: The lesson separates democratic socialism (substantial social ownership) from social democracy (a private market economy, civilised); the keyed answer defines the first as the second. The distractors are not confusions anyone holds ("There's no meaningful distinction; all socialism is the same."), and both video stops use these questions.
- What a veteran professor would do: Build q1 to q3 like the file's own q4: one case, one dial changed. Draw distractors from the lesson's named errors (high taxes are socialism; Nordic means democratic socialist; an elected socialist descends from the Leninist branch).

**4. Lesson 3 builds one case deep, then teaches the borders without it** — rubric R2 (also R3) · impact Medium
- Where: `packs/socialism/lessons/03-cross-spectrum.mdx`
- Passage: "With [[ideology:libertarianism]] the border is a cliff. Libertarians treat private property as a pre-political right and the market as freedom's natural form; socialists treat property regimes as political artifacts that can be redesigned."
- Why it under-teaches: After a 367-word paragraph on five planks, the borders arrive as paired abstractions, with Piketty, Polanyi, Hayek and Friedman a paragraph or a clause each, and Mamdani does not return until the close. The learner is told where the lines are and never watches one drawn through a case.
- What a veteran professor would do: Carry the planks across each border. On the rent freeze ("price regulation of private property"), what does a progressive, a national conservative and a libertarian accept or refuse, and why? Then change one fact (the city buys the buildings) and ask whose answer moves.

**5. The Marx quotation is never read, though the lesson holds the fact that tests it** — rubric R5 · impact Medium
- Where: `packs/socialism/lessons/01-what-it-believes.mdx`
- Passage: "Politics, law, and official morality, Marx argued, largely track the interests of whoever owns the productive apparatus: "The executive of the modern state is but a committee for managing the common affairs of the whole bourgeoisie.""
- Why it under-teaches: The line is paraphrased in advance and then left, as Debs's credo is later. Yet it is what Bernstein and Luxemburg fight over one section on.
- What a veteran professor would do: Ask what "but" rules out. Then set against it the lesson's own later fact, the New Deal enacting "much of the Socialist platform's social-insurance agenda": does that refute the sentence (Bernstein) or confirm it as a concession that kept the system (Luxemburg)?

##### Listening version
All three are talks rethought for the ear: think-pauses precede reveals, each has a recall prompt and one unanswered steel-man pause, and all return to the opening scene, which the pages do not. Weakness: stacked ranges, `packs/socialism/lectures/02-internal-disagreements.md`: "Modern archival scholarship puts the excess deaths between roughly 5.5 and 8.7 million. About 3.5 to 3.9 million of those were in Ukraine, where the famine is called the Holodomor." Four numbers in two sentences.

##### Assessment
02 and 03 are strong on substance: 02 q3 ("Planning 2.0") is real transfer with each distractor diagnosed, and 03's seed makes the evidence discriminate ("ask what the OTHER reading predicts differently about the same event"). Two leaks: in 01 every key is (b), in 02 every key is (a), and in all seven of those questions the keyed answer is the longest choice.

##### Video
All three walk the lesson (5, 4 and 5 scenes against 6 sections). `packs/socialism/videos/03-cross-spectrum.md` covers Mamdani, the planks, two readings, three borders and the Nordic table in about 355 words, so a border gets one sentence: "With libertarianism the border is a cliff: the status of property." Its one idea is the plank sort. The hand-offs do say what the lesson adds.

##### Rewrite candidate
- Where: `packs/socialism/lessons/01-what-it-believes.mdx`
- Passage: "Second, **surplus value**, the analytical core of *Capital* (1867). A worker is paid a wage; the worker's labor produces output worth more than that wage; the difference — surplus value — is kept by the owner of capital. Profit, on this account, is not a reward for thrift or risk but unpaid labor time, which makes exploitation a structural feature of the wage relation rather than a misfortune of bad employers. Mainstream economics abandoned the labor theory of value on which this rests in the 1870s — a genuine problem for the doctrine, and Lesson 2 gives the critics their full say — but the moral intuition underneath it (those who do the work should govern and benefit from it) survives in every socialist stream."
- The rewrite should: Follow one worker through one day before any term, ask the reader whose the difference is, and only then name surplus value. Let the adherent's case stand, then bring the economist's objection as a named second voice, and leave the reader holding both.

##### Other
- Lessons 1 and 3 declare three perspectives in frontmatter but have no PerspectiveTabs; in Lesson 1 the three never speak.
- "decommodified" is used undefined in Lesson 1 ("merely a decommodified slice").
- Number walls (R9): one sentence in Lesson 1 carries nine figures ("about 6,500 members in 2014, a self-reported peak near 95,000 in 2021" and on), and Lesson 3's first-year paragraph carries twenty; a four-row table of plank, who had to agree, and status would teach the constraint.
- Lesson 3 ends on plumbing ("declare one at `/me/positions/new`") and rates the Nordic model in the narrator's voice ("the most successful *social democracy* on record").

#### communitarianism — Communitarianism

level: intermediate · reading level: 3 · contested: yes · lessons: 3

**Scores:** R1 2 · R2 2 · R3 2 · R4 2 · R5 1 · R6 3 · R7 2 · R8 1 · R9 2 · R10 2 · R11 2 · R12 2

##### Strong
- The near-miss check in Lesson 1 leaves the learner a test they can carry. `packs/communitarianism/lessons/01-what-it-believes.mdx`: "The test: does the argument treat the shared practice itself as the good, or as a means to something else?"
- Lecture 1 repairs much of what its page lacks: it opens on a question, regroups six commitments as three plus a diagnosis and two conclusions, and slows down on the one hard word. `packs/communitarianism/lectures/01-what-it-believes.md`: "Constituted. [beat] Hold on to that word. It means made up of."
- Two assessment items are transfer of a high order: 01 q4 (a library replaced by book vouchers) and the seed in `packs/communitarianism/assessments/02-internal-disagreements.yaml`: "If the empirical record came back showing universal programs build no more solidarity than targeted ones, which stream's position would be more damaged?"

##### Weak
**1. The tradition never meets a critic from outside, and its own hardest case is raised and dropped** — rubric R10 · impact High
- Where: `packs/communitarianism/lessons/02-internal-disagreements.mdx`
- Passage: "Then ask about same-sex marriage, school vouchers, or immigration, and the consensus shatters along lines that look suspiciously like the ordinary left-right divide the tradition claims to transcend."
- Why it under-teaches: A sharp student asks this in week one: if one core yields opposite answers on every cultural question, what work is the core doing? The lesson never answers, and Lesson 1 had dismissed it by assertion ("Not just "left vs. right" with extra steps."). Lesson 3's objectives promise "the strongest critiques each brings against communitarianism", but no liberal or libertarian speaks, Rawls's reply sits in an aside, and the liberal worry appears once, as a wrong answer labelled "the authoritarian misreading". The streams lodge complaints against each other and none gets a reply.
- What a veteran professor would do: Make that sentence the spine of Lesson 2: put it to each stream and print each reply. In Lesson 3 give the liberal (Rawls 1993 is already in the sources) and the libertarian a Perspective each at full strength, and let a communitarian answer (needs sourced passages). Add the symmetry test the table invites: you accept "The state should not be neutral" when it backs institutions you value; do you accept it when the other stream governs?

**2. No sentence by any communitarian is ever put in front of the reader** — rubric R5 (also R2) · impact High
- Where: `packs/communitarianism/lessons/01-what-it-believes.mdx`
- Passage: "Alasdair MacIntyre (1929–2025) — *After Virtue* (1981) is the foundational text. MacIntyre argued that modern moral discourse has become incoherent because we've lost the shared frameworks (Aristotelian and Thomist virtue ethics, social roles tied to functioning communities) that gave moral terms their meaning."
- Why it under-teaches: Across three lessons that promise the tradition "as adherents would themselves state them", the longest quotation from an adherent is two words ("unencumbered self"). Five thinkers arrive as reference entries, and a book becomes one sentence the reader cannot test. Nine books are in the sources and none is opened.
- What a veteran professor would do: Choose one thinker and one page. Put a paragraph of Sandel on the encumbered self, or MacIntyre's own opening illustration, in front of the reader and go clause by clause with a question only the text answers (needs a sourced passage). Cut the other four to a clause each where their idea is used.

**3. The pack's hardest idea has no case and no analogy** — rubric R8 (also R1, R4) · impact High
- Where: `packs/communitarianism/lessons/01-what-it-believes.mdx`
- Passage: "**The self is constituted by community membership, not prior to it.** Liberal political philosophy from Locke through Rawls treats individuals as primary and asks how they should associate — see [[term:liberalism]] for the broader tradition."
- Why it under-teaches: A bolded claim, then abstraction, then five more bolded commitments before the first check. Everything turns on "constituted" and the page never shows it; there is no analogy in any of the three lessons. The reader can recognise the sentence but cannot reason from it.
- What a veteran professor would do: Use the one example the lesson's own lists repeat: language. Ask before any definition whether the reader chose their first language, and whether they could have weighed that choice without one. Then name the claim. Say where it breaks (you can learn another language and leave; can you leave a family that way?), which hands the reader the liberal reply.

**4. Lesson 2 hands over a table of positions the learner could have derived** — rubric R3 (also R1, R7) · impact Medium
- Where: `packs/communitarianism/lessons/02-internal-disagreements.mdx`
- Passage: "Reading the table: which policy draws *strong support* from all three streams?"
- Why it under-teaches: Each stream is set out as "Core commitment", figures, five bullets of "Key claims" and "Disagreements", then 36 cells of unsourced verdicts (8 of them "Mixed"), then a check that asks the reader to find a row. The reasoning is in the explanation, after the answer.
- What a veteran professor would do: After "The same question, three answers", the lesson's best device, withhold the table. Give the child allowance and ask the reader to predict each stream's position from what it most wants recovered. Then vary one fact (means-test it; route it through congregations; swap it for free college) and ask which stream drops out.

**5. Lesson 3 opens on a real case and does not use it** — rubric R2 (also R12) · impact Medium
- Where: `packs/communitarianism/lessons/03-cross-spectrum.mdx`
- Passage: "Two nearly identical policies, two opposed coalitions — and one shared justification available to both: families are institutions worth supporting as such, not just households to means-test."
- Why it under-teaches: The episode holds the lesson's real question: if the justification was open to both, why did the coalitions refuse to merge? The lesson turns instead to fifteen bullets of overlap across four neighbours, returns to the case as one item of five, and closes on a numbered list and "declare a position at `/me/positions/new`".
- What a veteran professor would do: Carry the two bills across all four borders: what a conservative, a progressive, a socialist and a libertarian each say for and against a monthly payment to every parent. Close back in February 2021 on the question the assessment's seed already asks, whether the framing changes policy design or "just supplies better rhetoric for a deal that interest alignment already made possible".

##### Listening version
Lecture 1 is a real talk; it holds the puzzle open ("How does one philosophy end up at both ends?") where the page answers it in the next sentence. Lecture 2 is the page's template voiced three times, so by the third stream the listener is hearing a form. Lecture 3 asks the ear to hold five counted lists, `packs/communitarianism/lectures/03-cross-spectrum.md`: "Again there are four points of contact." That is four, four, four, three, then five: twenty items on a walk.

##### Assessment
02 and 03 are strong: each distractor is another stream's actual critique and the explanations say so ("a near-miss because it targets the same stream from a different direction"). 01 q1 to q3 are recall with distractors nobody holds ("Communitarianism is anti-democratic."), and 01's seed answers its own question instead of probing. Across the pack the keyed answer is the longest choice in 11 of 12 questions.

##### Video
02 is the best of my ten lesson videos at being one idea: one question put to three streams. 01 and 03 compress. 01 never uses the stadium test, the one thing a viewer could carry away, and its hand-off advertises lists, `packs/communitarianism/videos/01-what-it-believes.md`: "It has the full list of shared commitments, the five foundational thinkers, and four things communitarianism is not."

##### Rewrite candidate
- Where: `packs/communitarianism/lessons/01-what-it-believes.mdx`
- Passage: "**The self is constituted by community membership, not prior to it.** Liberal political philosophy from Locke through Rawls treats individuals as primary and asks how they should associate — see [[term:liberalism]] for the broader tradition. Communitarianism treats community as primary and asks how individuals are formed within it. Sandel's *Liberalism and the Limits of Justice* (1982) made this critique systematically: the "unencumbered self" of Rawlsian theory is a fiction; actual selves come into being through families, neighborhoods, religious communities, languages, and shared traditions."
- The rewrite should: Begin with the reader's first language as something unchosen that they think with, and let them state the claim before "constituted" arrives. Put one sentence of Sandel on the page and read it. Say where the analogy breaks, so the liberal objection enters as a serious reply.

##### Other
- "in ways that the other ideologies in this pack do not" (Lesson 1) and pack.yaml's "the traditions in this pack" are leftovers from a combined pack; this pack has no other ideologies.
- Lesson 2's table attributes positions on abortion, same-sex marriage and immigration to schools of thought with no source.
- Putnam's evidence, the tradition's whole empirical case, is one sentence with no figure a reader can hold (needs a sourced figure).

#### political-psychology — How Citizens Make Up Their Minds

level: intermediate · reading level: 3 · contested: yes · lessons: 4

**Scores:** R1 2 · R2 3 · R3 3 · R4 3 · R5 2 · R6 4 · R7 4 · R8 4 · R9 2 · R10 4 · R11 4 · R12 4

##### Strong
- It reads as a course. Four recurring questions give every lesson one skeleton, and each closing hands the next lesson a question it needs, for example `packs/political-psychology/lessons/03-misinformation-and-the-backfire-saga.mdx`: "Two people can agree on every fact and still collide fiercely over what is right."
- Every scholarly view carries its own falsifier, which splits evidence from interpretation better than tabs alone. `packs/political-psychology/lessons/02-team-sports-and-motivated-reasoning.mdx`: "What would change it: consistent field evidence that stronger analytical skill narrows partisan gaps on identity-linked policy disputes."
- One analogy per hard idea, its break stated, and the break reused as recall. `packs/political-psychology/lectures/01-the-myth-of-the-informed-voter.md`: "Can you still name where the ox-weight crowd analogy breaks?"
- Candour about scope, `packs/political-psychology/lessons/04-moral-foundations-and-persuasion.mdx`: "Both the 2016 and 2020 studies partnered with progressive advocacy groups testing shifts in one ideological direction." All four lessons also use the recall pair, though six of the twelve model answers lead with authors, dates or figures and so model citing, not restating.

##### Weak
**1. The pack's signature experiment is described to the reader and never run on them** — rubric R1 (also R6, R5) · impact High
- Where: `packs/political-psychology/lessons/02-team-sports-and-motivated-reasoning.mdx`
- Passage: "**Task:** Judge whether a new skin-rash cream helped or worsened symptoms by comparing ratios in a four-cell table."
- Why it under-teaches: The result is given in the lesson's second sentence, and the four numbers appear nowhere: the figure describes a table in words. The reader never learns whether they would have compared ratios or raw counts, and never feels the pull the lesson is about. They learn that other people are biased.
- What a veteran professor would do: Open on the table itself under the cream label and one question: did it help? (Needs the paper's four cell values, or an invented table labelled as an illustration.) Credit the raw-count answer as the tempting one and show the ratio. Then show the same cells as the handgun ban and ask whether the reader checked this one harder or less hard. Only then report what 1,111 adults did; the existing panels become the debrief.

**2. The same holds for every effect in the pack: all 24 checks come after the telling** — rubric R1 (also R5) · impact High
- Where: `packs/political-psychology/lessons/03-misinformation-and-the-backfire-saga.mdx`
- Passage: "Imagine reading a list of obscure trivia statements on Monday—facts like the thigh bone being the longest bone in the body mixed with invented claims—and rating a blended list of repeated and new statements days later."
- Why it under-teaches: The reader is asked to imagine an experiment the lesson could perform. No survey item, puzzle, table or script is shown anywhere. Lesson 2 gives the thermometer's scale and then reports who respondents picture, without asking the reader; Lesson 4 explains both library-board positions before the reader has taken a side.
- What a veteran professor would do: Plant two trivia claims, unmarked, in Lesson 3's cold open and at the end of this section ask which of four feels true. In Lesson 2, before Druckman and Levendusky: rate the party that is not yours, 0 to 100; now, whose face did you see? That is their experiment with no fact added. In Lesson 4 have the reader pick a board member and say why, then name the foundation they used. Lecture 4 already shows the move: "Now guess how much all of that moves the average voter's choice."

**3. Two findings that look flatly contradictory are never posed as a puzzle** — rubric R6 (also R10) · impact Medium
- Where: `packs/political-psychology/lessons/02-team-sports-and-motivated-reasoning.mdx`
- Passage: "The science neither dismissed partisan identity nor declared citizens powerless against it; instead, newer studies pinned down where identity-protective math bites hardest and where cognitive haste or survey wording explains the pattern."
- Why it under-teaches: One study says more skill, more polarization; the next says more reflection, more accuracy. A thoughtful learner asks which it is, and this sentence is the lesson's answer. The hinge question lives only in the assessment's seed ("ask why extra effort can deepen splits on identity-charged charts"), and the three views then sit in parallel tabs.
- What a veteran professor would do: Stop at the join and ask what differs in what people were asked to do (a ratio table tied to a contested symbol, against judging whether a headline is true). Take the half-right answer, that the participants differed, by name. Then have each view say what it does with the other's study, as Lesson 4's factory-worker check already does.

**4. Figures are repeated as ritual, and the densest paragraph carries twelve** — rubric R9 · impact Medium
- Where: `packs/political-psychology/lessons/04-moral-foundations-and-persuasion.mdx`
- Passage: "Yet in a *Science* study published in 2016, Broockman and Kalla reported that a single 10-minute non-judgmental doorstep conversation with 501 voters in Miami-Dade County, Florida, shifted attitudes on nondiscrimination protections for at least 3 months, and three multi-site trials published in 2020 measured durable shifts persisting through final follow-up surveys averaging roughly 4.5 months later."
- Why it under-teaches: The opening paragraph holds twelve figures in three sentences. Lesson 4 gives "49" six times and "4.5 months" six; Lesson 3 gives "10,100" and "52" seven times each. Sample sizes are the least teachable numbers in a study and the most repeated, while how far attitudes moved at the door is never given a size.
- What a veteran professor would do: One number per finding, in a unit a person can hold, said once: forty-nine experiments, average effect nothing; one ten-minute talk, still visible three months on. After first mention say "Kahan's team". Spend the space on the instruments in Weak 1 and 2.

**5. The mechanism that rescues the voter in Lesson 1 is too abstract to reason from** — rubric R2 · impact Medium
- Where: `packs/political-psychology/lessons/01-the-myth-of-the-informed-voter.mdx`
- Passage: "Lupia compared voters who knew the provisions well with voters who knew very little of the text, checking whether uninformed voters knew one cue: where a visible interest group stood on each measure."
- Why it under-teaches: Which group, standing where, and what did a voter do with that? Without it "cue" is only a word, and the reader has to be told why the later "Citizens for Better Roads" case fails. Lesson 1 moves through eight works by twelve scholars; the one carrying the pack's argument gets three sentences.
- What a veteran professor would do: Tell it as a voter met it: the measures, the names on the mailers, the one thing a busy voter knew about who backed which, and the inference drawn (needs the sourced detail from Lupia 1994). Then vary one fact: same ballot, sponsor hidden. Pay for it by cutting Lippmann or Schattschneider to a clause.

##### Listening version
The structure is sound in all four: think-pauses before reveals, a recall prompt on each analogy and its break, one unanswered steel-man pause, a return to the opening image. Two weaknesses. Names per minute, `packs/political-psychology/lectures/02-team-sports-and-motivated-reasoning.md`: "In 2019, Iyengar, Yphtach Lelkes, Matthew Levendusky, Neil Malhotra, and Sean Westwood reviewed four decades of those ratings." A listener keeps none of the five. And each lecture voices the page's three tabs on one formula, so across four lectures the views blur.

##### Assessment
Mostly strong: 01 q3 and q4, 02 q3 and q4, 03 q1 and 04 q2 and q3 need transfer, every explanation walks each distractor, and 02's seed turns the learner's answer on itself ("if they treat bias as inescapable, ask why reflective thinkers spotted falsehoods better"). Weaker: the first question of 01, 02 and 04 recalls a study's result, with distractors that reverse the study instead of encoding a confusion, for example "Converse found voters tracked policy details well, whereas Lupia found ballot cues misled uninformed voters."

##### Video
All four have five scenes and walk the lesson in order, ending on a three-views scene. Video 2 is the missed chance: a screen is where the table could be shown and the viewer asked, and instead the first scene reports the result, `packs/political-psychology/videos/02-team-sports-and-motivated-reasoning.md`: "Relabeled as a concealed-handgun ban, the exact same numbers flipped the pattern."

##### Rewrite candidate
- Where: `packs/political-psychology/lessons/02-team-sports-and-motivated-reasoning.mdx`
- Passage: "In 2017, Dan Kahan, Ellen Peters, Erica Cantrell Dawson, and Paul Slovic gave 1,111 U.S. adults a four-cell table of experimental results and asked whether a treatment worked or made things worse. When the table described a new skin-rash cream, the people with the highest math scores answered accurately regardless of politics. When the exact same numbers were relabeled as a ban on carrying concealed handguns in public, the pattern flipped. High math skill no longer brought liberal Democrats and conservative Republicans closer to the right answer; the most numerate readers split furthest apart, each side reading the table to confirm its prior view."
- The rewrite should: Show the table and ask the reader before any name appears, relabel it and ask again, then report the study as what 1,111 other people did with the question the reader just answered. Authors and sample size come after the experience, once.

##### Other
- Lesson 4: "Neither profile is superior; both protect real civic goods and carry real blind spots." is itself a verdict of parity; what the evidence supports is the sentence before it ("The research warrants neither verdict.").
- Lesson 4's cold open reads as one conversation with 501 voters ("a single 10-minute non-judgmental doorstep conversation with 501 voters").

### Policy issues

#### taxes — Federal Taxes

level: intermediate · reading level: 3 · contested: yes · lessons: 3

**Scores:** R1 3 · R2 3 · R3 4 · R4 3 · R5 2 · R6 3 · R7 4 · R8 3 · R9 3 · R10 4 · R11 4 · R12 3

##### Strong
- Lesson 1 opens on a problem, solves it with one worked taxpayer, then changes one fact (`packs/taxes/lessons/01-how-it-works.mdx`: "Your taxable income is exactly $50,400 (single, 2026). You earn one more dollar."), and says what the simulator should have shown ("watch the tax total: it never jumps").
- Incidence is used before it is named: the pay-stub Checkpoint comes five sections before the term, and the lecture says so (`packs/taxes/lectures/01-how-it-works.md`: "Economists have a name for what we just asked.").
- Lesson 2 has each camp own its hardest case in its own voice (`packs/taxes/lessons/02-the-strongest-cases.mdx`: "I do not claim cuts pay for themselves; Kansas and the TCJA's own two-of-41-points feedback bury that claim, and I own both."). Lesson 1's three dials return as Lesson 3's four commitments.

##### Weak
**1. Elasticity, the quantity every camp's bet turns on, arrives as a decimal and is never worked** — rubric R4, R9 · impact High
- Where: `packs/taxes/lessons/02-the-strongest-cases.mdx`
- Passage: "with the mid-range elasticity from the empirical literature (about 0.25) and the observed thickness of the U.S. top tail, the revenue-maximizing *all-in* top rate — federal, state, and payroll combined, applied to a base purged of loopholes — is about **73 percent**"
- Why it under-teaches: Defined once, in a parenthesis, then used a dozen times. A learner cannot say what 0.25 does to one person's reported income, so cannot see why it moves the peak or why avoidance versus real response divides two camps.
- What a veteran professor would do: Before Mirrlees, take one earner who keeps about 55 cents of her next dollar (the lesson's "mid-40s" rate). Raise the rate so she keeps 50 and ask how much less income she reports. Show what 0.25 predicts: roughly 2 percent, about 1 at the lesson's 0.12, nearly 4 at 0.40 (arithmetic from the lesson's definition; to be checked). Then name it and ask: work not done, or income relabelled?

**2. The fiscal trajectory is one paragraph of 28 figures, then a chart "read" with numbers it does not show** — rubric R9 · impact High
- Where: `packs/taxes/lessons/03-the-policy-landscape.mdx`
- Passage: "Every reform conversation below happens in this shadow, and each Lesson 2 camp reads the same chart its own way: the progressive sees a revenue level (about 17.5 percent of GDP) that simply cannot fund an aging society and must rise at the top; the supply-sider sees outlays at 23.3 percent against a 21.2 percent historical norm"
- Why it under-teaches: The paragraph before the chart (the rewrite candidate below) mixes ten-year totals, annual flows, dollar stocks and shares of GDP, so nothing is held. The bars show debt only and are not introduced; the readings cite revenue and outlays, which are not on them.
- What a veteran professor would do: One unit (share of GDP), two numbers (101 now, 106 in 1946). Say what the bars are, then ask what they beg: 106 in 1946 fell to 23 by 1974 and the debt was never paid off, so how? (Answered in federal-budget lesson 2, not here.) Give the readings their own two bars: revenue 17.5, outlays 23.3.

**3. The Laffer question is answered before it is asked** — rubric R1, R6 · impact Medium
- Where: `packs/taxes/lessons/02-the-strongest-cases.mdx`
- Passage: "That is why, when the University of Chicago's IGM panel asked top economists across the political spectrum in 2012 whether a U.S. federal income-tax cut would raise revenue within five years, **not a single panelist said yes**."
- Why it under-teaches: The Checkpoint that follows (the senator's "basic Laffer-curve economics") asks for a conclusion the paragraph has just given three times. The napkin, a natural commit-first device, is decoration.
- What a veteran professor would do: After the napkin, with only the endpoints drawn, ask the reader to place the United States on the curve and say which way a cut moves revenue. Then the benchmarks and the vote. Then change one fact: the assessment's "Country X" at 85 percent belongs in the lesson.

**4. Every disagreement is called an empirical bet, and the opening's second question is dropped** — rubric R10 · impact Medium
- Where: `packs/taxes/lessons/02-the-strongest-cases.mdx`
- Passage: "Every position below is, in effect, a different empirical bet inside Mirrlees's framework."
- Why it under-teaches: The cold open promises an argument "about whether revenue-maximization is even the right goal", and Mirrlees's third term (a dollar at the bottom against one at the top) is a value. Neither returns; only the X-tax Checkpoint surfaces a clash of values. A learner would conclude that better data ends the dispute.
- What a veteran professor would do: After the settled and contested lists, ask: if the elasticity were known exactly, would the camps agree on the top rate? Each answers in its own terms. Then test the learner's rule both ways: would you accept a rate above the peak, which loses revenue? One far below it? No verdict.

**5. Lesson 3's "on the table" is six briefings, and the one a learner could feel gets one side's evidence** — rubric R2, R10 · impact Medium
- Where: `packs/taxes/lessons/03-the-policy-landscape.mdx`
- Passage: "The American Rescue Plan's 2021 expansion — $3,000 to $3,600 per child, fully refundable, paid monthly — coincided with the lowest child poverty ever recorded (a 5.2 percent supplemental poverty rate in 2021); when it lapsed, child SPM poverty jumped to 12.4 percent in 2022 and 13.7 percent in 2023 (Census)."
- Why it under-teaches: Six fights get a paragraph each (one packs "Pillar Two's income-inclusion and undertaxed-profits rules" into a sentence), so none can be reasoned from. On refundability the reader gets the poverty series and no reason anyone supports the earnings condition.
- What a veteran professor would do: Keep two fights (refundability and *Moore*). Put two families on the page, one with no earnings and one with "enough earnings", show what each receives of the $2,200 and the $1,700, then give the earnings condition's case in its holders' words (needs a sourced case).

##### Listening version
Rethought, not re-voiced: lecture 1 reorders the lesson, drops the thresholds and delivers incidence use-first through a recall prompt ("Go back to the worker with the pay stub."). Lectures 2 and 3 carry the least-convincing-side pause. Two pauses miss their hinge. In `packs/taxes/lectures/02-the-strongest-cases.md`, "Not a single panelist said yes." comes before "And what would the senator need to show? Take a moment." In `packs/taxes/lectures/03-the-policy-landscape.md` the question worth silence, "Why would it sunset its own most advertised provisions?", gets none. Lecture 2 carries twelve surnames.

##### Assessment
Lesson 2's is the model: "Country X's all-in top marginal rate is 85 percent." changes one fact, and the explanation names the tempting error. Lesson 1's is recall with throwaway distractors ("What does the term 'effective tax rate' mean?" offers "The rate at which the IRS effectively collects taxes after audit."); nothing tests the raise-refusing misconception, and the free response asks about Lesson 2's camps with an answer key for a seed. In Lesson 3's, three of four multiple-choice questions are recall, and in two the right answer is much the longest.

##### Video
`packs/taxes/videos/01-how-it-works.md` is the standard's exemplar and earns it: four scenes for seven sections, one worked taxpayer, a real prediction ("Guess how much came from the income tax, and how much from the taxes on your pay stub."). Videos 2 and 3 are the lesson compressed (six scenes for five sections each). Video 2 lands on figures nobody can hold by ear: "the same study found growth recovered only about 2 points of a revenue cost equal to 41 percent of earlier corporate receipts".

##### Rewrite candidate
- Where: `packs/taxes/lessons/03-the-policy-landscape.mdx`
- Passage: "CBO's final score of OBBBA: about **$3.4 trillion added to deficits over 2025–2034** — roughly $4.5 trillion in revenue reductions, partly offset by about $1.1 trillion in net spending cuts (chiefly Medicaid, SNAP, and student loans, with CBO projecting about 10 million fewer people insured) — and about **$4.1 trillion including debt service**. That lands on a fiscal position that was already historically abnormal for peacetime. As of June 2026, gross federal debt passed **$39 trillion** (Treasury), of which about $31.6 trillion is debt held by the public — about **101 percent of GDP in 2026, on CBO's projection rising past the all-time record of 106 percent (set in 1946, after World War II) around 2030, and reaching 120 percent by 2036**. The deficit ran at 5.9 percent of GDP in fiscal 2025 ($1.8 trillion) and is projected at 5.8 percent ($1.9 trillion) for 2026 — a share reached before only in world wars, the 2008–09 crisis, and the pandemic. Net interest now costs about $1.0 trillion a year — more than defense — and reaches a projected $2.1 trillion by 2036."
- The rewrite should: Hold one unit (share of GDP) and one or two numbers a sentence. Set the ten-year score beside something the reader already owns (the $5.2 trillion Lesson 1 says the government collects in a year). Introduce the figure, read it, and end on the question the bars raise. The rest goes in a reference table.

##### Other
- Lesson 1 lists the 2025 law as an inventory (one bullet holds eleven dollar figures, from "up to $25,000 of qualified tips" on) and changes its taxpayer five times. The restaurant server who could carry the section appears only in the Checkpoint after it.
- Lesson 1 promises CBO tables ("which is what the CBO tables below do"). There is one table (IRS); the CBO figures come as a sentence.
- Lesson 3: "A deduction that lasts four years costs a quarter as much on paper as a permanent one", in a "ten years" window. A reader who divides gets four-tenths; the step is missing.

#### federal-budget — The Federal Budget

level: intermediate · reading level: 3 · contested: yes · lessons: 3

**Scores:** R1 4 · R2 4 · R3 4 · R4 3 · R5 3 · R6 4 · R7 5 · R8 4 · R9 4 · R10 4 · R11 4 · R12 4

##### Strong
- Lesson 1 is the best of the nine on R1, R2 and R9. One misperception (foreign aid at 26 percent) is carried from the cold open through a guess, a table and a real test (`packs/federal-budget/lessons/01-where-the-money-goes.mdx`: "The country effectively ran the experiment: between fiscal 2024 and 2025, international affairs spending *fell* from $72 billion to $45 billion"). Numbers are converted ("about six-tenths of a cent on the dollar") and the table is read ("Read the table the way an auditor would.").
- Checks change one fact and let arithmetic answer: "Suppose Congress had eliminated the entire Department of Defense in fiscal 2025". In Lesson 3, the tobacco tax against the E-Verify mandate makes the reader apply the Byrd rule's own words ("merely incidental").
- Lesson 2 cross-examines every camp on its worst evidence (`packs/federal-budget/lessons/02-the-strongest-cases.mdx`: "Steel-manning includes the cross-examination, and each camp carries a wound from the last fifteen years."), and the pack states its own skeleton (`packs/federal-budget/lessons/03-how-the-process-actually-works.mdx`: "The composition of the budget (Lesson 1) is arithmetic; the meaning of deficits (Lesson 2) is argument; the process (this lesson) is power").

##### Weak
**1. r versus g, "the load-bearing variable", is stated in letters and never run on a number** — rubric R9, R3, R4 · impact High
- Where: `packs/federal-budget/lessons/02-the-strongest-cases.mdx`
- Passage: "When r outruns g, the interest compounds faster than the economy grows, and stabilizing the ratio requires primary surpluses — the ratio "snowballs" unless taxes rise or spending falls."
- Why it under-teaches: The objective is that the reader can explain why this condition governs the debt. A reader who holds only "melts" and "snowballs" can repeat the claim but not test one. The word "primary" is used three times and never defined in the reading.
- What a veteran professor would do: Run one year on the lesson's own figures. Debt is 101 for every 100 of GDP. At the QuickCheck's 3 percent interest and 4.5 percent growth, with no borrowing beyond interest, debt becomes about 104 and the economy 104.5, so the ratio slips to about 99.5. Ask how much more the government could borrow and still hold 101 (about one and a half percent of GDP); that is what "primary deficit" names. Then swap the two rates and ask again (about 102.5, with no new spending). (Arithmetic to be checked.)

**2. On the lesson's own live dispute, one side gets the argument and the other a sentence** — rubric R10 · impact Medium
- Where: `packs/federal-budget/lessons/03-how-the-process-actually-works.mdx`
- Passage: "GAO's position is that pocket rescissions are flatly illegal — a unilateral repeal of duly enacted law, the same defect that doomed the line-item veto in [[case:clinton-v-city-of-new-york|Clinton v. City of New York]] (1998). The administration's position is that the ICA itself unconstitutionally invades inherent executive authority."
- Why it under-teaches: GAO's side has a theory, a precedent, a tally and a quotation; the executive's has a conclusion. The current-policy baseline is told in its critics' words ("giveaway", "route around the referee"), and the pack's three camps get a clause each ("a dove sees procedural fetishism distracting from outcomes"). The learner can say why impoundment is called illegal, not why a president claims the power.
- What a veteran professor would do: State the executive-branch case and the baseline's defence at their holders' length and in their terms (needs a sourced case). Put to each side the fact that hurts it most, both already in the lesson: the 6-to-3 interim order for Congress's side, the 1974 Act and *Clinton* for the executive's. Then the symmetry test: would your answer hold for a president of the other party withholding money you wanted spent?

**3. The last third of Lesson 3 is told without a question, and the pocket rescission's calendar comes last** — rubric R9, R1, R6 · impact Medium
- Where: `packs/federal-budget/lessons/03-how-the-process-actually-works.mdx`
- Passage: "By GAO's reading, all 11 accounts were set to expire when the fiscal year ended on September 30, while Congress's 45-day window could close no earlier than November 9."
- Why it under-teaches: This sentence is the whole mechanism (five days of money, forty-five days of clock), and it arrives at the end of a 401-word paragraph carrying 35 figures. No check follows the 62 percent mark, so neither it nor "the most misunderstood lever in the budget" is tested.
- What a veteran professor would do: Lead with the three dates and ask: Congress does nothing; what happens to the money on October 1? Name the manoeuvre after. For the debt ceiling, ask before the callout: Congress refuses to raise the limit and passes nothing else. Does spending fall? Then change one fact: it cuts next year's appropriations instead. Which lever was that?

**4. Six terms in one paragraph, before the story that needs them** — rubric R4 · impact Medium
- Where: `packs/federal-budget/lessons/03-how-the-process-actually-works.mdx`
- Passage: "Earmarks, banned in 2011 and revived in 2021 as "community project funding" with disclosure rules and caps, grease the gears; an [[term:earmark]] buys a member's vote with a named project back home, the modern, regulated descendant of classic [[term:pork-barrel]] politics."
- Why it under-teaches: The paragraph names continuing resolution, "new starts", omnibus, earmark, community project funding and pork-barrel ahead of the fiscal-2026 timeline, and the last three are never used again. It reads as a glossary.
- What a veteran professor would do: Run the timeline first. It already shows a stopgap on day 43, a bundle on February 3 and a one-department stopgap after it. Name each device where the story uses it, as the lecture does ("it is called a continuing resolution"). Cut earmarks, or give them a case.

##### Listening version
The strongest of the three packs. `packs/federal-budget/lectures/01-where-the-money-goes.md` asks before telling ("Pick a number, and hold on to it.") and later has the listener derive interest-over-defence from two numbers already heard ("You already hold the numbers you need to place it."); the page asks that only after stating the answer. Lecture 2's recession exercise doubles as recall ("Begin by recalling the variable each one crowned."). One weakness: `packs/federal-budget/lectures/03-how-the-process-actually-works.md` asks for the best case for the least convincing reading "Using what you have heard in this lecture", having given two of the three readings one key line apiece ("The dove sees a fetish for procedure, distracting from outcomes.").

##### Assessment
The best of the three packs. Lesson 1 q3 is real transfer (a candidate who protects everything except "the rest of the government"); its explanation runs the subtraction and diagnoses the near miss: "Choice d identifies a real fact but the wrong reason". Lesson 3 q2 adds a variation the lesson did not work (Social Security in reconciliation: "The trap is choice b"), and its free response argues an automatic continuing resolution both ways. Recall still appears ("Which statement about the congressional budget resolution is correct?"), and in Lesson 3's q1 and q4 the right answer is much the longest.

##### Video
`packs/federal-budget/videos/_intro.md` spends the pack's best question before the lesson can ask it: "Asked what share of the federal budget goes to foreign aid, Americans on average answer about a quarter. It is roughly one percent." It then says lesson 1 "opens with a guess." Video 1 also tells rather than asks, and compresses all five sections into five scenes and fourteen figures. Video 2 uses an undefined term: "When r outruns g, stabilizing the ratio requires primary surpluses." Video 3 is the best: its pocket-rescission scene teaches one mechanism with one date and both positions.

##### Rewrite candidate
- Where: `packs/federal-budget/lessons/02-the-strongest-cases.mdx`
- Passage: "Two background concepts, and then the argument. First, the deficit is a *flow* (this year's borrowing); the debt is a *stock* (all past borrowing not yet repaid). Second — the load-bearing variable — the debt's trajectory depends on the race between **r**, the average interest rate the government pays, and **g**, the economy's growth rate. When g outruns r, the economy grows faster than the interest compounds, and the debt-to-GDP ratio can fall even while the government runs (modest) deficits — the ratio "melts." When r outruns g, the interest compounds faster than the economy grows, and stabilizing the ratio requires primary surpluses — the ratio "snowballs" unless taxes rise or spending falls. For most of the 2010s, r sat clearly below g, which is what gave Blanchard's address its force. Since 2022, the gap has narrowed or closed: the Treasury now refinances maturing cheap debt at materially higher rates, which is exactly why the interest line in Lesson 1 crossed the defense budget."
- The rewrite should: Reach the two letters only after one year of arithmetic on the lesson's own 101 percent. Ask the reader to predict the direction before each result, then flip one rate and ask again. Define the primary balance when the reader needs a word for it. The last two sentences then land as the two cases the reader has just computed.

##### Other
- Four good analogies, none given its limit, and two collide unremarked: the investor's "A family that borrows $400,000 for a house" sits one tab after the dove's "is not a household". One sentence saying the dove denies the household's solvency limit, not the difference between an asset and spending, would make the two cases meet.
- Lesson 1's closing says the lesson established "that the deficit is structural rather than cyclical"; neither word is taught in the reading. The lecture teaches it ("The word for that is structural.").

#### healthcare — Healthcare in the United States

level: intermediate · reading level: 3 · contested: yes · lessons: 3

**Scores:** R1 3 · R2 4 · R3 4 · R4 2 · R5 2 · R6 4 · R7 4 · R8 2 · R9 3 · R10 3 · R11 4 · R12 3

##### Strong
- Lesson 1 tells the origin of employer insurance as it was lived, without hindsight, and lands it on a line a learner can use (`packs/healthcare/lessons/01-how-it-works.mdx`: "A dollar of employer-paid premium is untaxed; a dollar of wages is not."). Its best check changes one fact, the state: "Her cousin in New Mexico (an expansion state) earns the same. Who can get covered, and why?"
- Lesson 2 carries one case through: Vermont opens it and the last Checkpoint returns to it (`packs/healthcare/lessons/02-the-strongest-cases.mdx`: "All three perspectives claim Vermont 2014 as evidence. Reconstruct each side's reading in one sentence apiece."). Its table gives every camp a "Hardest evidence to explain" row.
- Lesson 3 reads its tables (`packs/healthcare/lessons/03-the-policy-landscape.mdx`: "Read the table the way a CBO analyst would: these are *additive* streams with different clocks.") and reduces a year to one line: "money can be moved by 51 votes, but program rules — and rescues — need 60".

##### Weak
**1. Lesson 2 tells before it asks: the two experiments and its best puzzle are explained, then posed, and nothing is asked until 61 percent** — rubric R1, R2, R6 · impact High
- Where: `packs/healthcare/lessons/02-the-strongest-cases.mdx`
- Passage: "Two years in (Finkelstein et al. 2012; Baicker et al. 2013, *NEJM*), Medicaid produced **no statistically significant improvement in measured physical outcomes** (blood pressure, cholesterol, diabetic blood sugar) — the market-reform camp's favorite finding — but it increased diagnosis and treatment of diabetes, **cut depression rates by about 30 percent**, virtually **eliminated catastrophic out-of-pocket costs**, and *raised* emergency-department use by about 40 percent (Taubman et al. 2014), falsifying the comfortable bipartisan story that coverage pays for itself by emptying ERs."
- Why it under-teaches: Most learners hold that comfortable story and are handed the result before being asked for theirs. Both experiments sit in one callout at 65 percent of the lesson, after 1,400 words of cases with no check ("Read all three tabs before moving on"). The Mercatus Checkpoint, a true both-cannot-be-right puzzle, follows a tab that has already resolved it.
- What a veteran professor would do: Move the experiments ahead of the cases. Tell the lottery as Oregon lived it: places for some and not all, names drawn (the numbers need a sourced case). Ask for four predictions: blood pressure, depression, medical bills, emergency visits. Reveal, then ask which camp each result helps and hurts. Open the cases with the two Mercatus headlines as a question, and send each case back to Vermont as the lecture does.

**2. The appendectomy poses a puzzle the lesson never solves, and Arrow's three ideas are named once and not used** — rubric R1, R4, R12 · impact High
- Where: `packs/healthcare/lessons/01-how-it-works.mdx`
- Passage: "Every argument you have ever heard about American healthcare — "best in the world," "rationed by wealth," "a free market," "socialized already" — is an attempt to characterize the system that produces a number like $182,955 for an appendectomy. Before judging it, take the machine apart."
- Why it under-teaches: The reading never comes back to the bill. Moral hazard and adverse selection each appear once in the whole pack, bolded, in one sentence of a callout (the rewrite candidate). The reader cannot use them to say why two hospitals charged amounts 120-fold apart, or why a law that bans pricing on health needs a mandate; the ACA arrives as a numbered list.
- What a veteran professor would do: Use the case first. "No patient could have learned the price in advance, and almost none of them paid it directly": ask what a seller does when the buyer cannot see the price and is not the one paying. Name the ideas after. In the ACA section ask: insurers must now take everyone at one price, so who signs up first? Let the mandate and the subsidies be the answer. Then change the fact the lesson already has (the penalty "zeroed out in 2017") and ask again (the outcome needs a sourced figure). End back at the bill.

**3. Lesson 3's narrator adopts one account of the law's motive, and the three readings never meet the evidence** — rubric R10 · impact Medium
- Where: `packs/healthcare/lessons/03-the-policy-landscape.mdx`
- Passage: "The OBBBA is nearly a textbook implementation — eligibility mechanics rather than benefit cuts, effective dates after the 2026 midterms, a provider-tax ratchet that does not finish until 2032, and a rural fund that pays out first."
- Why it under-teaches: "Blame avoidance" and "obfuscation" are claims about intent. They are made in the narrator's voice, repeated in a figure caption ("drawn literally") and required of the reader ("Using Pierson, explain the calendar"). The three readings then sit in one parallel paragraph: the market reformer is not put to the Arkansas findings just laid out, and the other two are not put to the "maneuver federal watchdogs have criticized for decades".
- What a veteran professor would do: Offer Pierson as a hypothesis with a rival (phase-ins as time for states to build verification; needs a sourced statement from the law's defenders) and ask what observation would tell them apart. Make the symmetry test a question, using the lesson's own fact that the 2022 law "scheduled it just beyond the 2024 election". Then put Arkansas to the market reformer and the provider-tax round trip to the other two, each answering in its own terms.

**4. Three provisions, 25 figures, no person** — rubric R9, R11 · impact Medium
- Where: `packs/healthcare/lessons/03-the-policy-landscape.mdx`
- Passage: "OBBBA freezes these taxes everywhere and, in expansion states, ratchets the allowable rate from 6 percent of provider revenue down to 3.5 percent between 2028 and 2032 ($191 billion), alongside new caps on the related "state-directed payments" to hospitals ($149 billion)."
- Why it under-teaches: One 284-word paragraph delivers three provisions with their dates, scores, state start-dates and a fund, and the reader cannot say what any of it asks of one enrollee. The drug-pricing paragraph is as dense.
- What a veteran professor would do: Carry Lesson 1's New Mexico cousin, an expansion adult on $14,000. What must she document (80 hours a month, about 18 a week), how often (every six months from December 31, 2026), and what does Arkansas say is the likeliest way she loses coverage? Put the scores in a three-row table. Give CBO's 10 million a base: Lesson 1's 26.7 million uninsured.

**5. The disagreement over values is never isolated** — rubric R10 · impact Medium
- Where: `packs/healthcare/lessons/02-the-strongest-cases.mdx`
- Passage: "A defensible position picks one of the three frames, says why, and names what's contested."
- Why it under-teaches: The "Genuinely contested" list is four empirical questions, though pack.yaml says "values disagreements ride alongside empirical disagreements". A learner would infer that enough data settles the choice of system.
- What a veteran professor would do: Grant all four empirical disputes resolved and ask what the camps would still disagree about. Oregon is the lesson's own material: no measured gain in physical health at two years, catastrophic bills nearly eliminated. Whether that is worth public money is a judgment about what insurance is for, and each camp should say so in its own terms. Symmetry: does the market case's "reversibility" test apply the same way to a coverage loss as to a single-payer leap?

##### Listening version
`packs/healthcare/lectures/02-the-strongest-cases.md` is the model for a contested lesson by ear: each case is taken back to Vermont with the pause before the reveal ("Now take this case back to Vermont."), so the listener works the opening case three times. `packs/healthcare/lectures/03-the-policy-landscape.md` puts the two-headlines puzzle ahead of its explanation ("It arrives as a puzzle."), the order the page should copy. Weaknesses: `packs/healthcare/lectures/01-how-it-works.md` closes on a claim it has not earned ("You can now say what kind of machine produces a bill like that."), since nothing in it applies prices or Arrow to the two charges. As on the page, Oregon's results come before any prediction is invited.

##### Assessment
Lessons 2 and 3 are strong. "Which actual RAND finding contradicts the quoted claim while leaving the rest of the market-reform reading intact?" asks for discrimination, not recall. Lesson 3's seed is the best in these packs: "Push the learner to commit to a falsifiable prediction with a number or a date attached, then ask what they would conclude if the opposite happened." Lesson 1's is the weak one: three of four questions recall a sentence ("Which model best describes Germany's, the Netherlands', and Switzerland's healthcare systems?"), *NFIB* is tested against non-confusions ("It struck down the entire ACA as unconstitutional."), nothing reuses the Texas and New Mexico move, and the free response asks for Lesson 2's material with an answer key for a seed.

##### Video
`packs/healthcare/videos/02-the-strongest-cases.md` is the best contested video in these packs: Vermont, then the same four beats for each camp, ending on "The hardest evidence for this case". Video 3 owns one idea ("Money can be moved by 51 votes. Rules and rescues need 60.") but its longest scene carries seven figures. Video 1 opens on the appendectomy and never returns to it. `packs/healthcare/videos/_intro.md` repeats video 1's opening almost word for word ("ran from 1,529 dollars to 182,955"), so a viewer who watches both meets the same hook twice.

##### Rewrite candidate
- Where: `packs/healthcare/lessons/01-how-it-works.mdx`
- Passage: "> **The scholar's lens:** The founding document of health economics is Kenneth Arrow's "Uncertainty and the Welfare Economics of Medical Care" (*American Economic Review*, 1963). Arrow argued that medical care violates the textbook market model in predictable ways: illness is uncertain, so people demand insurance; once insured, they bear little of the marginal cost (**moral hazard**); the sick are likelier to buy coverage than the well, which can unravel insurance pools (**adverse selection**); and doctors know vastly more than patients (**information asymmetry**), so trust and professional norms substitute for shopping. Every institution in this lesson — licensure, employer group pooling, public programs, the ACA's mandate-and-subsidy architecture — is an attempted answer to a problem Arrow named. All three perspectives in Lesson 2 accept his diagnosis; they disagree about the cure."
- The rewrite should: Reach each of Arrow's three ideas from the appendectomy bill and one question to the reader, naming the idea only after the reader has used it. Show one institution answering each (the mandate for adverse selection). Say where the comparison with ordinary shopping stops fitting. It should be body text, not a callout.

##### Other
- "monopsony power" is used in Lesson 1 without a gloss (one comes in Lesson 2). "quasi-experimental" carries Lesson 2's ranking of evidence four times and is never set against "randomized". "Section 1115 waiver" first appears inside a Checkpoint answer in Lesson 3.
- Lesson 3 ends on app logistics, not on its opening night: "A useful next step: declare a position at `/me/positions/new` with `slug: healthcare-system`." Taxes lesson 3 ends the same way.

#### housing — U.S. Housing Policy

level: intermediate · reading level: 3 · contested: yes · lessons: 3

**Scores:** R1 2 · R2 3 · R3 4 · R4 3 · R5 2 · R6 3 · R7 4 · R8 2 · R9 3 · R10 4 · R11 4 · R12 3

##### Strong
- Lesson 2 makes each camp cite the study that hurts it and name what would change its mind, so the positions meet. `packs/housing/lessons/02-the-strongest-cases.mdx`: "The strongest tenant advocates do not dodge the canonical study — they cite it precisely." Its checks vary one fact (a rent freeze against a cap with exemptions).
- Lesson 1 teaches how to read a number by what it measures. `packs/housing/lessons/01-how-it-works.mdx`: "The estimates are not rival answers to one question; they are answers to *different questions*". The table is introduced, read, then redrawn as bars.
- One line runs through the course. Lesson 1's "Every stage is a place where someone can say no, and no stage is a place where anyone must say yes" becomes lesson 3's tool: "who can still say no, and what can they charge?"

##### Weak
**1. The pack's best natural experiment is two rows of a seven-row table, explained before the reader can guess** — rubric R1, R2 · impact High
- Where: `packs/housing/lessons/03-the-policy-landscape.mdx`
- Passage: "The reform that worked: annual ADU permits grew twenty-fold, from 1,336 in 2016 to 26,924 in 2023"
- Why it under-teaches: One state, similar lots, 266 projects under one law and tens of thousands of permits under the other: a learner could reason from that, but it arrives as cells among five other places, verdict included.
- What a veteran professor would do: Open on California alone, as the lecture does ("And then California, which ran two experiments at once."). Give the two outcomes and ask why. Then give process as the answer, test it on Minneapolis (the triplex provision "produced about 1% of new permits"), and only then show the table.

**2. The federal pivot on homelessness is never argued in its holders' voice, yet the assessment asks the learner to steel-man it** — rubric R10 · impact High
- Where: `packs/housing/lessons/03-the-policy-landscape.mdx`
- Passage: "Critics of the pivot also note a fiscal irony: conditioning aid on treatment requires treatment capacity that, like permanent supportive housing, mostly does not exist at scale."
- Why it under-teaches: The order is described, Housing First's evidence is weighed fairly, then only critics speak. The free response says "Steel-man the order, steel-man the strongest objection", and the order's case exists only in that question's seed.
- What a veteran professor would do: Give the three pathways the lesson names ("Housing First, treatment-first, enforcement-first") what lesson 2 gave its camps: its best argument, its evidence, the fact that hurts it most, what would change its mind. The order's own case needs a sourced statement in its defenders' words.

**3. Four percentages meaning four things in one sentence, then a check on whether 30 exceeds 25** — rubric R9, R4 · impact Medium
- Where: `packs/housing/lessons/03-the-policy-landscape.mdx`
- Passage: "a permanent 12 percent increase in each state's 9 percent credit ceiling starting in 2026, and a permanent cut in the "bond test" from 50 to 25 percent — meaning a project now needs only a quarter of its costs financed by private-activity bonds to unlock 4 percent credits"
- Why it under-teaches: "9 percent credit" and "4 percent credit" are never explained, and the QuickCheck ("does it qualify for 4 percent credits?") can be answered without knowing what a bond cap is.
- What a veteran professor would do: One project, one scarce thing: hold the state's bond cap fixed and show the consequence the lesson already states, that it stretches "across roughly twice as many projects". Swap the QuickCheck for assessment q3, which asks why.

**4. The fact that tests the demand-side rule sits in a parenthesis** — rubric R3, R10 · impact Medium
- Where: `packs/housing/lessons/02-the-strongest-cases.mdx`
- Passage: "(Philadelphia had a source-of-income law on its books too, the study notes; Fort Worth and Los Angeles had none.)"
- Why it under-teaches: A city with the law and a 67 percent refusal rate shows what "enforcement, not exhortation" turns on, and it is that camp's hard case. The paragraph gives six percentages and moves on.
- What a veteran professor would do: State the rule from the two pairs of cities, then change one fact: Philadelphia had a law too. Ask what the rule now depends on. Why two laws bit and one did not needs a sourced case.

**5. The page tells what the lecture makes the learner hold and retrieve** — rubric R1, R12 · impact Medium
- Where: `packs/housing/lessons/01-how-it-works.mdx`
- Passage: "Call it roughly $145 billion a year, flowing overwhelmingly to higher-income households who itemize and carry large mortgages. Hold that figure against the next section."
- Why it under-teaches: The callout reveals the comparison in the next paragraph, before the renter programs it should be held against, and the 40-year-old buyer of the opening never returns.
- What a veteran professor would do: Ask before the finance section which is larger, the tax code's homeowner subsidies or HUD's whole budget. Move the callout to after the renter programs. Close on the buyer, as the lecture does ("go back to that first-time buyer, 40 years old").

##### Listening version
Rethought for the ear, and in places better than the page: lecture 1 opens on a question ("How old is the buyer?"), plants the $145 billion and retrieves it ("Can you still call it up?"). All three close on their opening image. Lecture 2 carries fifteen scholars' surnames, too many to hold with eyes closed. Lecture 3 spends a long pause on "Does it qualify for the 4 percent credits?", a comparison of two numbers.

##### Assessment
Lesson 3's is the model: q1's distractor "An owner-occupancy requirement, to reassure neighbors that investors won't dominate." is a lever that smothered SB 9. But in all 12 multiple-choice questions the right answer is the longest choice, about twice the others. Lesson 1 q1 has distractors nobody believes ("Federal housing programs are constitutionally barred from operating inside city limits."). The seeds are answer keys, and lesson 1's holds the only reply to the lesson's claim that federal policy is "mostly a program for homeowners" ("tax expenditures are forgone revenue rather than outlays; homeownership may carry social returns").

##### Video
Five scenes each, following the lesson's sections. Lesson 2's keeps the same verbs for every camp (argue, point to, concede). Lesson 3's opens on Grants Pass, says "It is only one front." and leaves; the SB 9 and ADU pair alone would fill two minutes better than five topics.

##### Rewrite candidate
- Where: `packs/housing/lessons/03-the-policy-landscape.mdx`
- Passage: "Read the table the way a policy analyst would. First, **passing a law is not producing housing**: SB 9's trickle of projects against the ADU boom's tens of thousands a year is the cleanest design experiment in the country, and the difference is process — ADU approval is ministerial (no hearing, no discretion, capped fees), while SB 9 left cities room to smother projects in standards and left owners facing five-figure fees and owner-occupancy rules."
- The rewrite should: Put the two California laws in front of the reader before any table and ask which produced more homes and why, then give process as the answer. The scoreboard should follow as evidence to read, not as the way in.

##### Other
- "Elastic" and "inelastic" appear only in figure titles and a check answer in lesson 1 ("Where supply is inelastic, new demand cannot become new homes"), never defined in prose.

#### immigration — U.S. Immigration

level: intermediate · reading level: 3 · contested: yes · lessons: 3

**Scores:** R1 3 · R2 4 · R3 4 · R4 2 · R5 3 · R6 3 · R7 4 · R8 3 · R9 3 · R10 4 · R11 4 · R12 3

##### Strong
- Lesson 2 carries one case far enough to reason from. `packs/immigration/lessons/02-the-strongest-cases.mdx`: "Same city, same shock, same public data, opposite conclusions." The first section resolves it and leaves three portable rules.
- The per-country ceiling gets a rule, a homely pair and a varied fact. `packs/immigration/lessons/01-how-it-works.mdx`: "Same limit for India as for Iceland", then a check that changes one thing ("If she were instead the citizen's *spouse, minor child, or parent*, she'd be an immediate relative").
- Lesson 3 teaches what each number counts ("An **encounter** counts an event, not a person") and a structural rule worth keeping: "*enforcement can be funded on a party-line vote, but the legal-immigration system can only be rebuilt on a bipartisan one.*" Its assessment q4 then runs the mirror case ("A state government that considers federal enforcement too harsh adopts three measures").

##### Weak
**1. The opening's puzzle is answered in three words** — rubric R2, R12 · impact High
- Where: `packs/immigration/lessons/01-how-it-works.mdx`
- Passage: "Both men were sincere. Both predictions failed completely."
- Why it under-teaches: How a bill sold as "not a revolutionary bill" remade the country is the lesson's question. The answer is a clause inside the third of six statutes ("chain sponsorship compounds"), and the closing never returns to the statue.
- What a veteran professor would do: Carry Johnson's sentence as the question. After the four doors, where the reader has just learned that immediate relatives are uncapped and "nearly half of all permanent immigration", ask how a sincere sponsor could be wrong. Walk one chain in the lesson's categories (an arrival becomes a citizen; spouse, children and parents come uncapped; siblings join the preference queue). Close at the statue.

**2. Birthright citizenship is taught without the words being construed or the order's argument** — rubric R5, R10 · impact High
- Where: `packs/immigration/lessons/03-the-policy-landscape.mdx`
- Passage: "Executive Order 14160 (January 20, 2025) asserts that children born here to unauthorized or temporarily present parents are not citizens — a direct challenge to the settled reading of the Fourteenth Amendment's Citizenship Clause and *United States v. Wong Kim Ark* (1898)."
- Why it under-teaches: The reader gets a 6–3 result, a five-justice holding and a sixth vote on a statute, but never the Clause or the reading the order advanced: who won, not what the disagreement was.
- What a veteran professor would do: Put the Clause's sentence on the page in a sources callout (it is not in the pack; quote it from the Constitution Annotated) and ask which words such an order must rest on. State each side's reading in its own terms (needs a sourced case). Then ask what only the text answers: why does it matter that Justice Kavanaugh "concluded only that it violates the citizenship statute"?

**3. A pattern is promised and never drawn** — rubric R7 · impact Medium
- Where: `packs/immigration/lessons/03-the-policy-landscape.mdx`
- Passage: "the pattern of what survived judicial review is itself the civics lesson. First the chronology, then the scorecard."
- Why it under-teaches: An eight-event Timeline and a five-bullet scorecard then cover the same events twice. The reader gets verdicts ("survived (so far)", "checked, partly") and no rule for the next executive action.
- What a veteran professor would do: Keep one of the two. Then ask what the actions cleared to proceed share, and what the two that were checked share, and state the pattern in a sentence.

**4. Four labels in one sentence, before the reader has sorted anyone** — rubric R4 · impact Medium
- Where: `packs/immigration/lessons/02-the-strongest-cases.mdx`
- Passage: "yielding four durable camps: **cosmopolitans** (more admissions, full rights), **free-market expansionists** (more admissions, fewer rights — guest workers, not citizens), **nationalist egalitarians** (fewer admissions, full rights for those here — the old labor-union position), and **classic exclusionists** (fewer admissions, fewer rights)."
- Why it under-teaches: The sorting question comes after the names, so the reader matches definitions and never discovers the second axis; the grid itself is described, not shown.
- What a veteran professor would do: Start with the check's three actors (the tech lobby, the union federation, the faith coalition) and one bill, and ask who votes with whom. Let the reader find that the number admitted cannot sort them, add the rights axis, then name the cells in a PositionMap.

**5. Three definitions, then about fifteen figures in one paragraph** — rubric R9, R10 · impact Medium
- Where: `packs/immigration/lessons/03-the-policy-landscape.mdx`
- Passage: "ICE reported 319,980 removals in FY2025 (the Migration Policy Institute counts about 340,000 including voluntary departures), up from 271,000 in FY2024 — substantial, but far below the administration's stated million-per-year goal"
- Why it under-teaches: The reader has just learned what each metric counts and gets all of them at once in 181 words. The payoff, "Both camps are pointing at the same dashboard.", is the last sentence.
- What a veteran professor would do: One metric per short paragraph, each ending with what it cannot show. Then give the three readings their own lines; the lecture has a section for this, "Three readings of one landscape", that the page lacks.

##### Listening version
Lectures 1 and 3 teach better than their pages. Lecture 1 asks before revealing ("So, which half failed? And what is the mechanical reason?"), says "Now change one fact." and retrieves the refugee ceiling ("Which number was it?"). Lecture 3 adds the three readings and closes on its opening ("Now you know what did."). Lecture 2 is hard on the ear: fourteen planks after Mariel ("The argument has five planks." twice), and its think-pause asks for what was just said ("Which choices produced the gap?").

##### Assessment
Lessons 2 and 3 are strong: lesson 2 q4 names the tempting answer ("(a) is the near-miss most people assume."), and the seeds are real lines of questioning ("does the case quietly depend on a pause it cannot endorse?"), the model for the other two packs. Lesson 1 is recall: "Which is the largest category of permanent (green-card) immigration to the U.S. annually?" and "What did Plyler v. Doe (1982) establish?", about a case the lesson gives one clause. No multiple-choice question there needs the per-country ceiling or the bars.

##### Video
Lesson 1's does what its page does not: "Guess which one is biggest." with a pause. Lesson 2's gives Mariel two scenes, then each case about 40 words with no evidence and no concession. Lesson 3's holds one idea and ends on a real hand-off.

##### Rewrite candidate
- Where: `packs/immigration/lessons/01-how-it-works.mdx`
- Passage: "The **1965 Hart-Celler Act** abolished them, substituting family reunification and skills as the selection principles. Two details matter. First, family reunification was the *restrictionists'* preferred principle in 1965 — they assumed it would reproduce the existing (mostly European) population, which is one reason the sponsors' predictions failed so badly: chain sponsorship compounds. Second, the act imposed the first-ever numerical cap on the Western Hemisphere, ending a long era in which Mexican workers moved legally and circularly across the border. Migration patterns did not change when the law did — what changed was the share of it that the law now counted as illegal."
- The rewrite should: Turn the two details into the two questions the opening raised. The reader predicts what family preference will do from the doors already taught, then follows one chain; the hemisphere cap gets its own paragraph and its own question. It should end on Johnson's sentence.

##### Other
- Narrator sentences impute motive: "rhetoric that blurs them is usually doing it on purpose" (lesson 1); "routinely — sometimes deliberately — confused" (lesson 3).
- "Byrd-rule limits" (lesson 3) and "Pareto-dominated" (lesson 2) are never explained.

#### climate — Climate Change Policy

level: intermediate · reading level: 3 · contested: yes · lessons: 3

**Scores:** R1 4 · R2 4 · R3 4 · R4 3 · R5 3 · R6 4 · R7 4 · R8 3 · R9 4 · R10 3 · R11 4 · R12 3

##### Strong
- The best device in these three packs: one table read three ways, so the perspectives meet on one object. `packs/climate/lessons/02-the-strongest-cases.mdx`: "None of the three is misreading the table. They are answering different questions with it."
- A number a person can hold, with its defect owned. Same file: $1,000 of damage in 2100 is worth about $350 or about $43 today, and the caption adds "(Illustrative arithmetic; both economists used rate schedules that decline over time.)"
- The one commit-first moment in these nine lessons, and it uses the wrong guess. `packs/climate/lessons/01-the-science-and-the-stakes.mdx`: "If you put the power plants first, you guessed the answer from 2005." Lesson 3 adds a symmetry test ("tearing down by rule is as slow to reverse as building by rule").

##### Weak
**1. The discount rate is named, and its conclusion given, before the learner has felt the choice** — rubric R1, R4 · impact High
- Where: `packs/climate/lessons/02-the-strongest-cases.mdx`
- Passage: "Any cost-benefit analysis therefore needs a **discount rate** — the annual percentage by which future welfare is shrunk to present value. Pick it and you have largely picked your conclusion."
- Why it under-teaches: The central idea arrives as a bolded term with its moral attached; the figure that would let a reader find their own rate comes afterwards, as illustration. The check asks only what Stern and Weitzman would reply, and leaves them the last word ("he has only hidden it inside a parameter").
- What a veteran professor would do: After the October 8 puzzle, ask the figure's question before any term: $1,000 of damage in 2100; what would you spend today to prevent it? Show about $350 and about $43, then say: you have just chosen a discount rate. Add the mirror check, what Nordhaus says to an official who discounts at nearly zero; the lesson has his answer ("misallocates capital that could grow into greater future wealth").

**2. Narrator sentences carry verdicts, and the three perspectives vanish from the landscape** — rubric R10 · impact High
- Where: `packs/climate/lessons/03-the-policy-landscape.mdx` (also `01-the-science-and-the-stakes.mdx`)
- Passage: "Her reply: redundancy is the point. When one center fails — as the federal center just did, twice in a decade — the system retains working parts. The 2022–2026 American experience is about the cleanest natural experiment her theory has ever gotten."
- Why it under-teaches: Whether leaving Paris was the federal center failing is the contested question. The same lesson says "This is [[term:federalism]] doing exactly what its theorists promise" and "let Washington own the ambition vacuum"; lesson 1 tilts the other way ("is a matter of degree, not a cliff edge at a magic number"). And "each perspective from Lesson 2 ranks them differently" is never followed by how.
- What a veteran professor would do: Attribute or cut. Then do for the landscape what lesson 2 did for the emissions table: a paragraph on how each of the three advocates reads the IRA-to-OBBBA swing and ranks price, mandate and subsidy. Lesson 2 holds two of those readings already ("the iron law claiming another victim").

**3. A repeal taught as a calendar** — rubric R9, R2 · impact Medium
- Where: `packs/climate/lessons/03-the-policy-landscape.mdx`
- Passage: "The EV credits (new, used, and commercial) terminated after **September 30, 2025**; the EV-charging-infrastructure credit followed on June 30, 2026. Residential efficiency and rooftop-solar credits ended with 2025."
- Why it under-teaches: The paragraph holds seven dates in 124 words, introduced as "a schedule worth knowing precisely", then tested in assessment q1. The teachable contrast, what survived, gets the last sentence.
- What a veteran professor would do: Follow two credits: one that died (the $7,500 EV credit) and one that survived ("a narrowed 45X"), and ask why. The lesson's answer comes three sections later ("factories build constituencies"); bring it here. Put the rest in a table.

**4. The opening already holds the analogy the record-year section needs, and never uses it** — rubric R8, R12 · impact Medium
- Where: `packs/climate/lessons/01-the-science-and-the-stakes.mdx`
- Passage: "A single year rides on top of natural variability: the 2023–24 El Niño temporarily pushed global temperature well above the underlying trend, just as a strong La Niña can pull a year below it."
- Why it under-teaches: The cold open taught a wiggle on a rising line ("underneath that breathing, the baseline was climbing"). The record-year section starts from nothing, and the closing never returns to Mauna Loa.
- What a veteran professor would do: Say it: a record year is the wiggle, the long-term level is the baseline. Say where the picture stops fitting (how El Niño differs from an annual sawtooth needs one sourced sentence). End at the lava field, as the lecture does.

**5. How anyone knows the carbon is ours is a sub-clause** — rubric R2, R1 · impact Medium
- Where: `packs/climate/lessons/01-the-science-and-the-stakes.mdx`
- Passage: "the added carbon carries fossil fuel's isotopic fingerprint: it is ancient carbon, devoid of carbon-14 and depleted in carbon-13, exactly what burning long-buried plant matter predicts."
- Why it under-teaches: This is the lesson's only reasoning for "human-caused", inside a numbered item with Tyndall, Arrhenius, two concentrations and the IPCC's adjective. A learner can repeat the claim and cannot defend it.
- What a veteran professor would do: Ask first: Keeling's line is climbing; how could anyone tell coal and oil from a natural source? Give the fingerprint as the answer, with a sentence on why long-buried carbon carries no carbon-14 (needs a sourced sentence). Cut Tyndall and Arrhenius to a clause.

##### Listening version
Lecture 1 repairs what the page gets backward: it asks the headline question before explaining El Niño ("What is each of them seeing? Take a moment.") and the Paris design question before Barrett answers it. Lecture 2 restores balance ("The official can defend the market rate, as Nordhaus did, but cannot call it no position at all.") and makes free-riding a hinge all three positions must answer. Lecture 3 repeats the page's unkept promise ("each of the three perspectives from last time ranks them differently").

##### Assessment
Lesson 1 q3 is a model: the distractor "Scientific disagreement about how much warming a given amount of CO2 produces." is the real confusion, and the explanation says why. Lesson 3 q3 tests the rule on the other side's policy ("Suppose a future Congress enacts a national carbon tax 51–50 through budget reconciliation."). Weak: lesson 3 q1 tests dates; in all 12 multiple-choice questions the right answer is the longest choice; the seeds are answer keys ("Strength: the binding-quota alternative (Kyoto) failed").

##### Video
Lesson 2's comes nearest the standard: one puzzle, the $1,000 example, the table. Lesson 1's second scene recites a list ("Three claims are as solidly established as anything in observational science."); Keeling followed by the record-year puzzle would be one idea.

##### Rewrite candidate
- Where: `packs/climate/lessons/02-the-strongest-cases.mdx`
- Passage: "The *Stern Review* (2006–07), commissioned by the UK Treasury, discounted the future at about **1.4 percent**, on an explicitly ethical argument: the only defensible reason to count a future person's welfare for less is the small chance humanity won't be there at all, so pure time preference should be nearly zero. Nordhaus's DICE runs of that era discounted at roughly **4.3 percent**, on a revealed-preference argument: discount rates should match the returns societies actually demand from investments (observable in markets), not a philosopher's ideal; using an artificially low rate misallocates capital that could grow into greater future wealth. Stern's number told governments to decarbonize urgently; Nordhaus's recommended a modest, slowly rising carbon price. Their estimates of the social cost of carbon differed by roughly an order of magnitude — from identical climate science."
- The rewrite should: Begin from the reader's own answer to the $1,000 question, so the two rates arrive as two answers the reader can place themselves between. Each economist's reason should then answer the other, at equal strength.

##### Other
- Lesson 1's free-response seed cites "canceling roughly 0.1°C of projected improvement", a figure the lesson does not contain.
- The sector-emissions GuessTheShare sits under the heading "The Paris machinery, and where it stands".

#### foreign-policy — U.S. Foreign Policy

level: intermediate · reading level: 3 · contested: yes · lessons: 3

**Scores:** R1 3 · R2 3 · R3 4 · R4 3 · R5 3 · R6 4 · R7 4 · R8 2 · R9 3 · R10 4 · R11 3 · R12 3

##### Strong
- Each school is asked the same question in the same words and names its own falsifier. `packs/foreign-policy/lessons/02-the-strongest-cases.mdx` asks "What would change this position?" three times, after first splitting the dispute into an empirical, an accounting and a values question ("Strip away the slogans and the schools divide on three questions.").
- A cold open that is a contradiction, then carried. `packs/foreign-policy/lessons/01-how-it-works.mdx`: "Now hold that scene against the text." The Iran strikes return as the worked case of the War Powers Resolution: "the statute produced a report, a floor vote, and no constraint".
- Checks that discriminate on reasons, not labels (`02-the-strongest-cases.mdx`): "A liberal internationalist and a conservative realist both supported arming Ukraine after 2022. What's the tell that distinguishes their reasons?" Lesson 3 makes one fact carry three readings: "which all three schools claim as vindication".
- Two words read slowly (`01-how-it-works.mdx`): "The reports arrive "consistent with," never "pursuant to," the statute." Figures are read, not dropped in: "Read the rail's shape: declarations, then authorizations, then Article II claims alone".

##### Weak

**1. The lesson's opening case is never argued across the three schools, and two of them are never handed the evidence that hurts them most** — rubric R2, R10 · impact Medium
- Where: `packs/foreign-policy/lessons/02-the-strongest-cases.mdx`
- Passage: "Restrainers note that Kennan himself predicted in 1997 that NATO expansion would inflame Russian nationalism and poison relations."
- Why it under-teaches: NATO enlargement opens the lesson as Kennan's "most fateful error", then returns as an internationalist bullet, a restrainer bullet and a realist clause that never touch. In the briefs the schools meet mainly on the Hague pledge. The internationalist is never handed the post-9/11 ledger, nor the restrainer Finland and Sweden.
- What a veteran professor would do: After the three briefs, stage that one decision. Put Kennan's warning to the internationalist, who answers with the lesson's "market signal" (two states that "had the best view of Russia"); put that to the restrainer. Put "roughly $8 trillion and more than 900,000 direct deaths" to the internationalist. Then ask which of the three opening questions each reply is about.

**2. Lesson 3 tells the learner what each school says at the moment the learner could work it out** — rubric R1, R6 · impact Medium
- Where: `packs/foreign-policy/lessons/03-the-policy-landscape.mdx`
- Passage: "The schools' positions track Lesson 2 exactly. Internationalists endorse the posture but insist the controls only work multilaterally — chips flow through Dutch lithography and Japanese chemicals, so unilateral walls leak."
- Why it under-teaches: The lesson's own sentence says the positions follow from what was taught, which is the cue to stop telling. The introduction sets a task ("watch which school's prescription current policy most resembles") and the text answers it on three of four fronts. Only Ukraine makes the learner do the work.
- What a veteran professor would do: On China, list the four instruments, ask *before reading on, what does each school say about export controls?*, and use the existing paragraph as the reveal. On the Middle East, ask which school should have most traction before giving "this is the region where the post-9/11 ledger was written".

**3. The executive's case on war powers is never put in its holders' voice, and the lesson's paired cases are not turned into a symmetry test** — rubric R10 · impact Medium
- Where: `packs/foreign-policy/lessons/01-how-it-works.mdx`
- Passage: "Every administration, of both parties, has filed the reports — well over a hundred — while maintaining that the Resolution's binding provisions are unconstitutional."
- Why it under-teaches: The learner is told that every president of both parties holds a view and never told why, so it reads as evasion. The narration leans the same way ("the drift", "stretched", "the disappearing Senate"). Madison gets thirty quoted words; Hamilton gets a paraphrased clause in a callout.
- What a veteran professor would do: State the presidentialist case at strength before the compliance record (needs a sourced statement, for instance from Pacificus, at the length Madison gets). Then use the pair already on the page, Libya in 2011 and Iran in 2025: *If one needed a vote, did the other? Write your rule, then apply it to a president you supported and one you opposed.* The lecture already goes halfway: "So take the other. State the best case for it, the way its author would."

**4. The 2001 AUMF is described as a sentence of about 60 words and never shown** — rubric R5 · impact Medium
- Where: `packs/foreign-policy/lessons/01-how-it-works.mdx`
- Passage: "The 2001 AUMF — a single sentence of about 60 words — authorizes force against the "nations, organizations, or persons" behind September 11. Successive administrations stretched it across operations in Afghanistan, Yemen, Somalia, Libya, Syria, Niger, and elsewhere, including against ISIS, an organization that did not exist in 2001."
- Why it under-teaches: The dispute is what those words can bear, and the reader gets the narrator's verb in place of the text. The Checkpoint that follows asks them to judge an application of a sentence they have not read.
- What a veteran professor would do: Print the sentence (the statute is in `sources:`; its text needs adding). Ask which words would have to carry an organization founded after 2001, and what is absent; the lesson's own answer supplies it ("no geographic limit or sunset"). The 2027 Checkpoint then becomes a question only the text can answer.

**5. The foreign-aid misperception is reported, not elicited** — rubric R1 · impact Medium
- Where: `packs/foreign-policy/lessons/01-how-it-works.mdx`
- Passage: "Foreign aid has historically run at about 1 percent of federal spending — though polls consistently find Americans guessing 20 percent or more."
- Why it under-teaches: The learner reads about other people's wrong guess instead of making their own. The lesson uses no simulator, and GuessTheShare exists for this.
- What a veteran professor would do: Ask for the reader's number before the toolkit section, reveal 1 percent, then give the poll finding. The same move fits "treaties have made up less than 7 percent of U.S. international agreements".

##### Listening version
- Rethought for the ear, not re-voiced: "Consult. Report in 48 hours. End in 60 days." and "A treaty. A statute. A signature." Lecture 2 builds each school in one order, and all three lectures ask once for the best case for the less convincing side.
- Lecture 1 does what its reading does not: Hamilton and Madison each get an attributed key line, then "You may already lean toward one of those two. So take the other."
- Weakness, `lectures/02-the-strongest-cases.md`: twelve evidence items and about ten named authors, repeated in the gather ("Its evidence: alliances deter, democracies rarely fight each other, soft power, and the dollar."). One strongest piece of evidence per school would survive a walk.

##### Assessment
- Lessons 2 and 3 are strong. "Whose program is this?" turns on one tell ("The budget number gives it away"), and the lesson 2 free response asks for the least persuasive school's "strongest claim in terms its own advocates would accept".
- `assessments/01-how-it-works.yaml` is weaker than the lesson's own checks. Three of four multiple-choice items are recall ("When was the last formal U.S. declaration of war?"), and distractors such as "There's no functional difference." encode no confusion a learner has. The reading's 2027 ISIS-offshoot Checkpoint shows the kind of item to write.
- In 11 of 12 multiple-choice questions the correct choice is the longest.

##### Video
- Video 2 keeps the three schools parallel and its hand-off names what is missing ("sets the Thucydides Trap against its critics").
- Video 1 carries two ideas: the war-power gap, then a new scene, "Promises that last, and promises that do not". Video 3 is the lesson compressed (ruling, four fronts, war powers, pledge, pattern), with a table read aloud: "On trade, Congress holds the tariff power unless it delegates it. On China, the executive holds the export controls." Its one-idea video is already inside it, in the scene "Three schools, one pledge".

##### Rewrite candidate
- Where: `packs/foreign-policy/lessons/02-the-strongest-cases.mdx`
- Passage: "Strip away the slogans and the schools divide on three questions. An empirical one: *what caused the long peace?* There has been no war between great powers since 1945 — the stretch historian John Lewis Gaddis dubbed "the Long Peace" — and the schools disagree about whether American [[term:hegemony]] produced it, nuclear [[term:deterrence]] did, or luck did. An accounting one: *do specific commitments pass a cost-benefit test* — NATO enlargement, Middle East presence, Taiwan? And a values one: *should American power serve liberal ends, or only security and prosperity narrowly defined?* Walter Russell Mead's *Special Providence* (2002) maps the temperaments beneath the answers: Hamiltonians (commerce-first), Wilsonians (values-first), Jeffersonians (keep the republic uncorrupted by empire), Jacksonians (slow to anger; total when roused). The three modern schools are coalitions of those instincts."
- The rewrite should: Start from the one fact nobody disputes (no great-power war since 1945) and ask the reader to write down what they think kept the peace, before any school is named. Then show that their answer is one of three, and name the schools from the answers. Hold or cut Mead's four traditions, which the lesson never uses again; the paragraph introduces seven labels before the reader has reasoned with one.

##### Other
- `assessments/03-the-policy-landscape.yaml` q1 says "roughly $165 billion subsequently ordered returned to importers"; the lesson gives only "as much as $175 billion, by the Penn Wharton Budget Model's projection".
- `lessons/03-the-policy-landscape.mdx` ends on an app instruction in running prose ("Declare a position at `/me/positions/new` with `slug: foreign-policy`") and does not return to the February 20 ruling; its lecture does.
- The NATO paragraph of `lessons/01-how-it-works.mdx` holds more than fifteen figures; "5 percent of GDP by 2035" is never set beside the 3.4 percent that lesson 2 says the United States spent in 2024.

### Information skills

#### media-literacy — Media Literacy

level: intro · reading level: 3 · contested: yes · lessons: 3

**Scores:** R1 3 · R2 3 · R3 3 · R4 3 · R5 3 · R6 4 · R7 4 · R8 3 · R9 3 · R10 4 · R11 5 · R12 4

##### Strong
- One case carried through a whole lesson, chosen because it hurts everyone. `packs/media-literacy/lessons/03-who-decides-whats-true.mdx`: "The episode is this lesson's case study precisely because it indicts everyone's preferred referee at once." Each perspective has to answer it ("Yes, the gatekeepers blew the lab-leak call. Notice, though, *who produced the reversal*"), so the tabs reply to each other.
- A symmetry test and a falsifier, with no verdict (same file): "if you cheered when platforms suppressed the claim you hated, and raged when they suppressed the one you liked, your actual position is not one of the three above". The best contested lesson of the nine reviewed here.
- Use first, name second. `packs/media-literacy/lessons/02-the-verification-toolkit.mdx` shows the fact-checkers leaving the page before "Wineburg and McGrew called it **lateral reading**", then gives one analogy that the lecture and video both carry: "A website's surface is testimony from the *defendant*."
- Candour about its own product (`03-who-decides-whats-true.mdx`): "A media-literacy pack that hyped its own product would be self-refuting."

##### Weak

**1. The lesson about being fooled by a page never puts the learner in front of a page** — rubric R1 · impact High
- Where: `packs/media-literacy/lessons/02-the-verification-toolkit.mdx`
- Passage: "Many were taken in by polished advocacy sites. The fact-checkers did something that looked, at first, like cheating: within seconds they *left* the page, opened new tabs, and checked what the rest of the web said about the source."
- Why it under-teaches: The reader meets the study from the winning side, already knowing the page lies. They never find out that they too would have stayed and counted the footnotes, so lateral reading stays a fact about historians, not a correction of their own habit.
- What a veteran professor would do: Before the study, describe an invented site only by what the page itself shows: design, footnotes, a ".org" address, an About page. Lesson 1's "Madison County Courier", with its "professional layout and bylined stories", will do. Ask for a trust rating and *what would you do next?* Then reveal that the historians did what the reader just did.

**2. The four moves get four different clause-long examples, and the image that opened the lesson is never worked through them** — rubric R2 · impact High
- Where: `packs/media-literacy/lessons/02-the-verification-toolkit.mdx`
- Passage: "it is real material amputated from context: a 2014 flood video relabeled for this week's storm, a quote truncated at the comma that reversed it, a study's page-38 caveat promoted to a headline."
- Why it under-teaches: SIFT is taught as a numbered list with a fresh illustration for each move, so the learner sees each move once and the sequence never. The Helene image stays an anecdote about other people.
- What a veteran professor would do: Carry the girl in the boat through all four with the lesson's own facts. Stop: the surge the image was "engineered" to produce. Investigate: a sharer who "didn't know where the photo came from". Find better coverage: "Real photographs of Helene's devastation existed in abundance", plus the two fact-checks in `sources:`. Trace: the versions in which "even her puppy's markings changed". Then ask which single move would have been enough.

**3. The rule to ask "what the rest of the web says" and the section "When searching makes it worse" are never reconciled, so the courtroom analogy never gets its limit** — rubric R8, R3 · impact Medium
- Where: `packs/media-literacy/lessons/02-the-verification-toolkit.mdx`
- Passage: "The only evidence a fabricator cannot manufacture is what the rest of the web says when asked about them."
- Why it under-teaches: Three sections later a fresh false claim is said to exist online "almost exclusively in the words of the people pushing them". A careful reader is left with two rules that collide and nothing to decide between them.
- What a veteran professor would do: Say where the analogy breaks: cross-examination works only when the witnesses are independent of the defendant, which is lesson 1's own line ("Two hundred logos can equal exactly one source"). Then vary one fact and ask again: the same claim an hour old, and a month old.

**4. Lesson 1 gives the answer, then asks the question** — rubric R1, R6 · impact Medium
- Where: `packs/media-literacy/lessons/01-how-the-information-ecosystem-works.mdx`
- Passage: "The same earthquake story appears, nearly word-for-word, on 200 small news sites within an hour. Is that evidence the story is well-confirmed — or something else?"
- Why it under-teaches: The check follows the pipeline that has just explained syndication ("which is why the same article appears everywhere with different logos"), and "or something else?" gives away the rest. Asked cold, most readers would say 200 sites confirm it, and that wrong answer is the lesson. The chronological-feed study is handled the same way: a result that would break the reader's forecast ("no significant change in polarization, political knowledge, or attitudes") is reported, not predicted.
- What a veteran professor would do: Open the pipeline section with the earthquake, asked neutrally (*how confident are you that it is true?*), and let the pipeline correct the answer. Before the feed study, describe the experiment and ask what happened to polarization.

**5. The pack's toolkit is never tested on the pack's own hardest case** — rubric R3, R10 · impact Medium
- Where: `packs/media-literacy/lessons/03-who-decides-whats-true.mdx`
- Passage: "**Civic-empowerment:** citizens equipped to weigh confidence levels ("low confidence," "contested") were never at the mercy of either the premature "debunked" label or the later "proven true" overclaim."
- Why it under-teaches: In February 2021 no "low confidence" label was on offer. By the lesson's own timeline, "Mainstream coverage routinely attaches "debunked" or "conspiracy theory."" A reader doing lesson 2's "Find better coverage" would have found the consensus. This is the hardest case for the literacy-first view and for lesson 2, and it is asserted away in a check answer.
- What a veteran professor would do: After the timeline, ask: *It is February 2021. Run the four moves on the lab-leak claim. What does each one return?* Then: what did the toolkit get right, and what could it not have told you? The pack already holds an honest answer (calibrated trust separates unproven from false). Let the learner reach it, and lesson 3 becomes the test of lesson 2.

**6. Fourteen fallacies arrive in one section, by matching and flashcards** — rubric R4 · impact Medium
- Where: `packs/media-literacy/lessons/02-the-verification-toolkit.mdx`
- Passage: "These have names, and naming them is the fastest way to stop them working on you. The glossary holds the full cluster; drill the core set below."
- Why it under-teaches: Fourteen terms, each met as a label with a one-line specimen, is recognition practice. The reader never has to find a move inside an argument that is not already labelled, and the section is a second subject joined on with "Verification has a second front."
- What a veteran professor would do: Keep the two the lesson itself flags, the Gish gallop and whataboutism. Give one short invented argument that commits both and ask what is wrong with it before naming either. Move the rest to the glossary or a lesson of their own.

**7. The closing test asks about "YOUR current lean", but the lesson never asked for one** — rubric R1 · impact Medium
- Where: `packs/media-literacy/lessons/03-who-decides-whats-true.mdx`
- Passage: "Design a quick falsification test for YOUR current lean. What near-term, observable evidence would move you toward each of the other two positions?"
- Why it under-teaches: A falsification test bites only on a position the learner has committed to. Without one, the reader can adopt whichever view the lesson made most comfortable and test that.
- What a veteran professor would do: Poll before the tabs, straight after the timeline: who should referee, professionals, crowds, or citizens themselves? Hold the answer and return to it at the closing Checkpoint.

##### Listening version
- Lecture 1 found a better order than its reading. The pipeline comes before the collapse of local news, so "Go back to the expensive layer, the one I called shrinking" lands; the reading puts the collapse first, before the reader knows there is a reporting layer.
- The refrain is the recall prompt: "I gave you one question, in two halves. Can you still say both halves?" Lecture 3 makes the listener derive, not repeat: "You have heard two of those readings. Can you say them back? And can you work out the third?"
- Weakness, `lectures/02-the-verification-toolkit.md`: "Here are eight more, each in a breath." and a gather item ten names long ("The straw man and the red herring. The slippery slope, and begging the question."). The standard's rule that flashcard facts belong in the gather produces this; the cure is upstream, in the lesson.

##### Assessment
- Transfer items are good and name the tempting error: searching the caption verbatim "walks straight into the data void". The lesson 3 free response is the strongest in the pack (argue "AGAINST your own pick"), with the seed "Grade the self-argument, not the pick."
- Half of the multiple-choice items ask what a study or report found, e.g. "Which pairing of figure and civic consequence", with distractors no one believes ("About 500 papers lost since 2005; the main consequence is reduced sports coverage.").
- The correct choice is the longest in 11 of 12.

##### Video
- Video 3 works: one case, three views in parallel, and a hand-off that makes the lesson wanted ("a test for your own lean").
- Video 2 is the lesson compressed: five scenes that walk the open and four sections, all four moves in one breath, and a hand-off that is a contents list ("The lesson also covers reverse image search, the kinds of article, how to read a correction, and a field guide to bad arguments."). Its one idea with one example is scene two, the Stanford study.
- Video 1 carries three ideas: who pays, one source behind many logos, and the leaky bubble.

##### Rewrite candidate
- Where: `packs/media-literacy/lessons/02-the-verification-toolkit.mdx`
- Passage: "The foundational study here watched experts fail. Sam Wineburg and Sarah McGrew of the Stanford History Education Group put three groups in front of live, unfamiliar websites: ten PhD historians, twenty-five Stanford undergraduates, and ten professional fact-checkers (*Teachers College Record*, 2019). The historians and students did what school had always rewarded — they read **vertically**, staying on the page, judging the site by its own evidence: the professional design, the footnotes, the ".org" domain, the About page. Many were taken in by polished advocacy sites. The fact-checkers did something that looked, at first, like cheating: within seconds they *left* the page, opened new tabs, and checked what the rest of the web said about the source. Reading less of the page and more *about* it, they reached more accurate judgments in a fraction of the time. Wineburg and McGrew called it **lateral reading**, and the finding has reshaped how [[term:source-criticism]] is taught."
- The rewrite should: Put the reader through the task first, on an invented site described only by its surface, and record their judgement. Then tell the study as the story of people who did exactly what the reader just did. Name vertical and lateral reading only after both behaviours have been seen. Keep every fact.

##### Other
- `lessons/03-who-decides-whats-true.mdx` draws the three degraded forms at unequal length: two quips, and for the skeptic about sixty words and "a man with a rifle inside a Washington pizzeria". The lesson's own "unanimous, prestigious, catastrophically wrong WMD consensus of 2002–03" would balance the institutionalist's.
- `pack.yaml` sets level intro, but lesson 3 uses "Prebunking", "RCTs" and "synthetic-control study" without defining them.
- `lessons/01-how-the-information-ecosystem-works.mdx`: "5 to 11 basis points" is not converted for an intro reader. The lecture drops the unit ("the town pays more to borrow").

#### reading-the-numbers — Reading the Numbers

level: advanced · reading level: 3 · contested: yes · lessons: 3

**Scores:** R1 3 · R2 4 · R3 4 · R4 3 · R5 3 · R6 4 · R7 4 · R8 4 · R9 3 · R10 3 · R11 4 · R12 4

##### Strong
- Three cold opens that are problems, not scenery. `packs/reading-the-numbers/lessons/02-correlation-causation-and-the-study-behind-the-headline.mdx`: "Neither is lying, and by the end of this lesson you will know how that is possible", paid off five sections later ("Which resolves this lesson's opening puzzle."). `packs/reading-the-numbers/lessons/03-models-forecasts-and-what-to-trust.mdx`: "which of those three numbers was wrong — and how could you ever know?"
- An analogy with its limit stated (`03-models-forecasts-and-what-to-trust.mdx`): "Elections are weather's evil twin: the forecast is consumed by millions, but feedback arrives *once every four years*".
- Numbers a person can hold, and a chart that owns its defects (same file): "events with a 29 percent chance happen slightly more often than flipping two heads in a row"; the calibration figure's caption says "The other dots are illustrative."
- Hold the question, vary the design. Lesson 2's OrderIt ranks "five studies of the same question", which is the veteran's move; the prose above it uses a different example for each rung and could climb on that one question too. In `packs/reading-the-numbers/lessons/01-how-polls-work-and-fail.mdx` the Digest is carried to the point of the section: "It missed by 19 points."

##### Weak

**1. The central misconception is announced and then tested; the learner is never allowed to hold it** — rubric R1 · impact High
- Where: `packs/reading-the-numbers/lessons/01-how-polls-work-and-fail.mdx`
- Passage: "And (d) is the oldest confusion in the subject: once the population is much larger than the sample, its size barely enters the formula"
- Why it under-teaches: The lesson knows the wrong belief every newcomer brings (a bigger country needs a bigger sample) and saves it for a distractor, after the text has already said "Not 1,000 per state. One thousand, total". A belief the reader was never asked to state is not dislodged by being told it is old.
- What a veteran professor would do: Before the section, two questions. How many people must you ask to know what 260 million adults think, within 3 points? How many for Wyoming? Let the proportional guess stand, then bring the soup. See the rewrite candidate.

**2. Check stems announce that an error is present** — rubric R6 · impact High
- Where: `packs/reading-the-numbers/lessons/01-how-polls-work-and-fail.mdx` (the same pattern in lesson 2)
- Passage: "Your friend says five agreeing polls make a tie five times as certain. What's wrong with that?"
- Why it under-teaches: Four of the pack's five Checkpoints say in the stem that something is off ("Before repeating it, what arithmetic do you run?"; in lesson 2, "Before crediting the cameras, what's the rival explanation" and "what's the alternative reading"). The friend, the mayor and the challenger make the mistake; the learner is cast as the auditor. No headline arrives marked as suspect, and noticing unprompted is the skill.
- What a veteran professor would do: Pose the case neutrally and let the learner commit. *Five final-week polls, all 48–48, each ±3.5. How much surer are you than with one?* *Shootings on those ten blocks fell 25 percent. Did the cameras work?* Then let the answer name the tempting response, as the QuickCheck explanations already do ("Note that (b) and (d) overcorrect").

**3. The p-value's misreadings are listed before the reader can make them, and the flight instructors are corrected in the next sentence** — rubric R1 · impact Medium
- Where: `packs/reading-the-numbers/lessons/02-correlation-causation-and-the-study-behind-the-headline.mdx`
- Passage: "It is *not* the probability the finding is true, not the probability the result was chance, and not a measure of importance"
- Why it under-teaches: The QuickCheck that follows has those three misreadings as its distractors, but by then the reader has been warned off each one. Likewise "so criticism works and praise corrupts. The statistics say otherwise" leaves no beat in which the reader can agree with the instructors.
- What a veteran professor would do: Move the existing QuickCheck (the civics curriculum, p = 0.04) above the definition, so the reader's own pick becomes the evidence. In the Kahneman story, stop after the instructors' conclusion and ask whether they were right, and what else would produce the same pattern.

**4. A guess widget whose answers are printed in the sentence before it** — rubric R1 · impact Medium
- Where: `packs/reading-the-numbers/lessons/01-how-polls-work-and-fail.mdx`
- Passage: "the response rate had fallen from 36 percent in 1997 to 9 percent in 2016 and 6 percent by 2018 — and conventional live-caller polling has only retreated further since. Commit to a guess before you reveal these; the size of the collapse is the point."
- Why it under-teaches: Three of the widget's four values are in that sentence, and the fourth (2.4 million of ten million) is in the cold open. Nothing is left to guess.
- What a veteran professor would do: Cut the three figures from the prose and ask first. After the reveal, read the result in a unit a person can hold: from more than one household in three to about one in seventeen.

**5. The record section changes its measure of error from sentence to sentence** — rubric R9 · impact Medium
- Where: `packs/reading-the-numbers/lessons/01-how-polls-work-and-fail.mdx`
- Passage: "Across 611 final-two-week polls of all contests, the average absolute error on the two-party margin was 3.3 points, down from 5.3 in 2020 and 5.2 in 2016; national presidential polls missed by 2.6 on average (about their long-run norm), and state presidential polls by 3.0 — their most accurate cycle since 1944."
- Why it under-teaches: Over three paragraphs and a figure the reader meets absolute and signed error for national, state and all-office polls, until the caption has to explain its own bars ("4.6 for 2020 here, against 3.9 for national presidential polls and 4.3 for state ones"). The two facts that matter, how big and which way, are lost in the bookkeeping.
- What a veteran professor would do: Name two measures once, size of miss and direction of miss, and give each for the three cycles from the same family of polls: 5.2, 5.3, 3.3, and the figure's 3.1, 4.6, 2.7. The rest goes to the source note. Then "the third in a row pointing the same direction" can be read off the page.

**6. In lessons 1 and 2 the contested positions are one closing paragraph, and the strongest objection gets half a sentence** — rubric R10 · impact Medium
- Where: `packs/reading-the-numbers/lessons/01-how-polls-work-and-fail.mdx`
- Passage: "2024 looked good partly because the race sat close to the polls' standing bias."
- Why it under-teaches: That clause is the skeptic's best argument and the hardest question for the institutionalist reading. It arrives after the last check, with no reply. Lesson 2's three positions on method sit in the same kind of coda. The lectures give each position a section, an attributed key line and a steel-man pause.
- What a veteran professor would do: Put it at the hinge, straight after the 2024 record: *Polls overstated Democrats three cycles running, and 2024's error was the smallest. Is the problem shrinking?* Give the institutionalist's answer and the skeptic's, then ask what result in 2028 would tell them apart. The assessment's seed already points there ("err the other way — and would their protocol catch it?").

**7. The Taleb and Clayton dispute is stated at a level the reader can only take on authority** — rubric R4, R2 · impact Medium
- Where: `packs/reading-the-numbers/lessons/03-models-forecasts-and-what-to-trust.mdx`
- Passage: "a legitimate one must follow a martingale — already incorporating predictable future swings, so the forecast itself shouldn't be forecastably volatile."
- Why it under-teaches: Binary option, martingale and arbitrage arrive in three sentences, and the reply is that the heuristic "is simply false". The reader can report who said what but cannot see what would make either right, so the perspectives that follow rest on a dispute they could not referee.
- What a veteran professor would do: One small invented case before any term, labelled as illustrative: a forecast that reads 80, then 50, then 80, on a schedule anyone could have predicted. Could you profit by betting against it at 80? That is Taleb's point. Now let the swings follow news nobody could foresee: that is Clayton's. The dispute lives in the lesson's one adverb, "forecastably". Then name the martingale.

**8. The pack's one live political episode is narrated from one side** — rubric R10 · impact Medium
- Where: `packs/reading-the-numbers/lessons/03-models-forecasts-and-what-to-trust.mdx`
- Passage: "Nobody serious claims the BLS now fabricates numbers; the documented dangers are subtler."
- Why it under-teaches: "Nobody serious" settles by label what a contested pack should argue, and the timeline titles a nominee "A movement economist is nominated". The agencies' critics get no case in their own terms. And "default trust" is never handed its hardest case from the pack itself: lesson 2's national crime figures "partly imputed from a sample covering about two-thirds of the population".
- What a veteran professor would do: State the critics' strongest case in their words, with the same verbs (needs a sourced case). Put the FBI gap and the 258,000 revision to the institutional-numbers conservative and let that view answer. Add the symmetry question the tab gestures at ("a politician of either party"): would you hold the same burden of proof if the revision had flattered the side you oppose? A paired example from the other party needs a sourced case.

##### Listening version
- The best recall prompt in the three packs joins memory to use: "A sample of 1,000 carried a margin of about 3 points. A sample of 100 carried nearly 10. So what margin belongs to those 150 people?"
- Lecture 2 turns the reading's reveal into the listener's question: "With that chain in mind, how can both be honest?" The reading only announces the resolution.
- Weaknesses: lecture 3 keeps the page's hardest sentence for the ear ("A legitimate price already incorporates predictable future swings, so it should not itself be forecastably volatile."). Lecture 2 carries five large ideas and nine named scholars in one sitting.

##### Assessment
- The strongest set of the three packs. In "rival explanation is guaranteed — not merely possible — by how the schools were chosen?" the distractors are real rivals, and the explanation says why regression differs in kind. The lesson 3 seed makes learners test their own answer: would their five questions have "distinguished the 1-percent-Trump models from the 29-percent one in 2016?"
- Weakness: `assessments/01-how-polls-work-and-fail.yaml` q3 carries its conclusion in the stem ("why does this convergence weaken a polling average?"), so only the reason is left to pick.
- The correct choice is the longest in 11 of 12.

##### Video
- Video 3 is the model: one question, one case, a pause on the question ("Which of those three numbers was wrong, and how could you ever know?"), one idea.
- Video 2 spends the lesson's best puzzle in its first scene and solves it: "Neither is lying. One counts crimes that were reported to police and passed along." The lesson withholds that until its last section. The video then adds the ladder, regression to the mean and three positions: four ideas in four scenes. Better to leave the two numbers unresolved and hand off on them.

##### Rewrite candidate
- Where: `packs/reading-the-numbers/lessons/01-how-polls-work-and-fail.mdx`
- Passage (two consecutive paragraphs): "Start with the part that genuinely deserves the word miracle. If — a load-bearing if — every member of a population has a known, nonzero chance of landing in your sample, then a sample of about 1,000 estimates a percentage for the whole population within about ±3 points, 95 times out of 100. Not 1,000 per state. One thousand, total, for a country of roughly 260 million adults." and "The intuition is soup: a cook judges the pot from one spoonful — not because the spoon is large relative to the pot, but because the pot is *stirred*, and random selection is the stirring. Population size thus drops out of the math almost entirely; a random sample of 1,000 reads the United States about as precisely as it reads Wyoming. What governs precision is absolute sample size, and the returns diminish brutally:"
- The rewrite should: Open on the two questions (the country, then Wyoming) and let the reader's proportional guess stand before any number is given. Bring the soup as the answer to their own guess. Then carry the soup into the next section and say where it breaks, using the lesson's own words for a pot that is no longer stirred ("ask the unusual people willing to answer, then statistically reshape them"). Keep the table and every figure.

##### Other
- `lessons/02-correlation-causation-and-the-study-behind-the-headline.mdx` holds five hard ideas (the ladder, confounding, regression to the mean, the p-value, selection); it reads as two lessons.
- `lessons/03-models-forecasts-and-what-to-trust.mdx` promises in its open that calibration governs how to read "a CBO score", but the CBO section never uses the word. What carries over is the public self-audit, which the section could say.

### History packs

#### america-in-the-world (lessons 1–5) — 250 Years of America in the World

level: intermediate · reading level: 3 · contested: yes · lessons: 5 (01–05 of 10)

**Scores:** R1 2 · R2 3 · R3 5 · R4 3 · R5 4 · R6 4 · R7 4 · R8 2 · R9 3 · R10 4 · R11 3 · R12 3

##### Strong
- **Every lesson changes one fact and asks again (R3).** `packs/america-in-the-world/lessons/05-war-boom-and-depression.mdx`: "Suppose the 1924 law had kept the 2 percent rate but counted from the 1920 census instead of 1890. Who would have gained the most, and who would have gained nothing?" Lessons 01 to 04 each have an equal.
- **Documents overturn a claim (R5).** `lessons/03-civil-war-and-reconstruction.mdx`: "South Carolina's grievance was Northern states' rights".
- **Perspectives meet, and facts are split from weights (R10).** `lessons/04-industrial-rise.mdx`: "Both tabs cite the same studies. The quarrel is over how to weigh an industry's head start against the higher prices everyone else paid for it."
- **Contingency is kept where a number can carry it (R2).** `lessons/02-expansion.mdx`: "The 102-to-97 House vote shows that removal was a political choice that could have gone the other way."

##### Weak
**1. The Depression's two hardest mechanisms get a clause each, with no case and no analogy** — rubric R8, R4 · impact High
- Where: `packs/america-in-the-world/lessons/05-war-boom-and-depression.mdx`
- Passage: "A dollar was a promise of a fixed weight of gold, $20.67 an ounce, and the system tied countries' interest rates together."
- Why it under-teaches: Nothing lets the reader work out why that promise made the New York Fed raise rates in a banking panic, so the three tabs that follow can be recognised, not reasoned with; the QuickCheck's answer is the tab's own finding. Deflation likewise: "made every debt heavier, because incomes fell while the sums owed did not".
- What a veteran professor would do: Stay in New York as Britain leaves gold in September 1931. Ask first: banks are failing and gold is leaving, so raise the rate or cut it? Name the gold standard afterwards, with one plain analogy and its limit, and work deflation through one debtor (needs a sourced case).

**2. Hinge decisions arrive with the outcome attached** — rubric R1, R2 · impact High
- Where: `packs/america-in-the-world/lessons/03-civil-war-and-reconstruction.mdx`
- Passage: "Southern leaders expected that dependence to bring Britain in." Next paragraph: "The bet failed step by step."
- Why it under-teaches: The lesson builds a real forecast (77 percent of Britain's cotton) and breaks it before the reader can make it; the moment London nearly acted is a clause in a tab ("how seriously Britain's cabinet weighed mediation in 1862"). In 04 the Sherman Act's words and the ruling that "a company refining about 98 percent of the country's sugar had not broken it" share a breath.
- What a veteran professor would do: Stop at 77 percent and ask what Britain will do. Tell 1861 and 1862 forward from London, then bring in the three readings as answers to why the forecast failed. In 04, let the reader rule on sugar first, then set it beside the 1911 Standard Oil breakup already in the tab.

**3. The two New Deal tabs argue about different policies** — rubric R10 · impact Medium
- Where: `packs/america-in-the-world/lessons/05-war-boom-and-depression.mdx`
- Passage: "Christina Romer (1992) found that nearly all the recovery before 1942 came from monetary expansion, fed by gold flowing in after the 1933 devaluation and by capital fleeing Europe after 1935."
- Why it under-teaches: The defence's lead evidence is about money and gold; the critics' is about "policies toward industry and labor". Both could hold, yet the tabs read as a contradiction, and neither side meets its hardest fact.
- What a veteran professor would do: Split the question: what ended the contraction, and what the programmes did to hiring. Put "still 14.6 percent in 1940" to the defenders and "Real output passed its 1929 level in 1936" to the critics. No verdict.

**4. The opening case is dropped** — rubric R2, R12 · impact Medium
- Where: `packs/america-in-the-world/lessons/03-civil-war-and-reconstruction.mdx`
- Passage: "One life ran the arc of this lesson: slavery, war, freedom, the vote, and its loss."
- Why it under-teaches: Smalls returns once ("Smalls among them") and the era is told as four surveys. McAdoo's closed exchange (05) goes the same way: the reader never learns why shutting it mattered, though the close says his "choices in 1914 began the dollar's rise".
- What a veteran professor would do: Bring Smalls back at each joint with what is already here: the Proclamation that "opened the army and navy to Black men", his seat in Congress, and the 1895 convention as the setting for the poll-tax check. Close on him, as the lecture does. More on Smalls needs a sourced case.

**5. The pack's one continuous number changes unit, and source notes sit in the prose** — rubric R9 · impact Medium
- Where: `packs/america-in-the-world/lessons/05-war-boom-and-depression.mdx`
- Passage: "Maddison gives no world total for 1913 or 1929; the nearest, for 1920, puts the United States at 22.5 percent of world output."
- Why it under-teaches: This is the fifth figure and third measure in the first paragraph of "Who shared the boom of the 1920s", a section that never shows the boom. The Britain comparison is "about 84%" in 01, "87% → 82%" in 03, "about 23 percent more" in 04 and "1.36 times" here.
- What a veteran professor would do: Hold one unit (Britain = 100) for the whole pack, show the series so far at the top of each lesson, and ask for the next point before giving it. Move provenance into the caption.

**6. The sorting repeats but never accumulates** — rubric R7, R12 · impact Medium
- Where: `packs/america-in-the-world/assessments/05-war-boom-and-depression.yaml`
- Passage: "Choose one American advantage from 1914 to 1941 and argue which kind it was: geography and timing, choices and policy, or the troubles of other nations."
- Why it under-teaches: The same task closes all five assessments, and no lesson's prose looks back. 01 ends "the United States would not sign another formal alliance for nearly a century and a half"; 05 says "[[term:isolationism]] became law in the 1930s" without Washington's rule.
- What a veteran professor would do: From 02 on, open with the last era's sort and ask whether the mix has shifted. In 05, set Washington's "as little political connection as possible" beside the neutrality laws and Lend-Lease and ask what changed: the geography or the choice.

##### Listening version
- The lectures read sources more slowly than the page. 01: "Negroes, or other property. The treaty that recognized American independence listed enslaved people among the property to be left behind." All five place think-pauses before reveals and close on the opening image.
- All keep the page's five sections in order. 03 drops the page's best question (the poll tax) and tells its answer: "Words on paper were not enough."
- 05 names about two dozen scholars, too many for the ear: "Gareth Davies and Martha Derthick argue that Southern Democrats were not the source."

##### Assessment
- The best items transfer: solar panels for tinplate (04 q2), Group X and Group Y for the base year (05 q2), "Which statement would all three accept?" (03 q3). Explanations say why each distractor tempts.
- 04 q1 is recall with number-swap distractors: "Which statement matches the estimates this lesson uses for where the United States stood between 1860 and 1913?"

##### Video
- All five have five scenes for five sections, in lesson order. 03 gives six readings a sentence each: "W. E. B. Du Bois made freedpeople the story's actors. Eric Foner's verdict is unfinished, not failed."
- Hand-offs are inventories: "The lesson has the laws the Union passed while it fought, and the case for each reading."
- 02's first two scenes show the alternative: one case, one idea. `_intro.md` opens well, on "about 2 percent" becoming "about 27 percent".

##### Rewrite candidate
- Where: `packs/america-in-the-world/lessons/01-founding.mdx`
- Passage: "Then Europe went to war. Revolutionary France executed its king in January 1793 and was soon fighting Britain and Spain. The 1778 treaty had guaranteed France's American islands "forever," and France wanted help. On April 22, 1793, Washington proclaimed instead "a conduct friendly and impartial toward the belligerant Powers." Britain seized American ships and sailors anyway, and John Jay's treaty, approved by the Senate 20 to 10 in June 1795, got the British out of the Great Lakes forts but settled little else. Spain, beaten in Europe and afraid of an Anglo-American alliance, gave Thomas Pinckney a treaty on October 27, 1795, opening the Mississippi and New Orleans to American trade, without the alliance Spain asked for. France, angry at Jay's treaty, seized American ships, and from 1798 the old allies fought an undeclared naval war. Congress also lengthened the wait for citizenship, which a 1790 law had opened only to a "free white person." The Convention of 1800 ended the war and the alliance; the United States would not sign another formal alliance for nearly a century and a half."
- The rewrite should: Stop in April 1793 with the treaty's "forever" on the table, an army counted at 718 in 1789 and a government living on import duties, and make the reader choose before Washington does. Tell Jay's treaty, Pinckney's and the naval war as consequences, each from what was known then.

##### Other
- In assessments 02 to 05 all 16 multiple-choice answers are choice `a`; a quick search of the app's source found no shuffling.

#### america-in-the-world (lessons 6–10) — 250 Years of America in the World

level: intermediate · reading level: 3 · contested: yes · lessons: 5 (06–10 of 10)

**Scores:** R1 3 · R2 3 · R3 5 · R4 4 · R5 4 · R6 4 · R7 4 · R8 4 · R9 3 · R10 4 · R11 4 · R12 4

##### Strong
- **One fact varied, in every lesson.** `lessons/07-civil-rights-and-the-sixties.mdx` turns Dudziak's argument into a prediction ("Suppose that in 1961 a newly arrived ambassador from an African nation is refused a meal at a roadside diner in Maryland.") and the answer finds its limit: "a fix for visitors could come long before any change for Black Marylanders at the same diners".
- **A speaker's own words, tested against what followed.** Lessons 7 to 10 each turn on a confident sentence from the time (Johnson's "not a revolutionary bill", Nixon's "suspend temporarily", Clinton's "one-way street", the 2008 forecast), and `lessons/08-the-1970s-turn.mdx` sets text against memory: "the word malaise never appears in it." Contingency, done through documents.
- **An analogy with its limit; readings that can be wrong.** `lessons/09-globalization.mdx`: "a permanent lease changes nothing on the bill and everything about whether anyone builds a factory", then "The image breaks in one place". `lessons/10-since-2008.mdx` ends each perspective on "What would change it:" and never mixes yardsticks.

##### Weak

**1. The last lesson's crux, two yardsticks moving opposite ways, is left to a caption and a twelve-row table read in five words** — rubric R9 · impact High
- Where: `packs/america-in-the-world/lessons/10-since-2008.mdx`
- Passage: "The rows point different ways. One caution: the Federal Reserve's broad dollar index averaged about 91 in 2008 and about 123 in 2025, so part of the market-rate rise is a stronger dollar."
- Why it under-teaches: The title's question (slipping or holding) turns on why the purchasing-power share fell (17.8 to 14.6) while the market-rate share rose (22.8 to 26.0). The learner is told never to mix them, not why they diverge or which question each answers; the assessment says only "they answer different questions".
- What a veteran professor would do: Lift those two rows out ahead of the table, as the lecture does ("One thing in the lesson's table matters most."). Make the reader commit first: did America's share rise or fall? Show both, with one invented, neutral case of the same goods priced in two countries and where it breaks. Then ask what each reading says of the yardstick the other cites.

**2. A failed prediction is announced, not discovered, and its cause is never given** — rubric R1 · impact High
- Where: `packs/america-in-the-world/lessons/07-civil-rights-and-the-sixties.mdx`
- Passage: "Johnson's prediction did not hold. In 1970 the foreign-born share hit 4.7 percent, its lowest since counting began in 1850; then it climbed."
- Why it under-teaches: The reader has just been given the rules (three-quarters of capped visas for relatives, 20,000 a country, filing order) and could reason forward. Instead comes the result, seven more percentages, and no reason a relatives-first law changed where people came from.
- What a veteran professor would do: Ask before the reveal: in 1960, 75 percent of the foreign-born were European and most visas now go to relatives, so was Johnson right? Then the 1990 shares, then the mechanism from the pack's own facts: lesson 6's "about 105 visas a year" for China beside one 20,000 limit for every country. Any further cause needs a sourced case.

**3. The era's choices are called choices but never shown being made** — rubric R2 · impact High
- Where: `packs/america-in-the-world/lessons/06-the-american-century.mdx`
- Passage: "Kennan saw the threat as mainly political, but NSC 68 called for a major military buildup in 1950, and the Korean War settled the argument: defense rose from 4.9 percent of GDP in 1950 to 13.8 percent in 1953."
- Why it under-teaches: The close says the postwar institutions "could each have gone another way", and the lesson asks the learner to weigh choice against luck. Yet the fork it does name is a clause with the outcome attached, and Truman's, Kennan's and the treaty's words are quoted and paraphrased, not read.
- What a veteran professor would do: Read Truman's sentence beside his request: $400 million for two countries, a promise naming no country and no limit. Set Kennan's "patient but firm and vigilant containment" against it, and Marshall's "not against any country or doctrine" against Moscow's fear of "U.S. economic domination". Ask which way the reader expects 1950 to go, then Korea (needs one sourced sentence), then what each school underlines in the same texts.

**4. "Three readings" answer two different questions, and only one is given its hardest case** — rubric R10 · impact Medium
- Where: `packs/america-in-the-world/lectures/07-civil-rights-and-the-sixties.md` (the page says "Three readings of the decade compete.")
- Passage: "Remember, though: the official rate leaves out noncash help, such as Medicaid and food stamps, so the same numbers can be read both ways."
- Why it under-teaches: The classical and long-movement readings dispute what the movement was; the conservative critique's "quarrel is with parts of the Great Society's design", and no scholar is named in that design's defence. The narrator's rejoinder follows only the third reading; on the page the caution ("One caution matters later") never returns.
- What a veteran professor would do: Run two debates. On the movement the sides already meet (Cha-Jua and Lang against Hall). On the War on Poverty, name the opposing case (needs a sourced case), make the measurement caveat the shared crux, and bring in the assessment's cash-for-food-stamps swap. Put each reading its hardest case in the same form.

**5. The self-reliance refrain is the narrator's own thesis, and it leans one way** — rubric R10 · impact Medium
- Where: `packs/america-in-the-world/lessons/10-since-2008.mdx` (also lessons 6 and 8, lecture 9)
- Passage: "A country that prizes self-reliance had rescued its banks with public money."
- Why it under-teaches: A real refrain, but unattributed, and in four of five lessons it corrects in one direction: a verdict on a story many Americans hold, not a question to test.
- What a veteran professor would do: Make it a standing question: what did government supply here, and what did private effort? This lesson holds the case that cuts the other way and never connects it: Mitchell Energy's "private entrepreneurship", which "played the primary role". Lesson 7's "Self-reliance cuts both ways here" is the model.

**6. Two of four hand-offs promise a question the next lesson does not take up** — rubric R12 · impact Medium
- Where: `packs/america-in-the-world/lessons/07-civil-rights-and-the-sixties.mdx`
- Passage: "How much of that turn began in the 1960s, and how much arrived from abroad, is its question."
- Why it under-teaches: Lesson 8 never names Vietnam or the Great Society; its nearest link is the quoted "large and rising fiscal imbalances". Lesson 9 promises "the politics of the places left behind", which lesson 10 does not treat. The 6-to-7 joint (a contradiction, then the 1952 brief) is the model.
- What a veteran professor would do: Have lesson 8's monetary case say whose deficits those were (needs a sourced line) and answer lesson 7's question in its close. Keep lesson 9's promise or change it.

##### Listening version
- Well made for the ear in all five: think-pauses before reveals, the steel-man pause, cues for quotations ("Listen for where his sentence ends."), a recall prompt that pays off later ("Hold on to that name. He comes back.").
- `lectures/08-the-1970s-turn.md` teaches stagflation better than its page: numbers first, then "That combination has a name. It is called stagflation." The page opens with the term ("[[term:stagflation]] is slow growth and high unemployment with rising prices, all at once."). Port the order back.
- Lecture 9 returns to its opening where the page does not: "He was right about the tariffs. The traffic, it turned out, ran both ways."

##### Assessment
- Mostly transfer, with distractors that name real confusions. Best: `06` q3 ("What are they really disagreeing about?"), `07` q3 (cash swapped for food stamps), and `09` q5, whose seed does the contingency work the lesson does not: "ask what the senator could have known in 2000 and what only became clear later".
- Weakest: lesson 10's q1, "Which statement about the votes on the 2008 and 2009 rescue laws is accurate?", is tally recall, and no question asks which finding would most weaken a reading, the transfer its "What would change it:" lines set up.

##### Video
- 5 of 5 run five scenes for five lesson sections: the lesson compressed. `videos/06-the-american-century.md` gives the Cold War a line per school after "Historians argue along three lines about why the wartime allies became enemies."
- `videos/09-globalization.md` has the right single idea (the lease) but interrupts its puzzle with the scene "After the Cold War". `videos/10-since-2008.md` is the best: one forecast, carried through.

##### Rewrite candidate
- Where: `packs/america-in-the-world/lessons/07-civil-rights-and-the-sixties.mdx`
- Passage: "The second came from the people segregation was aimed at. On December 1, 1955, Rosa Parks was arrested in Montgomery, Alabama, for refusing to give up her bus seat to a white passenger. Four days later, 90 percent of Montgomery's Black residents stayed off the buses, and a carpool of about 300 cars carried the boycott through thirteen months under a young minister, Martin Luther King Jr. It ended only after federal courts struck down bus segregation in Browder v. Gayle, affirmed by the Supreme Court in November 1956. Ending the boycott, King said the community had come to see that "it is more honorable to walk in dignity than ride in humiliation.""
- The rewrite should: Tell it forward from the fourth day, with what the boycotters could not know: how long, and whether any court would act. Pause at the one-year mark and ask what will end it; reveal Browder v. Gayle; only then state the pairing, moving "It fell to two pressures working together." to after the cases.

##### Other
- `lessons/09-globalization.mdx`: "raised Mexico’s welfare by 1.31 percent and America’s by 0.08 percent" uses the economists' "welfare" with no gloss and no human unit.

#### the-american-home — The American Home

level: intermediate · reading level: 3 · contested: yes · lessons: 7

**Scores:** R1 3 · R2 3 · R3 4 · R4 4 · R5 3 · R6 4 · R7 5 · R8 5 · R9 3 · R10 4 · R11 4 · R12 4

##### Strong
- **Invented neutral ground used as a model, then varied.** `lessons/06-the-shortage-today.mdx` builds a 10,000-home town, changes one assumption and lands on "Nothing was built or torn down. Only an assumption changed." Lessons 3 and 7 do the same; all five analogies say where they break.
- **Contested ground handled above the standard.** Positions carry their own worst case: `lessons/03-the-mortgage-and-the-new-deal.mdx`, "Its hardest question: how did the effect travel if few lenders saw the maps?" The narrator splits fact from value (`lessons/02-cities-boarders-and-wages.mdx`: "Nor can data settle the value question underneath").
- **One yardstick, held constant, defects owned.** The five-measures table recurs in all seven lessons and is read: `lessons/01-land-and-the-frontier.mdx`, "Read the table for what it cannot see."
- **`lessons/04-the-postwar-boom.mdx` is the model lesson.** "Two veterans, one subdivision, two answers", both carried for three sections; *Shelley* read to its limiting clause, then tested "on facts the Court never saw."

##### Weak

**1. The pack's hinge evidence is told in a dense paragraph, not posed as the puzzle it is** — rubric R1, R9 · impact High
- Where: `packs/the-american-home/lessons/04-the-postwar-boom.mdx`
- Passage: "The fight is over weights, and the evidence cuts both ways."
- Why it under-teaches: The lesson opens at Levittown in 1949, so the learner credits the GI Bill and Levitt. By the lesson's own figures, more than half the 1940 to 1960 rise came by 1945, before Levitt's first house. That fact separates the three readings, and it arrives as a clause beside an unexplained "7.4 percent" of a rise.
- What a veteran professor would do: After the Tolley section, ask how much of the 18-point rise came before Levitt built anything. Reveal ten points. Hand that fact to each reading to explain.

**2. Lesson 1 trades its family for a ledger and reads the era from the sorting desk** — rubric R2 · impact High
- Where: `packs/the-american-home/lessons/01-land-and-the-frontier.mdx`
- Passage: "Even the homesteaders' success rate is disputed: one count divided by the other gives 40 percent, while the Park Service now says more than half proved up."
- Why it under-teaches: Freeman is not named after paragraph two ("Freeman's claim belongs in both piles"); the Otoe and Missouria return for one sentence. What a claimant faced on filing day, roughly even odds of ever holding title, surfaces late as a dispute between counts. The learner gets homesteading's totals, not its gamble.
- What a veteran professor would do: Say what Freeman could not know on January 1, 1863: five years ahead, close to $1,000 to make a farm, odds between two in five and just over half. Beside him, the Otoe and Missouria on their 1854 treaty strip, not knowing Congress would sell it in 1880. Sort into piles last.

**3. Lesson 5 is four surveys and five positions with no case carried** — rubric R2, R4 · impact High
- Where: `packs/the-american-home/lessons/05-two-earners-and-two-crashes.mdx`
- Passage: "This lesson follows the American home through four changes between 1970 and 2008 and sorts the one-time events from the choices policy can still make."
- Why it under-teaches: Each of the four gets one confirming example. Section one alone brings stagflation, the federal funds rate, thrifts, deposit insurance and an undefined "capital forbearance". The learner can recognise each mechanism and reason with none.
- What a veteran professor would do: Carry the opening $40,000 loan: its 1971 holder at 7.33 percent, the thrift that owns it, the 1981 buyer at 18.63, the 2003 buyer at 5.83. Give 2008 its own lesson, or keep one of the two debates.

**4. The one-time/lever sort, the pack's spine, is issued as fact seven times and never argued** — rubric R10, R6 · impact Medium
- Where: `packs/the-american-home/lessons/04-the-postwar-boom.mdx`
- Passage: "Each cause can also be sorted by whether it could happen again."
- Why it under-teaches: The lesson files "The Great Compression in wages" as one-time after crediting it partly to "the war and its wage controls". The policy and circumstance readings would file it differently, so the narrator's sort does contested work. The one admission sits in a lesson 7 QuickCheck explanation ("the sort is not always clean").
- What a veteran professor would do: Let the learner sort first, then show how each reading files the Great Compression, and say the filing is part of the dispute.

**5. The primary source is quoted after its conclusion, not read** — rubric R5 · impact Medium
- Where: `packs/the-american-home/lessons/03-the-mortgage-and-the-new-deal.mdx`
- Passage: "While very much above the average of their race, it is quite generally recognized by Realtors that their presence seriously detracts from the desirability of their immediate neighborhood."
- Why it under-teaches: The page has already said such areas were graded D "whatever their residents' incomes", so the text illustrates a claim instead of proving it. The lecture reads it ("Highly respected. Above the average."); the page moves on.
- What a veteran professor would do: Put the Tacoma description first and ask what evidence of lending risk the grader offers; then generalise. Truman's "a decent home" in lesson 7 is likewise quoted and never read.

**6. Counts arrive a dozen to a paragraph, unconverted** — rubric R9 · impact Medium
- Where: `packs/the-american-home/lessons/01-land-and-the-frontier.mdx`
- Passage: "And by the National Archives' tally, of some 500 million acres the General Land Office gave out from 1862 to 1904, only 80 million went to homesteaders."
- Why it under-teaches: The captured-subsidy view's central number closes a paragraph of fifteen figures and dates. Lessons 2 and 6 have sections as dense.
- What a veteran professor would do: One number at a time, in a unit a person can hold: about one acre in six. The pack knows how: lesson 2's lecture turns the page's "22.2 percent" into "More than one family in five had earnings from children."

**7. The capstone starts a new list instead of gathering six lessons of levers** — rubric R12 · impact Medium
- Where: `packs/the-american-home/lessons/07-what-policy-could-do.mdx`
- Passage: "The second pile holds the levers: the long, low-down-payment mortgage that the FHA and VA guaranteed, the tax code's treatment of homeowners, the highways that put cheap land within commuting range, and local rules that let a builder put up thousands of houses on one tract."
- Why it under-teaches: Earlier lessons named levers: building codes (2), "a temporary agency that rewrites failing mortgages" (3), labor law and fair housing enforcement (4), deposit insurance and monetary policy (5). The final table of eight leaves them out, so the refrain does not pay off.
- What a veteran professor would do: Open lesson 7 with the six piles as built, ask which levers 1950 used, narrow to eight and say what was set aside. Close on the Tolleys and Gene Burnett.

##### Listening version
- All seven scripts return to the opening image and ask once for the best case of the less convincing side; all seven are also the page re-voiced, section for section.
- Think-pauses come after the telling; hinge questions get 1.3 seconds. `lectures/07-what-policy-could-do.md`: "The state gives every family a grant of 20,000 dollars toward a down payment. What happens?" then `[beat]`. `lectures/03-the-mortgage-and-the-new-deal.md`: "Did the new system raise homeownership right away? [beat] No."
- Lecture 3 drops the page's "hardest question"; lecture 5 names twenty people.

##### Assessment
- Mostly transfer and well built (02 q1, 02 q3, 06 q2). Seeds make learners classify their own disagreement (`assessments/07-what-policy-could-do.yaml`: "about evidence or about whose needs should count first").
- The sort is tested as list recall: 04 q4, "Which cause of the postwar boom is a policy lever that still exists, rather than a one-time condition?", recurs as 07 q1 with the same answer; no question offers a cause that is hard to file. 05 q4 asks which people hold which 2008 explanation, not what would count as evidence.

##### Video
- Best scenes: the toy towns in 6 and 7 ("Better shoes for every player do not add a chair."). All seven still walk the lesson section by section; `videos/05-two-earners-and-two-crashes.md` covers four topics and five positions in about 400 words.
- `videos/02-cities-boarders-and-wages.md` narrates four percentages in one sentence ("95.9 percent had earnings from the husband, 22.2 percent from children") where the cloak-maker's rent and his boarder's third would carry the idea.

##### Rewrite candidate
- Where: `packs/the-american-home/lessons/04-the-postwar-boom.mdx`
- Passage: "Nobody disputes that ownership soared, families formed young and Black families were largely shut out of the new suburbs. The fight is over weights, and the evidence cuts both ways. The economist Daniel Fetter estimates that GI Bill loans explain 7.4 percent of the 1940 to 1960 rise in ownership, mostly by moving purchases earlier in life, yet by a rough extrapolation the broader change in mortgage terms could explain 40 percent. He also finds that ownership rose about 10 percentage points between 1940 and 1945, while wartime rules severely restricted building, and that wartime rent control explains at least a tenth of that rise."
- The rewrite should: Make the learner guess when the rise happened, then reveal the wartime ten points. Give one finding at a time, in points of ownership, and let each reading answer it before the tabs open. No verdict.

##### Other
- `lessons/02-cities-boarders-and-wages.mdx`: by its own figures the cloak-maker's rent is near a third of his wage, while the 1901 survey's is "about 13 percent"; the gap goes unexplained.

### The two reform books

#### ranked-choice-voting-book (chapters 1–9) — Rank the Vote

level: intermediate · reading level: 3 · contested: yes · lessons: 9 of 18

**Scores:** R1 3 · R2 4 · R3 3 · R4 4 · R5 4 · R6 4 · R7 4 · R8 3 · R9 4 · R10 3 · R11 4 · R12 4

##### Strong
- **Alaska's count is read, not just shown.** `packs/ranked-choice-voting-book/lessons/alaska-the-first-state.mdx` gives the official table, then the transfer bars, then what to see in them: "The system did not divert Republican votes; it delivered them." One election carries the whole chapter.
- **The Opposition argues against its author in earnest.** `lessons/the-opposition.mdx`: "Heritage calls the result a "faux majority," and on the raw arithmetic, the phrase has bite." Its QuickCheck teaches a reusable move: "A relative risk ('ten times') is meaningless without the base rate."
- **The Data opens on a contradiction and grades its own evidence.** `lessons/the-data.mdx`: "Advocates quote the first number. Opponents quote the second. Both are real", and later "the raw win percentages are suggestive, not proof."

##### Weak
**1. The center squeeze is conceded once, then missing from the two chapters promised to weigh it** — rubric R10 · impact High
- Where: `packs/ranked-choice-voting-book/lessons/alaska-the-first-state.mdx` (the promise); absent from `lessons/the-opposition.mdx` and `lessons/the-data.mdx`
- Passage: "Those are live questions, and I'll take them up with data rather than anecdotes when we get to the research chapter."
- Why it under-teaches: One of those questions is "whether the center squeeze will recur often enough to matter". The Opposition's "three strongest arguments" are errors, exhaustion and "wrong reform"; The Data's six-row scoreboard has no row for it. The reader meets the hardest objection only where the author's reply follows at once.
- What a veteran professor would do: Make it The Opposition's fourth argument, in its holders' terms, and give it a scoreboard row. A frequency figure needs a sourced case; without one the honest verdict is "one case in this book".

**2. The Alaska reply defends the ranked ballot, not the instant-runoff count** — rubric R10, R3 · impact High
- Where: `packs/ranked-choice-voting-book/lessons/alaska-the-first-state.mdx`
- Passage: "We only know Begich was the Condorcet winner *because* ranked ballots exist."
- Why it under-teaches: Both replies measure against plurality and closed primaries. The alternative-reform advocate, the pack's third named perspective, would keep the ballots and dispute the count, and gets no turn. Nor is the reader asked the question chapter 2 trained them for: "When supporting your favorite candidate can elect your least favorite".
- What a veteran professor would do: Vary one fact: Palin does not run. Begich "would have beaten Peltola head-to-head", so who wins? Was Palin a spoiler by chapter 2's definition? Answer that before comparing with the old system.

**3. "The design lever works" rests on a comparison the pack's own numbers undercut** — rubric R3, R9 · impact High
- Where: `packs/ranked-choice-voting-book/lessons/the-data.mdx`
- Passage: "And the design lever works: where rankings are uncapped or capped at five instead of three, exhaustion falls; Alaska's August 2022 special-election count carried 94 percent of ballots into the final round."
- Why it under-teaches: Alaska's ballot had three candidates; San Francisco's had sixteen. And the chapter's own opening case, New York with five rankings, left "roughly 15 percent" inactive: more than Oakland (11.6), Pierce County (10.2) or San Leandro (9.6) under three. Two things changed at once, and the reader is handed the conclusion.
- What a veteran professor would do: Put the lesson's five elections in one table (rankings allowed, candidates, share exhausted) and ask which column explains New York. Say that five cases cannot separate the two.

**4. Chapter 3's "majority of what?" is never re-asked on the real counts where it bites** — rubric R3, R7 · impact Medium
- Where: `packs/ranked-choice-voting-book/lessons/maine-the-pioneer.mdx`
- Passage: "Poliquin had led the first count and lost the election — legitimately, by the counting rule Maine's voters had twice enacted, because more voters preferred Golden to him than the reverse."
- Why it under-teaches: Chapter 3 taught this on an invented race that "happens to clear half of the original total too" and promised that "honest advocates say so out loud". By Maine's own table, Golden's 142,440 is 49.2 percent of the 289,624 first-round ballots; by Alaska's, Peltola's 91,266 is 48.4 percent of 188,582. Neither chapter says so.
- What a veteran professor would do: A Checkpoint under each table: "Of every ballot in the first row, what share did the winner finish with? Which sentence of chapter 3 covers this?"

**5. Counts are shown whole before anyone is asked to predict them** — rubric R1 · impact Medium
- Where: `packs/ranked-choice-voting-book/lessons/alaska-the-first-state.mdx`
- Passage: "Here is the official tabulation, in full:"
- Why it under-teaches: The final row is in the table before the reader has reasoned about the first. Across the nine lessons the first check lands 17 to 48 percent in, and none has an "In your own words" check.
- What a veteran professor would do: Do on the page what the chapter 3 lecture does aloud ("Rivera has led both rounds. So who wins? Work it out."): show first choices, note that two Republicans hold 59.8 percent between them, ask, then show the transfers.

**6. Cities: a dozen places, none deep enough to reason from, and each repeal gets a clause** — rubric R2 · impact Medium
- Where: `packs/ranked-choice-voting-book/lessons/cities-leading-the-way.mdx`
- Passage: "Pierce County, Washington adopted RCV in 2006 and repealed it decisively in 2009 after two rocky elections. Aspen, Colorado used it once and dropped it in 2010."
- Why it under-teaches: The introduction promised: "When a city repeals the reform, I'll tell you why." "Rocky" is not a why. Oakland, the teaching case, goes from 34–24 to 51–49 with no rounds between. Asked whether repeals are "noise or signal", the reader has nothing to weigh.
- What a veteran professor would do: Leave Santa Fe, Arlington and Salt Lake to the Timeline. Carry Oakland round by round and one repeal at equal depth (needs a sourced case), then ask noise-or-signal of that one.

##### Listening version
- Talks rebuilt for the ear: a counted map, a recall prompt in all nine, a return to the opening image every time. The Opposition's lecture betters its page: three arguments "with no reply from me", a pause, then the answers.
- Maine is the only one of the nine with no "best case for the side you find less convincing" pause, and it is where the other side has motives but no argument: "The politicians had found a way to repeal a citizen initiative without ever casting a vote labeled "repeal."" (`lectures/maine-the-pioneer.md`).
- Alaska's lecture reveals the transfers after a `[beat]`, with no question first.

##### Assessment
- Three of nine chapters have one, and they ask for transfer. Chapter 3's q5 ("construct a scenario where the two methods elect" different winners) tests the limit of the lesson's central analogy, a runoff "without the second trip to the polls", which the lesson never states.
- Alaska's q2 asks "What is the honest conclusion?" and keys the option carrying the author's rebuttal ("the ranked ballots themselves made visible"). The critic appears only inside an overclaim ("reform clearly made things worse").

##### Video
- All nine say whose argument it is in scene one and keep the concessions. Cities' video picks one worked example, Oakland, which its lesson does not.
- The Opposition and The Data videos compress the chapter section by section; The Data's could be the two New York numbers alone.

##### Rewrite candidate
- Where: `packs/ranked-choice-voting-book/lessons/alaska-the-first-state.mdx`
- Passage: "What I don't concede is that this indicts the reform, for two reasons. First, the old system would never have found Begich either: a 2022 closed Republican primary, with Donald Trump's endorsement behind Palin, almost certainly nominates Palin — and the [[term:plurality]] count that hid this information for a century would have given us no way to know a consensus candidate had been passed over. We only know Begich was the Condorcet winner *because* ranked ballots exist. Second, the failure was bounded and self-correcting: in the November rematch twelve weeks later — same three candidates plus a Libertarian, far higher turnout — Peltola took 48.8% of first choices and won the final count 54.96% to 45.04%. Given a second look and more information, Alaskans didn't reverse the "fluke." They ratified it, emphatically."
- The rewrite should: Put the varied case first (no Palin: who wins?) and give the alternative-reform advocate's reading of August 2022 in that advocate's terms. Keep both replies, each with its test: what the closed-primary comparison leaves unanswered, and what "self-correcting" would have to show.

##### Other
- `lessons/the-problem-with-one-vote.mdx`: "a divided majority loses to a unified minority, every time, by design" counts Maine's 62 percent as a bloc, though the chapter's own rule for Nader's voters is "lean is not a count".
- `lessons/maine-the-pioneer.mdx`: "It settles that voters who use the system keep choosing it: 2016, then again, harder, in 2018." By its own timeline both votes came before, or on the day of, first use.
- `lessons/around-the-world.mdx`: the last Checkpoint uses Ireland's referendums as evidence about ranking, though "most of the world's ranked-ballot success stories are *STV in multi-member districts*", the system Irish voters kept.
- Three more pointers go unhonored: `lessons/the-problem-with-one-vote.mdx` ("They get their chapter too."; approval voting is in no other lesson of the 18); `lessons/cities-leading-the-way.mdx` (the first-preference rebuttal "is taken up in "The Opposition.""; it is not); `lessons/the-opposition.mdx` (moderation evidence "in the next chapter, with the studies on the table"; The Data has none).

#### ranked-choice-voting-book (chapters 10–18) — Rank the Vote

level: intermediate · reading level: 3 · contested: yes · lessons: 9 (chapters 10–18 of 18)

**Scores:** R1 3 · R2 3 · R3 4 · R4 4 · R5 3 · R6 3 · R7 3 · R8 3 · R9 3 · R10 3 · R11 4 · R12 3

##### Strong
- `lessons/primaries-and-the-extremism-machine.mdx` opens "Before you read a word of my argument, commit to three guesses." The learner's own miss becomes the evidence, and the next section turns the best contrary study on the author: "Now the part an advocate is supposed to skip."
- `lessons/the-media-problem.mdx` carries one refrain throughout ("reporting the calendar as if it were the algorithm") and a one-fact test: "would this sentence still be true if the same error had happened in a pick-one race?"
- `lessons/constitutional-questions.mdx` varies the one fact Maine's loss turned on (a clause electing senators "by the greatest number of votes") and admits "A court could read your clause either way".

##### Weak
**1. Chapter 16 re-teaches chapter 10 as if new, so the back half repeats where it could retrieve and complicate** — rubric R7, R12 · impact High
- Where: `packs/ranked-choice-voting-book/lessons/the-path-to-fifty-states.mdx` (repeating `lessons/how-to-pass-rcv-in-your-state.mdx`)
- Passage: "There are exactly two ways a state adopts a new election system: its people impose it, or its legislature passes it."
- Why it under-teaches: Six chapters earlier the learner read "There are two ways in, and your state constitution has already decided which one you get", the same five losses and the same lessons reworded ("a confused voter votes no" returns as "complexity messaging worked"). Nothing marks the return. The 2024 losses appear in 6 of 9 chapters; the Ohio signing is in the cold open of chapters 7, 11 and 17; chapter 17 re-runs chapter 12's guessing game ("If you guessed high on the first and low on the second, you've been paying attention").
- What a veteran professor would do: Open chapter 16 by asking for chapter 10's three lessons from memory, then bring only what is new (Montana's split, Oregon unbundled, the counties that had already ranked) and ask which lesson survives. In chapter 17, ask for 83 and 8 from memory and move the guess to the number that will surprise: the share of lost swing seats owed to gerrymandering, Cook's 19 percent.

**2. The 2024 autopsy is never tested against the chapter's own awkward numbers** — rubric R10, R3 · impact High
- Where: `packs/ranked-choice-voting-book/lessons/the-path-to-fifty-states.mdx`
- Passage: "The pattern across every 2024 contest is almost embarrassingly legible: electorates that had used the reform voted for it; electorates being asked to adopt it sight-unseen voted no."
- Why it under-teaches: The same paragraph lists "Washington, D.C. adopted ranked choice voting with about 73 percent", an electorate that had never used it. Bundling is blamed beside "Oregon's Measure 117 — the only one that was ranked choice voting alone, unbundled — took 42.3 percent" and a Montana split where the majority-winner half ran nine points behind. The learner gets "a marketing problem, not a product problem" without the rival readings these bars allow: cities yes, states no; or the ranked half is the drag.
- What a veteran professor would do: Before the pattern sentence, have the reader sort the figure's eleven bars twice (used before or not; city or state) and say which split is cleaner; then ask what the bundling account predicts for Oregon. Let the author reply, labeled as his reading.

**3. Three checks grade the author's inference as the right answer** — rubric R6, R10 · impact High
- Where: `packs/ranked-choice-voting-book/lessons/why-this-matters-now.mdx` (also the Nevada check in chapter 10 and the McGhee check in chapter 12)
- Passage: "What's the most defensible inference from the fact that 19 states have banned RCV — most of them states where no jurisdiction was even using it?"
- Why it under-teaches: The keyed choice is a reading of motive ("Political insiders perceive the reform as a live threat to the system that elected them") and the alternatives are easy to dismiss. The rival this lesson prints in its own Status-quo tab, "Legislatures banning a method they distrust are doing their constitutional job", is not offered, so the learner passes by agreeing.
- What a veteran professor would do: Ask for both inferences and what would tell them apart: *what would you expect to find in the ban states if each were true?* Keep multiple choice for the factual near miss (legislatures are not electorates).

**4. The padlocked lab never gets a symmetry test** — rubric R10 · impact Medium
- Where: `packs/ranked-choice-voting-book/lessons/the-state-by-state-status.mdx`
- Passage: "Whatever else that is, it is not federalism's famous laboratory at work — it's the lab being padlocked."
- Why it under-teaches: The principle is applied only where it favours the reform. Chapter 15 praises "states experimenting with the machinery of their own democracy"; chapter 16 keeps alive a federal bill "which would require ranked ballots in congressional primaries and generals beginning in 2028" in every state. The learner never has to decide whether the rule is about who decides or which answer they reach.
- What a veteran professor would do: After the padlock line, ask: *a state law requiring every city to rank its ballots: padlock or not? The federal bill?* Then let the author say which principle he holds.

**5. The money chapter's structural claim never meets Australia** — rubric R10 · impact Medium
- Where: `packs/ranked-choice-voting-book/lessons/money-and-elections.mdx`
- Passage: "The parties don't have to earn that monopoly. The ballot enforces it for them, by making every alternative a spoiler."
- Why it under-teaches: Chapter 9 conceded, of a century of Australian ranked ballots, that "the House remains dominated by two big blocs" (`lessons/around-the-world.mdx`). That natural test of the claim is absent, so the learner cannot tell whether ranking is said to end the duopoly or only to lower the entry toll.
- What a veteran professor would do: After the money loop, put Australia to it: *does that sink the loop or narrow it?* Answer with the chapter's own distinction between who may enter and who wins. What Australian donors do: needs a sourced case.

##### Listening version
The nine lectures are rethought for the ear and out-teach the pages: all nine return to the opening image and carry a recall prompt, and seven ask for the other side's best case and leave it unanswered ("take the reading you find less convincing, mine or the skeptic's"). Two weaknesses. `lectures/your-move.md` is lists on lists ("I'll name seven groups, each by the job it does." sits between three questions, five stages and three habits). `lectures/constitutional-questions.md` drops the chapter's admission that the Maine opinion "sits awkwardly beside my" slogan: the listener hears "It is standing instructions for your one vote." and later a series of instructions called "inconsistent with the constitutional concept of a single vote", with nothing joining them.

##### Assessment
One of nine chapters has one (`assessments/constitutional-questions.yaml`). Its q4 is the model: Maine's clause becomes "a majority of all votes cast." and each wrong answer is diagnosed. Three gaps: the correct choice is the longest in all four multiple-choice questions (q4: 261 characters against 91 to 115), so length alone passes; q3's distractors are reversals ("(d) describes a case that does not exist"), not the chapter's live confusion of a text problem with a rights problem; and the seed is a ten-prompt outline whose last question, "what does that gap tell us about where the real fight is?", should come first.

##### Video
All nine scripts have a scene count within one of the chapter's section count, and seven are the chapter compressed in order. Two work as videos: `videos/primaries-and-the-extremism-machine.md` asks for two guesses and pauses before the numbers, and `videos/the-media-problem.md` is one idea with one test. `videos/the-path-to-fifty-states.md` holds finding 2's pattern on screen, "Electorates that had used it voted yes. Electorates asked sight-unseen voted no.", straight after D.C.'s adoption. All nine hand-offs say what the lesson adds; only one video has stops.

##### Rewrite candidate
- Where: `packs/ranked-choice-voting-book/lessons/constitutional-questions.mdx`
- Passage: "Read the loss precisely, though. The 2026 opinion's phrase sits awkwardly beside my "standing instructions for your *one* vote," and the difference is the text being read: the Maine justices were construing their own constitution's plurality clause, not the federal Equal Protection Clause. No court — Maine's included — has ever held that ranked choice voting violates anyone's *rights*. The Maine opinions are about a specific textual clause in one state constitution; Alaska's Supreme Court, facing its own constitution in *Kohlhaas v. State* (2022), upheld top-four ranked-choice elections outright."
- The rewrite should: put the two texts in front of the reader, Maine's "by a plurality of all votes returned" and the justices' "series of instructions" against the Ninth Circuit's every-ballot-counts-once, and ask before any resolution whether the courts disagree about what a ranked ballot is or only about what two clauses require. Then give the author's answer and a Maine justice's reply. It is the one place a source pushes back on the author's own key line.

##### Other
- `lessons/the-state-by-state-status.mdx` is written in three time layers ("voters are ranking candidates for mayor for the first time", then "The debut is now on the record."); its Alaska paragraph holds about nineteen figures.
- Nine frontmatters declare three perspectives; one body (`why-this-matters-now.mdx`) voices them, in tabs the author never answers.
- `lessons/your-move.mdx` answers its three terrain questions for an invented state and offers no move to a reader whom chapter 17 told to "decide it *as a participant*" and who decided against.

#### score-the-vote-book (chapters 1–10) — Score the Vote

level: intermediate · reading level: 3 · contested: yes · lessons: 10 (chapters 1–10 of 19)

**Scores:** R1 3 · R2 3 · R3 3 · R4 3 · R5 3 · R6 3 · R7 4 · R8 3 · R9 3 · R10 3 · R11 4 · R12 4

##### Strong
- **A dispute becomes the lesson.** `packs/score-the-vote-book/lessons/the-plurality-problem.mdx` refuses the easy Nader claim, gives both statistics, then makes the unresolved argument the evidence: "A spoiler debate is what it looks like when an electoral system deletes its own evidence." The Checkpoint asks what single piece of information would settle it.
- **Unfavourable evidence is volunteered.** `packs/score-the-vote-book/lessons/voter-satisfaction-efficiency.mdx` corrects the author's allies: "They say 96 with honest voters and *84* when everyone strategizes — a twelve-point slide, nearly as steep as IRV's."
- **A check that referees both sides.** `packs/score-the-vote-book/lessons/rcv-credit-where-due.mdx` poses a 52 percent final round with 18 percent of ballots exhausted; the answer opens "Both are overclaiming." Every chapter closes on what is settled and what is not.

##### Weak

**1. The simulation chapter concludes against its own table; the two rows that hurt the thesis are mentioned in passing and set aside** — rubric R10 · impact High
- Where: `packs/score-the-vote-book/lessons/voter-satisfaction-efficiency.mdx`
- Passage: "If voters are ruthless, score becomes approval voting — which *still* outperforms strategic IRV by ten points and plurality by more."
- Why it under-teaches: The table above gives strategic score "about 84%", below approval's "89–95%" and below "Condorcet (ranked pairs)" at "as low as 86%", a ranked method that matches STAR's honest figure. The chapter concedes both in a clause ("below approval's band"; "ranked pairs or STAR edges out score"), then concludes "the floor is approval". A learner who reads the table cannot square it with that, or with the introduction's "Rating beats ranking".
- What a veteran professor would do: Read those rows and ask two questions before concluding. *Score's worst case is 84 and approval's is 89: why not stop at approval?* (chapter 6's approval-first case). *Ranked pairs uses a ranked ballot and lands at 98 and 86: is the trouble ranking, or eliminating?* Then let the author answer.

**2. The book builds one checkable election, uses it once, and never varies or carries it** — rubric R3 · impact High
- Where: `packs/score-the-vote-book/lessons/what-is-score-voting.mdx`
- Passage: "(Whether voters might still *strategically* inflate or deflate scores is a real question — that's the math chapter, and I won't dodge it.)"
- Why it under-teaches: The five-voter table already holds the hard case: if Voters 3 and 4 drop Brooks to 0, Brooks totals 11 and their favourite, Chen, wins with 13. The reader is told a catch exists eight chapters before seeing one, and meets six other invented electorates meanwhile.
- What a veteran professor would do: Show the five ballots without the Total row and ask who wins under pick-one before revealing 18. Change one fact (Voters 3 and 4 zero Brooks), re-ask, and give the author's reply there. Carry the town forward: ranked in the order of their scores, Brooks has no first choices and is eliminated first, chapter 9's squeeze in miniature.

**3. Instant-runoff counting is graded in chapters 5 and 7, described in chapter 9, and its main exhibit never gets its numbers** — rubric R2 · impact High
- Where: `packs/score-the-vote-book/lessons/rcv-credit-where-due.mdx`
- Passage: "Begich was eliminated first with 28.53 percent of first choices, his ballots transferred, and Peltola beat Palin 51.48 to 48.52 in the final round."
- Why it under-teaches: Alaska 2022 appears in six of ten chapters, yet the reader never sees the other first-round shares, how Begich's ballots split, or the head-to-head counts; the squeeze rests on "the full ballot data", unseen. Chapter 5's napkin-test sentence is the only earlier account of the count.
- What a veteran professor would do: Teach one instant-runoff count on neutral ground before chapter 5 (the five-voter town will do). In chapter 9, lay Alaska out round by round with three pairwise lines, and ask who beats both rivals before the term Condorcet winner arrives. Needs a sourced case: the figures are in sources the lesson already cites.

**4. "Simplicity Wins" makes its case for approval and claims it for score** — rubric R10 · impact Medium
- Where: `packs/score-the-vote-book/lessons/simplicity-wins.mdx`
- Passage: "the overvote — the dominant machine-rejectable error on that chart — is *definitionally impossible* in an approval race."
- Why it under-teaches: The book proposes a 0–5 grid, where chapter 3's rule is "one bubble per candidate" and a second bubble is a mismark. The error argument and usage data are approval's, yet the close says "the cardinal family sits at the simple end". Pick-one, the baseline of the "complexity tax" and the status-quo defender's strongest ground, is never put through the four measures.
- What a veteran professor would do: Put the six-bubble score row and the pick-one ballot through the same four tests beside approval and ranked ballots, and say plainly that the chapter has no error evidence for score ballots.

**5. Every multiple-choice item can be answered by length, and four QuickChecks test recall of the map** — rubric R6 · impact Medium
- Where: `packs/score-the-vote-book/lessons/the-strategy-question.mdx` (also `the-reform-landscape.mdx`, `star-voting-the-hybrid.mdx`, `introduction.mdx`)
- Passage: "Full 0–10 score voting was used statewide in Alaska's 2022 elections"
- Why it under-teaches: Nobody holds that confusion. In all 10 QuickChecks and all 8 assessment questions the correct choice is the longest, by half again or more in 15 of 18. The checks test the scoreboard, not the lanes argument.
- What a veteran professor would do: Ask a transfer case whose wrong answers are beliefs people hold, drawn from the chapters: that a 63.5 percent city vote protects a reform (Fargo), that winning statewide once ends the fight (Nevada). Match the lengths.

**6. The question the reader is told to carry is never asked again, and its mirror waits until chapter 10** — rubric R7 · impact Medium
- Where: `packs/score-the-vote-book/lessons/the-plurality-problem.mdx`
- Passage: "it gives us a sharp question to carry through this book: *under the proposed system, what does it cost to support your true favorite?*"
- Why it under-teaches: The wording never returns in chapters 3 to 10. It is also the test score voting passes by construction; the one it fails (what does it cost to support your second choice?) arrives as FairVote's deferred critique in chapter 6 and a table row in chapter 10.
- What a veteran professor would do: Plant both questions in chapter 2 and end chapters 3, 9 and 10 by answering each in a line, so the reader builds chapter 10's table before seeing it.

##### Listening version
- Rethought for the ear, and ahead of the page on R1 and R6. `packs/score-the-vote-book/lectures/what-is-score-voting.md` rebuilds the count candidate by candidate ("So far: 11, 13, and 8.") so Brooks arrives as a reveal. All ten have a recall prompt and one unanswered pause asking for the best case for the side the listener doubts.
- The status-quo defender's best case, present in the reading versions of chapters 1 to 3, is absent from their lectures and videos. The lesson says "Not settled: what replaces it — or whether anything should."; `packs/score-the-vote-book/lectures/the-plurality-problem.md` says "Not settled: what replaces it. Ranked-choice voting has its advocates."

##### Assessment
- Only chapters 3 and 7 have one. Both test transfer (a nine-member book club), and one distractor is the real advocacy overclaim: "Score voting holds above 95% VSE even when every voter strategizes".
- The free-response seeds are answer keys, not openings: "Strong answers make three moves." The chapter 3 seed rewards saying bullet-voting "is legal but self-defeating", which the lesson never shows. A seed that tests the learner would vary the case: suppose the last two standing are the neighbour's favourite and her second choice; did her 4 cost her favourite anything?

##### Video
- Each is the chapter compressed section by section (scene count within one of the section count in 8 of 10). `packs/score-the-vote-book/videos/what-is-score-voting.md` gives the one count that could carry two minutes as its result: "Avila totals 11, Chen 13, Dimas 8, and Brooks wins with 18."
- The hand-offs say what the lesson adds.

##### Rewrite candidate
- Where: `packs/score-the-vote-book/lessons/voter-satisfaction-efficiency.mdx`
- Passage: "Critics present this collapse as the gotcha that unravels score voting. Walk through what it actually implies. If voters are honest, score lands at 96, within two points of the best number on the chart. If voters are ruthless, score becomes approval voting — which *still* outperforms strategic IRV by ten points and plurality by more. The system's failure mode is a system most reformers would crawl over glass to get. That is what graceful degradation means, and it is why this book treats score and approval as one family with one argument: the ceiling belongs to honest scorers, the floor is approval, and the floor is high."
- The rewrite should: read the table's strategic column (84 for score, 89 to 95 for approval, 86 for ranked pairs, 79 for instant runoff) before concluding; put the approval-first question to the author and let him answer; and end on a line the table supports.

##### Other
- `packs/score-the-vote-book/lessons/the-reform-landscape.mdx`: one paragraph holds 17 figures and dates in 148 words ("42,837 verified signatures") beside a table and a timeline carrying the same ones; the lecture's cut is the model ("49 jurisdictions. Nineteen states.").
- `packs/score-the-vote-book/lessons/voter-satisfaction-efficiency.mdx` names a "Condorcet failure" and a "monotonicity paradox" two chapters before the book defines them.
- `packs/score-the-vote-book/lessons/where-score-voting-works.mdx` says the clause "a single vote per candidate or issue" "outlaws approval voting prospectively"; an approval ballot gives each candidate one vote, so the reader cannot see how (needs a sourced reading).

#### score-the-vote-book (chapters 11–19) — Score the Vote

level: intermediate · reading level: 3 · contested: yes · lessons: 9 (chapters 11–19 of 19)

**Scores:** R1 3 · R2 3 · R3 4 · R4 3 · R5 4 · R6 3 · R7 4 · R8 3 · R9 3 · R10 3 · R11 4 · R12 3

##### Strong
- **The author builds the election that beats him, then varies it.** `lessons/the-math-chapter.mdx`: "Fairness demands I build the reverse case with the same care", then "Suppose the majority wises up and exaggerates — all 55 mark A 5, B 0." With the Checkpoint that moves four centrists, it is the back half's best teaching.
- **A guess before the numbers.** `lessons/primaries-and-the-extremism-machine.mdx`: "Before reading the actual numbers, commit to your guesses — the gaps are the lesson". Its next check changes one part: double the turnout, nothing else.
- **Candour that costs the author.** `lessons/constitutional-and-legal-questions.mdx` admits the 2009 ruling "did nothing for methods that count all your marks at once — which is exactly what approval and score voting do".

##### Weak
**1. The two formal concessions are answered on opposite assumptions, and no objector ever replies** — rubric R10 · impact High
- Where: `packs/score-the-vote-book/lessons/the-objections.mdx`
- Passage: "The majority barely prefers A — it rates B an 8, nearly indifferent. The minority regards A as a catastrophe — intensity the [[term:plurality]] ballot has no way to even record."
- Why it under-teaches: Two sections earlier the chapter conceded that "The optimal instrumental score ballot is min-max". On that concession a 0 may be tactics, not catastrophe, and if the 51 mark B 0 the same election ends A 510, B 490. Each answer leans on what the other gave up, and the learner is never shown it.
- What a veteran professor would do: Run the math chapter's second act on this chapter's own 51/49 election, then give the objector a rejoinder in his own voice (the utilitarian winner needs a majority that stays honest) and answer it. Shape all five as objection, reply, rejoinder, remainder.

**2. The winning "anatomy" is never run on the losses the chapter names** — rubric R3, R10 · impact High
- Where: `packs/score-the-vote-book/lessons/building-the-movement.mdx`
- Passage: "Seattle 2022 is the standing monument: an approval initiative qualified, the council countered with ranked-choice, and the head-to-head ended 75.4 to 24.6 against approval — months of money and volunteer hours spent making another reform look good."
- Why it under-teaches: A rule drawn from two wins ("two-for-two in American cities") is only ever confirmed. A direct public choice between the book's method and its rival is filed as "friendly fire", so the learner cannot tell an ingredient from a coincidence.
- What a veteran professor would do: Put Seattle and Eugene through the five-part anatomy in a Checkpoint: which part was missing? (Needs a sourced case for each campaign.) Then put the 51-point loss to the media chapter's claim that the method "requires no teaching beyond one breath".

**3. The people who passed the bans have no case in the chapters that plan around them** — rubric R10 · impact Medium
- Where: `packs/score-the-vote-book/lessons/building-the-movement.mdx` (also chapters 12 and 18)
- Passage: "a story of clean elections that makes preemption look like what it is — politicians overruling their own voters."
- Why it under-teaches: Chapter 8 gave the defender's case, including "Missouri's voters — not a smoke-filled room — ratified Amendment 7 with 68 percent". The back half keeps the bans and drops the reasons, so a learner drafting a "defense plan" has nothing to defend against.
- What a veteran professor would do: Restate that case in its holders' terms, then ask what the defense plan says to a legislator arguing for one uniform statewide ballot, and to Missouri's 68 percent.

**4. A score-ballot objection is answered with approval-ballot data** — rubric R10 · impact Medium
- Where: `packs/score-the-vote-book/lessons/the-objections.mdx` (same move in `the-media-and-education-challenge.mdx`)
- Passage: "**The answer** rests on the two American electorates that have actually used cardinal ballots."
- Why it under-teaches: The steel-man was "Eleven bubbles per candidate is begging for mistakes" and "demographic gaps in error rates". Average marks on a two-level ballot (2.3 and 1.56) address neither; the closing admission that no public score election has been run is applied only to strategy.
- What a veteran professor would do: Say what the evidence covers and leave the error-rate half open. Give the learner the media chapter's series (2.3, 1.56, then 1.4 "as you'd expect") and ask what would distinguish consolidation from drift toward one mark.

**5. The back half re-teaches where it could ask for recall** — rubric R12 · impact Medium
- Where: `packs/score-the-vote-book/lessons/the-objections.mdx`
- Passage: "An op-ed warns: 'The Supreme Court ruled in Brown v. Smallwood that letting voters support multiple candidates is unconstitutional, so approval and score voting are non-starters.' How many errors is that?"
- Why it under-teaches: Chapter 15's check asked the same of a "campaign mailer". Chapter 16 re-explains Brown, Dudum and the majority-criterion election (55/45 on 0–5 becomes 51/49 on 0–10); chapters 12 and 13 both check the 156 percent; chapters 15, 18 and 19 each check the ranking-only bans.
- What a veteran professor would do: Open each repeat closed-book (ask what the math chapter's election conceded, and what its second act was), keep one electorate and one scale, and spend the saved words on finding 1's rejoinders.

**6. The money chapter's central idea has no case, and its self-audit marks it proven** — rubric R2 · impact Medium
- Where: `packs/score-the-vote-book/lessons/money-and-elections.mdx`
- Passage: "Evidence-backed: the spoiler-driven viability veto (a direct consequence of pick-one counting, observable in every cycle's donor behavior) and the elimination of runoff costs where rounds are consolidated."
- Why it under-teaches: The runoff has a receipt. The veto has an invented independent and "Every outsider candidacy in living memory", so the model answer to "grade your own side" teaches the wrong grade.
- What a veteran professor would do: Three bins, sorted by the learner before the bold verdicts appear: documented, deduced from the counting rule, predicted. A named candidacy needs a sourced case.

**7. The legal chapter gives the verdict before the facts that would let a learner rule** — rubric R1, R5 · impact Medium
- Where: `packs/score-the-vote-book/lessons/constitutional-and-legal-questions.mdx`
- Passage: "Is score voting legal? The short answer is yes: the Constitution leaves the manner of elections overwhelmingly to states and, through them, to charter cities, and nothing in it requires [[term:plurality]] voting."
- Why it under-teaches: The Duluth facts ("12,313 people voted, and 18,860 marks figured in the count") arrive two sections later, after the doctrine has told the reader what to think of them.
- What a veteran professor would do: Start with those two numbers and ask whether anyone voted twice. Then climb one ladder (Bucklin, instant runoff, approval, score), re-asking at each rung. Set Hallam's "no voter had cast more than one vote *for any candidate*" beside Missouri's "a single vote for each candidate or issue" and ask what those words reach.

##### Listening version
All nine are talks rethought for the ear: each names its author, maps its stops, pauses before the reveal and carries a recall prompt. Eight of nine ask once for the best case for the less convincing side (`lectures/your-move.md` does not). Two gaps: the math lecture asks the ear to hold four blocs of three scores ("They give Left a 5, Center a 3, and Right a 0"), and `lectures/the-objections.md` drops the strategy Checkpoint, so its hardest concession passes without a pause.

##### Assessment
Only 2 of 9 chapters have one. Both contain real transfer: a city-attorney question, a fresh election to count, and a legal seed asking for "a limiting principle — what ballot design WOULD violate equal protection". Two weaknesses. The right answer is the longest option in 8 of 8 multiple-choice questions, by 1.2 to 2.5 times. And the objections seed is an answer key ("Strong answers separate concession from rebuttal on each prong"); it should ask for the objector's rejoinder instead.

##### Video
All nine say whose argument this is and end by naming what the lesson adds. The best, `videos/the-math-chapter.md`, carries one election. But 8 of 9 have a scene count within one of the lesson's sections, and `videos/the-path-to-fifty-states.md` shows the cost: "Then counties and special districts, then one initiative state, with a simple measure. Legislatures come last." Seven of nine have no stops, having no assessment.

##### Rewrite candidate
- Where: `packs/score-the-vote-book/lessons/the-objections.mdx`, the opening of the answer to the Checkpoint beginning "A rival campaign discovers"
- Passage: "The strategic camp converted its ballots to approval ballots — full support for their candidate, nothing else. Maximum pressure, but no more than one ballot's worth per voter: they cannot push their candidate's total above max-per-ballot, and they've surrendered any say among the others. The honest camp still moves the result between front-runners with its 6s."
- The rewrite should: Count. Give both camps numbers, tally election night twice (honest against honest, exaggerating against honest) and say plainly who gained: the camp that exaggerated. Name the objection that result makes, in its holder's voice, before replying, so the reply "The floor is approval voting" has to carry real weight.

##### Other
- All nine chapters declare three `perspectives:` in frontmatter and none has a `PerspectiveTabs` block, though `videos/_intro.md` promises "Each lesson also names the other perspectives on its question."
- `the-media-and-education-challenge.mdx` reads an average of 1.56 approvals as "a majority used the new freedom immediately"; an average cannot show that.
- `your-move.mdx` says the constraint is "not evidence (you've read eighteen chapters of it)", against the open questions chapters 12, 14 and 16 listed.

## 7. Summary of the top findings

1. **The lessons explain, then ask. The best teachers ask, then explain.** This was the one finding every reviewer reported, and the one technique nearly every great lecturer in the sample shares. The cold opens are already good enough to carry it; they need their question left standing and one check moved in front of the telling. The standard currently makes that check hard to write (`checks.count`, `checks.apply`), so the fix starts there.

2. **The better version of most lessons already exists: it is the lecture script.** The listening standard asks for a map, a recall prompt, pauses and a return to the opening, and the lectures have them. The reading standard asks for none, and the pages lack them. A back-port pass, plus one line added to `reading.closing`, would lift the reading versions across the whole library.

3. **One case carried, then one fact changed.** The curriculum is concrete but wide: many cases a clause each. Where a lesson stays with one case (the map war, the two veterans, the invented town of 10,000 homes) reviewers called it the pack's best teaching without being prompted. The cheapest wins are lessons that already contain the case and drop it: the parks commissioner in `presidency`, Gideon in `bill-of-rights-1`, Smalls in `america-in-the-world`, the four commerce cases in `federalism-2`.

4. **Contested ground is fair but static.** The steel-manning is good and should not be touched. Add what makes a learner reason: each position's hardest case (the house already has the pattern: "Its hardest question"), one exchange, facts split from values, and the symmetry test, which today lives in the coach's notes instead of the lesson. Attribute or cut the dozen narrator sentences that carry a view; they cluster in the third lesson of the issue packs. Give the five ideology packs a parity pass together.

5. **Three smaller habits cost understanding everywhere:** terms before the thing they name, documents quoted instead of read, and paragraphs of ten to thirty figures on the page when the lecture of the same lesson keeps to one a sentence.

6. **Videos, assessments and seeds each have a fix in their own standard.** Videos: one idea, one case, one stop, end on a question. Assessments: the right answer is still the longest choice in 68 percent of multiple-choice questions, and one answer key contradicts its lesson. Seeds: a question for the learner, not an answer for the coach.

7. **Which packs first.** By this rubric the weakest are `communitarianism` (by a distance), then `american-conservatism`, `american-progressivism`, `city-councils` and `money-in-politics-101`. The strongest is `emergency-powers`, followed by `federal-budget`, `gerrymandering`, `libertarianism`, `voting-rights`, `the-american-home`, `constitution-basics`, `bill-of-rights-1` and `federalism-1`. The pack the standard names as its exemplar for listening, `three-branches`, scores in the lower third on the page; its lecture is the better model.

**A sensible order of work.** First the standard (§3.1 to §3.4, four rules), because every later rewrite should be written to it. Then the narrator sentences and the `socialism` answer key (§4 B1 and B2), because they are small and they are the ones that could embarrass. Then the back-port pass, pack by pack, starting with the five core foundations packs and their level 1 and level 2 editions. Then the lessons in §4 B.

Nothing in the content repo was edited for this review. The reviewers' notes and the lecture notes are in the shared notes folder for this group of sessions.
