import type { Chapter } from './schema'

/**
 * 数据结构 · 串的模式匹配（KMP）（2 课时）
 * 对应 408 大纲「查找」中的考点 ds.6.8 字符串模式匹配；串的基本概念与存储只作为铺垫一笔带过，不讲大纲外内容。
 * 约定：全章采用位序从 1 开始、next[1] = 0 的写法（与 408 真题常用写法一致），并给出下标从 0 开始的换算。
 * 内容为本项目自行编写的讲解，不摘录任何教材原文。所有 next / nextval / 比较次数均已用脚本模拟核对。
 */

const NAIVE = `#define MAXLEN 255
typedef struct {
    char ch[MAXLEN + 1];     // ch[0] 不用，字符位序从 1 开始
    int length;
} SString;

// 朴素模式匹配：返回 T 在 S 中第一次出现的位序，找不到返回 0
int Index(SString S, SString T) {
    int i = 1, j = 1;
    while (i <= S.length && j <= T.length) {
        if (S.ch[i] == T.ch[j]) { ++i; ++j; }   // 相等：两个指针都后移
        else { i = i - j + 2; j = 1; }          // 失配：i 回到本趟起点的下一位，j 回到 1
    }
    if (j > T.length) return i - T.length;
    return 0;
}`

const KMP = `// 求模式串 T 的 next 数组（位序从 1 开始，next[1] = 0）
void get_next(SString T, int next[]) {
    int i = 1, j = 0;
    next[1] = 0;
    while (i < T.length) {
        if (j == 0 || T.ch[i] == T.ch[j]) { ++i; ++j; next[i] = j; }
        else j = next[j];                         // 模式串自己和自己匹配，失配也用 next 回退
    }
}

// KMP 匹配：主串指针 i 永不回退
int Index_KMP(SString S, SString T, int next[]) {
    int i = 1, j = 1;
    while (i <= S.length && j <= T.length) {
        if (j == 0 || S.ch[i] == T.ch[j]) { ++i; ++j; }  // j == 0：主串下一位与模式第 1 位比
        else j = next[j];                                 // 失配：只移动模式串
    }
    if (j > T.length) return i - T.length;
    return 0;
}`

