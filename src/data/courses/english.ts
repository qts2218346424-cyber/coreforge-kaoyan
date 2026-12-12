import type { Course } from './types'

/**
 * 考研英语系统课程（按题型技能分 7 章：词汇 / 完形填空（英语
 * 知识运用）/ 阅读理解 / 长难句分析 / 新题型（阅读理解 B 节）/
 * 翻译 / 写作）。其中词汇与长难句分析为基础技能章，无独立分值，
 * 服务于阅读、翻译等题型；其余各章对应试卷题型。
 *
 * v1：阅读理解 2 讲、长难句分析 2 讲为完整讲次（status: 'ready'，
 * 原创讲义 + 例题 + 随堂练习，练习短文为原创未引用真题）；其余
 * 5 章为 'coming_soon'（待更新，后续 PR 逐章充实）。讲次 / 章节 id
 * 发布后不要改名，以免丢失用户在 localStorage 中的学习进度。
 */

export const ENGLISH_COURSE: Course = {
  id: 'english',
  subject: '考研英语',
  domain: 'english',
  title: '考研英语 · 系统课程',
  description: '按题型技能分 7 章系统推进：讲义精讲 + 例题 + 随堂练习，已开放阅读理解与长难句分析共 4 讲。',
  status: 'ready',
  chapters: [
    {
      id: 'eng-vocab',
      title: '词汇（基础技能）',
      status: 'coming_soon',
      description: '基础技能，无独立分值，服务于阅读、翻译等题型。大纲约5500词的记忆方法与高频词、熟词僻义辨析。',
      lessons: [],
    },
    {
      id: 'eng-cloze',
      title: '完形填空（英语知识运用）',
      status: 'coming_soon',
      description: '大纲正式名为「英语知识运用」，20空共10分；篇幅英语一约280词、英语二约350词。解题逻辑：上下文线索、逻辑关系与固定搭配。',
      lessons: [],
    },
    {
      id: 'eng-reading',
      title: '阅读理解',
      status: 'ready',
      description: '阅读题型分类、定位与排除技巧、真题篇章精练方法。',
      lessons: [
        {
          id: 'eng-reading-1',
          title: '第1讲 阅读理解题型与解题流程',
          status: 'ready',
          objectives: [
            '能根据题干关键词在10秒内判断主旨、细节、推断、态度、词义、例证、结构/比较七类题型',
            '掌握先题后文的定位方法：用不可替换词和题文同序锁定信息区间',
            '能识别同义替换，并用干扰项特征逐项排除',
            '避免过度推断、偷换概念、绝对化等高频陷阱',
          ],
          contentMd: `## 先说清一件事：阅读考的不是翻译

考研英语阅读（英语一、英语二均为4篇、20题、40分）表面上是读文章，实际上考两件事：**在有限时间里找到题目对应的那一两句话**，以及**判断选项是不是这句话的同义改写**。逐词翻译全文既慢又没必要——很多句子你只需要知道它在论证中扮演什么角色。这一讲先把题型和流程立起来，下一讲用一篇完整短文走一遍。

## 一、标准流程：先题后文，三步定位

**第一步，只读题干，不读选项。** 选项读早了会被干扰项带着跑。读题干时圈两类锚点：一是**不可替换词**——人名、机构名、年份数字、带引号的概念、明确的段落号，这些词在原文里原样出现，是最可靠的路标；二是**核心实词组合**，即题干里的主语名词加核心动词，注意它在原文中可能换了词性，比如题干用名词 *decline*，原文可能是动词 *declined*。

**第二步，用题文同序夹逼区间。** 细节、例证、词义等局部题的顺序通常与文章推进顺序基本一致。若第1题定位在第1段、第3题在第3段末，第2题通常落在第2段或第3段前半。题干没有明显路标时，就用上下两题的位置把范围夹出来，不要满篇乱找。注意例外：主旨题、态度题（以及下文的结构题）问的是全篇，不服从题文同序，不能拿它们的位置去夹逼局部题；它们通常放在最后用全篇骨架判断。

**第三步，精读定位句和它的上下句。** 定位句里若有 *this / such / these* 加抽象名词，要往上追它指什么；若有 *however / instead / in fact*，重心在转折之后。转折词是命题人的标记：按通常的命题经验，*but, however, yet, nevertheless* 后面的内容出题概率往往更高（这是经验观察，不是大纲规定，仍要结合上下文验证），且与段首冲突时通常以转折后为准。

## 二、七类题型：识别标志与打法

**1. 细节题（通常占比最高，但逐年有波动）。** 题干常见 *according to Paragraph X, what / why / how*。打法是比对主谓宾和因果方向。正确项很少照抄原文，通常把具体词换成上位词概括，或正话反说：原文 *the scheme drew too few applicants to justify its cost*，正确项可以是 *the scheme failed to attract sufficient applicants*。**满眼原词的选项反而要警惕**，它常是把两句话的主语和宾语拼起来的嫁接项。

**2. 主旨题。** 题干含 *best title / main idea / mainly discuss*。打法是串各段首句：每段首句压缩成几个词，连起来就是文章骨架。特别注意第二段首句若以 *However / Yet* 或一个问句开头，往往第一段只是旧观点或背景，**转折后的观点才是作者的中心**。正确标题要同时含核心话题词和作者的控制方向；只覆盖某一段的是以偏概全，范围大到能套任何文章的是大帽子，都排除。

**3. 推断题。** 题干含 *infer / imply / suggest / learn from*。记住：考研的“推理”不是让你往前多想一步，而是**定位句的等价转述或段落小结**。选项若比原文多推出一层因果、把“可能”说成“必然”、把部分说成全部，就是过度推断。宁选紧贴原文换个说法的，不选听起来很有道理但原文没说的。

**4. 态度题。** 题干含 *author's attitude / tone*。先分阵营：正向（supportive, approving, optimistic）、负向或质疑（critical, skeptical, doubtful, cautious）、客观中立（objective, balanced, nuanced）。有一批词极少成为正确项，通常只是陪跑项：*indifferent*（漠不关心——不关心就不会写几百词）、*biased / prejudiced*（偏见）、*puzzled / confused*（困惑）、*indulgent*（纵容）。判断态度看作者自己的评价词和转折，不要把文中被引述者的态度安到作者头上，这是态度题最常见的偷换。

**5. 词义题。** 题干问某词 *most probably means*。熟词僻义不要选最常见的那个意思；生词则必有上下文线索。看逻辑关系：并列、冒号、破折号前后方向相同；*while, whereas, rather than, instead of* 前后方向相反，把已知一侧取反即可。把候选意思代回原句读一遍，通顺且与全段褒贬一致才对。

**6. 例证题。** 题干含 *cite / mention / use the example of / illustrate*。铁律：**例子本身不选，答案在例子要证明的论点里**，通常是例子前一句（例子在段首时看上段末或本段总结句）。选项只要还在复述例子里的人物和细节，直接排除。

**7. 结构/比较题。** 这类题对应大纲「理解文章结构和上下文逻辑关系」与「比较事实、观点、态度等的异同」两项要求，不总以独立题型出现，常伪装成其他题干形态：问某段的 *function / purpose*（如 *Paragraph 2 is intended to…*）、问作者提及某事是为了 *introduce / qualify / contrast* 什么、问全文如何 *organized / developed*，或问两个人物/观点 *differ / agree* 在哪里。打法分两路：结构题先给每段标功能（提出问题、举例佐证、让步限定、转折反驳、收束结论），再看该段与上下段的逻辑关系，选项里只复述段内细节而不说功能的通常不对；比较题先锁定比较双方和比较维度（立场、原因、程度、对象），逐项核对原文对双方各说了什么，警惕把一方的观点安到另一方头上、或把原文没比过的维度造出来比较。

## 三、干扰项的六副面孔

做完定位、选不出时，逐项对照这张清单：①**拼凑嫁接**：原词很多，但主宾关系是捏造的；②**因果倒置或强加因果**：原文只是先后或并列，选项加了 *lead to / result from*；③**偷换限定**：原文 *may / sometimes / in part / tend to*，选项变成 *must / completely / never / exclusively*；④**时态偷换**：把“提议、计划”说成“已经实施”；⑤**正反混淆**：漏看 *hardly, seldom, little, far from, anything but, free from* 等隐蔽否定；⑥**无中生有的比较**：原文没比过，选项造出 *more important than / the primary factor*。

## 四、时间分配

每篇控制在15—18分钟：读题干加扫读文章结构约4分钟，逐题定位作答约10分钟，最后留1分钟复查主旨题与态度题是否与全文一致。卡住超过2分钟的题先标记跳过——后面的题定位出来，前面的区间往往也跟着清楚了。`,
          examples: [
            {
              title: '例1 细节题：同义替换长什么样',
              problem: `When the city library extended its opening hours into the evening, visits by working residents rose sharply, yet borrowing of printed books barely changed. Most newcomers, staff observed, came to use the reading rooms and computers rather than to take books home.

Q: According to the paragraph, the longer opening hours mainly led to ____.
A. a sharp rise in the borrowing of printed books
B. more visits from people who work during the day
C. fewer people using the reading rooms
D. a fall in the number of library staff`,
              solutionMd: `**定位**：题干锚点是 *longer opening hours*，对应首句 *extended its opening hours into the evening*。定位句说 *visits by working residents rose sharply*，而借书 *barely changed*。

**比对**：B 把 *working residents* 改写为 *people who work during the day*，是标准同义替换，选 **B**。A 与 *barely changed* 直接矛盾；C 与 *came to use the reading rooms* 相反；D 原文未提。注意 A 用了原文原词 *borrowing of printed books*，正是“原词陷阱”。`,
            },
            {
              title: '例2 例证题：例子不选，论点才选',
              problem: `Small design choices can quietly shape behaviour. In one office, simply moving the fruit bowl to the counter beside the coffee machine, while keeping biscuits in a closed cupboard, doubled fruit consumption within a month.

Q: The office example is cited to show that ____.
A. fruit is healthier than biscuits
B. coffee machines should be removed from offices
C. minor changes in surroundings can influence what people do
D. employees doubled their working efficiency within a month`,
              solutionMd: `**识别**：题干 *example is cited to show* 是例证题。按铁律不看例子细节，找例子前一句的论点：*Small design choices can quietly shape behaviour.*

**比对**：C 中 *minor changes in surroundings* 对应 *small design choices*，*influence what people do* 对应 *shape behaviour*，选 **C**。A、D 都在复述例子细节（且 D 偷换了 *doubled* 的对象），B 无中生有。`,
            },
            {
              title: '例3 推断题：推一步可以，多推一步就错',
              problem: `Surveys show that many graduates say they value flexible working hours, but when offered a choice, most still pick the higher salary. Employers who advertise flexibility alone, researchers note, may therefore be answering a preference that employees state rather than one they act on.

Q: It can be inferred from the paragraph that ____.
A. graduates care nothing about flexible hours
B. stated preferences do not always match actual choices
C. employers should stop offering flexible hours
D. salaries will keep rising for graduates`,
              solutionMd: `**定位**：全段核心是 *say they value… but… most still pick the higher salary*，末句点明 *a preference that employees state rather than one they act on*。

**比对**：B 是这句的等价转述，选 **B**。A 把 *value* 推成 *care nothing*，过度推断且与原文相反；C 是原文没有的建议，多推一步；D 无中生有。推断题的正确项往往“没劲”——因为它只是把原文换个说法。`,
            },
          ],
          exercises: [
            {
              stem: `The museum's new ticket system allows visitors to book a time slot online. Since its introduction, queues at the entrance have shortened considerably, although total visitor numbers have remained roughly the same.

According to the paragraph, the new system has ____.`,
              options: [
                'increased the total number of visitors',
                'reduced waiting at the entrance',
                'made online booking unnecessary',
                'closed the museum entrance',
              ],
              answerIndex: 1,
              explanation: `定位句：queues have shortened considerably = reduced waiting at the entrance，选 B。A 与 remained roughly the same 矛盾；C、D 无中生有。`,
            },
            {
              stem: `A city can plant trees quickly, but a canopy takes decades to mature. For this reason, planners argue, street-tree programmes should be judged not by how many saplings are planted in a year, but by how many survive to old age. In one district, for instance, a much-praised planting drive left few mature trees because watering stopped after the first summer.

The planting drive in the district is mentioned to illustrate that ____.`,
              options: [
                'saplings grow faster in summer',
                'watering is expensive for districts',
                'planting numbers alone are a poor measure of success',
                'canopies take decades to mature',
              ],
              answerIndex: 2,
              explanation: `例证题看例子前论点：应按存活到老的数量、而非种植数量来评价。C 是其同义改写。D 是段首背景而非例子所证明的论点；A、B 复述细节或无中生有。`,
            },
            {
              stem: `Online courses promise learning at one's own pace. Yet completion rates remain low, and studies find that learners who join a fixed weekly study group finish at far higher rates than those who study entirely alone.

It can be inferred that ____.`,
              options: [
                'some structure and companionship may help online learners persist',
                'online courses should be abolished',
                'learning at one\'s own pace is impossible',
                'study groups guarantee completion',
              ],
              answerIndex: 0,
              explanation: `原文对比独自学习与固定小组的完成率，A 是克制的等价推断（用了 may）。B、C 过度推断；D 把 far higher 偷换成 guarantee，绝对化。`,
            },
            {
              stem: `The report praises the scheme's ambition but notes that its costs were estimated before energy prices rose, and that no independent audit has yet checked the figures. Its savings, the report concludes, should be treated with caution.

The report's attitude towards the scheme's claimed savings is ____.`,
              options: [
                'enthusiastic',
                'indifferent',
                'puzzled',
                'skeptical',
              ],
              answerIndex: 3,
              explanation: `treated with caution、no independent audit 表明质疑态度，选 skeptical（D）。indifferent、puzzled 极少成为态度题正确项，通常只是陪跑项；enthusiastic 与 caution 矛盾。`,
            },
            {
              stem: `Rather than expand the car park, the council chose to curb demand for parking by raising charges and improving bus services.

The word "curb" most probably means ____.`,
              options: [
                'encourage',
                'measure',
                'restrain',
                'advertise',
              ],
              answerIndex: 2,
              explanation: `rather than expand（而非扩建）表明方向相反：raise charges 是抑制需求。curb = restrain（抑制），选 C。代回原句通顺。`,
            },
            {
              stem: `①For years, office design chased openness: walls came down and desks merged into long benches. ②Recent studies, however, link constant interruption in such spaces to shorter concentration and higher stress. ③Many firms are therefore reintroducing small enclosed rooms—not as a return to the old office, but as a complement to shared space.

Which of the following is the best title?`,
              options: [
                'The History of Office Walls',
                'Rethinking Open Offices: Adding Rooms for Focus',
                'How to Reduce Stress at Work',
                'Why Desks Became Longer',
              ],
              answerIndex: 1,
              explanation: `串段首：开放式→however 指出问题→重新引入小房间作补充。B 同时含话题与控制方向。A、D 只覆盖细节；C 范围过大。`,
            },
            {
              stem: `In some schools, starting the day later was associated with students sleeping longer and arriving late less often. The effect on grades, researchers stress, was modest and varied between schools.

Which statement is supported by the paragraph?`,
              options: [
                'Later starts always raise grades dramatically',
                'Later starts must be adopted by every school',
                'Sleep has no relation to lateness',
                'Later starts may bring limited, uneven benefits',
              ],
              answerIndex: 3,
              explanation: `原文限定词：in some schools、modest、varied。D 保留了 may/limited/uneven 的克制程度，选 D。A、B 把限定偷换成 always/must；C 与原文相反。`,
            },
            {
              stem: `①Some employers treat remote work chiefly as a way to cut office costs, and measure it by rent saved. ②Others, by contrast, treat it as a way to widen the pool of applicants, and judge it by who applies rather than by what is saved. ③Both groups, however, report that poorly run meetings remain their largest complaint.

The two groups of employers differ mainly in ____.`,
              options: [
                'whether they hold meetings at all',
                'what they take remote work to be for, and how they judge it',
                'whether remote work saves money',
                'how many applicants they receive',
              ],
              answerIndex: 1,
              explanation: `比较题先锁双方与维度：一方看重省租金、以租金衡量；另一方看重扩大应聘者范围、以谁来应聘衡量。差异在目的与评价标准，选 B。A 与第③句矛盾；C、D 把原文没比较过的维度造出来比。`,
            },
          ],
          summary: `- 流程：先题后文圈锚点，题文同序夹逼区间，精读定位句及上下句
- 七类题型先识别再下手：细节比主谓宾、主旨串段首、推断不许过界、态度分阵营、词义看逻辑、例证找论点、结构看段落功能、比较锁双方与维度
- 题文同序只适用于局部题；主旨、态度、结构题问全篇，是例外
- 正确项是同义改写，满眼原词的选项先怀疑
- 排除时对照六副面孔：嫁接、强加因果、偷换限定、时态偷换、正反混淆、无中生有比较`,
          pitfalls: [
            '过度推断：把 may 推成 must、把部分推成全部、替作者提建议',
            '偷换主体：把被引述者的观点当成作者态度，把 A 句主语拼到 B 句宾语',
            '漏看隐蔽否定与限定词（hardly, seldom, in part, tend to）',
            '例证题选了例子细节本身，而不是例子证明的论点',
          ],
          resourceIds: [
            'res-en-06',
            'res-en-02',
            'res-en-03',
            'res-en-07',
          ],
          estimatedMinutes: 35,
        },
        {
          id: 'eng-reading-2',
          title: '第2讲 阅读精练示范：一篇短文走完五道题',
          status: 'ready',
          objectives: [
            '能把上一讲的定位与排除流程完整用于一篇四段式短文',
            '体会题文同序如何在一篇之内互相印证、缩小区间',
            '能在细节、例证、词义、推断、主旨五类题之间切换打法，并能处理态度、结构两类全篇题',
            '养成做完后用主旨题反查各题答案一致性的习惯',
          ],
          contentMd: `## 这一讲怎么学

上一讲是方法清单，这一讲是实景演练。下面例题里有一篇原创的学术风格短文（实测406词，四段，仿考研阅读的论证结构：现象—转折—证据—结论），篇幅与真题单篇相当（英语一单篇约400—425词、英语二约375—400词）。配五道题，题型依次是细节、例证、词义、推断、主旨。建议你先遮住讲解，自己按流程做一遍并计时：按真题篇幅，目标是15—18分钟做完一篇（初练可放宽到18分钟，熟练后压到15分钟左右），不要拿更短的练习文速度去估算考场节奏，再逐题对照：你的定位句找对了吗？排除理由和讲解一致吗？错题大多不是单词问题，而是定位错位或推过界。

## 示范前先立三条规矩

**规矩一：读文章只读骨架。** 第一遍扫读只做三件事：每段首句讲什么、哪里有转折词、作者的评价词是褒是贬。细节数字、人名地名只标记位置，不背。考研文章的信息密度高，但题目只问其中五处，其余内容读懂大意即可。

**规矩二：每道题先写定位段号，再看选项。** 这一步强迫你先定位后判断，避免被选项里的原词牵着走。五道题的定位段号应当大致递增；若你的定位顺序乱跳，说明至少有一题找错了地方。

**规矩三：选完要能说出“原文哪句话的改写”。** 说不出来源的选项，哪怕感觉再对，也要回原文核对。正确项必然有出处，区别只是改写程度。

## 读骨架示范（配合例题短文）

短文讲夜行列车的回归。第1段：夜车曾被廉价航班挤压、线路大批削减——这是背景旧局。第2段以 *Yet* 开头转折：近几年订票量回升，运营商重开线路。在本篇里，**第二段转折处就是中心所在**：文章要讲的不是夜车衰落，而是它为何回来。但这只是本篇的结构，真题需逐篇验证——有些文章的转折只是让步或限定，不能一见第二段有 *however / yet* 就断定中心在转折后，要结合各段首句与末段收束一起判断。第3段给出解释并举例：旅客看重的不是票价本身，而是“睡一觉抵达、省一晚住宿和一个工作日”的时间账，碳排放顾虑只是配角（*a supporting role*，且 *seldom overrides* 价格与舒适）。第4段收束并留有余地：夜车不会取代长途飞机，但在中距离线路上已站稳脚跟——注意 *unlikely to replace*、*modest and uneven* 这类克制表述，推断题和主旨题的正确项都会保留这种分寸，干扰项则会把它放大成“将取代航空”。

骨架读到这个程度，五道题已经对了一半：主旨题的方向（回归而非衰落）、态度题的基调（肯定但克制）、推断题的边界（不许推成取代飞机）都定下来了。剩下的细节、例证、词义题靠定位逐个解决。

## 逐题打法预告

细节题在第1—2段之间，用不可替换词定位；例证题在第3段，记住例子不选、找它前面的论点；词义题考一个熟词在语境中的意思，用逻辑关系和代入法；推断题在第4段，正确项是末段的等价转述，干扰项一个放大、一个反转、一个无中生有；主旨题最后做，用串段首法，并反查前面四题与主旨是否一致——若某题答案与主旨方向冲突，优先怀疑那道题。本篇五题没有态度题和结构题，但真题常有：若问作者态度，本篇是肯定而克制（*modest*、*unlikely to replace* 限定了肯定程度）；若问第1段的功能，它是铺垫旧局、为第2段转折蓄势，而不是提出全文论点。随堂练习里补了这两类题，做的时候对照上一讲的结构/比较打法。

## 一个常见误区：把精练做成翻译练习

很多同学精练时逐句翻译全文，一篇花四十分钟，感动了自己，考场上却用不上。精练的正确姿势是**只精读定位句**：定位句逐词弄懂、说清每个选项错在哪；非定位句只确认大意和论证角色。生词只记两类——出现在定位句或选项里、影响判断的词，以及在多篇中反复出现的学术词（如 *undermine, attribute, whereas* 一类逻辑词）。其余生词查过即忘，不必做成生词本负担。

还有一个误区是只对答案不看过程。答案对了但定位句找错，说明是蒙对的，考场上换个干扰项就会错；答案错了但定位正确，说明问题在选项比对，专练限定词和主体核对即可。把每次精练的错因归到“定位错 / 比对错 / 词义错”三类之一，练十篇就能看出自己的主要失分口，复习才有方向。

## 时间与节奏

精练阶段可以不限时，但要记录每篇用时。本篇406词、与真题单篇同量级，目标是逐步压到15—18分钟；若拿明显短于真题的文章练速度，计时没有参考价值。五道题里主旨题和态度题应在读完骨架后先有预判，细节、例证、词义题逐题定位，推断题最后核对边界。若某题两分钟仍无定位，立刻跳过——题文同序意味着下一题的定位会反过来帮你夹出这一题的区间，死磕只会挤占后面题目的时间。

## 做完之后的复盘方法

精练的价值在复盘。每道错题只问三个问题：定位错了，还是定位对了但选项比对错了？比对错是漏看了限定词、否定词，还是被原词嫁接骗了？把错因写成一句话（如“把 modest 推成 dramatic”）。同类错因出现三次，就把它列为自己的专属检查项，考场上每道题多看它一眼。`,
          examples: [
            {
              title: '例1 示范短文与第1题（细节题）',
              problem: `①For decades, Europe's night trains seemed destined to disappear, not because the idea had lost its appeal, but because the economics of running them had become difficult to defend. Cheap flights drew passengers away by compressing both the price and the perceived duration of travel, while high-speed day services offered a faster, more predictable alternative between major cities. Operators withdrew sleeper routes year after year, arguing that few travellers would pay for a berth when a two-hour flight could cost less than the bed alone.
②Yet in the past five years, bookings on the surviving night routes have risen steadily, and several operators have reopened lines they had abandoned as commercially hopeless. The revival remains modest and uneven, but it has surprised an industry that had largely written the sleeper train off. Its significance lies less in passenger numbers than in what it reveals about how travellers calculate convenience when flying is no longer as cheap or frictionless as it once appeared. Rising airport charges and early-morning departures have altered that calculation, even where the train is slower by the clock.
③Researchers who survey passengers find that price is rarely decisive in isolation, because the comparison is not between two tickets but between two ways of organising a day. What travellers value is the arithmetic of time: boarding in the evening, sleeping through the journey, and arriving in a city centre in the morning can save both a hotel night and a working day otherwise lost to travel. A marketing manager who takes the sleeper from Vienna to Venice, for example, can attend a morning meeting without an early alarm or an airport queue. Concern about the carbon cost of flying plays a supporting role, particularly among younger passengers, although it seldom overrides price, comfort and reliability at the point of booking. Concern for the environment may justify the choice, but convenience most often converts sympathy into a purchased ticket.
④Night trains are unlikely to replace aircraft on long routes, where speed is decisive and one night cannot absorb the journey. On medium-distance journeys, however, they have carved out a durable niche, built less on nostalgia than on a practical use of the night hours. Whether that niche can widen will depend on investment in rolling stock and cross-border timetabling. For now, the sleeper's return is best understood not as a rejection of speed, but as a reminder that speed is only one component of convenience.

Q1: According to Paragraph 1, sleeper routes were cut mainly because ____.
A. night trains were too slow for business travellers
B. cheaper and faster alternatives attracted passengers
C. operators could not find staff for night services
D. passengers disliked sleeping on trains`,
              solutionMd: `**定位**：题干问第1段削减线路的原因。定位句是 *Cheap flights drew passengers away by compressing both the price and the perceived duration of travel, while high-speed day services offered a faster, more predictable alternative*，紧接着 *Operators withdrew sleeper routes year after year*，并补充 *a two-hour flight could cost less than the bed alone*。

**比对**：B 把廉价航班与高速日间列车概括为 *cheaper and faster alternatives*，*drew passengers away* 改写为 *attracted passengers*，选 **B**。A 把“慢”说成主因，原文强调的是替代方式更便宜、更快；C、D 无中生有。`,
            },
            {
              title: '例2 第2、3题（例证题与词义题）',
              problem: `（短文见例1）
Q2: The example of the marketing manager is used to illustrate ____.
A. why Vienna and Venice are popular destinations
B. how a sleeper journey can save usable time
C. that managers prefer trains to aircraft
D. why airport queues have grown longer

Q3: The phrase "written off" (Para. 2) most probably means ____.
A. recorded in writing
B. advertised widely
C. regarded as finished or hopeless
D. sold at a discount`,
              solutionMd: `**Q2 例证题**：例子在第3段，往前找论点句：*What travellers value is the arithmetic of time… can save both a hotel night and a working day otherwise lost to travel.* 经理的例子正是演示“睡一觉抵达、上午开会、免去早起与机场排队”的时间账，选 **B**。A、C、D 都在复述或放大例子细节。

**Q3 词义题**：*an industry that had largely written the sleeper train off*，同段上文说运营商曾把线路当作 *commercially hopeless* 而放弃，如今订票回升“令这个行业意外”，说明行业此前认为夜车没救了。代入 C：*regarded as finished or hopeless*，全句通顺，选 **C**。A 是字面意思，词义题熟词僻义不选字面；B、D 与语境无关。`,
            },
            {
              title: '例3 第4、5题（推断题与主旨题）',
              problem: `（短文见例1）
Q4: It can be inferred from Paragraph 4 that night trains ____.
A. will soon replace aircraft on long routes
B. appeal only to nostalgic travellers
C. have found a lasting role on some routes
D. are faster than high-speed day services

Q5: Which of the following is the best title for the text?
A. The Death of the Night Train
B. Why Flying Is Losing Its Appeal
C. Night Trains: A Quiet Comeback
D. How to Sleep Well While Travelling`,
              solutionMd: `**Q4 推断题**：第4段说 *unlikely to replace aircraft on long routes, where speed is decisive*，但 *on medium-distance journeys… a durable niche*。C 把 *durable niche* 转述为 *a lasting role on some routes*，保留了克制程度，选 **C**。A 与原文相反且放大；B 中 *only* 与 *built less on nostalgia than on a practical use of the night hours* 矛盾；D 无中生有。

**Q5 主旨题**：串段首——夜车式微（背景）→*Yet* 订票回升、重开线路→解释原因（时间账为主、碳顾虑为辅）→站稳中距离市场。中心是“回归”，且 *modest and uneven* 限定了回归的规模，选 **C**（*quiet* 正对应这份克制）。A 是第一段的旧局，以偏概全且方向相反；B 把配角碳排放顾虑放大成主线；D 只沾“睡觉”细节。最后反查：Q1—Q4 的答案方向（曾被替代、省时、曾被判死刑、站稳一席）与“quiet comeback”一致，无冲突。`,
            },
          ],
          exercises: [
            {
              stem: `①Many teams keep decisions in chat threads, where they scroll away within days. ②When a question resurfaces months later, nobody can tell whether it was settled or merely discussed. ③Teams that write short decision notes—what was decided, by whom, and why—report fewer repeated debates, though the notes take a few minutes to produce.

According to the paragraph, chat threads are a poor place for decisions because ____.`,
              options: [
                'they are too formal',
                'decisions recorded there are hard to retrieve and check later',
                'managers dislike reading them',
                'they cost too much to maintain',
              ],
              answerIndex: 1,
              explanation: `定位第1—2句：scroll away、nobody can tell whether it was settled。B 是其概括改写，选 B。其余无中生有。`,
            },
            {
              stem: `（同上短段）The decision notes are mentioned to show that ____.`,
              options: [
                'writing briefly can prevent work from being repeated',
                'meetings should be abolished',
                'all debates are wasteful',
                'notes must be long to be useful',
              ],
              answerIndex: 0,
              explanation: `例证/论据题看其支撑的论点：fewer repeated debates。A 对应，选 A。B、C 过度推断；D 与 short 矛盾。`,
            },
            {
              stem: `（同上短段）It can be inferred that decision notes ____.`,
              options: [
                'eliminate all disagreement',
                'are only useful for managers',
                'take no time at all',
                'involve a small cost for a larger saving',
              ],
              answerIndex: 3,
              explanation: `原文 though the notes take a few minutes 与 fewer repeated debates 构成小成本换大收益，D 为等价转述。A、B 过度推断；C 与 take a few minutes 矛盾。`,
            },
            {
              stem: `The new bridge shortened the crossing from forty minutes to ten. Ferry operators, who had expected to lose all their passengers, instead found that some travellers still preferred the slower boat for its views and low fare.

Which statement is true according to the paragraph?`,
              options: [
                'The ferry lost all its passengers',
                'The bridge made the crossing longer',
                'Some passengers continued to choose the ferry',
                'Ferry fares rose sharply',
              ],
              answerIndex: 2,
              explanation: `定位末句 some travellers still preferred the slower boat，C 为改写。A 是运营商的预期而非事实——注意偷换主体；B、D 与原文矛盾或无中生有。`,
            },
            {
              stem: `①Urban gardens are often praised for the food they produce. ②Their larger effect, however, may be social: neighbours who garden together report knowing far more people on their street. ③Cities that fund such gardens, researchers suggest, are buying community as much as vegetables.

The best title is ____.`,
              options: [
                'How to Grow Vegetables in Cities',
                'Urban Gardens: Growing Community, Not Just Food',
                'Why Neighbours Rarely Talk',
                'The Cost of City Vegetables',
              ],
              answerIndex: 1,
              explanation: `第2句 however 转折为中心：更大的作用是社交。B 含话题与控制方向。A 只讲第1句背景；C、D 以偏概全或无中生有。`,
            },
            {
              stem: `The museum's late-night openings were intended for young professionals, but attendance data show that students and retired visitors form the largest groups. The programme continues, though its publicity now targets the audiences who actually come.

The author's tone in describing the programme is ____.`,
              options: [
                'objective and mildly approving',
                'indifferent',
                'hostile',
                'puzzled',
              ],
              answerIndex: 0,
              explanation: `作者陈述预期与实际的落差，并肯定其调整宣传的做法，无贬词，属客观略带肯定，选 A。indifferent、puzzled 极少成为态度题正确项，通常只是陪跑项；hostile 无依据。`,
            },
            {
              stem: `①For years, the town's market square was given over to parked cars, and shopkeepers complained that few people lingered. ②When the council pedestrianised the square, trade did not collapse as some had feared; cafés spread onto the pavement and weekend footfall rose. ③The change worked, planners note, because deliveries were still allowed in the early morning.

Paragraph 1 is intended to ____.`,
              options: [
                'present the situation before the change, so that its effects can be judged',
                'prove that pedestrianisation always increases trade',
                'criticise shopkeepers for complaining',
                'explain how deliveries were organised',
              ],
              answerIndex: 0,
              explanation: `结构题看段落功能：第1段交代改造前的旧局（停车占满广场、无人停留），为第2段改造效果作对照铺垫，选 A。B 把第2段效果放大成 always，且不是第1段功能；C 偷换态度；D 是第3段细节。`,
            },
          ],
          summary: `- 第一遍只读骨架：段首句、转折词、评价词；细节只标记位置
- 每题先定段号再看选项，五题定位应大致递增
- 选完能指出原文出处句；说不出来源就回原文核对
- 主旨题最后做，并用它反查前面各题方向是否一致
- 转折处是否就是中心要逐篇验证，不能把本篇结构当通则`,
          pitfalls: [
            '把背景段（第一段旧局）当成全文中心，忽略第二段转折；或反过来把「第二段转折即中心」当通则、不逐篇验证',
            '把文中人物的预期或观点当成事实或作者态度',
            '推断时放大克制表述：unlikely to replace 推成 will replace',
            '复盘只对答案不对错因，同类陷阱反复中招',
          ],
          resourceIds: [
            'res-en-03',
            'res-en-06',
            'res-en-04',
            'res-en-02',
          ],
          estimatedMinutes: 40,
        },
      ],
    },
    {
      id: 'eng-syntax',
      title: '长难句分析（基础技能）',
      status: 'ready',
      description: '基础技能，无独立分值，服务于阅读与翻译。句子主干提取、从句与修饰成分拆解、长难句翻译方法。',
      lessons: [
        {
          id: 'eng-syntax-1',
          title: '第1讲 长难句结构拆解',
          status: 'ready',
          objectives: [
            '能用三步剥离法在30秒内找出长难句的主干主谓宾',
            '能区分定语从句、同位语从句、名词性从句和状语从句，并认清并列结构不是从句',
            '能识别 Only 倒装、It 强调句与比较结构，不把它们误判为主干错位',
            '能识别非谓语动词、插入语、同位语等枝叶成分并暂时括掉',
            '避免把从句谓语、非谓语误判为句子主干',
          ],
          contentMd: `## 为什么单词都认识，句子却读不懂

考研长难句长度不一：英语一翻译划线句平均约30词，阅读中更长的句子可达40词以上，少数甚至更长。难点不在生词，而在结构：英语习惯把主干放在前面，再层层往后挂修饰（定语从句、介词短语、分词短语一个套一个）；汉语习惯短句流水式推进。读不懂时不要逐词硬啃，先把骨架抽出来——**一个简单句只有一套主干主谓；有几个从句引导词，就多几个从句谓语**。这一讲练拆解，下一讲练翻译。本讲例1—例3是20余词的入门拆解，先把方法练顺；例4给出一句45词的多层嵌套句，接近真题长句的真实难度，拆法完全相同，只是枝叶更多。随堂练习也以入门短句为主，练的是识别速度。

## 一、三步剥离法

**第一步，圈连接词和成对标点。** 并列连词（and, but, or, while 表“然而”）连接平级成分；从属连词和关系词（that, which, who, whose, where, when, what, whether, although, because, since, as, unless）引出从句；成对的双逗号、双破折号中间通常是插入语或同位语，第一遍可整段括起跳过。

**第二步，括掉介词短语和非谓语短语。** 介词短语（in/of/on/with/for/by/through/despite 加名词）绝大多数作定语或状语，不能充当主干主语或谓语。非谓语三件套 doing / done / to do 在没有助动词时不是真谓语，只是修饰成分。这里有个经典陷阱：过去分词 done 和过去式 did 长得一样。判断法：若它后面紧跟介词短语、没有宾语（及物动词不带宾语必是被动），且句中后面另有带时态的谓语，则这个 done 是后置定语，不是谓语。

**第三步，锁定不受任何连词管辖的主谓宾。** 划掉从句与修饰后剩下的“名词加时态谓语”就是主干。读懂主干，句子大意就有了；再把枝叶逐层挂回去补充细节。

## 二、四类从句与并列结构的识别

严格说只有四类从句（定语、同位语、名词性、状语）；并列结构不是从句，只是常与从句混在一起干扰判断，所以一并讲。

**定语从句**修饰前面的名词（先行词），由 who/which/that/where/when 等引导，从句内部缺主语或宾语。难点是“介词加 which”：如 *a lens through which readers view the past*，把先行词代回介词后还原——view the past through the lens，逻辑立刻清楚。

**同位语从句与定语从句的区分**是高频考点，两者都是“抽象名词加 that 加句子”。一秒鉴别：看 that 在从句中是否充当成分。从句主谓宾齐全、that 只起引导作用，是同位语从句，解释 fact, belief, idea, notion, assumption, evidence 等名词的具体内容；从句缺主语或宾语、that 指代前面的名词，是定语从句。

**名词性从句**（主语、宾语、表语从句）整体相当于一个名词。两种常见外形：It 形式主语结构（*It is widely acknowledged that…*，真正主语是后面的 that 从句，It 不要译成“它”）；what 引导的从句（what 等于 the thing that，本身在从句内充当成分）。

**状语从句**表时间、原因、条件、让步、目的等。警惕熟词生义（以下都是通常情况，须结合上下文验证，不能当死规则）：while 放句首通常表让步“尽管”，句中对比通常表“然而”；since 在阅读中通常表原因“既然、由于”而非“自从”；as 可表“正如、随着、因为、尽管”（形容词提前时）；unless 等于 if not。

**并列结构**由 and/but/or 连接，主干可能有并列谓语，拆解时把并列的两半分开看，别把第二个谓语误认成从句。

## 三、枝叶成分速认

**插入语**：双逗号或双破折号夹住的成分，如 *, however,*、*, in fact,* 或一整句补充说明，删掉后主干完整。**同位语**：紧跟名词后用另一个名词短语解释它，常以逗号隔开，如 *Dr. Lee, a historian of science, argues…*。**非谓语作状语**：句首 doing/done 短语表原因、时间或伴随，其逻辑主语通常是主句主语；独立主格则是“名词加分词”自带主语，如 *Weather permitting, …* 或 with 复合结构。**分隔结构**：主语与谓语被长定语或插入语隔开时，跳读修饰、直连主谓，这是主干误判的重灾区——离谓语最近的名词往往不是主语。

## 四、倒装、强调与比较

**倒装**：*Only* 加状语置于句首、或否定词（*hardly, seldom, never, not only*）置于句首时，主句部分倒装——助动词提到主语前，如 *Only after the data were checked did the team publish its findings*（随堂练习7）。拆解时先把语序还原（the team published… after…），再找主干，不要把 *did* 后面的名词误认成宾语。*Hardly…when… / No sooner…than…* 表“一……就……”，同样倒装。

**强调句**：*It is/was + 被强调成分 + that/who + 其余部分*，如 *It was the cost, not the design, that killed the scheme.* 与 It 形式主语的区别：去掉 *It is…that* 后剩下的部分仍是完整句子，是强调句；去掉后句子残缺、that 从句才是真主语的，是形式主语。翻译强调句要把强调语气译出（“正是……”“恰恰是……”）。

**比较结构**：先找比较的双方和维度。*less/more…than…*、*as…as…*、*the more…the more…*（越……越……）之外，警惕隐性比较：*prefer A to B*、*rather than*、*instead of*、*far from*（远非）、*anything but*（绝非）。比较的一端被省略时要补出来再判断，如 *faster than expected* 省略了 *it was*。选项把比较方向写反、或把原文没比过的对象拿来比，都是常见陷阱。

## 五、拆解口诀与检查

口诀：一圈连词与标点，二括介短非谓语，三找主谓定核心。拆完自检两点：主干谓语是否带时态或情态动词？每个从句引导词是否都找到了它管辖的谓语？两点都对，结构就拆对了。`,
          examples: [
            {
              title: '例1 分隔结构：主语被长定语隔开',
              problem: `The assumption, widely shared among planners in the decades after the war, that cities would grow outward indefinitely shaped road-building policy for a generation.

请找出主干并翻译全句。`,
              solutionMd: `**拆解**：双逗号之间 *widely shared among planners in the decades after the war* 是插入的过去分词短语，先括掉。*that cities would grow outward indefinitely* 从句主谓宾齐全，解释 assumption 的内容，是同位语从句。再括掉它，剩下主干：**The assumption … shaped road-building policy**。

**翻译**：战后几十年里规划者普遍持有的那种认为城市会无限向外扩张的设想，影响了一代人的道路建设政策。

**易错点**：把离 shaped 最近的 indefinitely 或 cities 误认成主语；把同位语从句误判为定语从句。`,
            },
            {
              title: '例2 定语从句套非谓语',
              problem: `Researchers who tracked households that had moved to smaller homes found that energy savings, though real, were partly offset by more frequent travel.

请找出主干并翻译全句。`,
              solutionMd: `**拆解**：圈引导词 who、that、that、though。who 从句修饰 Researchers，内嵌 that 从句修饰 households；found 后 that 从句作宾语；though real 是插入的让步成分。主干：**Researchers found that…**。

**翻译**：研究人员追踪了搬进较小住宅的家庭，发现节能效果虽然真实存在，却被更频繁的出行部分抵消了。

**易错点**：把 tracked 或 had moved 当主干谓语——它们都在从句里，受引导词管辖。`,
            },
            {
              title: '例3 It 形式主语加状语从句',
              problem: `It is hardly surprising that, as digital records multiply, archivists spend less time preserving paper than deciding which files deserve to survive.

请找出主干并翻译全句。`,
              solutionMd: `**拆解**：It 是形式主语，真正主语是 that 从句；as 引导状语从句“随着……”；which 引导宾语从句作 deciding 的宾语；less…than… 是比较结构。主干骨架：**It is hardly surprising that archivists spend less time preserving paper than deciding…**。

**翻译**：随着数字记录不断增多，档案工作者花在保存纸质文件上的时间，还不如花在决定哪些文件值得留存上的时间多，这几乎不足为奇。

**易错点**：把 It 译成“它”；把 as 误译为“因为”；漏掉比较结构的两端。`,
            },
            {
              title: '例4 45词多层嵌套：倒装套从句',
              problem: `Only when the data that had been collected over a decade were re-examined in the light of what residents themselves reported did planners realise that the scheme, far from reducing congestion, had merely displaced it to streets that were least able to absorb additional traffic.

请找出主干并翻译全句（本句45词，接近真题长句难度）。`,
              solutionMd: `**拆解**：*Only when…* 状语置于句首，主句部分倒装，先还原语序：planners realised… only when…。when 从句里套 that 定语从句（修饰 data）和 what 名词性从句（作 of 的宾语）；realise 后 that 宾语从句里插入 *far from reducing congestion*，末尾 that 定语从句修饰 streets，内含比较 *least able to*。主干：**planners realised that the scheme had merely displaced it to streets**。

**翻译**：只有当人们结合居民自己的反映、重新审视十年来收集的数据时，规划者才意识到：该方案远没有缓解拥堵，只是把拥堵转移到了最无力承受额外车流的街道上。

**易错点**：把倒装的 did planners 误读成疑问或把 planners 当宾语；漏掉 far from 的否定方向；把 least able 的比较对象弄丢。`,
            },
          ],
          exercises: [
            {
              stem: `The report, published after two years of fieldwork, concludes that the policy has failed.

该句的主干是（ ）。`,
              options: [
                'The report concludes that the policy has failed',
                'The report published two years of fieldwork',
                'Two years of fieldwork concludes the policy',
                'The policy has failed after fieldwork',
              ],
              answerIndex: 0,
              explanation: `published after two years of fieldwork 是插入的分词短语；主干为 The report concludes that…，选 A。B 把分词 published 误作谓语。`,
            },
            {
              stem: `The belief that effort alone guarantees success ignores the role of timing.

句中 that 引导的是（ ）。`,
              options: [
                '定语从句，修饰 belief',
                '宾语从句，作 ignores 的宾语',
                '同位语从句，解释 belief 的内容',
                '状语从句，表原因',
              ],
              answerIndex: 2,
              explanation: `that 从句主谓宾齐全（effort guarantees success），that 不充当成分，解释 belief 的具体内容，是同位语从句，选 C。`,
            },
            {
              stem: `The tool that the team built last year now serves thousands of users.

句中 that 引导的是（ ）。`,
              options: [
                '同位语从句',
                '定语从句，修饰 tool',
                '主语从句',
                '表语从句',
              ],
              answerIndex: 1,
              explanation: `从句 the team built 缺宾语，that 指代 tool 并作 built 的宾语，是定语从句，选 B。与上一题对照：缺成分即定从，不缺即同位语。`,
            },
            {
              stem: `While the new method is faster, it demands equipment that few small clinics can afford.

句首 While 的意思是（ ）。`,
              options: [
                '当……时候',
                '然而（对比）',
                '因为',
                '尽管',
              ],
              answerIndex: 3,
              explanation: `While 放句首、主从句构成让步关系（虽快但设备贵），表“尽管”，选 D。句中对比才表“然而”。`,
            },
            {
              stem: `Books donated by former students fill the shelves of the reading room.

该句的主干谓语是（ ）。`,
              options: [
                'donated',
                'fill',
                'former',
                'reading',
              ],
              answerIndex: 1,
              explanation: `donated by former students 是过去分词短语作后置定语（无宾语、带 by 短语）；主干 Books fill the shelves，谓语 fill，选 B。`,
            },
            {
              stem: `What the survey reveals is a gap between intention and behaviour.

该句的主语是（ ）。`,
              options: [
                'What the survey reveals',
                'The survey',
                'A gap',
                'Behaviour',
              ],
              answerIndex: 0,
              explanation: `What 引导主语从句，整体作主语，谓语 is，选 A。what 等于 the thing that，在从句内作 reveals 的宾语。`,
            },
            {
              stem: `Only after the data were checked did the team publish its findings.

该句的正常语序主干是（ ）。`,
              options: [
                'The data published the findings',
                'Only the team checked the data',
                'The team published its findings after checking the data',
                'The findings checked the data',
              ],
              answerIndex: 2,
              explanation: `Only 加状语置于句首引起部分倒装（did the team publish）；还原后主干为 the team published its findings，选 C。`,
            },
          ],
          summary: `- 三步剥离：一圈连词标点，二括介短非谓语，三找主谓定核心
- 同位语从句与定语从句看 that 是否充当成分：不缺成分是同位语，缺成分是定语
- while 句首通常表让步、since 通常表原因、as 一词多义，都是经验判断，须结合位置与上下文验证
- Only/否定词句首引起部分倒装，先还原语序；It 强调句去掉 It is…that 后仍成句，形式主语则不然
- 拆完自检：主干谓语带时态，每个引导词都有它管辖的谓语`,
          pitfalls: [
            '把插入语、长定语后面的名词误认成主语（分隔结构误判）',
            '把过去分词 done 误作过去式谓语',
            '把 It 形式主语译成“它”，找不到真正主语',
            '只看离谓语最近的名词，不看引导词的管辖范围',
          ],
          resourceIds: [
            'res-en-05',
            'res-en-02',
            'res-en-07',
          ],
          estimatedMinutes: 35,
        },
        {
          id: 'eng-syntax-2',
          title: '第2讲 长难句翻译实战',
          status: 'ready',
          objectives: [
            '能用斜线切分法把长句切成意群再按汉语语序重组',
            '能处理定语从句的前置、后置与状语化三种译法',
            '能把被动语态和名词化表达转成地道的汉语主动与动词表达',
            '能根据搭配和语境选择词义，避免生搬词典第一义',
            '能处理英语二整段翻译的段落衔接：追踪代词指代链、补出句间逻辑、保持关键术语译法一致',
          ],
          contentMd: `## 翻译的评分逻辑决定打法

英语一翻译是在一篇文章中划出5个长难句（每句2分，共10分）；英语二翻译是一整段约150词（15分）。大纲对译文的要求是「准确、完整、通顺」，并未公布逐项的采分点细则；下文说的「采分点」是培训界通行的教学说法，本讲借它作自查工具——按意群逐项检查主干框架对不对、核心词义准不准、修饰关系有没有译出，而不是官方评分表。所以翻译的目标不是文采，而是**不漏、不错、通顺**：每个意群都要有着落，语序要符合汉语习惯。上一讲拆结构，这一讲把拆开的零件装回中文；本讲例题以句子级拆解为主（贴近英语一划线句），第六节专门补英语二整段翻译的段落级打法。

## 一、三阶斜线切分法

拿到划线句不要提笔就译。先在草稿上画斜线切块：①在并列连词和从属连词前切（and, but, that, which, who, because, although, when）；②在长介词短语和分词短语前切（特别是介词套介词、逗号加 doing/done 处）；③把每个意群先直译成汉语碎片，再按汉语叙事逻辑重组——先因后果、先时间条件后主句、短修饰在前长解释在后。切分加重的过程，就是把英语的树状结构摊平成汉语的流水句。

## 二、定语从句的三种译法

**前置法**：从句短、起限定作用时，译成“……的”放在先行词前。参考阈值：译成中文在8—10字以内适合前置。**后置法**：从句长或内部套从句时，强行前置会让中文憋气，此时重复先行词或用“这/它”另起半句顺译，如 *a lens through which readers view the past* 译为“一种透镜，读者通过它来审视过去”。**状语化译法**：非限制性定语从句（逗号加 which）常表结果或原因，可译为“这导致了……/从而……”。

同位语从句同理：短的译成“认为/即……的信念（事实）”；长的先译主句再用冒号或破折号引出——“人们秉持一种信念，即：……”。

## 三、被动转主动的四条路

英语爱用被动显客观，汉语滥用“被”字满纸翻译腔。遇到 be 加 done 优先考虑：①换文雅标记——受到、遭到、得以、由……所、为……所；②译成无主句或泛指主语——*It is believed that…* 译“人们普遍认为……”；③把 by 后面的施动者提作中文主语；④译成“是……的”判断句——*The theory was proposed in 1924* 译“该理论是在1924年提出的”。

## 四、名词化转回动词

英语爱把动作装进名词（nominalization），汉语爱用动词。*the decline in the scope of coverage* 直译“在报道范围中的下降”拗口，转成动词“报道的广度正走向衰落”立刻通顺。同理 *the expansion of…、a reduction in…、resistance to…* 都先想动词译法。抽象名词加介词短语的组合，是翻译腔的重灾区，逐个拆开。

## 五、词义选择：看搭配，不看词典第一义

核心多义词是自查的重点。原则是看主谓和动宾搭配：*address a crisis* 是“应对危机”不是“地址”；*cover a topic* 是“涵盖”；*a sound argument* 中 sound 是“合理的”；*school of thought* 是“学派”。熟词在长难句里出现时，先假设它用了僻义，代入语境验证。代词 it/they/this 若能确定指代，译出具体内容更稳妥；专有名词不认识时音译或保留原文均可（人名、地名、机构名保留原文是常见处理，关键是全篇一致），绝不空着交白卷。

## 六、英语二整段翻译：段落衔接、指代与句间逻辑

英语二译的是一整段，只按句子逐个拆译会译成一盘散沙，段落级要多做三件事。

**先通读全段再动笔。** 用一分钟看清段落讲什么、共几句、句间是并列、转折、因果还是举例。整段通常有一个中心句，其余句子或解释、或举例、或限定；译文要让中文读者一眼看出同样的层次。

**追踪代词指代链。** *it, they, this, these, such* 加抽象名词在段落里往往跨句指代前文的概念。动笔前把每个代词的所指在草稿上标出来，译时能确定所指的就译出具体内容（如把 *this* 译成「这种做法」），避免中文里一串「它、这、他们」指代不明；同一概念在全段的译法保持一致，不要一句一个译名。

**补出句间逻辑。** 英语靠连接词（*however, therefore, instead, for example, in other words*）和时态、指代维持衔接，中文则更依赖语序和虚词。连接词要译出并放在中文习惯的位置；原文靠并列或分号暗示的转折、因果，中文里可适当补「然而」「因此」「也就是说」让逻辑显形——但只能补原文已有的逻辑，不能替作者新增因果或结论。时态链也要对齐：过去的事不要译成现在，提议、计划不要译成已经实施。

最后把整段译文连读一遍，检查三件事：代词指代是否清楚、句间逻辑是否顺、关键术语译法是否一致。这一步是整段翻译区别于单句翻译的得分关键。

## 七、保分细节

修饰副词、比较结构的两端、否定词的范围都是容易漏译的自查点，漏译就会使译文不完整。先在草稿排好中文语序再誊写，保证主干谓语清楚、没有病句残句。译完回读一遍：这句话中国人会这么说吗？主语和谓语搭得上吗？若读起来别扭，多半是语序还没重组到位，回到切分处重新拼装，而不是逐字替换。`,
          examples: [
            {
              title: '例1 定语从句后置加被动转化',
              problem: `The archive, which was assembled over forty years by collectors who rarely agreed on what deserved preservation and whose catalogues reflected sharply different views of the city's past, is now being digitised.

请切分并翻译。`,
              solutionMd: `**切分**：The archive / which was assembled over forty years by collectors / who rarely agreed on what deserved preservation / and whose catalogues reflected sharply different views of the city's past / is now being digitised。（全句32词，接近英语一划线句的平均长度。）

**处理**：which 从句长且内套 who 从句，后置拆译并重复指代；was assembled 被动转主动，把 by 后的 collectors 提作主语。

**译文**：这批档案是收藏者们历经四十年汇集而成的——他们对于什么值得保存很少达成一致，各自的目录也反映出对这座城市历史截然不同的看法——如今正在被数字化。

**自查点**：over forty years、rarely agreed、what deserved preservation（名词性从句）、sharply different views 一个不漏。`,
            },
            {
              title: '例2 名词化转回动词',
              problem: `The steady erosion of trust in local institutions, accelerated by decisions that residents felt had been taken without consultation, has made even modest reforms difficult to carry through without prolonged public resistance.

请翻译，并说明名词化处理。`,
              solutionMd: `**拆解**：主干 The erosion … has made reforms difficult；of trust in local institutions 是 erosion 的修饰，accelerated by decisions… 是插入的分词短语，内套 that 定语从句。（全句32词。）

**处理**：erosion 是名词化的“侵蚀”，转回动词；even modest 保留让步语气。

**译文**：人们对地方机构的信任不断被侵蚀——一些在居民看来未经协商就作出的决定加速了这一过程——使得即便是温和的改革，也难以在不引发公众长期抵制的情况下推行。

**对比**：若直译“信任的稳定侵蚀使改革变得困难”，主语抽象、翻译腔重，框架分和通顺度都会受损。`,
            },
            {
              title: '例3 同位语从句加词义选择',
              problem: `The notion that a sound education can be measured solely by examination scores, however convenient it may be for administrators, has shaped policy in ways that its defenders seldom acknowledge in public debate.

请切分并翻译。`,
              solutionMd: `**切分**：The notion / that a sound education can be measured solely by examination scores / however convenient it may be for administrators（让步插入）/ has shaped policy / in ways that its defenders seldom acknowledge in public debate。（全句33词。）

**处理**：that 从句主谓宾齐全，是 notion 的同位语从句，译成“认为……的观念”；sound 在此是“健全的、合理的”，不是“声音”；seldom 是隐蔽否定“很少”。

**译文**：那种认为健全的教育可以仅凭考试分数来衡量的观念——尽管它对管理者来说再方便不过——已经以其拥护者在公开讨论中很少承认的方式塑造了政策。`,
            },
          ],
          exercises: [
            {
              stem: `It is widely believed that regular sleep improves memory.

最恰当的译文是（ ）。`,
              options: [
                '它被广泛地相信，规律睡眠改善记忆',
                '人们普遍认为，规律的睡眠有助于改善记忆',
                '规律睡眠被相信改善它',
                '广泛的相信是睡眠改善记忆',
              ],
              answerIndex: 1,
              explanation: `It 形式主语加被动，译成泛指主语“人们普遍认为”，选 B。A 把 It 译成“它”且被动生硬。`,
            },
            {
              stem: `The expansion of the programme brought training to villages that had never hosted it.

最恰当的译文是（ ）。`,
              options: [
                '项目的扩张带来了培训到从未举办过它的村庄',
                '扩张的项目是村庄的培训',
                '该项目扩大后，培训走进了从未举办过此类培训的村庄',
                '村庄扩张了项目带来的培训',
              ],
              answerIndex: 2,
              explanation: `expansion 名词化转回动词“扩大后”；that 定语从句短，前置为“从未举办过此类培训的”，选 C。A 翻译腔且指代不清。`,
            },
            {
              stem: `The committee addressed the shortage by recruiting retired teachers.

句中 addressed 的意思是（ ）。`,
              options: [
                '应对、着手解决',
                '写地址',
                '发表演讲',
                '称呼',
              ],
              answerIndex: 0,
              explanation: `address 加问题类宾语（the shortage）表“应对、处理”，看动宾搭配选 A，不能用词典第一义。`,
            },
            {
              stem: `The bridge, whose design had been criticised for years, survived the flood without damage.

最恰当的译文是（ ）。`,
              options: [
                '桥的设计被批评多年，洪水没有损坏',
                '洪水批评了桥的设计多年',
                '被批评设计的桥在洪水中损坏了',
                '这座桥的设计多年来一直受到批评，它在洪水中安然无恙',
              ],
              answerIndex: 3,
              explanation: `whose 定语从句后置拆译；had been criticised 用“受到批评”避开生硬被动；without damage 译“安然无恙”，选 D。`,
            },
            {
              stem: `Hardly had the results been published when critics questioned the method.

最恰当的译文是（ ）。`,
              options: [
                '结果很难被发表，批评者质疑方法',
                '批评者质疑方法时结果还没有发表',
                '结果一经发表，批评者便质疑其方法',
                '发表结果几乎没有批评者质疑',
              ],
              answerIndex: 2,
              explanation: `Hardly…when… 表“一……就……”，句首否定引起倒装；been published 被动转主动“发表”，选 C。A 误读 hardly。`,
            },
            {
              stem: `His argument rests on the assumption that markets correct themselves.

最恰当的译文是（ ）。`,
              options: [
                '他的论点休息在市场自我修正的假设上',
                '市场修正了他的论点假设',
                '他的论点建立在市场会自我修正这一假设之上',
                '假设市场修正他的论点',
              ],
              answerIndex: 2,
              explanation: `that 从句是 assumption 的同位语，译“……这一假设”；rests on 译“建立在……之上”，选 C。A 是逐词硬译。`,
            },
            {
              stem: `The policy was introduced not to raise revenue but to change behaviour.

最恰当的译文是（ ）。`,
              options: [
                '这项政策被引入不是为了增加收入而是为了改变行为',
                '推出这项政策不是为了增加收入，而是为了改变行为',
                '政策引入了收入而不是行为',
                '这项政策没有被引入来改变行为',
              ],
              answerIndex: 1,
              explanation: `被动转无主句“推出这项政策”；not…but… 两端完整保留，选 B。A 保留生硬被动；C、D 逻辑错误。`,
            },
          ],
          summary: `- 先斜线切分意群，再按汉语逻辑（先因后果、短修饰在前）重组
- 定语从句短前置、长后置、表结果时状语化；同位语长句用冒号破折号
- 被动四路转化：文雅标记、无主句、施动者作主语、是……的句式
- 名词化转回动词，词义看搭配不看词典第一义
- 英语二整段先通读、标指代链、补句间逻辑，术语译法全段一致；「采分点」只是自查说法，大纲要求是准确、完整、通顺`,
          pitfalls: [
            '提笔就逐词硬译，不切分不重组，满纸翻译腔',
            '漏译修饰副词、比较两端、隐蔽否定（seldom, hardly）等关键意群',
            '熟词只用第一义，如 address、sound、cover 的语境义',
            '专有名词空着交白卷；音译或保留原文均可，但须全篇一致',
            '英语二整段逐句孤立翻译，不追踪代词指代、不补句间逻辑',
          ],
          resourceIds: [
            'res-en-05',
            'res-en-03',
            'res-en-02',
          ],
          estimatedMinutes: 35,
        },
      ],
    },
    {
      id: 'eng-newtype',
      title: '新题型（阅读理解B节）',
      status: 'coming_soon',
      description: '大纲为阅读理解B节，5题共10分。英语一备选形式有七选五（从七个句子中选五句填入文章空缺）、排序题、小标题匹配；英语二为多项对应与小标题匹配，没有排序题。注意「七选五」两卷指代不同：英语二多项对应常被俗称七选五，指为五道题从七个选项中选出对应项，与英语一的选句填空不是一回事。',
      lessons: [],
    },
    {
      id: 'eng-translation',
      title: '翻译（英一阅读C节 / 英二整段）',
      status: 'coming_soon',
      description: '英语一为阅读理解C节，文章中划出的5个句子译汉，共10分；英语二为独立部分，整段约150词译汉，共15分。英译汉的拆分重组与关键意群把握。',
      lessons: [],
    },
    {
      id: 'eng-writing',
      title: '写作',
      status: 'coming_soon',
      description: '两卷均含小作文（约100词，10分）与大作文：英语一大作文160—200词、20分，英语二大作文约150词、15分。小作文格式与大作文结构、句式积累与模板活用。',
      lessons: [],
    },
  ],
}
