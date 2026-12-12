import type { Chapter } from './schema'

/**
 * 高等数学 · 无穷级数（数一、数三）（6 课时）
 * 对应数学大纲「无穷级数」全部 6 个考点（ca.7.1 ~ ca.7.6）；其中傅里叶级数（ca.7.6）只考数一，
 * 其余考点数一、数三都考（数二不考本章）。不讲大纲外内容。
 * 内容为本项目自行编写，不摘录任何教材或辅导书原文；所有求和、极限、展开式与傅里叶系数均已用 sympy 复核。
 */

export const CALC_SERIES_CHAPTER: Chapter = {
  id: 'series',
  title: '无穷级数（数一、数三）',
  status: 'ready',
  lessons: [
    // ─────────────────────────────────────────────── 第 1 课
    {
      id: 'series-concept',
      title: '常数项级数：概念、性质与两个基准级数',
      minutes: 14,
      goal: '理解级数收敛的定义，掌握级数的基本性质和收敛的必要条件，记牢几何级数与 $p$ 级数的敛散性。',
      syllabus: ['ca.7.1'],
      examLink: {
        domain: 'math',
        subject: '高等数学',
        chapterAny: ['级数基本性质', '常数项级数收敛', '数项级数求和', '数列极限与级数收敛', '常数项级数敛散性'],
        quizKeyword: '级数',
      },
      steps: [
        {
          kind: 'explain',
          id: 'def',
          title: '无穷个数相加，看部分和',
          body: `> 本章（无穷级数）**数一、数三**考，数二不考；最后一课傅里叶级数只考数一。

给定数列 $u_1,u_2,\\cdots$，把它们依次相加的式子

$$\\sum_{n=1}^{\\infty} u_n = u_1 + u_2 + \\cdots + u_n + \\cdots$$

叫**常数项级数**，$u_n$ 叫**通项**。无穷多个数没法直接加，所以看前 $n$ 项的和——**部分和**

$$S_n = u_1 + u_2 + \\cdots + u_n$$

- 若 $\\lim\\limits_{n\\to\\infty} S_n = S$ 存在，称级数**收敛**，$S$ 叫级数的**和**；
- 若这个极限不存在，称级数**发散**。

收敛时 $r_n = S - S_n$ 叫**余项**，$r_n \\to 0$。`,
          callout: { tone: 'tip', text: '级数的敛散性就是部分和数列 $\\{S_n\\}$ 的敛散性——这是本章所有判别法的出发点。' },
        },
        {
          kind: 'explain',
          id: 'props',
          title: '基本性质与收敛的必要条件',
          body: `1. **线性**：$\\sum u_n$、$\\sum v_n$ 都收敛，则 $\\sum (\\alpha u_n + \\beta v_n)$ 收敛，和为 $\\alpha\\sum u_n + \\beta\\sum v_n$；常数 $k\\ne 0$ 乘上去不改变敛散性。
2. **改动有限项**：去掉、添上或改变有限项，不改变敛散性（收敛时和可能变）。
3. **加括号**：收敛级数任意加括号后仍收敛，且和不变。
4. **必要条件**：$\\sum u_n$ 收敛 $\\Rightarrow \\lim\\limits_{n\\to\\infty} u_n = 0$。

第 4 条反过来用最多：**通项不趋于 $0$，级数一定发散**。`,
          callout: {
            tone: 'warn',
            text: '两个反方向都不成立：$u_n\\to 0$ 不能推出收敛（如 $\\sum \\frac1n$）；加括号后收敛也不能推出原级数收敛（如 $1-1+1-1+\\cdots$，两两加括号得 $0$，但原级数发散）。另外：收敛 + 发散 = 发散，而发散 + 发散不一定发散。',
          },
        },
        {
          kind: 'explain',
          id: 'benchmarks',
          title: '两个基准级数（必背）',
          body: `**几何级数**（等比级数），$a\\ne 0$：

$$\\sum_{n=0}^{\\infty} a q^n = a + aq + aq^2 + \\cdots \\begin{cases} = \\dfrac{a}{1-q}, & |q|<1 \\\\ \\text{发散}, & |q|\\ge 1 \\end{cases}$$

记法：和 $=\\dfrac{\\text{首项}}{1-\\text{公比}}$。

**$p$ 级数**：

$$\\sum_{n=1}^{\\infty} \\frac{1}{n^p} \\begin{cases} \\text{收敛}, & p>1 \\\\ \\text{发散}, & p\\le 1 \\end{cases}$$

$p=1$ 就是**调和级数** $\\sum \\frac1n$：通项趋于 $0$，却发散。

后面的比较判别法，几乎都是拿待判级数和这两个级数比。`,
        },
        {
          kind: 'example',
          id: 'ex-telescope',
          title: '例题 · 用定义求和（裂项）',
          problem: '判断 $\\displaystyle\\sum_{n=1}^{\\infty} \\frac{1}{n(n+1)}$ 的敛散性，收敛时求和。',
          steps: [
            '裂项：$\\dfrac{1}{n(n+1)} = \\dfrac{1}{n} - \\dfrac{1}{n+1}$。',
            '部分和中间项两两抵消：$S_n = \\left(1-\\dfrac12\\right) + \\left(\\dfrac12-\\dfrac13\\right) + \\cdots + \\left(\\dfrac1n - \\dfrac{1}{n+1}\\right) = 1 - \\dfrac{1}{n+1}$。',
            '$\\lim\\limits_{n\\to\\infty} S_n = 1$，所以级数收敛。',
          ],
          answer: '收敛，和为 $1$。',
        },
        {
          kind: 'example',
          id: 'ex-geometric',
          title: '例题 · 拆成两个几何级数',
          problem: '求 $\\displaystyle\\sum_{n=1}^{\\infty} \\frac{2^n + 3^n}{6^n}$。',
          steps: [
            '拆开：$\\dfrac{2^n+3^n}{6^n} = \\left(\\dfrac13\\right)^n + \\left(\\dfrac12\\right)^n$，两个都是公比绝对值小于 $1$ 的几何级数，都收敛，可以按线性性质分开求。',
            '$\\displaystyle\\sum_{n=1}^{\\infty}\\left(\\frac13\\right)^n = \\frac{1/3}{1-1/3} = \\frac12$（注意从 $n=1$ 开始，首项是 $\\frac13$）。',
            '$\\displaystyle\\sum_{n=1}^{\\infty}\\left(\\frac12\\right)^n = \\frac{1/2}{1-1/2} = 1$。',
          ],
          answer: '和为 $\\dfrac12 + 1 = \\dfrac32$。',
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-props',
          title: '小测 · 哪句话对',
          question: '下列说法正确的是',
          options: [
            '若 $\\lim\\limits_{n\\to\\infty} u_n = 0$，则 $\\sum u_n$ 收敛',
            '若 $\\sum u_n$ 收敛，则对它任意加括号后的级数也收敛',
            '若 $\\sum u_n$ 加括号后收敛，则 $\\sum u_n$ 收敛',
            '若 $\\sum u_n$、$\\sum v_n$ 都发散，则 $\\sum (u_n+v_n)$ 发散',
          ],
          answer: 1,
          explanation: 'A：调和级数是反例。C：$1-1+1-1+\\cdots$ 是反例。D：取 $u_n = 1$、$v_n=-1$，和级数每项为 $0$，收敛。只有 B 是性质本身。',
        },
        {
          kind: 'quiz',
          mode: 'fill',
          id: 'q-geo',
          title: '小测 · 几何级数求和',
          question: '$\\displaystyle\\sum_{n=0}^{\\infty}\\left(-\\frac12\\right)^n = $ ____',
          accept: ['2/3', '\\frac{2}{3}', '\\dfrac{2}{3}', '\\frac23'],
          placeholder: '如 2/3',
          explanation: '首项 $1$，公比 $q=-\\frac12$，$|q|<1$，和 $=\\dfrac{1}{1-(-1/2)} = \\dfrac{2}{3}$。',
        },
        {
          kind: 'summary',
          id: 'sum',
          title: '小结',
          points: [
            '级数收敛 $\\Leftrightarrow$ 部分和数列 $\\{S_n\\}$ 收敛；能裂项或拆成几何级数的，直接求 $S_n$ 的极限。',
            '收敛的必要条件 $u_n\\to 0$：通项不趋于 $0$ 立即判发散，但 $u_n\\to 0$ 推不出收敛。',
            '改有限项不改敛散性；收敛级数可以任意加括号，反之不行。',
            '几何级数 $|q|<1$ 收敛、和为 $\\dfrac{\\text{首项}}{1-q}$；$p$ 级数 $p>1$ 收敛、$p\\le 1$ 发散。',
          ],
        },
      ],
    },
    // ─────────────────────────────────────────────── 第 2 课
    {
      id: 'series-positive',
      title: '正项级数的审敛法',
      minutes: 16,
      goal: '会用比较判别法（含极限形式）、比值判别法、根值判别法判断正项级数的敛散性，知道各方法何时失效。',
      syllabus: ['ca.7.2'],
      examLink: {
        domain: 'math',
        subject: '高等数学',
        chapterAny: ['正项级数', '常数项级数敛散性', '级数基本性质'],
        quizKeyword: '正项级数',
      },
      steps: [
        {
          kind: 'explain',
          id: 'bounded',
          title: '正项级数：只看部分和有没有上界',
          body: `每一项 $u_n \\ge 0$ 的级数叫**正项级数**。它的部分和 $S_n$ 单调不减，由单调有界准则：

$$\\sum u_n \\text{ 收敛} \\iff \\{S_n\\} \\text{ 有上界}$$

所以正项级数只有两种结局：收敛，或者 $S_n \\to +\\infty$。下面所有判别法都只对**正项级数**适用。`,
          callout: { tone: 'warn', text: '用比较、比值、根值判别法之前，先确认是正项级数；一般级数要先取绝对值（下一课）。' },
        },
        {
          kind: 'explain',
          id: 'compare',
          title: '比较判别法与它的极限形式',
          body: `**比较判别法**：设 $0\\le u_n \\le v_n$（从某项起即可），则

- 大的 $\\sum v_n$ 收敛 $\\Rightarrow$ 小的 $\\sum u_n$ 收敛；
- 小的 $\\sum u_n$ 发散 $\\Rightarrow$ 大的 $\\sum v_n$ 发散。

**极限形式**（更好用）：$u_n\\ge 0$，$v_n>0$，$\\lim\\limits_{n\\to\\infty}\\dfrac{u_n}{v_n} = l$。

- $0<l<+\\infty$：两者**同敛散**；
- $l=0$：$\\sum v_n$ 收敛 $\\Rightarrow \\sum u_n$ 收敛；
- $l=+\\infty$：$\\sum v_n$ 发散 $\\Rightarrow \\sum u_n$ 发散。

实际用法：把通项化成**等价无穷小** $\\dfrac{C}{n^p}$，再和 $p$ 级数比。`,
          callout: {
            tone: 'tip',
            text: '数一大纲还要求会用**积分判别法**：$f(x)$ 在 $[1,+\\infty)$ 上非负、单调减，则 $\\sum f(n)$ 与 $\\int_1^{+\\infty} f(x)\\,\\mathrm{d}x$ 同敛散。',
          },
        },
        {
          kind: 'explain',
          id: 'ratio-root',
          title: '比值判别法与根值判别法',
          body: `设 $u_n>0$。

**比值判别法**：$\\displaystyle\\lim_{n\\to\\infty}\\frac{u_{n+1}}{u_n} = \\rho$。

**根值判别法**：$\\displaystyle\\lim_{n\\to\\infty}\\sqrt[n]{u_n} = \\rho$。

两者结论相同：

| $\\rho$ | 结论 |
| --- | --- |
| $\\rho<1$ | 收敛 |
| $\\rho>1$（含 $+\\infty$） | 发散 |
| $\\rho=1$ | **判别法失效**，换方法 |

经验：通项里有 $n!$、$a^n$ 用比值法；通项是“某式的 $n$ 次方”用根值法；只有 $n$ 的幂和对数、三角等用比较法。`,
          callout: { tone: 'warn', text: '$\\rho = 1$ 什么都说明不了：$\\sum\\frac1n$ 与 $\\sum\\frac{1}{n^2}$ 的比值极限都是 $1$，一个发散一个收敛。' },
        },
        {
          kind: 'example',
          id: 'ex-compare',
          title: '例题 · 等价无穷小 + 比较',
          problem: '判断 $\\displaystyle\\sum_{n=1}^{\\infty}\\left(1-\\cos\\frac1n\\right)$ 与 $\\displaystyle\\sum_{n=1}^{\\infty}\\ln\\left(1+\\frac1n\\right)$ 的敛散性。',
          steps: [
            '两者都是正项级数（$0<\\frac1n\\le 1$ 时 $\\cos\\frac1n<1$；$\\ln(1+\\frac1n)>0$）。',
            '$n\\to\\infty$ 时 $1-\\cos\\dfrac1n \\sim \\dfrac{1}{2n^2}$，即 $\\lim \\dfrac{1-\\cos(1/n)}{1/n^2} = \\dfrac12$，与 $\\sum\\dfrac1{n^2}$（$p=2>1$）同敛散 → 收敛。',
            '$\\ln\\left(1+\\dfrac1n\\right) \\sim \\dfrac1n$，与调和级数同敛散 → 发散。',
          ],
          answer: '第一个收敛，第二个发散。',
        },
        {
          kind: 'example',
          id: 'ex-ratio',
          title: '例题 · 比值法与根值法',
          problem: '判断 $\\displaystyle\\sum_{n=1}^{\\infty}\\frac{n!}{n^n}$ 和 $\\displaystyle\\sum_{n=1}^{\\infty}\\left(\\frac{n}{2n+1}\\right)^n$ 的敛散性。',
          steps: [
            '第一个有 $n!$，用比值法：$\\dfrac{u_{n+1}}{u_n} = \\dfrac{(n+1)!}{(n+1)^{n+1}}\\cdot\\dfrac{n^n}{n!} = \\left(\\dfrac{n}{n+1}\\right)^n$。',
            '$\\left(\\dfrac{n}{n+1}\\right)^n = \\dfrac{1}{(1+\\frac1n)^n} \\to \\dfrac1e < 1$，收敛。',
            '第二个是 $n$ 次方，用根值法：$\\sqrt[n]{u_n} = \\dfrac{n}{2n+1} \\to \\dfrac12 < 1$，收敛。',
          ],
          answer: '两个级数都收敛。',
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-which',
          title: '小测 · 哪个收敛',
          question: '下列级数中**收敛**的是',
          options: [
            '$\\displaystyle\\sum_{n=1}^{\\infty}\\frac{1}{\\sqrt n}$',
            '$\\displaystyle\\sum_{n=1}^{\\infty}\\frac{2^n}{n^2}$',
            '$\\displaystyle\\sum_{n=1}^{\\infty}\\frac{n^2}{2^n}$',
            '$\\displaystyle\\sum_{n=1}^{\\infty}\\frac{n}{n+1}$',
          ],
          answer: 2,
          explanation: 'A：$p=\\frac12\\le 1$，发散。B：通项 $\\to+\\infty$，发散。C：比值 $\\dfrac{(n+1)^2}{2n^2}\\to\\dfrac12<1$，收敛。D：通项 $\\to 1\\ne 0$，发散。',
        },
        {
          kind: 'quiz',
          mode: 'fill',
          id: 'q-rho',
          title: '小测 · 算出比值极限',
          question: '对 $\\displaystyle\\sum_{n=1}^{\\infty}\\frac{3^n\\, n!}{n^n}$ 用比值判别法，$\\rho = \\lim\\limits_{n\\to\\infty}\\dfrac{u_{n+1}}{u_n} = $ ____（级数因此发散）',
          accept: ['3/e', '\\frac{3}{e}', '\\dfrac{3}{e}', '3e^{-1}', '3e^-1'],
          placeholder: '如 3/e',
          explanation: '$\\dfrac{u_{n+1}}{u_n} = 3\\left(\\dfrac{n}{n+1}\\right)^n \\to \\dfrac{3}{e}$。因为 $e<3$，$\\rho>1$，级数发散。',
        },
        {
          kind: 'summary',
          id: 'sum',
          title: '小结',
          points: [
            '正项级数收敛 $\\iff$ 部分和有上界；判别法只对正项级数用。',
            '比较法极限形式：通项化成等价的 $\\dfrac{C}{n^p}$，和 $p$ 级数比。',
            '比值、根值：$\\rho<1$ 收敛，$\\rho>1$ 发散，$\\rho=1$ 失效。',
            '选法：$n!$、$a^n$ 用比值；整体 $n$ 次方用根值；幂、对数、三角用比较。数一还要会用积分判别法。',
          ],
          body: '做题顺序：先看通项是否趋于 $0$（不趋于 $0$ 直接发散），再按通项的样子挑判别法。',
        },
      ],
    },
    // ─────────────────────────────────────────────── 第 3 课
    {
      id: 'series-alternating',
      title: '交错级数，绝对收敛与条件收敛',
      minutes: 15,
      goal: '会用莱布尼茨定理判断交错级数收敛，分清绝对收敛与条件收敛，掌握任意项级数的判断步骤。',
      syllabus: ['ca.7.3'],
      examLink: {
        domain: 'math',
        subject: '高等数学',
        chapterAny: ['交错级数', '绝对收敛', '条件收敛', '常数项级数敛散性'],
        quizKeyword: '条件收敛',
      },
      steps: [
        {
          kind: 'explain',
          id: 'leibniz',
          title: '交错级数与莱布尼茨定理',
          body: `正负号逐项交替出现的级数叫**交错级数**，写成

$$\\sum_{n=1}^{\\infty}(-1)^{n-1}u_n = u_1 - u_2 + u_3 - \\cdots,\\quad u_n>0$$

**莱布尼茨定理**：若

1. $u_n \\ge u_{n+1}$（单调不增，从某项起即可），
2. $\\lim\\limits_{n\\to\\infty} u_n = 0$，

则交错级数收敛，且和 $S$ 满足 $0\\le S\\le u_1$，余项 $|r_n| \\le u_{n+1}$。`,
          callout: { tone: 'warn', text: '莱布尼茨定理是**充分条件**：不满足单调性不代表发散，要换别的办法。验证单调可以看 $u_n - u_{n+1}$ 的符号，或对 $f(x)$ 求导。' },
        },
        {
          kind: 'explain',
          id: 'abs-cond',
          title: '绝对收敛与条件收敛',
          body: `对任意项级数 $\\sum u_n$（各项符号任意），先看它的绝对值级数 $\\sum |u_n|$：

- $\\sum |u_n|$ 收敛：称 $\\sum u_n$ **绝对收敛**；
- $\\sum |u_n|$ 发散，但 $\\sum u_n$ 收敛：称**条件收敛**。

**定理**：绝对收敛的级数一定收敛。

标准例子：$\\displaystyle\\sum_{n=1}^{\\infty}\\frac{(-1)^{n-1}}{n^p}$

| $p$ 的范围 | 结论 |
| --- | --- |
| $p>1$ | 绝对收敛 |
| $0<p\\le 1$ | 条件收敛 |
| $p\\le 0$ | 发散（通项不趋于 $0$） |`,
          callout: { tone: 'tip', text: '常用组合：绝对收敛 + 绝对收敛 = 绝对收敛；绝对收敛 + 条件收敛 = 条件收敛；收敛 + 发散 = 发散。' },
        },
        {
          kind: 'explain',
          id: 'steps',
          title: '任意项级数的判断步骤',
          body: `1. **通项**：$u_n \\not\\to 0$，直接发散；
2. **取绝对值**：用正项级数的方法判断 $\\sum|u_n|$，收敛就是绝对收敛；
3. **$\\sum|u_n|$ 发散时**：是交错级数就验证莱布尼茨条件，收敛即为条件收敛；
4. 用比值法或根值法判出 $\\sum|u_n|$ **发散**（$\\rho>1$）时，$|u_n|$ 不趋于 $0$，原级数也发散。

第 4 条只对比值、根值法成立；用比较法判出 $\\sum|u_n|$ 发散，不能推出原级数发散。`,
        },
        {
          kind: 'example',
          id: 'ex-ln',
          title: '例题 · 条件收敛的判断',
          problem: '判断 $\\displaystyle\\sum_{n=1}^{\\infty}(-1)^{n}\\ln\\left(1+\\frac1n\\right)$ 是绝对收敛、条件收敛还是发散。',
          steps: [
            '取绝对值：$\\ln\\left(1+\\dfrac1n\\right)\\sim\\dfrac1n$，所以 $\\sum|u_n|$ 发散，不是绝对收敛。',
            '它是交错级数，$u_n = \\ln\\left(1+\\dfrac1n\\right)$ 随 $n$ 增大而减小（$1+\\frac1n$ 递减，$\\ln$ 单调增）。',
            '且 $u_n \\to \\ln 1 = 0$，莱布尼茨条件满足，级数收敛。',
          ],
          answer: '条件收敛。',
        },
        {
          kind: 'example',
          id: 'ex-sum',
          title: '例题 · 两个级数相加',
          problem: '判断 $\\displaystyle\\sum_{n=1}^{\\infty}\\left[\\frac{(-1)^n}{\\sqrt n} + \\frac{1}{n^2}\\right]$ 的敛散性；若收敛，指出是绝对收敛还是条件收敛。',
          steps: [
            '$\\sum\\dfrac{(-1)^n}{\\sqrt n}$：绝对值级数是 $p=\\frac12$ 的 $p$ 级数，发散；而 $\\frac{1}{\\sqrt n}$ 单调减趋于 $0$，由莱布尼茨定理收敛 → 条件收敛。',
            '$\\sum\\dfrac{1}{n^2}$：绝对收敛。',
            '条件收敛 + 绝对收敛 = 条件收敛。（若和是绝对收敛的，那么 $\\sum\\frac{(-1)^n}{\\sqrt n}$ = 和 − $\\sum\\frac1{n^2}$ 也会绝对收敛，矛盾。）',
          ],
          answer: '条件收敛。',
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-type',
          title: '小测 · 判断收敛类型',
          question: '级数 $\\displaystyle\\sum_{n=1}^{\\infty}(-1)^n\\frac{n}{n^2+1}$',
          options: ['绝对收敛', '条件收敛', '发散', '敛散性不能确定'],
          answer: 1,
          explanation: '$\\dfrac{n}{n^2+1}\\sim\\dfrac1n$，绝对值级数发散。$f(x)=\\dfrac{x}{x^2+1}$ 的导数 $\\dfrac{1-x^2}{(x^2+1)^2}\\le 0$（$x\\ge1$），单调减且趋于 $0$，由莱布尼茨定理收敛。所以条件收敛。',
        },
        {
          kind: 'quiz',
          mode: 'fill',
          id: 'q-p',
          title: '小测 · $p$ 的范围',
          question: '级数 $\\displaystyle\\sum_{n=1}^{\\infty}\\frac{(-1)^{n-1}}{n^p}$ 条件收敛，则 $p$ 的取值范围是 ____',
          accept: ['0<p≤1', '0<p<=1', '0<p\\le1', '0<p\\leq1', '(0,1]', 'p∈(0,1]'],
          placeholder: '如 0<p≤1',
          explanation: '$p>1$ 时绝对收敛；$0<p\\le 1$ 时绝对值级数发散、由莱布尼茨定理收敛，是条件收敛；$p\\le 0$ 时通项不趋于 $0$，发散。',
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-must',
          title: '小测 · 一定收敛的是',
          question: '设 $\\sum u_n$ 条件收敛，则下列级数**一定收敛**的是',
          options: [
            '$\\sum |u_n|$',
            '$\\sum u_n^2$',
            '$\\sum (u_n + u_{n+1})$',
            '$\\sum (-1)^n u_n$',
          ],
          answer: 2,
          explanation: 'C 的部分和为 $S_n + (S_{n+1} - u_1)$，极限 $2S - u_1$ 存在，一定收敛。取 $u_n = \\frac{(-1)^n}{\\sqrt n}$：A 是 $\\sum\\frac1{\\sqrt n}$，B 是 $\\sum\\frac1n$，D 是 $\\sum\\frac1{\\sqrt n}$，都发散。',
        },
        {
          kind: 'summary',
          id: 'sum',
          title: '小结',
          points: [
            '莱布尼茨定理：$u_n$ 单调不增且趋于 $0$ ⇒ 交错级数收敛，$|r_n|\\le u_{n+1}$；它只是充分条件。',
            '绝对收敛 ⇒ 收敛；$\\sum|u_n|$ 发散而 $\\sum u_n$ 收敛叫条件收敛。',
            '$\\sum\\frac{(-1)^{n-1}}{n^p}$：$p>1$ 绝对收敛，$0<p\\le1$ 条件收敛，$p\\le 0$ 发散。',
            '判断顺序：通项 → 绝对值级数 → 莱布尼茨；比值/根值法判出 $\\sum|u_n|$ 发散时原级数也发散。',
          ],
        },
      ],
    },
    // ─────────────────────────────────────────────── 第 4 课
    {
      id: 'series-power-domain',
      title: '幂级数：收敛半径、收敛区间与收敛域',
      minutes: 15,
      goal: '理解阿贝尔定理，会求幂级数的收敛半径、收敛区间，并单独检验端点得到收敛域。',
      syllabus: ['ca.7.4'],
      examLink: {
        domain: 'math',
        subject: '高等数学',
        chapterAny: ['收敛半径', '收敛域', '收敛区间'],
        quizKeyword: '收敛域',
      },
      steps: [
        {
          kind: 'explain',
          id: 'abel',
          title: '幂级数与阿贝尔定理',
          body: `形如

$$\\sum_{n=0}^{\\infty} a_n (x-x_0)^n = a_0 + a_1(x-x_0) + a_2(x-x_0)^2 + \\cdots$$

的级数叫**幂级数**，$x_0$ 是中心。使它收敛的 $x$ 的全体叫**收敛域**。

**阿贝尔定理**（以 $x_0=0$ 为例）：

- 若在 $x_1\\ne 0$ 处收敛，则在 $|x|<|x_1|$ 内处处**绝对收敛**；
- 若在 $x_2$ 处发散，则在 $|x|>|x_2|$ 处处发散。

所以收敛域一定是以中心为中点的区间：存在**收敛半径** $R$，$|x|<R$ 绝对收敛，$|x|>R$ 发散，$|x|=R$ 的两个端点要单独判断。`,
          callout: {
            tone: 'tip',
            text: '常考推论：若已知幂级数在某点**条件收敛**，这一点一定恰好在收敛区间的端点上，于是 $R$ 等于该点到中心的距离。',
          },
        },
        {
          kind: 'explain',
          id: 'radius',
          title: '求收敛半径',
          body: `**系数比值法**（不缺项时）：若 $\\displaystyle\\lim_{n\\to\\infty}\\left|\\frac{a_{n+1}}{a_n}\\right| = \\rho$，则

$$R = \\begin{cases} \\dfrac1\\rho, & 0<\\rho<+\\infty \\\\ +\\infty, & \\rho=0 \\\\ 0, & \\rho=+\\infty \\end{cases}$$

（用 $\\lim\\sqrt[n]{|a_n|}=\\rho$ 也一样。）

**缺项时**（如只有 $x^{2n}$ 或 $x^{2n+1}$）：系数比值法不能直接套，改对通项整体用比值法：$\\displaystyle\\lim\\left|\\frac{u_{n+1}(x)}{u_n(x)}\\right| < 1$，解出 $x$ 的范围。

三个名词：
- **收敛半径** $R$：一个数；
- **收敛区间**：开区间 $(x_0-R,\\,x_0+R)$；
- **收敛域**：收敛区间再加上收敛的端点。`,
          callout: { tone: 'warn', text: '“收敛区间”与“收敛域”不是一回事：前者不看端点，后者必须逐个检验两个端点（代入后变成常数项级数）。' },
        },
        {
          kind: 'example',
          id: 'ex-domain',
          title: '例题 · 求收敛域',
          problem: '求 $\\displaystyle\\sum_{n=1}^{\\infty}\\frac{x^n}{n\\cdot 3^n}$ 的收敛域。',
          steps: [
            '$a_n = \\dfrac{1}{n\\,3^n}$，$\\left|\\dfrac{a_{n+1}}{a_n}\\right| = \\dfrac{n}{3(n+1)} \\to \\dfrac13$，所以 $R=3$，收敛区间 $(-3,3)$。',
            '$x=3$：级数为 $\\sum\\dfrac1n$，发散。',
            '$x=-3$：级数为 $\\sum\\dfrac{(-1)^n}{n}$，由莱布尼茨定理收敛。',
          ],
          answer: '收敛域为 $[-3,\\,3)$。',
        },
        {
          kind: 'example',
          id: 'ex-missing',
          title: '例题 · 缺项且中心不在原点',
          problem: '求 $\\displaystyle\\sum_{n=1}^{\\infty}\\frac{(x-1)^{2n}}{n\\cdot 4^n}$ 的收敛域。',
          steps: [
            '只有偶次幂，对通项整体用比值法：$\\left|\\dfrac{u_{n+1}}{u_n}\\right| = \\dfrac{n}{n+1}\\cdot\\dfrac{(x-1)^2}{4} \\to \\dfrac{(x-1)^2}{4}$。',
            '令 $\\dfrac{(x-1)^2}{4}<1$，得 $|x-1|<2$，即 $R=2$，收敛区间 $(-1,3)$。',
            '端点 $x=-1$ 或 $x=3$：$(x-1)^{2n} = 4^n$，级数变成 $\\sum\\dfrac1n$，都发散。',
          ],
          answer: '收敛域为 $(-1,\\,3)$。',
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-abel',
          title: '小测 · 用阿贝尔定理定半径',
          question: '已知幂级数 $\\displaystyle\\sum_{n=0}^{\\infty}a_n(x+1)^n$ 在 $x=3$ 处条件收敛，则它的收敛半径 $R$ 为',
          options: ['$2$', '$3$', '$4$', '不能确定'],
          answer: 2,
          explanation: '中心是 $x_0=-1$，$x=3$ 到中心的距离是 $4$。若 $R>4$，$x=3$ 处应绝对收敛；若 $R<4$，$x=3$ 处应发散。条件收敛只能发生在端点上，所以 $R=4$。',
        },
        {
          kind: 'quiz',
          mode: 'fill',
          id: 'q-domain',
          title: '小测 · 写出收敛域',
          question: '$\\displaystyle\\sum_{n=1}^{\\infty}\\frac{(x-2)^n}{n}$ 的收敛域是 ____（用区间表示）',
          accept: ['[1,3)', '[1, 3)', 'x∈[1,3)', '1≤x<3', '1<=x<3'],
          placeholder: '如 [a,b)',
          explanation: '$R=1$，收敛区间 $(1,3)$。$x=3$ 时为 $\\sum\\frac1n$，发散；$x=1$ 时为 $\\sum\\frac{(-1)^n}{n}$，收敛。收敛域 $[1,3)$。',
        },
        {
          kind: 'summary',
          id: 'sum',
          title: '小结',
          points: [
            '阿贝尔定理：收敛域是以中心为中点的区间；某点条件收敛 ⇒ 该点在端点上，$R$ = 它到中心的距离。',
            '不缺项：$R = 1/\\lim|a_{n+1}/a_n|$；缺项：对通项整体用比值法解不等式。',
            '收敛区间是开区间；收敛域要把两个端点代入、按常数项级数逐个判断。',
            '中心不在原点时，先对 $t = x-x_0$ 求范围，再换回 $x$。',
          ],
        },
      ],
    },
    // ─────────────────────────────────────────────── 第 5 课
    {
      id: 'series-power-sum',
      title: '幂级数的和函数与函数的幂级数展开',
      minutes: 17,
      goal: '会用逐项求导、逐项积分求和函数并顺带求数项级数的和；记住常用麦克劳林展开式，会用间接法展开函数。',
      syllabus: ['ca.7.5'],
      examLink: {
        domain: 'math',
        subject: '高等数学',
        chapterAny: ['和函数', '幂级数展开', '间接幂级数', '幂级数性质', '幂级数与微分方程', '数项级数求和'],
        quizKeyword: '和函数',
      },
      steps: [
        {
          kind: 'explain',
          id: 'props',
          title: '和函数的性质',
          body: `设幂级数 $\\sum a_n x^n$ 的收敛半径 $R>0$，和函数 $S(x)$。

1. $S(x)$ 在**收敛域**上连续；
2. 在 $(-R,R)$ 内可以**逐项求导**：$S'(x) = \\sum_{n=1}^{\\infty} n a_n x^{n-1}$；
3. 在 $(-R,R)$ 内可以**逐项积分**：$\\int_0^x S(t)\\,\\mathrm{d}t = \\sum_{n=0}^{\\infty}\\dfrac{a_n}{n+1}x^{n+1}$。

逐项求导、积分后**收敛半径不变**，但端点处的敛散性可能变化，要重新检验。

求和函数的思路：通过逐项求导或积分，把通项变成几何级数之类已知和的形式，求出和之后再积分或求导回来。`,
          callout: { tone: 'tip', text: '系数里有 $n$（在分子）→ 先积分再求导；系数里有 $\\frac1n$（在分母）→ 先求导再积分。' },
        },
        {
          kind: 'explain',
          id: 'table',
          title: '常用麦克劳林展开式（必背）',
          body: `函数在 $x_0$ 处的泰勒级数 $\\displaystyle\\sum_{n=0}^{\\infty}\\frac{f^{(n)}(x_0)}{n!}(x-x_0)^n$ 收敛到 $f(x)$，当且仅当泰勒公式的余项趋于 $0$。考试中一般用**间接法**：从下面这些已知展开出发，通过代换、四则运算、逐项求导或积分得到新的展开式。

| 函数 | 展开式 | 成立范围 |
| --- | --- | --- |
| $\\dfrac{1}{1-x}$ | $\\sum\\limits_{n=0}^{\\infty} x^n$ | $(-1,1)$ |
| $\\dfrac{1}{1+x}$ | $\\sum\\limits_{n=0}^{\\infty} (-1)^n x^n$ | $(-1,1)$ |
| $e^x$ | $\\sum\\limits_{n=0}^{\\infty} \\dfrac{x^n}{n!}$ | $(-\\infty,+\\infty)$ |
| $\\sin x$ | $\\sum\\limits_{n=0}^{\\infty} \\dfrac{(-1)^n x^{2n+1}}{(2n+1)!}$ | $(-\\infty,+\\infty)$ |
| $\\cos x$ | $\\sum\\limits_{n=0}^{\\infty} \\dfrac{(-1)^n x^{2n}}{(2n)!}$ | $(-\\infty,+\\infty)$ |
| $\\ln(1+x)$ | $\\sum\\limits_{n=1}^{\\infty} \\dfrac{(-1)^{n-1} x^{n}}{n}$ | $(-1,1]$ |
| $(1+x)^\\alpha$ | $1+\\sum\\limits_{n=1}^{\\infty}\\dfrac{\\alpha(\\alpha-1)\\cdots(\\alpha-n+1)}{n!}x^n$ | 至少 $(-1,1)$ |`,
          callout: { tone: 'warn', text: '展开式一定要写出成立范围；$(1+x)^\\alpha$ 在端点是否成立与 $\\alpha$ 有关，一般写 $(-1,1)$ 即可。' },
        },
        {
          kind: 'example',
          id: 'ex-sum-n',
          title: '例题 · 系数带 $n$：先积分',
          problem: '求 $\\displaystyle\\sum_{n=1}^{\\infty} n x^{n-1}$ 的和函数，并求 $\\displaystyle\\sum_{n=1}^{\\infty}\\frac{n}{2^n}$。',
          steps: [
            '$R=1$；$x=\\pm1$ 时通项不趋于 $0$，收敛域 $(-1,1)$。',
            '设和为 $S(x)$，逐项积分：$\\int_0^x S(t)\\,\\mathrm{d}t = \\sum_{n=1}^{\\infty} x^n = \\dfrac{x}{1-x}$。',
            '再求导：$S(x) = \\left(\\dfrac{x}{1-x}\\right)\' = \\dfrac{1}{(1-x)^2}$，$-1<x<1$。',
            '$\\sum\\dfrac{n}{2^n} = \\dfrac12\\sum n\\left(\\dfrac12\\right)^{n-1} = \\dfrac12 S\\!\\left(\\dfrac12\\right) = \\dfrac12\\cdot 4 = 2$。',
          ],
          answer: '$S(x) = \\dfrac{1}{(1-x)^2}$，$x\\in(-1,1)$；$\\sum\\dfrac{n}{2^n} = 2$。',
        },
        {
          kind: 'example',
          id: 'ex-sum-1n',
          title: '例题 · 系数带 $\\frac1n$：先求导',
          problem: '求 $\\displaystyle\\sum_{n=1}^{\\infty}\\frac{x^n}{n}$ 的和函数，并求 $\\displaystyle\\sum_{n=1}^{\\infty}\\frac{1}{n\\,2^n}$。',
          steps: [
            '$R=1$；$x=1$ 为调和级数，发散；$x=-1$ 为交错级数，收敛。收敛域 $[-1,1)$。',
            '设和为 $S(x)$，$S(0)=0$。逐项求导：$S\'(x) = \\sum_{n=1}^{\\infty} x^{n-1} = \\dfrac{1}{1-x}$，$|x|<1$。',
            '积分回来：$S(x) = \\int_0^x \\dfrac{\\mathrm{d}t}{1-t} = -\\ln(1-x)$；由和函数在收敛域上连续，$x=-1$ 处也成立。',
            '取 $x=\\dfrac12$：$\\sum\\dfrac{1}{n\\,2^n} = -\\ln\\dfrac12 = \\ln 2$。',
          ],
          answer: '$S(x) = -\\ln(1-x)$，$x\\in[-1,1)$；$\\sum\\dfrac{1}{n\\,2^n} = \\ln 2$。',
        },
        {
          kind: 'example',
          id: 'ex-expand',
          title: '例题 · 间接法展开',
          problem: '将 $f(x) = \\dfrac{1}{x^2-3x+2}$ 展开成 $x$ 的幂级数。',
          steps: [
            '分解：$x^2-3x+2 = (x-1)(x-2)$，$f(x) = \\dfrac{1}{x-2} - \\dfrac{1}{x-1} = \\dfrac{1}{1-x} - \\dfrac{1}{2}\\cdot\\dfrac{1}{1-\\frac{x}{2}}$。',
            '$\\dfrac{1}{1-x} = \\sum_{n=0}^{\\infty} x^n$，$|x|<1$；$\\dfrac{1}{1-\\frac x2} = \\sum_{n=0}^{\\infty}\\dfrac{x^n}{2^n}$，$|x|<2$。',
            '相减：$f(x) = \\sum_{n=0}^{\\infty}\\left(1 - \\dfrac{1}{2^{n+1}}\\right)x^n$，两个范围取交集 $|x|<1$。',
            '验算前几项：$\\dfrac12 + \\dfrac34x + \\dfrac78x^2 + \\cdots$，与直接求导的结果一致。',
          ],
          answer: '$f(x) = \\displaystyle\\sum_{n=0}^{\\infty}\\left(1-\\frac{1}{2^{n+1}}\\right)x^n$，$-1<x<1$。',
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-ln-range',
          title: '小测 · 展开式的成立范围',
          question: '$\\ln(1+x)$ 的麦克劳林展开式成立的范围是',
          options: ['$(-1,1)$', '$(-1,1]$', '$[-1,1)$', '$[-1,1]$'],
          answer: 1,
          explanation: '$x=1$ 时级数为 $1-\\frac12+\\frac13-\\cdots$，收敛（和为 $\\ln 2$）；$x=-1$ 时为 $-\\sum\\frac1n$，发散，且 $\\ln 0$ 无意义。所以是 $(-1,1]$。',
        },
        {
          kind: 'quiz',
          mode: 'fill',
          id: 'q-deriv',
          title: '小测 · 用展开式求高阶导数',
          question: '设 $f(x) = x e^x$，则 $f^{(10)}(0) = $ ____',
          accept: ['10'],
          placeholder: '填一个数',
          explanation: '$xe^x = \\sum_{n=0}^{\\infty}\\dfrac{x^{n+1}}{n!}$，$x^{10}$ 的系数是 $\\dfrac{1}{9!}$。又该系数等于 $\\dfrac{f^{(10)}(0)}{10!}$，所以 $f^{(10)}(0) = \\dfrac{10!}{9!} = 10$。',
        },
        {
          kind: 'summary',
          id: 'sum',
          title: '小结',
          points: [
            '和函数在收敛域上连续，在收敛区间内可逐项求导、逐项积分，$R$ 不变，端点要重验。',
            '分子带 $n$：先积分再求导；分母带 $n$：先求导再积分；目标是化成几何级数。',
            '数项级数求和：找一个幂级数，求出和函数后代入特定的 $x$。',
            '七个基本展开式连同成立范围必须背熟；展开用间接法，最后写出各展开式范围的交集。',
            '展开式的系数 $a_n = \\dfrac{f^{(n)}(x_0)}{n!}$，可反过来求高阶导数值。',
          ],
        },
      ],
    },
    // ─────────────────────────────────────────────── 第 6 课
    {
      id: 'series-fourier',
      title: '傅里叶级数（仅数一）',
      minutes: 16,
      goal: '会求周期函数的傅里叶系数，用狄利克雷收敛定理写出和函数的值，会把函数展开成正弦级数或余弦级数。',
      syllabus: ['ca.7.6'],
      examLink: {
        domain: 'math',
        subject: '高等数学',
        chapterAny: ['傅里叶'],
        quizKeyword: '傅里叶级数',
      },
      steps: [
        {
          kind: 'explain',
          id: 'coef',
          title: '傅里叶系数（本课仅数一考）',
          body: `> 本课内容只在**数学一**中考查，数三不考。

三角函数系 $1,\\cos x,\\sin x,\\cos 2x,\\sin 2x,\\cdots$ 在 $[-\\pi,\\pi]$ 上**正交**：任意两个不同的函数相乘，在 $[-\\pi,\\pi]$ 上的积分为 $0$。利用这一点，周期为 $2\\pi$ 的函数 $f(x)$ 的**傅里叶系数**为

$$a_n = \\frac1\\pi\\int_{-\\pi}^{\\pi} f(x)\\cos nx\\,\\mathrm{d}x\\ (n=0,1,2,\\cdots),\\qquad b_n = \\frac1\\pi\\int_{-\\pi}^{\\pi} f(x)\\sin nx\\,\\mathrm{d}x\\ (n=1,2,\\cdots)$$

对应的**傅里叶级数**是

$$\\frac{a_0}{2} + \\sum_{n=1}^{\\infty}\\left(a_n\\cos nx + b_n\\sin nx\\right)$$

注意常数项是 $\\dfrac{a_0}{2}$，这样 $a_0$ 才能和 $a_n$ 用同一个公式。`,
        },
        {
          kind: 'explain',
          id: 'dirichlet',
          title: '狄利克雷收敛定理',
          body: `设 $f(x)$ 以 $2\\pi$ 为周期，在一个周期内：

1. 连续，或只有有限个**第一类间断点**；
2. 只有有限个极值点。

则 $f$ 的傅里叶级数处处收敛，和函数 $S(x)$ 为

- $x$ 是连续点：$S(x) = f(x)$；
- $x$ 是间断点：$S(x) = \\dfrac{f(x^-)+f(x^+)}{2}$。

区间端点 $x=\\pm\\pi$ 处，按周期延拓后看左右极限：$S(\\pm\\pi) = \\dfrac{f(-\\pi^+)+f(\\pi^-)}{2}$。`,
          callout: { tone: 'warn', text: '求 $S(x)$ 的值时**不用算系数**，直接用狄利克雷定理；$x$ 不在 $[-\\pi,\\pi]$ 内时，先用周期 $2\\pi$ 把它移回来。' },
        },
        {
          kind: 'explain',
          id: 'parity',
          title: '奇偶性、正弦级数与余弦级数、周期 $2l$',
          body: `- $f$ 为**奇函数**：$a_n = 0$，$b_n = \\dfrac2\\pi\\int_0^{\\pi} f(x)\\sin nx\\,\\mathrm{d}x$，得到**正弦级数**；
- $f$ 为**偶函数**：$b_n = 0$，$a_n = \\dfrac2\\pi\\int_0^{\\pi} f(x)\\cos nx\\,\\mathrm{d}x$，得到**余弦级数**。

只在 $[0,\\pi]$ 上给出的函数，可以先做**奇延拓**（展成正弦级数）或**偶延拓**（展成余弦级数）到 $[-\\pi,\\pi]$，再按周期 $2\\pi$ 延拓。

**周期为 $2l$** 时，把 $nx$ 换成 $\\dfrac{n\\pi x}{l}$：

$$a_n = \\frac1l\\int_{-l}^{l} f(x)\\cos\\frac{n\\pi x}{l}\\,\\mathrm{d}x,\\qquad b_n = \\frac1l\\int_{-l}^{l} f(x)\\sin\\frac{n\\pi x}{l}\\,\\mathrm{d}x$$`,
        },
        {
          kind: 'example',
          id: 'ex-x',
          title: '例题 · 奇函数展开',
          problem: '$f(x)$ 以 $2\\pi$ 为周期，在 $(-\\pi,\\pi]$ 上 $f(x)=x$。求它的傅里叶级数，并写出 $S(\\pi)$。',
          steps: [
            '在 $(-\\pi,\\pi)$ 内 $f$ 是奇函数，$a_n = 0$。',
            '$b_n = \\dfrac2\\pi\\int_0^{\\pi} x\\sin nx\\,\\mathrm{d}x$，分部积分：$\\int_0^{\\pi} x\\sin nx\\,\\mathrm{d}x = \\left[-\\dfrac{x\\cos nx}{n}\\right]_0^{\\pi} + \\dfrac1n\\int_0^{\\pi}\\cos nx\\,\\mathrm{d}x = -\\dfrac{\\pi(-1)^n}{n}$。',
            '所以 $b_n = \\dfrac{2(-1)^{n+1}}{n}$，级数为 $2\\sum_{n=1}^{\\infty}\\dfrac{(-1)^{n+1}}{n}\\sin nx$，在 $(-\\pi,\\pi)$ 内等于 $x$。',
            '$x=\\pi$ 是间断点：$S(\\pi) = \\dfrac{f(-\\pi^+) + f(\\pi^-)}{2} = \\dfrac{-\\pi+\\pi}{2} = 0$（级数各项在 $x=\\pi$ 处本来也都是 $0$）。',
          ],
          answer: '$x = 2\\displaystyle\\sum_{n=1}^{\\infty}\\frac{(-1)^{n+1}}{n}\\sin nx$，$-\\pi<x<\\pi$；$S(\\pi)=0$。',
        },
        {
          kind: 'example',
          id: 'ex-x2',
          title: '例题 · 偶函数展开并求数项级数和',
          problem: '将 $f(x)=x^2$（$-\\pi\\le x\\le\\pi$）展开成傅里叶级数，并求 $\\displaystyle\\sum_{n=1}^{\\infty}\\frac{1}{n^2}$。',
          steps: [
            '偶函数，$b_n=0$。$a_0 = \\dfrac2\\pi\\int_0^{\\pi}x^2\\,\\mathrm{d}x = \\dfrac{2\\pi^2}{3}$。',
            '分部积分两次：$a_n = \\dfrac2\\pi\\int_0^{\\pi}x^2\\cos nx\\,\\mathrm{d}x = \\dfrac{4(-1)^n}{n^2}$。',
            '延拓后的函数处处连续，所以 $x^2 = \\dfrac{\\pi^2}{3} + 4\\sum_{n=1}^{\\infty}\\dfrac{(-1)^n}{n^2}\\cos nx$，$-\\pi\\le x\\le\\pi$。',
            '取 $x=\\pi$：$\\cos n\\pi = (-1)^n$，得 $\\pi^2 = \\dfrac{\\pi^2}{3} + 4\\sum\\dfrac{1}{n^2}$，所以 $\\sum\\dfrac1{n^2} = \\dfrac{\\pi^2}{6}$。',
          ],
          answer: '$x^2 = \\dfrac{\\pi^2}{3} + 4\\displaystyle\\sum_{n=1}^{\\infty}\\frac{(-1)^n}{n^2}\\cos nx$；$\\displaystyle\\sum_{n=1}^{\\infty}\\frac1{n^2} = \\frac{\\pi^2}{6}$。',
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-dirichlet',
          title: '小测 · 端点处的和',
          question: '$f(x)$ 以 $2\\pi$ 为周期，$f(x) = \\begin{cases} -1, & -\\pi<x\\le 0 \\\\ 1+x^2, & 0<x\\le\\pi \\end{cases}$，其傅里叶级数的和函数在 $x=\\pi$ 处的值 $S(\\pi)=$',
          options: ['$\\dfrac{\\pi^2}{2}$', '$1+\\pi^2$', '$\\dfrac{1+\\pi^2}{2}$', '$-1$'],
          answer: 0,
          explanation: '$x=\\pi$ 是端点，$S(\\pi) = \\dfrac{f(-\\pi^+)+f(\\pi^-)}{2} = \\dfrac{-1 + (1+\\pi^2)}{2} = \\dfrac{\\pi^2}{2}$。不能直接填 $f(\\pi) = 1+\\pi^2$。',
        },
        {
          kind: 'quiz',
          mode: 'fill',
          id: 'q-cos',
          title: '小测 · 余弦级数的常数项',
          question: '将 $f(x)=x$（$0\\le x\\le\\pi$）展开成余弦级数，则 $a_0 = $ ____',
          accept: ['π', '\\pi', 'pi'],
          placeholder: '如 π',
          explanation: '偶延拓后 $a_0 = \\dfrac2\\pi\\int_0^{\\pi}x\\,\\mathrm{d}x = \\dfrac2\\pi\\cdot\\dfrac{\\pi^2}{2} = \\pi$，级数常数项为 $\\dfrac{a_0}{2} = \\dfrac\\pi2$。（另有 $a_n = \\dfrac{2[(-1)^n-1]}{\\pi n^2}$。）',
        },
        {
          kind: 'summary',
          id: 'sum',
          title: '小结',
          points: [
            '系数公式：$a_n = \\frac1\\pi\\int_{-\\pi}^{\\pi}f\\cos nx\\,\\mathrm{d}x$，$b_n = \\frac1\\pi\\int_{-\\pi}^{\\pi}f\\sin nx\\,\\mathrm{d}x$，常数项是 $\\frac{a_0}{2}$。',
            '狄利克雷定理：连续点收敛到 $f(x)$，间断点收敛到左右极限的平均值；端点 $\\pm\\pi$ 用 $f(-\\pi^+)$ 与 $f(\\pi^-)$ 平均。',
            '奇函数只有正弦项，偶函数只有余弦项；$[0,\\pi]$ 上的函数按要求做奇延拓或偶延拓。',
            '周期 $2l$：把 $nx$ 换成 $\\frac{n\\pi x}{l}$，系数前的 $\\frac1\\pi$ 换成 $\\frac1l$。',
            '展开式代入特殊点可以求数项级数的和，如 $\\sum\\frac1{n^2}=\\frac{\\pi^2}{6}$。',
          ],
        },
      ],
    },
  ],
}
