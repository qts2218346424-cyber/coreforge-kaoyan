export interface AlgorithmQuestion {
  id: string
  year: number
  questionNumber: number
  title: string
  score: number
  difficulty: '基础' | '中等' | '挑战'
  tags: string[]
  dataStructureType: '链表' | '数组' | '二叉树' | '图' | '查找'
  fullPrompt: string
  headerDef: string
  starterCode: string
  starterIdea?: string
  optimalIdea: string
  optimalCode: string
  timeComplexity: string
  spaceComplexity: string
  bruteForceAnalysis: string
  keyTestCases: Array<{ input: string; output: string }>
}

export const ALGORITHM_QUESTIONS_408: AlgorithmQuestion[] = [
  {
    id: '408-2009',
    year: 2009,
    questionNumber: 42,
    title: '单链表中查找倒数第 k 个位置结点',
    score: 15,
    difficulty: '基础',
    tags: ['双指针', '快慢指针', '单链表', '2009统考'],
    dataStructureType: '链表',
    fullPrompt: `已知一个带有表头结点的单链表，结点结构为 (data, link)。假设该链表只给出了头指针 list。在不改变链表的前提下，请设计一个尽可能高效的算法，查找链表中倒数第 k 个位置上的结点（k 为正整数）。
若查找成功，算法输出该结点的 data 域的值，并返回 1；否则，只返回 0。

要求：
(1) 简述算法的基本设计思想；
(2) 详细描述算法的步骤（程序流程）；
(3) 根据设计思想，采用 C 或 C++ 语言描述算法，关键之处给出简要注释；
(4) 说明你所设计的算法的时间复杂度和空间复杂度。`,
    headerDef: `typedef struct LNode {
    int data;
    struct LNode *link;
} LNode, *LinkList;`,
    starterCode: `// 408 统考 2009 算法设计题
// 若查找成功，输出结点 data 域的值并返回 1；否则返回 0
int Search_k(LinkList list, int k) {
    // 请在此处实现你的核心算法
    
}`,
    optimalIdea: `采用双指针（快慢指针）一次遍历算法：
1. 定义两个指针 p 和 q，初值均指向链表的第一个有效结点（即头结点的后继结点 list->link）；
2. 先让指针 p 沿着链表向前移动 k 个结点；若移动过程中遇到 NULL（说明链表长度小于 k），则查找失败，直接返回 0；
3. 指针 p 移动到第 k 个结点后，指针 p 和 q 同时向前同步单步移动；
4. 当 p 移动到链表最后一个结点（即 p->link == NULL）时，指针 q 刚好指向倒数第 k 个结点；
5. 输出 q->data 并返回 1。`,
    optimalCode: `int Search_k(LinkList list, int k) {
    if (list == NULL || list->link == NULL || k <= 0) return 0;
    
    LNode *p = list->link;
    LNode *q = list->link;
    int count = 0;
    
    // 指针 p 先向前移动 k 步
    while (p != NULL) {
        if (count < k) {
            count++;
        } else {
            q = q->link; // p 走了 k 步后，q 开始同步后移
        }
        p = p->link;
    }
    
    // 若链表长度小于 k，查找失败
    if (count < k) {
        return 0;
    }
    
    // 此时 q 即为倒数第 k 个结点
    printf("倒数第 %d 个结点的值为: %d\\n", k, q->data);
    return 1;
}`,
    timeComplexity: '时间复杂度为 O(n)，只需遍历链表一次即可定位；',
    spaceComplexity: '空间复杂度为 O(1)，仅使用辅助指针变量 p 与 q。',
    bruteForceAnalysis: '若先完整遍历一遍计算链表总长 L，再二次遍历到第 L-k+1 个结点：时间复杂度仍为 O(n) 但需遍历两遍，阅卷通常扣 1~2 分；若使用辅助数组存储全部结点，空间复杂度退化为 O(n)，扣 3 分。',
    keyTestCases: [
      { input: '链表: 1 -> 2 -> 3 -> 4 -> 5, k = 2', output: '输出: 4, 返回 1' },
      { input: '链表: 1 -> 2, k = 5 (k > 链表长)', output: '返回 0 (查找失败)' },
    ]
  },
  {
    id: '408-2010',
    year: 2010,
    questionNumber: 42,
    title: '循环左移数组中元素 p 个位置',
    score: 13,
    difficulty: '中等',
    tags: ['数组逆置', '空间原地换算法', '2010统考'],
    dataStructureType: '数组',
    fullPrompt: `设将 n (n > 1) 个整数存放到一维数组 R 中。试设计一个在时间和空间两方面都尽可能高效的算法。将 R 中保存的序列循环左移 p (0 < p < n) 个位置，即将 R 中的数据由 (X_0, X_1, ..., X_{n-1}) 变换为 (X_p, X_{p+1}, ..., X_{n-1}, X_0, X_1, ..., X_{p-1})。

要求：
(1) 给出算法的基本设计思想；
(2) 根据设计思想，采用 C 或 C++ 语言描述算法，关键之处给出简要注释；
(3) 说明你所设计的算法的时间复杂度和空间复杂度。`,
    headerDef: `// 数组循环左移，n 为数组长度，p 为左移步数 (0 < p < n)`,
    starterCode: `// 辅助逆置函数与主移位函数
void Reverse(int R[], int from, int to) {
    // 逆置数组 R 中下标从 from 到 to 的部分
}

void LeftShift(int R[], int n, int p) {
    // 请在此处实现循环左移核心逻辑
    
}`,
    optimalIdea: `采用“三次逆置法”（原地逆转）：
将原数组视为两部分 A = R[0 ... p-1] 和 B = R[p ... n-1]，即原序列为 AB，目标序列为 BA。
根据线性代数求逆性质 (A^{-1} B^{-1})^{-1} = BA：
1. 先将前 p 个元素 A 逆置，得到 A^{-1}；
2. 再将后 n-p 个元素 B 逆置，得到 B^{-1}；
3. 最后将整个数组全部逆置 (A^{-1} B^{-1})^{-1}，即得到 BA。`,
    optimalCode: `void Reverse(int R[], int from, int to) {
    int temp;
    while (from < to) {
        temp = R[from];
        R[from] = R[to];
        R[to] = temp;
        from++;
        to--;
    }
}

void LeftShift(int R[], int n, int p) {
    if (p <= 0 || p >= n) return;
    
    // 1. 逆置前 p 个元素: R[0 ... p-1]
    Reverse(R, 0, p - 1);
    // 2. 逆置后 n-p 个元素: R[p ... n-1]
    Reverse(R, p, n - 1);
    // 3. 整体逆置全部元素: R[0 ... n-1]
    Reverse(R, 0, n - 1);
}`,
    timeComplexity: '时间复杂度为 O(n)，Reverse 分别耗时 p/2, (n-p)/2, n/2 次交换，总次数约 n 次；',
    spaceComplexity: '空间复杂度为 O(1)，原地交换，仅占用临时变量 temp。',
    bruteForceAnalysis: '若开辟一个大小为 p 或 n 的辅助数组暂存数据再写回：空间复杂度为 O(p) 或 O(n)，违反统考“空间尽可能高效”要求，阅卷扣 3~4 分；若每次循环左移 1 位，循环 p 次：时间复杂度退化为 O(p*n)，阅卷扣 4~5 分。',
    keyTestCases: [
      { input: 'R = [1, 2, 3, 4, 5, 6, 7], n = 7, p = 3', output: 'R 变为 [4, 5, 6, 7, 1, 2, 3]' },
    ]
  },
  {
    id: '408-2011',
    year: 2011,
    questionNumber: 42,
    title: '求两个等长升序序列合并后的中位数',
    score: 15,
    difficulty: '挑战',
    tags: ['二分查找', '折半剪枝', '2011统考'],
    dataStructureType: '数组',
    fullPrompt: `一个长度为 L (L >= 1) 的升序序列 S，处在第 ⌈L/2⌉ 个位置的数称为 S 的中位数。例如序列 S1 = (11, 13, 15, 17, 19)，中位数为 15。
现有两个等长升序序列 A 和 B，试设计一个在时间和空间两方面都尽可能高效的算法，找出两个升序序列 A 和 B 归并后的中位数。

要求：
(1) 给出算法的基本设计思想；
(2) 根据设计思想，采用 C 或 C++ 语言描述算法，关键之处给出简要注释；
(3) 说明你所设计的算法的时间复杂度和空间复杂度。`,
    headerDef: `// A 和 B 分别为升序数组，n 为序列长度`,
    starterCode: `int FindMedian(int A[], int B[], int n) {
    // 请在此处实现寻找两个等长序列中位数的核心算法
    
}`,
    optimalIdea: `采用折半查找（二分剪枝剪除不可能区间）：
分别求出序列 A 和 B 的中位数 a 和 b：
1. 若 a == b，则该数即为两序列合并后的中位数，直接返回；
2. 若 a < b，舍弃 A 中较小的一半（包含 a 之前部分）以及 B 中较大的一半（包含 b 之后部分）；
3. 若 a > b，舍弃 A 中较大的一半以及 B 中较小的一半；
4. 保持每次舍弃的两段长度相等，在保留的子序列中重复上述过程，直到子序列长度缩小为 1 为止。`,
    optimalCode: `int FindMedian(int A[], int B[], int n) {
    int s1 = 0, d1 = n - 1; // A 序列的左右边界
    int s2 = 0, d2 = n - 1; // B 序列的左右边界
    int m1, m2;
    
    while (s1 < d1 && s2 < d2) {
        m1 = s1 + (d1 - s1) / 2;
        m2 = s2 + (d2 - s2) / 2;
        
        if (A[m1] == B[m2]) {
            return A[m1];
        }
        
        if (A[m1] < B[m2]) {
            // A 的中位数小于 B 的中位数，舍弃 A 的前半段和 B 的后半段
            if ((s1 + d1) % 2 == 0) { // 元素个数为奇数
                s1 = m1;
                d2 = m2;
            } else { // 元素个数为偶数
                s1 = m1 + 1;
                d2 = m2;
            }
        } else {
            // A 的中位数大于 B 的中位数，舍弃 A 的后半段和 B 的前半段
            if ((s1 + d1) % 2 == 0) {
                d1 = m1;
                s2 = m2;
            } else {
                d1 = m1;
                s2 = m2 + 1;
            }
        }
    }
    
    return A[s1] < B[s2] ? A[s1] : B[s2];
}`,
    timeComplexity: '时间复杂度为 O(log_2 n)，每次二分排除一半元素；',
    spaceComplexity: '空间复杂度为 O(1)，仅使用常数个指针与中点索引。',
    bruteForceAnalysis: '若使用双指针归并扫描到第 n 个元素：时间复杂度为 O(n)，空间复杂度 O(1)，这是良好的次优解，阅卷通常给 10~11 分（扣 4~5 分）；若开辟 2n 数组完整归并再取中位数，空间 O(n) 时间 O(n)，扣 6 分。',
    keyTestCases: [
      { input: 'A = [11, 13, 15, 17, 19], B = [2, 4, 6, 8, 20]', output: '中位数 = 11' },
      { input: 'A = [1, 3, 5], B = [2, 4, 6]', output: '中位数 = 3' },
    ]
  },
  {
    id: '408-2012',
    year: 2012,
    questionNumber: 42,
    title: '查找两个单链表共同后缀的起始位置',
    score: 13,
    difficulty: '基础',
    tags: ['双指针', '单链表对齐', '公共后缀', '2012统考'],
    dataStructureType: '链表',
    fullPrompt: `假定采用带头结点的单链表保存单词，当两个单词有相同的后缀时，可共享相同的后缀存储空间。例如，“loading”和“being”共用后缀 “ing”。
设 str1 和 str2 分别指向两个单词所在单链表的头结点，链表结点结构为 [data | next]。请设计一个时间上尽可能高效的算法，找出由 str1 和 str2 所指的两个链表共同后缀的起始位置（结点指针 p）。

要求：
(1) 给出算法的基本设计思想；
(2) 根据设计思想，采用 C 或 C++ 或 Java 语言描述算法，关键之处给出简要注释；
(3) 说明你所设计的算法的时间复杂度。`,
    headerDef: `typedef struct Node {
    char data;
    struct Node *next;
} SNode;`,
    starterCode: `// 408 统考 2012 第42题
// 找出 str1 和 str2 所指单链表共同后缀的起始结点指针
SNode* find_addr(SNode *str1, SNode *str2) {
    // 请在此处实现你的核心算法
    
}`,
    optimalIdea: `采用“求长差对齐双指针”算法：
1. 分别遍历两个单链表，求出 str1 和 str2 的有效长度 m 和 n；
2. 令较长链表的指针 p（或 q）先沿着链表前进 |m - n| 步，使 p 和 q 距表尾的剩余长度相等；
3. 随后 p 和 q 同步每次向前移动 1 步，并不断比较指针地址 p == q；
4. 当 p 与 q 首次指向同一个结点（地址相等而非仅字符相等）时，该结点即为共同后缀的起始位置。`,
    optimalCode: `int listlen(SNode *head) {
    int len = 0;
    while (head->next != NULL) {
        len++;
        head = head->next;
    }
    return len;
}

SNode* find_addr(SNode *str1, SNode *str2) {
    if (str1 == NULL || str2 == NULL) return NULL;
    int m = listlen(str1);
    int n = listlen(str2);
    
    SNode *p = str1->next;
    SNode *q = str2->next;
    
    // 较长链表先走长度差步，实现尾部对齐
    for (; m > n; m--) p = p->next;
    for (; n > m; n--) q = q->next;
    
    // 同步推进查找第一个地址相同的共享结点
    while (p != NULL && p != q) {
        p = p->next;
        q = q->next;
    }
    return p;
}`,
    timeComplexity: '时间复杂度为 O(m + n)（或 O(max(m, n))），只需遍历求长与对齐同步扫描各一趟；',
    spaceComplexity: '空间复杂度为 O(1)，仅使用常数个指针与长度计数器。',
    bruteForceAnalysis: '若对链表 str1 的每个结点都在 str2 中从头查找匹配指针：时间复杂度 O(m * n)，违背时间高效要求扣 4~5 分；若误写成比较 `p->data == q->data` 而不是比较指针地址 `p == q`，属于概念性错误扣 3~4 分（如 "god" 和 "dad" 字符相同但节点地址并未共享）。',
    keyTestCases: [
      { input: 'str1: head -> l -> o -> a -> d -> [i -> n -> g], str2: head -> b -> e -> [i -> n -> g]', output: '返回节点 i 的指针 p' },
      { input: '两单词无共享后缀结点', output: '返回 NULL' },
    ]
  },
  {
    id: '408-2013',
    year: 2013,
    questionNumber: 41,
    title: '寻找数组中出现次数超过一半的主元素',
    score: 13,
    difficulty: '中等',
    tags: ['摩尔投票法', '主元素', '2013统考'],
    dataStructureType: '数组',
    fullPrompt: `已知一个整数序列 A = (a_0, a_1, ..., a_{n-1})，其中 0 <= a_i < n (0 <= i < n)。若存在 a_{p1} = a_{p2} = ... = a_{pm} = x 且 m > n/2 (0 <= pk < n, 1 <= k <= m)，则称 x 为 A 的主元素。例如 A = (0, 5, 5, 3, 5, 7, 5, 5)，5 为主元素；而 (0, 5, 5, 3, 5, 1, 5, 7) 则没有主元素。
假设 A 中的 n 个元素保存在一个一维数组中，请设计一个在时间和空间两方面都尽可能高效的算法，找出 A 的主元素。若存在主元素，输出该元素；否则输出 -1。

要求：
(1) 给出算法的基本设计思想；
(2) 根据设计思想，采用 C 或 C++ 语言描述算法，关键之处给出简要注释；
(3) 说明你所设计的算法的时间复杂度和空间复杂度。`,
    headerDef: `// n 为数组长度，返回主元素的值，若无则返回 -1`,
    starterCode: `int MajorityElement(int A[], int n) {
    // 请在此处实现寻找主元素的核心算法
    
}`,
    optimalIdea: `采用“摩尔投票法”（Boyer-Moore 投票算法）：
1. 选取候选主元素：让第一个元素作为候选 candidate，计数器 count = 1；
2. 向后遍历数组：若当前元素等于 candidate，count++；若不等于，count--；
3. 当 count 降为 0 时，将当前元素设为新的 candidate，重置 count = 1；
4. 遍历完成后，candidate 即为唯一可能的主元素；
5. 第二次扫描验证：重新统计 candidate 出现的实际次数，若大于 n/2 则返回 candidate，否则返回 -1。`,
    optimalCode: `int MajorityElement(int A[], int n) {
    if (n <= 0) return -1;
    
    int candidate = A[0];
    int count = 1;
    
    // 第一阶段：寻找候选主元素
    for (int i = 1; i < n; i++) {
        if (A[i] == candidate) {
            count++;
        } else {
            count--;
            if (count == 0) {
                candidate = A[i];
                count = 1;
            }
        }
    }
    
    // 第二阶段：验证候选元素出现的实际次数
    int actualCount = 0;
    for (int i = 0; i < n; i++) {
        if (A[i] == candidate) {
            actualCount++;
        }
    }
    
    if (actualCount > n / 2) {
        return candidate;
    }
    return -1;
}`,
    timeComplexity: '时间复杂度为 O(n)，只需遍历数组两次；',
    spaceComplexity: '空间复杂度为 O(1)，仅使用 candidate 与 count 两个整型变量。',
    bruteForceAnalysis: '若开辟大小为 n 的哈希/计数数组：空间复杂度 O(n)，因题干已限制 0 <= a_i < n，此解法可给 10~11 分（扣 2~3 分）；若双重循环统计每个元素频率：时间复杂度 O(n^2)，属于严重暴力解，给 4~6 分；若先排序再验证，时间复杂度 O(n log n)，给 8~9 分。',
    keyTestCases: [
      { input: 'A = [0, 5, 5, 3, 5, 7, 5, 5], n = 8', output: '返回 5 (主元素)' },
      { input: 'A = [0, 5, 5, 3, 5, 1, 5, 7], n = 8', output: '返回 -1 (无主元素)' },
    ]
  },
  {
    id: '408-2014',
    year: 2014,
    questionNumber: 41,
    title: '计算二叉树的带权路径长度（WPL）',
    score: 13,
    difficulty: '基础',
    tags: ['二叉树', '先序遍历', '递归', 'WPL', '2014统考'],
    dataStructureType: '二叉树',
    fullPrompt: `二叉树的带权路径长度（WPL）是二叉树中所有叶结点的带权路径长度之和。给定一棵二叉树 T，采用二叉链表存储，结点结构为 [left | weight | right]，其中叶结点的 weight 域保存该结点的非负权值。设 root 为指向 T 的根结点的指针，请设计求 T 的 WPL 的算法。

要求：
(1) 给出算法的基本设计思想；
(2) 使用 C 或 C++ 语言，给出二叉树结点的数据类型定义；
(3) 根据设计思想，采用 C 或 C++ 语言描述算法，关键之处给出简要注释。`,
    headerDef: `typedef struct BiTNode {
    int weight;
    struct BiTNode *left, *right;
} BiTNode, *BiTree;`,
    starterCode: `// 408 统考 2014 第41题
// 递归计算二叉树带权路径长度 WPL
int wpl_PreOrder(BiTree root, int deep) {
    // 请在此处实现你的核心递归或层次遍历算法
    
}

int WPL(BiTree root) {
    return wpl_PreOrder(root, 0);
}`,
    optimalIdea: `采用先序递归遍历传递深度参数（或使用队列层次遍历）：
1. 设静态全局变量 wpl 累加总权值路径长（或直接作为函数返回值累加）；
2. 从根结点出发传入初始深度 deep = 0；
3. 若当前结点为叶结点（left == NULL && right == NULL），将 weight * deep 累加到 wpl 中；
4. 若当前结点非空且非叶结点，递归遍历其左、右子树，传入深度 deep + 1；
5. 遍历结束后返回累计和即为 WPL。`,
    optimalCode: `int wpl_PreOrder(BiTree root, int deep) {
    if (root == NULL) return 0;
    
    // 若为叶结点，返回当前结点的带权路径长度 weight * deep
    if (root->left == NULL && root->right == NULL) {
        return root->weight * deep;
    }
    
    // 非叶结点则递归累加左右子树的 WPL（深度加 1）
    return wpl_PreOrder(root->left, deep + 1) + wpl_PreOrder(root->right, deep + 1);
}

int WPL(BiTree root) {
    return wpl_PreOrder(root, 0);
}`,
    timeComplexity: '时间复杂度为 O(n)，每个结点仅被访问一次；',
    spaceComplexity: '空间复杂度为 O(h)（最坏 O(n)），为递归工作栈深度（h 为树高）。',
    bruteForceAnalysis: '若使用非递归层次遍历需要手动构造循环队列代码较多，易遗漏队满或每层界限更新导致扣分；递归时注意判断叶结点条件为 `left == NULL && right == NULL`，不要误算分支结点的 weight。',
    keyTestCases: [
      { input: '根(第0层)->左叶(权2), 右分支(第1层)->左叶(权3), 右叶(权5)', output: 'WPL = 2*1 + 3*2 + 5*2 = 18' },
    ]
  },
  {
    id: '408-2015',
    year: 2015,
    questionNumber: 41,
    title: '删除单链表中绝对值相等的多余结点',
    score: 15,
    difficulty: '基础',
    tags: ['单链表去重', '空间换时间', '2015统考'],
    dataStructureType: '链表',
    fullPrompt: `用单链表保存 m 个整数，结点的结构为 [data | link]，且 |data| <= n（n 为正整数）。现要求设计一个时间复杂度尽可能高效的算法，对于链表中 data 的绝对值相等的结点，仅保留第一次出现的结点而删除其余绝对值相等的结点。
例如：head -> 头结点 -> 21 -> -15 -> -15 -> -7 -> 15 -> ^，删除后为 head -> 头结点 -> 21 -> -15 -> -7 -> ^。

要求：
(1) 给出算法的基本设计思想；
(2) 使用 C 或 C++ 语言，给出单链表结点的数据类型定义；
(3) 根据设计思想，采用 C 或 C++ 语言描述算法，关键之处给出简要注释；
(4) 说明你所设计算法的时间复杂度和空间复杂度。`,
    headerDef: `typedef struct Node {
    int data;
    struct Node *link;
} NODE, *LinkList;`,
    starterCode: `// 408 统考 2015 第41题
// 仅保留链表中首次出现的绝对值结点，删去其余绝对值相等的结点
void func(LinkList head, int n) {
    // 请在此处实现你的核心算法
    
}`,
    optimalIdea: `核心思路是“用空间换时间”：
由于已知 |data| <= n，可以开辟一个大小为 n+1 的辅助整型标记数组 q，全部初始化为 0：
1. 用指针 p 遍历链表（p 初始指向头结点，通过 p->link 访问待检查结点）；
2. 计算当前结点数值的绝对值 m = abs(p->link->data)；
3. 若 q[m] == 0，说明该绝对值首次出现，令 q[m] = 1 并让 p 后移一步；
4. 若 q[m] == 1，说明此前已保留过相同绝对值结点，令 r = p->link，将 p->link = r->link 摘除该结点并 free(r)；
5. 遍历结束释放辅助数组 q。`,
    optimalCode: `#include <stdlib.h>

void func(LinkList head, int n) {
    if (head == NULL || n < 0) return;
    
    // 分配并清零长度为 n+1 的标记数组
    int *q = (int *)calloc(n + 1, sizeof(int));
    NODE *p = head;
    NODE *r;
    int m;
    
    while (p->link != NULL) {
        m = p->link->data > 0 ? p->link->data : -(p->link->data);
        if (q[m] == 0) {
            q[m] = 1;       // 首次出现，做标记并保留
            p = p->link;
        } else {
            // 重复绝对值，摘除并释放结点空间
            r = p->link;
            p->link = r->link;
            free(r);
        }
    }
    free(q);
}`,
    timeComplexity: '时间复杂度为 O(m)（单趟遍历链表，加上初始化 O(n) 可写作 O(m + n)）；',
    spaceComplexity: '空间复杂度为 O(n)，使用了大小为 n+1 的辅助数组 q。',
    bruteForceAnalysis: '若不使用辅助数组而是双重循环逐个向后删重：时间复杂度退化为 O(m^2)，严重违背“时间复杂度尽可能高效”的要求，阅卷会扣 5~6 分；若删除结点后忘记使用 `free(r)` 释放空间或断链错误，扣 1~2 分。',
    keyTestCases: [
      { input: 'head -> [21 -> -15 -> -15 -> -7 -> 15], n = 30', output: 'head -> [21 -> -15 -> -7]' },
    ]
  },
  {
    id: '408-2016',
    year: 2016,
    questionNumber: 43,
    title: '划分集合使元素数差最小且元素和差最大',
    score: 15,
    difficulty: '挑战',
    tags: ['快排划分', '第k小元素', '数组', '2016统考'],
    dataStructureType: '数组',
    fullPrompt: `已知由 n (n >= 2) 个正整数构成的集合 A = {a_k | 0 <= k < n}，将其划分为两个不相交的子集 A1 和 A2，元素个数分别是 n1 和 n2，A1 和 A2 中元素之和分别为 S1 和 S2。设计一个尽可能高效的划分算法，满足 |n1 - n2| 最小且 |S1 - S2| 最大。

要求：
(1) 给出算法的基本设计思想；
(2) 根据设计思想，采用 C 或 C++ 语言描述算法，关键之处给出简要注释；
(3) 说明你所设计算法的平均时间复杂度和空间复杂度。`,
    headerDef: `// 数组 a[] 保存 n 个正整数，函数返回最大子集和之差 |S2 - S1|`,
    starterCode: `// 408 统考 2016 第43题
int setPartition(int a[], int n) {
    // 请在此处使用快速选择/划分思想实现你的核心算法
    
}`,
    optimalIdea: `要使 |n1 - n2| 最小，需将 n 个元素按 ⌊n/2⌋ 和 ⌈n/2⌉ 对半切分；要同时使 |S1 - S2| 最大，则应让最小的 ⌊n/2⌋ 个数归入 A1，其余较大的数归入 A2。
无需完全排序！利用快速排序的 Partition 枢轴划分思想寻找下标 k = ⌊n/2⌋ - 1（即第 ⌊n/2⌋ 小的元素）：
1. 选取枢轴 pivot 进行一次 Partition，得到其最终下标 idx；
2. 若 idx == ⌊n/2⌋ - 1，则左边恰为最小的 ⌊n/2⌋ 个元素，划分完成！
3. 若 idx < ⌊n/2⌋ - 1，仅对右半区继续 Partition；反之仅对左半区继续 Partition；
4. 最后分别累加两段元素和并计算 S2 - S1。`,
    optimalCode: `int setPartition(int a[], int n) {
    int pivotkey, low = 0, high = n - 1, low0 = 0, high0 = n - 1;
    int flag = 1, k = n / 2;
    int s1 = 0, s2 = 0;
    
    while (flag) {
        pivotkey = a[low]; // 选择枢轴
        while (low < high) {
            while (low < high && a[high] >= pivotkey) --high;
            if (low != high) a[low] = a[high];
            while (low < high && a[low] <= pivotkey) ++low;
            if (low != high) a[high] = a[low];
        }
        a[low] = pivotkey;
        
        if (low == k - 1) {
            flag = 0; // 已将前 n/2 小元素划分至左侧，终止
        } else if (low < k - 1) {
            low0 = ++low;
            high = high0;
        } else {
            high0 = --high;
            low = low0;
        }
    }
    
    for (int i = 0; i < k; i++) s1 += a[i];
    for (int i = k; i < n; i++) s2 += a[i];
    return s2 - s1;
}`,
    timeComplexity: '平均时间复杂度为 O(n)（仅在一侧子区间继续划分，T(n) = T(n/2) + O(n)）；',
    spaceComplexity: '空间复杂度为 O(1)，采用迭代方式原地划分，无递归栈开销。',
    bruteForceAnalysis: '若直接调用快速排序或归并排序完整排序后平分：时间复杂度为 O(n log_2 n)，阅卷通常扣 2~3 分；若使用冒泡或选择排序 O(n^2)，扣 5~6 分。注意审题要求返回两个子集和的差值或完成数组分段。',
    keyTestCases: [
      { input: 'a = [4, 1, 9, 2, 7, 5], n = 6', output: 'A1={1,2,4}, A2={5,7,9}, 返回 |S1-S2| = 14' },
    ]
  },
  {
    id: '408-2017',
    year: 2017,
    questionNumber: 41,
    title: '将表达式二叉树转换为等价的中缀表达式',
    score: 15,
    difficulty: '中等',
    tags: ['二叉树', '中序遍历', '表达式树', '2017统考'],
    dataStructureType: '二叉树',
    fullPrompt: `请设计一个算法，将给定的表达式树（二叉树）转换为等价的中缀表达式（通过括号反映操作符的计算次序）并输出。
例如，若表达式树依次对应 (a+b)*(c*(-d)) 与 (a*b)+(-(c-d))，算法应输出对应的等价带括号中缀表达式。

要求：
(1) 给出算法的基本设计思想；
(2) 根据设计思想，采用 C 或 C++ 语言描述算法，关键之处给出简要注释。`,
    headerDef: `typedef struct node {
    char data[10];      // 存储操作数或操作符
    struct node *left, *right;
} BTree;`,
    starterCode: `// 408 统考 2017 第41题
// 利用树深度参数控制括号输出的中序遍历
void BtreeToExp(BTree *root, int deep) {
    // 请在此处实现你的核心算法
    
}

void BtreeToE(BTree *root) {
    BtreeToExp(root, 1);
}`,
    optimalIdea: `采用带深度参数的中序遍历：
表达式树的中序遍历结果就是中缀序列。为反映优先级且避免最外层产生冗余括号：
1. 若当前结点为空，直接返回；
2. 若当前结点是叶结点（left == NULL && right == NULL），说明是操作数，无需括号，直接输出 root->data；
3. 若当前结点是非叶结点（运算符）：
   - 当深度 deep > 1（即不是整个表达式的根结点）时，先输出左括号 '('；
   - 递归访问左子树（deep + 1），输出当前结点运算符 root->data，再递归访问右子树（deep + 1）；
   - 当深度 deep > 1 时，最后输出右括号 ')'。`,
    optimalCode: `#include <stdio.h>

void BtreeToExp(BTree *root, int deep) {
    if (root == NULL) return;
    
    // 叶结点为操作数，直接输出
    if (root->left == NULL && root->right == NULL) {
        printf("%s", root->data);
    } else {
        // 非根节点的分支结点（子表达式）外侧加括号
        if (deep > 1) printf("(");
        BtreeToExp(root->left, deep + 1);
        printf("%s", root->data);
        BtreeToExp(root->right, deep + 1);
        if (deep > 1) printf(")");
    }
}

void BtreeToE(BTree *root) {
    BtreeToExp(root, 1); // 根结点深度为 1
}`,
    timeComplexity: '时间复杂度为 O(n)，需访问二叉树每个结点一次；',
    spaceComplexity: '空间复杂度为 O(h)（最坏 O(n)），为递归调用栈深度。',
    bruteForceAnalysis: '本题无需判断运算符具体优先级并去冗余括号，统一对非根且非叶的分支结点加括号即可得满分！常见错误是给整棵树最外层也加上了括号（即忘记区分 deep > 1），或给单独的叶子节点也加了括号（如 `(a)+(b)`），均会被扣 2~3 分。',
    keyTestCases: [
      { input: '根 *, 左子树 +, 右子树 *(c, -(NULL, d))', output: '(a+b)*(c*(-d))' },
      { input: '根 +, 左子树 *, 右子树 -(NULL, -(c, d))', output: '(a*b)+(-(c-d))' },
    ]
  },
  {
    id: '408-2018',
    year: 2018,
    questionNumber: 41,
    title: '找出数组中未出现的最小正整数',
    score: 13,
    difficulty: '中等',
    tags: ['哈希映射', '空间原地利用', '2018统考'],
    dataStructureType: '数组',
    fullPrompt: `给定一个含 n (n >= 1) 个整数的数组，请设计一个在时间上尽可能高效的算法，找出数组中未出现的最小正整数。
例如，数组 {-5, 3, 2, 3} 中未出现的最小正整数是 1；数组 {1, 2, 3} 中未出现的最小正整数是 4。

要求：
(1) 给出算法的基本设计思想；
(2) 根据设计思想，采用 C 或 C++ 语言描述算法，关键之处给出简要注释；
(3) 说明你所设计的算法的时间复杂度和空间复杂度。`,
    headerDef: `// n 为数组长度，返回未出现的最小正整数`,
    starterCode: `int FindMissMin(int A[], int n) {
    // 请在此处实现你的核心算法
    
}`,
    optimalIdea: `核心数学性质：长度为 n 的数组中，未出现的最小正整数必定在 [1, n+1] 范围内。
1. 开辟一个长度为 n 的标记数组 B，初值全置为 0；
2. 遍历原数组 A，若 A[i] 落在 1 到 n 之间，则令 B[A[i]-1] = 1 标记该正整数已出现；
3. 顺序遍历标记数组 B，找到第一个为 0 的位置 i，则未出现的最小正整数即为 i + 1；
4. 若 B 中所有元素均为 1，则未出现的最小正整数为 n + 1。`,
    optimalCode: `#include <stdlib.h>
#include <string.h>

int FindMissMin(int A[], int n) {
    // 分配标记数组，标记 1 到 n 是否出现
    int *B = (int *)malloc(sizeof(int) * n);
    memset(B, 0, sizeof(int) * n);
    
    // 遍历原数组进行标记
    for (int i = 0; i < n; i++) {
        if (A[i] > 0 && A[i] <= n) {
            B[A[i] - 1] = 1;
        }
    }
    
    // 查找未出现的最小正整数
    int i;
    for (i = 0; i < n; i++) {
        if (B[i] == 0) break;
    }
    
    free(B);
    return i + 1;
}`,
    timeComplexity: '时间复杂度为 O(n)，遍历数组 A 与 B 各一次；',
    spaceComplexity: '空间复杂度为 O(n)，辅助标记数组 B 占用 n 个空间（统考官方标答解法）。',
    bruteForceAnalysis: '若先进行排序（如快速排序）再遍历：时间复杂度为 O(n log n)，题目明确强调“在时间上尽可能高效”，排序解法阅卷扣 2~3 分；若从 1 开始逐个判断是否存在于数组中，时间复杂度 O(n^2)，扣 5~6 分。',
    keyTestCases: [
      { input: 'A = [-5, 3, 2, 3], n = 4', output: '返回 1' },
      { input: 'A = [1, 2, 3], n = 3', output: '返回 4' },
    ]
  },
  {
    id: '408-2019',
    year: 2019,
    questionNumber: 41,
    title: '单链表原地交替重排（a1, an, a2, an-1...）',
    score: 13,
    difficulty: '挑战',
    tags: ['单链表', '快慢指针', '原地逆置', '归并', '2019统考'],
    dataStructureType: '链表',
    fullPrompt: `设线性表 L = (a_1, a_2, a_3, ..., a_{n-2}, a_{n-1}, a_n) 采用带头结点的单链表保存，链表中结点定义如下。请设计一个空间复杂度为 O(1) 且在时间上尽可能高效的算法，重新排列 L 中的各结点，得到线性表 L' = (a_1, a_n, a_2, a_{n-1}, a_3, a_{n-2}, ...)。

要求：
(1) 给出算法的基本设计思想；
(2) 根据设计思想，采用 C 或 C++ 语言描述算法，关键之处给出简要注释；
(3) 说明你所设计算法的时间复杂度。`,
    headerDef: `typedef struct node {
    int data;
    struct node *next;
} NODE;`,
    starterCode: `// 408 统考 2019 第41题
// 空间复杂度 O(1) 原地重排带头结点单链表
void change_list(NODE *h) {
    // 请在此处实现：1.找中点 2.逆置后半段 3.交替合并
    
}`,
    optimalIdea: `采用“三步原地链表重排法”（严格 O(1) 空间）：
1. 快慢指针找中点：设指针 p, q 均从头结点 h 出发，p 每次走 1 步、q 每次走 2 步，直到 q 到达表尾。此时 p 所指即为前半段末尾（链表中间结点）；
2. 原地逆置后半段：将 p->next 摘下，利用头插法把后半段链表在 p 结点后就地逆置；
3. 前后半段交替插入：令 s = h->next（前半段起点），q = p->next（逆置后半段起点），同时将 p->next = NULL 断链，随后逐个将 q 结点摘下插入 s 与 s->next 之间。`,
    optimalCode: `void change_list(NODE *h) {
    if (h == NULL || h->next == NULL) return;
    
    NODE *p = h, *q = h;
    // 1. 快慢指针寻找链表中间结点 p
    while (q->next != NULL) {
        p = p->next;
        q = q->next;
        if (q->next != NULL) q = q->next;
    }
    
    // 2. 将后半段（p 之后）使用头插法就地逆置挂在 p 后
    q = p->next;
    p->next = NULL;
    NODE *r;
    while (q != NULL) {
        r = q->next;
        q->next = p->next;
        p->next = q;
        q = r;
    }
    
    // 3. 将逆置后的后半段逐个交替插入前半段
    NODE *s = h->next;
    q = p->next;
    p->next = NULL; // 前半段表尾置空
    while (q != NULL) {
        r = q->next;
        q->next = s->next;
        s->next = q;
        s = q->next;
        q = r;
    }
}`,
    timeComplexity: '时间复杂度为 O(n)，找中点、逆置与合并均为线性一趟扫描；',
    spaceComplexity: '空间复杂度为 O(1)，全过程仅使用指针变量 p, q, r, s 原地修改链域。',
    bruteForceAnalysis: '若使用辅助数组存下所有结点指针再按首尾双指针拼回：时间 O(n) 但空间退化为 O(n)，直接违背题干“空间复杂度为 O(1)”的刚性限制，阅卷最高仅给 5~6 分；合并前忘记将前半段尾指针置 NULL 极易造成死循环成环！',
    keyTestCases: [
      { input: 'h -> [1 -> 2 -> 3 -> 4 -> 5]', output: 'h -> [1 -> 5 -> 2 -> 4 -> 3]' },
      { input: 'h -> [1 -> 2 -> 3 -> 4]', output: 'h -> [1 -> 4 -> 2 -> 3]' },
    ]
  },
  {
    id: '408-2020',
    year: 2020,
    questionNumber: 41,
    title: '求三个升序数组构成的三元组最小距离',
    score: 13,
    difficulty: '挑战',
    tags: ['三指针', '贪心递进', '2020统考'],
    dataStructureType: '数组',
    fullPrompt: `定义三元组 (a, b, c)（a, b, c 均为整数）的距离 D = |a - b| + |b - c| + |c - a|。
给定 3 个非空整数集合 S1、S2 和 S3，按升序分别存储在 3 个一维数组中。请设计一个在时间和空间两方面都尽可能高效的算法，计算并输出所有可能的三元组中的最小距离。
例如 S1 = {-1, 0, 9}, S2 = {-25, -10, 10, 11}, S3 = {2, 9, 17, 30, 41}，最小距离为 2，对应三元组为 (9, 10, 9)。

要求：
(1) 给出算法的基本设计思想；
(2) 根据设计思想，采用 C 或 C++ 语言描述算法，关键之处给出简要注释；
(3) 说明你所设计的算法的时间复杂度和空间复杂度。`,
    headerDef: `// n1, n2, n3 分别为三个数组长度，返回三元组最小距离`,
    starterCode: `int FindMinDistance(int S1[], int n1, int S2[], int n2, int S3[], int n3) {
    // 请在此处实现求三元组最小距离的核心算法
    
}`,
    optimalIdea: `几何性质分析：距离 D = |a - b| + |b - c| + |c - a| 等价于 2 * (max(a,b,c) - min(a,b,c))。
因此最小化 D 就是最小化三元组中最大值与最小值的差值！
采用“三指针贪心推进法”：
1. 初始时，三个指针 i = 0, j = 0, k = 0 分别指向三个升序数组的起始位置；
2. 计算当前三元组距离并更新记录全局最小值；
3. 每次贪心将当前三元组中“数值最小”的那个元素对应的指针向后移动一位（因为移动较大元素只会让极差更大，唯有增大最小值才可能缩小极差）；
4. 任一指针越界时循环终止，全局最小值即为所求。`,
    optimalCode: `#include <stdlib.h>
#include <limits.h>

int abs_val(int x) { return x < 0 ? -x : x; }

int FindMinDistance(int S1[], int n1, int S2[], int n2, int S3[], int n3) {
    int i = 0, j = 0, k = 0;
    int minD = INT_MAX;
    
    while (i < n1 && j < n2 && k < n3) {
        int a = S1[i], b = S2[j], c = S3[k];
        int curD = abs_val(a - b) + abs_val(b - c) + abs_val(c - a);
        if (curD < minD) {
            minD = curD;
        }
        
        // 贪心移动三者中的最小值指针
        if (a <= b && a <= c) {
            i++;
        } else if (b <= a && b <= c) {
            j++;
        } else {
            k++;
        }
    }
    
    return minD;
}`,
    timeComplexity: '时间复杂度为 O(n1 + n2 + n3)，每次循环必有至少一个指针推进，最多推进 (n1+n2+n3) 次；',
    spaceComplexity: '空间复杂度为 O(1)，只使用了常数个指针与临时变量。',
    bruteForceAnalysis: '若使用三重循环穷举所有可能的三元组组合：时间复杂度高达 O(n1 * n2 * n3)，直接违反题目“在时间上尽可能高效”要求，阅卷封顶给 5~6 分（扣 9~10 分）。',
    keyTestCases: [
      { input: 'S1=[-1,0,9], S2=[-25,-10,10,11], S3=[2,9,17,30,41]', output: '最小距离 = 2 (对应三元组 (9, 10, 9))' },
    ]
  },
  {
    id: '408-2021',
    year: 2021,
    questionNumber: 41,
    title: '判断无向连通图是否存在 EL 路径',
    score: 15,
    difficulty: '基础',
    tags: ['图', '邻接矩阵', '欧拉路径', '度计数', '2021统考'],
    dataStructureType: '图',
    fullPrompt: `已知无向连通图 G 由顶点集 V 和边集 E 组成，|E| > 0，当 G 中度为奇数的顶点个数为不大于 2 的偶数时，G 存在包含所有边且长度为 |E| 的路径（称为 EL 路径）。设图 G 采用邻接矩阵存储。
请设计算法：int IsExistEL(MGraph G)，判断 G 是否存在 EL 路径，若存在，则返回 1，否则，返回 0。

要求：
(1) 给出算法的基本设计思想；
(2) 根据设计思想，采用 C 或 C++ 语言描述算法，关键之处给出简要注释；
(3) 说明你所设计算法的时间复杂度和空间复杂度。`,
    headerDef: `typedef struct {
    int numVertices, numEdges;
    char VerticesList[MAXV];
    int Edge[MAXV][MAXV];
} MGraph;`,
    starterCode: `// 408 统考 2021 第41题
// 判断邻接矩阵存储的无向连通图是否存在 EL 路径
int IsExistEL(MGraph G) {
    // 请在此处实现你的核心算法
    
}`,
    optimalIdea: `依据题目给出的充要条件与邻接矩阵性质：
1. 在无向图邻接矩阵 G.Edge 中，第 i 行所有非零元素之和恰好就是顶点 i 的度；
2. 逐行遍历邻接矩阵，累计当前顶点的度 degree，若 degree % 2 != 0（即奇数度），令奇数度顶点数计数器 count++；
3. 遍历完所有 G.numVertices 个顶点后，若 count == 0 或 count == 2，返回 1；否则返回 0。`,
    optimalCode: `int IsExistEL(MGraph G) {
    int degree, count = 0;
    
    // 遍历每个顶点，统计其度（邻接矩阵第 i 行非零元素个数）
    for (int i = 0; i < G.numVertices; i++) {
        degree = 0;
        for (int j = 0; j < G.numVertices; j++) {
            degree += G.Edge[i][j];
        }
        // 统计度为奇数的顶点个数
        if (degree % 2 != 0) {
            count++;
        }
    }
    
    // 奇数度顶点个数为 0 或 2 时存在 EL 路径
    if (count == 0 || count == 2) {
        return 1;
    }
    return 0;
}`,
    timeComplexity: '时间复杂度为 O(|V|^2)（即 O(n^2)），需遍历完整邻接矩阵；',
    spaceComplexity: '空间复杂度为 O(1)，仅使用整型变量 degree 与 count。',
    bruteForceAnalysis: '本题实际考查对“邻接矩阵行和即顶点度”及题干已知条件的准确转化！常见错误是不必要地编写 DFS/BFS 搜索全图或回溯找路径，不仅逻辑复杂易超时（指数级复杂度），而且毫无必要，阅卷可能只给一半分。',
    keyTestCases: [
      { input: '4 顶点无向连通图：各顶点度分别为 2, 2, 3, 3（2个奇度点）', output: '返回 1' },
      { input: '4 顶点完全图 K4：各顶点度均为 3（4个奇度点）', output: '返回 0' },
    ]
  },
  {
    id: '408-2022',
    year: 2022,
    questionNumber: 41,
    title: '判定顺序存储二叉树是否为二叉搜索树',
    score: 13,
    difficulty: '中等',
    tags: ['二叉树', '顺序存储', '二叉搜索树', '中序遍历', '2022统考'],
    dataStructureType: '二叉树',
    fullPrompt: `已知非空二叉树 T 的结点值均为正整数，采用顺序存储方式保存，T 中不存在的结点在数组 SqBiTNode 中用 -1 表示（下标从 0 开始）。
请设计一个尽可能高效的算法，判定一棵采用这种方式存储的二叉树是否为二叉搜索树（BST），若是，则返回 true，否则，返回 false。

要求：
(1) 给出算法的基本设计思想；
(2) 根据设计思想，采用 C 或 C++ 语言描述算法，关键之处给出简要注释。`,
    headerDef: `typedef struct {
    int SqBiTNode[MAX_SIZE];
    int ElemNum;
} SqBiTree;`,
    starterCode: `// 408 统考 2022 第41题
// 判断顺序存储且有效值为正整数的二叉树是否为 BST
bool judgeBST(SqBiTree bt) {
    // 提示：注意数组下标从 0 开始，左孩子 2*k+1，右孩子 2*k+2
    
}`,
    optimalIdea: `利用二叉搜索树（BST）与顺序存储下标映射核心性质：
1. 若二叉树采用从 0 开始的顺序存储，则下标为 k 的结点其左孩子下标为 2*k+1、右孩子为 2*k+2（越界 >= ElemNum 或值为 -1 即视为空树）；
2. 二叉搜索树的中序遍历序列必然严格单调递增；
3. 对该二叉树按左子树 -> 根 -> 右子树递归执行中序遍历，同时维护全局/引用前驱值 pre（初值为 0 或 -1，因为所有节点值均为正整数）；
4. 访问当前结点时若 bt.SqBiTNode[k] <= pre，直接返回 false；否则更新 pre 并继续遍历右子树。`,
    optimalCode: `#include <stdbool.h>

bool inOrderBST(SqBiTree bt, int k, int *pre) {
    // 下标越界或结点值为 -1，视为空子树，合法返回 true
    if (k >= bt.ElemNum || bt.SqBiTNode[k] == -1) {
        return true;
    }
    
    // 1. 递归检查左子树 (下标 2*k + 1)
    if (!inOrderBST(bt, 2 * k + 1, pre)) {
        return false;
    }
    
    // 2. 判断当前结点是否严格大于前驱值 *pre
    if (bt.SqBiTNode[k] <= *pre) {
        return false;
    }
    *pre = bt.SqBiTNode[k];
    
    // 3. 递归检查右子树 (下标 2*k + 2)
    return inOrderBST(bt, 2 * k + 2, pre);
}

bool judgeBST(SqBiTree bt) {
    int pre = -1; // 结点值均为正整数，初值设为 -1 即可
    return inOrderBST(bt, 0, &pre);
}`,
    timeComplexity: '时间复杂度为 O(n)，中序遍历每个有效结点一次；',
    spaceComplexity: '空间复杂度为 O(h)（最坏 O(n)），为递归系统工作栈深度。',
    bruteForceAnalysis: '考研高频坑点：只局部比较 `SqBiTNode[k] > SqBiTNode[2*k+1]` 且 `SqBiTNode[k] < SqBiTNode[2*k+2]`！这是典型错误解（例如根 40、左孩子 25、左孩子的右孩子 50，局部合法但整树非 BST，阅卷最高仅给 3~4 分）。另一处易错点是顺序下标从 0 开始，左右孩子是 2k+1 / 2k+2 而不是 2k / 2k+1。',
    keyTestCases: [
      { input: 'T1 = [40,25,60,-1,30,-1,80,-1,-1,27], ElemNum=10', output: '返回 true' },
      { input: 'T2 = [40,50,60,-1,30,-1,-1,-1,-1,-1,35], ElemNum=11', output: '返回 false' },
    ]
  },
  {
    id: '408-2023',
    year: 2023,
    questionNumber: 41,
    title: '输出并统计有向图中的所有 K 顶点',
    score: 13,
    difficulty: '基础',
    tags: ['有向图', '邻接矩阵', '出度入度', 'K顶点', '2023统考'],
    dataStructureType: '图',
    fullPrompt: `已知有向图 G 采用邻接矩阵存储。将图中出度大于入度的顶点称为 K 顶点。
请设计算法：int printVertices(MGraph G)，对给定的任意非空有向图 G，输出 G 中所有的 K 顶点，并返回 K 顶点的个数。

要求：
(1) 给出算法的基本设计思想；
(2) 根据设计思想，采用 C 或 C++ 语言描述算法，关键之处给出简要注释。`,
    headerDef: `typedef struct {
    int numVertices, numEdges;
    char VerticesList[MAXV];
    int Edge[MAXV][MAXV];
} MGraph;`,
    starterCode: `// 408 统考 2023 第41题
// 输出有向图 G 中所有出度 > 入度的 K 顶点，并返回个数
int printVertices(MGraph G) {
    // 请在此处实现你的核心算法
    
}`,
    optimalIdea: `利用有向图邻接矩阵的行列度性质：
1. 在有向图邻接矩阵 Edge 中，第 i 行的非零元素个数之和就是顶点 i 的“出度”（outdeg）；第 i 列的非零元素个数之和就是顶点 i 的“入度”（indeg）；
2. 逐个顶点 i 从 0 到 G.numVertices - 1，内层循环分别统计第 i 行之和 outdeg 与第 i 列之和 indeg；
3. 若 outdeg > indeg，则输出该顶点名字 G.VerticesList[i]，并让 K 顶点计数 count++；
4. 最后返回 count。`,
    optimalCode: `#include <stdio.h>

int printVertices(MGraph G) {
    int indeg, outdeg, count = 0;
    
    for (int i = 0; i < G.numVertices; i++) {
        indeg = 0;
        outdeg = 0;
        for (int j = 0; j < G.numVertices; j++) {
            outdeg += G.Edge[i][j]; // 第 i 行累加为出度
            indeg += G.Edge[j][i];  // 第 i 列累加为入度
        }
        if (outdeg > indeg) {
            printf("%c ", G.VerticesList[i]);
            count++;
        }
    }
    return count;
}`,
    timeComplexity: '时间复杂度为 O(|V|^2)（即 O(n^2)），双重循环一次统计每个顶点的行列之和；',
    spaceComplexity: '空间复杂度为 O(1)，仅使用了三个整型计数器变量。',
    bruteForceAnalysis: '这道题属于近年 408 送分友好型大题！失分点主要在于两处粗心：① 弄混邻接矩阵中“行是出度、列是入度”；② 题目同时要求“输出所有 K 顶点”并且“返回个数”，若只计数忘记 printf 输出或反之均会扣 2 分。',
    keyTestCases: [
      { input: '4 顶点 a,b,c,d，边 a->b, a->d, b->c, b->d, c->d', output: '输出 a b，返回 2' },
    ]
  },
  {
    id: '408-2024',
    year: 2024,
    questionNumber: 41,
    title: '判定有向图是否存在唯一的拓扑序列',
    score: 13,
    difficulty: '中等',
    tags: ['拓扑排序', 'AOV网', '邻接矩阵', '入度数组', '2024统考'],
    dataStructureType: '图',
    fullPrompt: `已知有向图 G 采用邻接矩阵存储。请设计算法：int uniquely(MGraph G)，判定 G 是否存在唯一的拓扑序列，若是，则返回 1，否则返回 0。

要求：
(1) 给出算法的基本设计思想；
(2) 根据设计思想，采用 C 或 C++ 语言描述算法，关键之处给出简要注释。`,
    headerDef: `typedef struct {
    int numVertices, numEdges;
    char VerticesList[MAXV];
    int Edge[MAXV][MAXV];
} MGraph;`,
    starterCode: `// 408 统考 2024 第41题
// 判断邻接矩阵有向图 G 是否存在唯一拓扑序列（存在返回 1，否则返回 0）
int uniquely(MGraph G) {
    // 提示：拓扑序列唯一的充要条件是排序每一步入度为 0 的候选顶点恰好只有 1 个
    
}`,
    optimalIdea: `拓扑序列唯一的充要条件是：在 Kahn 拓扑排序过程的每一步，当前未输出顶点中入度为 0 的候选顶点“恰好只有 1 个”。
1. 统计所有顶点的初始入度存入数组 indegree[]；
2. 重复执行最多 G.numVertices 轮：
   - 若某轮待选入度为 0 的顶点总数不等于 1（即 0 个表示有环，大于 1 个表示拓扑序列可交换不唯一），直接返回 0；
   - 否则找到这唯一的入度为 0 的顶点 u，标记为已输出（例如置 indegree[u] = -1）；
   - 扫描 u 所在的邻接矩阵行，将其所有后继顶点 v 的入度减 1；
3. 成功唯一输出全部顶点后，返回 1。`,
    optimalCode: `#include <stdlib.h>

int uniquely(MGraph G) {
    int n = G.numVertices;
    if (n <= 0) return 0;
    
    int *indegree = (int *)calloc(n, sizeof(int));
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) {
            if (G.Edge[i][j] != 0) {
                indegree[j]++;
            }
        }
    }
    
    // 模拟 n 步拓扑排序
    for (int step = 0; step < n; step++) {
        int zeroCnt = 0;
        int cur = -1;
        for (int i = 0; i < n; i++) {
            if (indegree[i] == 0) {
                zeroCnt++;
                cur = i;
            }
        }
        // 入度为 0 的候选顶点不为 1，则必有环或序列不唯一
        if (zeroCnt != 1) {
            free(indegree);
            return 0;
        }
        indegree[cur] = -1; // 标记该顶点已输出
        for (int j = 0; j < n; j++) {
            if (G.Edge[cur][j] != 0 && indegree[j] > 0) {
                indegree[j]--;
            }
        }
    }
    
    free(indegree);
    return 1;
}`,
    timeComplexity: '时间复杂度为 O(|V|^2)（即 O(n^2)），共 n 步，每步扫描顶点和矩阵行 O(n)；',
    spaceComplexity: '空间复杂度为 O(|V|)，仅开辟了入度数组 indegree。',
    bruteForceAnalysis: '不少考生误以为“图的边呈单链条、或者顶点入度均为0或1”就是唯一拓扑序列（例如存在额外跳跃有向边 `a->b, b->c, a->c` 依然存在唯一拓扑序列 `a,b,c`），不严格模拟排序而凭度硬判会被重扣分！',
    keyTestCases: [
      { input: '3 顶点边 a->b, b->c, a->c', output: '返回 1 (唯一拓扑序列 a, b, c)' },
      { input: '3 顶点边 a->b, a->c（b 与 c 无序）', output: '返回 0 (存在 a,b,c 与 a,c,b)' },
    ]
  },
  {
    id: '408-2025',
    year: 2025,
    questionNumber: 41,
    title: '计算数组各元素的后缀乘积最大值 calMulMax',
    score: 13,
    difficulty: '中等',
    tags: ['数组', '后缀极值', '正负分类', '逆序扫描', '2025统考'],
    dataStructureType: '数组',
    fullPrompt: `设有两个长度均为 n 的一维整型数组 A 和 res，对数组 A 中的每个元素 A[i]，计算 A[i] 与 A[j] (0 <= i <= j <= n-1) 乘积的最大值，并将其保存到 res[i] 中。
例如，若 A[] = {1, 4, -9, 6}，则得 res[] = {6, 24, 81, 36}。
请设计一个时间和空间上尽可能高效的算法 calMulMax，函数原型为：void calMulMax(int A[], int res[], int n)。

要求：
(1) 给出算法的基本设计思想；
(2) 根据设计思想，采用 C 或 C++ 语言描述算法，关键之处给出简要注释；
(3) 说明你所设计算法的时间复杂度和空间复杂度。`,
    headerDef: `// 计算 res[i] = max_{i <= j <= n-1} (A[i] * A[j])`,
    starterCode: `// 408 统考 2025 第41题
// 从后向前一次扫描维护后缀最大值与最小值
void calMulMax(int A[], int res[], int n) {
    // 请在此处实现你的核心算法
    
}`,
    optimalIdea: `后缀极值分类思想：
固定 i 后，求 A[i] * A[j] (j >= i) 的最大值只取决于 A[i] 的符号与后缀区间 A[i..n-1] 的极值：
1. 若 A[i] >= 0，乘积随 A[j] 增大而增大，最大值必在“后缀最大值 Max”处取得；
2. 若 A[i] < 0，乘积随 A[j] 减小（更负）而增大，最大值必在“后缀最小值 Min”处取得；
3. 从数组末尾 n-1 开始从右向左一趟扫描，实时动态维护当前后缀最大值 maxVal 与后缀最小值 minVal，即可 O(1) 计算每个 res[i]。`,
    optimalCode: `void calMulMax(int A[], int res[], int n) {
    if (n <= 0) return;
    
    int maxVal = A[n - 1];
    int minVal = A[n - 1];
    
    // 从右向左扫描维护 A[i..n-1] 的后缀最大/最小值
    for (int i = n - 1; i >= 0; i--) {
        if (A[i] > maxVal) maxVal = A[i];
        if (A[i] < minVal) minVal = A[i];
        
        if (A[i] >= 0) {
            res[i] = A[i] * maxVal;
        } else {
            res[i] = A[i] * minVal;
        }
    }
}`,
    timeComplexity: '时间复杂度为 O(n)，从右向左单趟扫描一次数组；',
    spaceComplexity: '空间复杂度为 O(1)，仅使用 maxVal 与 minVal 两个辅助变量。',
    bruteForceAnalysis: '若使用两重循环对每个 i 枚举 j >= i：时间复杂度退化为 O(n^2)，阅卷仅给 6~7 分（扣 6~7 分）；另一处常见漏点是未考虑负数乘负数变正数的性质，误认为只需维护后缀最大值。',
    keyTestCases: [
      { input: 'A = [1, 4, -9, 6], n = 4', output: 'res = [6, 24, 81, 36]' },
    ]
  },
  {
    id: '408-2026',
    year: 2026,
    questionNumber: 41,
    title: '二叉搜索树中查找与 k 差值绝对值最小的结点',
    score: 13,
    difficulty: '中等',
    tags: ['二叉搜索树', '查找路径', '最近值', '2026统考'],
    dataStructureType: '二叉树',
    fullPrompt: `已知二叉搜索树采用二叉链表存储。对于给定的非空二叉搜索树 T（root 为指向 T 的根结点的指针）和整数 k，请设计尽可能高效的查找算法：void searchX(BTree root, int k)，查找 T 中其关键字值与 k 之差的绝对值最小的所有结点，输出差值的绝对值和结点中的关键字值。

要求：
(1) 给出算法的基本设计思想；
(2) 根据设计思想，采用 C 或 C++ 语言描述算法，关键之处给出注释。`,
    headerDef: `typedef struct BSTNode {
    int data;
    struct BSTNode *left, *right;
} BinTNode, *BTree;`,
    starterCode: `// 408 统考 2026 第41题
// 沿 BST 查找路径自顶向下定位与 k 差值绝对值最小的所有结点
void searchX(BTree root, int k) {
    // 提示：最接近 k 的值至多有 2 个，利用 BST 性质仅需单条查找路径 O(h)
    
}`,
    optimalIdea: `利用二叉搜索树的查找路径单调性：
在 BST 中，与目标 k 最接近的关键字只可能是查找 k 所经过路径上“不大于 k 的最大前驱”和“不小于 k 的最小后继”（最多同时出现两个并列极小差值，如 k=5 时树中 3 和 7 差值均为 2）。
1. 初始化最小绝对差 minDiff = |root->data - k|；设置一个大小为 2 的结果数组 ans[2] 与计数 cnt；
2. 设工作指针 p = root 从根向下沿查找路径单向推进：
   - 计算当前结点绝对差 d = |p->data - k|；
   - 若 d < minDiff：更新 minDiff = d，清空之前候选并记录 ans[0] = p->data, cnt = 1；
   - 若 d == minDiff：将 p->data 追加存入 ans（注意避免与起始节点重复记录）；
   - 若 p->data == k：差值已达绝对最小 0，直接提前结束查找；
   - 若 p->data > k：右子树只会更大更远离 k，故令 p = p->left；否则 p = p->right；
3. 查找结束，输出 minDiff 与所有命中关键字。`,
    optimalCode: `#include <stdio.h>
#include <stdlib.h>

void searchX(BTree root, int k) {
    if (root == NULL) return;
    
    int minDiff = abs(root->data - k);
    int ans[2] = { root->data, 0 };
    int cnt = 1;
    BTree p = root;
    
    while (p != NULL) {
        int d = abs(p->data - k);
        if (d < minDiff) {
            minDiff = d;
            ans[0] = p->data;
            cnt = 1;
        } else if (d == minDiff && p->data != ans[0]) {
            if (cnt < 2) ans[cnt++] = p->data;
        }
        
        if (p->data == k) break;
        else if (p->data > k) p = p->left;
        else p = p->right;
    }
    
    printf("最小差值绝对值: %d\\n关键字:", minDiff);
    for (int i = 0; i < cnt; i++) {
        printf(" %d", ans[i]);
    }
    printf("\\n");
}`,
    timeComplexity: '时间复杂度为 O(h)（h 为树高，平衡时 O(log_2 n)），仅沿根到叶的一条路径搜寻；',
    spaceComplexity: '空间复杂度为 O(1)，迭代推进，仅用常数变量记录至多两个最近结点。',
    bruteForceAnalysis: '常见扣分点有二：① 忽略 BST 有序性质而对整棵树做中序或层序全遍历：时间复杂度退化为 O(n)，阅卷扣 3~4 分；② 审题遗漏题目要求“差值绝对值最小的**所有**结点”——例如存在一左一右对称的两个相等最小差值时只输出了第一个，扣 2 分。',
    keyTestCases: [
      { input: 'BST 包含 [3, 7, 10], k = 5', output: '最小差值绝对值: 2, 关键字: 3 7' },
      { input: 'BST 包含 [10, 5, 15], k = 5', output: '最小差值绝对值: 0, 关键字: 5' },
    ]
  }
]

