import type { Chapter } from './schema'

/**
 * 概率论与数理统计 · 假设检验（2 课时，仅数一）
 * 对应数学大纲概率论与数理统计「假设检验」全部 2 个考点：
 *   pr.8.1 显著性检验，假设检验的两类错误（数一）
 *   pr.8.2 单个及两个正态总体的均值和方差的假设检验（数一）
 * 内容为本项目自行编写的讲解，不摘录任何教材原文。
 */

const HYPO_EXAM_LINK = {
  domain: 'math' as const,
  subject: '概率论与数理统计',
  // 真题库里本章的标签：「参数估计与假设检验·假设检验」「假设检验·单个正态总体均值检验」「单个正态总体均值假设检验」
  // 只取真正的检验题；不能单用「假设检验」，否则会匹配到「参数估计与假设检验·矩估计…」等估计题
  chapterAny: ['·假设检验', '均值检验', '均值假设检验'],
}

export const PR_HYPOTHESIS_CHAPTER: Chapter = {
  id: 'hypothesis',
  title: '假设检验（数一）',
  status: 'ready',
  lessons: [
    // ─────────────────────────────────────────────── 第 1 课
    {
      id: 'hypothesis-basics',
      title: '显著性检验与两类错误（仅数一）',
      minutes: 16,
      goal: '理解假设检验的基本思想和步骤，会写拒绝域，会计算两类错误的概率。',
      syllabus: ['pr.8.1'],
      examLink: { ...HYPO_EXAM_LINK, quizKeyword: '假设检验' },
      steps: [
        {
          kind: 'explain',
          id: 'idea',
          title: '假设检验的思路',
          body: `> 适用卷种：**仅数一**。数三、数二不考假设检验。

对总体提出一个判断，再用样本决定接受还是拒绝它，这就是**假设检验**。

- **原假设** $H_0$：想检验的判断，如 $H_0:\\mu=\\mu_0$；
- **备择假设** $H_1$：$H_0$ 被拒绝时接受的判断，如 $H_1:\\mu\\ne\\mu_0$。

依据是**小概率原理**：小概率事件在一次试验中几乎不会发生。先假定 $H_0$ 成立，如果样本落进了一个"在 $H_0$ 下概率很小"的区域，就有理由拒绝 $H_0$。

这个"很小"的概率上限记作 $\\alpha$，叫**显著性水平**（常取 $0.05$、$0.01$）。只控制 $\\alpha$ 的检验叫**显著性检验**。`,
          callout: { tone: 'tip', text: '假设检验像"反证法"，但带概率：不是推出矛盾，而是看到了在 $H_0$ 下不太可能出现的结果。' },
        },
        {
          kind: 'explain',
          id: 'steps',
          title: '检验的四步',
          body: `1. **提出假设** $H_0$ 与 $H_1$；
2. **选检验统计量**：在 $H_0$ 成立时分布完全已知，如 $U=\\dfrac{\\overline X-\\mu_0}{\\sigma/\\sqrt n}\\sim N(0,1)$；
3. **定拒绝域**：给定 $\\alpha$，使 $P\\{\\text{拒绝}H_0\\mid H_0\\text{真}\\}=\\alpha$；
4. **下结论**：算出统计量的观测值，落在拒绝域就拒绝 $H_0$，否则接受 $H_0$。

拒绝域的方向由 $H_1$ 决定（以 $\\sigma$ 已知检验均值为例）：

| $H_1$ | 类型 | 拒绝域 |
| --- | --- | --- |
| $\\mu\\ne\\mu_0$ | 双侧 | $\\lvert u\\rvert\\ge u_{\\alpha/2}$ |
| $\\mu>\\mu_0$ | 右侧 | $u\\ge u_\\alpha$ |
| $\\mu<\\mu_0$ | 左侧 | $u\\le-u_\\alpha$ |`,
          callout: { tone: 'warn', text: '双侧检验用 $u_{\\alpha/2}$，单侧检验用 $u_\\alpha$，别把 $\\alpha$ 分错。' },
        },
        {
          kind: 'example',
          id: 'ex-u-test',
          title: '例题 · 一次完整的检验',
          problem: '包装机装糖，每袋重量 $X\\sim N(\\mu,10^2)$（克），标准为 $500$ 克。某天抽 $25$ 袋，得 $\\bar x=496$。在 $\\alpha=0.05$ 下，机器是否正常？（$u_{0.025}=1.96$）',
          steps: [
            '假设：$H_0:\\mu=500$，$H_1:\\mu\\ne500$（双侧）。',
            '$\\sigma=10$ 已知，用 $U=\\dfrac{\\overline X-500}{10/\\sqrt{25}}$，$H_0$ 下 $U\\sim N(0,1)$。',
            '拒绝域：$|u|\\ge1.96$。',
            '观测值 $u=\\dfrac{496-500}{2}=-2$，$|u|=2\\ge1.96$，落在拒绝域。',
          ],
          answer: '拒绝 $H_0$，认为该天机器不正常（平均重量与 500 克有显著差异）。',
        },
        {
          kind: 'explain',
          id: 'errors',
          title: '两类错误',
          body: `用样本下结论，难免犯错：

| | $H_0$ 为真 | $H_0$ 为假 |
| --- | --- | --- |
| 拒绝 $H_0$ | **第一类错误**（弃真） | 正确 |
| 接受 $H_0$ | 正确 | **第二类错误**（取伪） |

- $P\\{\\text{第一类错误}\\}=P\\{\\text{拒绝}H_0\\mid H_0\\text{真}\\}$，显著性检验把它控制在 $\\alpha$ 以内；
- $P\\{\\text{第二类错误}\\}=P\\{\\text{接受}H_0\\mid H_1\\text{真}\\}$，记作 $\\beta$。

样本容量 $n$ 固定时，$\\alpha$ 和 $\\beta$ 此消彼长：缩小拒绝域，$\\alpha$ 变小，$\\beta$ 变大。要同时减小两者，只能增大 $n$。`,
          callout: { tone: 'tip', text: '算两类错误：第一类在 $H_0$ 的参数下算"落进拒绝域"的概率；第二类在 $H_1$ 的参数下算"没落进拒绝域"的概率。' },
        },
        {
          kind: 'example',
          id: 'ex-errors',
          title: '例题 · 计算两类错误的概率',
          problem: '设 $X\\sim N(\\mu,1)$，$X_1,\\dots,X_9$ 为样本。检验 $H_0:\\mu=0$，$H_1:\\mu=1$，拒绝域取 $\\{\\overline X\\ge0.5\\}$。求两类错误的概率（$\\Phi(1.5)=0.9332$）。',
          steps: [
            '$\\overline X\\sim N\\left(\\mu,\\dfrac19\\right)$，标准差 $\\dfrac13$。',
            '$\\alpha=P\\{\\overline X\\ge0.5\\mid\\mu=0\\}=1-\\Phi\\left(\\dfrac{0.5-0}{1/3}\\right)=1-\\Phi(1.5)=0.0668$。',
            '$\\beta=P\\{\\overline X<0.5\\mid\\mu=1\\}=\\Phi\\left(\\dfrac{0.5-1}{1/3}\\right)=\\Phi(-1.5)=0.0668$。',
          ],
          answer: '第一类错误概率 $\\alpha=0.0668$，第二类错误概率 $\\beta=0.0668$。',
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-type1',
          title: '小测 · 第一类错误',
          question: '假设检验中，"第一类错误"是指',
          options: [
            '$H_0$ 为假，却接受了 $H_0$',
            '$H_0$ 为真，却拒绝了 $H_0$',
            '$H_1$ 为真，却拒绝了 $H_0$',
            '$H_0$ 为真，接受了 $H_0$',
          ],
          answer: 1,
          explanation: '第一类错误 = 弃真：$H_0$ 本来对，被拒绝了，其概率不超过 $\\alpha$。A 是第二类错误（取伪），C、D 是正确决策。',
        },
        {
          kind: 'quiz',
          mode: 'fill',
          id: 'q-critical',
          title: '小测 · 求拒绝域的临界值',
          question: '设 $X\\sim N(\\mu,4)$，样本容量 $n=16$。检验 $H_0:\\mu=0$，$H_1:\\mu\\ne0$，拒绝域形如 $\\{|\\overline X|\\ge c\\}$。取 $\\alpha=0.05$，则 $c=$ ____（$u_{0.025}=1.96$，写小数）。',
          accept: ['0.98'],
          placeholder: '如 1.5',
          explanation: '$H_0$ 下 $\\overline X\\sim N\\left(0,\\dfrac4{16}\\right)$，标准差 $\\dfrac12$。$P\\{|\\overline X|\\ge c\\}=0.05$ 即 $\\dfrac{c}{1/2}=1.96$，$c=0.98$。',
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-level',
          title: '小测 · 不同显著性水平',
          question: '同一组数据、同一检验，在 $\\alpha=0.01$ 下拒绝了 $H_0$。那么在 $\\alpha=0.05$ 下',
          options: ['一定拒绝 $H_0$', '一定接受 $H_0$', '可能拒绝也可能接受', '无法检验'],
          answer: 0,
          explanation: '$\\alpha$ 越大，拒绝域越大。$\\alpha=0.01$ 的拒绝域包含在 $\\alpha=0.05$ 的拒绝域里，所以 $0.05$ 下一定拒绝。反过来，$0.05$ 下拒绝，$0.01$ 下不一定拒绝。',
        },
        {
          kind: 'summary',
          id: 'sum',
          title: '小结',
          points: [
            '思想：假定 $H_0$ 成立，小概率事件发生了就拒绝 $H_0$；$\\alpha$ 是显著性水平。',
            '四步：提假设 → 选统计量 → 定拒绝域 → 算观测值下结论。',
            '拒绝域方向看 $H_1$：双侧用 $\\alpha/2$，单侧用 $\\alpha$。',
            '第一类错误（弃真）概率 $\\le\\alpha$；第二类错误（取伪）概率 $\\beta$；$n$ 固定时两者此消彼长。',
          ],
        },
      ],
    },

    // ─────────────────────────────────────────────── 第 2 课
    {
      id: 'hypothesis-normal',
      title: '正态总体均值与方差的检验（仅数一）',
      minutes: 16,
      goal: '会针对单个、两个正态总体选择 U、t、χ²、F 检验统计量并写出拒绝域。',
      syllabus: ['pr.8.2'],
      examLink: { ...HYPO_EXAM_LINK, quizKeyword: '检验' },
      steps: [
        {
          kind: 'explain',
          id: 'one-pop',
          title: '单个正态总体的检验',
          body: `> 适用卷种：**仅数一**。

$X\\sim N(\\mu,\\sigma^2)$，样本容量 $n$，显著性水平 $\\alpha$。下表都写**双侧**拒绝域，单侧把 $\\alpha/2$ 换成 $\\alpha$、只留一边：

| 检验 | 条件 | 统计量（$H_0$ 下的分布） | 双侧拒绝域 |
| --- | --- | --- | --- |
| $H_0:\\mu=\\mu_0$ | $\\sigma^2$ 已知 | $U=\\dfrac{\\overline X-\\mu_0}{\\sigma/\\sqrt n}\\sim N(0,1)$ | $\\lvert u\\rvert\\ge u_{\\alpha/2}$ |
| $H_0:\\mu=\\mu_0$ | $\\sigma^2$ 未知 | $T=\\dfrac{\\overline X-\\mu_0}{S/\\sqrt n}\\sim t(n-1)$ | $\\lvert t\\rvert\\ge t_{\\alpha/2}(n-1)$ |
| $H_0:\\sigma^2=\\sigma_0^2$ | $\\mu$ 未知 | $\\chi^2=\\dfrac{(n-1)S^2}{\\sigma_0^2}\\sim\\chi^2(n-1)$ | $\\chi^2\\ge\\chi^2_{\\alpha/2}(n-1)$ 或 $\\chi^2\\le\\chi^2_{1-\\alpha/2}(n-1)$ |

统计量就是上一章区间估计的枢轴量，把未知参数换成 $H_0$ 里的值。`,
          callout: { tone: 'tip', text: '口诀：均值看 $\\sigma$ 知不知道（知道用 $U$，不知道用 $T$）；方差用 $\\chi^2$，自由度 $n-1$。' },
        },
        {
          kind: 'example',
          id: 'ex-t',
          title: '例题 · t 检验',
          problem: '某正态总体，$\\sigma$ 未知。抽 $16$ 个样本，$\\bar x=10.6$，$s=1.2$。在 $\\alpha=0.05$ 下检验 $H_0:\\mu=10$，$H_1:\\mu\\ne10$（$t_{0.025}(15)=2.131$）。',
          steps: [
            '$\\sigma$ 未知，用 $T=\\dfrac{\\overline X-10}{S/\\sqrt{16}}\\sim t(15)$。',
            '拒绝域 $|t|\\ge2.131$。',
            '观测值 $t=\\dfrac{10.6-10}{1.2/4}=\\dfrac{0.6}{0.3}=2$。',
            '$|t|=2<2.131$，没有落进拒绝域。',
          ],
          answer: '接受 $H_0$，在 $0.05$ 水平下认为 $\\mu=10$。',
        },
        {
          kind: 'example',
          id: 'ex-chi2',
          title: '例题 · 方差的检验',
          problem: '某零件尺寸服从正态分布，要求方差不超过 $0.04$。抽 $10$ 件，得 $s^2=0.09$。在 $\\alpha=0.05$ 下检验 $H_0:\\sigma^2\\le0.04$，$H_1:\\sigma^2>0.04$（$\\chi^2_{0.05}(9)=16.919$）。',
          steps: [
            '右侧检验，统计量 $\\chi^2=\\dfrac{(n-1)S^2}{0.04}$，拒绝域 $\\chi^2\\ge\\chi^2_{0.05}(9)=16.919$。',
            '观测值 $\\chi^2=\\dfrac{9\\times0.09}{0.04}=20.25$。',
            '$20.25\\ge16.919$，落在拒绝域。',
          ],
          answer: '拒绝 $H_0$，认为方差显著超过 $0.04$。',
        },
        {
          kind: 'explain',
          id: 'two-pop',
          title: '两个正态总体的检验',
          body: `$X\\sim N(\\mu_1,\\sigma_1^2)$ 取样本容量 $n_1$，$Y\\sim N(\\mu_2,\\sigma_2^2)$ 取样本容量 $n_2$，两样本独立。

**均值** $H_0:\\mu_1=\\mu_2$
- $\\sigma_1^2,\\sigma_2^2$ 已知：$U=\\dfrac{\\overline X-\\overline Y}{\\sqrt{\\sigma_1^2/n_1+\\sigma_2^2/n_2}}\\sim N(0,1)$；
- $\\sigma_1^2=\\sigma_2^2$ 但未知：$T=\\dfrac{\\overline X-\\overline Y}{S_w\\sqrt{1/n_1+1/n_2}}\\sim t(n_1+n_2-2)$，$S_w^2=\\dfrac{(n_1-1)S_1^2+(n_2-1)S_2^2}{n_1+n_2-2}$。

**方差** $H_0:\\sigma_1^2=\\sigma_2^2$（$\\mu_1,\\mu_2$ 未知）：
$$F=\\frac{S_1^2}{S_2^2}\\sim F(n_1-1,n_2-1)$$
双侧拒绝域：$F\\ge F_{\\alpha/2}(n_1-1,n_2-1)$ 或 $F\\le F_{1-\\alpha/2}(n_1-1,n_2-1)$。`,
          callout: { tone: 'warn', text: '合并方差的 $t$ 检验要求两总体方差相等；自由度是 $n_1+n_2-2$，不是 $n_1+n_2-1$。' },
        },
        {
          kind: 'example',
          id: 'ex-f',
          title: '例题 · F 检验',
          problem: '两台机床加工同种零件，尺寸都服从正态分布。各抽 $9$ 件，得 $s_1^2=0.4$，$s_2^2=0.1$。在 $\\alpha=0.05$ 下检验两台机床精度（方差）是否相同（$F_{0.025}(8,8)=4.43$）。',
          steps: [
            '$H_0:\\sigma_1^2=\\sigma_2^2$，$H_1:\\sigma_1^2\\ne\\sigma_2^2$，统计量 $F=\\dfrac{S_1^2}{S_2^2}\\sim F(8,8)$。',
            '拒绝域：$F\\ge4.43$ 或 $F\\le F_{0.975}(8,8)=\\dfrac1{F_{0.025}(8,8)}=\\dfrac1{4.43}\\approx0.226$。',
            '观测值 $F=\\dfrac{0.4}{0.1}=4$，介于 $0.226$ 与 $4.43$ 之间。',
          ],
          answer: '接受 $H_0$，在 $0.05$ 水平下认为两台机床精度无显著差异。',
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-stat-choice',
          title: '小测 · 选统计量',
          question: '两个独立正态总体，方差相等但未知，检验 $H_0:\\mu_1=\\mu_2$，样本容量分别为 $n_1,n_2$。应使用的统计量在 $H_0$ 下服从',
          options: [
            '$N(0,1)$',
            '$t(n_1+n_2-2)$',
            '$t(n_1+n_2-1)$',
            '$F(n_1-1,n_2-1)$',
          ],
          answer: 1,
          explanation: '方差相等但未知时，用合并样本方差 $S_w^2$ 构造 $t$ 统计量，自由度 $n_1+n_2-2$。$F$ 分布用于检验方差是否相等。',
        },
        {
          kind: 'quiz',
          mode: 'fill',
          id: 'q-t-value',
          title: '小测 · 算检验统计量',
          question: '正态总体 $\\sigma$ 未知，抽 $25$ 个样本，得 $\\bar x=52$，$s=5$。检验 $H_0:\\mu=50$ 时，$t$ 统计量的观测值为 ____。',
          accept: ['2', '2.0'],
          placeholder: '如 1.5',
          explanation: '$t=\\dfrac{52-50}{5/\\sqrt{25}}=\\dfrac21=2$，在 $H_0$ 下服从 $t(24)$。',
        },
        {
          kind: 'summary',
          id: 'sum',
          title: '小结',
          points: [
            '单总体均值：$\\sigma$ 已知用 $U\\sim N(0,1)$，未知用 $T\\sim t(n-1)$。',
            '单总体方差：$\\chi^2=\\dfrac{(n-1)S^2}{\\sigma_0^2}\\sim\\chi^2(n-1)$。',
            '两总体均值差：方差已知用 $U$；方差相等未知用 $S_w$ 的 $t(n_1+n_2-2)$。',
            '两总体方差比：$F=S_1^2/S_2^2\\sim F(n_1-1,n_2-1)$，下侧临界值用 $F_{1-\\alpha/2}(m,n)=1/F_{\\alpha/2}(n,m)$。',
            '双侧用 $\\alpha/2$，单侧用 $\\alpha$，方向跟着 $H_1$ 走。',
          ],
        },
      ],
    },
  ],
}