export const DS_STRING_CHAPTER: Chapter = {
  id: 'string',
  title: '串的模式匹配（KMP）',
  status: 'ready',
  lessons: [
    // ─────────────────────────────────────────────── 第 1 课
    {
      id: 'string-next',
      title: '朴素模式匹配与 KMP 的 next 数组',
      minutes: 16,
      goal: '会数朴素匹配的比较次数并说出其复杂度，理解 KMP 主串不回退的思想，能用"最长相等前后缀"手算 next 数组，并会两种下标约定的换算。',
      syllabus: ['ds.6.8'],
      examLink: { domain: 'cs_408', subject: '数据结构', chapterAny: ['串', 'KMP'], quizKeyword: 'KMP' },
      steps: [
        {
          kind: 'explain',
          id: 'string',
          title: '铺垫：串与模式匹配',
          body: `**串**是由零个或多个字符组成的有限序列，是数据元素限定为字符的线性表。串中任意个**连续**字符组成的子序列叫**子串**，包含子串的串叫**主串**。

存储上常用**定长顺序存储**：一个字符数组加一个长度。本章约定 \`ch[0]\` 不用，字符**位序从 1 开始**。

**模式匹配**：在主串 $S$（长 $n$）中找模式串 $T$（长 $m$）第一次出现的位置。`,
        },
        {
          kind: 'figure',
          id: 'naive',
          title: '朴素模式匹配',
          figure: { type: 'code', lang: 'c', code: NAIVE },
          caption: '把模式串依次对准主串的第 $1, 2, \\dots, n-m+1$ 个位置逐字符比较；一旦失配，主串指针 $i$ **回退**到本趟起点的下一位，模式串从头再来。',
          body: `复杂度：

- 最好情况：第一趟就成功，比较 $m$ 次；
- 最坏情况：每趟都比到模式串最后一个字符才失配，共 $(n-m+1)$ 趟、每趟 $m$ 次，时间复杂度 $O(nm)$。

例如 $S$ = \`aaaaaaaaab\`（$n = 10$），$T$ = \`aaab\`（$m = 4$）：前 6 趟都在第 4 个字符失配，第 7 趟成功，共比较 $7 \\times 4 = 28$ 次。`,
        },
        {
          kind: 'example',
          id: 'ex-naive',
          title: '例题 · 数朴素匹配的比较次数',
          problem: '主串 $S$ = `ababcabcacbab`，模式串 $T$ = `abcac`。用朴素算法匹配，到成功为止共进行多少次单个字符的比较？匹配位置是多少？',
          steps: [
            '第 1 趟（对准 $S$ 第 1 位）：`a` `b` 相等，第 3 位 `a` ≠ `c`，比较 3 次。',
            '第 2 趟（第 2 位）：`b` ≠ `a`，1 次。累计 4 次。',
            '第 3 趟（第 3 位）：`a` `b` `c` `a` 相等，第 5 位 `b` ≠ `c`，5 次。累计 9 次。',
            '第 4、5 趟（第 4、5 位）：`b`、`c` 都 ≠ `a`，各 1 次。累计 11 次。',
            '第 6 趟（第 6 位）：`abcac` 全部相等，5 次。累计 16 次。',
          ],
          answer: '共比较 $16$ 次，模式串在主串中的位置是 $6$。',
        },
        {
          kind: 'explain',
          id: 'kmp-idea',
          title: 'KMP 的想法与 next 数组的约定',
          body: `朴素算法慢在：失配时已经比较相等的那一段信息被扔掉了，主串指针 $i$ 被拉回去重比。

**KMP** 的做法：失配时**主串指针 $i$ 不动**，只把模式串向右滑，让模式串的第 $\\text{next}[j]$ 个字符对准 $S_i$ 继续比较。滑多远只取决于**模式串自身**，与主串无关。

关键概念是**最长相等前后缀**：对字符串 $t_1 t_2 \\cdots t_k$，找最长的、既是它的真前缀又是它的真后缀的子串，记其长度为 $\\text{PM}[k]$（部分匹配值）。

**本章约定（408 真题常用）**：位序从 1 开始，

$$\\text{next}[1] = 0,\\qquad \\text{next}[j] = \\text{PM}[j-1] + 1 \\;\\;(j \\ge 2)$$

即：在第 $j$ 个字符失配时，看它**前面**的 $t_1 \\cdots t_{j-1}$ 的最长相等前后缀长度，再加 1。$\\text{next}[1] = 0$ 表示第 1 个字符就失配，要让主串 $i$ 后移一位、模式串从第 1 位重来。`,
          callout: {
            tone: 'warn',
            text: '另一种约定：下标从 0 开始、$\\text{next}[0] = -1$，此时 $\\text{next}[j]$ 就是 $t_0 \\cdots t_{j-1}$ 的最长相等前后缀长度。换算：把本章的 next 序列**每个值减 1** 即得（位置一一对应前移一位）。做题先看清题目用哪种约定。',
          },
        },
        {
          kind: 'example',
          id: 'ex-next',
          title: '例题 · 手算 next 数组',
          problem: '求模式串 $T$ = `abaabcac` 的 next 数组（位序从 1 开始，$\\text{next}[1] = 0$）。',
          steps: [
            '先求每个前缀的最长相等前后缀长度 PM：`a`→0，`ab`→0，`aba`→1（`a`），`abaa`→1（`a`），`abaab`→2（`ab`），`abaabc`→0，`abaabca`→1（`a`），`abaabcac`→0。',
            '即 $\\text{PM} = 0,0,1,1,2,0,1,0$。',
            '$\\text{next}[1] = 0$；$j \\ge 2$ 时 $\\text{next}[j] = \\text{PM}[j-1] + 1$：把 PM 整体右移一位、每个加 1。',
            '$\\text{next}[2..8] = 0{+}1, 0{+}1, 1{+}1, 1{+}1, 2{+}1, 0{+}1, 1{+}1 = 1,1,2,2,3,1,2$。',
            '若用下标从 0 的约定：每个值减 1，得 $-1,0,0,1,1,2,0,1$。',
          ],
          answer: 'next $= 0,1,1,2,2,3,1,2$（下标从 0 的约定下为 $-1,0,0,1,1,2,0,1$）。',
        },
        {
          kind: 'quiz',
          mode: 'fill',
          id: 'q-next',
          title: '小测 · 求 next',
          question: '模式串 $T$ = `ababaa`，按本章约定（位序从 1，$\\text{next}[1] = 0$）写出 next 数组，6 个数字依次连写。',
          accept: ['011234', '0,1,1,2,3,4', '0 1 1 2 3 4', '0，1，1，2，3，4', '0、1、1、2、3、4'],
          placeholder: '如 011223',
          explanation: '各前缀的 PM：`a`0，`ab`0，`aba`1，`abab`2，`ababa`3，`ababaa`1。next[1] = 0，其余为前一位 PM 加 1：$0,1,1,2,3,4$。',
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-convention',
          title: '小测 · 换一种约定',
          question: '模式串 $T$ = `abcabd`。若题目采用**下标从 0 开始、$\\text{next}[0] = -1$** 的约定，它的 next 数组是',
          options: ['$-1,0,0,0,1,2$', '$0,1,1,1,2,3$', '$0,0,0,1,2,0$', '$-1,0,0,1,2,0$'],
          answer: 0,
          explanation: '按本章约定 next $= 0,1,1,1,2,3$（选项 B），每个减 1 得 $-1,0,0,0,1,2$。选项 C 是部分匹配值 PM，不是 next。',
        },
        {
          kind: 'summary',
          id: 'sum',
          title: '本课小结',
          points: [
            '串是字符组成的线性表；模式匹配是在主串中找模式串的位置。',
            '朴素匹配失配时主串指针回退，最坏 $(n-m+1)m$ 次比较，$O(nm)$。',
            'KMP：主串指针不回退，模式串按 next 滑动；next 只由模式串决定。',
            '本章约定：$\\text{next}[1] = 0$，$\\text{next}[j] = \\text{PM}[j-1] + 1$（$t_1 \\cdots t_{j-1}$ 的最长相等前后缀长度加 1）。',
            '下标从 0、$\\text{next}[0] = -1$ 的约定：把上面的 next 每个值减 1。',
          ],
        },
      ],
    },

    // ─────────────────────────────────────────────── 第 2 课
    {
      id: 'string-kmp',
      title: 'KMP 匹配过程、nextval 与复杂度',
      minutes: 17,
      goal: '能逐步模拟 KMP 匹配并数出比较次数，会求滑动距离，会手算 nextval，说清 KMP 的时间复杂度 O(m+n)。',
      syllabus: ['ds.6.8'],
      examLink: { domain: 'cs_408', subject: '数据结构', chapterAny: ['串', 'KMP'], quizKeyword: 'KMP' },
      steps: [
        {
          kind: 'figure',
          id: 'code',
          title: '求 next 与 KMP 匹配',
          figure: { type: 'code', lang: 'c', code: KMP },
          caption: '两段代码结构几乎一样：求 next 是"模式串和自己匹配"，KMP 匹配是"模式串和主串匹配"。',
        },
        {
          kind: 'explain',
          id: 'rule',
          title: '匹配过程的三条规则',
          body: `设主串指针 $i$、模式串指针 $j$，初始都为 1：

1. $S_i = T_j$：$i$、$j$ 都加 1；
2. $S_i \\ne T_j$：$i$ **不动**，$j = \\text{next}[j]$，再拿 $S_i$ 和新的 $T_j$ 比；
3. $j$ 变成 0：说明连 $T_1$ 都不等，$i$、$j$ 都加 1，即主串下一位与模式第 1 位比较（这一步不算字符比较）。

$j > m$ 时匹配成功，位置为 $i - m$。

**滑动距离**：在第 $j$ 位失配时，模式串相对主串右移 $j - \\text{next}[j]$ 位。`,
          callout: { tone: 'tip', text: '数比较次数时，每次 $S_i$ 与 $T_j$ 的比较都算一次，包括失配那一次；$j = 0$ 时没有比较。' },
        },
        {
          kind: 'example',
          id: 'ex-match',
          title: '例题 · 模拟 KMP 匹配',
          problem: '主串 $S$ = `ababcabcacbab`，模式串 $T$ = `abcac`，其 next $= 0,1,1,1,2$。用 KMP 匹配，到成功为止共比较多少次？（上一课朴素算法是 16 次。）',
          steps: [
            '$i = 1..3$，$j = 1..3$：`a` `b` 相等，$S_3$ = `a` ≠ $T_3$ = `c`，比较 3 次。$j = \\text{next}[3] = 1$，$i$ 仍为 3。',
            '$S_3$ = `a` 对 $T_1$：从这里起 $S_3 \\dots S_6$ 与 $T_1 \\dots T_4$ 依次相等（4 次），$S_7$ = `b` ≠ $T_5$ = `c`（1 次）。累计 $3 + 5 = 8$ 次。',
            '$j = \\text{next}[5] = 2$，$i$ 仍为 7：$S_7 \\dots S_{10}$ = `bcac` 与 $T_2 \\dots T_5$ 全部相等，4 次。累计 12 次。',
            '此时 $j = 6 > 5$，成功，位置 $i - m = 11 - 5 = 6$。',
            '主串指针从未后退，节省的比较正是朴素算法里"回头重比"的那些。',
          ],
          answer: '共比较 $12$ 次，匹配位置为 $6$。',
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-slide',
          title: '小测 · 滑动距离',
          question: '模式串 $T$ = `abcabd`，next $= 0,1,1,1,2,3$。匹配时在 $T$ 的第 6 个字符失配，模式串向右滑动的距离是',
          options: ['1', '2', '3', '5'],
          answer: 2,
          explanation: '滑动距离 $= j - \\text{next}[j] = 6 - 3 = 3$。直观看：已匹配的 `abcab` 最长相等前后缀是 `ab`，把前缀 `ab` 移到后缀 `ab` 的位置，正好右移 3 位。',
        },
        {
          kind: 'explain',
          id: 'nextval',
          title: 'nextval：去掉注定失败的比较',
          body: `看 $T$ = \`aaaab\`，next $= 0,1,2,3,4$。若在 $j = 4$ 失配（$S_i \\ne $ \`a\`），按 next 会依次拿 $T_3, T_2, T_1$ 去比——它们也都是 \`a\`，**注定失配**，白比三次。

**修正规则**（从左到右算，$\\text{nextval}[1] = 0$）：设 $k = \\text{next}[j]$，

- 若 $T_j = T_k$：$\\text{nextval}[j] = \\text{nextval}[k]$（反正也会失配，直接跳到 $k$ 失配后的去处）；
- 若 $T_j \\ne T_k$：$\\text{nextval}[j] = \\text{next}[j]$。

\`aaaab\` 的 nextval $= 0,0,0,0,4$。主串 \`aaabaaaab\` 中匹配它：用 next 要比较 12 次，用 nextval 只要 9 次。`,
          callout: { tone: 'warn', text: '求 nextval 要先求出 next，再从左往右逐个修正；后面的值会用到前面已算好的 nextval。' },
        },
        {
          kind: 'example',
          id: 'ex-nextval',
          title: '例题 · 手算 nextval',
          problem: '已知 $T$ = `ababaa` 的 next $= 0,1,1,2,3,4$，求 nextval。',
          steps: [
            '$j = 1$：$\\text{nextval}[1] = 0$。',
            '$j = 2$：$k = 1$，$T_2$ = `b` ≠ $T_1$ = `a`，取 $\\text{next}[2] = 1$。',
            '$j = 3$：$k = 1$，$T_3$ = `a` $= T_1$，取 $\\text{nextval}[1] = 0$。',
            '$j = 4$：$k = 2$，$T_4$ = `b` $= T_2$，取 $\\text{nextval}[2] = 1$。',
            '$j = 5$：$k = 3$，$T_5$ = `a` $= T_3$，取 $\\text{nextval}[3] = 0$。',
            '$j = 6$：$k = 4$，$T_6$ = `a` ≠ $T_4$ = `b`，取 $\\text{next}[6] = 4$。',
          ],
          answer: 'nextval $= 0,1,0,1,0,4$。',
        },
        {
          kind: 'quiz',
          mode: 'fill',
          id: 'q-nextval',
          title: '小测 · 求 nextval',
          question: '模式串 $T$ = `abcabc`，其 next $= 0,1,1,1,2,3$。按本章约定写出 nextval，6 个数字依次连写。',
          accept: ['011011', '0,1,1,0,1,1', '0 1 1 0 1 1', '0，1，1，0，1，1', '0、1、1、0、1、1'],
          placeholder: '如 010104',
          explanation: '$j = 2, 3$：$T_j$ 与 $T_1$ 不等，保持 1、1；$j = 4$：$T_4 = T_1$ = `a`，取 $\\text{nextval}[1] = 0$；$j = 5$：$T_5 = T_2$ = `b`，取 $\\text{nextval}[2] = 1$；$j = 6$：$T_6 = T_3$ = `c`，取 $\\text{nextval}[3] = 1$。结果 $0,1,1,0,1,1$。',
        },
        {
          kind: 'explain',
          id: 'complexity',
          title: '复杂度：为什么是 O(m+n)',
          body: `- **求 next**（或 nextval）：只扫描模式串，时间 $O(m)$；
- **匹配**：主串指针 $i$ 只增不减，最多走 $n$ 步；每次失配 $j$ 会减小，而 $j$ 的增加总量不超过 $n$，所以失配回退的总次数也不超过 $n$，匹配时间 $O(n)$；
- 合计 **$O(m + n)$**。

对比：朴素算法最坏 $O(nm)$；但一般情况下它的实际执行时间也接近 $O(m+n)$，所以至今仍常用。KMP 的优势在于主串指针不回退，在模式串与主串有很多"部分匹配"时尤其明显。nextval 只是减少无效比较，**不改变**时间复杂度的阶。`,
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-complexity',
          title: '小测 · 说法辨析',
          question: '主串长 $n$、模式串长 $m$。下列关于模式匹配的说法中，**错误**的是',
          options: [
            'KMP 匹配过程中，主串指针 $i$ 不会回退',
            'next 数组只与模式串有关，与主串无关',
            '用 nextval 代替 next，可以把 KMP 的时间复杂度从 $O(nm)$ 降到 $O(m+n)$',
            '朴素模式匹配算法在最坏情况下的时间复杂度为 $O(nm)$',
          ],
          answer: 2,
          explanation: '用 next 的 KMP 已经是 $O(m+n)$；nextval 只是去掉一些注定失配的比较，常数变小，阶不变。其余三项都正确。',
        },
        {
          kind: 'summary',
          id: 'sum',
          title: '本课小结',
          points: [
            '匹配规则：相等则 $i, j$ 同进；失配则 $i$ 不动、$j = \\text{next}[j]$；$j = 0$ 时 $i, j$ 同进。',
            '第 $j$ 位失配时模式串右移 $j - \\text{next}[j]$ 位；比较次数逐次数，失配那次也算。',
            'nextval：$T_j = T_{\\text{next}[j]}$ 时取 $\\text{nextval}[\\text{next}[j]]$，否则取 $\\text{next}[j]$；$\\text{nextval}[1] = 0$。',
            '时间复杂度：求 next $O(m)$，匹配 $O(n)$，合计 $O(m+n)$；朴素最坏 $O(nm)$。',
            '下标从 0、$\\text{next}[0] = -1$ 的题目：next 与 nextval 都是本章结果每个减 1。',
          ],
        },
      ],
    },
  ],
}