export interface AlgoMatchInput {
  id: string
  domain?: string
  subject?: string
  type?: string
  score?: number
  paperTitle?: string
  paperQuestionNumber?: number
  chapter?: string
  question: string
  answer?: string
  explanation?: string
  steps?: string[]
  tags?: string[]
}

/**
 * 判断某道大题是否可进入 408 算法设计沙盒，并精准匹配到对应历年真题或构造当前试题沙盒对象
 */
export function resolveAlgorithmSandboxTarget(q: AlgoMatchInput): {
  supported: boolean
  preset: AlgorithmQuestion | null
  custom: AlgorithmQuestion | null
} {
  if (!q || q.type === 'choice' || q.type === 'multiple' || q.type === 'blank') {
    return { supported: false, preset: null, custom: null }
  }
  if (q.domain && q.domain !== 'cs_408') {
    return { supported: false, preset: null, custom: null }
  }

  const text = `${q.paperTitle || ''} ${q.chapter || ''} ${q.question || ''}`
  const isCodeAlgoPrompt =
    Boolean(q.tags?.includes('算法大题')) ||
    /设计[\s\S]{0,18}算法|C\s*或\s*C\+\+|typedef\s+struct|函数原型|timeComplexity|int\s+\w+\s*\(|void\s+\w+\s*\(/i.test(text)

  // 1. 优先精确匹配 2009~2026 统考真题 ID (例如 408-2019-41 -> 408-2019)
  const idMatch = String(q.id || '').match(/^408-(\d{4})-(4[123])$/)
  if (idMatch) {
    const year = Number(idMatch[1])
    const qNo = Number(idMatch[2])
    const hit = ALGORITHM_QUESTIONS_408.find((item) => item.year === year && item.questionNumber === qNo)
    if (hit) {
      return { supported: true, preset: hit, custom: null }
    }
  }

  // 2. 通过题干/试卷名中的年份 + 算法设计关键词匹配
  if (isCodeAlgoPrompt) {
    const yearMatch = text.match(/(20(?:09|1[0-9]|2[0-6]))/)
    if (yearMatch) {
      const year = Number(yearMatch[1])
      const hit = ALGORITHM_QUESTIONS_408.find((item) => item.year === year)
      if (hit) {
        return { supported: true, preset: hit, custom: null }
      }
    }
  }

  // 3. 若为非内置年份的 408 数据结构 / 算法大题（模拟卷、自定义导入等），直接构造成沙盒题目
  if (isCodeAlgoPrompt || (q.subject === '数据结构' && q.type === 'analysis')) {
    const codeBlockMatch = q.question.match(/```(?:c|cpp|c\+\+)?\s*\n([\s\S]*?)```/i)
    const headerDef = codeBlockMatch ? codeBlockMatch[1].trim() : ''
    const cleanTitle = (q.chapter || q.paperTitle || '408 数据结构算法设计大题').replace(/[<>]/g, '').slice(0, 42)
    const dsType: AlgorithmQuestion['dataStructureType'] =
      /链表|LinkList|LNode|SNode/i.test(text) ? '链表' :
      /二叉树|BiTree|BST|BTree|WPL/i.test(text) ? '二叉树' :
      /图|MGraph|邻接矩阵|拓扑/i.test(text) ? '图' : '数组'

    const custom: AlgorithmQuestion = {
      id: `algo-custom-${q.id}`,
      year: 0,
      questionNumber: q.paperQuestionNumber || 41,
      title: cleanTitle,
      score: q.score === 13 || q.score === 15 ? q.score : 13,
      difficulty: '中等',
      tags: [...(q.tags || []), '当前做题'],
      dataStructureType: dsType,
      fullPrompt: q.question,
      headerDef,
      starterCode: `// 当前做题：${cleanTitle}\n// 请根据左侧题干与结构体定义实现核心算法\n`,
      optimalIdea: q.steps?.join('\n') || q.explanation || '结合数据结构特征给出最优时间与空间复杂度思路。',
      optimalCode: q.answer || '// 请作答完成后核对官方解析',
      timeComplexity: '请在下方给出准确时间复杂度分析',
      spaceComplexity: '请在下方给出准确空间复杂度分析',
      bruteForceAnalysis: q.explanation || '注意在满足最优复杂度前提下兼顾空指针、单元素及越界边界判定。',
      keyTestCases: [{ input: '请参考左侧题干示例数据验证边界', output: '满足题干输出与复杂度要求' }],
    }
    return { supported: true, preset: null, custom }
  }

  return { supported: false, preset: null, custom: null }
}
