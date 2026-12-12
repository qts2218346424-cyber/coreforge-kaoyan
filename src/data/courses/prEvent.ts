import type { Chapter } from './schema'

/**
 * 概率论与数理统计 · 随机事件和概率（3 课时）
 * 对应数学大纲概率论与数理统计「随机事件和概率」全部 4 个考点（pr.1.1 ~ pr.1.4），数一、数三考，数二不考。
 * 内容为本项目自行编写的讲解，不摘录任何教材原文。
 */

export const PR_EVENT_CHAPTER: Chapter = {
  id: 'event',
  title: '随机事件和概率',
  status: 'ready',
  lessons: [
    // ─────────────────────────────────────────────── 第 1 课
    {
      id: 'event-basics',
      title: '随机事件与概率的性质（数一、数三）',
      minutes: 18,
      goal: '会用集合语言表示事件及其关系，掌握概率的基本性质和加法公式，会算古典概型与几何概型。',
      syllabus: ['pr.1.1', 'pr.1.2'],
      examLink: {
        domain: 'math',
        subject: '概率论与数理统计',
        chapterAny: ['随机事件和概率', '随机事件与概率', '概率加法', '古典概型'],
        quizKeyword: '随机事件',
      },
      steps: [
        {
          kind: 'explain',
          id: 'space',
          title: '样本空间与随机事件',
          body: `> 适用卷种：**概率论与数理统计只有数一、数三考，数二不考。** 数二的同学可以跳过整门课。

做一次**随机试验**（可在相同条件下重复、结果不止一个、事先不知道出哪个），它所有可能结果组成的集合叫**样本空间** $\\Omega$，每个结果叫一个**样本点** $\\omega$。

$\\Omega$ 的子集叫**随机事件**，用 $A,B,C$ 表示。试验结果 $\\omega\\in A$，就说事件 $A$ **发生**了。

- 只含一个样本点的事件：基本事件；
- $\\Omega$ 本身每次都发生：必然事件；
- 空集 $\\varnothing$ 永远不发生：不可能事件。

例：掷一颗骰子，$\\Omega=\\{1,2,3,4,5,6\\}$，"点数为偶数"就是事件 $A=\\{2,4,6\\}$。`,
          callout: { tone: 'tip', text: '整章的套路：把文字描述的事件翻译成集合，再用集合运算和概率性质去算。' },
        },
        {
          kind: 'explain',
          id: 'ops',
          title: '事件的关系与运算',
          body: `| 记号 | 含义 |
| --- | --- |
| $A\\subset B$ | $A$ 发生则 $B$ 必发生（包含） |
| $A\\cup B$ | $A,B$ 至少一个发生（和） |
| $AB$ 或 $A\\cap B$ | $A,B$ 同时发生（积） |
| $A-B=A\\overline{B}$ | $A$ 发生而 $B$ 不发生（差） |
| $AB=\\varnothing$ | $A,B$ 不能同时发生（互不相容，也叫互斥） |
| $\\overline{A}=\\Omega-A$ | $A$ 不发生（对立事件），满足 $A\\cup\\overline A=\\Omega$，$A\\overline A=\\varnothing$ |

运算律与集合完全一样：交换律、结合律、分配律，以及**德摩根律**

$$\\overline{A\\cup B}=\\overline A\\,\\overline B,\\qquad \\overline{AB}=\\overline A\\cup\\overline B$$

若 $A_1,\\dots,A_n$ 两两互不相容，且 $A_1\\cup\\cdots\\cup A_n=\\Omega$，就称它们构成一个**完备事件组**（样本空间的一个划分）。$A$ 与 $\\overline A$ 就是最简单的完备事件组。`,
          callout: { tone: 'warn', text: '对立一定互斥，互斥不一定对立：互斥只要求 $AB=\\varnothing$，对立还要求 $A\\cup B=\\Omega$。' },
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-ops',
          title: '小测 · 翻译事件',
          question: '设 $A,B,C$ 是三个事件，"$A,B,C$ 中**至少有一个不发生**"可表示为',
          options: [
            '$\\overline{A}\\,\\overline{B}\\,\\overline{C}$',
            '$\\overline{A\\cup B\\cup C}$',
            '$\\overline{ABC}$',
            '$A\\cup B\\cup C$',
          ],
          answer: 2,
          explanation: '"至少一个不发生"$=\\overline A\\cup\\overline B\\cup\\overline C$，由德摩根律等于 $\\overline{ABC}$，即"三个不全发生"。选项 A、B 相等，表示"三个都不发生"；D 是"至少一个发生"。',
        },
        {
          kind: 'explain',
          id: 'props',
          title: '概率的定义与基本性质',
          body: `概率 $P$ 是给每个事件配一个数，满足三条公理：

1. 非负性：$P(A)\\ge0$；
2. 规范性：$P(\\Omega)=1$；
3. 可列可加性：$A_1,A_2,\\dots$ 两两互不相容时，$P\\left(\\bigcup A_i\\right)=\\sum P(A_i)$。

由此推出常用性质：

- $P(\\varnothing)=0$；有限个两两互斥事件，概率也可加；
- $P(\\overline A)=1-P(A)$；
- **减法公式**：$P(A-B)=P(A)-P(AB)$；若 $B\\subset A$，则 $P(A-B)=P(A)-P(B)$，且 $P(B)\\le P(A)$；
- **加法公式**：$P(A\\cup B)=P(A)+P(B)-P(AB)$；
- 三个事件：$P(A\\cup B\\cup C)=P(A)+P(B)+P(C)-P(AB)-P(AC)-P(BC)+P(ABC)$。`,
          callout: { tone: 'warn', text: '$P(A)=0$ 推不出 $A=\\varnothing$，$P(A)=1$ 也推不出 $A=\\Omega$（连续型随机变量取某个值的概率就是 $0$）。' },
        },
        {
          kind: 'example',
          id: 'ex-add',
          title: '例题 · 三事件加法公式',
          problem: '设 $P(A)=P(B)=P(C)=\\dfrac14$，$P(AB)=0$，$P(AC)=P(BC)=\\dfrac16$，求 $A,B,C$ 至少有一个发生的概率。',
          steps: [
            '关键是 $P(ABC)$：因为 $ABC\\subset AB$，所以 $0\\le P(ABC)\\le P(AB)=0$，得 $P(ABC)=0$。',
            '代入三事件加法公式：$P(A\\cup B\\cup C)=\\dfrac34-0-\\dfrac16-\\dfrac16+0$。',
            '$=\\dfrac34-\\dfrac13=\\dfrac{5}{12}$。',
          ],
          answer: '$P(A\\cup B\\cup C)=\\dfrac{5}{12}$。记住"$P(AB)=0\\Rightarrow P(ABC)=0$"，这是常见的隐藏条件。',
        },
        {
          kind: 'explain',
          id: 'classic',
          title: '古典概型与几何概型',
          body: `**古典概型**：样本点有限个，且每个等可能。

$$P(A)=\\frac{A\\text{ 包含的样本点数}}{\\Omega\\text{ 的样本点总数}}$$

计数靠排列组合：不放回、不计顺序用 $C_n^k$；计顺序用 $A_n^k$；放回抽取每次都有 $n$ 种。分子分母必须用**同一种**计数方式。

**几何概型**：样本点充满一个有界区域 $\\Omega$（线段、平面区域等），落在任何子区域的可能性与该子区域的度量（长度、面积、体积）成正比。

$$P(A)=\\frac{A\\text{ 的度量}}{\\Omega\\text{ 的度量}}$$

做几何概型题的步骤：设变量 → 写出 $\\Omega$ 的区域 → 写出事件 $A$ 对应的不等式 → 画图求面积。`,
        },
        {
          kind: 'example',
          id: 'ex-classic',
          title: '例题 · 古典概型',
          problem: '10 件产品中有 3 件次品。从中任取 4 件，求恰好有 1 件次品的概率。',
          steps: [
            '一次取 4 件，不计顺序，样本点总数 $C_{10}^4=210$。',
            '恰 1 件次品：从 3 件次品中取 1 件，从 7 件正品中取 3 件，有 $C_3^1C_7^3=3\\times35=105$ 种。',
            '$P=\\dfrac{105}{210}=\\dfrac12$。',
          ],
          answer: '所求概率为 $\\dfrac12$。这类"超几何"计数在下一章会变成超几何分布。',
        },
        {
          kind: 'example',
          id: 'ex-geo',
          title: '例题 · 几何概型（会面问题）',
          problem: '甲、乙约定 7 点到 8 点之间在某处见面，各自到达时刻在这一小时内等可能且互不影响，先到者等 20 分钟，过时即走。求两人能见面的概率。',
          steps: [
            '设两人到达时刻分别是 7 点后 $x,y$ 分钟，$\\Omega=\\{(x,y):0\\le x\\le60,\\ 0\\le y\\le60\\}$，面积 $3600$。',
            '能见面 $\\iff |x-y|\\le20$，它是正方形去掉两个直角边为 $40$ 的等腰直角三角形。',
            '两个三角形面积共 $2\\times\\dfrac12\\times40^2=1600$，所以事件面积 $3600-1600=2000$。',
            '$P=\\dfrac{2000}{3600}=\\dfrac59$。',
          ],
          answer: '能见面的概率为 $\\dfrac59$。',
        },
        {
          kind: 'quiz',
          mode: 'fill',
          id: 'q-prop',
          title: '小测 · 用性质算',
          question: '已知 $P(A)=0.5$，$P(B)=0.4$，$P(A-B)=0.3$，求 $P(\\overline A\\,\\overline B)$。',
          accept: ['0.3', '.3', '3/10'],
          placeholder: '小数或分数',
          explanation: '$P(AB)=P(A)-P(A-B)=0.2$，$P(A\\cup B)=0.5+0.4-0.2=0.7$。由德摩根律 $\\overline A\\,\\overline B=\\overline{A\\cup B}$，所以 $P(\\overline A\\,\\overline B)=1-0.7=0.3$。',
        },
        {
          kind: 'summary',
          id: 'sum',
          title: '本课小结',
          points: [
            '概率论只考数一、数三。事件就是样本空间的子集，关系与运算按集合来，德摩根律最常用。',
            '对立一定互斥，互斥不一定对立；两两互斥且并为 $\\Omega$ 的一组事件叫完备事件组。',
            '常用性质：$P(\\overline A)=1-P(A)$，$P(A-B)=P(A)-P(AB)$，$P(A\\cup B)=P(A)+P(B)-P(AB)$；三事件加法公式要会用。',
            '古典概型数样本点，分子分母计数方式一致；几何概型比长度或面积，先画区域。',
          ],
        },
      ],
    },

    // ─────────────────────────────────────────────── 第 2 课
    {
      id: 'event-conditional',
      title: '条件概率与全概率、贝叶斯公式',
      minutes: 16,
      goal: '理解条件概率，熟练使用乘法公式、全概率公式和贝叶斯公式。',
      syllabus: ['pr.1.3'],
      examLink: {
        domain: 'math',
        subject: '概率论与数理统计',
        chapterAny: ['条件概率', '全概率', '概率加法、减法、乘法'],
        quizKeyword: '条件概率',
      },
      steps: [
        {
          kind: 'explain',
          id: 'def',
          title: '条件概率：已知 $B$ 发生之后',
          body: `设 $P(B)>0$，在 $B$ 已经发生的条件下 $A$ 发生的概率定义为

$$P(A\\mid B)=\\frac{P(AB)}{P(B)}$$

直观上，"已知 $B$ 发生"把样本空间缩小成了 $B$，再看 $A$ 在 $B$ 里占多少。

固定 $B$ 后，$P(\\cdot\\mid B)$ 本身也是一个概率，所以上一课的性质全部照用，例如

$$P(\\overline A\\mid B)=1-P(A\\mid B),\\quad P(A_1\\cup A_2\\mid B)=P(A_1\\mid B)+P(A_2\\mid B)-P(A_1A_2\\mid B)$$`,
          callout: { tone: 'warn', text: '$P(A\\mid B)$ 与 $P(AB)$ 不同：前者分母是 $P(B)$，后者分母是整个 $\\Omega$。题目里"已知……的条件下""在……中"一般是条件概率。' },
        },
        {
          kind: 'explain',
          id: 'mult',
          title: '乘法公式',
          body: `把定义倒过来就是**乘法公式**：

$$P(AB)=P(A)P(B\\mid A)\\quad(P(A)>0)$$

推广到多个事件（要求 $P(A_1A_2\\cdots A_{n-1})>0$）：

$$P(A_1A_2\\cdots A_n)=P(A_1)P(A_2\\mid A_1)P(A_3\\mid A_1A_2)\\cdots P(A_n\\mid A_1\\cdots A_{n-1})$$

适合"一步一步发生"的过程，比如不放回地依次抽取。`,
        },
        {
          kind: 'example',
          id: 'ex-draw',
          title: '例题 · 抽签与顺序无关',
          problem: '10 张签中有 3 张"中"签，甲先乙后各不放回地抽 1 张。求 (1) 两人都抽中的概率；(2) 乙抽中的概率。',
          steps: [
            '记 $A$ = 甲抽中，$B$ = 乙抽中。(1) 乘法公式：$P(AB)=P(A)P(B\\mid A)=\\dfrac{3}{10}\\cdot\\dfrac29=\\dfrac1{15}$。',
            '(2) 乙抽中有两种情形：甲中乙也中，或甲没中乙中。$A,\\overline A$ 构成完备事件组。',
            '$P(B)=P(A)P(B\\mid A)+P(\\overline A)P(B\\mid\\overline A)=\\dfrac3{10}\\cdot\\dfrac29+\\dfrac7{10}\\cdot\\dfrac39$。',
            '$=\\dfrac{6}{90}+\\dfrac{21}{90}=\\dfrac{27}{90}=\\dfrac{3}{10}$。',
          ],
          answer: '(1) $\\dfrac1{15}$；(2) $\\dfrac3{10}$，与甲抽中的概率一样——不放回抽签，中签概率与先后顺序无关。',
        },
        {
          kind: 'explain',
          id: 'total',
          title: '全概率公式与贝叶斯公式',
          body: `设 $A_1,\\dots,A_n$ 是完备事件组，且 $P(A_i)>0$。

**全概率公式**（由因求果）：

$$P(B)=\\sum_{i=1}^n P(A_i)P(B\\mid A_i)$$

把 $B$ 按"它是在哪种原因 $A_i$ 下发生的"拆成互斥的几块分别算。

**贝叶斯公式**（执果索因）：已知 $B$ 发生了，问是原因 $A_j$ 造成的概率

$$P(A_j\\mid B)=\\frac{P(A_j)P(B\\mid A_j)}{\\sum_{i=1}^n P(A_i)P(B\\mid A_i)}$$

分母就是全概率公式算出的 $P(B)$，分子是其中第 $j$ 项。`,
          callout: { tone: 'tip', text: '识别信号：试验分两个阶段，第一阶段的结果（原因）未知、各有概率 → 全概率；已知第二阶段结果，反问第一阶段 → 贝叶斯。' },
        },
        {
          kind: 'example',
          id: 'ex-factory',
          title: '例题 · 三个车间',
          problem: '某产品由甲、乙、丙三个车间生产，产量分别占 $50\\%,30\\%,20\\%$，次品率分别为 $1\\%,2\\%,3\\%$。(1) 任取一件，求它是次品的概率；(2) 已知取到次品，求它来自甲车间的概率。',
          steps: [
            '记 $A_1,A_2,A_3$ 为产品来自甲、乙、丙，$B$ 为次品。$A_1,A_2,A_3$ 是完备事件组。',
            '(1) 全概率：$P(B)=0.5\\times0.01+0.3\\times0.02+0.2\\times0.03=0.005+0.006+0.006=0.017$。',
            '(2) 贝叶斯：$P(A_1\\mid B)=\\dfrac{0.005}{0.017}=\\dfrac{5}{17}$。',
          ],
          answer: '(1) $0.017$；(2) $\\dfrac5{17}\\approx0.294$。甲产量最大，但次品率最低，所以次品来自甲的概率并不到一半。',
        },
        {
          kind: 'example',
          id: 'ex-test',
          title: '例题 · 检测阳性一定患病吗',
          problem: '某病发病率为 $0.5\\%$。检测时患者呈阳性的概率为 $95\\%$，未患病者误呈阳性的概率为 $1\\%$。某人检测为阳性，求他确实患病的概率。',
          steps: [
            '$A$ = 患病，$B$ = 阳性。$P(A)=0.005$，$P(B\\mid A)=0.95$，$P(B\\mid\\overline A)=0.01$。',
            '$P(B)=0.005\\times0.95+0.995\\times0.01=0.00475+0.00995=0.0147$。',
            '$P(A\\mid B)=\\dfrac{0.00475}{0.0147}=\\dfrac{95}{294}\\approx0.323$。',
          ],
          answer: '只有约 $32.3\\%$。发病率很低时，健康人里的少量误报在数量上压过了真阳性，这正是贝叶斯公式的典型结论。',
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-cond-prop',
          title: '小测 · 条件概率的性质',
          question: '设 $0<P(B)<1$，下列等式**一定成立**的是',
          options: [
            '$P(A\\mid B)+P(A\\mid\\overline B)=1$',
            '$P(A\\mid B)+P(\\overline A\\mid B)=1$',
            '$P(A\\mid B)=P(B\\mid A)$',
            '$P(A\\mid B)\\ge P(A)$',
          ],
          answer: 1,
          explanation: '固定条件 $B$ 后 $P(\\cdot\\mid B)$ 是概率，所以 $P(\\overline A\\mid B)=1-P(A\\mid B)$。A 把条件换了，不成立；C 只在 $P(A)=P(B)$ 时成立；D 也不一定，例如 $AB=\\varnothing$ 而 $P(A)>0$ 时 $P(A\\mid B)=0<P(A)$。',
        },
        {
          kind: 'quiz',
          mode: 'fill',
          id: 'q-cond',
          title: '小测 · 反过来求条件概率',
          question: '已知 $P(A)=0.6$，$P(B)=0.5$，$P(A\\mid B)=0.8$，求 $P(B\\mid A)$。',
          accept: ['2/3', '0.667', '0.6667', '\\frac{2}{3}'],
          placeholder: '分数',
          explanation: '$P(AB)=P(B)P(A\\mid B)=0.5\\times0.8=0.4$，所以 $P(B\\mid A)=\\dfrac{0.4}{0.6}=\\dfrac23$。',
        },
        {
          kind: 'summary',
          id: 'sum',
          title: '本课小结',
          points: [
            '$P(A\\mid B)=\\dfrac{P(AB)}{P(B)}$；固定条件后它仍是概率，各条性质照用。',
            '乘法公式 $P(AB)=P(A)P(B\\mid A)$，适合按步骤依次发生的过程；不放回抽签中签率与顺序无关。',
            '全概率公式：按完备事件组拆分，由因求果；贝叶斯公式：已知结果反推原因，分母就是全概率。',
            '解题先设事件、找完备事件组，再把题目给的数分别对上 $P(A_i)$ 和 $P(B\\mid A_i)$。',
          ],
        },
      ],
    },

    // ─────────────────────────────────────────────── 第 3 课
    {
      id: 'event-independence',
      title: '事件的独立性与独立重复试验',
      minutes: 16,
      goal: '掌握两事件、多事件独立的定义与判定，分清独立与互斥，会算独立重复试验的概率。',
      syllabus: ['pr.1.4'],
      examLink: {
        domain: 'math',
        subject: '概率论与数理统计',
        chapterAny: ['独立重复', '事件独立性', '独立性与条件概率'],
        quizKeyword: '独立',
      },
      steps: [
        {
          kind: 'explain',
          id: 'def',
          title: '两个事件独立',
          body: `若

$$P(AB)=P(A)P(B)$$

就称事件 $A$ 与 $B$ **相互独立**。当 $P(A)>0$ 时，它等价于 $P(B\\mid A)=P(B)$：$A$ 发生与否不影响 $B$ 的概率。

几条常用结论：

- $A,B$ 独立 $\\iff$ $A,\\overline B$ 独立 $\\iff$ $\\overline A,B$ 独立 $\\iff$ $\\overline A,\\overline B$ 独立；
- 概率为 $0$ 或 $1$ 的事件与任何事件都独立；
- 当 $0<P(B)<1$ 时，$A,B$ 独立 $\\iff P(A\\mid B)=P(A\\mid\\overline B)$。`,
        },
        {
          kind: 'explain',
          id: 'vs',
          title: '独立 ≠ 互斥；两两独立 ≠ 相互独立',
          body: `**独立与互斥是两回事。** 互斥是 $AB=\\varnothing$，是事件本身的关系；独立是概率等式。若 $P(A)>0,P(B)>0$：

- 互斥 $\\Rightarrow P(AB)=0\\ne P(A)P(B)$，所以**一定不独立**；
- 独立 $\\Rightarrow P(AB)=P(A)P(B)>0$，所以**一定不互斥**。

**三个事件** $A,B,C$ 相互独立要求四个等式同时成立：

$$P(AB)=P(A)P(B),\\ P(AC)=P(A)P(C),\\ P(BC)=P(B)P(C),\\ P(ABC)=P(A)P(B)P(C)$$

只有前三个叫**两两独立**，它推不出相互独立。例如一个四面体三面分别涂红、黄、蓝，第四面三色都涂，掷一次看底面，$A,B,C$ 分别为"有红、有黄、有蓝"：每个概率 $\\dfrac12$，两两之积 $\\dfrac14$ 都成立，但 $P(ABC)=\\dfrac14\\ne\\dfrac18$。`,
          callout: { tone: 'tip', text: '相互独立的事件，任取其中若干个换成对立事件后仍相互独立；分成不相交的几组，各组运算得到的事件也相互独立。' },
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-mutex',
          title: '小测 · 互斥与独立',
          question: '设 $P(A)>0$，$P(B)>0$。下列说法**正确**的是',
          options: [
            '若 $A,B$ 互不相容，则 $A,B$ 相互独立',
            '若 $A,B$ 相互独立，则 $A,B$ 互不相容',
            '若 $A,B$ 相互独立，则 $A,B$ 一定不是互不相容的',
            '$A,B$ 是否独立与是否互斥无关，四种组合都可能出现',
          ],
          answer: 2,
          explanation: '两个概率都为正时，独立推出 $P(AB)=P(A)P(B)>0$，所以 $AB\\ne\\varnothing$，不互斥。反之互斥则不独立。所以"既独立又互斥"在这个前提下不可能出现，D 错。',
        },
        {
          kind: 'example',
          id: 'ex-indep',
          title: '例题 · 用独立性拆概率',
          problem: '设 $A,B$ 相互独立，$P(B)=0.4$，$P(A-B)=0.3$，求 $P(B-A)$。',
          steps: [
            '$A,B$ 独立，则 $A,\\overline B$ 也独立：$P(A-B)=P(A\\overline B)=P(A)\\,(1-P(B))=0.6P(A)$。',
            '由 $0.6P(A)=0.3$ 得 $P(A)=0.5$。',
            '同理 $P(B-A)=P(B)\\,(1-P(A))=0.4\\times0.5=0.2$。',
          ],
          answer: '$P(B-A)=0.2$。',
        },
        {
          kind: 'explain',
          id: 'bern',
          title: '独立重复试验',
          body: `把同一个试验在相同条件下重复 $n$ 次，各次结果互不影响，就是 **$n$ 次独立重复试验**。如果每次只关心事件 $A$ 发生与否，$P(A)=p$，就叫 **$n$ 重伯努利试验**。

- $n$ 次中 $A$ **恰好发生 $k$ 次**：$C_n^k\\,p^k(1-p)^{n-k}$，$k=0,1,\\dots,n$；
- **至少发生一次**：$1-(1-p)^n$；
- 一直试下去，$A$ **第 $k$ 次试验时首次发生**：$(1-p)^{k-1}p$。

第一条：选出哪 $k$ 次成功有 $C_n^k$ 种，每种安排的概率都是 $p^k(1-p)^{n-k}$（独立性让概率直接相乘）。`,
          callout: { tone: 'tip', text: '"至少一次"先算对立事件"一次都没有"，几乎总是更省事。' },
        },
        {
          kind: 'example',
          id: 'ex-shoot',
          title: '例题 · 射击',
          problem: '某人每次射击命中率为 $0.6$，独立射击 4 次。求 (1) 恰好命中 2 次的概率；(2) 至少命中 1 次的概率。',
          steps: [
            '这是 $n=4,\\ p=0.6$ 的伯努利试验。',
            '(1) $C_4^2\\times0.6^2\\times0.4^2=6\\times0.36\\times0.16=0.3456$。',
            '(2) 一次都没中的概率 $0.4^4=0.0256$，所以至少命中一次为 $1-0.0256=0.9744$。',
          ],
          answer: '(1) $0.3456$；(2) $0.9744$。',
        },
        {
          kind: 'example',
          id: 'ex-circuit',
          title: '例题 · 系统可靠性',
          problem: '元件 1、2 串联后再与元件 3 并联组成系统，三个元件独立工作，正常工作的概率都是 $0.9$。求系统正常工作的概率。',
          steps: [
            '记 $A_i$ = 元件 $i$ 正常。串联支路正常 $=A_1A_2$，概率 $0.9\\times0.9=0.81$。',
            '系统正常 $=A_1A_2\\cup A_3$。两部分独立，用"至少一个"的思路：$1-P(\\overline{A_1A_2})P(\\overline{A_3})$。',
            '$=1-(1-0.81)(1-0.9)=1-0.19\\times0.1=0.981$。',
          ],
          answer: '系统正常工作的概率为 $0.981$。串联相乘，并联用 $1-$"全坏"。',
        },
        {
          kind: 'quiz',
          mode: 'fill',
          id: 'q-bern',
          title: '小测 · 恰好 2 次',
          question: '每次试验成功的概率为 $\\dfrac13$，独立重复 3 次，恰好成功 2 次的概率是多少？',
          accept: ['2/9', '\\frac{2}{9}', '0.222'],
          placeholder: '分数',
          explanation: '$C_3^2\\left(\\dfrac13\\right)^2\\cdot\\dfrac23=3\\times\\dfrac19\\times\\dfrac23=\\dfrac29$。',
        },
        {
          kind: 'summary',
          id: 'sum',
          title: '本课小结',
          points: [
            '独立：$P(AB)=P(A)P(B)$；把其中任意事件换成对立事件，仍独立；概率为 $0$ 或 $1$ 的事件与任何事件独立。',
            '两个概率都为正时，独立与互斥不能同时成立。',
            '三事件相互独立要 4 个等式；只满足前 3 个是两两独立，不能推出相互独立。',
            '伯努利试验：恰好 $k$ 次 $C_n^kp^k(1-p)^{n-k}$，至少一次 $1-(1-p)^n$，第 $k$ 次首次成功 $(1-p)^{k-1}p$。',
          ],
        },
      ],
    },
  ],
}
