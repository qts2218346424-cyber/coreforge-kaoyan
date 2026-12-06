import type { ExamPaper } from '../types'

/**
 * 自动生成：/workspace 真题收集脚本输出（原题 + 答案 + 解析）。请勿手改，改源数据后重新生成。
 */
export const CS408_REAL_EXAM_PAPERS: ExamPaper[] = [
 {
  "id": "paper-408-2026",
  "year": 2026,
  "domain": "cs_408",
  "category": "408",
  "paperType": "real",
  "badgeLabel": "2026 全国统考",
  "title": "2026 年全国硕士研究生招生考试 · 408 计算机学科专业基础真题",
  "subtitle": "全国统考 · 代码 408 · 满分 150 分 · 180 分钟",
  "totalScore": 150,
  "durationMinutes": 180,
  "description": "2026 年408全国统考真题整卷，共 47 题，含答案与逐题解析。",
  "isRecalled": false,
  "sources": [
   "https://github.com/DzmingLi/408-official-resources/blob/HEAD/%E5%8E%86%E5%B9%B4%E7%9C%9F%E9%A2%98%2B%E5%8F%82%E8%80%83%E8%A7%A3%E7%AD%94/2026/2026.typ",
   "https://github.com/DzmingLi/408-official-resources/blob/HEAD/%E5%8E%86%E5%B9%B4%E7%9C%9F%E9%A2%98%2B%E5%8F%82%E8%80%83%E8%A7%A3%E7%AD%94/2026/2026-%E7%AD%94%E6%A1%88.typ",
   "https://github.com/neville-studio/408-exam-paper/blob/HEAD/papers-rebuild/2026.pdf",
   "https://github.com/neville-studio/408-exam-paper/blob/HEAD/answers/2026-answer.pdf"
  ],
  "questions": [
   {
    "id": "408-2026-01",
    "paperQuestionNumber": 1,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "线性表·顺序表",
    "type": "choice",
    "question": "线性表 $L$ 含有 $n(n\\ge 3)$ 个元素，采用顺序存储方式保存。在 $L$ 中原有元素相对次序保持不变且仍有空闲存储空间的情况下，下列操作中，一定会移动多个元素的是\n\nⅠ．在表头插入一个元素\nⅡ．在表头删除一个元素\nⅢ．在表尾插入一个元素\nⅣ．在表尾删除一个元素",
    "options": [
     "A. 仅Ⅰ、Ⅱ",
     "B. 仅Ⅰ、Ⅲ",
     "C. 仅Ⅱ、Ⅳ",
     "D. 仅Ⅲ、Ⅳ"
    ],
    "correctAnswer": "A",
    "explanation": "顺序表要保持相对次序且连续存放：在表头插入需把全部 $n$ 个元素后移，在表头删除需把后 $n-1$ 个元素前移，都一定移动多个元素；在表尾插入、删除不移动元素。选 A。",
    "keyPoints": [
     "顺序表插入删除的元素移动"
    ],
    "difficulty": "简单",
    "tags": [
     "2026真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2026-02",
    "paperQuestionNumber": 2,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "线性表·双向链表",
    "type": "choice",
    "question": "已知带头结点的双向链表 $L$ 含有 $n(n\\ge 3)$ 个元素，结点结构为 【p2 | d | p1】，其中，p2 和 p1 分别是指向其直接前驱和直接后继结点的指针，指针 head 指向头结点，指针 cu = head。现要将 $L$ 各结点中的 p2 指针修改为指向 p1 所指结点的直接后继结点。当指针指向的结点不存在时，相应的指针值为 NULL。下列选项中，可以完成修改功能的是",
    "options": [
     "A. `while(cu!=NULL){cu->p2=cu->p1->p1; cu=cu->p1;}`",
     "B. `while(cu!=NULL&&cu->p2!=NULL){cu->p2=cu->p1->p1; cu=cu->p1;}`",
     "C. `while(cu!=NULL){if(cu->p1!=NULL){cu->p2=cu->p1->p1; cu=cu->p1;}}`",
     "D. `while(cu!=NULL){if(cu->p1!=NULL) cu->p2=cu->p1->p1; else cu->p2=NULL; cu=cu->p1;}`"
    ],
    "correctAnswer": "D",
    "explanation": "A 处理最后一个结点时 cu->p1 为 NULL，cu->p1->p1 访问空指针；B 从头结点开始，头结点的 p2（前驱）为 NULL，循环不会执行；C 处理到最后一个结点时 cu 不再后移，陷入死循环；D 对后继存在的结点取后继的后继，后继为空时置 NULL，并始终后移，能正确完成。选 D。",
    "keyPoints": [
     "指针操作",
     "空指针判断"
    ],
    "difficulty": "中等",
    "tags": [
     "2026真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2026-03",
    "paperQuestionNumber": 3,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "二叉树·遍历序列",
    "type": "choice",
    "question": "若二叉树 $T$ 的中序遍历序列是 $b,e,d,f,c,a,g$，层序遍历序列是 $a,b,g,c,d,e,f$，则 $T$ 的后序遍历序列是",
    "options": [
     "A. $c,e,d,f,b,g,a$",
     "B. $c,e,f,d,b,g,a$",
     "C. $e,f,d,c,b,g,a$",
     "D. $e,g,f,d,b,c,a$"
    ],
    "correctAnswer": "C",
    "explanation": "层序首元素 a 为根，由中序知左子树为 {b,e,d,f,c}，右子树为 {g}。左子树中层序最先出现 b，b 是左子树根且在中序中最左，无左子树；其右子树 {e,d,f,c} 中层序先出现 c，c 在中序中最右，故 {e,d,f} 为 c 的左子树，其根为 d，左孩子 e、右孩子 f。后序为 e,f,d,c,b,g,a，选 C。",
    "keyPoints": [
     "由中序与层序确定二叉树"
    ],
    "difficulty": "中等",
    "tags": [
     "2026真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2026-04",
    "paperQuestionNumber": 4,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "树与森林·转换",
    "type": "choice",
    "question": "已知由5棵树组成的森林 $F$ 中各棵树所含的结点个数分别是2，3，4，5，7。若 $F$ 中各棵树的排列次序任意，则与 $F$ 对应的二叉树的高度至少是",
    "options": [
     "A. 5",
     "B. 6",
     "C. 8",
     "D. 10"
    ],
    "correctAnswer": "B",
    "explanation": "森林转二叉树时各树的根沿右指针链接，第 $i$ 棵树整体下移 $i-1$ 层。含 $m$ 个结点的树对应的二叉树中，根只有左子树（含 $m-1$ 个结点），其最小高度为 $1+\\lceil\\log_2 m\\rceil$：2、3、4、5、7 个结点分别为 2、3、3、4、4。把高的树排在前面，各树最低点为 $4,1+4,2+3,3+3,4+2$，最大为 6；而最后一棵树至少位于第 5 层再加高度 2，不可能低于 6。选 B。",
    "keyPoints": [
     "森林与二叉树的转换",
     "二叉树最小高度"
    ],
    "difficulty": "中等",
    "tags": [
     "2026真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2026-05",
    "paperQuestionNumber": 5,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "树·哈夫曼树",
    "type": "choice",
    "question": "已知二叉树 $T$ 中7个叶结点 $a,b,c,d,e,f,g$ 的权值分别是1，2，4，5，8，10，12，当 $T$ 的带权路径长度最小时，与结点 $e$ 深度相同的叶结点仅有",
    "options": [
     "A. $d$",
     "B. $g$",
     "C. $d,f$",
     "D. $f,g$"
    ],
    "correctAnswer": "D",
    "explanation": "依次合并：1+2=3，3+4=7，5+7=12，8+10=18，12+12=24，18+24=42。根的两棵子树为 18（含 e=8、f=10）和 24（含 g=12 与 12），所以 e、f、g 深度相同，d 更深一层，c、a、b 更深。与 e 同深度的叶结点为 f、g，选 D。",
    "keyPoints": [
     "哈夫曼树构造",
     "带权路径长度"
    ],
    "difficulty": "中等",
    "tags": [
     "2026真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2026-06",
    "paperQuestionNumber": 6,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "图·存储结构",
    "type": "choice",
    "question": "若用邻接表保存有向图 $G=(V,E)$，则计算 $G$ 中某顶点入度的时间复杂度是",
    "options": [
     "A. $O(|V|)$",
     "B. $O(\\min(|V|,|E|))$",
     "C. $O(|E|)$",
     "D. $O(\\max(|V|,|E|))$"
    ],
    "correctAnswer": "D",
    "explanation": "邻接表只记录出边，求某顶点入度需遍历所有顶点的边表，统计指向它的边，需访问 $|V|$ 个表头和 $|E|$ 个边结点，时间 $O(|V|+|E|)=O(\\max(|V|,|E|))$。选 D。",
    "keyPoints": [
     "邻接表",
     "入度计算"
    ],
    "difficulty": "简单",
    "tags": [
     "2026真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2026-07",
    "paperQuestionNumber": 7,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "图·路径",
    "type": "choice",
    "question": "有向图 $G=(V,E)$ 的顶点个数为 $n(n\\ge 2)$，指定一个顶点为初始点，指定若干个顶点（非初始点）为标记点，且每个顶点都在从初始点到标记点的有向路径上（一条有向路径上允许含有多个标记点）。每条有向边上均有一个字符，从初始点到任一标记点的有向路径上的所有字符组成一个字符串，所有这样的字符串构成字符串集 $S$。下列关于 $S$ 的叙述中，**错误**的是",
    "options": [
     "A. 若 $G$ 无环，则 $S$ 是有穷集",
     "B. 若 $G$ 无环，则 $S$ 中存在长度等于 $n$ 的字符串",
     "C. 若 $G$ 有环，则 $S$ 中存在长度大于 $n$ 的字符串",
     "D. 若 $G$ 有环，则 $S$ 中存在长度小于 $2n$ 的字符串"
    ],
    "correctAnswer": "B",
    "explanation": "若 $G$ 无环，任一有向路径都是简单路径，至多含 $n-1$ 条边，故 $S$ 有穷且所有字符串长度不超过 $n-1$，不可能等于 $n$，B 错误。若 $G$ 有环，由于每个顶点都在某条初始点到标记点的路径上，可在环上任意绕行，得到任意长的字符串，C 正确；同时到标记点的简单路径长度小于 $n$，D 正确。选 B。",
    "keyPoints": [
     "有向路径长度",
     "有环图"
    ],
    "difficulty": "中等",
    "tags": [
     "2026真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2026-08",
    "paperQuestionNumber": 8,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "查找·平衡二叉树",
    "type": "choice",
    "question": "高度为4的平衡二叉树中，根结点左、右子树的结点个数相差最多是",
    "options": [
     "A. 1",
     "B. 2",
     "C. 3",
     "D. 5"
    ],
    "correctAnswer": "D",
    "explanation": "高度为 4 的平衡二叉树，根的两棵子树高度分别为 3 和 2（或都为 3）。要使结点数相差最多，让高度 3 的子树为满二叉树（7 个结点），高度 2 的子树取最少结点数 2，相差 $7-2=5$。选 D。",
    "keyPoints": [
     "AVL 树结点数",
     "最少结点平衡树"
    ],
    "difficulty": "中等",
    "tags": [
     "2026真题",
     "408",
     "数据结构"
    ],
    "answerNote": "选项以大纲官方版（DzmingLi Typst 录入）为准：D 为“5”；neville 重制版 D 为“4”。按题意计算（高度 3 的满树 7 个结点与高度 2 的最少 2 个结点）相差最多为 5，官方答案 D，与官方选项一致。"
   },
   {
    "id": "408-2026-09",
    "paperQuestionNumber": 9,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "排序·直接插入排序",
    "type": "choice",
    "question": "使用直接插入排序算法分别对下列数据进行升序排序，元素之间比较次数最少的是",
    "options": [
     "A. 30，27，56，41，80，95，69",
     "B. 31，43，26，55，63，99，77",
     "C. 61，84，51，23，34，91，40",
     "D. 93，32，48，81，50，21，72"
    ],
    "correctAnswer": "B",
    "explanation": "逐个模拟直接插入排序（每趟从后向前比较，遇到不大于待插元素即停）：A 需比较 9 次，B 需 8 次，C、D 各需 16 次。B 最接近有序，比较次数最少，选 B。",
    "keyPoints": [
     "比较次数",
     "初始有序程度"
    ],
    "difficulty": "中等",
    "tags": [
     "2026真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2026-10",
    "paperQuestionNumber": 10,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "排序·稳定性",
    "type": "choice",
    "question": "某考试考查了课程 C1 和 C2，C1、C2 成绩及总成绩（C1、C2 成绩之和）均保存在数组 $M$ 中。现需根据考生的总成绩从高到低进行排名，总成绩相同者的排名由 C1 成绩从高到低决定，C1 成绩也相同者的排名由初始相对次序决定。假设先按 C1 成绩对 $M$ 排序，再按总成绩对 $M$ 排序，能得到正确的排名结果，则下列算法中，采用的是",
    "options": [
     "A. 基数排序",
     "B. 快速排序",
     "C. 希尔排序",
     "D. 选择排序"
    ],
    "correctAnswer": "A",
    "explanation": "先按次关键字（C1）排序、再按主关键字（总成绩）排序时，第二次排序必须稳定，才能保留总成绩相同者按 C1 的次序（C1 也相同则保留初始次序，第一次也需稳定）。选项中只有基数排序是稳定的，快速、希尔、选择排序都不稳定。选 A。",
    "keyPoints": [
     "稳定排序",
     "多关键字排序"
    ],
    "difficulty": "简单",
    "tags": [
     "2026真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2026-11",
    "paperQuestionNumber": 11,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "排序·外部排序",
    "type": "choice",
    "question": "采用 $k$-路归并对外存中保存的数据进行排序，排序的趟数记为 $d$。下列叙述中，正确的是\n\nⅠ．增大 $k$ 的值可能减小 $d$ 的值\nⅡ．初始归并段的个数不影响 $d$ 的值\nⅢ．可用内存大小限制了初始归并段的最大长度",
    "options": [
     "A. 仅Ⅰ",
     "B. 仅Ⅰ、Ⅱ",
     "C. 仅Ⅰ、Ⅲ",
     "D. 仅Ⅱ、Ⅲ"
    ],
    "correctAnswer": "A",
    "explanation": "归并趟数 $d=\\lceil\\log_k r\\rceil$，$r$ 为初始归并段数。增大 $k$ 可能减少 $d$（取整后 $d$ 未必变，故题干用“可能”），Ⅰ对；$r$ 直接影响 $d$，Ⅱ错；初始归并段可用置换-选择排序生成（本卷第 42 题），其长度可超过内存工作区大小，并非由内存大小限定最大值，Ⅲ错。仅Ⅰ正确，选 A。",
    "keyPoints": [
     "多路归并趟数",
     "初始归并段"
    ],
    "difficulty": "中等",
    "tags": [
     "2026真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2026-12",
    "paperQuestionNumber": 12,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "计算机系统概述·层次结构",
    "type": "choice",
    "question": "下列关于计算机系统层次结构的叙述中，**错误**的是",
    "options": [
     "A. 最上层是应用软件层，最下层是器件及物理封装层",
     "B. 指令集体系结构是软件和硬件之间的接口，且必不可少",
     "C. 计算机组成（即微架构）属于指令集体系结构的物理实现层",
     "D. 操作系统可通过指令集体系结构进行相应抽象，向上层软件提供服务"
    ],
    "correctAnswer": "C",
    "explanation": "计算机组成（微架构）是指令集体系结构的逻辑实现，确定数据通路、控制方式等；物理实现由更下层的功能部件、电路和器件完成。C 把微架构说成物理实现层，错误。A、B、D 的说法都正确。选 C。",
    "keyPoints": [
     "ISA",
     "计算机组成与实现"
    ],
    "difficulty": "简单",
    "tags": [
     "2026真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2026-13",
    "paperQuestionNumber": 13,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "运算方法·移位运算",
    "type": "choice",
    "question": "对机器数1010 0110B先算术右移3位，再算术左移2位，最终结果是",
    "options": [
     "A. 1101 0000B",
     "B. 1101 0011B",
     "C. 0101 0000B",
     "D. 0101 0011B"
    ],
    "correctAnswer": "A",
    "explanation": "机器数按补码处理。1010 0110B 算术右移 3 位，高位补符号位 1，得 1111 0100B；再算术左移 2 位，低位补 0，得 1101 0000B。选 A。",
    "keyPoints": [
     "算术移位"
    ],
    "difficulty": "简单",
    "tags": [
     "2026真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2026-14",
    "paperQuestionNumber": 14,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "数据的表示·IEEE 754",
    "type": "choice",
    "question": "已知 float 型变量用 IEEE 754 单精度浮点数格式表示，采用就近舍入（中间值取偶数）方式。若 float 型变量 $x$ 值为12.1（提示：0.1 = 0.000 1100 1100 1100 1100 1100…B），则 $x$ 的机器数是",
    "options": [
     "A. 4141 9999H",
     "B. 4141 999AH",
     "C. 41E0 CCCCH",
     "D. 41E0 CCCDH"
    ],
    "correctAnswer": "B",
    "explanation": "$12.1=1100.000\\,1100\\,1100\\cdots B=1.100\\,0001\\,1001\\,1001\\cdots B\\times2^3$。阶码 $3+127=130=1000\\,0010B$。尾数取小数点后 23 位为 100 0001 1001 1001 1001 1001，其后为 1001…，大于一半，向上舍入得 …1010。机器数为 0 10000010 10000011001100110011010B=4141 999AH，选 B。",
    "keyPoints": [
     "单精度格式",
     "就近舍入"
    ],
    "difficulty": "中等",
    "tags": [
     "2026真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2026-15",
    "paperQuestionNumber": 15,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "存储器·多体交叉编址",
    "type": "choice",
    "question": "若用8个 $64\\text{M} \\times 8$ 位的 DRAM 芯片按交叉编址方式构成主存储器，并与一个宽度为64位的存储器总线相连，主存每次最多读写64位，且按字节编址，则下列地址中，与主存地址0018 001DH位于同一芯片中的是",
    "options": [
     "A. 0000 01D5H",
     "B. 000F A020H",
     "C. 0018 001EH",
     "D. 0F02 0014H"
    ],
    "correctAnswer": "A",
    "explanation": "8 个 8 位芯片交叉编址并行构成 64 位宽的主存，每个 64 位字的 8 个字节分别在 8 个芯片中，地址最低 3 位选择芯片。0018 001DH 的低 3 位为 101；A 中 01D5H 低 3 位也为 101，其余分别为 000、110、100。选 A。",
    "keyPoints": [
     "低位交叉编址",
     "芯片选择"
    ],
    "difficulty": "中等",
    "tags": [
     "2026真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2026-16",
    "paperQuestionNumber": 16,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "指令系统·ISA",
    "type": "choice",
    "question": "对于下列选项中给出的相关内容，**不是**由指令集体系结构规定的是",
    "options": [
     "A. 指令集中是否包含输入和输出指令",
     "B. 采用向量中断还是非向量中断方式",
     "C. 采用段式还是页式虚拟存储管理方式",
     "D. 指令流水线是否采用超级流水线技术"
    ],
    "correctAnswer": "D",
    "explanation": "是否有输入/输出指令、中断方式（向量或非向量）、虚拟存储的段/页机制都是软件必须知道的约定，由 ISA 规定；是否采用超级流水线只是处理器内部实现技术，对软件透明，属于微架构。选 D。",
    "keyPoints": [
     "ISA 与微架构的区分"
    ],
    "difficulty": "简单",
    "tags": [
     "2026真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2026-17",
    "paperQuestionNumber": 17,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "指令系统·程序控制类指令",
    "type": "choice",
    "question": "下列指令中，执行后有可能按存放顺序执行其下一条指令的是\n\nⅠ．条件跳转指令\nⅡ．过程调用指令\nⅢ．陷阱（Trap）指令\nⅣ．过程返回指令",
    "options": [
     "A. 仅Ⅰ、Ⅱ",
     "B. 仅Ⅰ、Ⅳ",
     "C. 仅Ⅱ、Ⅲ",
     "D. 仅Ⅲ、Ⅳ"
    ],
    "correctAnswer": "A",
    "explanation": "条件跳转条件不满足时顺序执行下一条，Ⅰ可能；过程调用的目标地址可以恰好是紧随其后的指令（如用 call 下一条指令来取得当前 PC），Ⅱ可能。陷阱指令执行后一定转入操作系统的处理程序；过程返回跳到调用点的下一条，不会是返回指令自身的下一条。选 A。",
    "keyPoints": [
     "条件转移",
     "过程调用",
     "陷阱指令"
    ],
    "difficulty": "中等",
    "tags": [
     "2026真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2026-18",
    "paperQuestionNumber": 18,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "存储器·Cache 映射",
    "type": "choice",
    "question": "某计算机按字节编址，数据 Cache 共有1024行，采用4路组相联映射方式，主存块大小为32 B。若需要访问主存地址为1028的4字节数据，则该数据所在主存块对应的 Cache 组号是",
    "options": [
     "A. 4",
     "B. 16",
     "C. 32",
     "D. 64"
    ],
    "correctAnswer": "C",
    "explanation": "组数 $1024/4=256$，块大小 32 B。地址 1028 所在主存块号 $\\lfloor1028/32\\rfloor=32$，组号 $32 \\bmod 256=32$，且 4 字节数据（1028～1031）都在该块内。选 C。",
    "keyPoints": [
     "组相联映射",
     "组号计算"
    ],
    "difficulty": "简单",
    "tags": [
     "2026真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2026-19",
    "paperQuestionNumber": 19,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "存储器·TLB",
    "type": "choice",
    "question": "某计算机按字节编址，虚拟地址为16位，页大小为256 B，页表项中包含装入位（P）、页框号（PPN）等字段，TLB 采用4路组相联映射方式，共有16个 TLB 表项，TLB 表项中包含标记（Tag）、有效位（V）等字段。在 TLB 表项与主存页表同步后，若主存页表中页号22对应的页表项中 P=0、PPN=2AH，则下列选项中，**不可能**出现在组号为2的 TLB 表项中的是",
    "options": [
     "A. Tag = 05H、V = 1、PPN = 1CH",
     "B. Tag = 06H、V = 1、PPN = 2AH",
     "C. Tag = 16H、V = 0、PPN = 2AH",
     "D. Tag = 1AH、V = 0、PPN = 1CH"
    ],
    "correctAnswer": "A",
    "explanation": "页大小 256 B，虚页号 8 位；TLB 16 项 4 路组相联，共 4 组，组号 2 位，标记 6 位。页号 22=0001 0110B，组号为 10B=2，Tag=000101B=05H。该页 P=0（不在主存），同步后 TLB 中 Tag=05H 的项必须 V=0，A 中 V=1 不可能出现。B、C、D 的 Tag 对应其他页或 V=0，均可能。选 A。",
    "keyPoints": [
     "TLB 组相联",
     "标记计算",
     "有效位"
    ],
    "difficulty": "中等",
    "tags": [
     "2026真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2026-20",
    "paperQuestionNumber": 20,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "CPU·数据通路与 CPI",
    "type": "choice",
    "question": "在不考虑异常/中断处理和访存额外开销的前提下，下列关于数据通路结构与 CPI 之间关系的叙述中，正确的是\n\nⅠ．单周期数据通路计算机的 CPI 等于1\nⅡ．多周期数据通路计算机的 CPI 大于1\nⅢ．流水线数据通路计算机的 CPI 等于1",
    "options": [
     "A. 仅Ⅰ、Ⅱ",
     "B. 仅Ⅰ、Ⅲ",
     "C. 仅Ⅱ、Ⅲ",
     "D. Ⅰ、Ⅱ、Ⅲ"
    ],
    "correctAnswer": "A",
    "explanation": "单周期 CPU 每条指令一个时钟周期，CPI=1；多周期 CPU 每条指令要多个周期，CPI>1；流水线 CPI 在理想状态下接近 1，但存在流水线填充、冒险阻塞等，不能说等于 1。选 A。",
    "keyPoints": [
     "单周期",
     "多周期",
     "流水线 CPI"
    ],
    "difficulty": "简单",
    "tags": [
     "2026真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2026-21",
    "paperQuestionNumber": 21,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "I/O·特权指令",
    "type": "choice",
    "question": "I/O 子系统中，由驱动程序和中断服务程序直接控制外设与主机之间的输入/输出操作，其中需要用到一些特权指令。下列指令中，**不属于**特权指令的是",
    "options": [
     "A. I/O 指令",
     "B. 关中断指令",
     "C. 中断返回指令",
     "D. 系统调用指令"
    ],
    "correctAnswer": "D",
    "explanation": "I/O 指令、关中断指令、中断返回指令只能在内核态执行，属于特权指令；系统调用（陷入）指令正是用户程序请求内核服务的手段，必须能在用户态执行，不是特权指令。选 D。",
    "keyPoints": [
     "特权指令",
     "系统调用"
    ],
    "difficulty": "简单",
    "tags": [
     "2026真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2026-22",
    "paperQuestionNumber": 22,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "I/O·中断响应",
    "type": "choice",
    "question": "中断控制 I/O 方式下，实现 I/O 需要硬件和软件协同完成。中断响应及处理过程所包含的下列工作中，必须由硬件完成的是",
    "options": [
     "A. 开中断",
     "B. 中断判优",
     "C. 保存断点",
     "D. 保存通用寄存器"
    ],
    "correctAnswer": "C",
    "explanation": "保存断点（PC）由中断响应周期的硬件（中断隐指令）完成，软件无法在不破坏 PC 的前提下自行保存。开中断由中断服务程序执行指令完成；中断判优可用硬件排队也可由软件查询实现；保存通用寄存器由中断服务程序完成。选 C。",
    "keyPoints": [
     "中断隐指令",
     "中断判优"
    ],
    "difficulty": "中等",
    "tags": [
     "2026真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2026-23",
    "paperQuestionNumber": 23,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "操作系统概述·内核态与用户态",
    "type": "choice",
    "question": "下列程序中，在内核模式执行的是",
    "options": [
     "A. 编译程序",
     "B. 链接程序",
     "C. 装入程序",
     "D. 命令解释程序"
    ],
    "correctAnswer": "C",
    "explanation": "装入程序负责为进程分配内存、建立页表并把程序装入，需在内核模式下完成（如作为 exec 系统调用的一部分）。编译程序、链接程序和命令解释程序（shell）都是普通用户程序，在用户态运行。选 C。",
    "keyPoints": [
     "内核态程序"
    ],
    "difficulty": "简单",
    "tags": [
     "2026真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2026-24",
    "paperQuestionNumber": 24,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "内存管理·虚拟存储",
    "type": "choice",
    "question": "下列是支持虚拟存储管理的系统中指令执行过程的相关叙述，其中正确的是",
    "options": [
     "A. 虚实地址转换由操作系统完成",
     "B. 存储访问权限由操作系统检测",
     "C. 指令的合法性由操作系统验证",
     "D. CPU 产生的异常由操作系统处理"
    ],
    "correctAnswer": "D",
    "explanation": "虚实地址转换由 MMU 硬件完成，访问权限由硬件在地址转换时检查，指令合法性在 CPU 译码时检测；检测到的问题以异常形式交给操作系统，由操作系统的异常处理程序处理。选 D。",
    "keyPoints": [
     "MMU",
     "异常处理"
    ],
    "difficulty": "简单",
    "tags": [
     "2026真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2026-25",
    "paperQuestionNumber": 25,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "进程管理·线程",
    "type": "choice",
    "question": "下列关于线程的叙述中，正确的是",
    "options": [
     "A. 用户级线程和内核级线程均由操作系统创建",
     "B. 多个内核级线程可以映射到同一个用户级线程",
     "C. 同一进程的不同内核级线程共用该进程的内核栈",
     "D. 同一进程的不同线程共享该进程虚拟地址空间中的堆"
    ],
    "correctAnswer": "D",
    "explanation": "用户级线程由线程库创建，操作系统不感知，A 错；多对一模型是多个用户级线程映射到一个内核级线程，B 说反了；每个内核级线程都有自己的内核栈，C 错；同一进程的线程共享进程地址空间，包括堆，D 对。选 D。",
    "keyPoints": [
     "用户级线程",
     "内核级线程"
    ],
    "difficulty": "简单",
    "tags": [
     "2026真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2026-26",
    "paperQuestionNumber": 26,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "进程管理·信号量",
    "type": "choice",
    "question": "某系统中有8个进程均会执行如下图所示的代码片段，其中信号量 S 的初值为5。若某时刻 S 的值为−2，已执行到代码 Q 中的进程有 $m$ 个，因执行 wait(S)而被阻塞的进程有 $n$ 个，则 $m$ 和 $n$ 的值分别是\n\n```c\nwait(S);\n代码Q;\nsignal(S);\n```",
    "options": [
     "A. 5、2",
     "B. 5、3",
     "C. 6、2",
     "D. 7、1"
    ],
    "correctAnswer": "A",
    "explanation": "S 初值 5，值为 $-2$ 说明已有 7 个进程执行了 wait(S)：其中 5 个获得资源，2 个阻塞在 S 上（阻塞数等于 $|S|$）。获得资源的进程都在代码 Q 中，故 $m=5$，$n=2$；另有 1 个进程尚未执行 wait。选 A。",
    "keyPoints": [
     "信号量值的含义"
    ],
    "difficulty": "简单",
    "tags": [
     "2026真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2026-27",
    "paperQuestionNumber": 27,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "进程管理·并发条件",
    "type": "choice",
    "question": "若进程 P 读、写数据的集合分别记为 $R(\\text{P})$ 和 $W(\\text{P})$，进程 Q 读、写数据的集合分别记为 $R(\\text{Q})$ 和 $W(\\text{Q})$，则进程 P 和 Q 并发执行时**不会**发生并发错误的充要条件是\n\nⅠ．$W(\\text{P}) \\cap W(\\text{Q})=\\varnothing$\nⅡ．$R(\\text{P}) \\cap W(\\text{Q})=\\varnothing$\nⅢ．$W(\\text{P}) \\cap R(\\text{Q})=\\varnothing$\nⅣ．$R(\\text{P}) \\cap R(\\text{Q})=\\varnothing$",
    "options": [
     "A. Ⅰ、Ⅳ同时成立",
     "B. Ⅱ、Ⅲ同时成立",
     "C. Ⅰ、Ⅱ、Ⅲ同时成立",
     "D. Ⅰ、Ⅱ、Ⅲ、Ⅳ同时成立"
    ],
    "correctAnswer": "C",
    "explanation": "两进程并发执行结果确定的条件（Bernstein 条件）是：$R(P)\\cap W(Q)$、$W(P)\\cap R(Q)$、$W(P)\\cap W(Q)$ 都为空。两者都只读同一数据不会出错，Ⅳ不需要。选 C。",
    "keyPoints": [
     "Bernstein 条件"
    ],
    "difficulty": "中等",
    "tags": [
     "2026真题",
     "408",
     "操作系统"
    ],
    "answerNote": "题干以官方版为准：Ⅳ为 $R(\\text{P})\\cap R(\\text{Q})=\\varnothing$；neville 重制版Ⅳ误作 $R(\\text{P})\\cap W(\\text{Q})=\\varnothing$（与Ⅱ重复）。两版答案均为 C。"
   },
   {
    "id": "408-2026-28",
    "paperQuestionNumber": 28,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "内存管理·多级页表",
    "type": "choice",
    "question": "某64位系统采用三级页式存储管理方式，虚拟地址结构如下图所示。\n\n| 保留（25位） | 一级页号（9位） | 二级页号（9位） | 三级页号（9位） | 页内偏移（12位） |\n|---|---|---|---|---|\n\n若各级页表项均占8字节，则进程的第三级页表占用的页框数最多是",
    "options": [
     "A. 512",
     "B. 32 K",
     "C. 256 K",
     "D. 128 M"
    ],
    "correctAnswer": "C",
    "explanation": "页大小 $2^{12}$ B，每个第三级页表含 $2^9$ 个 8 B 的页表项，恰占 4 KB 即 1 个页框。一、二级页号共 18 位，最多有 $2^{18}$ 个第三级页表，占 $2^{18}=256$K 个页框。选 C。",
    "keyPoints": [
     "三级页表",
     "页表占用空间"
    ],
    "difficulty": "中等",
    "tags": [
     "2026真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2026-29",
    "paperQuestionNumber": 29,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "内存管理·访存性能",
    "type": "choice",
    "question": "下列页式虚拟存储管理系统的技术中，可用于降低系统平均访存时间的是\n\nⅠ．TLB\nⅡ．多级页表\nⅢ．工作集模型\nⅣ．页缓冲队列",
    "options": [
     "A. 仅Ⅰ、Ⅱ",
     "B. 仅Ⅰ、Ⅳ",
     "C. 仅Ⅱ、Ⅲ",
     "D. 仅Ⅰ、Ⅲ、Ⅳ"
    ],
    "correctAnswer": "D",
    "explanation": "TLB 减少访问页表的访存次数；工作集模型按需分配页框以减少缺页；页缓冲队列使被换出的页可能直接从内存收回，降低缺页处理代价，三者都能降低平均访存时间。多级页表是为了节省页表空间，反而增加地址转换的访存次数。选 D。",
    "keyPoints": [
     "TLB",
     "工作集",
     "页缓冲"
    ],
    "difficulty": "中等",
    "tags": [
     "2026真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2026-30",
    "paperQuestionNumber": 30,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "内存管理·页面共享",
    "type": "choice",
    "question": "假设两个进程共享一个页 S，其页表分别为 PT1 和 PT2，S 在两个进程虚拟地址空间中的起始地址分别为 VA1 和 VA2，则下列叙述中，正确的是",
    "options": [
     "A. VA1 和 VA2 相同",
     "B. VA1 和 VA2 映射到的物理地址相同",
     "C. S 在 PT1 和 PT2 中的页表项内容相同",
     "D. S 在 PT1 和 PT2 中的页表项虚拟地址相同"
    ],
    "correctAnswer": "B",
    "explanation": "共享页在两个进程中可以映射在不同的虚拟地址，但它们都对应同一个物理页框，因此 VA1、VA2 映射到的物理地址相同。两个页表项位于不同页表中，地址不同，内容（如访问权限位）也可以不同。选 B。",
    "keyPoints": [
     "共享页"
    ],
    "difficulty": "简单",
    "tags": [
     "2026真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2026-31",
    "paperQuestionNumber": 31,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "I/O 管理·设备驱动程序",
    "type": "choice",
    "question": "下列关于驱动程序的叙述中，**错误**的是",
    "options": [
     "A. 驱动程序中包含启动设备的代码",
     "B. 驱动程序中包含一组读/写设备的代码",
     "C. 驱动程序与内核之间需要定义统一的接口",
     "D. 块设备和字符设备驱动程序采用相同的 I/O 控制方式"
    ],
    "correctAnswer": "D",
    "explanation": "驱动程序包含设备初始化与启动、读写等代码，并与内核遵循统一接口。块设备一般成块传送，常采用 DMA 方式；字符设备一般按字符传送，常采用中断方式，二者 I/O 控制方式不同，D 错误。选 D。",
    "keyPoints": [
     "驱动程序",
     "I/O 控制方式"
    ],
    "difficulty": "简单",
    "tags": [
     "2026真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2026-32",
    "paperQuestionNumber": 32,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "I/O 管理·中断处理程序",
    "type": "choice",
    "question": "下列操作中，由鼠标中断处理程序完成的是",
    "options": [
     "A. 将当前进程的状态由执行态改为阻塞态",
     "B. 将 CPU 运行模式由用户模式改为内核模式",
     "C. 将接收到的输入数据存放到设备接口的数据寄存器中",
     "D. 将输入数据从设备接口的数据寄存器传送到内核数据区"
    ],
    "correctAnswer": "D",
    "explanation": "鼠标中断处理程序的工作是把输入数据从设备接口的数据寄存器读到内核缓冲区（并唤醒等待进程等）。改变 CPU 运行模式由中断响应硬件完成；数据放入接口数据寄存器由设备控制器完成；中断处理程序不会把当前进程阻塞。选 D。",
    "keyPoints": [
     "中断处理程序职责"
    ],
    "difficulty": "简单",
    "tags": [
     "2026真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2026-33",
    "paperQuestionNumber": 33,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "计算机网络概述·体系结构",
    "type": "choice",
    "question": "下列关于分层网络体系结构的叙述中，**错误**的是",
    "options": [
     "A. 有利于标准化",
     "B. 层次越多效率越高",
     "C. 有利于各层技术独立演化",
     "D. 降低网络系统设计与实现的复杂度"
    ],
    "correctAnswer": "B",
    "explanation": "分层便于标准化、使各层独立演进、降低设计实现复杂度；但层次越多，每层都要处理首部和接口，开销增加，效率反而降低。选 B。",
    "keyPoints": [
     "分层结构优缺点"
    ],
    "difficulty": "简单",
    "tags": [
     "2026真题",
     "408",
     "计算机网络"
    ]
   },
   {
    "id": "408-2026-34",
    "paperQuestionNumber": 34,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "物理层·香农定理",
    "type": "choice",
    "question": "若在带宽为200 kHz、信噪比 $S/N=1023$ 的信道上发送一个长度为1500 B的分组，则发送该分组的传输时延至少是",
    "options": [
     "A. 0.375 ms",
     "B. 0.75 ms",
     "C. 3 ms",
     "D. 6 ms"
    ],
    "correctAnswer": "D",
    "explanation": "由香农公式 $C=W\\log_2(1+S/N)=200\\text{k}\\times\\log_2 1024=2$ Mb/s。分组 $1500\\times8=12\\,000$ bit，传输时延至少 $12\\,000/(2\\times10^6)=6$ ms。选 D。",
    "keyPoints": [
     "信道极限传输速率",
     "传输时延"
    ],
    "difficulty": "简单",
    "tags": [
     "2026真题",
     "408",
     "计算机网络"
    ]
   },
   {
    "id": "408-2026-35",
    "paperQuestionNumber": 35,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "数据链路层·CSMA/CA",
    "type": "choice",
    "question": "假设某采用 CSMA/CA 的 IEEE 802.11 无线局域网，数据传输速率为300 Mbps，DIFS=128 μs，SIFS=28 μs，忽略除数据帧外的其他帧的传输时延以及信号传播时延。若主机 H 发送一个总长度为1500 B的数据帧，则 H 从开始发送数据帧时刻起，到确认接收方接收到该帧为止，所需的时间至少是",
    "options": [
     "A. 40 μs",
     "B. 68 μs",
     "C. 168 μs",
     "D. 196 μs"
    ],
    "correctAnswer": "B",
    "explanation": "H 从开始发送算起：数据帧传输时延 $1500\\times8/(300\\times10^6)=40\\,\\mu s$，接收方收到后等待 SIFS=28 μs 发出 ACK（ACK 传输时延和传播时延忽略），H 收到 ACK 即确认对方收到，共 $40+28=68\\,\\mu s$。选 B。",
    "keyPoints": [
     "802.11 帧间间隔",
     "确认机制"
    ],
    "difficulty": "中等",
    "tags": [
     "2026真题",
     "408",
     "计算机网络"
    ]
   },
   {
    "id": "408-2026-36",
    "paperQuestionNumber": 36,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "数据链路层·VLAN",
    "type": "choice",
    "question": "支持 VLAN 划分的以太网交换机，已按端口划分了2个 VLAN。VLAN 划分结果及部分端口连接主机的 MAC 地址如下图所示。\n\n【图】题36图：交换机共 24 个端口（上排 13～24，下排 1～12）。VLAN1 包含端口 1～7 和 13～19，VLAN2 包含端口 8～12 和 20～24。主机连接：H1（00-1A-2B-3C-4D-01）接端口 13；H2（00-1A-2B-3C-4D-02）接端口 2；H3（00-1A-2B-3C-4D-03）接端口 5；H4（00-1A-2B-3C-4D-04）接端口 8；H5（00-1A-2B-3C-4D-05）接端口 9；H6（00-1A-2B-3C-4D-06）接端口 12。\n\n下列具有不同目的 MAC 地址（DA）和源 MAC 地址（SA）的以太网帧 F1～F4 中，H3 会接收到的是\n\nF1：DA = 00-1A-2B-3C-4D-03，SA = 00-1A-2B-3C-4D-01\nF2：DA = 00-1A-2B-3C-4D-03，SA = 00-1A-2B-3C-4D-05\nF3：DA = FF-FF-FF-FF-FF-FF，SA = 00-1A-2B-3C-4D-02\nF4：DA = FF-FF-FF-FF-FF-FF，SA = 00-1A-2B-3C-4D-06",
    "options": [
     "A. 仅 F1、F2",
     "B. 仅 F1、F3",
     "C. 仅 F2、F4",
     "D. 仅 F3、F4"
    ],
    "correctAnswer": "B",
    "explanation": "H1（端口 13）、H2（端口 2）、H3（端口 5）属于 VLAN1，H4、H5、H6 属于 VLAN2。F1 由 H1 发给 H3，同一 VLAN，能收到；F2 来自 VLAN2 的 H5，不同 VLAN 不转发；F3 是 VLAN1 内 H2 的广播，H3 能收到；F4 是 VLAN2 内的广播，不会到达 H3。选 B。",
    "keyPoints": [
     "VLAN 隔离",
     "广播帧"
    ],
    "difficulty": "简单",
    "tags": [
     "2026真题",
     "408",
     "计算机网络"
    ],
    "hasFigure": true
   },
   {
    "id": "408-2026-37",
    "paperQuestionNumber": 37,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "网络层·路由表与路由聚合",
    "type": "choice",
    "question": "某网络在 $t_0$ 时刻的网络拓扑以及 R1 的路由表如下图所示，R1～R4 为路由器，基于链路状态路由算法计算路由，S0～S4 为 R1 的接口，链路上的数值为链路费用。若 $t_1(t_1>t_0)$ 时刻 R1 检测到连接 R1 和 R2 的链路断开，则 R1 经过重新计算路由并进行充分路由聚合后的路由表中路由项（入口）的数量是\n\n【图】网络拓扑：R1 的接口 S0 连接 Internet，S1 连接 R2（链路费用 2，$t_1$ 时刻该链路费用变为 ∞，即断开），S2 连接 R3（费用 6），S3 连接 R4（费用 3），S4 连接一台 Web 服务器。R2–R3 链路费用 5，R3–R4 链路费用 4。网络 199.10.20.0/27 连接在 R2 上，199.10.20.32/27 连接在 R3 上，199.10.20.64/26 和 199.10.20.128/25 连接在 R4 上。\n\n| 目的网络 | 接口 |\n|---|---|\n| 199.10.20.0/27 | S1 |\n| 199.10.20.32/27 | S2 |\n| 199.10.20.64/26 | S3 |\n| 199.10.20.128/25 | S3 |\n| 199.10.21.125/32 | S4 |\n| 0.0.0.0/0 | S0 |\n\nR1路由表",
    "options": [
     "A. 3",
     "B. 4",
     "C. 5",
     "D. 6"
    ],
    "correctAnswer": "B",
    "explanation": "R1–R2 断开后，到 199.10.20.0/27 的最短路径为 R1→R3→R2（费用 11），改走 S2；到 199.10.20.32/27 仍走 S2。两者合并为 199.10.20.0/26→S2。64/26、128/25 走 S3，可与前者一起聚合为 199.10.20.0/24→S3，再由更长前缀 0/26→S2 例外。加上 199.10.21.125/32→S4 和默认路由，共 4 项。选 B。",
    "keyPoints": [
     "链路状态路由",
     "最长前缀匹配",
     "路由聚合"
    ],
    "difficulty": "中等",
    "tags": [
     "2026真题",
     "408",
     "计算机网络"
    ],
    "hasFigure": true
   },
   {
    "id": "408-2026-38",
    "paperQuestionNumber": 38,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "网络层·路由协议",
    "type": "choice",
    "question": "下列路由协议中，可以将一个自治系统划分为多个区域（Area）的内部网关协议是\n\nⅠ．OSPF\nⅡ．RIP\nⅢ．BGP",
    "options": [
     "A. 仅Ⅰ",
     "B. 仅Ⅱ",
     "C. 仅Ⅰ、Ⅲ",
     "D. 仅Ⅱ、Ⅲ"
    ],
    "correctAnswer": "A",
    "explanation": "OSPF 是内部网关协议，可把自治系统划分为多个区域；RIP 不支持区域；BGP 是外部网关协议。选 A。",
    "keyPoints": [
     "OSPF 区域划分",
     "IGP 与 EGP"
    ],
    "difficulty": "简单",
    "tags": [
     "2026真题",
     "408",
     "计算机网络"
    ]
   },
   {
    "id": "408-2026-39",
    "paperQuestionNumber": 39,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "网络层·子网划分",
    "type": "choice",
    "question": "若将 IP 网络123.4.4.0/22划分为规模均等的32个子网，则 IP 地址123.4.5.211所在的子网是",
    "options": [
     "A. 123.4.4.192/27",
     "B. 123.4.4.192/28",
     "C. 123.4.5.192/27",
     "D. 123.4.5.192/28"
    ],
    "correctAnswer": "C",
    "explanation": "/22 均分 32 个子网需借 5 位，子网前缀 /27，块大小 32。123.4.5.211 中 211 按 32 对齐为 192，所在子网为 123.4.5.192/27，选 C。",
    "keyPoints": [
     "CIDR",
     "子网地址计算"
    ],
    "difficulty": "简单",
    "tags": [
     "2026真题",
     "408",
     "计算机网络"
    ]
   },
   {
    "id": "408-2026-40",
    "paperQuestionNumber": 40,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "应用层·HTTP Cookie",
    "type": "choice",
    "question": "电子商务类 Web 应用通常采用 Cookie 技术解决 HTTP 协议无状态的问题。下列叙述中，**不属于** Cookie 技术典型用途的是",
    "options": [
     "A. 用户跟踪",
     "B. 个性化推荐",
     "C. 构建虚拟购物车",
     "D. 缩短 Web 对象响应时间"
    ],
    "correctAnswer": "D",
    "explanation": "Cookie 在客户端保存服务器分配的标识，使服务器能识别用户，典型用途有用户跟踪、个性化推荐、购物车等会话状态维护。缩短 Web 对象响应时间靠缓存、持久连接等手段，不是 Cookie 的用途。选 D。",
    "keyPoints": [
     "Cookie 用途"
    ],
    "difficulty": "简单",
    "tags": [
     "2026真题",
     "408",
     "计算机网络"
    ]
   },
   {
    "id": "408-2026-41",
    "paperQuestionNumber": 41,
    "score": 13,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "查找·二叉搜索树",
    "type": "analysis",
    "question": "（本题13分）已知二叉搜索树采用二叉链表存储，类型定义如下：\n\n```c\ntypedef struct BSTNode                 //二叉搜索树结点\n{\n    int data;                         //保存结点的关键字值\n    struct BSTNode *left, *right;      //指向左孩子、右孩子的指针\n} BinTNode;\ntypedef BinTNode *BTree;               //二叉搜索树\n```\n\n对于给定的非空二叉搜索树 $T$（root 为指向 $T$ 的根结点的指针）和整数 $k$，请设计尽可能高效的查找算法：`void searchX(BTree root, int k)`，查找 $T$ 中其关键字值与 $k$ 之差的绝对值最小的所有结点，输出差值的绝对值和结点中的关键字值。要求：\n（1）给出算法的基本设计思想。（4分）\n（2）根据设计思想，采用 C 或 C++语言描述算法，关键之处给出注释。（9分）",
    "correctAnswer": "沿查找 $k$ 的路径从根向下走，边走边记录差的绝对值最小的结点（至多两个：一个小于 $k$、一个大于 $k$）；遇到等于 $k$ 的结点立即输出差值 0 并结束。时间复杂度 $O(h)$，$h$ 为树高。",
    "explanation": "在二叉搜索树中，与 $k$ 最接近的关键字只可能是 $k$ 的“不大于 $k$ 的最大值”和“不小于 $k$ 的最小值”，它们都位于查找 $k$ 的路径上。当前结点大于 $k$ 时，右子树中的值更远离 $k$，只需向左走；小于 $k$ 时只需向右走。因此一趟自顶向下的查找即可，无需遍历整棵树。",
    "steps": [
     "（1）设计思想：令 p 从根出发。若 p->data == k，差值为 0，输出该结点即可结束。否则计算 $d=|p\\to data-k|$：若 $d$ 小于当前最小值 min，则更新 min，并把结果结点记为 p（清空第二个结果）；若 $d$ 等于 min，说明出现了另一侧与 $k$ 等距的结点，记为第二个结果。然后 p->data > k 时转向左孩子，否则转向右孩子，直到 p 为空。最后输出 min 以及记录的一个或两个结点。由于关键字互不相同，等距的结点最多两个（$k-min$ 和 $k+min$）。",
     "（2）算法实现：\n```c\n#include <stdio.h>\n#include <stdlib.h>\n#include <limits.h>\nvoid searchX(BTree root, int k) {\n    BinTNode *p = root, *r1 = NULL, *r2 = NULL; // r1、r2 记录差值最小的结点\n    int min = INT_MAX, d;\n    while (p != NULL) {\n        if (p->data == k) {                 // 恰好相等，差值为0，结果唯一\n            printf(\"%d %d\\n\", 0, p->data);\n            return;\n        }\n        d = abs(p->data - k);\n        if (d < min) {                      // 找到更接近 k 的结点\n            min = d; r1 = p; r2 = NULL;\n        } else if (d == min) {              // 另一侧出现等距结点\n            r2 = p;\n        }\n        p = (p->data > k) ? p->left : p->right; // 沿查找 k 的路径前进\n    }\n    printf(\"%d %d\", min, r1->data);         // 输出差值绝对值和结点关键字\n    if (r2 != NULL) printf(\" %d\", r2->data);\n    printf(\"\\n\");\n}\n```",
     "正确性说明：若当前结点 data>k，其右子树所有值都大于 data，与 $k$ 的差更大，可以舍弃；data<k 时同理舍弃左子树。所以最优解一定出现在这条路径上。",
     "复杂度：只走一条从根到叶的路径，时间复杂度 $O(h)$（平衡时 $O(\\log n)$，最坏 $O(n)$）；空间复杂度 $O(1)$。"
    ],
    "keyPoints": [
     "二叉搜索树查找路径",
     "最接近值",
     "前驱与后继"
    ],
    "difficulty": "中等",
    "tags": [
     "2026真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2026-42",
    "paperQuestionNumber": 42,
    "score": 10,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "栈·出栈序列",
    "type": "analysis",
    "question": "（本题10分）一个栈的入栈序列是 $1,2,\\cdots,n(n\\ge 3)$。请回答下列问题。\n（1）当 $n=9$ 时，是否能得到出栈序列2，3，1，6，4，7，5，9，8？是否能得到出栈序列2，3，1，5，6，7，4，9，8？（2分）\n（2）对于由 $1,2,\\cdots,n$ 组成的任意序列 $P_1,P_2,\\cdots,P_n$ 中的元素 $P_i,P_j,P_k(i<j<k)$，当 $P_i,P_j,P_k$ 的大小满足什么关系时，序列 $P_1,P_2,\\cdots,P_n$ 不是可以得到的出栈序列？（2分）\n（3）当 $n=4$ 时，可以得到的以2开头的出栈序列的个数是多少？（2分）\n（4）若当 $n=k-1$ 时可以得到的出栈序列个数为 $M$，则当 $n=k$ 时可以得到的以1开头的出栈序列的个数是多少？可以得到的以2开头的出栈序列的个数是多少？可以得到的所有出栈序列的个数是多少？（4分）",
    "correctAnswer": "（1）2，3，1，6，4，7，5，9，8 不能得到；2，3，1，5，6，7，4，9，8 能得到。（2）存在 $i<j<k$ 使 $P_j<P_k<P_i$ 时不是出栈序列。（3）5 个。（4）以 1 开头的有 $M$ 个，以 2 开头的有 $M$ 个，总数为 $\\dfrac{4k-2}{k+1}M$。",
    "explanation": "出栈序列可以用模拟判定：按 1～n 顺序入栈，需要输出的元素若在栈顶就出栈，否则继续入栈直到它到栈顶；若它已在栈中但不在栈顶则不合法。不合法的本质是出现“大—小—中”的 312 模式。总数是卡特兰数 $C_n=\\frac{1}{n+1}\\binom{2n}{n}$。",
    "steps": [
     "（1）序列 2，3，1，6，4，7，5，9，8：1、2 入栈，2 出；3 入出；1 出；4、5、6 入栈，6 出，此时栈顶为 5，而下一个要输出 4，不可能。故不能得到。",
     "序列 2，3，1，5，6，7，4，9，8：2 出（栈中 1）；3 入出；1 出；4、5 入，5 出；6 入出；7 入出；4 出；8、9 入，9 出；8 出。全部合法，能得到。",
     "（2）若 $P_i$ 最先出栈且 $P_i>P_j,P_k$，则 $P_i$ 出栈时比它小的 $P_j,P_k$ 都已在栈中，且较小者在下。若 $P_j<P_k<P_i$，$P_k$ 压在 $P_j$ 之上，必须先于 $P_j$ 出栈，与 $j<k$ 矛盾。所以存在 $i<j<k$ 且 $P_j<P_k<P_i$ 时，序列不是出栈序列（反之没有这种模式的序列都能得到）。",
     "（3）$n=4$ 以 2 开头：1、2 入栈后 2 出，栈中剩 1，后续还有 3、4。可得 2134、2143、2314、2341、2431 共 5 个。",
     "（4）以 1 开头：1 入栈立即出栈，余下 $2,\\dots,k$ 共 $k-1$ 个元素的出栈序列任意，共 $M$ 个。",
     "以 2 开头：1、2 入栈，2 出栈后栈中只有 1，等价于“1 已先入栈”的 $1,3,4,\\dots,k$ 这 $k-1$ 个元素的出栈过程，而 $k-1$ 个元素的任何出栈过程第一步都是让第一个元素入栈，所以个数也为 $M$。",
     "全部出栈序列数为卡特兰数：$C_{k-1}=M$，$C_k=\\dfrac{2(2k-1)}{k+1}C_{k-1}=\\dfrac{4k-2}{k+1}M$。"
    ],
    "keyPoints": [
     "合法出栈序列判定",
     "312 模式",
     "卡特兰数递推"
    ],
    "difficulty": "困难",
    "tags": [
     "2026真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2026-43",
    "paperQuestionNumber": 43,
    "score": 10,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "指令系统·指令格式与编码",
    "type": "analysis",
    "question": "（本题10分）某16位计算机 C 按字节编址，通用寄存器 R0～R15 的编号为0～15，存储器地址为16位，采用定长指令字，指令格式有 R、I 和 M 型，如下所示。\n\n| 格式 | 4位 | 4位 | 4位 | 4位 | 功能说明 |\n|---|---|---|---|---|---|\n| R型 | 0000 | rt | rs/num | op1 | R[rt]←R[rt] op1 R[rs]，R[rt]←R[rt] op1 num |\n| I型 | op2 | rt | imm8（占后两个4位字段） | | R[rt]←R[rt] op2 imm8 |\n| M型 | op3 | offset（占后三个4位字段） | | | R[0]←M[R[15]+offset]，M[R[15]+offset]←R[0] |\n\n其中，op1 为0001、0010分别表示加、左移指令，op2 为0100表示加立即数指令，op3 为1110、1111分别表示取数、存数指令，R[r]表示寄存器 r 中的内容，num 为移位位数，M[addr]表示存储器地址 addr 中的内容。请回答下列问题。\n（1）主存单元和通用寄存器的宽度各是多少位？（2分）\n（2）op1 和 op2 的编码是否可以相同？op2 和 op3 的编码是否可以相同？（2分）\n（3）若 R[2]=ABCDH，R[9]=F001H，则指令0000 0010 1001 0001执行后，R2 和 R9 中内容分别是多少（用十六进制表示）？（2分）\n（4）若变量 $x,y$ 均为16位带符号整数，在存储器中依次从低地址向高地址连续存放，$x$ 的地址在 R15 中，实现“`y=16*x - 5;`”的4条指令 I1～I4 如题43表所示，写出①～④处的内容。（4分）\n\n| 指令 | 第1个4位 | 第2个4位 | 第3个4位 | 第4个4位 |\n|---|---|---|---|---|\n| I1： | ① | 0000 | 0000 | 0000 |\n| I2： | 0000 | ②（占第2、3个4位字段） | | 0010 |\n| I3： | 0100 | 0000 | ③（占第3、4个4位字段） | |\n| I4： | 1111 | ④（占第2、3、4个4位字段） | | |\n\n题43表",
    "correctAnswer": "（1）主存单元 8 位，通用寄存器 16 位。（2）op1 与 op2 可以相同；op2 与 op3 不能相同。（3）R2=9BCEH，R9=F001H。（4）①1110；②0000 0100；③1111 1011；④0000 0000 0010。",
    "explanation": "R 型指令由首字段 0000 标识，op1 位于最后 4 位，与位于首字段的 op2、op3 不在同一位置；I 型与 M 型都靠首字段区分，必须不同。“$y=16x-5$”可用取数、左移 4 位、加立即数 $-5$、存数四条指令实现。",
    "steps": [
     "（1）按字节编址，主存单元宽度 8 位；计算机字长 16 位，通用寄存器宽 16 位（存储器地址也为 16 位，可用寄存器存放地址）。",
     "（2）R 型指令的首字段固定为 0000，op1 在最低 4 位，译码时先看首字段，所以 op1 可与 op2 编码相同。op2、op3 都在首字段，用于区分 I 型和 M 型指令，不能相同（也都不能为 0000）。",
     "（3）0000 0010 1001 0001：首字段 0000 为 R 型，rt=0010（R2），rs=1001（R9），op1=0001 为加法。R2←ABCDH+F001H=1 9BCEH，取低 16 位为 9BCEH；R9 不变，为 F001H。",
     "（4）I1：取数 R0←M[R15+0]，即读入 $x$，①=op3（取数）=1110。",
     "I2：R 型左移，rt=R0，num=4（乘 16），op1=0010，②=0000 0100。",
     "I3：I 型加立即数（op2=0100），rt=R0，imm8=$-5$ 的补码 1111 1011，③=1111 1011。",
     "I4：存数（op3=1111）M[R15+2]←R0，$y$ 紧接在 $x$ 之后，地址为 $x$ 的地址加 2，offset=2，④=0000 0000 0010。"
    ],
    "keyPoints": [
     "定长指令格式",
     "扩展操作码",
     "补码立即数",
     "机器代码编写"
    ],
    "difficulty": "中等",
    "tags": [
     "2026真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2026-44",
    "paperQuestionNumber": 44,
    "score": 13,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "CPU·数据通路与控制信号",
    "type": "analysis",
    "question": "（本题13分）假定题43中计算机 C 的部分数据通路如题44图所示。\n\n【图】题44图（部分数据通路，单总线外接主存）：通用寄存器组 GPRs 有读端口 ra、rb 和写端口 rw，busA=R[ra]、busB=R[rb]、R[rw]=busW，写使能由 RegWr 控制（RegWr=1 表示可写入）。部件①的输入为 IR.rt 和常数 15，输出接 ra；部件②的输入为 IR.rs 和常数 0，输出接 rb（①、②各有一条控制信号）。rw 由二选一 MUX（控制信号 RegDst）给出：0 端为常数 0，1 端为 IR.rt。ALU 的 A 端来自二选一 MUX（ALUAsrc）：0 端为 PC，1 端为 busA；B 端来自三选一 MUX（ALUBsrc）：0 端为 busB，1 端为常数 2，2 端为扩展器输出。扩展器输入 $\\text{IR}_{11\\sim 0}$（12 位），输出 16 位，扩展方式由 ExtOp 控制；ALU 运算由 ALUctr 控制。ALU 输出送 PC（由 PCin 控制写入）、送 MAR 前的二选一 MUX（MARsrc）的 1 端（该 MUX 的 0 端为 PC），并送写回二选一 MUX（RegWsrc）的 1 端；该 MUX 的 0 端为 MDR 的输出，输出即 busW。busB 还送 MDR；MDR 输出也送 IR。MAR 接地址总线 ABus，MDR 接数据总线 DBus，控制单元接收 IR 并经控制总线 CBus 与主存储器相连、输出各控制信号。\n\n图中带箭头虚线表示控制信号，IR.rt、IR.rs 分别表示 IR 中的 rt、rs 字段，$\\text{IR}_{11\\sim 0}$ 为 IR 中低12位。要求取指令周期内完成 PC 增量操作。请回答下列问题。\n（1）题44图中①和②是同一类部件，其名称是什么？（1分）\n（2）已知 I 型指令中 imm8 可以是带符号整数或无符号整数，M 型指令中 offset 是带符号整数，控制信号 ExtOp 至少有几位？为什么？（2分）\n（3）取指周期中，MARsrc、ALUAsrc、ALUBsrc、RegWr 的取值各是什么？（4分）\n（4）左移指令执行周期中，ALUBsrc、RegWsrc、RegDst、RegWr 的取值各是什么？ExtOp 是否可以与 M 型指令的 ExtOp 取值相同？为什么？（6分）",
    "correctAnswer": "（1）多路选择器（MUX）。（2）ExtOp 至少 2 位：需区分 imm8 零扩展、imm8 符号扩展、12 位 offset 符号扩展三种情况。（3）MARsrc=0，ALUAsrc=0，ALUBsrc=01，RegWr=0。（4）ALUBsrc=10，RegWsrc=1，RegDst=1，RegWr=1；ExtOp 可以与 M 型相同，因为移位位数 num 只取 $\\text{IR}_{7\\sim4}$，扩展方式不影响它。",
    "explanation": "①选择 ra 来自 IR.rt 或常数 15（M 型指令用 R15 作基址），②选择 rb 来自 IR.rs 或常数 0（存数指令读 R0），都是多路选择器。取指要完成 MAR←PC 和 PC←PC+2（16 位定长指令，按字节编址）。左移指令执行时 ALU 的 A 端为 R[rt]，B 端为扩展器给出的立即数字段，结果写回 rt。",
    "steps": [
     "（1）①在 IR.rt 与常数 15 之间选择 ra，②在 IR.rs 与常数 0 之间选择 rb，都是多路选择器（MUX）。",
     "（2）扩展器需支持：I 型 imm8 为无符号数时零扩展；imm8 为带符号数时符号扩展；M 型 12 位 offset 符号扩展。至少 3 种扩展方式，ExtOp 至少需要 $\\lceil\\log_2 3\\rceil=2$ 位。",
     "（3）取指周期：MAR←PC，MARsrc=0（选 PC）；同时用 ALU 计算 PC+2，ALUAsrc=0（A 端选 PC），ALUBsrc=01（B 端选常数 2），结果写回 PC；该周期不写通用寄存器，RegWr=0。",
     "（4）左移指令 R[rt]←R[rt]<<num：①选 IR.rt 使 busA=R[rt]，A 端选 busA；B 端选扩展器输出（其中含 num 字段），ALUBsrc=10；写回数据取 ALU 结果，RegWsrc=1；写入寄存器号为 rt，RegDst=1；写寄存器，RegWr=1。",
     "num 位于 $\\text{IR}_{7\\sim4}$，扩展器对 $\\text{IR}_{11\\sim0}$ 做符号扩展还是零扩展只影响高位，不改变 $\\text{IR}_{7\\sim4}$；ALU 移位时只取移位量所在的位。所以左移指令的 ExtOp 取任何值都可以，自然可以与 M 型指令的 ExtOp（符号扩展 12 位）相同，从而简化控制逻辑。"
    ],
    "keyPoints": [
     "多路选择器",
     "扩展器控制",
     "取指周期",
     "控制信号取值"
    ],
    "difficulty": "中等",
    "tags": [
     "2026真题",
     "408",
     "计算机组成原理"
    ],
    "hasFigure": true
   },
   {
    "id": "408-2026-45",
    "paperQuestionNumber": 45,
    "score": 7,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "进程管理·CPU 调度",
    "type": "analysis",
    "question": "（本题7分）某系统采用基于抢占式优先权（优先权值越大优先权越高）和时间片轮转的 CPU 调度算法，仅在时钟中断发生时才能抢占 CPU，时钟中断间隔时间为10 ms。每当进程进入就绪队列时，其时间片大小均设置为50 ms。进程因时间片用完而再次进入就绪队列时，若其优先权值大于0，则优先权值减1。进程因优先权低被抢占 CPU 而再次进入就绪队列时，其优先权值不变。优先权相同时，先进入就绪队列的进程先执行。假设系统中有4个进程 P1～P4，各进程的到达时刻、初始优先权值、所需的 CPU 执行时间如题45表所示。\n\n| 进程 | 到达时刻 | 初始优先权值 | CPU 执行时间 |\n|---|---|---|---|\n| P1 | 10 ms | 3 | 95 ms |\n| P2 | 10 ms | 4 | 20 ms |\n| P3 | 12 ms | 2 | 40 ms |\n| P4 | 14 ms | 5 | 60 ms |\n\n题45表\n\n请回答下列问题。\n（1）在忽略时钟中断处理及 CPU 调度时间开销的情况下，若将10 ms时刻发生的时钟中断记为第一次时钟中断，且从此时开始进行 CPU 调度，则从10 ms时刻开始到4个进程都运行结束为止，时钟中断和 CPU 调度各发生了多少次？第一次执行 P1、P3、P4 的时刻分别是什么？（5分）\n（2）若时间片由50 ms改为100 ms，则 CPU 调度次数增加、不变还是减少？若时钟中断间隔时间由10 ms改为1 ms，则系统开销增加、不变还是减少？（2分）",
    "correctAnswer": "（1）时钟中断 22 次，CPU 调度 7 次；P1、P3、P4 第一次执行的时刻分别为 90 ms、140 ms、20 ms。（2）时间片改为 100 ms 时调度次数减少；时钟中断间隔改为 1 ms 时系统开销增加。",
    "explanation": "只在时钟中断时才可能抢占；进程运行完毕或时间片用完时也要调度。按时间推进，记录每次调度的时刻和被选中的进程。",
    "steps": [
     "10 ms（第 1 次中断）：P1(3)、P2(4) 就绪，调度 P2 运行（调度第 1 次）。",
     "20 ms：P3(2)、P4(5) 已到达，P4 优先权高于 P2，抢占，P2（剩 10 ms，优先权 4）回就绪队列，调度 P4（第 2 次）。",
     "70 ms：P4 用完 50 ms 时间片（剩 10 ms），优先权减为 4 后进入就绪队列，排在同为 4 的 P2 之后；调度 P2（第 3 次）。80 ms：P2 运行结束，调度 P4（第 4 次）。90 ms：P4 结束，调度 P1（第 5 次）。",
     "140 ms：P1 用完时间片（剩 45 ms），优先权减为 2，排在先进入队列的 P3 之后；调度 P3（第 6 次）。180 ms：P3 结束，调度 P1（第 7 次）。225 ms：P1 结束，全部完成。",
     "时钟中断在 10，20，…，220 ms 各发生一次，共 22 次；CPU 调度共 7 次。第一次执行 P1、P3、P4 的时刻分别为 90 ms、140 ms、20 ms。",
     "（2）时间片改为 100 ms 后，P4（60 ms）、P1（95 ms）都能在一个时间片内完成，不再因时间片用完而重新调度，调度次数减少。时钟中断间隔改为 1 ms，中断次数增加为原来的约 10 倍，中断处理开销增加，系统开销增加。"
    ],
    "keyPoints": [
     "抢占式优先权调度",
     "时间片轮转",
     "时钟中断",
     "调度开销"
    ],
    "difficulty": "困难",
    "tags": [
     "2026真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2026-46",
    "paperQuestionNumber": 46,
    "score": 8,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "文件管理·索引节点与空间管理",
    "type": "analysis",
    "question": "（本题8分）某基于索引节点（inode）的文件系统的目录项由文件名和索引节点号构成。磁盘中存放了索引节点表、位图、目录等元数据以及文件数据，盘块大小为4 KB，盘块号占4 B。索引节点表包含了所有文件的索引节点，位于从100号盘块开始的4096个连续盘块中，索引节点号是索引节点在该表中的序号，从0开始编号。每个索引节点占128 B，包含直接地址项5个，一次间接地址项、二次间接地址项、三次间接地址项各1个。磁盘块位图和索引节点位图分别用于描述磁盘块和索引节点占用情况，0表示未占用，1表示已占用。某子目录树如题46图所示，其中各文件的文件名和索引节点号如题46表所示，file 大小为30 KB。\n\n【图】题46图：子目录树中，目录 dir 下有子目录 dir1，dir1 下有文件 file。\n\n| 文件名 | 索引节点号 |\n|---|---|\n| dir | 100 |\n| dir1 | 201 |\n| file | 1000 |\n\n题46表\n\n请回答下列问题。\n（1）file 的索引节点存放在磁盘的几号盘块中？若 file 的索引节点已读入内存，则访问 file 中偏移地址为21460的一个字节数据，最多需要访问几个磁盘块？该文件系统在空间足够大的磁盘中最多能创建多少个文件？（3分）\n（2）若要删除目录 dir1，则文件系统需要对哪些元数据执行哪些操作？（5分）",
    "correctAnswer": "（1）file 的索引节点在 131 号盘块；访问偏移 21460 最多访问 2 个盘块；最多可创建 131 072（128K）个文件。（2）回收 file 的 8 个数据块和 1 个一次间接索引块、dir1 的目录数据块（在磁盘块位图中对应位清 0），在索引节点位图中把 1000、201 号对应位清 0，并在目录 dir 中删除 dir1 的目录项（同时更新 dir 的索引节点）。",
    "explanation": "每个盘块可放 $4096/128=32$ 个索引节点，索引节点号除以 32 得到其在索引节点表中的块序号。文件的逻辑块号为偏移除以 4 KB，前 5 块直接寻址，之后用一次间接索引。删除目录 dir1 时它非空，要连同其中的 file 一起删除。",
    "steps": [
     "（1）索引节点号 1000 位于表中第 $\\lfloor1000/32\\rfloor=31$ 块，表从 100 号盘块开始，故在 $100+31=131$ 号盘块。",
     "偏移 21460：逻辑块号 $\\lfloor21460/4096\\rfloor=5$，即第 6 个块，超出 5 个直接地址项，需先读一次间接索引块，再读数据块，共 2 个盘块。",
     "索引节点表共 4096 个盘块，每块 32 个索引节点，共 $4096\\times32=131\\,072$ 个索引节点，最多能创建 131 072 个文件（含目录）。",
     "（2）file 大小 30 KB，占 $\\lceil30/4\\rceil=8$ 个数据块：5 个直接块 + 一次间接块指向的 3 个块。删除 dir1 需先删除其中的 file：在磁盘块位图中把 file 的 8 个数据块和 1 个一次间接索引块对应的位置 0；在索引节点位图中把 1000 号对应的位置 0。",
     "删除 dir1 本身：在磁盘块位图中把 dir1 目录文件占用的盘块对应位置 0；在索引节点位图中把 201 号对应位置 0。",
     "最后修改父目录 dir 的目录文件，删除 dir1 对应的目录项（并相应修改 dir 索引节点中的大小、修改时间等信息）。"
    ],
    "keyPoints": [
     "索引节点表定位",
     "混合索引",
     "位图",
     "删除目录"
    ],
    "difficulty": "中等",
    "tags": [
     "2026真题",
     "408",
     "操作系统"
    ],
    "hasFigure": true
   },
   {
    "id": "408-2026-47",
    "paperQuestionNumber": 47,
    "score": 9,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "传输层·TCP 连接管理与拥塞控制",
    "type": "analysis",
    "question": "（本题9分）人工智能（AI）是引领未来的战略性技术，其发展高度依赖强大的算力供给，通过网络互联分散的算力中心，可以充分聚合算力资源，满足人工智能对大规模算力的需求，支撑人工智能国家发展战略。某算力调度交易平台聚合各地的算力中心的算力，向用户提供算力服务的示意场景如题47图所示。算力用户 C 向平台申请算力服务，平台通过优化调度各算力中心算力，向 C 授权使用算力中心 $i$ 的算力，$S_i$ 为算力中心 $i$ 的负载均衡服务器，用于接收算力用户的计算任务描述数据文件，并向算力中心 $i$ 内部分派计算任务。为确保可靠传输，假设 C 建立一条 TCP 连接向服务器 $S_i$ 上传一个总长度为2000 B的计算任务描述数据文件，拥塞窗口初始阈值为8 MSS，MSS=500 B，$S_i$ 对收到的每个 TCP 段进行确认，且确认段不封装数据，接收窗口 rwnd 始终为1000 B，RTT=5 ms。C 建立连接时选择的初始序号为1000，$S_i$ 选择的初始序号为2000，SYN、ACK、FIN 为标志位，seq 为序号，ack_seq 为确认序号。在整个文件传输过程中未出现任何重传或报文段丢失。\n\n【图】题47图：Internet 云中有算力中心 1（负载均衡服务器 $S_1$）、算力中心 $i$（$S_i$）、……、算力中心 $n$（$S_n$），各算力中心与“算力调度交易平台”相连；算力用户 C 位于下方。虚线箭头表示 C 与 $S_i$ 之间的双向通信。\n\n请回答下列问题。\n（1）C 与 $S_i$ 建立 TCP 连接过程需要几次握手？C 收到的 SYN=1、ACK=1的 TCP 段的确认序号（ack_seq）是多少？（2分）\n（2）当 C 接收到 $S_i$ 发送的“ACK=1，seq=2001，ack_seq=2001，rwnd=1000”确认段后，C 的拥塞窗口增加到多少？C 的发送窗口设置为多少？（2分）\n（3）C 与 $S_i$ 释放 TCP 连接过程需要几次挥手？C 收到的最后一个 TCP 报文段的序号（seq）、确认序号（ack_seq）、FIN 的值分别是多少？（4分）\n（4）若忽略报文段传输时延，且时间从 C 请求建立 TCP 连接时刻算起，则 C 确认 $S_i$ 已成功接收到文件的时间是多少？（1分）",
    "correctAnswer": "（1）3 次握手；ack_seq=1001。（2）拥塞窗口增至 3 MSS=1500 B，发送窗口为 1000 B（2 MSS）。（3）4 次挥手；C 最后收到的段 seq=2001，ack_seq=3002，FIN=1。（4）20 ms。",
    "explanation": "SYN、FIN 各占一个序号。C 的数据从 1001 开始，共 2000 B，到 3000 结束；$S_i$ 不发送数据，SYN 用掉 2000，之后其序号一直为 2001。慢开始阶段每收到一个确认 cwnd 加 1 MSS，发送窗口取 cwnd 与 rwnd 的较小值。",
    "steps": [
     "（1）TCP 用三次握手建立连接。C 的初始序号为 1000，SYN 占一个序号，$S_i$ 回复的 SYN+ACK 段中 ack_seq=1001。",
     "（2）慢开始从 cwnd=1 MSS 开始：C 发出 1001～1500，收到 ack_seq=1501 后 cwnd=2 MSS；接着发 1501～2000 等，收到 ack_seq=2001 的确认后 cwnd 增加到 3 MSS=1500 B。发送窗口 $=\\min(\\text{cwnd},\\text{rwnd})=\\min(1500,1000)=1000$ B。",
     "（3）释放连接需要四次挥手：C 发 FIN；$S_i$ 回 ACK；$S_i$ 发 FIN；C 回 ACK。C 的数据占 1001～3000，FIN 的序号为 3001；$S_i$ 未发送数据，其序号为 2001。C 最后收到的是 $S_i$ 的 FIN 段：seq=2001，ack_seq=3002，FIN=1。",
     "（4）0 时刻 C 发 SYN，5 ms 收到 SYN+ACK，随第三次握手发出第 1 段（cwnd=1）；10 ms 收到确认，cwnd=2，发送窗口 1000 B，发出第 2、3 段；15 ms 收到这两段的确认，发送第 4 段（受 rwnd=1000 B 限制，此时只剩 500 B 数据）；20 ms 收到对第 4 段的确认，C 确认文件全部被收到，用时 $4\\times5=20$ ms。"
    ],
    "keyPoints": [
     "三次握手",
     "慢开始",
     "发送窗口",
     "四次挥手",
     "序号计算"
    ],
    "difficulty": "中等",
    "tags": [
     "2026真题",
     "408",
     "计算机网络"
    ],
    "hasFigure": true
   }
  ]
 },
 {
  "id": "paper-408-2025",
  "year": 2025,
  "domain": "cs_408",
  "category": "408",
  "paperType": "real",
  "badgeLabel": "2025 全国统考",
  "title": "2025 年全国硕士研究生招生考试 · 408 计算机学科专业基础真题",
  "subtitle": "全国统考 · 代码 408 · 满分 150 分 · 180 分钟",
  "totalScore": 150,
  "durationMinutes": 180,
  "description": "2025 年408全国统考真题整卷，共 47 题，含答案与逐题解析。",
  "isRecalled": false,
  "sources": [
   "https://github.com/DzmingLi/408-official-resources/blob/HEAD/%E5%8E%86%E5%B9%B4%E7%9C%9F%E9%A2%98%2B%E5%8F%82%E8%80%83%E8%A7%A3%E7%AD%94/2025/2025.typ",
   "https://github.com/DzmingLi/408-official-resources/blob/HEAD/%E5%8E%86%E5%B9%B4%E7%9C%9F%E9%A2%98%2B%E5%8F%82%E8%80%83%E8%A7%A3%E7%AD%94/2025/2025-%E7%AD%94%E6%A1%88.typ",
   "https://github.com/neville-studio/408-exam-paper/blob/HEAD/papers-rebuild/2025.pdf",
   "https://github.com/neville-studio/408-exam-paper/blob/HEAD/answers/2025-answer.pdf"
  ],
  "questions": [
   {
    "id": "408-2025-01",
    "paperQuestionNumber": 1,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "绪论·时间复杂度",
    "type": "choice",
    "question": "下列程序段的时间复杂度是\n\n```c\nint count=0, i, j;\nfor(i=1; i*i<=n; i++)\n    for(j=1; j<=i; j++)\n        count++;\n```",
    "options": [
     "A. $O(\\log n)$",
     "B. $O(n)$",
     "C. $O(n \\log n)$",
     "D. $O(n^2)$"
    ],
    "correctAnswer": "B",
    "explanation": "外层循环在 $i^2\\le n$ 时执行，$i$ 取 $1\\sim\\sqrt n$；内层对每个 $i$ 执行 $i$ 次。count++ 共执行 $\\sum_{i=1}^{\\sqrt n} i\\approx n/2$ 次，时间复杂度为 $O(n)$，选 B。",
    "keyPoints": [
     "嵌套循环频度"
    ],
    "difficulty": "简单",
    "tags": [
     "2025真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2025-02",
    "paperQuestionNumber": 2,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "栈·括号匹配",
    "type": "choice",
    "question": "已知算法 A 用于检查字符串中各类括号是否匹配，A 执行过程中使用初始为空的栈保存遇到的括号。若栈的容量是3，则下列选项中，A **不能**处理的是",
    "options": [
     "A. $(a + [b + (c+d)/e] + f) + g-h$",
     "B. $[a*((b+c)/(d-e)+f/g)-h]$",
     "C. $[a*(b-(c-d)*e/(f+g))-h]$",
     "D. $[a-(b+[c*(d+e)-f]+g+h)]$"
    ],
    "correctAnswer": "D",
    "explanation": "括号匹配时左括号入栈、遇到右括号出栈，所需栈容量等于括号的最大嵌套深度。A、B、C 的最大嵌套深度都是 3；D 中依次出现 [、(、[、( 四个尚未闭合的左括号，嵌套深度为 4，容量为 3 的栈会溢出，选 D。",
    "keyPoints": [
     "括号匹配算法",
     "栈的最大深度"
    ],
    "difficulty": "简单",
    "tags": [
     "2025真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2025-03",
    "paperQuestionNumber": 3,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "二叉树·顺序存储",
    "type": "choice",
    "question": "若二叉树的结点值均为正整数，采用顺序存储方式保存在数组 $R$ 中，用 $-1$ 表示结点不存在，则下列数组中，**不能**表示一棵二叉树的是",
    "options": [
     "A. $R[ ]=\\{20,15,40,-1,-1,35\\}$",
     "B. $R[ ]=\\{15,40,10,18,35,-1,-1\\}$",
     "C. $R[ ]=\\{15,40,10,-1,-1,-1,12\\}$",
     "D. $R[ ]=\\{17,20,35,-1,18,45,-1,-1,19,27\\}$"
    ],
    "correctAnswer": "D",
    "explanation": "按层序编号（下标从 1 起）存储时，结点 $i$ 的双亲是 $\\lfloor i/2\\rfloor$，存在的结点其双亲必须存在。D 中第 9 个元素 19 的双亲是第 4 个元素，而第 4 个元素为 $-1$（不存在），矛盾，故 D 不能表示二叉树。其余各项中存在的结点都有存在的双亲。选 D。",
    "keyPoints": [
     "二叉树顺序存储",
     "双亲下标关系"
    ],
    "difficulty": "简单",
    "tags": [
     "2025真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2025-04",
    "paperQuestionNumber": 4,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "树与森林·转换",
    "type": "choice",
    "question": "下列关于二叉树及森林的叙述中，正确的是",
    "options": [
     "A. 完全二叉树中不存在度为1的结点",
     "B. 任意一个森林都可以转换为一棵二叉树",
     "C. 二叉树的分支结点个数比叶结点个数少",
     "D. 表达式树的根中保存的是最先计算的运算符"
    ],
    "correctAnswer": "B",
    "explanation": "完全二叉树最多可以有 1 个度为 1 的结点，A 错；任何森林都能按“左孩子右兄弟”规则转换为唯一的二叉树，B 对；由 $n_0=n_2+1$，分支结点数 $n_1+n_2$ 可以不少于叶结点数（如单支树），C 错；表达式树的根保存的是最后计算的运算符，D 错。选 B。",
    "keyPoints": [
     "森林与二叉树的转换",
     "完全二叉树性质"
    ],
    "difficulty": "简单",
    "tags": [
     "2025真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2025-05",
    "paperQuestionNumber": 5,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "树·哈夫曼编码",
    "type": "choice",
    "question": "设字符集 S 包含7个字符，各字符出现的频次分别为2，3，4，6，8，10，11。现为 S 中的各字符构造哈夫曼编码，编码长度**不小于**3的字符个数是",
    "options": [
     "A. 2",
     "B. 3",
     "C. 4",
     "D. 5"
    ],
    "correctAnswer": "D",
    "explanation": "依次合并：2+3=5，4+5=9，6+8=14，9+10=19，11+14=25，19+25=44。各叶结点深度（即编码长度）：10、11 为 2；4、6、8 为 3；2、3 为 4。编码长度不小于 3 的字符有 4、6、8、2、3 共 5 个，选 D。",
    "keyPoints": [
     "哈夫曼树构造",
     "编码长度"
    ],
    "difficulty": "中等",
    "tags": [
     "2025真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2025-06",
    "paperQuestionNumber": 6,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "图·基本概念",
    "type": "choice",
    "question": "下列关于图的叙述中，正确的是",
    "options": [
     "A. 有向图必存在入度为0的顶点",
     "B. 有向无环图的拓扑有序序列存在且唯一",
     "C. 各顶点的度均大于等于2的无向图必有回路",
     "D. 可用 BFS 算法求出带权图中每一对顶点间的最短路径"
    ],
    "correctAnswer": "C",
    "explanation": "有向环中每个顶点入度都至少为 1，A 错；DAG 的拓扑序列存在但不一定唯一，B 错；若无向图无回路则为森林，必有度不超过 1 的顶点，所以各顶点度均不小于 2 的无向图必有回路，C 对；BFS 只能求无权图（或等权图）的最短路径，D 错。选 C。",
    "keyPoints": [
     "回路判定",
     "拓扑序列",
     "最短路径"
    ],
    "difficulty": "简单",
    "tags": [
     "2025真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2025-07",
    "paperQuestionNumber": 7,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "查找·分块查找",
    "type": "choice",
    "question": "已知查找表中有400个元素，查找每个元素的概率相同。采用分块查找法进行查找，且均匀分块。若采用顺序查找法确定元素所在的块，且块内也采用顺序查找法，为使查找效率最高，则每块包含的元素个数应为",
    "options": [
     "A. 8",
     "B. 10",
     "C. 20",
     "D. 25"
    ],
    "correctAnswer": "C",
    "explanation": "设每块 $s$ 个元素，共 $n/s$ 块，块间、块内均顺序查找时 $ASL=\\frac{n/s+1}{2}+\\frac{s+1}{2}$，当 $s=\\sqrt n$ 时最小。$\\sqrt{400}=20$，选 C。",
    "keyPoints": [
     "分块查找平均查找长度"
    ],
    "difficulty": "简单",
    "tags": [
     "2025真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2025-08",
    "paperQuestionNumber": 8,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "查找·B 树",
    "type": "choice",
    "question": "给定7个不同的关键字，能够构造的不同4阶 B 树的个数最多是",
    "options": [
     "A. 7",
     "B. 8",
     "C. 9",
     "D. 10"
    ],
    "correctAnswer": "C",
    "explanation": "4 阶 B 树每个结点 1～3 个关键字，非根结点至少 1 个关键字，叶结点在同一层。高度为 2：根含 1 个关键字时两叶共 6 个，只有 (3,3) 1 种；根含 2 个时三叶共 5 个且每叶 1～3 个，有 (1,1,3)、(1,2,2) 的排列共 6 种；根含 3 个时四叶各 1 个，1 种。高度为 3 时 7 个关键字恰好构成每结点 1 个关键字的满树，1 种。共 $1+6+1+1=9$ 种，选 C。",
    "keyPoints": [
     "B 树结构约束",
     "计数"
    ],
    "difficulty": "困难",
    "tags": [
     "2025真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2025-09",
    "paperQuestionNumber": 9,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "查找·散列冲突处理",
    "type": "choice",
    "question": "下列关于散列方法处理冲突的叙述中，正确的是",
    "options": [
     "A. 只要散列表不满，线性探查再散列一定能找到一个空闲位置",
     "B. 只要散列表不满，二次探查再散列一定能找到一个空闲位置",
     "C. 线性探查再散列处理的冲突，一定是发生在同义词之间的冲突",
     "D. 二次探查再散列处理的冲突，一定是发生在非同义词之间的冲突"
    ],
    "correctAnswer": "A",
    "explanation": "线性探查会依次检查所有单元，只要表不满一定能找到空位，A 对；二次探查只能探查到部分单元，表不满时也可能找不到空位，B 错；线性探查会产生“堆积”，非同义词之间也会冲突，C 错；二次探查处理的冲突既可能发生在同义词之间也可能发生在非同义词之间，D 错。选 A。",
    "keyPoints": [
     "线性探查",
     "二次探查",
     "同义词与堆积"
    ],
    "difficulty": "中等",
    "tags": [
     "2025真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2025-10",
    "paperQuestionNumber": 10,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "排序·算法比较",
    "type": "choice",
    "question": "下列排序算法中，最坏情况下元素移动次数最少的是",
    "options": [
     "A. 起泡排序",
     "B. 直接插入排序",
     "C. 快速排序",
     "D. 简单选择排序"
    ],
    "correctAnswer": "D",
    "explanation": "简单选择排序每趟最多交换一次，最坏情况下共移动 $3(n-1)$ 次，为 $O(n)$；起泡、直接插入最坏要移动 $O(n^2)$ 次，快速排序最坏也是 $O(n^2)$ 次。选 D。",
    "keyPoints": [
     "元素移动次数"
    ],
    "difficulty": "简单",
    "tags": [
     "2025真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2025-11",
    "paperQuestionNumber": 11,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "排序·希尔排序",
    "type": "choice",
    "question": "对含9个关键字的初始序列进行排序，若序列的变化情况如下所示，则下列排序算法中，采用的是\n\n| 序列 | 关键字 |\n|---|---|\n| 初始序列 | 5，25，40，30，10，20，45，15，35 |\n| 第1趟排序后的序列 | 5，10，20，30，15，35，45，25，40 |\n| 第2趟排序后的序列 | 5，10，15，25，20，30，40，35，45 |",
    "options": [
     "A. 希尔排序",
     "B. 基数排序",
     "C. 归并排序",
     "D. 折半插入排序"
    ],
    "correctAnswer": "A",
    "explanation": "第 1 趟以增量 3 分组：(5,30,45)、(25,10,15)、(40,20,35) 各自排序后得 5，10，20，30，15，35，45，25，40，与表中一致；第 2 趟以增量 2 分组排序得 5，10，15，25，20，30，40，35，45，也一致。归并、折半插入的前两趟不会得到这种跳跃式的结果，基数排序按位分配也对不上。选 A。",
    "keyPoints": [
     "希尔排序过程识别"
    ],
    "difficulty": "中等",
    "tags": [
     "2025真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2025-12",
    "paperQuestionNumber": 12,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "数据的表示·整数类型转换",
    "type": "choice",
    "question": "在32位计算机上执行下列 C 语言代码段后，$\\mathit{ui}$ 的值是\n\n```c\nshort si=-32767;\nunsigned int ui=si;\n```",
    "options": [
     "A. $2^{15}-1$",
     "B. $2^{15}+1$",
     "C. $2^{32}-2^{15}-1$",
     "D. $2^{32}-2^{15}+1$"
    ],
    "correctAnswer": "D",
    "explanation": "short 型 $-32767$ 的补码为 8001H。转换为 32 位无符号整数时先按符号扩展为 FFFF 8001H，再按无符号数解释，其值为 $2^{32}-2^{15}+1$（即 $2^{32}-32767$）。选 D。",
    "keyPoints": [
     "符号扩展",
     "补码"
    ],
    "difficulty": "中等",
    "tags": [
     "2025真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2025-13",
    "paperQuestionNumber": 13,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "数据的表示·IEEE 754",
    "type": "choice",
    "question": "已知 float 型变量用 IEEE 754 单精度浮点数格式表示。若 float 型变量 $x$ 的机器数为4730 0000H，则 $x$ 的值是",
    "options": [
     "A. $0.375 \\times 2^{14}$",
     "B. $1.375 \\times 2^{14}$",
     "C. $0.375 \\times 2^{15}$",
     "D. $1.375 \\times 2^{15}$"
    ],
    "correctAnswer": "D",
    "explanation": "4730 0000H = 0 10001110 0110 0…0B。符号为正，阶码 $142-127=15$，尾数 $1.011B=1.375$，所以 $x=1.375\\times 2^{15}$，选 D。",
    "keyPoints": [
     "单精度浮点数格式"
    ],
    "difficulty": "简单",
    "tags": [
     "2025真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2025-14",
    "paperQuestionNumber": 14,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "运算方法·补码加减",
    "type": "choice",
    "question": "假设8位字长的计算机中，两个带符号整数 $x$ 和 $y$ 的补码表示分别为 $[x]_{\\text{补}}=$ A3H、$[y]_{\\text{补}}=$75H，则通过补码加减运算器得到的 $x-y$ 的值及 OF 标志分别为",
    "options": [
     "A. 24，0",
     "B. 24，1",
     "C. 46，0",
     "D. 46，1"
    ],
    "correctAnswer": "D",
    "explanation": "$x-y$ 用 $[x]_补+[-y]_补$ 实现：$[-y]_补=8BH$，A3H+8BH=1 2EH，结果取 8 位为 2EH，即 46。$x=-93$、$y=117$，真值 $-210$ 超出 8 位补码范围；从运算看两个负数相加得到正数，OF=1。选 D。",
    "keyPoints": [
     "补码减法",
     "溢出标志 OF"
    ],
    "difficulty": "中等",
    "tags": [
     "2025真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2025-15",
    "paperQuestionNumber": 15,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "数据的存储·对齐与端序",
    "type": "choice",
    "question": "某32位计算机按字节编址，采用小端方式存放数据，编译器按边界对齐方式为下列 C 语言结构型数组变量 $\\mathit{employee}$ 分配存储空间。\n\n```c\nstruct record {\n    int id;\n    char name[10];\n    int salary;\n} employee[200];\n```\n\n若 $\\mathit{employee}$ 的首地址为0000 A0B0H，employee[1].id 的机器数为1234 5678H，则该机器数中的56H所在存储单元的地址是",
    "options": [
     "A. 0000 A0C3H",
     "B. 0000 A0C4H",
     "C. 0000 A0C5H",
     "D. 0000 A0C6H"
    ],
    "correctAnswer": "C",
    "explanation": "按边界对齐，id 占 0～3，name 占 4～13，salary 需对齐到 16，占 16～19，结构体大小为 20 B。employee[1] 首地址为 A0B0H+14H=A0C4H。小端方式下低位字节 78H 在 A0C4H，56H 在 A0C5H，选 C。",
    "keyPoints": [
     "结构体对齐",
     "小端方式"
    ],
    "difficulty": "中等",
    "tags": [
     "2025真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2025-16",
    "paperQuestionNumber": 16,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "指令系统·ISA",
    "type": "choice",
    "question": "下列选项中，由指令集体系结构（ISA）规定的是",
    "options": [
     "A. 是否采用阵列乘法器",
     "B. 是否采用定长指令字格式",
     "C. 是否采用微程序控制器",
     "D. 是否采用单总线数据通路"
    ],
    "correctAnswer": "B",
    "explanation": "ISA 规定软件可见的内容，如指令格式、寻址方式、寄存器等，指令字是否定长属于指令格式，由 ISA 规定。是否用阵列乘法器、微程序控制器、单总线数据通路都是微架构（实现）层面的选择。选 B。",
    "keyPoints": [
     "指令集体系结构与微架构"
    ],
    "difficulty": "简单",
    "tags": [
     "2025真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2025-17",
    "paperQuestionNumber": 17,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "指令系统·RISC",
    "type": "choice",
    "question": "下列关于 RISC 的叙述中，**错误**的是",
    "options": [
     "A. 多采用硬连线方式实现控制器",
     "B. 通常采用 Load/Store 型指令设计风格",
     "C. 难以采用流水线数据通路实现微架构",
     "D. 多采用寄存器传递过程调用时的参数"
    ],
    "correctAnswer": "C",
    "explanation": "RISC 指令规整、格式简单、多为单周期，非常适合流水线实现，C 说法错误。RISC 多用硬连线控制、采用 Load/Store 风格、寄存器多且常用寄存器传参，A、B、D 正确。选 C。",
    "keyPoints": [
     "RISC 特点"
    ],
    "difficulty": "简单",
    "tags": [
     "2025真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2025-18",
    "paperQuestionNumber": 18,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "CPU·性能指标",
    "type": "choice",
    "question": "下列关于 CPI 和 CPU 时钟周期的叙述中，**错误**的是",
    "options": [
     "A. 不同类型指令的 CPI 可能不一样",
     "B. 程序的 CPI 与 Cache 缺失率无关",
     "C. 单周期 CPU 的时钟周期以最耗时指令所用时间为准",
     "D. 流水线 CPU 的时钟周期以最长流水段所用时间为准"
    ],
    "correctAnswer": "B",
    "explanation": "Cache 缺失会使访存指令等待更多周期，程序的 CPI 与 Cache 缺失率有关，B 错误。不同指令 CPI 可不同；单周期 CPU 时钟周期取最慢指令的时间；流水线时钟周期取最长段的时间，A、C、D 正确。选 B。",
    "keyPoints": [
     "CPI",
     "时钟周期"
    ],
    "difficulty": "简单",
    "tags": [
     "2025真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2025-19",
    "paperQuestionNumber": 19,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "CPU·数据通路与控制器",
    "type": "choice",
    "question": "下列关于 CPU 中的数据通路和控制器的叙述中，**错误**的是",
    "options": [
     "A. 通用寄存器组中应该包含程序计数器",
     "B. 控制器中一定包含指令操作码的译码电路",
     "C. 单周期 CPU 中的控制器比多周期 CPU 中的更简单",
     "D. 流水线 CPU 需解决数据相关和控制相关等冒险问题"
    ],
    "correctAnswer": "A",
    "explanation": "程序计数器 PC 是专用寄存器，不属于通用寄存器组，A 错误。控制器必须对操作码译码；单周期 CPU 控制信号只与指令相关，控制器比多周期简单；流水线需处理数据、控制冒险。选 A。",
    "keyPoints": [
     "程序计数器",
     "流水线冒险"
    ],
    "difficulty": "简单",
    "tags": [
     "2025真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2025-20",
    "paperQuestionNumber": 20,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "总线·总线带宽",
    "type": "choice",
    "question": "某处理器总线采用同步、并行传输方式，每个总线时钟周期传送4次数据（quadpumped 技术）。若该总线的工作频率为1333 MHz（实际单位是 MT/s，表示每秒传送1333 M次），总线宽度为64位，则总线带宽约为",
    "options": [
     "A. 10.66 GB/s",
     "B. 42.66 GB/s",
     "C. 85.31 GB/s",
     "D. 341.25 GB/s"
    ],
    "correctAnswer": "A",
    "explanation": "工作频率 1333 MT/s 已经是每秒传送次数，每次传 64 位 = 8 B，带宽 $=1333\\text{M}\\times 8\\text{ B}\\approx 10.66$ GB/s。不能再乘 4（quad-pumped 已体现在 MT/s 中）。选 A。",
    "keyPoints": [
     "总线带宽计算"
    ],
    "difficulty": "简单",
    "tags": [
     "2025真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2025-21",
    "paperQuestionNumber": 21,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "I/O·DMA 方式",
    "type": "choice",
    "question": "下列设备中，适合采用 DMA 输入/输出方式的是\n\nⅠ．键盘\nⅡ．网卡\nⅢ．固态硬盘\nⅣ．针式打印机",
    "options": [
     "A. 仅Ⅰ、Ⅱ",
     "B. 仅Ⅱ、Ⅲ",
     "C. 仅Ⅱ、Ⅳ",
     "D. 仅Ⅲ、Ⅳ"
    ],
    "correctAnswer": "B",
    "explanation": "DMA 适用于高速、成块传送数据的设备，如网卡、固态硬盘；键盘、针式打印机速度慢、按字符传输，适合中断方式。选 B。",
    "keyPoints": [
     "DMA 适用场合"
    ],
    "difficulty": "简单",
    "tags": [
     "2025真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2025-22",
    "paperQuestionNumber": 22,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "I/O·中断",
    "type": "choice",
    "question": "下列选项中，会触发外部中断请求的事件是",
    "options": [
     "A. DMA 传送结束",
     "B. 总线事务结束",
     "C. 页故障处理结束",
     "D. 执行断点指令"
    ],
    "correctAnswer": "A",
    "explanation": "DMA 传送结束时 DMA 控制器向 CPU 发出中断请求，属于外部中断。总线事务结束不产生中断；页故障处理结束是软件行为；断点指令是自陷，属于内部异常。选 A。",
    "keyPoints": [
     "外部中断与内部异常"
    ],
    "difficulty": "简单",
    "tags": [
     "2025真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2025-23",
    "paperQuestionNumber": 23,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "进程管理·上下文切换",
    "type": "choice",
    "question": "在采用页式虚拟存储管理方式的系统中，当发生进程上下文切换时，下列寄存器中，操作系统**不需要**更新的是",
    "options": [
     "A. 通用寄存器",
     "B. 页表基址寄存器",
     "C. 程序计数器",
     "D. 内核中断向量表基址寄存器"
    ],
    "correctAnswer": "D",
    "explanation": "上下文切换要保存/恢复通用寄存器、PC，并切换页表基址寄存器使地址空间随进程改变；内核中断向量表是全系统共享的，其基址寄存器无需随进程切换而更新。选 D。",
    "keyPoints": [
     "进程上下文",
     "页表基址寄存器"
    ],
    "difficulty": "简单",
    "tags": [
     "2025真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2025-24",
    "paperQuestionNumber": 24,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "操作系统概述·虚拟机",
    "type": "choice",
    "question": "下列关于虚拟化技术的叙述中，**错误**的是",
    "options": [
     "A. 操作系统可以运行在虚拟机上",
     "B. 虚拟化技术支持在一台计算机上构建多个虚拟机",
     "C. 虚拟机监控程序（VMM）与操作系统的特权级相同",
     "D. 虚拟化技术支持在一台计算机上模拟不同的指令集体系结构"
    ],
    "correctAnswer": "C",
    "explanation": "VMM 管理多个虚拟机上的操作系统，需要比客户操作系统更高的特权级（或由硬件提供专门的根模式），二者特权级不同，C 错误。其余说法均正确，如通过二进制翻译/模拟可在一台机器上模拟不同 ISA。选 C。",
    "keyPoints": [
     "虚拟化",
     "VMM 特权级"
    ],
    "difficulty": "简单",
    "tags": [
     "2025真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2025-25",
    "paperQuestionNumber": 25,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "进程管理·调度",
    "type": "choice",
    "question": "某基于优先权的进程调度程序中，进程就绪队列采用优先权由高到低的有序单链表实现。若就绪队列长度为 $n$，则就绪队列的插入操作和从就绪队列中选出将要执行进程的操作的时间复杂度分别是",
    "options": [
     "A. $O(1)$，$O(1)$",
     "B. $O(1)$，$O(n)$",
     "C. $O(n)$，$O(1)$",
     "D. $O(n)$，$O(n)$"
    ],
    "correctAnswer": "C",
    "explanation": "按优先权有序的单链表，插入时要找到合适位置，最坏 $O(n)$；选择执行进程只需取表头，$O(1)$。选 C。",
    "keyPoints": [
     "就绪队列",
     "时间复杂度"
    ],
    "difficulty": "简单",
    "tags": [
     "2025真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2025-26",
    "paperQuestionNumber": 26,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "内存管理·页面置换",
    "type": "choice",
    "question": "某页式虚拟存储管理系统采用固定分配局部置换的 LRU 算法。若系统为进程 P 分配了3个页框，P 从某时刻开始的页访问序列为0，1，2，0，5，1，4，3，0，2，3，2，0，且0，1，2三个页已在内存中，则完成上述页序列的访问时，系统执行缺页异常处理程序的次数为",
    "options": [
     "A. 5",
     "B. 6",
     "C. 7",
     "D. 8"
    ],
    "correctAnswer": "B",
    "explanation": "页框初始为 0、1、2（最近访问次序 0、1、2 后再访问 0）。依次访问：5 缺页（换出 2），1 命中，4 缺页（换出 0），3 缺页（换出 5），0 缺页（换出 1），2 缺页（换出 4），3 命中，2 命中，0 命中。前面 0、1、2、0 都命中，共缺页 6 次，选 B。",
    "keyPoints": [
     "LRU 置换"
    ],
    "difficulty": "中等",
    "tags": [
     "2025真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2025-27",
    "paperQuestionNumber": 27,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "内存管理·页框分配",
    "type": "choice",
    "question": "在页式虚拟存储管理系统中，确定进程正常运行所需的最少页框数时，下列因素中需要考虑的是",
    "options": [
     "A. 代码段长度",
     "B. 进程的虚拟地址空间大小",
     "C. 物理内存大小",
     "D. 指令系统支持的寻址方式"
    ],
    "correctAnswer": "D",
    "explanation": "进程正常运行所需的最少页框数，取决于一条指令执行过程中可能同时涉及的页数，这由指令格式和寻址方式决定（如间接寻址可能跨越多页）。代码段长度、虚拟地址空间、物理内存大小都不决定最少页框数。选 D。",
    "keyPoints": [
     "最少物理块数"
    ],
    "difficulty": "中等",
    "tags": [
     "2025真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2025-28",
    "paperQuestionNumber": 28,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "文件管理·虚拟文件系统",
    "type": "choice",
    "question": "下列关于虚拟文件系统（VFS）的叙述中，正确的是",
    "options": [
     "A. VFS 是在虚拟内存中建立的文件系统",
     "B. VFS 能提高不同文件系统中文件的访问速度",
     "C. VFS 定义了可以访问不同文件系统的统一接口",
     "D. 通过 VFS 只能访问本地文件，不能访问网络文件"
    ],
    "correctAnswer": "C",
    "explanation": "VFS 是内核中的抽象层，为不同类型的文件系统（包括网络文件系统）提供统一的接口，与虚拟内存无关，也不能提升具体文件系统的访问速度。选 C。",
    "keyPoints": [
     "VFS"
    ],
    "difficulty": "简单",
    "tags": [
     "2025真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2025-29",
    "paperQuestionNumber": 29,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "文件管理·目录与索引节点",
    "type": "choice",
    "question": "某文件系统采用目录和索引节点管理文件，当用户在目录中新建文件 F 时，下列操作中，文件系统**不会**做的是",
    "options": [
     "A. 对 F 的索引节点进行初始化",
     "B. 在目录文件中写入 F 的索引节点号",
     "C. 在目录文件中写入 F 的访问权限信息",
     "D. 在目录文件中增加一条 F 对应的目录项"
    ],
    "correctAnswer": "C",
    "explanation": "采用索引节点时，目录项只含文件名和索引节点号，访问权限等属性保存在索引节点中，因此不会把访问权限写入目录文件。新建文件时会初始化索引节点并增加目录项。选 C。",
    "keyPoints": [
     "目录项",
     "索引节点"
    ],
    "difficulty": "简单",
    "tags": [
     "2025真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2025-30",
    "paperQuestionNumber": 30,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "内存管理·内存映射文件",
    "type": "choice",
    "question": "下列关于内存映射文件（memory-mapped files）机制的叙述中，正确的是\n\nⅠ．可实现进程之间的通信\nⅡ．可实现页到磁盘块的映射\nⅢ．将文件映射到进程的虚拟地址空间\nⅣ．将文件映射到系统的物理地址空间",
    "options": [
     "A. 仅Ⅰ、Ⅲ",
     "B. 仅Ⅰ、Ⅳ",
     "C. 仅Ⅱ、Ⅲ",
     "D. 仅Ⅰ、Ⅱ、Ⅲ"
    ],
    "correctAnswer": "A",
    "explanation": "内存映射文件把文件映射到进程的虚拟地址空间（Ⅲ），多个进程映射同一文件即可共享数据实现通信（Ⅰ）。它不是把文件映射到物理地址空间（Ⅳ错），也不是实现页到磁盘块的映射机制本身（Ⅱ错，页与磁盘块的对应由操作系统按需调页维护）。选 A。",
    "keyPoints": [
     "内存映射文件"
    ],
    "difficulty": "中等",
    "tags": [
     "2025真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2025-31",
    "paperQuestionNumber": 31,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "文件管理·外存空间管理",
    "type": "choice",
    "question": "下列选项中，文件系统可用于记录外存空间使用情况的是",
    "options": [
     "A. 目录",
     "B. 系统打开文件表",
     "C. 文件分配表（FAT）",
     "D. 文件控制块（FCB）"
    ],
    "correctAnswer": "C",
    "explanation": "FAT 中每个表项对应一个盘块，既记录文件的盘块链接，也用特殊值标记空闲块，因而可以反映外存空间的使用情况。目录、系统打开文件表、FCB 都不记录整个外存的使用情况。选 C。",
    "keyPoints": [
     "文件分配表",
     "空闲空间管理"
    ],
    "difficulty": "简单",
    "tags": [
     "2025真题",
     "408",
     "操作系统"
    ],
    "answerNote": "题干以大纲官方版（DzmingLi Typst 录入）为准：“记录外存空间使用情况”；neville 重制版为“记录外存空闲空间使用情况”。两版答案均为 C。"
   },
   {
    "id": "408-2025-32",
    "paperQuestionNumber": 32,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "I/O 管理·磁盘与固态硬盘",
    "type": "choice",
    "question": "下列选项中，文件系统需要为温彻斯特硬盘和固态硬盘都提供的功能是",
    "options": [
     "A. 划分扇区",
     "B. 确定盘块大小",
     "C. 降低寻道时间",
     "D. 实现均衡磨损"
    ],
    "correctAnswer": "B",
    "explanation": "文件系统以盘块为单位分配空间，无论机械硬盘还是 SSD 都要确定盘块大小。划分扇区是低级格式化（硬件）完成的；降低寻道时间只针对机械硬盘；均衡磨损只针对 SSD，且通常由 SSD 控制器完成。选 B。",
    "keyPoints": [
     "盘块",
     "文件系统功能"
    ],
    "difficulty": "简单",
    "tags": [
     "2025真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2025-33",
    "paperQuestionNumber": 33,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "计算机网络概述·交换方式",
    "type": "choice",
    "question": "某网络拓扑及各链路带宽如题33图所示。网络按电路交换方式运行时，主机 H1 与 H2 建立一条带宽为10 Mb/s的电路，建立电路时间为32 μs；按分组交换方式运行时，分组长度为400 B，忽略分组首部开销。现 H1 向 H2 发送一个2 MB（$1\\text{M}=10^6$）的文件，分别采用电路交换、报文交换、分组交换方式时，H2 至少需要 $T_\\text{CS}$、$T_\\text{MS}$、$T_\\text{PS}$ 时间才能接收到全部文件内容，则 $T_\\text{CS}$、$T_\\text{MS}$、$T_\\text{PS}$ 满足的关系是\n\n【图】题33图：主机 H1、路由器 R1、路由器 R2、主机 H2 依次串联，链路带宽依次为 H1–R1 10 Mb/s，R1–R2 100 Mb/s，R2–H2 1000 Mb/s。",
    "options": [
     "A. $T_\\text{CS}>T_\\text{MS}>T_\\text{PS}$",
     "B. $T_\\text{MS}>T_\\text{PS}>T_\\text{CS}$",
     "C. $T_\\text{MS}>T_\\text{CS}>T_\\text{PS}$",
     "D. $T_\\text{PS}>T_\\text{MS}>T_\\text{CS}$"
    ],
    "correctAnswer": "B",
    "explanation": "文件 $16\\times10^6$ bit。电路交换：$32\\,\\mu s+1.6$ s。报文交换在每段链路都要完整发送：$1.6+0.16+0.016=1.776$ s。分组交换（400 B=3200 bit）：$1.6$ s 加最后一个分组在后两段的发送时间 $32\\,\\mu s+3.2\\,\\mu s$，约 $1.6+35.2\\,\\mu s$。故 $T_\\text{MS}>T_\\text{PS}>T_\\text{CS}$，选 B。",
    "keyPoints": [
     "电路交换",
     "报文交换",
     "分组交换时延"
    ],
    "difficulty": "中等",
    "tags": [
     "2025真题",
     "408",
     "计算机网络"
    ],
    "hasFigure": true
   },
   {
    "id": "408-2025-34",
    "paperQuestionNumber": 34,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "数据链路层·差错控制",
    "type": "choice",
    "question": "若某差错编码的编码集为{1001 1010，0101 1100，1111 0000，0000 1111}，则该差错编码的检错和纠错能力是",
    "options": [
     "A. 不超过2位错的100%检错、不超过1位错的纠错",
     "B. 不超过2位错的100%检错、不超过2位错的纠错",
     "C. 不超过3位错的100%检错、不超过1位错的纠错",
     "D. 不超过3位错的100%检错、不超过2位错的纠错"
    ],
    "correctAnswer": "C",
    "explanation": "四个码字两两之间的海明距离为 4、4、4、4、4、8，最小码距 $d=4$。可检测 $d-1=3$ 位错，可纠正 $\\lfloor (d-1)/2\\rfloor=1$ 位错。选 C。",
    "keyPoints": [
     "海明距离",
     "检错与纠错能力"
    ],
    "difficulty": "中等",
    "tags": [
     "2025真题",
     "408",
     "计算机网络"
    ]
   },
   {
    "id": "408-2025-35",
    "paperQuestionNumber": 35,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "数据链路层·CSMA/CD",
    "type": "choice",
    "question": "在某个10 BaseT以太网的冲突域内，若主机甲向主机乙发送数据帧时发生了连续11次冲突，则甲再次尝试发送该数据帧的最大间隔时间是",
    "options": [
     "A. 0.512 ms",
     "B. 0.5632 ms",
     "C. 52.3776 ms",
     "D. 104.8064 ms"
    ],
    "correctAnswer": "C",
    "explanation": "10BaseT 的争用期为 51.2 μs。第 11 次冲突后 $k=\\min(11,10)=10$，随机数取自 $0\\sim 2^{10}-1$，最大退避 $1023\\times 51.2\\,\\mu s=52.3776$ ms，选 C。",
    "keyPoints": [
     "二进制指数退避"
    ],
    "difficulty": "中等",
    "tags": [
     "2025真题",
     "408",
     "计算机网络"
    ]
   },
   {
    "id": "408-2025-36",
    "paperQuestionNumber": 36,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "应用层·DHCP",
    "type": "choice",
    "question": "一台新接入网络的主机 H 通过 DHCP 服务器动态请求 IP 地址过程中，与 DHCP 服务器交换 DHCP 报文的部分过程如题36图所示。封装 DHCPREQUEST 报文的 IP 数据报的目的 IP 地址和源 IP 地址分别是\n\n【图】题36图（时间自上而下）：左侧为主机 H，右侧为 DHCP 服务器（192.168.5.1）。DHCP 服务器先向 H 发送 DHCPOFFER 报文（内容含“…，yiaddr: 192.168.5.9，…”）；随后 H 向 DHCP 服务器发送 DHCPREQUEST 报文（内容含“…，yiaddr: 192.168.5.9，…”）。",
    "options": [
     "A. 192.168.5.1，0.0.0.0",
     "B. 192.168.5.1，192.168.5.9",
     "C. 255.255.255.255，0.0.0.0",
     "D. 255.255.255.255，192.168.5.9"
    ],
    "correctAnswer": "C",
    "explanation": "DHCPREQUEST 发送时主机尚未正式获得 IP 地址，源地址用 0.0.0.0；该报文要通知所有 DHCP 服务器自己选择了哪个服务器的地址，因而以广播 255.255.255.255 发送。选 C。",
    "keyPoints": [
     "DHCP 报文封装"
    ],
    "difficulty": "简单",
    "tags": [
     "2025真题",
     "408",
     "计算机网络"
    ],
    "hasFigure": true
   },
   {
    "id": "408-2025-37",
    "paperQuestionNumber": 37,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "网络层·NAT",
    "type": "choice",
    "question": "假设路由器实现 NAT 功能，内网中主机 H 的 IP 地址为192.168.1.5/24。若 H 运行某应用向 Internet 发送了一个 UDP 报文段，则路由器在转发封装该 UDP 报文段的 IP 数据报的过程中，UDP 报文段的首部字段会被修改的是\n\nⅠ．源端口号\nⅡ．目的端口号\nⅢ．总长度\nⅣ．校验和",
    "options": [
     "A. 仅Ⅰ、Ⅲ",
     "B. 仅Ⅰ、Ⅳ",
     "C. 仅Ⅱ、Ⅲ",
     "D. 仅Ⅱ、Ⅳ"
    ],
    "correctAnswer": "B",
    "explanation": "NAT 路由器转发出去的报文需把内网源 IP、源端口替换为公网 IP 和新端口，源端口号被修改；UDP 校验和覆盖伪首部（含源 IP）和源端口，因此也要重新计算。目的端口和长度不变。选 B。",
    "keyPoints": [
     "NAPT",
     "UDP 校验和伪首部"
    ],
    "difficulty": "中等",
    "tags": [
     "2025真题",
     "408",
     "计算机网络"
    ]
   },
   {
    "id": "408-2025-38",
    "paperQuestionNumber": 38,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "传输层·TCP 拥塞控制",
    "type": "choice",
    "question": "主机甲通过 TCP 向主机乙发送数据的部分过程如题38图所示，seq 为序号，ack_seq 为确认序号，rcvwnd 为接收窗口。甲在 $t_0$ 时刻的拥塞窗口和发送窗口均为2000 B，拥塞控制阈值为8000 B，MSS=1000 B，甲始终以 MSS 发送 TCP 段。若甲在 $t_1$ 时刻收到如图所示的确认段，则甲在未收到新的确认段之前，还可以继续向乙发送的 TCP 段数是\n\n【图】题38图（时间自上而下）：甲在 $t_0$ 时刻发送“seq=2001，1000 B数据”，紧接着发送“seq=3001，1000 B数据”；乙收到第一个段后返回确认段“seq=4001，ack_seq=3001，rcvwnd=4000 B”，甲在 $t_1$ 时刻收到该确认段（此时 seq=3001 的段尚未被确认）。",
    "options": [
     "A. 2",
     "B. 3",
     "C. 4",
     "D. 5"
    ],
    "correctAnswer": "A",
    "explanation": "$t_0$ 时 cwnd=2000 B 且小于阈值，处于慢开始。$t_1$ 收到确认 1000 B 的段，cwnd 增至 3000 B。发送窗口 $=\\min(3000,4000)=3000$ B，从 3001 起可发到 6000；其中 3001～4000 已发出，还可发 2 个 MSS，选 A。",
    "keyPoints": [
     "慢开始",
     "发送窗口"
    ],
    "difficulty": "中等",
    "tags": [
     "2025真题",
     "408",
     "计算机网络"
    ],
    "hasFigure": true
   },
   {
    "id": "408-2025-39",
    "paperQuestionNumber": 39,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "传输层·UDP 与 TCP",
    "type": "choice",
    "question": "Time 是一个提供时间查询服务的 C/S 架构网络应用，支持客户通过 UDP 或 TCP 向 Time 服务器请求时间服务。若某客户与某 Time 服务器通信的往返时间 RTT=8 ms，则该客户分别通过 UDP 和 TCP 向该服务器请求服务，所需的最少时间分别是",
    "options": [
     "A. 8 ms，8 ms",
     "B. 8 ms，16 ms",
     "C. 16 ms，8 ms",
     "D. 16 ms，16 ms"
    ],
    "correctAnswer": "B",
    "explanation": "UDP 无需建立连接，请求与响应一个 RTT 即可，8 ms；TCP 先三次握手（第三次握手可携带请求），共需 2 个 RTT，16 ms。选 B。",
    "keyPoints": [
     "TCP 连接建立",
     "RTT"
    ],
    "difficulty": "简单",
    "tags": [
     "2025真题",
     "408",
     "计算机网络"
    ]
   },
   {
    "id": "408-2025-40",
    "paperQuestionNumber": 40,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "应用层·电子邮件",
    "type": "choice",
    "question": "下列关于 POP3 协议的叙述中，正确的是\n\nⅠ．支持用户代理从邮件服务器读取邮件\nⅡ．支持用户代理向邮件服务器发送邮件\nⅢ．支持邮件服务器之间发送与接收邮件\nⅣ．支持通过一条 TCP 连接收取多封邮件",
    "options": [
     "A. 仅Ⅰ、Ⅳ",
     "B. 仅Ⅱ、Ⅲ",
     "C. 仅Ⅰ、Ⅱ、Ⅲ",
     "D. 仅Ⅰ、Ⅲ、Ⅳ"
    ],
    "correctAnswer": "A",
    "explanation": "POP3 用于用户代理从邮件服务器读取邮件（Ⅰ），在一条 TCP 连接中可依次收取多封邮件（Ⅳ）。用户代理发信和服务器之间转发邮件都使用 SMTP（Ⅱ、Ⅲ错）。选 A。",
    "keyPoints": [
     "POP3",
     "SMTP"
    ],
    "difficulty": "简单",
    "tags": [
     "2025真题",
     "408",
     "计算机网络"
    ]
   },
   {
    "id": "408-2025-41",
    "paperQuestionNumber": 41,
    "score": 13,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "线性表·数组算法",
    "type": "analysis",
    "question": "（本题13分）设有两个长度均为 $n$ 的一维整型数组 $A$ 和 $\\mathit{res}$，对数组 $A$ 中的每个元素 $A[i]$，计算 $A[i]$ 与 $A[j]$（$0 \\le i \\le j \\le n-1$）乘积的最大值，并将其保存到 $\\mathit{res}[i]$ 中。例如，若 $A[ ]=\\{1,4,-9,6\\}$，则得 $\\mathit{res}[ ]=\\{6,24,81,36\\}$。现给定数组 $A$，请设计一个时间和空间上尽可能高效的算法 calMulMax，求 $\\mathit{res}$ 中各元素的值。函数原型为：void calMulMax(int A[], int res[], int n)。要求如下。\n\n（1）给出算法的基本设计思想。（4分）\n（2）根据设计思想，采用 C 或 C++ 语言描述算法，关键之处给出注释。（7分）\n（3）说明你所设计算法的时间复杂度和空间复杂度。（2分）",
    "correctAnswer": "从后向前扫描一趟，同时维护 $A[i..n-1]$ 的最大值 Max 与最小值 Min：$A[i]\\ge 0$ 时 $res[i]=A[i]\\cdot Max$，否则 $res[i]=A[i]\\cdot Min$。时间 $O(n)$，空间 $O(1)$。",
    "explanation": "$res[i]$ 只与 $A[i]$ 和后缀 $A[i..n-1]$ 有关。固定 $A[i]$ 后，乘积 $A[i]\\cdot A[j]$ 是 $A[j]$ 的单调函数：$A[i]\\ge0$ 时取后缀最大值最优，$A[i]<0$ 时取后缀最小值最优。因此只需从右向左扫描并维护后缀的最大值和最小值。",
    "steps": [
     "（1）设计思想：用 Max、Min 记录 $A[i..n-1]$ 的最大值和最小值，从 $i=n-1$ 向前扫描。每到一个 $i$，先用 $A[i]$ 更新 Max、Min（$j$ 可以等于 $i$），再按 $A[i]$ 的符号计算：$A[i]\\ge 0$ 时 $res[i]=A[i]\\times Max$；$A[i]<0$ 时 $res[i]=A[i]\\times Min$。",
     "（2）算法实现：\n```c\nvoid calMulMax(int A[], int res[], int n) {\n    int i, Max = A[n-1], Min = A[n-1];   // 后缀 A[i..n-1] 的最大、最小值\n    for (i = n - 1; i >= 0; i--) {\n        if (A[i] > Max) Max = A[i];        // 把 A[i] 纳入后缀\n        if (A[i] < Min) Min = A[i];\n        if (A[i] >= 0) res[i] = A[i] * Max; // 非负数乘后缀最大值\n        else           res[i] = A[i] * Min; // 负数乘后缀最小值\n    }\n}\n```",
     "验证示例：$A=\\{1,4,-9,6\\}$，$i=3$：Max=Min=6，$res[3]=36$；$i=2$：Min=-9，$res[2]=(-9)(-9)=81$；$i=1$：Max=6，$res[1]=24$；$i=0$：$res[0]=6$。结果 $\\{6,24,81,36\\}$ 与题给一致。",
     "（3）只扫描一趟数组，时间复杂度 $O(n)$；只用了常数个辅助变量，空间复杂度 $O(1)$。"
    ],
    "keyPoints": [
     "后缀最值",
     "一趟扫描",
     "乘积最大值"
    ],
    "difficulty": "中等",
    "tags": [
     "2025真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2025-42",
    "paperQuestionNumber": 42,
    "score": 10,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "图·关键路径",
    "type": "analysis",
    "question": "（本题10分）某工程包含12个活动，使用题42图所示的 AOE 网描述，图中各边上标注了活动及其持续时间。\n\n【图】题42图：AOE 网有 7 个顶点（事件）1～7，其中 1 为源点、5 为汇点。各边（活动=持续时间）为：a=2（1→3）、b=5（1→2）、d=3（1→4）、c=1（3→6）、e=3（3→4）、f=4（4→2）、g=1（4→6）、j=1（4→5）、m=4（4→7）、k=2（2→5）、h=1（6→7）、n=3（7→5）。\n\n请回答下列问题（活动均用活动名表示）。\n\n（1）完成该工程的最短时间是多少？哪些活动是关键活动？（3分）\n（2）若以最短时间完成工程，则与活动 e 同时进行的活动可能有哪些？（3分）\n（3）时间余量最大的活动是哪个？其时间余量是多少？（2分）\n（4）假设工程从时刻0启动，因某种原因，活动 b 在时刻6开始。为了保证工程不延期，在其他活动持续时间均不变的情况下，b 的持续时间最多是多少？若不改变 b 的持续时间，则压缩哪个活动的持续时间可以保证工程不延期？（2分）",
    "correctAnswer": "（1）最短时间 12，关键活动 a、e、m、n。（2）b、c、d。（3）j，时间余量 6。（4）b 最多持续 4；不改 b 时压缩 k。",
    "explanation": "先求各事件最早发生时间 ve 与最迟发生时间 vl，再求每个活动的最早开始 $e$、最迟开始 $l$，$l-e$ 为时间余量，余量为 0 的是关键活动。",
    "steps": [
     "（1）按拓扑序求 ve：ve(1)=0，ve(3)=2，ve(4)=max{0+3, 2+3}=5，ve(2)=max{0+5, 5+4}=9，ve(6)=max{2+1, 5+1}=6，ve(7)=max{6+1, 5+4}=9，ve(5)=max{9+2, 5+1, 9+3}=12。工程最短时间为 12。",
     "逆序求 vl：vl(5)=12，vl(7)=12-3=9，vl(2)=12-2=10，vl(6)=9-1=8，vl(4)=min{10-4, 8-1, 12-1, 9-4}=5，vl(3)=min{8-1, 5-3}=2，vl(1)=min{2-2, 10-5, 5-3}=0。",
     "各活动 $(e,l,l-e)$：a(0,0,0)，b(0,5,5)，c(2,7,5)，d(0,2,2)，e(2,2,0)，f(5,6,1)，g(5,7,2)，h(6,8,2)，j(5,11,6)，k(9,10,1)，m(5,5,0)，n(9,9,0)。关键活动为 a、e、m、n，关键路径 1→3→4→7→5。",
     "（2）以最短时间完成时，e 在 [2,5] 期间进行。b 可在 [0,10] 内进行，c 可在 [2,8] 内进行，d 可在 [0,5] 内进行，都可能与 e 重叠；f、g、j、m 必须在事件 4（时刻 5）之后，h、k、n 更晚，不可能与 e 同时。故可能同时进行的有 b、c、d。",
     "（3）由上表，时间余量最大的活动是 j，余量为 6。",
     "（4）b 结束后才能发生事件 2，而 vl(2)=10，b 在时刻 6 开始，持续时间最多 $10-6=4$。若 b 仍为 5，则事件 2 在时刻 11 发生，k 需在 $12-11=1$ 内完成，即压缩活动 k（由 2 压缩到 1）可保证不延期。"
    ],
    "keyPoints": [
     "AOE 网",
     "关键路径",
     "时间余量"
    ],
    "difficulty": "中等",
    "tags": [
     "2025真题",
     "408",
     "数据结构"
    ],
    "hasFigure": true
   },
   {
    "id": "408-2025-43",
    "paperQuestionNumber": 43,
    "score": 12,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "存储器·Cache 与虚拟存储",
    "type": "analysis",
    "question": "（本题12分）现有 C 语言程序 P 的部分代码如题43图所示。假定运行程序 P 的计算机 M 字长为32位，按字节编址，数据 Cache 的数据区大小为32 KB，采用8路组相联映射方式，主存块大小为64 B，Cache 的命中时间为2个时钟周期，缺失损失为200个时钟周期；采用页式虚拟存储管理方式，页大小为4 KB。数组 $d$ 的起始虚拟地址 $\\text{VA}_{31} \\sim \\text{VA}_0$ 为0180 0020H。\n\n```c\nint x, d[2048], i;\n...\nfor(i=0; i<2048; i++)\n    d[i]=d[i]/x;\n...\n```\n\n题43图\n\n请回答下列问题。\n\n（1）主存地址中 Cache 组号字段和块内地址字段分别占几位？虚拟地址中哪些位可作为 Cache 索引？（3分）\n（2）$d[100]$ 的虚拟地址为多少？$d[100]$ 所在主存块对应的 Cache 组号是多少？（2分）\n（3）假定执行 for 语句时对应代码已在 Cache，变量 $i$ 和 $x$ 装入寄存器，数组 $d$ 已调入主存但不在 Cache，则 $d[0]$ 在其所在主存块内的偏移量是多少（用十六进制表示）？for 语句执行过程中，访问数组 $d$ 的 Cache 缺失率和数组元素的平均访问时间分别是多少（Cache 缺失率的计算结果要求用百分比表示，保留两位小数）？（5分）\n（4）数组 $d$ 分布在几个页中？若执行 for 语句时对应代码已在主存，但数组 $d$ 还未调入主存，则执行 for 语句过程中，访问数组 $d$ 所引起的缺页次数是多少？（2分）",
    "correctAnswer": "（1）组号 6 位，块内地址 6 位；$\\text{VA}_{11}\\sim\\text{VA}_6$ 可作 Cache 索引。（2）0180 01B0H，组号 6。（3）偏移 20H；缺失率 $129/4096\\approx 3.15\\%$，平均访问时间约 8.3 个时钟周期。（4）3 个页，缺页 3 次。",
    "explanation": "Cache 共 $32\\text{KB}/64\\text{B}=512$ 行，8 路组相联有 64 组。由于组号和块内地址共 12 位，恰好落在 4 KB 页的页内偏移中，虚拟地址与物理地址的这 12 位相同，可直接用虚拟地址索引 Cache。",
    "steps": [
     "（1）块大小 64 B，块内地址 6 位；组数 $512/8=64$，组号 6 位。页大小 4 KB，页内偏移为 $\\text{VA}_{11}\\sim\\text{VA}_0$，虚实转换不改变这 12 位，所以 $\\text{VA}_{11}\\sim\\text{VA}_6$ 可作为 Cache 组索引。",
     "（2）d[100] 的虚拟地址 $=0180\\,0020H+100\\times4=0180\\,0020H+190H=0180\\,01B0H$。低 12 位 1B0H=0001 1011 0000B，第 11～6 位为 000110B，组号为 6。",
     "（3）起始地址低 6 位为 10 0000B，d[0] 的块内偏移为 20H。数组共 $2048\\times4=8192$ B，从块内偏移 32 开始，共占 $(32+8192)/64=128.5$，即 129 个主存块。",
     "每次循环先读 d[i] 再写 d[i]，共访问 $2\\times2048=4096$ 次。每个块只在首次读其中元素时缺失一次，写操作都命中，缺失 129 次，缺失率 $129/4096\\approx 3.15\\%$。",
     "平均访问时间 $=2+3.15\\%\\times200\\approx 8.3$ 个时钟周期（命中时间 2 周期，缺失时另加 200 周期的缺失损失）。",
     "（4）数组虚拟地址范围为 0180 0020H～0180 201FH，跨 01800H、01801H、01802H 三个虚页，分布在 3 个页中。数组按顺序访问且未调入主存，每页首次访问各缺页一次，共 3 次。"
    ],
    "keyPoints": [
     "组相联映射地址划分",
     "Cache 缺失率",
     "平均访问时间",
     "缺页次数"
    ],
    "difficulty": "中等",
    "tags": [
     "2025真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2025-44",
    "paperQuestionNumber": 44,
    "score": 11,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "运算方法·补码除法与异常",
    "type": "analysis",
    "question": "（本题11分）对于题43中计算机 M 和程序 P，假定 P 的部分机器级代码如题44图（a）所示，其中，R0～R4 为通用寄存器，SEXT 表示按符号扩展；M 中补码除法器逻辑结构如题44图（b）所示。\n\n```asm\n...\n// x在R2中，i在R4中\n// 数组d的首地址在R3中\nmov  R1, (R3+R4*4)    // R1←d[i]\nscov R1              // {R0,R1}←SEXT(R1)\nidiv R1, R2          // R1←{R0,R1}/R2\n...\n```\n\n题44图（a）\n\n【图】题44图（b）补码除法器逻辑结构：除数寄存器 Y（32 位）输出送 32 位 ALU 的一个输入端；余数寄存器 R 与余数/商寄存器 Q 拼接成 64 位移位寄存器（Q 为 32 位），R 的内容（32 位）反馈送 ALU 的另一个输入端并同时送控制逻辑，ALU 的 32 位结果写回 R。控制逻辑（另有时钟输入）通过控制线输出 ALUop（控制 ALU）、左移和写使能（控制 R、Q）信号。\n\n请回答下列问题。\n\n（1）若执行题44图（a）中 idiv 指令的除法运算时，$d[i]=$0x87654321、$x=$0xff，则补码除法器中寄存器 R、Q 和 Y 的初始内容分别是什么（用十六进制表示）？题44图（b）中哪个部件包含计数器？在补码除法器执行过程中，由 ALUop 所控制的 ALU 运算有哪几种？（6分）\n（2）假设 idiv 指令执行过程中会检测并触发除法异常，则执行 idiv 指令时，哪些情况下会发生除法异常（要求给出此时 $d[i]$ 和 $x$ 的十六进制表示机器数）？发生除法异常时，在异常响应过程中 CPU 需要完成哪些操作？（5分）",
    "correctAnswer": "（1）R=FFFF FFFFH，Q=8765 4321H，Y=0000 00FFH；控制逻辑中含计数器；ALUop 控制加、减两种运算。（2）$x=0000\\,0000H$ 时除数为 0；$d[i]=8000\\,0000H$ 且 $x=FFFF\\,FFFFH$ 时商溢出。响应时 CPU 关中断、保存断点和程序状态、转入除法异常处理程序。",
    "explanation": "scov 把 32 位被除数符号扩展成 64 位放入 {R0,R1}，对应除法器中 R（高 32 位）与 Q（低 32 位）；除数放 Y。补码除法需重复“加/减 + 左移”32 次，所以控制逻辑需要计数器。",
    "steps": [
     "（1）d[i]=8765 4321H 为负数，符号扩展后的 64 位被除数为 FFFF FFFF 8765 4321H，故 R=FFFF FFFFH，Q=8765 4321H；除数 $x$=FFH 放入 Y，Y=0000 00FFH。",
     "除法要进行固定次数（32 次）的“加/减、左移、上商”循环，需要计数器来计次，计数器位于控制逻辑中。补码不恢复余数除法每步根据余数与除数符号决定做加法还是减法，ALUop 控制的运算有加和减两种。",
     "（2）除法异常有两种：除数为 0，即 $x$=0000 0000H（此时 d[i] 任意）；商溢出，即 $-2^{31}\\div(-1)=2^{31}$ 超出 32 位补码范围，此时 d[i]=8000 0000H、$x$=FFFF FFFFH。",
     "异常响应由硬件完成：关中断（禁止响应新的中断），保存断点（idiv 指令地址或下一条指令地址）和程序状态字到内核栈或特定寄存器，识别异常类型并获得除法异常处理程序入口地址，送入 PC，转到内核的除法异常处理程序执行（同时切换到内核态）。"
    ],
    "keyPoints": [
     "补码除法器",
     "符号扩展",
     "除法异常",
     "异常响应"
    ],
    "difficulty": "中等",
    "tags": [
     "2025真题",
     "408",
     "计算机组成原理"
    ],
    "hasFigure": true
   },
   {
    "id": "408-2025-45",
    "paperQuestionNumber": 45,
    "score": 7,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "进程管理·信号量同步与互斥",
    "type": "analysis",
    "question": "（本题7分）甲、乙、丙三人一起植树，甲负责挖树坑，乙负责将树苗放入树坑中并填土，丙负责为新种的树苗浇水。植树的步骤依次为：挖树坑、放树苗、填土和浇水。现有铁锹和水桶各1个，铁锹用于挖树坑和填土，水桶用于浇水。当树坑的数量小于3时，甲才可以挖树坑。假设初始时树坑的数量为0，铁锹和水桶均可用。请定义尽可能少的信号量，用 wait()、signal() 操作描述植树过程中三人之间的同步或互斥关系，并说明所用信号量的作用及其初值。",
    "correctAnswer": "设 position=3（还可挖的树坑数）、pit=0（已挖好待放苗的树坑数）、tree=0（待浇水的树苗数）、mutex=1（铁锹互斥）。甲：wait(position); wait(mutex); 挖坑; signal(mutex); signal(pit)。乙：wait(pit); 放苗; signal(position); wait(mutex); 填土; signal(mutex); signal(tree)。丙：wait(tree); 浇水。",
    "explanation": "同步关系：挖坑→放苗、填土→浇水，并且“未放苗的树坑少于 3 个才能挖”是一个容量为 3 的计数约束。互斥关系：甲挖坑与乙填土共用一把铁锹。水桶只有丙使用，无需信号量。乙放入树苗后树坑就不再是“空坑”，此时即可归还一个可挖名额。",
    "steps": [
     "信号量定义：\n```c\nsemaphore position = 3; // 还可以挖的树坑数（空坑数小于3才能挖）\nsemaphore pit = 0;      // 已挖好、等待放树苗的树坑数\nsemaphore tree = 0;     // 已填土、等待浇水的树苗数\nsemaphore mutex = 1;    // 铁锹的互斥使用\n```",
     "三人的过程：\n```c\n甲() {\n    while (1) {\n        wait(position);   // 坑数未满3才能挖\n        wait(mutex);      // 取得铁锹\n        挖树坑;\n        signal(mutex);    // 归还铁锹\n        signal(pit);      // 增加一个待放苗的坑\n    }\n}\n乙() {\n    while (1) {\n        wait(pit);        // 等待有挖好的坑\n        放树苗;\n        signal(position); // 坑已放苗，甲可再挖一个\n        wait(mutex);\n        填土;\n        signal(mutex);\n        signal(tree);     // 增加一棵待浇水的树苗\n    }\n}\n丙() {\n    while (1) {\n        wait(tree);       // 等待填好土的树苗\n        浇水;             // 水桶只有丙使用，无需互斥\n    }\n}\n```",
     "说明：甲每挖一个坑消耗一个 position，坑数达到 3 时阻塞；乙放苗后 signal(position) 允许甲继续挖。挖坑和填土都要先申请 mutex 保证铁锹互斥。水桶只有丙使用，不需要信号量。共使用 4 个信号量。"
    ],
    "keyPoints": [
     "前驱关系",
     "资源计数信号量",
     "互斥信号量"
    ],
    "difficulty": "中等",
    "tags": [
     "2025真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2025-46",
    "paperQuestionNumber": 46,
    "score": 8,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "内存管理·进程地址空间",
    "type": "analysis",
    "question": "（本题8分）某系统中进程的虚拟地址空间包括内核区、用户栈、运行时堆、可读写数据段、只读代码段等区域，其布局如题46图所示，图中阴影部分表示未占用区域。现有 C 语言程序的部分代码如下。\n\n```c\nchar *ptr;\nvoid main()\n{\n    int length;\n    ptr=(char *)malloc(100);\n    scanf(\"%s\", ptr);\n    length=strlen(ptr);\n    printf(\"length=%d\\n\", length);\n    free(ptr);\n}\n```\n\n【图】题46图：进程虚拟地址空间布局，自上而下依次为：内核区、用户栈、（阴影，未占用）、运行时堆、可读写数据段、只读代码段、（阴影，未占用）。\n\n请回答下列问题。\n\n（1）上述程序执行时，其进程控制块位于哪个区域？执行 scanf() 等待键盘输入时，该进程处于什么状态？（2分）\n（2）main() 函数的代码位于哪个区域？其直接调用的哪些函数的功能需要通过执行驱动程序实现？（3分）\n（3）变量 $\\mathit{ptr}$ 被分配在哪个区域？若变量 $\\mathit{length}$ 没有被分配在寄存器中，则会被分配在哪个区域？$\\mathit{ptr}$ 指向的字符串位于哪个区域？（3分）",
    "correctAnswer": "（1）PCB 在内核区；等待键盘输入时处于阻塞态。（2）main 代码在只读代码段；scanf() 和 printf() 需要通过驱动程序实现。（3）ptr 在可读写数据段；length 在用户栈；ptr 指向的字符串在运行时堆中。",
    "explanation": "内核数据结构（PCB 等）位于各进程共享的内核区；代码在只读代码段；全局变量在数据段；局部变量在栈；malloc 分配的空间在堆。涉及 I/O 设备的库函数最终通过系统调用由设备驱动完成。",
    "steps": [
     "（1）PCB 是操作系统管理进程的内核数据结构，位于内核区。scanf() 等待键盘输入时进程放弃 CPU 等待 I/O 完成，处于阻塞（等待）态。",
     "（2）main() 的机器指令位于只读代码段。main 直接调用的函数中，scanf() 要读键盘、printf() 要向显示器输出，都需执行设备驱动程序；malloc、strlen、free 只操作内存，不需要驱动程序。",
     "（3）ptr 是全局变量，分配在可读写数据段（未初始化全局变量在 .bss，属于可读写数据区域）。length 是局部变量，不在寄存器时分配在用户栈中。ptr 指向 malloc 申请的 100 B 空间，位于运行时堆。"
    ],
    "keyPoints": [
     "进程虚拟地址空间布局",
     "进程状态",
     "设备驱动"
    ],
    "difficulty": "简单",
    "tags": [
     "2025真题",
     "408",
     "操作系统"
    ],
    "hasFigure": true
   },
   {
    "id": "408-2025-47",
    "paperQuestionNumber": 47,
    "score": 9,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "综合·卫星链路时延与子网划分",
    "type": "analysis",
    "question": "（本题9分）某公司在承建国家重大工程项目时，工程部需要较长时间驻扎在偏远山区，工程部网络需要连接公司总部网络。假设综合考虑方案的技术可行性、安全性与经济成本等因素后，决定租用我国自主建设的天通一号卫星通信链路，连接工程部网络的路由器 R1 和公司总部网络的路由器 R2，如题47图所示。S1 和 S2 为千兆以太网交换机；TR1 和 TR2 是卫星信号地面收发设备，实现全双工调制解调。天通一号卫星轨道高度是36 000 km，电磁波信号传播速度为300 000 km/s。租用的卫星链路为 R1 和 R2 之间提供对称全双工信道，每个方向的数据传输速率为200 kb/s。\n\n【图】题47图：工程部网络中，管理区子网（含主机 H，IP 地址 10.10.10.33/26）、作业区子网、生活区子网分别连到路由器 R1（管理区子网经交换机 S1 连接）；R1 接卫星地面收发设备 TR1，经天通一号卫星与 TR2 无线连接；TR2 接公司总部网络的路由器 R2，R2 还连接 Internet，并经交换机 S2 连接总部服务器。\n\n请回答下列问题。\n\n（1）若忽略卫星信号中继以及 TR1 和 TR2 调制解调的时间开销，则 R1 到 R2 之间卫星链路的单向传播时延是多少？主机 H 向总部服务器传输数据时可以达到的最大吞吐量是多少？若忽略各层协议数据包的首部开销以及以太网内的传播时延，则主机 H 向总部服务器上传一个4000 B大小的工程进度报告文件，至少需要多长时间？（3分）\n（2）现需要基于 GBN 滑动窗口协议为卫星链路设计单向可靠的数据链路层协议 SLP，支持 R1 向 R2 发送数据，SLP 数据帧长为1500 B，忽略 ACK 帧长度。若要求 SLP 的单向信道利用率不低于80%，则 SLP 的发送窗口至少为多少？SLP 帧的序号字段至少需要多少位？（3分）\n（3）若公司总部为工程部网络分配的 IP 地址空间是10.10.10.0/24，工程部进一步将该 IP 地址空间分配给3个子网，其中生活区子网可分配 IP 地址数不少于120个，作业区子网和管理区子网可分配 IP 地址数均不少于60个，且主机 H 已正确配置了 IP 地址，则作业区子网、管理区子网和生活区子网的子网地址分别是什么（给出 CIDR 地址形式）？（3分）",
    "correctAnswer": "（1）单向传播时延 240 ms；最大吞吐量 200 kb/s；上传 4000 B 至少 400 ms。（2）发送窗口至少 8，序号至少 4 位。（3）作业区 10.10.10.64/26，管理区 10.10.10.0/26，生活区 10.10.10.128/25。",
    "explanation": "卫星链路单向要“上行到卫星再下行”，传播距离为 2 倍轨道高度。端到端吞吐量受最慢的卫星链路限制。GBN 利用率 = 一个周期内发送数据所用时间 / 发送一帧到收到确认的周期。子网划分要结合主机 H 已配置的地址。",
    "steps": [
     "（1）单向传播时延 $=\\dfrac{2\\times36\\,000\\text{ km}}{300\\,000\\text{ km/s}}=0.24\\text{ s}=240$ ms。",
     "千兆以太网远快于卫星链路，瓶颈是 200 kb/s 的卫星信道，H 到总部服务器的最大吞吐量为 200 kb/s。",
     "上传 4000 B：卫星链路发送时延 $4000\\times8/(200\\times10^3)=0.16$ s，再加单向传播时延 0.24 s，至少约 $0.16+0.24=0.4$ s=400 ms（以太网内的发送时延相对很小，忽略）。",
     "（2）帧发送时间 $T_f=1500\\times8/(200\\times10^3)=60$ ms，一个发送周期 $T_f+2\\times240=540$ ms。要求 $\\dfrac{W_s\\times60}{540}\\ge0.8$，得 $W_s\\ge7.2$，发送窗口至少为 8。",
     "GBN 要求 $W_s\\le2^k-1$，即 $2^k\\ge9$，序号字段至少 $k=4$ 位。",
     "（3）生活区需不少于 120 个地址，用 /25（126 个可用地址）；作业区、管理区各需不少于 60 个，用 /26（62 个可用地址）。/24 恰好分成一个 /25 和两个 /26。",
     "主机 H 在管理区，地址 10.10.10.33/26，所在子网为 10.10.10.0/26，所以管理区为 10.10.10.0/26；剩下的 10.10.10.64/26 给作业区，10.10.10.128/25 给生活区。"
    ],
    "keyPoints": [
     "传播时延",
     "GBN 信道利用率",
     "序号位数",
     "子网划分 CIDR"
    ],
    "difficulty": "中等",
    "tags": [
     "2025真题",
     "408",
     "计算机网络"
    ],
    "hasFigure": true
   }
  ]
 },
 {
  "id": "paper-408-2024",
  "year": 2024,
  "domain": "cs_408",
  "category": "408",
  "paperType": "real",
  "badgeLabel": "2024 全国统考",
  "title": "2024 年全国硕士研究生招生考试 · 408 计算机学科专业基础真题",
  "subtitle": "全国统考 · 代码 408 · 满分 150 分 · 180 分钟",
  "totalScore": 150,
  "durationMinutes": 180,
  "description": "2024 年408全国统考真题整卷，共 47 题，含答案与逐题解析。",
  "isRecalled": false,
  "sources": [
   "https://github.com/DzmingLi/408-official-resources/blob/HEAD/%E5%8E%86%E5%B9%B4%E7%9C%9F%E9%A2%98%2B%E5%8F%82%E8%80%83%E8%A7%A3%E7%AD%94/2024/2024.typ",
   "https://github.com/DzmingLi/408-official-resources/blob/HEAD/%E5%8E%86%E5%B9%B4%E7%9C%9F%E9%A2%98%2B%E5%8F%82%E8%80%83%E8%A7%A3%E7%AD%94/2024/2024-%E7%AD%94%E6%A1%88.typ",
   "https://github.com/neville-studio/408-exam-paper/blob/HEAD/papers-rebuild/2024.pdf",
   "https://github.com/neville-studio/408-exam-paper/blob/HEAD/answers/2024-answer.pdf"
  ],
  "questions": [
   {
    "id": "408-2024-01",
    "paperQuestionNumber": 1,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "线性表·单链表",
    "type": "choice",
    "question": "已知带头结点的非空单链表 $L$ 的头指针为 $h$，结点结构为 【data | next】，其中 next 是指向直接后继结点的指针。现有指针 $p$ 和 $q$，若 $p$ 指向 $L$ 中非首且非尾的任意一个结点，则执行语句序列“q=p->next; p->next=q->next; q->next=h->next; h->next=q;”的结果是",
    "options": [
     "A. 在 $p$ 所指结点后插入 $q$ 所指结点",
     "B. 在 $q$ 所指结点后插入 $p$ 所指结点",
     "C. 将 $p$ 所指结点移到 $L$ 的头结点之后",
     "D. 将 $q$ 所指结点移到 $L$ 的头结点之后"
    ],
    "correctAnswer": "D",
    "explanation": "前两句把 p 的后继 q 从链中摘下（p->next 直接指向 q 的后继）；后两句把 q 插到头结点 h 之后成为首元结点。整体效果是把 q 所指结点移动到头结点之后，选 D。",
    "keyPoints": [
     "单链表结点摘除与头插"
    ],
    "difficulty": "简单",
    "tags": [
     "2024真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2024-02",
    "paperQuestionNumber": 2,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "栈·表达式求值",
    "type": "choice",
    "question": "与表达式 $x+y*(z-u)/v$ 等价的后缀表达式是",
    "options": [
     "A. $x y z u - * v / +$",
     "B. $x y z u - v / * +$",
     "C. $+ x / * y - z u v$",
     "D. $+ x * y / - z u v$"
    ],
    "correctAnswer": "A",
    "explanation": "按优先级加括号：$x+((y*(z-u))/v)$。逐层写成后缀：$z-u$→$zu-$，乘 $y$→$y\\,zu-*$，除以 $v$→$yzu-*v/$，最后与 $x$ 相加得 $xyzu-*v/+$。C、D 是前缀形式，B 运算次序错误。选 A。",
    "keyPoints": [
     "中缀转后缀"
    ],
    "difficulty": "简单",
    "tags": [
     "2024真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2024-03",
    "paperQuestionNumber": 3,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "二叉树·遍历",
    "type": "choice",
    "question": "若 $p$、$q$ 和 $v$ 均为二叉树 $T$ 中的结点，$v$ 有两个孩子结点，$T$ 的中序遍历序列形如“$\\dots, p, v, q, \\dots$”，则下列叙述中，正确的是",
    "options": [
     "A. $p$ 没有右孩子，$q$ 没有左孩子",
     "B. $p$ 没有右孩子，$q$ 有左孩子",
     "C. $p$ 有右孩子，$q$ 没有左孩子",
     "D. $p$ 有右孩子，$q$ 有左孩子"
    ],
    "correctAnswer": "A",
    "explanation": "v 有左右两个孩子，中序序列中 v 的前驱 p 是其左子树最右下的结点，必然没有右孩子；后继 q 是其右子树最左下的结点，必然没有左孩子。选 A。",
    "keyPoints": [
     "中序前驱/后继"
    ],
    "difficulty": "中等",
    "tags": [
     "2024真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2024-04",
    "paperQuestionNumber": 4,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "图·存储结构",
    "type": "choice",
    "question": "若无向图 $G=(V,E)$ 的邻接多重表如题4图所示，则 $G$ 中顶点 $b$ 与 $d$ 的度分别是\n\n【图】题4图为邻接多重表。顶点表（序号/顶点）：0 a、1 b、2 c、3 d、4 e，每个顶点的指针指向其第一条依附边。边结点结构为〔标记域 | ivex | ilink | jvex | jlink〕，图中共 7 个边结点，(ivex, jvex) 分别为：(0,1)、(1,3)、(2,0)、(3,2)、(4,2)、(0,3)、(4,3)；各 ilink/jlink 指针把依附于同一顶点的边链接起来（空指针记为 ∧）。即 G 的边为 a–b、b–d、c–a、d–c、e–c、a–d、e–d。",
    "options": [
     "A. 0，2",
     "B. 2，4",
     "C. 2，5",
     "D. 3，4"
    ],
    "correctAnswer": "B",
    "explanation": "邻接多重表中每个边结点表示一条无向边，数出包含某顶点序号的边结点即得其度。顶点 b(1) 出现在 (0,1)、(1,3) 中，度为 2；d(3) 出现在 (1,3)、(3,2)、(0,3)、(4,3) 中，度为 4。选 B。",
    "keyPoints": [
     "邻接多重表",
     "顶点的度"
    ],
    "difficulty": "简单",
    "tags": [
     "2024真题",
     "408",
     "数据结构"
    ],
    "hasFigure": true
   },
   {
    "id": "408-2024-05",
    "paperQuestionNumber": 5,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "查找·折半查找",
    "type": "choice",
    "question": "下列数据结构中，**不适合**直接使用折半查找的是\n\nⅠ．有序链表\nⅡ．无序数组\nⅢ．有序静态链表\nⅣ．无序静态链表",
    "options": [
     "A. 仅Ⅰ、Ⅱ",
     "B. 仅Ⅱ、Ⅳ",
     "C. 仅Ⅰ、Ⅲ、Ⅳ",
     "D. Ⅰ、Ⅱ、Ⅲ、Ⅳ"
    ],
    "correctAnswer": "D",
    "explanation": "折半查找要求表有序且能按下标随机存取。有序链表、静态链表都只能顺着链访问，无法直接取到中间元素；无序数组不满足有序。四种都不适合，选 D。",
    "keyPoints": [
     "折半查找适用条件"
    ],
    "difficulty": "简单",
    "tags": [
     "2024真题",
     "408",
     "数据结构"
    ],
    "answerNote": "题干以大纲官方版（DzmingLi Typst 录入）为准；neville 重制版本题选项文字不同（A 仅Ⅰ、Ⅲ；C 仅Ⅱ、Ⅲ、Ⅳ），但两者答案均为 D，且 D 内容（Ⅰ、Ⅱ、Ⅲ、Ⅳ）一致。"
   },
   {
    "id": "408-2024-06",
    "paperQuestionNumber": 6,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "串·KMP",
    "type": "choice",
    "question": "KMP 算法使用修正后的 next 数组进行模式匹配，模式串 $S=$“aabaab”，当主串中某字符与 $S$ 中某字符失配时，$S$ 将向右滑动的最长距离是",
    "options": [
     "A. 5",
     "B. 4",
     "C. 3",
     "D. 2"
    ],
    "correctAnswer": "A",
    "explanation": "S=aabaab 的 next 为 0,1,2,1,2,3，修正后 nextval 为 0,0,2,0,0,2。在第 j 位失配时模式串右移 $j-\\text{nextval}[j]$ 位（nextval 为 0 时相当于整体越过已比较部分），最大值出现在 j=5：右移 5 位。选 A。",
    "keyPoints": [
     "nextval 数组",
     "模式串滑动距离"
    ],
    "difficulty": "中等",
    "tags": [
     "2024真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2024-07",
    "paperQuestionNumber": 7,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "查找·二叉搜索树",
    "type": "choice",
    "question": "一棵二叉搜索树如题7图所示，k1、k2、k3 分别是对应结点中保存的关键字。子树 $T$ 的任一结点中保存的关键字 $x$ 满足的是\n\n【图】题7图：二叉搜索树中，根结点为 k1，k1 的左子树为一棵子树（三角形），右孩子为 k2；k2 的右子树为一棵子树，左孩子为 k3；k3 的左子树为一棵子树，k3 的右子树记为 T。",
    "options": [
     "A. $x < \\text{k1}$",
     "B. $x > \\text{k2}$",
     "C. $\\text{k1} < x < \\text{k3}$",
     "D. $\\text{k3} < x < \\text{k2}$"
    ],
    "correctAnswer": "D",
    "explanation": "T 位于 k1 的右子树中，故 $x>k1$；位于 k2 的左子树中，故 $x<k2$；又是 k3 的右子树，故 $x>k3$。综合得 $k3<x<k2$（k3 本身大于 k1）。选 D。",
    "keyPoints": [
     "BST 性质"
    ],
    "difficulty": "简单",
    "tags": [
     "2024真题",
     "408",
     "数据结构"
    ],
    "hasFigure": true
   },
   {
    "id": "408-2024-08",
    "paperQuestionNumber": 8,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "排序·快速排序",
    "type": "choice",
    "question": "使用快速排序算法对含 $n (n \\ge 3)$ 个元素的数组 $M$ 进行排序，若第一趟排序将 $M$ 中除枢轴外的 $n-1$ 个元素划分为均不为空的 $P$ 和 $Q$ 两块，则下列叙述中，正确的是",
    "options": [
     "A. $P$ 与 $Q$ 块间有序",
     "B. $P$ 与 $Q$ 均块内有序",
     "C. $P$ 和 $Q$ 的元素个数大致相等",
     "D. $P$ 和 $Q$ 中均不存在相等的元素"
    ],
    "correctAnswer": "A",
    "explanation": "一趟划分后，P 中元素都不大于枢轴、Q 中元素都不小于枢轴，所以两块之间有序；但块内仍无序，两块大小取决于枢轴，也可能含相等元素。选 A。",
    "keyPoints": [
     "划分性质"
    ],
    "difficulty": "简单",
    "tags": [
     "2024真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2024-09",
    "paperQuestionNumber": 9,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "排序·堆",
    "type": "choice",
    "question": "已知关键字序列28，22，20，19，8，12，15，5是大根堆（最大堆），对该堆进行两次删除操作后，得到的新堆是",
    "options": [
     "A. 20，19，15，12，8，5",
     "B. 20，19，15，5，8，12",
     "C. 20，19，12，15，8，5",
     "D. 20，19，8，12，15，5"
    ],
    "correctAnswer": "B",
    "explanation": "第一次删除 28：末尾 5 移到堆顶，下沉与 22、再与 19 交换，得 22,19,20,5,8,12,15。第二次删除 22：末尾 15 移到堆顶，与较大孩子 20 交换后 15 大于其孩子 12，停止，得 20,19,15,5,8,12。选 B。",
    "keyPoints": [
     "大根堆删除与调整"
    ],
    "difficulty": "中等",
    "tags": [
     "2024真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2024-10",
    "paperQuestionNumber": 10,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "排序·归并排序",
    "type": "choice",
    "question": "现有由关键字组成的3个有序序列（3，5）、（7，9）和（6），若按照从左至右的次序选择有序序列进行二路归并排序，则关键字之间的总比较次数是",
    "options": [
     "A. 3",
     "B. 4",
     "C. 5",
     "D. 6"
    ],
    "correctAnswer": "C",
    "explanation": "先归并 (3,5) 与 (7,9)：3 与 7、5 与 7 比较 2 次后左段用完。再把 (3,5,7,9) 与 (6) 归并：依次比较 3、5、7 与 6，共 3 次。总计 5 次，选 C。",
    "keyPoints": [
     "二路归并比较次数"
    ],
    "difficulty": "简单",
    "tags": [
     "2024真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2024-11",
    "paperQuestionNumber": 11,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "外部排序·败者树",
    "type": "choice",
    "question": "在外排序中，利用败者树对初始为升序的归并段进行多路归并，败者树中记录“冠军”的结点保存的是",
    "options": [
     "A. 最大关键字",
     "B. 最小关键字",
     "C. 最大关键字所在的归并段号",
     "D. 最小关键字所在的归并段号"
    ],
    "correctAnswer": "D",
    "explanation": "败者树的内部结点记录的是败者所在归并段的段号，冠军结点（ls[0]）记录本轮胜者所在的段号；对升序归并段做归并时胜者是最小关键字。所以冠军结点保存最小关键字所在归并段号，选 D。",
    "keyPoints": [
     "败者树结构"
    ],
    "difficulty": "简单",
    "tags": [
     "2024真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2024-12",
    "paperQuestionNumber": 12,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "数据的表示·整数类型转换",
    "type": "choice",
    "question": "C 语言代码段如下。\n\n```c\nint i=32777;\nshort si=i;\nint j=si;\n```\n\n执行上述代码段后，$j$ 的值是",
    "options": [
     "A. $-32\\,777$",
     "B. $-32\\,759$",
     "C. 32 759",
     "D. 32 777"
    ],
    "correctAnswer": "B",
    "explanation": "32777 = 0000 8009H，赋给 short 时截断为 8009H，作为补码其值为 $32777-65536=-32759$；再赋给 int 时符号扩展，值不变。选 B。",
    "keyPoints": [
     "int 截断为 short",
     "符号扩展"
    ],
    "difficulty": "中等",
    "tags": [
     "2024真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2024-13",
    "paperQuestionNumber": 13,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "指令系统·指令层次",
    "type": "choice",
    "question": "通常情况下，将汇编语言程序中实现特定功能的指令序列定义成一条伪指令（pseudoinstruction）。下列选项中，CPU 能理解并直接执行的是\n\nⅠ．伪指令\nⅡ．微指令\nⅢ．机器指令\nⅣ．汇编指令",
    "options": [
     "A. 仅Ⅰ、Ⅳ",
     "B. 仅Ⅱ、Ⅲ",
     "C. 仅Ⅲ、Ⅳ",
     "D. 仅Ⅰ、Ⅲ、Ⅳ"
    ],
    "correctAnswer": "B",
    "explanation": "伪指令和汇编指令都要经汇编器翻译成机器指令后才能执行；CPU 硬件能直接识别执行的是机器指令，在微程序控制器中由控制存储器中的微指令直接产生控制信号。选 B（仅Ⅱ、Ⅲ）。",
    "keyPoints": [
     "机器指令",
     "微指令"
    ],
    "difficulty": "简单",
    "tags": [
     "2024真题",
     "408",
     "计算机组成原理"
    ],
    "answerNote": "选项以官方版为准；neville 重制版 D 为“仅Ⅰ、Ⅱ和Ⅳ”，与官方“仅Ⅰ、Ⅲ、Ⅳ”不同，答案 B 一致。"
   },
   {
    "id": "408-2024-14",
    "paperQuestionNumber": 14,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "数据的表示·整数与浮点数",
    "type": "choice",
    "question": "某科学实验中，需要使用大量的整型参数，为了在保证表达精度的基础上提高运算速度，需要选择合理的数据表示方法。若整型参数 $\\alpha$、$\\beta$ 的取值范围分别为 $-2^{20} \\sim 2^{20}$、$-2^{40} \\sim 2^{40}$，则下列选项中，$\\alpha$、$\\beta$ 最适宜采用的数据表示方法分别是",
    "options": [
     "A. 32位整数、32位整数",
     "B. 单精度浮点数、单精度浮点数",
     "C. 32位整数、双精度浮点数",
     "D. 单精度浮点数、双精度浮点数"
    ],
    "correctAnswer": "C",
    "explanation": "α 的范围约 $\\pm 2^{20}$，32 位整数可精确表示且运算最快；β 约 $\\pm 2^{40}$，超出 32 位整数范围，单精度只有 24 位有效位会丢失精度，双精度有 53 位有效位可精确表示整数。选 C。",
    "keyPoints": [
     "表示范围与精度"
    ],
    "difficulty": "中等",
    "tags": [
     "2024真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2024-15",
    "paperQuestionNumber": 15,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "运算方法·乘法",
    "type": "choice",
    "question": "下列关于整数乘法运算的叙述中，**错误**的是",
    "options": [
     "A. 用阵列乘法器实现的乘运算可以在一个时钟周期内完成",
     "B. 用 ALU 和移位器实现的乘运算无法在一个时钟周期内完成",
     "C. 变量与常数的乘运算可编译优化为若干条移位及加/减运算指令",
     "D. 两个变量的乘运算无法编译转换为移位及加法等指令的循环实现"
    ],
    "correctAnswer": "D",
    "explanation": "阵列乘法器是组合逻辑，可在一个周期内完成；用 ALU+移位器需多次迭代。常数乘可优化成移位与加减；两个变量相乘同样可以由编译器转换成“判断乘数位—移位—相加”的循环来实现，故 D 的说法错误。",
    "keyPoints": [
     "阵列乘法器",
     "移位加实现乘法"
    ],
    "difficulty": "中等",
    "tags": [
     "2024真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2024-16",
    "paperQuestionNumber": 16,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "存储器层次结构",
    "type": "choice",
    "question": "对于页式虚拟存储管理系统，下列关于存储器层次结构的叙述中，**错误**的是",
    "options": [
     "A. Cache–主存层次的交换单位为主存块，主存–外存层次的交换单位为页",
     "B. Cache–主存层次替换算法由硬件实现，主存–外存层次替换算法由软件实现",
     "C. Cache–主存层次可采用回写法写策略，主存–外存层次通常采用回写法写策略",
     "D. Cache–主存层次可采用直接映射方式，主存–外存层次通常采用直接映射方式"
    ],
    "correctAnswer": "D",
    "explanation": "主存–外存层次中缺页代价极高，为降低缺页率采用全相联方式（页可装入任一页框），而不是直接映射。A、B、C 都正确，错误的是 D。",
    "keyPoints": [
     "Cache 与虚拟存储比较"
    ],
    "difficulty": "中等",
    "tags": [
     "2024真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2024-17",
    "paperQuestionNumber": 17,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "虚拟存储器·TLB",
    "type": "choice",
    "question": "某计算机按字节编址，采用页式虚拟存储管理方式，虚拟地址为32位，主存地址为30位，页大小为1 KB。若 TLB 共有32个表项，采用4路组相联映射方式，则 TLB 表项中标记字段的位数至少是",
    "options": [
     "A. 17",
     "B. 18",
     "C. 19",
     "D. 20"
    ],
    "correctAnswer": "C",
    "explanation": "页大小 1 KB，页内偏移 10 位，虚页号 $32-10=22$ 位。TLB 有 $32/4=8$ 组，组号 3 位，所以标记字段为 $22-3=19$ 位。选 C。",
    "keyPoints": [
     "TLB 组相联标记位数"
    ],
    "difficulty": "中等",
    "tags": [
     "2024真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2024-18",
    "paperQuestionNumber": 18,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "虚拟存储器·MMU",
    "type": "choice",
    "question": "下列事件中，**不是**在 MMU 地址转换过程中检测的是",
    "options": [
     "A. 访问越权",
     "B. Cache 缺失",
     "C. 页面缺失",
     "D. TLB 缺失"
    ],
    "correctAnswer": "B",
    "explanation": "MMU 在地址转换时会查 TLB（TLB 缺失）、查页表（缺页）并检查访问权限（越权）。Cache 是否命中是在得到物理地址后由 Cache 控制器判断的，不属于地址转换过程。选 B。",
    "keyPoints": [
     "地址转换过程"
    ],
    "difficulty": "简单",
    "tags": [
     "2024真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2024-19",
    "paperQuestionNumber": 19,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "CPU·指令流水线",
    "type": "choice",
    "question": "对于采用“取指、译码/取数、执行、访存、写回”5段流水线的 RISC 数据通路，下列关于指令流水线数据冒险处理的叙述中，**错误**的是",
    "options": [
     "A. 相邻两条指令中的操作数相关可能引起数据冒险",
     "B. 在数据相关的指令间插入“气泡”能避免数据冒险",
     "C. 所有数据冒险都可以通过加入转发（旁路）电路解决",
     "D. 所有数据冒险都能通过调整指令顺序和插入 nop 指令解决"
    ],
    "correctAnswer": "C",
    "explanation": "load 指令后紧跟使用其结果的指令（load-use）时，数据要到访存段才得到，转发也来不及，必须阻塞一个周期，因此“所有数据冒险都可以靠转发解决”是错误的。插气泡、调整指令顺序加 nop 都能消除数据冒险。选 C。",
    "keyPoints": [
     "数据冒险",
     "转发与阻塞"
    ],
    "difficulty": "中等",
    "tags": [
     "2024真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2024-20",
    "paperQuestionNumber": 20,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "总线·总线带宽",
    "type": "choice",
    "question": "某存储器总线的时钟频率为420 MHz，总线宽度为64位，每个时钟周期传送2次数据；其总线事务支持突发传送方式，最多传送8次数据，第1个时钟周期传送地址和读/写命令，从第4个至第7个时钟周期连续传送8次数据。该总线的总线带宽（最大数据传输率）为",
    "options": [
     "A. 3.84 GB/s",
     "B. 6.72 GB/s",
     "C. 30.72 GB/s",
     "D. 53.76 GB/s"
    ],
    "correctAnswer": "B",
    "explanation": "总线带宽按最大数据传输率计算：每个时钟周期传 2 次、每次 8 B，带宽 $=420\\text{M}\\times 2\\times 8\\text{B}=6720\\text{MB/s}=6.72\\text{GB/s}$。突发传输的地址周期等只影响实际传输率。选 B。",
    "keyPoints": [
     "总线带宽计算"
    ],
    "difficulty": "简单",
    "tags": [
     "2024真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2024-21",
    "paperQuestionNumber": 21,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "输入/输出·中断",
    "type": "choice",
    "question": "下列关于中断 I/O 方式的叙述中，**错误**的是",
    "options": [
     "A. 中断屏蔽字用于确定中断响应的优先级",
     "B. 保存断点和程序状态字在中断响应阶段完成",
     "C. 保存通用寄存器和设置新中断屏蔽字由软件实现",
     "D. 单重中断方式下中断处理时 CPU 处于关中断状态"
    ],
    "correctAnswer": "A",
    "explanation": "中断响应优先级由硬件排队判优电路固定；中断屏蔽字改变的是中断处理优先级（谁能打断谁）。B、C、D 都是正确描述，错误的是 A。",
    "keyPoints": [
     "中断屏蔽字",
     "中断响应与处理"
    ],
    "difficulty": "中等",
    "tags": [
     "2024真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2024-22",
    "paperQuestionNumber": 22,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "输入/输出·DMA",
    "type": "choice",
    "question": "DMA 控制 I/O 方式下，设备的输入/输出由 DMA 控制器控制完成，此时，DMA 控制器控制的数据传输通路位于",
    "options": [
     "A. CPU 和主存之间",
     "B. CPU 和 DMA 控制器之间",
     "C. 设备接口和主存之间",
     "D. 设备接口和 DMA 控制器之间"
    ],
    "correctAnswer": "C",
    "explanation": "DMA 方式下，DMA 控制器接管总线，使数据直接在设备接口（数据缓冲寄存器）与主存之间传送，不经过 CPU。选 C。",
    "keyPoints": [
     "DMA 数据通路"
    ],
    "difficulty": "简单",
    "tags": [
     "2024真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2024-23",
    "paperQuestionNumber": 23,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "操作系统概述·中断与异常",
    "type": "choice",
    "question": "下列关于中断、异常和系统调用的叙述中，**错误**的是",
    "options": [
     "A. 中断或异常发生时，CPU 处于内核态",
     "B. 每个系统调用都有对应的内核服务例程",
     "C. 中断处理程序开始执行时，CPU 处于内核态",
     "D. 系统添加新类型设备时，需注册相应的中断服务例程"
    ],
    "correctAnswer": "A",
    "explanation": "中断或异常发生时 CPU 可能正在执行用户程序（处于用户态），响应后才切换到内核态执行处理程序，所以 A 错误。系统调用对应内核服务例程、处理程序在内核态运行、新设备需注册中断服务例程都正确。",
    "keyPoints": [
     "用户态/内核态"
    ],
    "difficulty": "中等",
    "tags": [
     "2024真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2024-24",
    "paperQuestionNumber": 24,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "进程管理·进程终止",
    "type": "choice",
    "question": "下列选项中，操作系统在终止进程时**不一定**执行的是",
    "options": [
     "A. 终止子进程",
     "B. 回收进程占用的设备",
     "C. 释放进程控制块",
     "D. 回收为进程分配的内存"
    ],
    "correctAnswer": "A",
    "explanation": "终止进程必须回收其内存、设备等资源并释放 PCB；是否连带终止子进程取决于具体系统（如 UNIX 中子进程可被 init 收养），不是必然操作。选 A。",
    "keyPoints": [
     "进程终止操作"
    ],
    "difficulty": "简单",
    "tags": [
     "2024真题",
     "408",
     "操作系统"
    ],
    "answerNote": "官方版 C 为“释放进程控制块”，neville 重制版为“撤销进程控制块”，答案一致。"
   },
   {
    "id": "408-2024-25",
    "paperQuestionNumber": 25,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "进程管理·进程切换",
    "type": "choice",
    "question": "在支持页式存储管理的系统中，进程切换时操作系统需要执行的操作是\n\nⅠ．更新程序计数器的值\nⅡ．更新栈基址寄存器的值\nⅢ．更新页表基地址寄存器的值",
    "options": [
     "A. 仅Ⅲ",
     "B. 仅Ⅰ、Ⅱ",
     "C. 仅Ⅰ、Ⅲ",
     "D. Ⅰ、Ⅱ、Ⅲ"
    ],
    "correctAnswer": "D",
    "explanation": "进程切换要恢复新进程的 CPU 现场：程序计数器、栈指针/栈基址等寄存器，以及页表基址寄存器（切换地址空间）。三项都要更新，选 D。",
    "keyPoints": [
     "上下文切换"
    ],
    "difficulty": "中等",
    "tags": [
     "2024真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2024-26",
    "paperQuestionNumber": 26,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "文件管理·空闲空间管理",
    "type": "choice",
    "question": "文件系统需占用部分外存空间记录空闲块位置。下列方法中，占用外存空间的大小与当前空闲块数量无关的是",
    "options": [
     "A. 位图法",
     "B. 空闲表法",
     "C. 成组链接法",
     "D. 空闲链表法"
    ],
    "correctAnswer": "A",
    "explanation": "位图为磁盘每个块设一位，大小只与总块数有关；空闲表、空闲链表和成组链接法记录的内容都随空闲块数量变化。选 A。",
    "keyPoints": [
     "位示图"
    ],
    "difficulty": "简单",
    "tags": [
     "2024真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2024-27",
    "paperQuestionNumber": 27,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "内存管理·伙伴系统",
    "type": "choice",
    "question": "下列算法中，每次回收分区时仅合并大小相等的空闲分区的是",
    "options": [
     "A. 伙伴算法",
     "B. 最佳适应算法",
     "C. 最坏适应算法",
     "D. 首次适应算法"
    ],
    "correctAnswer": "A",
    "explanation": "伙伴系统按 2 的幂分配，回收时只与大小相同且地址相邻的“伙伴”合并；其余几种动态分区算法回收时与任意相邻空闲区合并。选 A。",
    "keyPoints": [
     "伙伴算法"
    ],
    "difficulty": "简单",
    "tags": [
     "2024真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2024-28",
    "paperQuestionNumber": 28,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "进程管理·线程",
    "type": "choice",
    "question": "若进程 P 中的线程 T 先打开文件，得到文件描述符 fd，再创建两个线程 Ta 和 Tb，则下列资源中，Ta 与 Tb 可共享的是\n\nⅠ．进程 P 的地址空间\nⅡ．线程 T 的栈\nⅢ．文件描述符 fd",
    "options": [
     "A. 仅Ⅰ",
     "B. 仅Ⅰ、Ⅲ",
     "C. 仅Ⅱ、Ⅲ",
     "D. Ⅰ、Ⅱ、Ⅲ"
    ],
    "correctAnswer": "B",
    "explanation": "同一进程的线程共享进程的地址空间、打开的文件（文件描述符）等资源；每个线程有自己独立的栈，T 的栈属于线程 T 私有。选 B（Ⅰ、Ⅲ）。",
    "keyPoints": [
     "线程共享资源"
    ],
    "difficulty": "简单",
    "tags": [
     "2024真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2024-29",
    "paperQuestionNumber": 29,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "文件管理·文件操作",
    "type": "choice",
    "question": "下列系统调用的实现中，包含文件按名查找功能的是",
    "options": [
     "A. open()",
     "B. read()",
     "C. write()",
     "D. close()"
    ],
    "correctAnswer": "A",
    "explanation": "open() 根据路径名逐级检索目录找到文件的 FCB/索引节点，并返回文件描述符；之后的 read、write、close 都用描述符操作，不再按名查找。选 A。",
    "keyPoints": [
     "open 系统调用"
    ],
    "difficulty": "简单",
    "tags": [
     "2024真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2024-30",
    "paperQuestionNumber": 30,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "处理机调度·时间片轮转",
    "type": "choice",
    "question": "假设某系统使用时间片轮转调度算法进行 CPU 调度，时间片大小为5 ms，系统共有10个进程，初始时均处于就绪队列，执行结束前仅处于执行态或就绪态。某队尾的进程 P 所需 CPU 时间最短，时间为25 ms，在不考虑系统开销的情况下，则进程 P 的周转时间为",
    "options": [
     "A. 200 ms",
     "B. 205 ms",
     "C. 250 ms",
     "D. 295 ms"
    ],
    "correctAnswer": "C",
    "explanation": "P 需 5 个时间片，其余 9 个进程至少也需 25 ms，所以前 5 轮中 10 个进程都在。每轮 $10\\times 5=50$ ms，P 排在队尾，在第 5 轮最后完成：$5\\times 50=250$ ms。选 C。",
    "keyPoints": [
     "RR 周转时间"
    ],
    "difficulty": "中等",
    "tags": [
     "2024真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2024-31",
    "paperQuestionNumber": 31,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "输入/输出管理·中断处理",
    "type": "choice",
    "question": "键盘中断服务例程执行结束时，所输入数据的存放位置是",
    "options": [
     "A. 用户缓冲区",
     "B. CPU 中的通用寄存器",
     "C. 内核缓冲区",
     "D. 键盘控制器的数据寄存器"
    ],
    "correctAnswer": "C",
    "explanation": "键盘中断服务例程把数据从键盘控制器的数据寄存器读出并放入内核缓冲区，之后才由 read 等系统调用复制到用户缓冲区。选 C。",
    "keyPoints": [
     "键盘中断"
    ],
    "difficulty": "简单",
    "tags": [
     "2024真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2024-32",
    "paperQuestionNumber": 32,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "输入/输出管理·磁盘调度",
    "type": "choice",
    "question": "某磁盘的磁道数为400（磁道号为0～399），采用循环扫描算法（CSCAN）进行磁盘调度，完成对200号磁道的请求后，磁头向磁道号减小的方向移动。若还有7个磁盘请求，对应的磁道号分别为300，120，110，0，160，210，399，则完成上述磁盘访问请求后磁头移动的距离是",
    "options": [
     "A. 599",
     "B. 619",
     "C. 788",
     "D. 799"
    ],
    "correctAnswer": "C",
    "explanation": "磁头从 200 向小号方向依次服务 160、120、110、0，移动 200；然后返回到另一端 399（移动 399），再沿减小方向服务 300、210，移动 189。合计 $200+399+189=788$。选 C。",
    "keyPoints": [
     "C-SCAN"
    ],
    "difficulty": "中等",
    "tags": [
     "2024真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2024-33",
    "paperQuestionNumber": 33,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "计算机网络概述·性能指标",
    "type": "choice",
    "question": "若某分组交换网络及每段链路的带宽如题33图所示，则 H1 到 H2 的最大吞吐量约为\n\n【图】题33图：H1 —(10 Mb/s)— 路由器 A；路由器 B —(10 Mb/s)— H2。A 与 B 之间有三条路径：经上方路由器的两段链路均为 1000 Mb/s；A、B 直连链路为 1 Mb/s；经下方路由器的两段链路均为 100 Mb/s。",
    "options": [
     "A. 1 Mb/s",
     "B. 10 Mb/s",
     "C. 100 Mb/s",
     "D. 1000 Mb/s"
    ],
    "correctAnswer": "B",
    "explanation": "端到端吞吐量取决于路径上的瓶颈链路。无论中间选哪条路径，H1 和 H2 的接入链路都只有 10 Mb/s，因此最大吞吐量约为 10 Mb/s。选 B。",
    "keyPoints": [
     "吞吐量瓶颈"
    ],
    "difficulty": "简单",
    "tags": [
     "2024真题",
     "408",
     "计算机网络"
    ],
    "hasFigure": true
   },
   {
    "id": "408-2024-34",
    "paperQuestionNumber": 34,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "物理层·调制",
    "type": "choice",
    "question": "在下列二进制数字调制方法中，需要2个不同频率载波的是",
    "options": [
     "A. ASK",
     "B. PSK",
     "C. FSK",
     "D. DPSK"
    ],
    "correctAnswer": "C",
    "explanation": "FSK（频移键控）用两个不同频率的载波分别表示 0 和 1；ASK 改变幅度，PSK/DPSK 改变相位，都只用一个频率。选 C。",
    "keyPoints": [
     "FSK"
    ],
    "difficulty": "简单",
    "tags": [
     "2024真题",
     "408",
     "计算机网络"
    ]
   },
   {
    "id": "408-2024-35",
    "paperQuestionNumber": 35,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "数据链路层·VLAN",
    "type": "choice",
    "question": "如题35图所示的支持 VLAN 划分的交换机，已按端口划分了3个 VLAN，部分端口连接主机的 IP 地址和 MAC 地址如图中所示，ARP 表结构为〈IP 地址，MAC 地址，TTL〉。下列选项中，**不会**出现在 H4 的 ARP 表中的是\n\n【图】题35图：交换机 24 个端口，VLAN1 为端口 1～5 和 13～17，VLAN2 为端口 6～8 和 18～20，VLAN3 为端口 9～12 和 21～24。主机连接：H1（192.168.3.91，00-3E-C2-39-12-B5）接端口 13；H2（192.168.3.81，00-18-A2-3B-36-21）接端口 1；H3（192.168.3.125，00-E5-78-4A-09-B2）接端口 2；H4（192.168.3.12，00-35-6A-B1-4C-92）接端口 5；H5（192.168.3.251，00-1A-39-5B-E4-45）接端口 8；H6（192.168.3.129，00-08-6E-05-A7-82）接端口 9；H7（192.168.3.190，00-51-48-C9-63-A3）接端口 12。",
    "options": [
     "A. 192.168.3.81，00-18-A2-3B-36-21，14:32:00",
     "B. 192.168.3.91，00-3E-C2-39-12-B5，14:37:00",
     "C. 192.168.3.125，00-E5-78-4A-09-B2，14:45:00",
     "D. 192.168.3.129，00-08-6E-05-A7-82，14:52:00"
    ],
    "correctAnswer": "D",
    "explanation": "ARP 请求是广播，只能在同一 VLAN 内传播，所以 H4 的 ARP 表中只可能出现同一 VLAN1 中主机（H1、H2、H3）的映射。192.168.3.129 是 H6，接在 VLAN3 的端口 9，不会出现在 H4 的 ARP 表中。选 D。",
    "keyPoints": [
     "VLAN 隔离广播域",
     "ARP"
    ],
    "difficulty": "中等",
    "tags": [
     "2024真题",
     "408",
     "计算机网络"
    ],
    "hasFigure": true
   },
   {
    "id": "408-2024-36",
    "paperQuestionNumber": 36,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "数据链路层·802.11",
    "type": "choice",
    "question": "在采用 CSMA/CA 的802.11无线局域网中，DIFS=128 μs，SIFS=28 μs，RTS、CTS 和 ACK 帧的传输时延分别是3 μs、2 μs和2 μs，忽略信号传播时延。若主机 A 欲向 AP 发送一个总长度为1998 B的数据帧，无线链路带宽为54 Mb/s，则隐藏站 B 收到 AP 发送的 CTS 帧时，设置的网络分配向量 NAV 的值是",
    "options": [
     "A. 326 μs",
     "B. 354 μs",
     "C. 385 μs",
     "D. 513 μs"
    ],
    "correctAnswer": "B",
    "explanation": "数据帧发送时延 $1998\\times 8/54\\text{Mb/s}=296\\,\\mu s$。CTS 中的 NAV 覆盖其后的 SIFS+数据帧+SIFS+ACK：$28+296+28+2=354\\,\\mu s$。选 B。",
    "keyPoints": [
     "NAV",
     "RTS/CTS"
    ],
    "difficulty": "中等",
    "tags": [
     "2024真题",
     "408",
     "计算机网络"
    ]
   },
   {
    "id": "408-2024-37",
    "paperQuestionNumber": 37,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "数据链路层·选择重传",
    "type": "choice",
    "question": "主机甲通过选择重传（SR）滑动窗口协议向主机乙发送帧的部分过程如题37图所示，Fx 为数据帧，ACKx 为确认帧，$x$ 是位数为3比特的序号。乙只对正确接收的数据帧进行独立确认，发送窗口与接收窗口大小相同且均为最大值。甲在 $t_1$ 时刻和 $t_2$ 时刻发送的数据帧分别是\n\n【图】题37图（时间自上而下）：甲依次发送 F0、F1、F2、F3（其中 F1 在传输中出错/丢失）；乙对正确收到的帧独立确认，返回 ACK0、ACK2、ACK3，其中 ACK3 丢失。甲在收到 ACK0 后的 $t_1$ 时刻发送一个数据帧，之后收到 ACK2；在 $t_2$ 时刻（某帧超时）又发送一个数据帧。",
    "options": [
     "A. F1，F3",
     "B. F1，F4",
     "C. F3，F1",
     "D. F4，F1"
    ],
    "correctAnswer": "D",
    "explanation": "3 位序号时 SR 窗口最大为 $2^{3-1}=4$，甲先发 F0～F3。$t_1$ 收到 ACK0，窗口滑到 1～4，发送新帧 F4；之后 F1 未被确认（ACK2 收到但窗口受 F1 阻塞），F1 超时后在 $t_2$ 重传 F1。选 D。",
    "keyPoints": [
     "SR 窗口",
     "超时重传"
    ],
    "difficulty": "中等",
    "tags": [
     "2024真题",
     "408",
     "计算机网络"
    ],
    "hasFigure": true
   },
   {
    "id": "408-2024-38",
    "paperQuestionNumber": 38,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "传输层·TCP 连接管理",
    "type": "choice",
    "question": "假设主机 H 通过 TCP 向服务器发送长度为3000 B的报文，往返时间 RTT=10 ms，最长报文段寿命 MSL=30 s，最大报文段长度 MSS=1000 B，忽略 TCP 段的传输时延，报文传输结束后 H 首先请求断开连接，则从 H 请求建立 TCP 连接时刻起，到 H 进入 CLOSED 状态为止，所需的时间至少是",
    "options": [
     "A. 30.03 s",
     "B. 30.04 s",
     "C. 60.03 s",
     "D. 60.04 s"
    ],
    "correctAnswer": "D",
    "explanation": "建立连接 1 个 RTT；慢开始下第 1 轮发 1000 B、第 2 轮发 2000 B，传完 3000 B 需 2 个 RTT；H 发 FIN 到收到服务器 FIN 至少 1 个 RTT，然后进入 TIME_WAIT 等待 2MSL=60 s。合计 $4\\times 10\\text{ ms}+60\\text{ s}=60.04$ s。选 D。",
    "keyPoints": [
     "三次握手",
     "慢开始",
     "TIME_WAIT"
    ],
    "difficulty": "困难",
    "tags": [
     "2024真题",
     "408",
     "计算机网络"
    ]
   },
   {
    "id": "408-2024-39",
    "paperQuestionNumber": 39,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "传输层·UDP 校验和",
    "type": "choice",
    "question": "若 UDP 协议在计算校验和过程中，计算得到中间结果为1011 1001 1011 0110时，还需要加上最后一个16位数0110 0101 1100 0101，则最终计算得到的校验和是",
    "options": [
     "A. 0001 1111 0111 1011",
     "B. 0001 1111 0111 1100",
     "C. 1110 0000 1000 0011",
     "D. 1110 0000 1000 0100"
    ],
    "correctAnswer": "C",
    "explanation": "$1011\\,1001\\,1011\\,0110+0110\\,0101\\,1100\\,0101=1\\,0001\\,1111\\,0111\\,1011$，最高位进位回卷加到末位得 0001 1111 0111 1100；校验和取反得 1110 0000 1000 0011。选 C。",
    "keyPoints": [
     "反码求和"
    ],
    "difficulty": "中等",
    "tags": [
     "2024真题",
     "408",
     "计算机网络"
    ]
   },
   {
    "id": "408-2024-40",
    "paperQuestionNumber": 40,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "应用层·HTTP",
    "type": "choice",
    "question": "若浏览器不支持并行 TCP 连接，使用非持久的 HTTP/1.0 协议请求浏览1个 Web 页。该页中引用同一网站上7个小图像文件，则从浏览器为传输 Web 页请求建立 TCP 连接开始，到接收完所有内容为止，所需要的往返时间 RTT 数至少是",
    "options": [
     "A. 4",
     "B. 9",
     "C. 14",
     "D. 16"
    ],
    "correctAnswer": "D",
    "explanation": "非持久且不并行时，每个对象都要 1 个 RTT 建连接 + 1 个 RTT 请求/响应。共 1 个页面 + 7 个图像 = 8 个对象，需 $8\\times 2=16$ 个 RTT。选 D。",
    "keyPoints": [
     "非持久连接 RTT 计算"
    ],
    "difficulty": "简单",
    "tags": [
     "2024真题",
     "408",
     "计算机网络"
    ]
   },
   {
    "id": "408-2024-41",
    "paperQuestionNumber": 41,
    "score": 13,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "图·拓扑排序",
    "type": "analysis",
    "question": "（本题13分）2023年10月26日，神舟十七号载人飞船发射取得圆满成功，再次彰显了中国航天事业的辉煌成就。载人航天工程是包含众多子工程的复杂系统工程，为了保证工程的有序开展，需要明确各子工程的前导子工程，以协调各子工程的实施。该问题可以简化、抽象为有向图的拓扑序列问题。已知有向图 $G$ 采用邻接矩阵存储，类型定义如下。\n\n```c\ntypedef struct                       // 图的类型定义\n{\n    int numVertices, numEdges;        // 图的顶点数和有向边数\n    char VerticesList[MAXV];          // 顶点表，MAXV为已定义常量\n    int Edge[MAXV][MAXV];             // 邻接矩阵\n} MGraph;\n```\n\n请设计算法：int uniquely(MGraph G)，判定 $G$ 是否存在唯一的拓扑序列，若是，则返回1，否则返回0。要求如下。\n\n（1）给出算法的基本设计思想。（4分）\n（2）根据设计思想，采用 C 或 C++ 语言描述算法，关键之处给出注释。（9分）",
    "correctAnswer": "按拓扑排序过程模拟：每一步入度为 0 的顶点必须恰好一个，且共输出 numVertices 个顶点时拓扑序列唯一，返回 1；否则返回 0。时间复杂度 $O(n^2)$，空间 $O(n)$。",
    "explanation": "拓扑序列唯一的充要条件是：拓扑排序的每一步，候选（入度为 0 且未输出）的顶点恰好只有一个。若某一步有两个以上候选，就能交换出不同序列；若某一步没有候选而顶点未输出完，则图中有环、不存在拓扑序列。用邻接矩阵按列求入度，每输出一个顶点就扫描其所在行把后继入度减 1，同时统计新产生的入度为 0 的顶点个数。",
    "steps": [
     "（1）设计思想：先按邻接矩阵的列求出各顶点入度 indeg[]。反复执行：统计当前入度为 0 且未输出的顶点；若个数不为 1 则立即返回 0（为 0 说明有环，大于 1 说明序列不唯一）；否则输出该顶点，并将其所有出边终点的入度减 1。若顺利输出全部 numVertices 个顶点，返回 1。",
     "为避免每轮都扫描全体顶点，可在删边时顺便统计新变为 0 的顶点：用变量 cand 记录候选顶点，-1 表示暂无，-2 表示多于一个。",
     "（2）算法实现：\n```c\nint uniquely(MGraph G) {\n    int n = G.numVertices, i, j, cnt = 0, cand = -1, v;\n    int *indeg = (int *)malloc(n * sizeof(int));\n    for (j = 0; j < n; j++) {              // 按列统计入度\n        indeg[j] = 0;\n        for (i = 0; i < n; i++) indeg[j] += (G.Edge[i][j] != 0);\n        if (indeg[j] == 0) cand = (cand == -1) ? j : -2;   // 记录入度为0的顶点\n    }\n    while (cand >= 0) {                    // 恰有一个候选顶点\n        v = cand; cnt++; cand = -1;        // 输出 v\n        for (j = 0; j < n; j++)            // 删除 v 的所有出边\n            if (G.Edge[v][j] != 0 && --indeg[j] == 0)\n                cand = (cand == -1) ? j : -2;   // 出现多个候选则记为 -2\n    }\n    free(indeg);\n    return cnt == n ? 1 : 0;   // 全部输出且每步唯一，则拓扑序列唯一\n}\n```",
     "说明：循环在 cand==-1（无候选，可能有环或已全部输出）或 cand==-2（候选不唯一）时结束，只有 cnt==n 时才返回 1。",
     "复杂度：求入度 $O(n^2)$，每个顶点输出时扫描一行 $O(n)$，总时间 $O(n^2)$；辅助空间 $O(n)$。"
    ],
    "keyPoints": [
     "拓扑排序",
     "邻接矩阵",
     "拓扑序列唯一性"
    ],
    "difficulty": "中等",
    "tags": [
     "2024真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2024-42",
    "paperQuestionNumber": 42,
    "score": 10,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "查找·散列表",
    "type": "analysis",
    "question": "（本题10分）将关键字序列20，3，11，18，9，14，7依次存储到初始为空、长度为11的散列表 $\\mathit{HT}$ 中，散列函数 $H(\\text{key})=(\\text{key} \\times 3) \\% 11$。$H(\\text{key})$ 计算出的初始散列地址为 $H_0$，发生冲突时探查地址序列是 $H_1,H_2,H_3,\\dots$，其中，$H_k=(H_0+k^2)\\%11$，$k=1,2,3,\\dots$。\n\n请回答下列问题。\n\n（1）画出所构造的 $\\mathit{HT}$，并计算 $\\mathit{HT}$ 的装填因子。（6分）\n（2）给出在 $\\mathit{HT}$ 中查找关键字14的关键字比较序列。（2分）\n（3）在 $\\mathit{HT}$ 中查找关键字8，确认查找失败时的散列地址是多少？（2分）",
    "correctAnswer": "HT[0..10] = 11, 空, 14, 7, 空, 20, 9, 空, 空, 3, 18，装填因子 7/11；查找 14 的比较序列为 3、18、14；查找 8 失败时的散列地址为 7。",
    "explanation": "依次计算 $H_0=(3\\cdot key)\\%11$，冲突时按 $H_k=(H_0+k^2)\\%11$ 探查。查找时沿同一探查序列比较，遇到空单元即确认失败。",
    "steps": [
     "（1）20：$60\\%11=5$，放入 5；3：$9$，放入 9；11：$0$，放入 0；18：$54\\%11=10$，放入 10。",
     "9：$27\\%11=5$ 冲突，$H_1=6$，放入 6。14：$42\\%11=9$ 冲突，$H_1=10$ 冲突，$H_2=(9+4)\\%11=2$，放入 2。7：$21\\%11=10$ 冲突，$H_1=0$ 冲突，$H_2=(10+4)\\%11=3$，放入 3。",
     "| 地址 | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |\n|---|---|---|---|---|---|---|---|---|---|---|---|\n| 关键字 | 11 | | 14 | 7 | | 20 | 9 | | | 3 | 18 |\n\n装填因子 $\\alpha=7/11$。",
     "（2）查找 14：$H_0=9$ 比较 3，$H_1=10$ 比较 18，$H_2=2$ 比较 14 成功。比较序列为 3，18，14。",
     "（3）查找 8：$H_0=24\\%11=2$（14），$H_1=3$（7），$H_2=6$（9），$H_3=(2+9)\\%11=0$（11），$H_4=(2+16)\\%11=7$ 为空，确认失败，地址为 7。"
    ],
    "keyPoints": [
     "散列函数",
     "平方探查法",
     "装填因子"
    ],
    "difficulty": "中等",
    "tags": [
     "2024真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2024-43",
    "paperQuestionNumber": 43,
    "score": 13,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "CPU·指令格式与数据通路",
    "type": "analysis",
    "question": "（本题13分）假定计算机 M 字长为32位，按字节编址，采用32位定长指令字，指令 add、slli 和 lw 的格式、编码和功能说明如题43图（a）所示。\n\n| 指令 | 31～25 | 24～20 | 19～15 | 14～12 | 11～7 | 6～0 | 指令功能说明 |\n|---|---|---|---|---|---|---|---|\n| add | 0000000 | rs2 | rs1 | 000 | rd | 0110011 | R[rd] ← R[rs1]+R[rs2] |\n| slli | 0000000 | shamt | rs1 | 010 | rd | 0010011 | R[rd] ← R[rs1]<<shamt |\n| lw | imm（31～20） | | rs1 | 010 | rd | 0000011 | R[rd] ← M[R[rs1]+imm] |\n\n题43图（a）\n\n其中，R[$x$] 表示通用寄存器 $x$ 的内容，M[$x$] 表示地址为 $x$ 的存储单元内容，shamt 为移位位数，imm 为补码表示的偏移量。题43图（b）给出了计算机 M 的部分数据通路及其控制信号（用带箭头虚线表示），其中，A 和 B 分别表示从通用寄存器 rs1 和 rs2 中读出的内容；IR[31:20] 表示指令寄存器中的高12位；控制信号 Ext 为0、1时扩展器分别实现零扩展、符号扩展，ALUctr 为000、001、010时 ALU 分别实现加、减、逻辑左移运算。\n\n【图】题43图（b）部分数据通路：IR[31:20]（12 位）送入扩展器（控制信号 Ext：0 零扩展，1 符号扩展），扩展器输出 32 位送至二选一 MUX 的 1 端；B（32 位）送至该 MUX 的 0 端，MUX 由 ALUBsrc 控制，输出送 ALU 的一个输入端；A（32 位）送 ALU 的另一输入端。ALU 由 3 位 ALUctr 控制（000 加、001 减、010 逻辑左移、…），输出 F（32 位）及标志 OF、SF、ZF、CF。\n\n请回答下列问题。\n\n（1）计算机 M 最多有多少个通用寄存器？为什么 shamt 字段占5位？（2分）\n（2）执行 add 指令时，控制信号 ALUBsrc 的取值应是什么？若 rs1 和 rs2 寄存器内容分别是8765 4321H和9876 5432H，则 add 指令执行后，ALU 输出端 F、OF 和 CF 的结果分别是什么？若该 add 指令处理的是无符号整数，则应根据哪个标志判断是否溢出？（5分）\n（3）执行 slli 指令时，控制信号 Ext 的取值可以是0也可以是1，为什么？（2分）\n（4）执行 lw 指令时，控制信号 Ext、ALUctr 的取值分别是什么？（2分）\n（5）若一条指令的机器码是 A040 A103H，则该指令一定是 lw 指令，为什么？若执行该指令时，R[01H]=FFFF A2D0H，则所读取数据的存储地址是什么？（2分）",
    "correctAnswer": "（1）32 个；寄存器 32 位，移位量 0～31 需 5 位。（2）ALUBsrc=0；F=1FDB 9753H，OF=1，CF=1；无符号数看 CF。（3）移位只用 IR[24:20] 中的 shamt 低 5 位，扩展方式不影响结果。（4）Ext=1，ALUctr=000。（5）IR[6:0]=0000011、IR[14:12]=010 与 lw 编码一致；地址 FFFF 9CD4H。",
    "explanation": "根据字段宽度可得寄存器个数；add 的第二操作数来自寄存器 B；用 32 位加法判断溢出与进位；分析 slli 与 lw 时注意扩展器输入是 IR[31:20]，以及 imm 为补码偏移。",
    "steps": [
     "（1）rs1、rs2、rd 字段均为 5 位，最多 $2^5=32$ 个通用寄存器。字长 32 位，对 32 位数移位的有效位数为 0～31，用 $\\log_2 32=5$ 位表示即可，故 shamt 占 5 位。",
     "（2）add 的两个操作数都来自寄存器，ALU 的 B 端选 B，ALUBsrc=0。$8765\\,4321H+9876\\,5432H=1\\,1FDB\\,9753H$，F=1FDB 9753H，最高位有进位 CF=1；两个负数相加得正数，OF=1。无符号整数加法用 CF 判断溢出。",
     "（3）slli 时扩展器输入 IR[31:20]，其低 5 位就是 shamt，ALU 逻辑左移只使用低 5 位作为移位量；IR[31:25]=0000000 以及扩展出的高位不参与移位，所以零扩展或符号扩展结果相同，Ext 取 0 或 1 均可。",
     "（4）lw 的 imm 是补码偏移，需符号扩展，Ext=1；地址 = R[rs1]+imm 做加法，ALUctr=000。",
     "（5）A040 A103H = 1010 0000 0100｜0000 1｜010｜0001 0｜000 0011B。IR[6:0]=0000011、IR[14:12]=010 只与 lw 的编码相符，故一定是 lw。rs1=00001（r1），imm=A04H，符号扩展为 FFFF FA04H（即 −5FCH）。地址 = FFFF A2D0H + FFFF FA04H = FFFF 9CD4H。"
    ],
    "keyPoints": [
     "RISC-V 风格指令格式",
     "OF/CF 标志",
     "扩展器",
     "lw 地址计算"
    ],
    "difficulty": "中等",
    "tags": [
     "2024真题",
     "408",
     "计算机组成原理"
    ],
    "hasFigure": true
   },
   {
    "id": "408-2024-44",
    "paperQuestionNumber": 44,
    "score": 10,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "指令系统·机器级代码",
    "type": "analysis",
    "question": "（本题10分）对于题43中的计算机 M，C 语言程序 P 包含语句“sum+=a[i];”，在 M 中对应的指令序列 S 如下。\n\n```asm\nslli r4, r2, 2     // R[r4]←R[r2]<<2\nadd  r4, r3, r4    // R[r4]←R[r3]+R[r4]\nlw   r5, 0(r4)     // R[r5]←M[R[r4]+0]\nadd  r1, r1, r5    // R[r1]←R[r1]+R[r5]\n```\n\n已知变量 $i$、$\\mathit{sum}$ 和数组 $a$ 都为 int 型，通用寄存器 r1～r5 的编号为01H～05H。\n\n请回答下列问题。\n\n（1）根据指令序列 S 中每条指令的功能，写出存放数组 $a$ 的首地址、变量 $i$ 和 $\\mathit{sum}$ 的通用寄存器编号。（3分）\n（2）已知 M 为小端方式计算机，采用页式存储管理方式，页大小为4 KB。若执行到指令序列 S 中第1条指令时，$i=5$ 且 r1 和 r3 的内容分别为0000 1332H和0013 DFF0H，从地址0013 DFF0H开始的存储单元内容如题44图所示，则执行“sum+=a[i];”语句后，$a[i]$ 的地址、$a[i]$ 和 $\\mathit{sum}$ 的机器数分别是什么（用十六进制表示）？$a[i]$ 所在页的页号是多少？此次执行中，数组 $a$ 至少存放在几页中？（5分）\n\n| 地址 | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |\n|---|---|---|---|---|---|---|---|---|\n| 0013 DFF0 | FF | FF | FF | 7C | 70 | FE | FF | FF |\n| 0013 DFF8 | 00 | 00 | 00 | 0C | 3C | 02 | 01 | FF |\n| 0013 E000 | F0 | F1 | 00 | 00 | DC | EC | FF | FF |\n| 0013 E008 | FF | FF | 01 | 02 | 00 | 00 | 01 | 02 |\n\n题44图\n\n（3）指令“slli r4, r2, 2”的机器码是什么（用十六进制表示）？若数组 $a$ 改为 short 类型，则指令序列 S 中 slli 指令的汇编形式应是什么？（2分）",
    "correctAnswer": "（1）a 首地址在 r3（03H），i 在 r2（02H），sum 在 r1（01H）。（2）a[i] 地址 0013 E004H，a[i]=FFFF ECDCH，sum=0000 000EH；页号 0013EH；a 至少占 2 页。（3）0021 2213H；slli r4, r2, 1。",
    "explanation": "slli 把 i 左移 2 位得到字节偏移 4i，与 r3 相加得 &a[i]，lw 取出 a[i]，最后加到 r1。小端方式下低地址存低字节。页大小 4 KB，页号为地址右移 12 位。",
    "steps": [
     "（1）slli r4,r2,2 计算 4×i，故 i 在 r2；add r4,r3,r4 得到 a 的首地址 + 4i，故 a 的首地址在 r3；add r1,r1,r5 累加 a[i]，故 sum 在 r1。",
     "（2）&a[i] = 0013 DFF0H + 5×4 = 0013 E004H。从 0013 E004H 起 4 个字节为 DC、EC、FF、FF，小端方式下 a[i]=FFFF ECDCH（即 −4900）。sum=0000 1332H（4914）+ FFFF ECDCH = 0000 000EH（14）。",
     "页号 = 0013 E004H >> 12 = 0013EH。a[0] 地址 0013 DFF0H 位于页 0013DH，a[5] 位于页 0013EH，所以数组 a 至少分布在 2 页中。",
     "（3）slli r4, r2, 2：IR[31:25]=0000000，shamt=00010，rs1=00010，IR[14:12]=010，rd=00100，IR[6:0]=0010011，拼接为 0000 0000 0010 0001 0010 0010 0001 0011B = 0021 2213H。short 型元素占 2 字节，偏移为 2i，应改为 slli r4, r2, 1。"
    ],
    "keyPoints": [
     "数组访问的机器级表示",
     "小端方式",
     "页号计算",
     "指令编码"
    ],
    "difficulty": "中等",
    "tags": [
     "2024真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2024-45",
    "paperQuestionNumber": 45,
    "score": 7,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "内存管理·页式虚拟存储",
    "type": "analysis",
    "question": "（本题7分）某计算机按字节编址，采用页式虚拟存储管理方式，虚拟地址和物理地址的长度均为32位，页表项的大小为4字节，页大小为4 MB，虚拟地址结构如下。\n\n| 页号（10位） | 页内偏移量（22位） |\n|---|---|\n\n进程 P 的页表起始虚拟地址为 B8C0 0000H，被装载到从物理地址6540 0000H开始的连续主存空间中。\n\n请回答下列问题，要求答案用十六进制表示。\n\n（1）若 CPU 在执行进程 P 的过程中，访问虚拟地址1234 5678H时发生了缺页异常，经过缺页异常处理和 MMU 地址转换后得到的物理地址是 BAB4 5678H，在此次缺页异常处理过程中，需要为所缺页分配页框并更新相应的页表项，则该页表项的虚拟地址和物理地址分别是什么？该页表项中的页框号更新后的值是什么？（3分）\n（2）进程 P 的页表所在页的页号是什么？该页对应的页表项的虚拟地址是什么？该页表项中的页框号是什么？（4分）",
    "correctAnswer": "（1）页表项虚拟地址 B8C0 0120H，物理地址 6540 0120H，页框号 2EAH。（2）页表所在页页号 2E3H，对应页表项虚拟地址 B8C0 0B8CH，其中页框号 195H。",
    "explanation": "页大小 4 MB，页内偏移 22 位，页号为高 10 位。页表项地址 = 页表起始地址 + 页号×4；页框号为物理地址右移 22 位。页表本身也位于进程虚拟地址空间中，它所在页的页表项同样在这张页表里。",
    "steps": [
     "（1）1234 5678H 的页号 = 1234 5678H >> 22 = 048H。页表项虚拟地址 = B8C0 0000H + 48H×4 = B8C0 0120H；页表连续装入从 6540 0000H 开始的主存，所以其物理地址 = 6540 0000H + 120H = 6540 0120H。",
     "缺页处理后物理地址为 BAB4 5678H，页框号 = BAB4 5678H >> 22 = 2EAH，即更新后该页表项中的页框号为 2EAH。",
     "（2）页表起始虚拟地址 B8C0 0000H 的页号 = B8C0 0000H >> 22 = 2E3H（页表只有 $2^{10}\\times 4\\text{B}=4\\text{KB}$，在一页之内）。",
     "该页对应页表项的虚拟地址 = B8C0 0000H + 2E3H×4 = B8C0 0000H + B8CH = B8C0 0B8CH；该页装在物理地址 6540 0000H 处，页框号 = 6540 0000H >> 22 = 195H。"
    ],
    "keyPoints": [
     "页表项地址计算",
     "缺页处理",
     "页表自身所在页"
    ],
    "difficulty": "中等",
    "tags": [
     "2024真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2024-46",
    "paperQuestionNumber": 46,
    "score": 8,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "进程管理·同步与互斥",
    "type": "analysis",
    "question": "（本题8分）计算机系统中的进程之间往往需要相互协作以完成一个任务。在某网络系统中，缓冲区 B 用于存放一个数据分组，对 B 的操作有 C1、C2 和 C3。C1 将一个数据分组写入 B 中，C2 从 B 中读出一个数据分组，C3 对 B 中的数据分组进行修改。要求 B 为空时才能执行 C1，B 非空时才能执行 C2 和 C3。\n\n请回答下列问题。\n\n（1）假设进程 P1 和 P2 均需要执行 C1，实现 C1 的代码是否为临界区？为什么？（2分）\n（2）假设 B 初始为空，进程 P1 执行 C1 一次，进程 P2 执行 C2 一次。请定义尽可能少的信号量，并用 wait()、signal() 操作描述进程 P1 和 P2 之间的同步或互斥关系，说明所用信号量的作用及其初值。（3分）\n（3）假设 B 初始不为空，进程 P1 和 P2 各执行 C3 一次。请定义尽可能少的信号量，并用 wait()、signal() 操作描述进程 P1 和 P2 之间的同步或互斥关系，说明所用信号量的作用及其初值。（3分）",
    "correctAnswer": "（1）是临界区，C1 写共享缓冲区 B，P1、P2 须互斥执行。（2）设 S=0：P1 执行 C1 后 signal(S)；P2 先 wait(S) 再执行 C2。（3）设 mutex=1：P1、P2 都在 wait(mutex) 与 signal(mutex) 之间执行 C3。",
    "explanation": "访问共享资源的代码段就是临界区。(2) 中 B 初始为空、P1 只写一次、P2 只读一次，只需保证“先写后读”的前后次序，一个同步信号量即可；(3) 中 B 非空、两个进程都修改 B，只需互斥。",
    "steps": [
     "（1）C1 向共享缓冲区 B 写入数据并改变其状态，两个进程同时执行会相互覆盖或破坏“B 为空才能写”的条件，因此实现 C1 的代码是临界区，必须互斥执行。",
     "（2）semaphore S = 0;  // 表示 B 中是否已写入数据，用于 P1→P2 的同步\n```c\nP1: { C1; signal(S); }\nP2: { wait(S); C2; }\n```\n由于各只执行一次，P1 写完 B 前 P2 一定阻塞，无需另设互斥信号量。",
     "（3）semaphore mutex = 1;  // 实现对 B 修改（C3）的互斥\n```c\nP1: { wait(mutex); C3; signal(mutex); }\nP2: { wait(mutex); C3; signal(mutex); }\n```\nB 初始非空且 C3 不改变 B 的空/满状态，两个进程只需互斥修改。"
    ],
    "keyPoints": [
     "临界区",
     "信号量同步",
     "信号量互斥"
    ],
    "difficulty": "中等",
    "tags": [
     "2024真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2024-47",
    "paperQuestionNumber": 47,
    "score": 9,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "网络层·路由协议",
    "type": "analysis",
    "question": "（本题9分）网络空间是继陆海空天之后的“第五疆域”，网络技术是网络疆域建设与治理的基础。路由算法与协议是网络核心技术之一，对其准确认知、合理选择与应用，对于网络建设十分重要。假设现有互联网中的4个自治系统互连拓扑示意图如题47图所示。其中，AS1 运行内部网关协议 RIP；AS3 规模较小，自治系统内任意两个主机间通信，经过路由器数量不超过15个；AS4 规模较大，自治系统内任意两个主机间通信，经过路由器数量可能超过20个。\n\n【图】题47图：AS1 内有路由器 R11～R16，链路为 R11–R12、R12–R13、R11–R14、R14–R15、R15–R16、R13–R16、R13–R15；网络 210.2.3.0/24 连接在 R14 上，网络 210.2.4.0/24 连接在 R16 上。R11 与 AS2 的 R22 相连，R12 与 AS3 的 R33 相连，R13 与 AS4 的 R44 相连；AS2、AS3、AS4 均可通往网络 136.5.16.0/20。\n\n请回答下列问题。\n\n（1）若仅有 RIP 和 OSPF 内部网关协议供选择，则 AS4 应该选择哪个协议？（1分）\n（2）若 AS3 中的某主机向本自治系统内另一主机发送1个 IP 分组，为确保该 IP 分组能够被正常接收，则 IP 分组的初始 TTL 值应该至少设置为多少？（1分）\n（3）假设 AS1 中的路由器同一时刻启动，启动后立即构建并交换初始距离向量，之后每隔30 s交换一次最新的距离向量，则从交换初始距离向量时刻算起，R11～R16 路由器均获得到达网络210.2.3.0/24的正确路由，至少需要多长时间？均获得到达网络210.2.4.0/24的正确路由，至少需要多长时间？（2分）\n（4）R44 向 R13 通告到达网络136.5.16.0/20路由时，由 BGP 协议哪类会话完成？通过哪个 BGP 报文通告？R13 通过 BGP 协议的哪类会话将该网络可达性信息通告给 R14 和 R15？（3分）\n（5）若 R14 和 R15 均收到分别由 R11、R12、R13 通告的到达网络136.5.16.0/20的可达性信息如下。\n\n目的网络：136.5.16.0/20，AS 路径：AS2 AS8 AS19，下一跳：R11\n目的网络：136.5.16.0/20，AS 路径：AS3 AS7 AS11 AS19，下一跳：R12\n目的网络：136.5.16.0/20，AS 路径：AS4 AS10 AS19，下一跳：R13\n\n  则在无策略约束情况下，R14 和 R15 更新路由表后，各自路由表中到达网络136.5.16.0/20路由的下一跳分别是什么（用路由器名称表示）？（2分）",
    "correctAnswer": "（1）OSPF。（2）16。（3）210.2.3.0/24：至少 30 s；210.2.4.0/24：至少 60 s。（4）eBGP 会话，用 UPDATE 报文；R13 通过 iBGP 通告给 R14、R15。（5）R14 的下一跳为 R11，R15 的下一跳为 R13。",
    "explanation": "RIP 最大跳数 15，不适合大规模 AS；TTL 每经一个路由器减 1。距离向量交换中，每交换一次信息向外扩散一跳，所需交换轮数取决于离目的网络最远的路由器跳数。BGP 中跨 AS 的对等体用 eBGP，同一 AS 内用 iBGP；无策略时优先 AS 路径短的，路径同长时选 IGP 距离近的出口（热土豆）。",
    "steps": [
     "（1）AS4 中主机间可能经过超过 20 个路由器，超过 RIP 最大 15 跳的限制，应选 OSPF。",
     "（2）最多经过 15 个路由器，每经一个路由器 TTL 减 1，到达时 TTL 仍需至少为 1，故初始 TTL 至少为 $15+1=16$。",
     "（3）210.2.3.0/24 接在 R14 上：R11、R15 距 R14 1 跳，R12、R13、R16 距 2 跳。0 时刻交换初始向量后相邻的 R11、R15 获得路由，30 s 第二次交换后其余路由器获得，至少 30 s。",
     "210.2.4.0/24 接在 R16 上：R13、R15 为 1 跳，R12、R14 为 2 跳，R11 为 3 跳（R11–R12–R13–R16 或 R11–R14–R15–R16）。需三轮交换，即 0 s、30 s、60 s，至少 60 s。",
     "（4）R44 与 R13 属于不同 AS，通过 eBGP 会话、用 UPDATE 报文通告；R13 把学到的可达性信息通过 iBGP 会话通告给同一 AS 内的 R14 和 R15。",
     "（5）三条路由中经 R11（AS2 AS8 AS19）和经 R13（AS4 AS10 AS19）的 AS 路径都为 3，短于经 R12 的 4。两者并列时选 IGP 代价小的出口：R14 到 R11 为 1 跳、到 R13 为 2 跳，选 R11；R15 到 R13 为 1 跳、到 R11 为 2 跳，选 R13。"
    ],
    "keyPoints": [
     "RIP 与 OSPF",
     "TTL",
     "距离向量收敛",
     "eBGP/iBGP",
     "BGP 选路"
    ],
    "difficulty": "中等",
    "tags": [
     "2024真题",
     "408",
     "计算机网络"
    ],
    "hasFigure": true
   }
  ]
 },
 {
  "id": "paper-408-2023",
  "year": 2023,
  "domain": "cs_408",
  "category": "408",
  "paperType": "real",
  "badgeLabel": "2023 全国统考",
  "title": "2023 年全国硕士研究生招生考试 · 408 计算机学科专业基础真题",
  "subtitle": "全国统考 · 代码 408 · 满分 150 分 · 180 分钟",
  "totalScore": 150,
  "durationMinutes": 180,
  "description": "2023 年408全国统考真题整卷，共 47 题，含答案与逐题解析。",
  "isRecalled": false,
  "sources": [
   "https://github.com/DzmingLi/408-official-resources/blob/HEAD/历年真题+参考解答/2023/2023.typ",
   "https://github.com/DzmingLi/408-official-resources/blob/HEAD/历年真题+参考解答/2023/2023-答案.typ",
   "https://github.com/neville-studio/408-exam-paper/blob/HEAD/papers-rebuild/2023.pdf",
   "https://github.com/neville-studio/408-exam-paper/blob/HEAD/answers/2023-answer.pdf"
  ],
  "questions": [
   {
    "id": "408-2023-01",
    "paperQuestionNumber": 1,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "线性表·顺序表",
    "type": "choice",
    "question": "下列对顺序存储的有序表（长度为 $n$）实现给定操作的算法中，平均时间复杂度为 $O(1)$ 的是",
    "options": [
     "A. 查找包含指定值元素的算法",
     "B. 插入包含指定值元素的算法",
     "C. 删除第 $i(1\\le i\\le n)$ 个元素的算法",
     "D. 获取第 $i(1\\le i\\le n)$ 个元素的算法"
    ],
    "correctAnswer": "D",
    "explanation": "顺序表元素连续存放，第 $i$ 个元素地址为 $LOC(a_1)+(i-1)L$，可直接计算得到，获取第 $i$ 个元素是 $O(1)$。有序表查找用折半也要 $O(\\log n)$；插入、删除需移动元素，平均 $O(n)$。选 D。",
    "keyPoints": [
     "顺序表随机存取"
    ],
    "difficulty": "简单",
    "tags": [
     "2023真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2023-02",
    "paperQuestionNumber": 2,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "线性表·双向链表",
    "type": "choice",
    "question": "现有非空双向链表 $L$，其结点结构为：【prev | data | next】，prev 是指向直接前驱结点的指针，next 是指向直接后继结点的指针。若要在 $L$ 中指针 p 所指向的结点（非尾结点）之后插入指针 s 指向的新结点，则在执行了语句序列“`s->next=p->next; p->next=s;`”后，下列语句序列中还需要执行的是",
    "options": [
     "A. `s->next->prev=p; s->prev=p;`",
     "B. `p->next->prev=s; s->prev=p;`",
     "C. `s->prev=s->next->prev; s->next->prev=s;`",
     "D. `p->next->prev=s->prev; s->next->prev=p;`"
    ],
    "correctAnswer": "C",
    "explanation": "执行前两句后，s->next 指向原后继 q，p->next 已改为 s，但 q->prev 仍指向 p，s->prev 尚未赋值。C 先用 s->next->prev（即 p）给 s->prev 赋值，再把 q->prev 改为 s，完成插入。A 把 q->prev 设回 p，错误；B 中 p->next 已是 s，p->next->prev=s 使 s 的前驱指向自己；D 同样错误。",
    "keyPoints": [
     "双链表插入"
    ],
    "difficulty": "简单",
    "tags": [
     "2023真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2023-03",
    "paperQuestionNumber": 3,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "数组·稀疏矩阵",
    "type": "choice",
    "question": "若采用三元组表存储结构存储稀疏矩阵 $M$，则除三元组表外，下列数据中还需要保存的是\n\nⅠ．$M$ 的行数\nⅡ．$M$ 中包含非零元素的行数\nⅢ．$M$ 的列数\nⅣ．$M$ 中包含非零元素的列数",
    "options": [
     "A. Ⅰ、Ⅲ",
     "B. Ⅰ、Ⅳ",
     "C. Ⅱ、Ⅳ",
     "D. Ⅰ、Ⅱ、Ⅲ、Ⅳ"
    ],
    "correctAnswer": "A",
    "explanation": "三元组表只记录非零元素的行号、列号和值，无法反映矩阵末尾全零的行或列，所以还必须保存矩阵的行数和列数（Ⅰ、Ⅲ）。含非零元素的行数、列数可由三元组表统计得到，不需要单独保存。选 A。",
    "keyPoints": [
     "三元组表"
    ],
    "difficulty": "简单",
    "tags": [
     "2023真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2023-04",
    "paperQuestionNumber": 4,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "树·哈夫曼编码",
    "type": "choice",
    "question": "在由6个字符组成的字符集 $S$ 中，各字符出现的频次分别为3，4，5，6，8，10，为 $S$ 构造的哈夫曼编码的加权平均长度为",
    "options": [
     "A. 2.4",
     "B. 2.5",
     "C. 2.67",
     "D. 2.75"
    ],
    "correctAnswer": "B",
    "explanation": "依次合并：3+4=7，5+6=11，7+8=15，10+11=21，15+21=36。加权路径长度为 7+11+15+21+36=90，频次总和为 36，加权平均长度为 90/36=2.5。（各字符码长：3、4、5、6 为 3 位，8、10 为 2 位。）选 B。",
    "keyPoints": [
     "哈夫曼树构造",
     "加权平均码长"
    ],
    "difficulty": "简单",
    "tags": [
     "2023真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2023-05",
    "paperQuestionNumber": 5,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "树·二叉树的遍历",
    "type": "choice",
    "question": "已知一棵二叉树的树形如下图所示，若其后序遍历序列为 f，d，b，e，c，a，则其先（前）序遍历序列是\n【图】二叉树树形（结点未标字母）：根结点有左、右两个孩子；根的左孩子又有左、右两个孩子；根的左孩子的左孩子只有一个右孩子；其余结点均为叶结点。共 6 个结点。",
    "options": [
     "A. a，e，d，f，b，c",
     "B. a，c，e，b，d，f",
     "C. c，a，b，e，f，d",
     "D. d，f，e，b，a，c"
    ],
    "correctAnswer": "A",
    "explanation": "按树形写出后序访问顺序：根左孩子的左孩子的右孩子 → 根左孩子的左孩子 → 根左孩子的右孩子 → 根的左孩子 → 根的右孩子 → 根，依次对应 f,d,b,e,c,a。于是根为 a，根的左孩子为 e，e 的左孩子为 d，d 的右孩子为 f，e 的右孩子为 b，根的右孩子为 c。先序序列为 a,e,d,f,b,c，选 A。",
    "keyPoints": [
     "由树形和后序序列确定结点",
     "先序遍历"
    ],
    "difficulty": "中等",
    "tags": [
     "2023真题",
     "408",
     "数据结构"
    ],
    "hasFigure": true
   },
   {
    "id": "408-2023-06",
    "paperQuestionNumber": 6,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "图·最短路径与最小生成树",
    "type": "choice",
    "question": "已知无向连通图 $G$ 中各边的权值均为1。下列算法中，一定能够求出图 $G$ 中从某顶点到其余各顶点最短路径的是\n\nⅠ．普里姆（Prim）算法\nⅡ．克鲁斯卡尔（Kruskal）算法\nⅢ．图的广度优先搜索算法",
    "options": [
     "A. 仅Ⅰ",
     "B. 仅Ⅲ",
     "C. Ⅰ、Ⅱ",
     "D. Ⅰ、Ⅱ、Ⅲ"
    ],
    "correctAnswer": "B",
    "explanation": "各边权都为 1 时，最短路径就是边数最少的路径，广度优先搜索按层访问，正好求出单源最短路径。Prim 和 Kruskal 求的是最小生成树，生成树中某两点间的路径不一定最短。选 B。",
    "keyPoints": [
     "BFS 求无权图最短路径",
     "最小生成树与最短路径的区别"
    ],
    "difficulty": "简单",
    "tags": [
     "2023真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2023-07",
    "paperQuestionNumber": 7,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "查找·B 树",
    "type": "choice",
    "question": "下列关于非空 B 树的叙述中，正确的是\n\nⅠ．插入操作可能增加树的高度\nⅡ．删除操作一定会导致叶结点的变化\nⅢ．查找某关键字总是要查找到叶结点\nⅣ．插入的新关键字最终位于叶结点中",
    "options": [
     "A. 仅Ⅰ",
     "B. Ⅰ、Ⅱ",
     "C. Ⅲ、Ⅳ",
     "D. Ⅰ、Ⅱ、Ⅳ"
    ],
    "correctAnswer": "B",
    "explanation": "插入导致根分裂时树高增加，Ⅰ 对。删除非叶结点关键字要用叶结点中的前驱或后继替代，删除叶结点关键字则直接改变叶结点，所以删除一定引起叶结点变化，Ⅱ 对。查找可能在非叶结点就成功，Ⅲ 错。新关键字先插入叶结点，但分裂时可能被提升到上层，Ⅳ 错。选 B。",
    "keyPoints": [
     "B 树插入与分裂",
     "B 树删除",
     "B 树查找"
    ],
    "difficulty": "中等",
    "tags": [
     "2023真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2023-08",
    "paperQuestionNumber": 8,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "查找·折半查找",
    "type": "choice",
    "question": "对含600个元素的有序顺序表进行折半查找，关键字间的比较次数最多是",
    "options": [
     "A. 9",
     "B. 10",
     "C. 30",
     "D. 300"
    ],
    "correctAnswer": "B",
    "explanation": "折半查找最多比较次数等于判定树高度 $\\lceil\\log_2(n+1)\\rceil=\\lceil\\log_2601\\rceil=10$。选 B。",
    "keyPoints": [
     "折半查找判定树高度"
    ],
    "difficulty": "简单",
    "tags": [
     "2023真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2023-09",
    "paperQuestionNumber": 9,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "查找·散列表",
    "type": "choice",
    "question": "现有长度为5、初始为空的散列表 HT，散列函数 $H(k)=(k+4) \\% 5$，用线性探查再散列法解决冲突。若将关键字序列2022，12，25依次插入 HT 中，然后删除关键字25，则 HT 中查找失败的平均查找长度为",
    "options": [
     "A. 1",
     "B. 1.6",
     "C. 1.8",
     "D. 2.2"
    ],
    "correctAnswer": "C",
    "explanation": "H(2022)=1；H(12)=1 冲突，放入 2；H(25)=4。开放定址法删除 25 时只能做删除标记，位置 4 不能当作空位。查找失败时从各散列地址出发比较到真正的空位为止：地址0 比较 1 次；地址1 比较 1、2、3，共 3 次；地址2 比较 2、3，共 2 次；地址3 1 次；地址4 经过删除标记再到 0，共 2 次。平均为 (1+3+2+1+2)/5=1.8，选 C。",
    "keyPoints": [
     "线性探测",
     "删除标记",
     "查找失败 ASL"
    ],
    "difficulty": "中等",
    "tags": [
     "2023真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2023-10",
    "paperQuestionNumber": 10,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "排序·排序算法稳定性",
    "type": "choice",
    "question": "下列排序算法中，不稳定的是\n\nⅠ．希尔排序\nⅡ．归并排序\nⅢ．快速排序\nⅣ．堆排序\nⅤ．基数排序",
    "options": [
     "A. Ⅰ、Ⅱ",
     "B. Ⅱ、Ⅴ",
     "C. Ⅰ、Ⅲ、Ⅳ",
     "D. Ⅲ、Ⅳ、Ⅴ"
    ],
    "correctAnswer": "C",
    "explanation": "希尔排序分组插入、快速排序划分交换、堆排序调整堆，都会改变相等关键字的相对次序，是不稳定的；归并排序和基数排序稳定。选 C。",
    "keyPoints": [
     "稳定排序与不稳定排序"
    ],
    "difficulty": "简单",
    "tags": [
     "2023真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2023-11",
    "paperQuestionNumber": 11,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "排序·快速排序",
    "type": "choice",
    "question": "使用快速排序算法对数据进行升序排序，若经过一次划分后得到的数据序列是68，11，70，23，80，77，48，81，93，88，则该次划分的枢轴是",
    "options": [
     "A. 11",
     "B. 70",
     "C. 80",
     "D. 81"
    ],
    "correctAnswer": "D",
    "explanation": "一次划分后枢轴左边都不大于它、右边都不小于它。检查各候选：81 左侧 68,11,70,23,80,77,48 都小于 81，右侧 93,88 都大于 81，符合。11 左侧有 68；70 右侧有 23；80 右侧有 77、48，都不符合。选 D。",
    "keyPoints": [
     "一次划分的特征"
    ],
    "difficulty": "简单",
    "tags": [
     "2023真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2023-12",
    "paperQuestionNumber": 12,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "计算机系统概述·性能指标",
    "type": "choice",
    "question": "若机器 M 的主频为1.5 GHz，在 M 上执行程序 P 的指令条数为 $5 \\times 10^5$，P 的平均 CPI 为1.2，则 P 在 M 上的指令执行速度和用户 CPU 时间分别为",
    "options": [
     "A. 0.8 GIPS，0.4 ms",
     "B. 0.8 GIPS，0.4 μs",
     "C. 1.25 GIPS，0.4 ms",
     "D. 1.25 GIPS，0.4 μs"
    ],
    "correctAnswer": "C",
    "explanation": "指令执行速度 = 主频/CPI = 1.5 GHz/1.2 = 1.25 GIPS。用户 CPU 时间 = $5\\times10^5\\times1.2/(1.5\\times10^9)$ s = $4\\times10^{-4}$ s = 0.4 ms。选 C。",
    "keyPoints": [
     "MIPS 计算",
     "CPU 时间"
    ],
    "difficulty": "简单",
    "tags": [
     "2023真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2023-13",
    "paperQuestionNumber": 13,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "数据的表示·补码",
    "type": "choice",
    "question": "若 short 型变量 $x=-8190$，则 $x$ 的机器数是",
    "options": [
     "A. E002H",
     "B. E001H",
     "C. 9FFFH",
     "D. 9FFEH"
    ],
    "correctAnswer": "A",
    "explanation": "8190=1FFEH。−8190 的补码 = $2^{16}-8190$ = 10000H−1FFEH = E002H（也可对 1FFEH 取反加 1：E001H+1=E002H）。选 A。",
    "keyPoints": [
     "16 位补码表示"
    ],
    "difficulty": "简单",
    "tags": [
     "2023真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2023-14",
    "paperQuestionNumber": 14,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "数据的表示·IEEE 754 浮点数",
    "type": "choice",
    "question": "已知 float 型变量用 IEEE 754 单精度浮点数格式表示。若 float 型变量 $x$ 的机器数为8020 0000H，则 $x$ 的值是",
    "options": [
     "A. $-2^{-128}$",
     "B. $-1.01 \\times 2^{-127}$",
     "C. $-1.01 \\times 2^{-126}$",
     "D. 非数（NaN）"
    ],
    "correctAnswer": "A",
    "explanation": "8020 0000H = 1 00000000 0100…0B：符号为负，阶码全 0，尾数非零，是非规格化数，其值为 $-0.f\\times2^{-126}$。尾数 0.01B，故 $x=-0.01\\text{B}\\times2^{-126}=-2^{-2}\\times2^{-126}=-2^{-128}$。选 A。",
    "keyPoints": [
     "非规格化数"
    ],
    "difficulty": "中等",
    "tags": [
     "2023真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2023-15",
    "paperQuestionNumber": 15,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "存储器·主存地址空间分配",
    "type": "choice",
    "question": "某计算机的 CPU 有30根地址线，按字节编址，CPU 和主存芯片连接时，要求主存芯片占满所有可能的存储地址空间，并且 RAM 区和 ROM 区所分配的空间大小比是3∶1。若 RAM 在连续低地址区，ROM 在连续高地址区，则 ROM 的地址范围是",
    "options": [
     "A. 0000 0000H～0FFF FFFFH",
     "B. 1000 0000H～2FFF FFFFH",
     "C. 3000 0000H～3FFF FFFFH",
     "D. 4000 0000H～4FFF FFFFH"
    ],
    "correctAnswer": "C",
    "explanation": "30 根地址线、按字节编址，地址空间 $2^{30}$ B = 1 GB，地址 0000 0000H～3FFF FFFFH。RAM:ROM=3:1，ROM 占 1/4 即 256 MB=1000 0000H，位于高端，地址范围为 3000 0000H～3FFF FFFFH。选 C。",
    "keyPoints": [
     "地址范围计算"
    ],
    "difficulty": "简单",
    "tags": [
     "2023真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2023-16",
    "paperQuestionNumber": 16,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "运算方法与运算器·标志位",
    "type": "choice",
    "question": "已知 $x,y$ 为 int 类型，当 $x=100,y=200$ 时，执行“$x$ 减 $y$”指令得到的溢出标志 OF 和借位标志 CF 分别为0、1，那么，当 $x=10,y=-20$ 时，执行该指令得到的 OF 和 CF 分别为",
    "options": [
     "A. OF=0，CF=0",
     "B. OF=0，CF=1",
     "C. OF=1，CF=0",
     "D. OF=1，CF=1"
    ],
    "correctAnswer": "B",
    "explanation": "OF 按带符号数判断：10−(−20)=30，在 int 范围内，OF=0。CF 按无符号数判断借位：−20 作无符号数为 $2^{32}-20$，远大于 10，相减必然借位，CF=1（与 100−200 时 CF=1 的约定一致）。选 B。",
    "keyPoints": [
     "OF 与 CF 的判定",
     "减法借位"
    ],
    "difficulty": "中等",
    "tags": [
     "2023真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2023-17",
    "paperQuestionNumber": 17,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "指令系统·寻址方式",
    "type": "choice",
    "question": "某运算类指令中有一个地址码为通用寄存器编号，对应通用寄存器中存放的是操作数或操作数的地址，CPU 区分两者的依据是",
    "options": [
     "A. 操作数的寻址方式",
     "B. 操作数的编码方式",
     "C. 通用寄存器的编号",
     "D. 通用寄存器的内容"
    ],
    "correctAnswer": "A",
    "explanation": "同一个寄存器编号，若采用寄存器直接寻址，寄存器中是操作数；若采用寄存器间接寻址，寄存器中是操作数的地址。CPU 依据指令中给出的寻址方式区分二者。选 A。",
    "keyPoints": [
     "寄存器直接寻址与寄存器间接寻址"
    ],
    "difficulty": "简单",
    "tags": [
     "2023真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2023-18",
    "paperQuestionNumber": 18,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "中央处理器·数据通路",
    "type": "choice",
    "question": "数据通路由组合逻辑元件（操作元件）和时序逻辑元件（状态元件）组成。下列给出的元件中，属于操作元件的是\n\nⅠ．算术逻辑部件（ALU）\nⅡ．程序计数器（PC）\nⅢ．通用寄存器组（GPRs）\nⅣ．多路选择器（MUX）",
    "options": [
     "A. 仅Ⅰ、Ⅱ",
     "B. 仅Ⅰ、Ⅳ",
     "C. 仅Ⅱ、Ⅲ",
     "D. Ⅰ、Ⅱ、Ⅳ"
    ],
    "correctAnswer": "B",
    "explanation": "组合逻辑元件的输出只取决于当前输入，ALU 和多路选择器属于这一类；PC 和通用寄存器组能保存状态，是时序逻辑（状态）元件。选 B。",
    "keyPoints": [
     "操作元件与状态元件"
    ],
    "difficulty": "简单",
    "tags": [
     "2023真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2023-19",
    "paperQuestionNumber": 19,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "中央处理器·指令流水线",
    "type": "choice",
    "question": "在采用“取指、译码/取数、执行、访存、写回”5段流水线的 RISC 处理器中，执行如下指令序列（第一列为指令序号），其中 s0、s1、s2、s3 和 t2 表示寄存器编号。\n\n```\nI1    add s2, s1, s0     // R[s2]←R[s1]+R[s0]\nI2    load s3, 0(s2)     // R[s3]←M[R[s2]+0]\nI3    beq t2, s3, L1     // if R[t2]=R[s3] jump to L1\nI4    addi t2, t2, 20    // R[t2]←R[t2]+20\nI5  L1: …\n```\n\n若采用转发（旁路）技术处理数据冒险，采用硬件阻塞方式处理控制冒险，则在指令 I1～I4 执行过程中，发生流水线阻塞的指令有",
    "options": [
     "A. 仅 I3",
     "B. I2、I4",
     "C. I3、I4",
     "D. I2、I3、I4"
    ],
    "correctAnswer": "C",
    "explanation": "I1→I2 的 s2 相关可通过把 I1 的 ALU 结果转发给 I2 消除，I2 不阻塞。I2 是 load，s3 要到访存阶段末才得到，I3 紧接着就要用 s3，即使转发也必须阻塞一个周期。I3 是条件转移，采用硬件阻塞处理控制冒险时，其后的 I4 要等转移结果确定后才能执行，也会阻塞。选 C。",
    "keyPoints": [
     "load-use 数据冒险",
     "控制冒险阻塞"
    ],
    "difficulty": "中等",
    "tags": [
     "2023真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2023-20",
    "paperQuestionNumber": 20,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "总线·总线传输时间",
    "type": "choice",
    "question": "某存储器总线宽度为64 b，总线时钟频率为1 GHz，在总线上传输一个数据或地址需要一个时钟周期，不支持突发传送方式。若通过该总线连接 CPU 和主存，主存每次准备一个64 b数据需要6 ns，主存块大小为32 B，则读取一个主存块需要的时间是",
    "options": [
     "A. 8 ns",
     "B. 11 ns",
     "C. 26 ns",
     "D. 32 ns"
    ],
    "correctAnswer": "D",
    "explanation": "总线时钟 1 GHz，周期 1 ns。不支持突发传送，每读 64 位都要：送地址 1 ns + 主存准备 6 ns + 传数据 1 ns = 8 ns。32 B 主存块需 4 次，共 32 ns。选 D。",
    "keyPoints": [
     "总线事务时间",
     "非突发传送"
    ],
    "difficulty": "中等",
    "tags": [
     "2023真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2023-21",
    "paperQuestionNumber": 21,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "输入输出系统·中断与异常",
    "type": "choice",
    "question": "下列关于硬件和异常/中断关系的叙述中，错误的是",
    "options": [
     "A. CPU 在执行一条指令过程中检测异常事件",
     "B. CPU 在执行完一条指令时检测中断请求信号",
     "C. 开中断时 CPU 检测到中断请求后就进行中断响应",
     "D. 外部设备通过中断控制器向 CPU 发中断结束信号"
    ],
    "correctAnswer": "D",
    "explanation": "异常在指令执行过程中检测，中断请求在一条指令执行完时检测，开中断且检测到请求时进行中断响应，A、B、C 正确。中断结束信号（EOI）是 CPU 在中断服务程序结束时向中断控制器发出的，不是外设经中断控制器发给 CPU，D 错误。",
    "keyPoints": [
     "异常与中断的检测时机",
     "中断结束命令"
    ],
    "difficulty": "中等",
    "tags": [
     "2023真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2023-22",
    "paperQuestionNumber": 22,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "输入输出系统·I/O 方式",
    "type": "choice",
    "question": "下列关于 I/O 控制方式的叙述中，错误的是",
    "options": [
     "A. 查询方式下，通过 CPU 执行查询程序进行 I/O 操作",
     "B. 中断方式下，通过 CPU 执行中断服务程序进行 I/O 操作",
     "C. DMA 方式下，通过 CPU 执行 DMA 传送程序进行 I/O 操作",
     "D. 对于 SSD、网络适配器等高速设备，采用 DMA 方式输入/输出"
    ],
    "correctAnswer": "C",
    "explanation": "DMA 方式下数据传送由 DMA 控制器直接控制在外设与主存之间完成，不需要 CPU 执行程序搬运数据，CPU 只在传送前初始化、传送结束后进行中断处理。C 错误。",
    "keyPoints": [
     "DMA 方式特点"
    ],
    "difficulty": "简单",
    "tags": [
     "2023真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2023-23",
    "paperQuestionNumber": 23,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "操作系统概述·操作系统结构",
    "type": "choice",
    "question": "与宏内核操作系统相比，下列特征中，微内核操作系统具有的是\n\nⅠ．较好的性能\nⅡ．较高的可靠性\nⅢ．较高的安全性\nⅣ．较强的可扩展性",
    "options": [
     "A. Ⅱ、Ⅳ",
     "B. Ⅰ、Ⅱ、Ⅲ",
     "C. Ⅰ、Ⅲ、Ⅳ",
     "D. Ⅱ、Ⅲ、Ⅳ"
    ],
    "correctAnswer": "D",
    "explanation": "微内核只保留最基本的功能，其他服务以用户态进程运行，因此可靠性、安全性和可扩展性较好；但服务之间要频繁通过消息传递和模式切换通信，性能较差。选 D。",
    "keyPoints": [
     "微内核的特点"
    ],
    "difficulty": "简单",
    "tags": [
     "2023真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2023-24",
    "paperQuestionNumber": 24,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "输入输出管理·中断向量表",
    "type": "choice",
    "question": "在操作系统内核中，中断向量表适合采用的数据结构是",
    "options": [
     "A. 数组",
     "B. 队列",
     "C. 单向链表",
     "D. 双向链表"
    ],
    "correctAnswer": "A",
    "explanation": "中断向量表按中断类型号顺序存放各中断服务程序入口地址，大小固定，用类型号直接计算下标即可随机访问，最适合用数组。选 A。",
    "keyPoints": [
     "中断向量表的组织"
    ],
    "difficulty": "简单",
    "tags": [
     "2023真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2023-25",
    "paperQuestionNumber": 25,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "内存管理·空闲空间管理（位图）",
    "type": "choice",
    "question": "某系统采用页式存储管理，用位图管理空闲页框。若页大小为4 KB，物理内存大小为16 GB，则位图所占空间的大小是",
    "options": [
     "A. 128 B",
     "B. 128 KB",
     "C. 512 KB",
     "D. 4 MB"
    ],
    "correctAnswer": "C",
    "explanation": "页框数 = 16 GB/4 KB = $2^{34}/2^{12}=2^{22}$，每个页框 1 位，位图大小为 $2^{22}$ 位 = $2^{19}$ B = 512 KB。选 C。",
    "keyPoints": [
     "位图大小计算"
    ],
    "difficulty": "简单",
    "tags": [
     "2023真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2023-26",
    "paperQuestionNumber": 26,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "操作系统概述·用户态与内核态切换",
    "type": "choice",
    "question": "下列操作完成时，导致 CPU 从内核态转为用户态的是",
    "options": [
     "A. 阻塞进程",
     "B. 执行 CPU 调度",
     "C. 唤醒进程",
     "D. 执行系统调用"
    ],
    "correctAnswer": "D",
    "explanation": "阻塞进程、执行 CPU 调度、唤醒进程都是内核内部的操作，完成后仍在内核态。系统调用执行完毕后要返回用户程序，CPU 由内核态转为用户态。选 D。",
    "keyPoints": [
     "系统调用返回"
    ],
    "difficulty": "简单",
    "tags": [
     "2023真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2023-27",
    "paperQuestionNumber": 27,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "进程管理·进程（线程）状态转换",
    "type": "choice",
    "question": "下列由当前线程引起的事件或执行的操作中，可能导致该线程由执行态变为就绪态的是",
    "options": [
     "A. 键盘输入",
     "B. 缺页异常",
     "C. 主动出让 CPU",
     "D. 执行信号量的 wait()操作"
    ],
    "correctAnswer": "C",
    "explanation": "主动出让 CPU（如 yield）后线程仍具备运行条件，只是暂时放弃处理机，由执行态转为就绪态。键盘输入、缺页异常、wait() 导致资源不足都会使线程等待某事件，转为阻塞态。选 C。",
    "keyPoints": [
     "运行态到就绪态"
    ],
    "difficulty": "简单",
    "tags": [
     "2023真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2023-28",
    "paperQuestionNumber": 28,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "内存管理·虚拟地址空间",
    "type": "choice",
    "question": "对于采用虚拟内存管理方式的系统，下列关于进程虚拟地址空间的叙述中，错误的是",
    "options": [
     "A. 每个进程都有自己独立的虚拟地址空间",
     "B. C 语言中 malloc()函数返回的是虚拟地址",
     "C. 进程对数据段和代码段可以有不同的访问权限",
     "D. 虚拟地址空间的大小由内存和硬盘的大小决定"
    ],
    "correctAnswer": "D",
    "explanation": "虚拟地址空间的大小由 CPU 地址位数（指令集体系结构）决定，例如 32 位地址对应 4 GB，与内存和硬盘大小无关，D 错误。每个进程有独立的虚拟地址空间，malloc 返回虚拟地址，代码段可设只读而数据段可读写。",
    "keyPoints": [
     "进程虚拟地址空间"
    ],
    "difficulty": "简单",
    "tags": [
     "2023真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2023-29",
    "paperQuestionNumber": 29,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "进程管理·抢占式优先级调度",
    "type": "choice",
    "question": "进程 P1、P2 和 P3 进入就绪队列的时刻、优先级（值越大优先权越高）及 CPU 执行时间如下表所示。\n| 进程名 | 进入就绪队列的时刻 | 优先级 | CPU 执行时间 |\n|---|---|---|---|\n| P1 | 0 ms | 1 | 60 ms |\n| P2 | 20 ms | 10 | 42 ms |\n| P3 | 30 ms | 100 | 13 ms |\n若系统采用基于优先权的抢占式 CPU 调度算法，从0 ms时刻开始进行调度，则 P1、P2 和 P3 的平均周转时间为",
    "options": [
     "A. 60 ms",
     "B. 61 ms",
     "C. 70 ms",
     "D. 71 ms"
    ],
    "correctAnswer": "B",
    "explanation": "0～20 ms 运行 P1（剩 40 ms）；20 ms P2 到达，优先级更高，抢占，运行到 30 ms（剩 32 ms）；30 ms P3 到达再抢占，运行 13 ms 于 43 ms 结束；P2 运行到 75 ms 结束；P1 运行到 115 ms 结束。周转时间：P1=115，P2=75−20=55，P3=43−30=13，平均 183/3=61 ms。选 B。",
    "keyPoints": [
     "抢占式优先级调度",
     "平均周转时间"
    ],
    "difficulty": "中等",
    "tags": [
     "2023真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2023-30",
    "paperQuestionNumber": 30,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "内存管理·页的共享",
    "type": "choice",
    "question": "进程 R 和 S 共享数据 data，若 data 在 R 和 S 中所在页的页号分别为 p1 和 p2，两个页所对应的页框号分别为 f1 和 f2，则下列叙述中，正确的是",
    "options": [
     "A. p1 和 p2 一定相等，f1 和 f2 一定相等",
     "B. p1 和 p2 一定相等，f1 和 f2 不一定相等",
     "C. p1 和 p2 不一定相等，f1 和 f2 一定相等",
     "D. p1 和 p2 不一定相等，f1 和 f2 不一定相等"
    ],
    "correctAnswer": "C",
    "explanation": "共享数据在物理内存中只有一份，所以对应的页框号一定相同；但它在两个进程虚拟地址空间中的位置可以不同，页号不一定相等。选 C。",
    "keyPoints": [
     "共享页",
     "逻辑地址与物理地址"
    ],
    "difficulty": "简单",
    "tags": [
     "2023真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2023-31",
    "paperQuestionNumber": 31,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "文件管理·文件的打开与关闭",
    "type": "choice",
    "question": "若文件 F 仅被进程 P 打开并访问，则当进程 P 关闭 F 时，下列操作中，文件系统需要完成的是",
    "options": [
     "A. 删除目录中文件 F 的目录项",
     "B. 释放 F 的索引节点所占的内存空间",
     "C. 释放 F 的索引节点所占的外存空间",
     "D. 将文件磁盘索引节点中的链接计数减1"
    ],
    "correctAnswer": "B",
    "explanation": "关闭文件时，若没有其他进程打开它，文件系统会释放内存中该文件的索引节点（活动 inode）占用的空间。删除目录项、释放外存索引节点、链接计数减 1 都属于删除（unlink）操作，与关闭无关。选 B。",
    "keyPoints": [
     "close 操作",
     "内存索引节点",
     "链接计数"
    ],
    "difficulty": "中等",
    "tags": [
     "2023真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2023-32",
    "paperQuestionNumber": 32,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "输入输出管理·设备分配",
    "type": "choice",
    "question": "下列因素中，设备分配需要考虑的是\n\nⅠ．设备的类型\nⅡ．设备的访问权限\nⅢ．设备的占用状态\nⅣ．逻辑设备与物理设备的映射关系",
    "options": [
     "A. Ⅰ、Ⅱ",
     "B. Ⅱ、Ⅲ",
     "C. Ⅲ、Ⅳ",
     "D. Ⅰ、Ⅱ、Ⅲ、Ⅳ"
    ],
    "correctAnswer": "D",
    "explanation": "设备分配要考虑设备的固有属性（独占、共享等类型）、进程对设备的访问权限、设备当前是否空闲，以及设备无关性带来的逻辑设备到物理设备的映射。四项都需考虑，选 D。",
    "keyPoints": [
     "设备分配考虑的因素"
    ],
    "difficulty": "简单",
    "tags": [
     "2023真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2023-33",
    "paperQuestionNumber": 33,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "体系结构·时延计算",
    "type": "choice",
    "question": "在下图所示的分组交换网络中，主机 H1 和 H2 通过路由器互连，2段链路的带宽均为100 Mb/s，时延带宽积（即单向传播时延×带宽）均为1000 b。若 H1 向 H2 发送1个大小为1 MB的文件，分组长度为1000 B，则从 H1 开始发送时刻起到 H2 收到文件全部数据时刻止，所需的时间至少是（注：$\\text{M}=10^6$）\n【图】主机 H1 —— 路由器 —— 主机 H2，两段链路串联。",
    "options": [
     "A. 80.02 ms",
     "B. 80.08 ms",
     "C. 80.09 ms",
     "D. 80.10 ms"
    ],
    "correctAnswer": "D",
    "explanation": "1 MB=$8\\times10^6$ b，分组 1000 B=8000 b，共 1000 个分组，每个分组发送时延 8000/100M=80 μs。单向传播时延 = 1000 b/100 Mb/s = 10 μs。H1 发完全部分组需 80 ms，最后一个分组还要经第一段传播 10 μs、在路由器发送 80 μs、第二段传播 10 μs。总时间 80 ms+0.1 ms=80.10 ms，选 D。",
    "keyPoints": [
     "发送时延",
     "传播时延",
     "存储转发"
    ],
    "difficulty": "中等",
    "tags": [
     "2023真题",
     "408",
     "计算机网络"
    ],
    "hasFigure": true
   },
   {
    "id": "408-2023-34",
    "paperQuestionNumber": 34,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "物理层·奈奎斯特定理与 QAM",
    "type": "choice",
    "question": "某无噪声理想信道带宽为4 MHz，采用 QAM 调制，若该信道的最大数据传输速率是48 Mb/s，则该信道采用的 QAM 调制方案是",
    "options": [
     "A. QAM-16",
     "B. QAM-32",
     "C. QAM-64",
     "D. QAM-128"
    ],
    "correctAnswer": "C",
    "explanation": "$C=2W\\log_2V$，$48=2\\times4\\times\\log_2V$，得 $\\log_2V=6$，$V=64$，为 QAM-64。选 C。",
    "keyPoints": [
     "奈奎斯特定理",
     "QAM 调制"
    ],
    "difficulty": "简单",
    "tags": [
     "2023真题",
     "408",
     "计算机网络"
    ]
   },
   {
    "id": "408-2023-35",
    "paperQuestionNumber": 35,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "数据链路层·滑动窗口协议",
    "type": "choice",
    "question": "假设通过同一条信道，数据链路层分别采用停-等协议、GBN 协议和 SR 协议（发送窗口和接收窗口相等）传输数据，3个协议的数据帧长相同，忽略确认帧长度，帧序号位数为3比特。若对应3个协议的发送方最大信道利用率分别是 U1、U2 和 U3，则 U1、U2 和 U3 满足的关系是",
    "options": [
     "A. $\\text{U1}\\le \\text{U2}\\le \\text{U3}$",
     "B. $\\text{U1}\\le \\text{U3}\\le \\text{U2}$",
     "C. $\\text{U2}\\le \\text{U3}\\le \\text{U1}$",
     "D. $\\text{U3}\\le \\text{U2}\\le \\text{U1}$"
    ],
    "correctAnswer": "B",
    "explanation": "帧序号 3 位：停等协议发送窗口为 1；GBN 发送窗口最大 $2^3-1=7$；SR 发送窗口与接收窗口相等时最大为 $2^{3-1}=4$。信道条件相同时窗口越大利用率越高（至多 100%），所以 U1≤U3≤U2，选 B。",
    "keyPoints": [
     "停等/GBN/SR 窗口上限",
     "信道利用率"
    ],
    "difficulty": "中等",
    "tags": [
     "2023真题",
     "408",
     "计算机网络"
    ]
   },
   {
    "id": "408-2023-36",
    "paperQuestionNumber": 36,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "数据链路层·CSMA/CD",
    "type": "choice",
    "question": "已知10BaseT以太网的争用时间片为51.2 μs。若网卡在发送某帧时发生了连续4次冲突，则基于二进制指数退避算法确定的再次尝试重发该帧前等待的最长时间是",
    "options": [
     "A. 51.2 μs",
     "B. 204.8 μs",
     "C. 768 μs",
     "D. 819.2 μs"
    ],
    "correctAnswer": "C",
    "explanation": "第 4 次冲突后 $k=\\min(4,10)=4$，从 $\\{0,1,\\dots,2^4-1\\}$ 中随机取 $r$，最大为 15。最长等待 15×51.2 μs=768 μs，选 C。",
    "keyPoints": [
     "二进制指数退避"
    ],
    "difficulty": "简单",
    "tags": [
     "2023真题",
     "408",
     "计算机网络"
    ]
   },
   {
    "id": "408-2023-37",
    "paperQuestionNumber": 37,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "数据链路层·CRC 校验",
    "type": "choice",
    "question": "若甲向乙发送数据时采用 CRC 校验，生成多项式为 $G(X)=X^4+X+1$（即 $G=10011$），则乙接收到下列比特串时，可以断定其在传输过程中未发生错误的是",
    "options": [
     "A. 1 0111 0000",
     "B. 1 0111 0100",
     "C. 1 0111 1000",
     "D. 1 0111 1100"
    ],
    "correctAnswer": "D",
    "explanation": "接收方用收到的整个比特串直接对 G=10011 做模 2 除法，余数为 0 才认为无错（不能再补 0）。计算得：101110000 余 1100，101110100 余 1000，101111000 余 0100，101111100 余 0000。只有 D 余数为 0，选 D。",
    "keyPoints": [
     "CRC 校验（模 2 除法）"
    ],
    "difficulty": "中等",
    "tags": [
     "2023真题",
     "408",
     "计算机网络"
    ]
   },
   {
    "id": "408-2023-38",
    "paperQuestionNumber": 38,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "网络层·NAT",
    "type": "choice",
    "question": "某网络拓扑如下图所示，其中路由器 R2 实现 NAT 功能。若主机 H 向 Internet 发送1个 IP 分组，则经过 R2 转发后，该 IP 分组的源 IP 地址是\n【图】Internet —— 路由器 R1 —— 路由器 R2 —— 主机 H。R1 与 R2 之间的链路上、靠近 R1 一侧标注 195.123.0.34/30；R2 上方标注 NAT；R2 连接 H 的接口标注 192.168.0.1；主机 H 的地址为 192.168.0.3。",
    "options": [
     "A. 195.123.0.33",
     "B. 195.123.0.35",
     "C. 192.168.0.1",
     "D. 192.168.0.3"
    ],
    "correctAnswer": "A",
    "explanation": "R2 做 NAT，转发后源地址换成 R2 的外网接口地址。R1、R2 间链路为 /30 子网 195.123.0.32～195.123.0.35，可用地址只有 .33 和 .34，图中 .34 是 R1 的接口，所以 R2 外网接口为 195.123.0.33。选 A。",
    "keyPoints": [
     "NAT 地址转换",
     "/30 子网"
    ],
    "difficulty": "中等",
    "tags": [
     "2023真题",
     "408",
     "计算机网络"
    ],
    "hasFigure": true
   },
   {
    "id": "408-2023-39",
    "paperQuestionNumber": 39,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "网络层·CIDR",
    "type": "choice",
    "question": "主机168.16.84.24/20所在子网的最小可分配 IP 地址和最大可分配 IP 地址分别是",
    "options": [
     "A. 168.16.80.1，168.16.84.254",
     "B. 168.16.80.1，168.16.95.254",
     "C. 168.16.84.1，168.16.84.254",
     "D. 168.16.84.1，168.16.95.254"
    ],
    "correctAnswer": "B",
    "explanation": "/20 前缀，第三字节 84=0101 0100，保留高 4 位得 0101 0000=80，网络地址 168.16.80.0，广播地址 168.16.95.255。可分配地址为 168.16.80.1～168.16.95.254，选 B。",
    "keyPoints": [
     "子网地址范围"
    ],
    "difficulty": "简单",
    "tags": [
     "2023真题",
     "408",
     "计算机网络"
    ]
   },
   {
    "id": "408-2023-40",
    "paperQuestionNumber": 40,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "网络层·IPv6",
    "type": "choice",
    "question": "下列关于 IPv4 和 IPv6 的叙述中，正确的是\n\nⅠ．IPv6 地址空间是 IPv4 地址空间的96倍\nⅡ．IPv4 首部和 IPv6 基本首部的长度均可变\nⅢ．IPv4 向 IPv6 过渡可以采用双协议栈和隧道技术\nⅣ．IPv6 首部的 Hop Limit 字段等价于 IPv4 首部的 TTL 字段",
    "options": [
     "A. Ⅰ、Ⅱ",
     "B. Ⅰ、Ⅳ",
     "C. Ⅱ、Ⅲ",
     "D. Ⅲ、Ⅳ"
    ],
    "correctAnswer": "D",
    "explanation": "IPv6 地址 128 位，空间是 IPv4 的 $2^{96}$ 倍而不是 96 倍，Ⅰ 错；IPv6 基本首部固定 40 B，Ⅱ 错；双协议栈和隧道是常用过渡技术，Ⅲ 对；Hop Limit 与 TTL 作用相同，Ⅳ 对。选 D。",
    "keyPoints": [
     "IPv6 地址空间",
     "IPv6 首部",
     "过渡技术"
    ],
    "difficulty": "简单",
    "tags": [
     "2023真题",
     "408",
     "计算机网络"
    ]
   },
   {
    "id": "408-2023-41",
    "paperQuestionNumber": 41,
    "score": 13,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "图·有向图的出度与入度",
    "type": "analysis",
    "question": "（13分）已知有向图 $G$ 采用邻接矩阵存储，类型定义如下：\n\n```c\ntypedef struct                  // 图的类型定义\n{\n    int numVertices, numEdges;   // 图的顶点数和有向边数\n    char VerticesList[MAXV];     // 顶点表，MAXV为已定义常量\n    int Edge[MAXV][MAXV];        // 邻接矩阵\n} MGraph;\n```\n\n将图中出度大于入度的顶点称为 K 顶点。例如题41图中，顶点 a 和 b 为 K 顶点。\n【图】题41图：有向图共 4 个顶点 a、b、c、d，有向边为 a→b，a→d，b→c，b→d，c→d。\n请设计算法：`int printVertices(MGraph G)`，对给定的任意非空有向图 $G$，输出 $G$ 中所有的 K 顶点，并返回 K 顶点的个数。要求：\n（1）给出算法的基本设计思想。\n（2）根据设计思想，采用 C 或 C++语言描述算法，关键之处给出注释。",
    "correctAnswer": "对每个顶点 $k$，第 $k$ 行之和为出度、第 $k$ 列之和为入度；出度大于入度时输出该顶点并计数，最后返回计数值。时间复杂度 $O(n^2)$。",
    "explanation": "有向图邻接矩阵中，第 $k$ 行非零元素个数是顶点 $k$ 的出度，第 $k$ 列非零元素个数是其入度。逐个顶点计算比较即可。",
    "steps": [
     "（1）设计思想：设计数器 count=0。对每个顶点 $k$，累加邻接矩阵第 $k$ 行得到出度 out，累加第 $k$ 列得到入度 in；若 out>in，则输出顶点 VerticesList[k] 并使 count 加 1。所有顶点处理完后返回 count。",
     "（2）算法实现：\n```c\nint printVertices(MGraph G)\n{\n    int k, m, in, out, count = 0;\n    for (k = 0; k < G.numVertices; k++) {\n        in = out = 0;\n        for (m = 0; m < G.numVertices; m++) {\n            out += G.Edge[k][m];   // 第 k 行：出度\n            in  += G.Edge[m][k];   // 第 k 列：入度\n        }\n        if (out > in) {            // K 顶点\n            printf(\"%c \", G.VerticesList[k]);\n            count++;\n        }\n    }\n    return count;                  // K 顶点个数\n}\n```",
     "复杂度：每个顶点扫描一行一列，时间复杂度 $O(n^2)$，空间复杂度 $O(1)$。以题41图为例：a 出度 2 入度 0，b 出度 2 入度 1，均为 K 顶点；c 出入度均为 1，d 入度 3，不是。"
    ],
    "keyPoints": [
     "邻接矩阵求出度与入度"
    ],
    "difficulty": "简单",
    "tags": [
     "2023真题",
     "408",
     "数据结构"
    ],
    "hasFigure": true
   },
   {
    "id": "408-2023-42",
    "paperQuestionNumber": 42,
    "score": 10,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "排序·外部排序（置换-选择排序）",
    "type": "analysis",
    "question": "（10分）对含有 $n(n>0)$ 个记录的文件进行外部排序，采用置换-选择排序生成初始归并段时需要使用一个工作区，工作区中能保存 $m$ 个记录。请回答下列问题。\n（1）若文件中含有19个记录，其关键字依次是51，94，37，92，14，63，15，99，48，56，23，60，31，17，43，8，90，166，100，则当 $m=4$ 时，可生成几个初始归并段？各是什么？\n（2）对任意的 $m(n \\gg  m > 0)$，生成的第一个初始归并段的长度最大值和最小值分别是多少？",
    "correctAnswer": "（1）3 个初始归并段：37,51,63,92,94,99；14,15,23,31,48,56,60,90,166；8,17,43,100。（2）最大值为 $n$，最小值为 $m$。",
    "explanation": "置换-选择排序每次从工作区中选出不小于当前归并段最后输出值（MINIMAX）的最小记录输出，再读入一个新记录；比 MINIMAX 小的记录本段不能再输出，只能留到下一段。工作区中全部记录都不能输出时，当前段结束。",
    "steps": [
     "（1）m=4 时，初始读入 51,94,37,92。依次输出 37、51、63、92、94、99（期间读入的 14、15、48、56 都比当前段末值小，被留到下一段），此时工作区为 14,15,48,56，均小于 99，第 1 段结束：37,51,63,92,94,99。",
     "第 2 段从 14 开始，依次输出 14,15,23,31,48,56,60,90,166（17、43、8、100 中比当时段末值小的 17、43、8 被冻结，100 在输出 166 时已无法加入），工作区剩 17,43,8,100 均小于 166，第 2 段结束。第 3 段为 8,17,43,100。共 3 个初始归并段。",
     "（2）若输入本身已递增有序，每次读入的记录都不小于刚输出的记录，所有记录都进入第一个归并段，最大长度为 $n$。最少时，工作区开始的 $m$ 个记录必定都能输出到第一段，而之后读入的记录都比当前输出值小（如输入递减），第一段长度最小为 $m$。"
    ],
    "keyPoints": [
     "置换-选择排序",
     "初始归并段长度"
    ],
    "difficulty": "中等",
    "tags": [
     "2023真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2023-43",
    "paperQuestionNumber": 43,
    "score": 14,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "存储器·虚拟存储器与 Cache 综合",
    "type": "analysis",
    "question": "（14分）已知计算机 M 字长为32位，按字节编址，采用请求调页策略的虚拟存储管理方式，虚拟地址为32位，页大小为4 KB；数据 Cache 采用4路组相联映射方式，数据区大小为8 KB，主存块大小为32 B。现有 C 语言程序段如下：\n\n```c\nint a[24][64];\n…\nfor(i=0; i<24; i++)\n    for(j=0; j<64; j++) a[i][j]=10;\n```\n\n已知二维数组 a 按行优先存放，在虚拟地址空间中分配的起始地址为0042 2000H，sizeof(int)=4，假定在 M 上执行上述程序段之前数组 a 不在主存，且在该程序段执行过程中不会发生页面置换。请回答下列问题：\n（1）数组 a 分布在几个页面中？对于数组 a 的访问，会发生几次缺页异常？页故障地址各是什么？\n（2）不考虑变量 $i$ 和 $j$，该程序段的数据访问是否具有时间局部性？为什么？\n（3）计算机 M 的虚拟地址（A31～A0）中哪几位用作块内地址？哪几位用作 Cache 组号？a[1][0]的虚拟地址是多少？其所在主存块对应的 Cache 组号是多少？\n（4）数组 a 占用多少主存块？假设上述程序段执行过程中数组 a 的访问不会和其他数据发生 Cache 访问冲突，则数组 a 的 Cache 命中率是多少？若将循环中 $i$ 和 $j$ 的次序按如下方式调换：\n\n```c\nfor(j=0; j<64; j++)\n    for(i=0; i<24; i++) a[i][j]=10;\n```\n\n则数组 a 的 Cache 命中率又是多少？",
    "correctAnswer": "（1）2 个页面，2 次缺页，页故障地址为 0042 2000H 和 0042 3000H；（2）没有时间局部性，每个元素只访问一次；（3）A4～A0 为块内地址，A10～A5 为组号；a[1][0] 的虚拟地址为 0042 2100H，组号为 8；（4）占 192 个主存块，命中率 87.5%；交换循环次序后命中率仍为 87.5%。",
    "explanation": "数组共 $24\\times64\\times4=6144$ B，起始地址页对齐。Cache 共 $8\\text{ KB}/32\\text{ B}=256$ 行、64 组，块内地址 5 位，组号 6 位。每个主存块装 8 个 int，按行访问时每块 1 次缺失、7 次命中。",
    "steps": [
     "（1）数组大小 6144 B=1800H，地址范围 0042 2000H～0042 37FFH，占 0042 2000H 开始的一个完整页和 0042 3000H 开始的半页，共 2 个页面。数组原来不在主存且不会置换，第一次访问每页时各缺页一次，共 2 次，页故障地址分别为 0042 2000H（a[0][0]）和 0042 3000H（a[16][0]，因 4096/256=16）。",
     "（2）不具有时间局部性：每个数组元素只被赋值一次，之后不再访问。（但按顺序访问相邻元素，具有空间局部性。）",
     "（3）块大小 32 B，块内地址为 A4～A0；组数 64，组号为 A10～A5。a[1][0] 的地址 = 0042 2000H + 1×64×4 = 0042 2100H，其 A10～A5 = 001000B，组号为 8。",
     "（4）数组占 6144/32=192 个主存块。按行访问时，每块第一次访问缺失，其后 7 次命中，命中率 7/8=87.5%。交换循环次序后按列访问：每行 256 B 占 8 块，8 行共 64 块正好对应 64 个组，24 行的数据在每组中只占 3 行，而每组有 4 路，所以所有 192 个块都能同时留在 Cache 中、不会被替换。每块仍只在第一次访问时缺失，命中率仍为 87.5%。"
    ],
    "keyPoints": [
     "数组跨页与缺页次数",
     "时间局部性与空间局部性",
     "组相联 Cache 地址划分",
     "Cache 命中率"
    ],
    "difficulty": "困难",
    "tags": [
     "2023真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2023-44",
    "paperQuestionNumber": 44,
    "score": 9,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "指令系统·机器级代码与寻址方式",
    "type": "analysis",
    "question": "（9分）题43中的 C 程序段在计算机 M 上的部分机器级代码如下，每个机器级代码行中依次包含指令序号、虚拟地址、机器指令和汇编指令。\n\n| 序号 | 虚拟地址 | 机器指令 | 汇编指令 |\n|---|---|---|---|\n| | | | **for(i=0; i<24; i++)** |\n| 1 | 00401072 | C7 45 F8 00 00 00 00 | mov [ebp-8], 0 |\n| 2 | 00401079 | EB 09 | jmp 00401084h |\n| 3 | 0040107B | 8B 55 F8 | mov eax, [ebp-8] |\n| | … | … | … |\n| 7 | 00401088 | 7D 32 | jge 004010bch |\n| | | | **for(j=0; j<64; j++)** |\n| 8 | 0040108A | C7 45 FC 00 00 00 00 | mov [ebp-4], 0 |\n| | … | … | … |\n| | | | **a[i][j]=10;** |\n| | … | … | … |\n| 19 | 004010AE | C7 84 82 00 20 42 00 0A 00 00 00 | mov [ecx+edx\\*4+00422000h], 0Ah |\n| 20 | … | … | … |\n\n请回答下列问题。\n（1）第20条指令的虚拟地址是多少？\n（2）已知第2条 jmp 和第7条 jge 都是跳转指令，其操作码分别是 EBH 和7DH，跳转目标地址分别为0040 1084H、0040 10BCH，这两条指令都采用什么寻址方式？给出第2条指令 jmp 的跳转目标地址计算过程。\n（3）已知第19条 mov 指令的功能为“a[i][j]←10”，其中 ecx 和 edx 为寄存器名，0042 2000H是数组 a 的首地址，指令中源操作数采用什么寻址方式？已知 edx 中存放的是变量 $j$，ecx 中存放的是什么？根据该指令的机器码判断计算机 M 采用的是大端还是小端方式。\n（4）第一次执行第19条指令时，取指令过程中是否会发生缺页异常？为什么？",
    "correctAnswer": "（1）0040 10B9H；（2）都采用相对寻址；jmp 目标 = 0040 1079H + 2 + 09H = 0040 1084H；（3）源操作数为立即寻址；ecx 中存放 $i\\times256$（即 $i\\times64\\times4$）；小端方式；（4）不会缺页，因为第 19 条指令与之前已执行的指令都在虚页 00401H 中，该页已在主存。",
    "explanation": "下一条指令地址 = 本条地址 + 本条指令长度。相对寻址的目标地址 = 当前指令下一条的地址（PC）+ 偏移量。机器码中 00422000H 以 00 20 42 00 的顺序出现，低字节在前，说明是小端。",
    "steps": [
     "（1）第 19 条指令从 0040 10AEH 开始，机器码共 11 字节，第 20 条指令地址 = 0040 10AEH + 0BH = 0040 10B9H。",
     "（2）两条指令的机器码只有 1 字节操作码和 1 字节偏移量，目标地址由 PC 加偏移得到，属于相对寻址。jmp 位于 0040 1079H，长 2 字节，执行时 PC=0040 107BH，目标 = 0040 107BH + 09H = 0040 1084H。（同理 jge：0040 1088H+2+32H=0040 10BCH。）",
     "（3）源操作数 10（0AH）直接写在指令中，为立即寻址。目的操作数地址 = ecx + edx×4 + 0042 2000H，a[i][j] 的地址 = 0042 2000H + (i×64+j)×4，edx 存 $j$，所以 ecx 存 $i\\times64\\times4=256i$。机器码中位移量 0042 2000H 存为 00 20 42 00，立即数 0000 000AH 存为 0A 00 00 00，低位字节在低地址，M 为小端方式。",
     "（4）不会缺页。程序段中所有指令的虚拟地址都在 0040 1xxxH 范围内，即同一个 4 KB 页（虚页号 00401H）。在执行第 19 条指令之前，第 1～18 条指令已从该页取出执行，该页已调入主存，且执行过程中不发生页面置换。"
    ],
    "keyPoints": [
     "指令地址计算",
     "相对寻址",
     "立即寻址与变址寻址",
     "小端方式",
     "缺页与局部性"
    ],
    "difficulty": "中等",
    "tags": [
     "2023真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2023-45",
    "paperQuestionNumber": 45,
    "score": 7,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "进程管理·互斥的硬件实现（swap 指令）",
    "type": "analysis",
    "question": "（7分）现要求学生使用 swap 指令和布尔型变量 lock 实现临界区互斥。lock 为线程间共享的变量，lock 的值为 TRUE 时线程不能进入临界区，为 FALSE 时线程能够进入临界区。某同学编写的实现临界区互斥的伪代码如题45（a）图所示。\n【图】题45图（a）某同学编写的伪代码：\n```text\nbool lock = FALSE;   // 共享变量\n……\n// 进入区\nbool key = TRUE;\nif(key == TRUE)\n    swap key, lock;  // 交换key和lock的值\n临界区；\n// 退出区\nlock = TRUE;\n……\n```\n（b）newSwap() 的代码：\n```c\nvoid newSwap(bool *a, bool *b)\n{\n    bool temp = *a;\n    *a = *b;\n    *b = temp;\n}\n```\n请回答下列问题。\n（1）题45（a）图的伪代码中哪些语句存在错误？将其改为正确的语句（不增加语句的条数）。\n（2）题45（b）图给出了交换两个变量值的函数 newSwap()的代码，是否可以用函数调用语句“`newSwap(&key, &lock)`”代替指令“`swap key, lock`”以实现临界区互斥？为什么？",
    "correctAnswer": "（1）进入区的 if(key == TRUE) 应改为 while(key == TRUE)；退出区的 lock = TRUE 应改为 lock = FALSE。（2）不能，newSwap() 由多条普通指令组成，对共享变量 lock 的读和写不是原子操作，多个线程并发执行时可能同时读到 FALSE 而一起进入临界区。",
    "explanation": "swap 指令由硬件保证原子地交换 key 与 lock：交换后若 key 为 FALSE，说明原来 lock 为 FALSE（可进入），同时 lock 已被置 TRUE。没有进入就要反复交换（循环等待），离开临界区时把 lock 恢复为 FALSE。",
    "steps": [
     "（1）进入区只交换一次，若交换后 key 仍为 TRUE（锁被占用），线程仍会进入临界区，所以 if 应改为 while：`while(key == TRUE) swap key, lock;`。退出临界区时应释放锁，`lock = TRUE;` 应改为 `lock = FALSE;`。",
     "（2）不能。swap 是一条由硬件保证不可分割执行的指令；而 newSwap() 是普通函数，编译后包含读 *b（lock）、写 *b 等多条指令，执行中可被中断或与其他处理器上的线程交错。例如两个线程都先读到 lock 为 FALSE，再分别把它写成 TRUE，二者交换后的 key 都是 FALSE，就会同时进入临界区，无法实现互斥。"
    ],
    "keyPoints": [
     "swap 指令实现互斥",
     "原子性"
    ],
    "difficulty": "中等",
    "tags": [
     "2023真题",
     "408",
     "操作系统"
    ],
    "hasFigure": true
   },
   {
    "id": "408-2023-46",
    "paperQuestionNumber": 46,
    "score": 8,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "输入输出管理·I/O 处理过程",
    "type": "analysis",
    "question": "（8分）进程 P 通过执行系统调用从键盘接收一个字符的输入，已知此过程中与进程 P 相关的操作包括：① 将进程 P 插入就绪队列；② 将进程 P 插入阻塞队列；③ 将字符从键盘控制器读入系统缓冲区；④ 启动键盘中断处理程序；⑤ 进程 P 从系统调用返回；⑥ 用户在键盘上输入字符。以上编号①～⑥仅用于标记操作，与操作的先后顺序无关。请回答下列问题。\n（1）按照正确的操作顺序，操作①的前一个和后一个操作分别是上述操作中的哪一个？操作⑥的后一个操作是上述操作中的哪一个？\n（2）在上述哪个操作之后 CPU 一定从进程 P 切换到其他进程？在上述哪个操作之后 CPU 调度程序才能选中进程 P 执行？\n（3）完成上述哪个操作的代码属于键盘驱动程序？\n（4）键盘中断处理程序执行时，进程 P 处于什么状态？CPU 处于内核态还是用户态？",
    "correctAnswer": "（1）①的前一个操作是③，后一个操作是⑤；⑥的后一个操作是④。（2）操作②之后 CPU 一定切换到其他进程；操作①之后调度程序才能选中 P。（3）操作③。（4）P 处于阻塞态；CPU 处于内核态。",
    "explanation": "完整顺序为：P 发出系统调用，因无字符可读被插入阻塞队列（②）→ 用户按键（⑥）→ 键盘控制器发中断，启动键盘中断处理程序（④）→ 驱动程序把字符从键盘控制器读入系统缓冲区（③）→ 唤醒 P，插入就绪队列（①）→ P 被调度后从系统调用返回（⑤）。",
    "steps": [
     "（1）操作顺序为 ②→⑥→④→③→①→⑤。所以①的前一个是③、后一个是⑤；⑥的后一个是④。",
     "（2）P 被插入阻塞队列（②）后无法继续运行，CPU 一定转去执行其他进程；只有 P 被插入就绪队列（①）后，调度程序才可能选中它。",
     "（3）把字符从键盘控制器的数据寄存器读入系统缓冲区，需要直接操作设备控制器，由键盘驱动程序完成，即操作③。",
     "（4）键盘中断处理程序运行时，P 仍在等待输入，处于阻塞态；中断处理程序在内核中执行，CPU 处于内核态。"
    ],
    "keyPoints": [
     "系统调用的阻塞与唤醒",
     "中断处理程序与设备驱动",
     "进程状态与 CPU 模式"
    ],
    "difficulty": "中等",
    "tags": [
     "2023真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2023-47",
    "paperQuestionNumber": 47,
    "score": 9,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "网络综合·FTP 与 TCP 传输",
    "type": "analysis",
    "question": "（9分）某网络拓扑如题47图所示，主机 H 登录 FTP 服务器后，向服务器上传一个大小为18000 B的文件 F。假设 H 为传输 F 建立数据连接时，选择的初始序号为100，MSS=1000 B，拥塞控制初始阈值为4 MSS，RTT=10 ms，忽略 TCP 段的传输时延；在 F 的传输过程中，H 均以 MSS 段向服务器发送数据，且未发生差错、丢包和乱序现象。\n【图】题47图：主机 H —— 交换机 —— 路由器 —— Internet，FTP 服务器位于 Internet 中。\n请回答下列问题。\n（1）FTP 的控制连接是持久的还是非持久的？FTP 的数据连接是持久的还是非持久的？H 登录 FTP 服务器时，建立的 TCP 连接是控制连接还是数据连接？\n（2）H 通过数据连接发送 F 时，F 的第1个字节的序号是多少？在断开数据连接过程中，FTP 服务器发送的第二次挥手 ACK 段的确认序号是多少？\n（3）H 通过数据连接发送 F 的过程中，当 H 收到确认序号为2101的确认段时，H 的拥塞窗口调整为多少？收到确认序号为7101的确认段时，H 的拥塞窗口调整为多少？\n（4）H 从请求建立数据连接开始，到确认 F 已被服务器全部接收为止，至少需要多长时间？期间应用层数据平均发送速率是多少？",
    "correctAnswer": "（1）控制连接持久，数据连接非持久；登录时建立的是控制连接。（2）第 1 个字节序号为 101；第二次挥手 ACK 的确认号为 18102。（3）收到确认号 2101 时 cwnd=3 MSS；收到确认号 7101 时 cwnd=5 MSS。（4）至少 60 ms（6 RTT）；平均发送速率 18000 B/60 ms=0.3 MB/s=2.4 Mb/s。",
    "explanation": "FTP 用两条 TCP 连接：控制连接贯穿整个会话，数据连接每传一个文件建立一次。SYN 占 1 个序号，所以数据从 ISN+1 开始；FIN 也占 1 个序号。初始 cwnd=1 MSS，慢开始阶段每收到一个确认 cwnd 加 1 MSS，达到阈值 4 MSS 后每个 RTT 加 1 MSS。",
    "steps": [
     "（1）FTP 控制连接在整个会话期间保持，是持久的；数据连接每传送一个文件就建立并在传完后关闭，是非持久的。登录时传送用户名、口令等命令，建立的是控制连接。",
     "（2）ISN=100，SYN 消耗序号 100，F 的第 1 个字节序号为 101，最后一个字节序号为 101+18000−1=18100。H 发送的 FIN 序号为 18101，服务器第二次挥手的 ACK 确认号为 18102。",
     "（3）第 1 个 RTT 发 1 个段（101～1100），收到确认号 1101 后 cwnd=2；第 2 个 RTT 发 1101～3100，收到确认号 2101 时 cwnd 增为 3 MSS，收到 3101 时 cwnd=4 MSS 达到阈值。第 3 个 RTT 发 4 个段（3101～7100），进入拥塞避免，收到这一轮全部确认（最后一个确认号为 7101）时 cwnd 增加 1 MSS，为 5 MSS。",
     "（4）建立连接 1 RTT；之后各轮发送段数为 1、2、4、5、6，累计 1、3、7、12、18 个段，18 个段正好发完，共 5 个 RTT，且最后一轮确认到达时已确认全部数据。总计 6 RTT=60 ms。平均发送速率 = 18000 B/60 ms = $3\\times10^5$ B/s = 0.3 MB/s = 2.4 Mb/s。"
    ],
    "keyPoints": [
     "FTP 控制连接与数据连接",
     "TCP 序号与确认号",
     "慢开始与拥塞避免",
     "传输时间与平均速率"
    ],
    "difficulty": "困难",
    "tags": [
     "2023真题",
     "408",
     "计算机网络"
    ],
    "hasFigure": true
   }
  ]
 },
 {
  "id": "paper-408-2022",
  "year": 2022,
  "domain": "cs_408",
  "category": "408",
  "paperType": "real",
  "badgeLabel": "2022 全国统考",
  "title": "2022 年全国硕士研究生招生考试 · 408 计算机学科专业基础真题",
  "subtitle": "全国统考 · 代码 408 · 满分 150 分 · 180 分钟",
  "totalScore": 150,
  "durationMinutes": 180,
  "description": "2022 年408全国统考真题整卷，共 47 题，含答案与逐题解析。",
  "isRecalled": false,
  "sources": [
   "https://github.com/DzmingLi/408-official-resources/blob/HEAD/历年真题+参考解答/2022/2022.typ",
   "https://github.com/DzmingLi/408-official-resources/blob/HEAD/历年真题+参考解答/2022/2022-答案.typ",
   "https://github.com/neville-studio/408-exam-paper/blob/HEAD/papers-rebuild/2022.pdf",
   "https://github.com/neville-studio/408-exam-paper/blob/HEAD/answers/2022-answer.pdf"
  ],
  "questions": [
   {
    "id": "408-2022-01",
    "paperQuestionNumber": 1,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "绪论·时间复杂度",
    "type": "choice",
    "question": "下列程序段的时间复杂度是\n\n```c\nint sum = 0;\nfor (int i = 1; i < n; i *= 2)\n    for (int j = 0; j < i; j++)\n        sum++;\n```",
    "options": [
     "A. $O(\\log n)$",
     "B. $O(n)$",
     "C. $O(n \\log n)$",
     "D. $O(n^2)$"
    ],
    "correctAnswer": "B",
    "explanation": "外层 i 取 1,2,4,…，设共执行 k 次，则 $2^{k-1}<n\\le2^k$。内层对每个 i 执行 i 次，总次数为 $1+2+4+\\cdots+2^{k-1}=2^k-1$，介于 $n-1$ 与 $2n$ 之间，所以时间复杂度为 $O(n)$。选 B。",
    "keyPoints": [
     "嵌套循环的频度分析"
    ],
    "difficulty": "简单",
    "tags": [
     "2022真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2022-02",
    "paperQuestionNumber": 2,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "栈与队列·栈的出栈序列",
    "type": "choice",
    "question": "给定有限符号集 $S$，in 和 out 均为 $S$ 中所有元素的任意排列。对于初始为空的栈 ST，下列叙述中，正确的是",
    "options": [
     "A. 若 in 是 ST 的入栈序列，则不能判断 out 是否为其可能的出栈序列",
     "B. 若 out 是 ST 的出栈序列，则不能判断 in 是否为其可能的入栈序列",
     "C. 若 in 是 ST 的入栈序列，out 是对应 in 的出栈序列，则 in 与 out 一定不同",
     "D. 若 in 是 ST 的入栈序列，out 是对应 in 的出栈序列，则 in 与 out 可能互为倒序"
    ],
    "correctAnswer": "D",
    "explanation": "给定入栈序列，可以用一个栈模拟来判断某个序列是否为合法出栈序列，反之亦然，A、B 错。若每个元素入栈后立即出栈，in 与 out 相同，C 错；若全部入栈后再依次出栈，out 恰为 in 的逆序，D 正确。",
    "keyPoints": [
     "合法出栈序列的判定"
    ],
    "difficulty": "简单",
    "tags": [
     "2022真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2022-03",
    "paperQuestionNumber": 3,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "树·二叉树的遍历",
    "type": "choice",
    "question": "若结点 p 与 q 在二叉树 $T$ 的中序遍历序列中相邻，且 p 在 q 之前，则下列 p 与 q 的关系中，**不可能**的是\n\nⅠ．q 是 p 的双亲\nⅡ．q 是 p 的右孩子\nⅢ．q 是 p 的右兄弟\nⅣ．q 是 p 的双亲的双亲",
    "options": [
     "A. 仅Ⅰ",
     "B. 仅Ⅲ",
     "C. Ⅱ、Ⅲ",
     "D. Ⅱ、Ⅳ"
    ],
    "correctAnswer": "B",
    "explanation": "中序遍历中 q 紧跟在 p 之后，说明 q 是 p 的中序后继：若 p 有右子树，q 是右子树中最左结点（可以就是 p 的右孩子，Ⅱ 可能）；若 p 没有右子树，q 是“p 所在左子树”的最近祖先，可以是双亲（Ⅰ）或双亲的双亲（Ⅳ）。若 q 是 p 的右兄弟，两者之间必然夹着它们的双亲，不可能相邻。只有 Ⅲ 不可能，选 B。",
    "keyPoints": [
     "中序遍历序列中相邻结点的关系"
    ],
    "difficulty": "中等",
    "tags": [
     "2022真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2022-04",
    "paperQuestionNumber": 4,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "树·树的性质",
    "type": "choice",
    "question": "若三叉树 $T$ 中有244个结点（叶结点的高度为1），则 $T$ 的高度至少是",
    "options": [
     "A. 8",
     "B. 7",
     "C. 6",
     "D. 5"
    ],
    "correctAnswer": "C",
    "explanation": "要使高度最小，应让每层都尽量放满。高度为 $h$ 的满三叉树结点数为 $(3^h-1)/2$：$h=5$ 时为 121，$h=6$ 时为 364。由于 $121<244\\le364$，高度至少为 6。选 C。",
    "keyPoints": [
     "m 叉树的高度下界"
    ],
    "difficulty": "简单",
    "tags": [
     "2022真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2022-05",
    "paperQuestionNumber": 5,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "树·哈夫曼编码",
    "type": "choice",
    "question": "对任意给定的含 $n (n > 2)$ 个字符的有限集 $S$，用二叉树表示 $S$ 的哈夫曼编码集和定长编码集，分别得到二叉树 $T_1$ 和 $T_2$。下列叙述中，正确的是",
    "options": [
     "A. $T_1$ 与 $T_2$ 的结点数相同",
     "B. $T_1$ 的高度大于 $T_2$ 的高度",
     "C. 出现频次不同的字符在 $T_1$ 中处于不同的层",
     "D. 出现频次不同的字符在 $T_2$ 中处于相同的层"
    ],
    "correctAnswer": "D",
    "explanation": "哈夫曼树只有度为 0 和 2 的结点，共 $2n-1$ 个结点；定长编码树一般存在度为 1 的结点，结点数通常不同，A 错。哈夫曼树高度可能小于等于定长编码树（如频次相等时），B 错。不同频次的字符在哈夫曼树中仍可能同层，C 错。定长编码的所有字符编码长度相同，叶子都在同一层，D 正确。",
    "keyPoints": [
     "哈夫曼树结构",
     "定长编码树"
    ],
    "difficulty": "中等",
    "tags": [
     "2022真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2022-06",
    "paperQuestionNumber": 6,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "图·图的连通性",
    "type": "choice",
    "question": "对于无向图 $G = (V, E)$，下列选项中，正确的是",
    "options": [
     "A. 当 $|V| > |E|$ 时，$G$ 一定是连通的",
     "B. 当 $|V| < |E|$ 时，$G$ 一定是连通的",
     "C. 当 $|V| = |E| - 1$ 时，$G$ 一定是不连通的",
     "D. 当 $|V| > |E| + 1$ 时，$G$ 一定是不连通的"
    ],
    "correctAnswer": "D",
    "explanation": "$n$ 个顶点的无向图要连通至少需要 $n-1$ 条边。当 $|V|>|E|+1$，即 $|E|<|V|-1$ 时，边数不足，图一定不连通，D 正确。A 恰好相反；B、C 都可以构造出反例（边集中在一部分顶点上而留有孤立点，或一棵树加孤立点之类）。",
    "keyPoints": [
     "连通图边数下限"
    ],
    "difficulty": "简单",
    "tags": [
     "2022真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2022-07",
    "paperQuestionNumber": 7,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "图·关键路径",
    "type": "choice",
    "question": "下图是一个有10个活动的 AOE 网，时间余量最大的活动是\n\n【图】AOE 网共 6 个事件结点 1～6，10 个活动（有向边）为：a：1→2（2），b：1→3（5），c：2→3（1），d：2→4（3），e：3→4（3），f：3→5（4），g：3→6（1），h：4→5（1），i：4→6（4），j：5→6（1）。",
    "options": [
     "A. c",
     "B. g",
     "C. h",
     "D. j"
    ],
    "correctAnswer": "B",
    "explanation": "各事件最早发生时间：ve(1)=0，ve(2)=2，ve(3)=5，ve(4)=8，ve(5)=9，ve(6)=12。逆推最迟发生时间：vl(6)=12，vl(5)=11，vl(4)=8，vl(3)=5，vl(2)=4。活动余量=vl(终点)−ve(起点)−权值：c=5−2−1=2，g=12−5−1=6，h=11−8−1=2，j=12−9−1=2。g 的余量最大，选 B。",
    "keyPoints": [
     "事件最早/最迟发生时间",
     "活动时间余量"
    ],
    "difficulty": "中等",
    "tags": [
     "2022真题",
     "408",
     "数据结构"
    ],
    "hasFigure": true
   },
   {
    "id": "408-2022-08",
    "paperQuestionNumber": 8,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "查找·B 树的删除",
    "type": "choice",
    "question": "在下图所示的5阶 B 树 $T$ 中，删除关键字260之后需要进行必要的调整，得到新的 B 树 $T_1$。下列选项中，**不可能**是 $T_1$ 根结点中关键字序列的是\n\n【图】5 阶 B 树 $T$：根结点关键字为 60，90，260，350；根的 5 个孩子（均为叶结点）从左到右依次为 [30，50]、[70，80，85]、[100，110]、[280，300]、[400，500]。",
    "options": [
     "A. 60，90，280",
     "B. 60，90，350",
     "C. 60，85，110，350",
     "D. 60，90，110，350"
    ],
    "correctAnswer": "D",
    "explanation": "5 阶 B 树非根结点关键字数为 2～4。删除非叶结点中的 260，用前驱 110 或后继 280 代替。用 110 代替后叶结点 [100] 下溢：向左兄弟借（85 上移、90 下移）得根 60,85,110,350（C）；与右兄弟 [280,300] 合并得根 60,90,350（B）。用 280 代替后 [300] 下溢，两兄弟都只有 2 个关键字，只能合并：与左合并得 60,90,350，与右合并得 60,90,280（A）。D 中 110 上移后 [100] 只剩 1 个关键字却未调整，不合法，选 D。",
    "keyPoints": [
     "B 树删除非叶关键字",
     "借关键字与合并"
    ],
    "difficulty": "困难",
    "tags": [
     "2022真题",
     "408",
     "数据结构"
    ],
    "hasFigure": true
   },
   {
    "id": "408-2022-09",
    "paperQuestionNumber": 9,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "查找·散列表",
    "type": "choice",
    "question": "下列因素中，影响散列（哈希）方法平均查找长度的是\n\nⅠ．装填因子\nⅡ．散列函数\nⅢ．冲突解决策略",
    "options": [
     "A. Ⅰ、Ⅱ",
     "B. Ⅰ、Ⅲ",
     "C. Ⅱ、Ⅲ",
     "D. Ⅰ、Ⅱ、Ⅲ"
    ],
    "correctAnswer": "D",
    "explanation": "散列表的平均查找长度取决于冲突的多少和处理冲突的代价：装填因子越大冲突越多；散列函数决定关键字分布是否均匀；不同冲突处理策略（开放定址、链地址等）的平均比较次数也不同。三者都有影响，选 D。",
    "keyPoints": [
     "散列查找效率的影响因素"
    ],
    "difficulty": "简单",
    "tags": [
     "2022真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2022-10",
    "paperQuestionNumber": 10,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "排序·归并排序",
    "type": "choice",
    "question": "使用二路归并排序对含 $n$ 个元素的数组 M 进行排序时，二路归并操作的功能是",
    "options": [
     "A. 将两个有序表合并为一个新的有序表",
     "B. 将 M 划分为两部分，两部分的元素个数大致相等",
     "C. 将 M 划分为 $n$ 个部分，每个部分中仅含有一个元素",
     "D. 将 M 划分为两部分，一部分元素的值均小于另一部分元素的值"
    ],
    "correctAnswer": "A",
    "explanation": "“归并”指把两个（或多个）有序表合成一个新的有序表，这是二路归并排序的核心操作。B、C 描述的是划分过程，D 描述的是快速排序的划分。选 A。",
    "keyPoints": [
     "归并操作的含义"
    ],
    "difficulty": "简单",
    "tags": [
     "2022真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2022-11",
    "paperQuestionNumber": 11,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "排序·排序算法比较",
    "type": "choice",
    "question": "对数据进行排序时，若采用直接插入排序而不采用快速排序，则可能的原因是\n\nⅠ．大部分元素已有序\nⅡ．待排序元素数量很少\nⅢ．要求空间复杂度为 $O(1)$\nⅣ．要求排序算法是稳定的",
    "options": [
     "A. Ⅰ、Ⅱ",
     "B. Ⅲ、Ⅳ",
     "C. Ⅰ、Ⅱ、Ⅳ",
     "D. Ⅰ、Ⅱ、Ⅲ、Ⅳ"
    ],
    "correctAnswer": "D",
    "explanation": "基本有序时直接插入排序接近 $O(n)$；元素很少时简单算法常数小；直接插入排序只需 $O(1)$ 辅助空间，而快速排序递归栈平均需要 $O(\\log n)$；直接插入排序稳定而快速排序不稳定。四条都可能是理由，选 D。",
    "keyPoints": [
     "直接插入排序的适用场景",
     "快速排序的空间复杂度与稳定性"
    ],
    "difficulty": "中等",
    "tags": [
     "2022真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2022-12",
    "paperQuestionNumber": 12,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "计算机系统概述·性能指标",
    "type": "choice",
    "question": "某计算机主频为1 GHz，程序 P 运行过程中，共执行了10 000条指令，其中，80%的指令执行平均需1个时钟周期，20%的指令执行平均需10个时钟周期。程序 P 的平均 CPI 和 CPU 执行时间分别是",
    "options": [
     "A. 2.8，28 μs",
     "B. 28，28 μs",
     "C. 2.8，28 ms",
     "D. 28，28 ms"
    ],
    "correctAnswer": "A",
    "explanation": "平均 CPI = 0.8×1 + 0.2×10 = 2.8。CPU 执行时间 = 指令数×CPI×时钟周期 = 10 000×2.8×1 ns = 28 000 ns = 28 μs。选 A。",
    "keyPoints": [
     "CPI",
     "CPU 执行时间"
    ],
    "difficulty": "简单",
    "tags": [
     "2022真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2022-13",
    "paperQuestionNumber": 13,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "数据的表示·补码",
    "type": "choice",
    "question": "32位补码所能表示的整数范围是",
    "options": [
     "A. $-2^{32} \\sim  2^{31} - 1$",
     "B. $-2^{31} \\sim  2^{31} - 1$",
     "C. $-2^{32} \\sim  2^{32} - 1$",
     "D. $-2^{31} \\sim  2^{32} - 1$"
    ],
    "correctAnswer": "B",
    "explanation": "$n$ 位补码整数的表示范围是 $-2^{n-1}\\sim2^{n-1}-1$，32 位即 $-2^{31}\\sim2^{31}-1$。选 B。",
    "keyPoints": [
     "补码表示范围"
    ],
    "difficulty": "简单",
    "tags": [
     "2022真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2022-14",
    "paperQuestionNumber": 14,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "数据的表示·IEEE 754 浮点数",
    "type": "choice",
    "question": "$-0.4375$ 的 IEEE 754 单精度浮点数表示为",
    "options": [
     "A. BEE0 0000H",
     "B. BF60 0000H",
     "C. BF70 0000H",
     "D. C0E0 0000H"
    ],
    "correctAnswer": "A",
    "explanation": "$-0.4375=-0.0111\\text{B}=-1.11\\text{B}\\times2^{-2}$。符号位 1，阶码 $-2+127=125=0111\\,1101\\text{B}$，尾数 1100…0。拼接为 1 01111101 1100…0，即 1011 1110 1110 0000…=BEE0 0000H。选 A。",
    "keyPoints": [
     "单精度格式编码"
    ],
    "difficulty": "简单",
    "tags": [
     "2022真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2022-15",
    "paperQuestionNumber": 15,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "存储器·虚拟存储器",
    "type": "choice",
    "question": "某计算机主存地址为24位，采用分页虚拟存储管理方式，虚拟地址空间大小为4 GB，页大小为4 KB，按字节编址。某进程的页表部分内容如下页表所示。\n\n| 虚页号 | 实页号（页框号） | 存在位 |\n|---|---|---|\n| 82 | 024H | 0 |\n| ⋯ | ⋯ | ⋯ |\n| 129 | 180H | 1 |\n| 130 | 018H | 1 |\n\n当 CPU 访问虚拟地址0008 2840H时，虚实地址转换的结果是",
    "options": [
     "A. 得到主存地址02 4840H",
     "B. 得到主存地址18 0840H",
     "C. 得到主存地址01 8840H",
     "D. 检测到缺页异常"
    ],
    "correctAnswer": "C",
    "explanation": "页大小 4 KB，页内偏移为低 12 位。虚拟地址 0008 2840H 的虚页号为 00082H=130，页内地址为 840H。页表中 130 号页存在，页框号为 018H，拼接得主存地址 01 8840H。选 C。",
    "keyPoints": [
     "虚实地址转换",
     "页表查询"
    ],
    "difficulty": "简单",
    "tags": [
     "2022真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2022-16",
    "paperQuestionNumber": 16,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "存储器·Cache 组相联映射",
    "type": "choice",
    "question": "若计算机主存地址为32位，按字节编址，某 Cache 的数据区容量为32 KB，主存块大小为64 B，采用8路组相联映射方式，该 Cache 中比较器的个数和位数分别为",
    "options": [
     "A. 8，20",
     "B. 8，23",
     "C. 64，20",
     "D. 64，23"
    ],
    "correctAnswer": "A",
    "explanation": "Cache 行数 32 KB/64 B=512，8 路组相联共 64 组，组号 6 位，块内地址 6 位，标记 32−6−6=20 位。组相联查找时同组 8 行并行比较，需要 8 个比较器，每个比较 20 位标记。选 A。",
    "keyPoints": [
     "组相联映射的地址划分",
     "比较器个数与位数"
    ],
    "difficulty": "中等",
    "tags": [
     "2022真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2022-17",
    "paperQuestionNumber": 17,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "存储器·DRAM 与多模块存储器",
    "type": "choice",
    "question": "某内存条包含8个 $8192 \\times 8192 \\times 8$ 位的 DRAM 芯片，按字节编址，支持突发（burst）传送方式，对应存储器总线宽度为64位，每个 DRAM 芯片内有一个行缓冲区（row buffer）。下列关于该内存条的叙述中，**不正确**的是",
    "options": [
     "A. 内存条的容量为512 MB",
     "B. 采用多模块交叉编址方式",
     "C. 芯片的地址引脚为26位",
     "D. 芯片内行缓冲有 $8192 \\times 8$ 位"
    ],
    "correctAnswer": "C",
    "explanation": "每片 $8192\\times8192\\times8$ 位=64 MB，8 片共 512 MB，A 对；8 个芯片各提供 8 位拼成 64 位总线，按字节交叉编址，B 对。每片有 $2^{26}$ 个存储单元，但 DRAM 行、列地址分时复用，地址引脚只需 13 根，C 错。行缓冲存放一整行，共 $8192\\times8$ 位，D 对。选 C。",
    "keyPoints": [
     "DRAM 地址引脚复用",
     "内存条容量",
     "行缓冲"
    ],
    "difficulty": "中等",
    "tags": [
     "2022真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2022-18",
    "paperQuestionNumber": 18,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "指令系统·ISA",
    "type": "choice",
    "question": "下列选项中，属于指令集体系结构（ISA）规定的内容是\n\nⅠ．指令字格式和指令类型\nⅡ．CPU 的时钟周期\nⅢ．通用寄存器个数和位数\nⅣ．加法器的进位方式",
    "options": [
     "A. Ⅰ、Ⅱ",
     "B. Ⅰ、Ⅲ",
     "C. Ⅱ、Ⅳ",
     "D. Ⅰ、Ⅲ、Ⅳ"
    ],
    "correctAnswer": "B",
    "explanation": "ISA 是软硬件之间的接口，规定指令格式与类型、寻址方式、可见寄存器的个数和位数、数据类型等。CPU 时钟周期和加法器的进位方式属于具体实现（微体系结构），不属于 ISA。选 B。",
    "keyPoints": [
     "指令集体系结构的内容"
    ],
    "difficulty": "简单",
    "tags": [
     "2022真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2022-19",
    "paperQuestionNumber": 19,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "指令系统·扩展操作码",
    "type": "choice",
    "question": "设计某指令系统时，假设采用16位定长指令字格式，操作码使用扩展编码方式，地址码为6位，包含零地址、一地址和二地址3种格式的指令。若二地址指令有12条，一地址指令有254条，则零地址指令的条数最多为",
    "options": [
     "A. 0",
     "B. 2",
     "C. 64",
     "D. 128"
    ],
    "correctAnswer": "D",
    "explanation": "二地址指令操作码 16−12=4 位，共 16 种编码，用去 12 条，留 4 种作扩展。一地址指令有 $4\\times2^6=256$ 种编码，用去 254 条，留 2 种扩展。零地址指令最多 $2\\times2^6=128$ 条。选 D。",
    "keyPoints": [
     "扩展操作码设计"
    ],
    "difficulty": "中等",
    "tags": [
     "2022真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2022-20",
    "paperQuestionNumber": 20,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "计算机系统概述·程序的转换过程",
    "type": "choice",
    "question": "将高级语言源程序转换为可执行目标文件的主要过程是",
    "options": [
     "A. 预处理→编译→汇编→链接",
     "B. 预处理→汇编→编译→链接",
     "C. 预处理→编译→链接→汇编",
     "D. 预处理→汇编→链接→编译"
    ],
    "correctAnswer": "A",
    "explanation": "C 源程序先经预处理（展开宏、头文件），再编译成汇编语言程序，汇编得到可重定位目标文件，最后链接生成可执行目标文件。选 A。",
    "keyPoints": [
     "预处理、编译、汇编、链接"
    ],
    "difficulty": "简单",
    "tags": [
     "2022真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2022-21",
    "paperQuestionNumber": 21,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "输入输出系统·程序中断方式",
    "type": "choice",
    "question": "下列关于中断 I/O 方式的叙述中，**不正确**的是",
    "options": [
     "A. 适用于键盘、针式打印机等字符型设备",
     "B. 外设和主机之间的数据传送通过软件完成",
     "C. 外设准备数据的时间应小于中断处理时间",
     "D. 外设为某进程准备数据时 CPU 可运行其他进程"
    ],
    "correctAnswer": "C",
    "explanation": "中断方式适合键盘、针式打印机等慢速字符设备，数据传送由 CPU 执行中断服务程序完成，外设准备数据期间 CPU 可以运行其他进程，A、B、D 正确。中断方式要求外设准备数据的时间大于中断处理时间，否则数据来得比处理还快会丢失，C 错误，选 C。",
    "keyPoints": [
     "中断 I/O 的适用条件"
    ],
    "difficulty": "中等",
    "tags": [
     "2022真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2022-22",
    "paperQuestionNumber": 22,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "中央处理器·并行处理",
    "type": "choice",
    "question": "下列关于并行处理技术的叙述中，**不正确**的是",
    "options": [
     "A. 多核处理器属于 MIMD 结构",
     "B. 向量处理器属于 SIMD 结构",
     "C. 硬件多线程技术只可用于多核处理器",
     "D. SMP 中所有处理器共享单一物理地址空间"
    ],
    "correctAnswer": "C",
    "explanation": "多核处理器的各核独立执行不同指令流，属于 MIMD；向量处理器一条指令处理多个数据，属于 SIMD；SMP 中所有处理器共享单一物理地址空间。硬件多线程（细粒度、粗粒度、同时多线程）在单核处理器上就可实现，并非只用于多核，C 错误。",
    "keyPoints": [
     "Flynn 分类",
     "硬件多线程",
     "SMP"
    ],
    "difficulty": "中等",
    "tags": [
     "2022真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2022-23",
    "paperQuestionNumber": 23,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "操作系统概述·多道程序设计",
    "type": "choice",
    "question": "下列关于多道程序系统的叙述中，**不正确**的是",
    "options": [
     "A. 支持进程的并发执行",
     "B. 不必支持虚拟存储管理",
     "C. 需要实现对共享资源的管理",
     "D. 进程数越多 CPU 利用率越高"
    ],
    "correctAnswer": "D",
    "explanation": "多道程序系统支持进程并发并要管理共享资源；它不一定需要虚拟存储（早期多道系统就没有）。进程数过多时内存紧张，可能频繁换页甚至抖动，CPU 利用率反而下降，D 错误。",
    "keyPoints": [
     "多道程序系统特征",
     "CPU 利用率"
    ],
    "difficulty": "简单",
    "tags": [
     "2022真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2022-24",
    "paperQuestionNumber": 24,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "操作系统概述·操作系统引导与初始化",
    "type": "choice",
    "question": "下列选项中，需要在操作系统进行初始化过程中创建的是",
    "options": [
     "A. 中断向量表",
     "B. 文件系统的根目录",
     "C. 硬盘分区表",
     "D. 文件系统的索引节点表"
    ],
    "correctAnswer": "A",
    "explanation": "中断向量表要在操作系统初始化时建立，此后才能响应中断。文件系统根目录和索引节点表在逻辑格式化时建立，硬盘分区表在分区时建立，它们都不是每次系统初始化时创建的。选 A。",
    "keyPoints": [
     "中断向量表",
     "格式化与分区的时机"
    ],
    "difficulty": "简单",
    "tags": [
     "2022真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2022-25",
    "paperQuestionNumber": 25,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "进程管理·抢占式优先级调度",
    "type": "choice",
    "question": "进程 P0、P1、P2 和 P3 进入就绪队列的时刻、优先级（值越小优先权越高）及 CPU 执行时间如下表所示。\n\n| 进程 | 进入就绪队列的时刻 | 优先级 | CPU执行时间 |\n|---|---|---|---|\n| P0 | 0 ms | 15 | 100 ms |\n| P1 | 10 ms | 20 | 60 ms |\n| P2 | 10 ms | 10 | 20 ms |\n| P3 | 15 ms | 6 | 10 ms |\n\n若系统采用基于优先权的抢占式进程调度算法，则从0 ms时刻开始调度，到4个进程都运行结束为止，发生进程调度的总次数为",
    "options": [
     "A. 4",
     "B. 5",
     "C. 6",
     "D. 7"
    ],
    "correctAnswer": "C",
    "explanation": "0 ms 调度 P0（第1次）。10 ms P1、P2 到达，P2 优先级 10 高于 P0 的 15，抢占（第2次）。15 ms P3（优先级 6）到达抢占 P2（第3次），运行到 25 ms 结束，调度 P2（第4次）运行剩余 15 ms 到 40 ms。随后调度 P0（第5次）运行剩余 90 ms 到 130 ms，最后调度 P1（第6次）。共 6 次，选 C。",
    "keyPoints": [
     "抢占式优先级调度",
     "调度次数统计"
    ],
    "difficulty": "中等",
    "tags": [
     "2022真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2022-26",
    "paperQuestionNumber": 26,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "进程管理·银行家算法",
    "type": "choice",
    "question": "系统中有三个进程 P0、P1、P2 及三类资源 A、B、C。若某时刻系统分配资源的情况如下表所示，则此时系统中存在的安全序列的个数为\n\n| 进程 | 已分配资源数 A | 已分配资源数 B | 已分配资源数 C | 尚需资源数 A | 尚需资源数 B | 尚需资源数 C |\n|---|---|---|---|---|---|---|\n| P0 | 2 | 0 | 1 | 0 | 2 | 1 |\n| P1 | 0 | 2 | 0 | 1 | 2 | 3 |\n| P2 | 1 | 0 | 1 | 0 | 1 | 3 |\n\n可用资源数：A=1，B=3，C=2。",
    "options": [
     "A. 1",
     "B. 2",
     "C. 3",
     "D. 4"
    ],
    "correctAnswer": "B",
    "explanation": "可用 (1,3,2)：只有 P0 的需求 (0,2,1) 能满足，必须先执行 P0，完成后可用变为 (3,3,3)。此时 P1 需 (1,2,3)、P2 需 (0,1,3) 都能满足，且任一个完成后另一个仍可满足。安全序列为 P0,P1,P2 与 P0,P2,P1，共 2 个，选 B。",
    "keyPoints": [
     "安全性算法",
     "安全序列计数"
    ],
    "difficulty": "中等",
    "tags": [
     "2022真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2022-27",
    "paperQuestionNumber": 27,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "操作系统概述·用户态与内核态",
    "type": "choice",
    "question": "下列关于 CPU 模式的叙述中，正确的是",
    "options": [
     "A. CPU 处于用户态时只能执行特权指令",
     "B. CPU 处于内核态时只能执行特权指令",
     "C. CPU 处于用户态时只能执行非特权指令",
     "D. CPU 处于内核态时只能执行非特权指令"
    ],
    "correctAnswer": "C",
    "explanation": "用户态下只能执行非特权指令，内核态下特权指令和非特权指令都能执行。A、B、D 都错，选 C。",
    "keyPoints": [
     "特权指令与非特权指令"
    ],
    "difficulty": "简单",
    "tags": [
     "2022真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2022-28",
    "paperQuestionNumber": 28,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "进程管理·进程状态转换",
    "type": "choice",
    "question": "下列事件或操作中，可能导致进程 P 由执行态变为阻塞态的是\n\nⅠ．进程 P 读文件\nⅡ．进程 P 的时间片用完\nⅢ．进程 P 申请外设\nⅣ．进程 P 执行信号量的 wait() 操作",
    "options": [
     "A. Ⅰ、Ⅳ",
     "B. Ⅱ、Ⅲ",
     "C. Ⅲ、Ⅳ",
     "D. Ⅰ、Ⅲ、Ⅳ"
    ],
    "correctAnswer": "D",
    "explanation": "读文件需等待 I/O 完成，申请外设可能因设备忙而等待，执行 wait() 时若资源不足会被阻塞，这三种都可能使进程阻塞。时间片用完时进程由运行态转为就绪态，不会阻塞。选 D（Ⅰ、Ⅲ、Ⅳ）。",
    "keyPoints": [
     "运行态到阻塞态的原因"
    ],
    "difficulty": "简单",
    "tags": [
     "2022真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2022-29",
    "paperQuestionNumber": 29,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "内存管理·缺页中断处理",
    "type": "choice",
    "question": "某进程访问的页 b 不在内存中，导致产生缺页异常，该缺页异常处理过程中**不一定**包含的操作是",
    "options": [
     "A. 淘汰内存中的页",
     "B. 建立页号与页框号的对应关系",
     "C. 将页 b 从外存读入内存",
     "D. 修改页表中页 b 对应的存在位"
    ],
    "correctAnswer": "A",
    "explanation": "缺页处理必须把页 b 调入内存、建立页号与页框号的对应关系并修改存在位。只有在没有空闲页框时才需要淘汰内存中的页，所以“淘汰页”不一定发生，选 A。",
    "keyPoints": [
     "缺页处理流程"
    ],
    "difficulty": "简单",
    "tags": [
     "2022真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2022-30",
    "paperQuestionNumber": 30,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "内存管理·缺页率",
    "type": "choice",
    "question": "下列选项中，**不会**影响系统缺页率的是",
    "options": [
     "A. 页置换算法",
     "B. 工作集的大小",
     "C. 进程的数量",
     "D. 页缓冲队列的长度"
    ],
    "correctAnswer": "D",
    "explanation": "置换算法、工作集大小和进程数量（影响每个进程分得的页框数）都会影响缺页率。页缓冲队列只是把被淘汰的页暂留在内存中以降低换出换入的 I/O 开销，并不改变是否发生缺页，故选 D。",
    "keyPoints": [
     "影响缺页率的因素",
     "页缓冲"
    ],
    "difficulty": "中等",
    "tags": [
     "2022真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2022-31",
    "paperQuestionNumber": 31,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "操作系统概述·系统调用的执行过程",
    "type": "choice",
    "question": "执行系统调用时的过程涉及下列操作，其中由操作系统完成的是\n\nⅠ．保存断点和程序状态字\nⅡ．保存通用寄存器的内容\nⅢ．执行系统调用服务例程\nⅣ．将 CPU 模式改为内核态",
    "options": [
     "A. Ⅰ、Ⅲ",
     "B. Ⅱ、Ⅲ",
     "C. Ⅱ、Ⅳ",
     "D. Ⅱ、Ⅲ、Ⅳ"
    ],
    "correctAnswer": "B",
    "explanation": "执行陷入（trap）指令时，由硬件保存断点和程序状态字，并把 CPU 切换到内核态（Ⅰ、Ⅳ）。进入内核后，由操作系统保存通用寄存器的内容（保护现场）并执行系统调用服务例程（Ⅱ、Ⅲ）。选 B。",
    "keyPoints": [
     "陷阱指令的硬件动作",
     "内核完成的操作"
    ],
    "difficulty": "中等",
    "tags": [
     "2022真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2022-32",
    "paperQuestionNumber": 32,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "输入输出管理·设备驱动程序",
    "type": "choice",
    "question": "下列关于驱动程序的叙述中，**不正确**的是",
    "options": [
     "A. 驱动程序与 I/O 控制方式无关",
     "B. 初始化设备是由驱动程序控制完成的",
     "C. 进程在执行驱动程序时可能进入阻塞态",
     "D. 读/写设备的操作是由驱动程序控制完成的"
    ],
    "correctAnswer": "A",
    "explanation": "驱动程序直接控制设备，要按设备采用的 I/O 控制方式（程序查询、中断、DMA）来编写，与控制方式密切相关，A 错误。设备初始化、读写操作都由驱动程序控制，驱动程序启动 I/O 后进程可能等待而进入阻塞态。选 A。",
    "keyPoints": [
     "驱动程序的功能"
    ],
    "difficulty": "简单",
    "tags": [
     "2022真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2022-33",
    "paperQuestionNumber": 33,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "体系结构·OSI 参考模型",
    "type": "choice",
    "question": "在 ISO/OSI 参考模型中，实现两个相邻结点间流量控制功能的是",
    "options": [
     "A. 物理层",
     "B. 数据链路层",
     "C. 网络层",
     "D. 传输层"
    ],
    "correctAnswer": "B",
    "explanation": "相邻结点之间（点到点）的流量控制由数据链路层完成；传输层负责端到端的流量控制。选 B。",
    "keyPoints": [
     "各层功能"
    ],
    "difficulty": "简单",
    "tags": [
     "2022真题",
     "408",
     "计算机网络"
    ]
   },
   {
    "id": "408-2022-34",
    "paperQuestionNumber": 34,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "物理层·奈奎斯特定理",
    "type": "choice",
    "question": "在一条带宽为200 kHz的无噪声信道上，若采用4个幅值的 ASK 调制，则该信道的最大数据传输速率是",
    "options": [
     "A. 200 kb/s",
     "B. 400 kb/s",
     "C. 800 kb/s",
     "D. 1 600 kb/s"
    ],
    "correctAnswer": "C",
    "explanation": "无噪声信道最大数据率 $C=2W\\log_2V=2\\times200\\text{ kHz}\\times\\log_24=800$ kb/s。选 C。",
    "keyPoints": [
     "奈奎斯特定理"
    ],
    "difficulty": "简单",
    "tags": [
     "2022真题",
     "408",
     "计算机网络"
    ]
   },
   {
    "id": "408-2022-35",
    "paperQuestionNumber": 35,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "网络层·子网掩码",
    "type": "choice",
    "question": "若某主机的 IP 地址是183.80.72.48，子网掩码是255.255.192.0，则该主机所在网络的网络地址是",
    "options": [
     "A. 183.80.0.0",
     "B. 183.80.64.0",
     "C. 183.80.72.0",
     "D. 183.80.192.0"
    ],
    "correctAnswer": "B",
    "explanation": "子网掩码 255.255.192.0 的第三字节为 1100 0000，IP 第三字节 72=0100 1000，按位与得 0100 0000=64，网络地址为 183.80.64.0。选 B。",
    "keyPoints": [
     "网络地址计算"
    ],
    "difficulty": "简单",
    "tags": [
     "2022真题",
     "408",
     "计算机网络"
    ]
   },
   {
    "id": "408-2022-36",
    "paperQuestionNumber": 36,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "网络层·默认网关与子网掩码",
    "type": "choice",
    "question": "下图所示网络中的主机 H 的子网掩码与默认网关分别是\n\n【图】Internet 连接左侧路由器（图中标注“路由器”），左侧路由器与右侧另一台路由器相连，二者之间链路处标注 192.168.1.1/30；右侧路由器下方接口标注 192.168.1.62/27，该接口连接交换机，交换机连接主机 H（IP 地址 192.168.1.60）。",
    "options": [
     "A. 255.255.255.192，192.168.1.1",
     "B. 255.255.255.192，192.168.1.62",
     "C. 255.255.255.224，192.168.1.1",
     "D. 255.255.255.224，192.168.1.62"
    ],
    "correctAnswer": "D",
    "explanation": "主机 H 经交换机与右侧路由器的 192.168.1.62/27 接口处于同一子网（192.168.1.32/27，H 的 192.168.1.60 也在其中），前缀 /27 对应掩码 255.255.255.224，默认网关就是该接口地址 192.168.1.62；192.168.1.1/30 是两台路由器之间链路上的地址，不在 H 的子网内。选 D。",
    "keyPoints": [
     "CIDR 前缀与掩码",
     "默认网关"
    ],
    "difficulty": "简单",
    "tags": [
     "2022真题",
     "408",
     "计算机网络"
    ],
    "hasFigure": true
   },
   {
    "id": "408-2022-37",
    "paperQuestionNumber": 37,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "网络层·SDN",
    "type": "choice",
    "question": "在 SDN 网络体系结构中，SDN 控制器向数据平面的 SDN 交换机下发流表时所使用的接口是",
    "options": [
     "A. 东向接口",
     "B. 南向接口",
     "C. 西向接口",
     "D. 北向接口"
    ],
    "correctAnswer": "B",
    "explanation": "SDN 控制器向下与数据平面交换机通信（如用 OpenFlow 下发流表）使用南向接口；向上为网络应用提供的编程接口是北向接口；东西向接口用于控制器之间。选 B。",
    "keyPoints": [
     "SDN 南向接口与北向接口"
    ],
    "difficulty": "简单",
    "tags": [
     "2022真题",
     "408",
     "计算机网络"
    ]
   },
   {
    "id": "408-2022-38",
    "paperQuestionNumber": 38,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "传输层·TCP 拥塞控制",
    "type": "choice",
    "question": "假设主机甲和主机乙已建立一个 TCP 连接，最大段长 MSS = 1 KB，甲一直有数据向乙发送，当甲的拥塞窗口为16 KB时，计时器发生了超时，则甲的拥塞窗口再次增长到16 KB所需要的时间至少是",
    "options": [
     "A. 4 RTT",
     "B. 5 RTT",
     "C. 11 RTT",
     "D. 16 RTT"
    ],
    "correctAnswer": "C",
    "explanation": "超时后 ssthresh=16/2=8 KB，cwnd=1 KB。慢开始：1→2→4→8，需要 3 个 RTT；之后拥塞避免每 RTT 加 1：8→16 需 8 个 RTT。共 11 个 RTT，选 C。",
    "keyPoints": [
     "超时后的慢开始与拥塞避免"
    ],
    "difficulty": "中等",
    "tags": [
     "2022真题",
     "408",
     "计算机网络"
    ]
   },
   {
    "id": "408-2022-39",
    "paperQuestionNumber": 39,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "传输层·TCP 连接释放",
    "type": "choice",
    "question": "假设客户 C 和服务器 S 已建立一个 TCP 连接，通信往返时间 RTT = 50 ms，最长报文段寿命 MSL = 800 ms，数据传输结束后，C 主动请求断开连接。若从 C 主动向 S 发出 FIN 段时刻算起，则 C 和 S 进入 CLOSED 状态所需的时间至少分别是",
    "options": [
     "A. 850 ms，50 ms",
     "B. 1 650 ms，50 ms",
     "C. 850 ms，75 ms",
     "D. 1 650 ms，75 ms"
    ],
    "correctAnswer": "D",
    "explanation": "C 发 FIN，S 在 25 ms 收到并立即回 ACK 和 FIN（最快情况），C 在 50 ms 收到 FIN 后回 ACK 并进入 TIME_WAIT，再等 2MSL=1600 ms，于 1650 ms 进入 CLOSED。S 发出 FIN 后在 75 ms 收到 C 的 ACK，即进入 CLOSED。选 D。",
    "keyPoints": [
     "四次挥手时序",
     "TIME_WAIT 2MSL"
    ],
    "difficulty": "中等",
    "tags": [
     "2022真题",
     "408",
     "计算机网络"
    ]
   },
   {
    "id": "408-2022-40",
    "paperQuestionNumber": 40,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "应用层·HTTP",
    "type": "choice",
    "question": "假设主机 H 通过 HTTP/1.1 请求浏览某 Web 服务器 S 上的 Web 页 news408.html，news408.html 引用了同目录下1个图像，news408.html 文件大小为1 MSS（最大段长），图像文件大小为3 MSS，H 访问 S 的往返时间 RTT = 10 ms，忽略 HTTP 响应报文的首部开销和 TCP 段传输时延。若 H 已完成域名解析，则从 H 请求与 S 建立 TCP 连接时刻起，到接收到全部内容止，所需的时间至少是",
    "options": [
     "A. 30 ms",
     "B. 40 ms",
     "C. 50 ms",
     "D. 60 ms"
    ],
    "correctAnswer": "B",
    "explanation": "建立 TCP 连接 1 RTT；请求 news408.html 并收到 1 MSS 的响应 1 RTT。在同一持久连接上请求图像，此时拥塞窗口为 2 MSS（慢开始），第一轮收到 2 MSS，再过 1 RTT 收到剩余 1 MSS。合计 4 RTT=40 ms，选 B。",
    "keyPoints": [
     "持久连接",
     "TCP 建立连接与慢开始"
    ],
    "difficulty": "中等",
    "tags": [
     "2022真题",
     "408",
     "计算机网络"
    ]
   },
   {
    "id": "408-2022-41",
    "paperQuestionNumber": 41,
    "score": 13,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "树·二叉树的顺序存储与二叉搜索树",
    "type": "analysis",
    "question": "（13分）已知非空二叉树 $T$ 的结点值均为正整数，采用顺序存储方式保存，数据结构定义如下：\n\n```c\ntypedef struct {                  // MAX_SIZE为已定义常量\n    int SqBiTNode[MAX_SIZE];       // 保存二叉树结点值的数组\n    int ElemNum;                  // 实际占用的数组元素个数\n} SqBiTree;\n```\n\n$T$ 中不存在的结点在数组 SqBiTNode 中用−1表示。例如，对于下图所示的两棵非空二叉树 $T_1$ 和 $T_2$，$T_1$ 的存储结果如下：\n\n【图】二叉树 $T_1$：根 40；40 的左孩子 25、右孩子 60；25 的右孩子 30；30 的左孩子 27；60 的右孩子 80。二叉树 $T_2$：根 40；40 的左孩子 50、右孩子 60；50 的右孩子 30；30 的右孩子 35。\n\n| 下标 | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 |\n|---|---|---|---|---|---|---|---|---|---|---|---|---|\n| T1.SqBiTNode | 40 | 25 | 60 | −1 | 30 | −1 | 80 | −1 | −1 | 27 |  |  |\n\nT1.ElemNum = 10\n\n$T_2$ 的存储结果如下：\n\n| 下标 | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 |\n|---|---|---|---|---|---|---|---|---|---|---|---|---|\n| T2.SqBiTNode | 40 | 50 | 60 | −1 | 30 | −1 | −1 | −1 | −1 | −1 | 35 |  |\n\nT2.ElemNum = 11\n\n请设计一个尽可能高效的算法，判定一棵采用这种方式存储的二叉树是否为二叉搜索树，若是，则返回 true，否则，返回 false。要求：\n\n（1）给出算法的基本设计思想。\n（2）根据设计思想，采用 C 或 C++语言描述算法，关键之处给出注释。",
    "correctAnswer": "利用下标关系（左孩子 2i+1、右孩子 2i+2）对顺序存储的二叉树做中序遍历，检查遍历序列是否严格递增：递增则返回 true，否则返回 false；时间复杂度 $O(n)$。",
    "explanation": "二叉搜索树的中序遍历序列严格递增，反之中序序列严格递增的二叉树就是二叉搜索树。顺序存储时结点 i 的孩子在 2i+1、2i+2，下标不小于 ElemNum 或值为 −1 表示空。结点值均为正整数，因此用 0 或 −1 作为“前驱值”初值即可。",
    "steps": [
     "（1）设计思想：从下标 0 开始递归地做中序遍历，用变量 pre 保存刚访问过的结点值（初值取 0，小于所有正整数）。访问某结点时若其值 ≤ pre，说明中序序列不是严格递增，返回 false；否则令 pre 等于该值继续遍历。遍历完成未发现逆序则返回 true。",
     "（2）算法实现：\n```c\n#include <stdbool.h>\n\nstatic bool inOrder(SqBiTree *bt, int k, int *pre)\n{\n    if (k >= bt->ElemNum || bt->SqBiTNode[k] == -1)\n        return true;                          // 空子树\n    if (!inOrder(bt, 2 * k + 1, pre))         // 左子树\n        return false;\n    if (bt->SqBiTNode[k] <= *pre)             // 中序序列不严格递增\n        return false;\n    *pre = bt->SqBiTNode[k];                  // 记录前驱值\n    return inOrder(bt, 2 * k + 2, pre);       // 右子树\n}\n\nbool isBST(SqBiTree bt)\n{\n    int pre = 0;                              // 结点值均为正整数\n    return inOrder(&bt, 0, &pre);\n}\n```",
     "复杂度：每个数组元素至多访问一次，时间复杂度 $O(n)$（$n$ 为 ElemNum）；递归栈深度等于树高，空间复杂度 $O(h)$，最坏 $O(n)$。也可以从后向前扫描数组，为每个结点维护子树的最小值和最大值，实现非递归判定。"
    ],
    "keyPoints": [
     "二叉树的顺序存储下标关系",
     "二叉搜索树的中序遍历有序性"
    ],
    "difficulty": "中等",
    "tags": [
     "2022真题",
     "408",
     "数据结构"
    ],
    "hasFigure": true
   },
   {
    "id": "408-2022-42",
    "paperQuestionNumber": 42,
    "score": 10,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "排序·堆排序（Top-K 问题）",
    "type": "analysis",
    "question": "（10分）现有 $n (n > 100000)$ 个数保存在一维数组 M 中，需要查找 M 中最小的10个数。请回答下列问题。\n\n（1）设计一个完成上述查找任务的算法，要求平均情况下的比较次数尽可能少，简述其算法思想（不需要程序实现）。\n（2）说明你所设计的算法平均情况下的时间复杂度和空间复杂度。",
    "correctAnswer": "维护一个容量为 10 的大根堆（或有序数组）保存当前最小的 10 个数，扫描 M 时只有比堆顶小的元素才替换堆顶并调整；平均时间复杂度 $O(n)$，空间复杂度 $O(1)$。",
    "explanation": "只需求最小的 10 个数，不必把全部 $n$ 个数排序。用一个只保存 10 个元素的大根堆，堆顶是这 10 个数中最大的，任何不小于堆顶的数都不可能进入最小的 10 个。由于 $n\\gg10$，绝大多数元素只与堆顶比较一次就被丢弃。",
    "steps": [
     "（1）算法思想：取 M 的前 10 个元素建立大根堆 H（或把 H 初始化为 10 个“最大值”）。依次扫描其余元素 s：若 s 不小于堆顶，直接丢弃；若 s 小于堆顶，用 s 替换堆顶并向下调整，使 H 重新成为大根堆。扫描结束后 H 中的 10 个元素就是 M 中最小的 10 个数。（也可用长度为 10 的升序数组 A，只在 s<A[9] 时把 s 插入适当位置并丢弃原 A[9]。）",
     "（2）复杂度：每个元素至少与堆顶比较 1 次，替换时调整一次堆的代价为 $O(\\log10)=O(1)$，所以总时间复杂度为 $O(n)$，平均比较次数约为 $n$ 加上少量调整开销；只使用固定大小（10 个元素）的辅助空间，空间复杂度为 $O(1)$。"
    ],
    "keyPoints": [
     "Top-K 问题",
     "大根堆",
     "时间与空间复杂度"
    ],
    "difficulty": "中等",
    "tags": [
     "2022真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2022-43",
    "paperQuestionNumber": 43,
    "score": 15,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "中央处理器·数据通路与控制信号",
    "type": "analysis",
    "question": "（15分）某 CPU 中部分数据通路如题43图所示，其中，GPRs 为通用寄存器组，FR 为标志寄存器，用于存放 ALU 产生的标志信息；带箭头虚线表示控制信号，如控制信号 Read、Write 分别表示主存读、主存写，MDRin 表示内部总线上数据写入 MDR，MDRout 表示 MDR 的内容读到内部总线。\n\n【图】题43图（单总线 CPU 数据通路）：CPU 内部有一条双向内部总线，CPU 外部为系统总线，主存储器挂在系统总线上。MAR 由 MARin 控制从内部总线接收数据，输出接系统总线（地址）；MDR 与系统总线双向相连，由 MDRin 控制从内部总线写入，经 MDRout 控制的三态门输出到内部总线。PC 由 PCin 控制写入、经 PCout 三态门输出到内部总线。IR 由 IRin 控制从内部总线写入，其输出“送CU等部件”。暂存器 Y 由 Yin 控制从内部总线写入，Y 的输出接 ALU 的 A 端（16 位）；ALU 的 B 端（16 位）直接接内部总线；ALU 由 ALUop 控制，输出 F（16 位）写入暂存器 Z，Z 经 Zout 三态门输出到内部总线；ALU 产生的标志送入标志寄存器 FR（分格为 SF、OF、…）。通用寄存器组 GPRs 由 GPRin 控制写入、经 GPRout 三态门输出到内部总线，有 4 位的读寄存器编号输入 rs 和 4 位的写寄存器编号输入 rd。Read、Write 为主存读、写控制信号（虚线箭头为控制信号）。\n\n请回答下列问题。\n\n（1）设 ALU 的输入端 A、B 及输出端 F 的最高位分别为 $A_{15}$、$B_{15}$ 及 $F_{15}$，FR 中的符号标志和溢出标志分别为 SF 和 OF，则 SF 的逻辑表达式是什么？A 加 B、A 减 B 时 OF 的逻辑表达式分别是什么？要求逻辑表达式的输入变量为 $A_{15}$、$B_{15}$ 及 $F_{15}$。\n（2）为什么要设置暂存器 Y 和 Z？\n（3）若 GPRs 的输入端 rs、rd 分别为所读、写的通用寄存器的编号，则 GPRs 中最多有多少个通用寄存器？rs 和 rd 来自图中的哪个寄存器？已知 GPRs 内部有一个地址译码器和一个多路选择器，rd 应连接地址译码器还是多路选择器？\n（4）取指令阶段（不考虑 PC 增量操作）的控制信号序列是什么？若从发出主存读命令到主存读出数据并传送到 MDR 共需5个时钟周期，则取指令阶段至少需要几个时钟周期？\n（5）图中控制信号由什么部件产生？图中哪些寄存器的输出信号会连到该部件的输入端？",
    "correctAnswer": "（1）$SF=F_{15}$；加法 $OF=\\overline{A_{15}}\\,\\overline{B_{15}}F_{15}+A_{15}B_{15}\\overline{F_{15}}$；减法 $OF=\\overline{A_{15}}B_{15}F_{15}+A_{15}\\overline{B_{15}}\\,\\overline{F_{15}}$。（2）单总线每次只能传一个数据，Y 暂存 ALU 的一个输入、Z 暂存 ALU 的输出。（3）最多 16 个通用寄存器；rs、rd 来自 IR；rd 接地址译码器。（4）① PCout，MARin；② Read；③ MDRout，IRin；至少 7 个时钟周期。（5）由控制部件（CU）产生；IR 和 FR 的输出连到 CU。",
    "explanation": "补码加法溢出的条件是两个同号数相加得到异号结果；减法 A−B 相当于 A+(−B)，溢出条件是 A 与 B 异号且结果符号与 A 不同。单总线结构中一个时钟周期总线上只能有一个数据，所以 ALU 的一个输入和输出都要暂存。",
    "steps": [
     "（1）符号标志就是结果的最高位：$SF=F_{15}$。A 加 B 时，两个正数相加得负数或两个负数相加得正数即溢出：$OF=\\overline{A_{15}}\\,\\overline{B_{15}}F_{15}+A_{15}B_{15}\\overline{F_{15}}$。A 减 B 时，正数减负数得负数或负数减正数得正数即溢出：$OF=\\overline{A_{15}}B_{15}F_{15}+A_{15}\\overline{B_{15}}\\,\\overline{F_{15}}$。",
     "（2）CPU 内部为单总线结构，同一时刻总线上只能传送一个数据，而 ALU 运算需要同时提供两个操作数并输出结果。因此先用 Y 暂存一个操作数，另一个操作数经总线直接送 B 端；运算结果先存入 Z，下一个周期再经总线送往目的地。",
     "（3）rs、rd 均为 4 位，GPRs 最多 $2^4=16$ 个寄存器。寄存器编号来自指令中的字段，即指令寄存器 IR。写寄存器时要根据 rd 选中某个寄存器使其接收数据，所以 rd 连地址译码器；读寄存器时用 rs 控制多路选择器选出某个寄存器的内容。",
     "（4）取指令控制信号序列：① PCout，MARin（PC→MAR）；② Read（启动主存读，数据经系统总线送入 MDR）；③ MDRout，IRin（MDR→IR）。①、③各 1 个时钟周期，②需 5 个时钟周期，共至少 7 个时钟周期。",
     "（5）控制信号由控制部件（控制器 CU）产生。CU 要根据指令操作码等字段和运算结果标志产生控制信号，所以 IR 和 FR 的输出要连到 CU 的输入端。"
    ],
    "keyPoints": [
     "溢出标志与符号标志的逻辑表达式",
     "单总线结构中暂存器的作用",
     "寄存器堆的译码与选择",
     "取指令的微操作序列",
     "控制器的输入"
    ],
    "difficulty": "困难",
    "tags": [
     "2022真题",
     "408",
     "计算机组成原理"
    ],
    "hasFigure": true
   },
   {
    "id": "408-2022-44",
    "paperQuestionNumber": 44,
    "score": 8,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "输入输出系统·磁盘与 DMA",
    "type": "analysis",
    "question": "（8分）假设某磁盘驱动器中有4个双面盘片，每个盘面有20 000个磁道，每个磁道有500个扇区，每个扇区可记录512字节的数据，盘片转速为7 200 r/m（转/分），平均寻道时间为5 ms。请回答下列问题。\n\n（1）每个扇区包含数据及其地址信息，地址信息分为3个字段。这3个字段的名称各是什么？对于该磁盘，各字段至少占多少位？\n（2）一个扇区的平均访问时间约为多少？\n（3）若采用周期挪用 DMA 方式进行磁盘与主机之间的数据传送，磁盘控制器中的数据缓冲区大小为64位，则在一个扇区读写过程中，DMA 控制器向 CPU 发送了多少次总线请求？若 CPU 检测到 DMA 控制器的总线请求信号时也需要访问主存，则 DMA 控制器是否可以获得总线使用权？为什么？",
    "correctAnswer": "（1）柱面号（磁道号）15 位、磁头号（盘面号）3 位、扇区号 9 位；（2）约 9.18 ms；（3）64 次；可以获得总线使用权，因为 DMA 请求优先级高于 CPU，磁盘数据必须按时传送否则会丢失。",
    "explanation": "扇区地址由柱面号、磁头号、扇区号组成，位数由各自数量取对数上取整。平均访问时间 = 平均寻道时间 + 平均旋转延迟（半圈）+ 传输一个扇区的时间。周期挪用 DMA 每填满一次缓冲区就请求一次总线。",
    "steps": [
     "（1）三个字段为柱面号（磁道号）、磁头号（盘面号）、扇区号。每面 20 000 个磁道需 $\\lceil\\log_220000\\rceil=15$ 位；4 个双面盘片共 8 个盘面需 3 位；每道 500 个扇区需 $\\lceil\\log_2500\\rceil=9$ 位。",
     "（2）转一圈时间 $60/7200\\text{ s}\\approx8.33$ ms，平均旋转延迟约 4.17 ms，读一个扇区的传输时间约 $8.33/500\\approx0.017$ ms。平均访问时间约 $5+4.17+0.017\\approx9.18$ ms。",
     "（3）一个扇区 512 B=4096 位，缓冲区每次 64 位，需要 $4096/64=64$ 次总线请求。即使 CPU 同时要访存，DMA 控制器也能获得总线：周期挪用方式中 DMA 请求的优先级高于 CPU，因为磁盘数据一旦开始读写就必须按时传送，否则缓冲区数据会被覆盖而丢失；CPU 访存晚一点只会稍有延迟。"
    ],
    "keyPoints": [
     "磁盘地址格式",
     "磁盘平均访问时间",
     "周期挪用 DMA"
    ],
    "difficulty": "中等",
    "tags": [
     "2022真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2022-45",
    "paperQuestionNumber": 45,
    "score": 7,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "文件管理·索引节点与目录",
    "type": "analysis",
    "question": "（7分）某文件系统的磁盘块大小为4 KB，目录项由文件名和索引节点号构成，每个索引节点占256字节，其中包含直接地址项10个，一级、二级和三级间接地址项各1个，每个地址项占4字节。该文件系统中子目录 stu 的结构如题45（a）图所示，stu 包含子目录 course 和文件 doc，course 子目录包含文件 course1 和 course2。各文件的文件名、索引节点号、占用磁盘块的块号如题45（b）图所示。\n\n【图】题45（a）图：目录树 stu 下有子目录 course 和文件 doc；course 下有文件 course1 和 course2。\n\n题45（b）图：\n\n| 文件名 | 索引节点号 | 磁盘块号 |\n|---|---|---|\n| stu | 1 | 10 |\n| course | 2 | 20 |\n| course1 | 10 | 30 |\n| course2 | 100 | 40 |\n| doc | 10 | $x$ |\n\n请回答下列问题。\n\n（1）目录文件 stu 中每个目录项的内容是什么？\n（2）文件 doc 占用的磁盘块的块号 $x$ 的值是多少？\n（3）若目录文件 course 的内容已在内存，则打开文件 course1 并将其读入内存，需要读几个磁盘块？说明理由。\n（4）若文件 course2 的大小增长到6 MB，则为了存取 course2 需要使用该文件索引节点的哪几级间接地址项？说明理由。",
    "correctAnswer": "（1）stu 有两个目录项：〈course，2〉和〈doc，10〉；（2）$x=30$；（3）需读 2 个磁盘块：course1 的索引节点所在块和其数据块 30；（4）需要使用一级和二级间接地址项。",
    "explanation": "目录项只含文件名和索引节点号。doc 与 course1 的索引节点号相同，说明二者是同一个文件的硬链接，指向相同的磁盘块。6 MB 文件占 1536 块，超过直接地址加一级间接能表示的 1034 块。",
    "steps": [
     "（1）目录文件 stu 中的每个目录项由文件名和索引节点号组成：〈course，2〉，〈doc，10〉。",
     "（2）doc 的索引节点号为 10，与 course1 相同，二者共享同一个索引节点（硬链接），所以 doc 占用的磁盘块也是 30，即 $x=30$。",
     "（3）course 目录内容已在内存，可直接查到 course1 的索引节点号 10；打开时先读入 10 号索引节点所在的磁盘块（1 块），再根据其中的直接地址读入数据块 30（1 块），共需读 2 个磁盘块。",
     "（4）一个磁盘块可存 $4\\text{ KB}/4\\text{ B}=1024$ 个地址。6 MB 文件占 $6\\text{ MB}/4\\text{ KB}=1536$ 块。直接地址可表示 10 块，加一级间接共 $10+1024=1034$ 块，不足 1536；再加二级间接可表示 $1034+1024^2$ 块，足够。所以需要使用一级和二级间接地址项。"
    ],
    "keyPoints": [
     "目录项结构",
     "硬链接（共享索引节点）",
     "打开文件的磁盘访问次数",
     "多级间接索引"
    ],
    "difficulty": "中等",
    "tags": [
     "2022真题",
     "408",
     "操作系统"
    ],
    "hasFigure": true
   },
   {
    "id": "408-2022-46",
    "paperQuestionNumber": 46,
    "score": 8,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "进程管理·信号量实现同步",
    "type": "analysis",
    "question": "（8分）某进程的两个线程 T1 和 T2 并发执行 A、B、C、D、E 和 F 共6个操作，其中 T1 执行 A、E 和 F，T2 执行 B、C 和 D。题46图表示上述6个操作的执行顺序所必须满足的约束：C 在 A 和 B 完成后执行，D 和 E 在 C 完成后执行，F 在 E 完成后执行。请使用信号量的 wait()、signal() 操作描述 T1 和 T2 之间的同步关系，并说明所用信号量的作用及其初值。\n\n【图】题46图（前驱图）：A→C，B→C，C→D，C→E，E→F。",
    "correctAnswer": "设 S_AC=0（A 完成后通知 C）、S_CE=0（C 完成后通知 E）。T1：A；signal(S_AC)；wait(S_CE)；E；F。T2：B；wait(S_AC)；C；signal(S_CE)；D。",
    "explanation": "同一线程内的操作按顺序执行，自然满足先后关系（B 在 C 前、C 在 D 前、E 在 F 前）。只有跨线程的前驱关系需要信号量：A（T1）→C（T2）以及 C（T2）→E（T1），各用一个初值为 0 的信号量。",
    "steps": [
     "信号量：S_AC 初值 0，表示 A 是否已完成，用于 A 与 C 之间的同步；S_CE 初值 0，表示 C 是否已完成，用于 C 与 E 之间的同步。",
     "```text\nSemaphore S_AC = 0;\nSemaphore S_CE = 0;\n\nT1:                 T2:\n    A;                  B;\n    signal(S_AC);       wait(S_AC);   // 等 A 完成\n    wait(S_CE);         C;\n    E;                  signal(S_CE); // 通知 E 可执行\n    F;                  D;\n```",
     "B 在 T2 中先于 C 执行，C 先于 D；E 先于 F 在 T1 中顺序保证，均无需额外信号量。"
    ],
    "keyPoints": [
     "信号量实现前驱关系",
     "线程间同步"
    ],
    "difficulty": "简单",
    "tags": [
     "2022真题",
     "408",
     "操作系统"
    ],
    "hasFigure": true
   },
   {
    "id": "408-2022-47",
    "paperQuestionNumber": 47,
    "score": 9,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "网络综合·以太网/DHCP/802.11",
    "type": "analysis",
    "question": "（9分）某网络拓扑如题47图所示，R 为路由器，S 为以太网交换机，AP 是802.11接入点，路由器的 E0 接口和 DHCP 服务器的 IP 地址配置如图中所示；H1 与 H2 属于同一个广播域，但不属于同一个冲突域；H2 和 H3 属于同一个冲突域；H4 和 H5 已经接入网络，并通过 DHCP 动态获取了 IP 地址。现有路由器、100BaseT 以太网交换机和100BaseT 集线器（Hub）三类设备各若干台。\n\n【图】题47图：路由器 R 一侧连 Internet；R 的 E0 接口（192.168.0.1/25，00-11-11-11-11-A1）连接以太网交换机 S，S 上还连有 DHCP 服务器（192.168.0.2/25，00-11-11-11-11-B1）和 802.11 接入点 AP（00-11-11-11-11-C1）；笔记本 H4（192.168.0.3/25，00-11-11-11-11-D1）和 H5（192.168.0.4/25，00-11-11-11-11-E1）通过无线接入 AP。R 的另一个接口向下连接“设备1”，设备1 连接主机 H1 和“设备2”，设备2 连接主机 H2 和 H3。\n\n（1）设备1和设备2应该分别选择哪类设备？\n（2）若信号传播速率为 $2 \\times 10^8$ m/s，以太网最小帧长为64 B，信号通过设备2时会产生额外的1.51 μs的时间延迟，则 H2 与 H3 之间可以相距的最远距离是多少？\n（3）在 H4 通过 DHCP 动态获取 IP 地址过程中，H4 首先发送了 DHCP 报文 M，M 是哪种 DHCP 报文？路由器 E0 接口能否收到封装 M 的以太网帧？S 向 DHCP 服务器转发的封装 M 的以太网帧的目的 MAC 地址是什么？\n（4）若 H4 向 H5 发送一个 IP 分组 P，则 H5 收到的封装 P 的802.11帧的地址1、地址2和地址3分别是什么？",
    "correctAnswer": "（1）设备1为 100BaseT 以太网交换机，设备2为 100BaseT 集线器；（2）210 m；（3）M 为 DHCP 发现（DISCOVER）报文，E0 能收到；目的 MAC 为 FF-FF-FF-FF-FF-FF；（4）地址1=00-11-11-11-11-E1，地址2=00-11-11-11-11-C1，地址3=00-11-11-11-11-D1。",
    "explanation": "交换机隔离冲突域但不隔离广播域，集线器两者都不隔离，路由器两者都隔离。CSMA/CD 要求最短帧的发送时间不小于往返传播时间与设备额外延迟之和。DHCP 发现报文是广播。AP 转发给无线站点的帧中，地址1是接收方、地址2是发送方（AP）、地址3是源站。",
    "steps": [
     "（1）H1 与 H2 在同一广播域但不同冲突域，设备1应为交换机；H2 与 H3 在同一冲突域，设备2应为集线器。",
     "（2）100 Mb/s 下发送 64 B 最短帧需 $512/(100\\times10^6)=5.12$ μs。设最远距离为 $D$，信号往返一次经过设备2两次：$5.12\\text{ μs}=2D/(2\\times10^8)+2\\times1.51\\text{ μs}$，得 $2D/(2\\times10^8)=2.1$ μs，$D=210$ m。",
     "（3）H4 获取地址时首先广播 DHCP 发现（DISCOVER）报文 M。封装 M 的帧目的 MAC 为广播地址，交换机 S 会把它泛洪到所有其他端口，路由器 E0 接口能收到；S 转发给 DHCP 服务器的帧目的 MAC 仍是 FF-FF-FF-FF-FF-FF。",
     "（4）H4 发给 H5 的分组由 AP 转发。AP 发往 H5 的 802.11 帧：地址1（接收方）为 H5 的 MAC 00-11-11-11-11-E1，地址2（发送方）为 AP 的 MAC 00-11-11-11-11-C1，地址3（源地址）为 H4 的 MAC 00-11-11-11-11-D1。"
    ],
    "keyPoints": [
     "冲突域与广播域",
     "CSMA/CD 最短帧长与最远距离",
     "DHCP 发现报文",
     "802.11 帧地址字段"
    ],
    "difficulty": "中等",
    "tags": [
     "2022真题",
     "408",
     "计算机网络"
    ],
    "hasFigure": true
   }
  ]
 },
 {
  "id": "paper-408-2021",
  "year": 2021,
  "domain": "cs_408",
  "category": "408",
  "paperType": "real",
  "badgeLabel": "2021 全国统考",
  "title": "2021 年全国硕士研究生招生考试 · 408 计算机学科专业基础真题",
  "subtitle": "全国统考 · 代码 408 · 满分 150 分 · 180 分钟",
  "totalScore": 150,
  "durationMinutes": 180,
  "description": "2021 年408全国统考真题整卷，共 47 题，含答案与逐题解析。",
  "isRecalled": false,
  "sources": [
   "https://github.com/DzmingLi/408-official-resources/blob/HEAD/历年真题+参考解答/2021/2021.typ",
   "https://github.com/DzmingLi/408-official-resources/blob/HEAD/历年真题+参考解答/2021/2021-答案.typ",
   "https://github.com/neville-studio/408-exam-paper/blob/HEAD/papers-rebuild/2021.pdf",
   "https://github.com/neville-studio/408-exam-paper/blob/HEAD/answers/2021-answer.pdf",
   "https://csgraduates.com/study_methods/408quiz/2021/"
  ],
  "questions": [
   {
    "id": "408-2021-01",
    "paperQuestionNumber": 1,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "线性表·循环链表",
    "type": "choice",
    "question": "已知头指针 h 指向一个带头结点的非空单循环链表，结点结构为 【data | next】，其中 next 是指向直接后继结点的指针，p 是尾指针，q 是临时指针。现要删除该链表的第一个元素，正确的语句序列是",
    "options": [
     "A. `h->next = h->next->next; q = h->next; free(q);`",
     "B. `q = h->next; h->next = h->next->next; free(q);`",
     "C. `q = h->next; h->next = q->next; if(p != q)p = h; free(q);`",
     "D. `q = h->next; h->next = q->next; if(p == q)p = h; free(q);`"
    ],
    "correctAnswer": "D",
    "explanation": "删除首元结点要先用 q 记住它，再让头结点的 next 越过它，最后释放 q。特殊情况是表中只有一个元素，此时首元结点同时是尾结点（p==q），删除后尾指针必须改回指向头结点 h，否则 p 成为悬空指针。A 先改指针后取 q，释放的是第二个结点；B 未处理尾指针；C 的条件写反。故选 D。",
    "keyPoints": [
     "带头结点单循环链表的删除",
     "尾指针维护"
    ],
    "difficulty": "简单",
    "tags": [
     "2021真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2021-02",
    "paperQuestionNumber": 2,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "栈与队列·受限双端队列",
    "type": "choice",
    "question": "已知初始为空的队列 Q 的一端仅能进行入队操作，另外一端既能进行入队操作又能进行出队操作。若 Q 的入队序列是1，2，3，4，5，则不能得到的出队序列是",
    "options": [
     "A. 5，4，3，1，2",
     "B. 5，3，1，2，4",
     "C. 4，2，1，3，5",
     "D. 4，1，3，2，5"
    ],
    "correctAnswer": "D",
    "explanation": "出队只能在“两端都能入队”的那一端进行，另一端只能入队，因此新入队元素只能放到当前队列的最前或最后。D 要先输出 4，则 1、2、3 已在队中，随后要连续输出 1、3、2，这要求 3 夹在 1 和 2 之间；但 3 入队时只能放在两端，不可能插到 1、2 之间。A、B、C 都能构造出入队方案，故选 D。",
    "keyPoints": [
     "输入受限/输出受限的双端队列",
     "出队序列判定"
    ],
    "difficulty": "中等",
    "tags": [
     "2021真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2021-03",
    "paperQuestionNumber": 3,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "数组·多维数组存储",
    "type": "choice",
    "question": "已知二维数组 A 按行优先方式存储，每个元素占用1个存储单元。若元素 A[0][0] 的存储地址是100，A[3][3] 的存储地址是220，则元素 A[5][5] 的存储地址是",
    "options": [
     "A. 295",
     "B. 300",
     "C. 301",
     "D. 306"
    ],
    "correctAnswer": "B",
    "explanation": "设每行 $n$ 个元素，行优先时 $LOC(A[i][j])=100+i\\cdot n+j$。由 $100+3n+3=220$ 得 $n=39$，于是 $LOC(A[5][5])=100+5\\times39+5=300$。故选 B。",
    "keyPoints": [
     "行优先地址计算"
    ],
    "difficulty": "简单",
    "tags": [
     "2021真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2021-04",
    "paperQuestionNumber": 4,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "树与森林·森林与二叉树的转换",
    "type": "choice",
    "question": "某森林 $F$ 对应的二叉树为 $T$，若 $T$ 的先序遍历序列是 a，b，d，c，e，g，f，中序遍历序列是 b，d，a，e，g，c，f，则 $F$ 中树的棵数是",
    "options": [
     "A. 1",
     "B. 2",
     "C. 3",
     "D. 4"
    ],
    "correctAnswer": "C",
    "explanation": "由先序首元素 a 为根，中序中 a 左边是 {b,d}、右边是 {e,g,c,f}。右子树先序为 c,e,g,f，可知 a 的右孩子为 c，c 的中序右侧只有 f，于是 c 的右孩子为 f。森林转二叉树时各棵树的根沿根结点的右链串起来，右链为 a→c→f，所以森林中有 3 棵树。故选 C。",
    "keyPoints": [
     "由先序和中序确定二叉树",
     "森林的二叉树表示中根的右链"
    ],
    "difficulty": "中等",
    "tags": [
     "2021真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2021-05",
    "paperQuestionNumber": 5,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "树·哈夫曼树",
    "type": "choice",
    "question": "若某二叉树有5个叶结点，其权值分别为10，12，16，21，30，则其最小的带权路径长度（WPL）是",
    "options": [
     "A. 89",
     "B. 200",
     "C. 208",
     "D. 289"
    ],
    "correctAnswer": "B",
    "explanation": "按哈夫曼算法每次合并最小的两个权值：10+12=22，16+21=37，22+30=52，37+52=89。WPL 等于所有新生成结点权值之和：22+37+52+89=200。故选 B。",
    "keyPoints": [
     "哈夫曼树构造",
     "WPL 计算"
    ],
    "difficulty": "简单",
    "tags": [
     "2021真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2021-06",
    "paperQuestionNumber": 6,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "查找·平衡二叉树（AVL）",
    "type": "choice",
    "question": "给定平衡二叉树如下图所示，插入关键字23后，根中的关键字是\n\n【图】平衡二叉树：根结点 20；20 的左孩子为 16，右孩子为 30；30 的左孩子为 25，右孩子为 40（16、25、40 为叶结点）。",
    "options": [
     "A. 16",
     "B. 20",
     "C. 23",
     "D. 25"
    ],
    "correctAnswer": "D",
    "explanation": "23 插入后成为 25 的左孩子。此时根 20 的左子树高 1、右子树高 3，根失衡；插入位置在根的右孩子 30 的左子树中，属于 RL 型。先对 30 做右旋使 25 上升，再对 20 做左旋，25 成为新根，左孩子 20（带 16、23），右孩子 30（带 40）。故根中关键字为 25，选 D。",
    "keyPoints": [
     "AVL 插入",
     "RL 型旋转"
    ],
    "difficulty": "中等",
    "tags": [
     "2021真题",
     "408",
     "数据结构"
    ],
    "hasFigure": true
   },
   {
    "id": "408-2021-07",
    "paperQuestionNumber": 7,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "图·拓扑排序",
    "type": "choice",
    "question": "给定如下有向图，该图的拓扑有序序列的个数是\n\n【图】有向图共 6 个顶点 A、B、C、D、E、F，有向边为：A→B，A→F，B→C，B→D，B→F，C→D，D→E，D→F，E→F。",
    "options": [
     "A. 1",
     "B. 2",
     "C. 3",
     "D. 4"
    ],
    "correctAnswer": "A",
    "explanation": "每一步只看入度为 0 的顶点：开始只有 A；删去 A 后只有 B 入度为 0；接着只有 C；之后只有 D；再之后只有 E；最后是 F。每一步候选都唯一，拓扑序列只有 A,B,C,D,E,F 一个。故选 A。",
    "keyPoints": [
     "拓扑排序",
     "拓扑序列唯一性"
    ],
    "difficulty": "简单",
    "tags": [
     "2021真题",
     "408",
     "数据结构"
    ],
    "hasFigure": true
   },
   {
    "id": "408-2021-08",
    "paperQuestionNumber": 8,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "图·最短路径（Dijkstra）",
    "type": "choice",
    "question": "使用 Dijkstra 算法求下图中从顶点1到其余各顶点的最短路径，将当前找到的从顶点1到顶点2、3、4、5的最短路径长度保存在数组 dist 中，求出第二条最短路径后，dist 中的内容更新为\n\n【图】带权有向图共 5 个顶点 1～5，有向边及权值为：1→2(26)，1→3(3)，1→5(6)，5→2(15)，5→3(6)，5→4(8)，4→2(1)，4→3(6)，3→2(22)。",
    "options": [
     "A. 26，3，14，6",
     "B. 25，3，14，6",
     "C. 21，3，14，6",
     "D. 15，3，14，6"
    ],
    "correctAnswer": "C",
    "explanation": "初始 dist(2,3,4,5)=(26,3,∞,6)。第一条最短路径为 1→3，长 3，经 3 松弛：到 2 为 3+22=25，dist=(25,3,∞,6)。第二条最短路径为 1→5，长 6，经 5 松弛：到 2 为 6+15=21，到 4 为 6+8=14，dist=(21,3,14,6)。故选 C。",
    "keyPoints": [
     "Dijkstra 算法过程",
     "dist 数组更新"
    ],
    "difficulty": "中等",
    "tags": [
     "2021真题",
     "408",
     "数据结构"
    ],
    "hasFigure": true
   },
   {
    "id": "408-2021-09",
    "paperQuestionNumber": 9,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "查找·B 树",
    "type": "choice",
    "question": "在一棵高度为3的3阶 B 树中，根为第1层，若第2层中有4个关键字，则该树的结点个数最多是",
    "options": [
     "A. 11",
     "B. 10",
     "C. 9",
     "D. 8"
    ],
    "correctAnswer": "A",
    "explanation": "3 阶 B 树每个结点有 1～2 个关键字。要使结点最多，应让第 2 层结点尽量多、每个结点尽量“分叉多”。若第 2 层有 3 个结点（关键字分布 2,1,1），根需有 2 个关键字，第 3 层叶结点数为 3+2+2=7，共 1+3+7=11 个结点；第 2 层若只有 2 个结点（2,2），总数为 1+2+6=9。第 2 层不可能有 4 个结点（根至多 3 个孩子）。所以最多 11 个，选 A。",
    "keyPoints": [
     "B 树结点关键字个数限制",
     "B 树结点数估算"
    ],
    "difficulty": "中等",
    "tags": [
     "2021真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2021-10",
    "paperQuestionNumber": 10,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "排序·基数排序",
    "type": "choice",
    "question": "设数组 S[] = {93，946，372，9，146，151，301，485，236，327，43，892}，采用最低位优先（LSD）基数排序将 S 排列成升序序列。第1趟分配、收集后，元素372之前、之后紧邻的元素分别是",
    "options": [
     "A. 43，892",
     "B. 236，301",
     "C. 301，892",
     "D. 485，301"
    ],
    "correctAnswer": "C",
    "explanation": "第 1 趟按个位分配：个位 1：151,301；个位 2：372,892；个位 3：93,43；个位 5：485；个位 6：946,146,236；个位 7：327；个位 9：9。按桶顺序收集得 151,301,372,892,93,…，所以 372 前后分别是 301 和 892，选 C。",
    "keyPoints": [
     "LSD 基数排序",
     "分配与收集"
    ],
    "difficulty": "简单",
    "tags": [
     "2021真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2021-11",
    "paperQuestionNumber": 11,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "排序·堆",
    "type": "choice",
    "question": "将关键字6，9，1，5，8，4，7依次插入到初始为空的大根堆 H 中，得到的 H 是",
    "options": [
     "A. 9，8，7，6，5，4，1",
     "B. 9，8，7，5，6，1，4",
     "C. 9，8，7，5，6，4，1",
     "D. 9，6，7，5，8，4，1"
    ],
    "correctAnswer": "B",
    "explanation": "逐个插入并上浮：6；插 9 与 6 交换 → 9,6；插 1 → 9,6,1；插 5（父为 6）→ 9,6,1,5；插 8（父为 6）交换 → 9,8,1,5,6；插 4（父为 1）交换 → 9,8,4,5,6,1；插 7（父为 4）交换 → 9,8,7,5,6,1,4。故选 B。",
    "keyPoints": [
     "堆的插入（向上调整）"
    ],
    "difficulty": "简单",
    "tags": [
     "2021真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2021-12",
    "paperQuestionNumber": 12,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "计算机系统概述·性能指标",
    "type": "choice",
    "question": "2017年公布的全球超级计算机 TOP 500 排名中，我国“神威·太湖之光”超级计算机蝉联第一，其浮点运算速度为93.0146 PFLOPS，说明该计算机每秒钟内完成的浮点操作次数约为",
    "options": [
     "A. $9.3 \\times 10^{13}$ 次",
     "B. $9.3 \\times 10^{15}$ 次",
     "C. 9.3千万亿次",
     "D. 9.3亿亿次"
    ],
    "correctAnswer": "D",
    "explanation": "P 表示 $10^{15}$，93.0146 PFLOPS ≈ $9.3\\times10^{16}$ 次/秒。中文计数中“亿亿”为 $10^{8}\\times10^{8}=10^{16}$，因此约为 9.3 亿亿次。A、B 数量级不对，“千万亿”是 $10^{15}$。故选 D。",
    "keyPoints": [
     "FLOPS 与数量级换算"
    ],
    "difficulty": "简单",
    "tags": [
     "2021真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2021-13",
    "paperQuestionNumber": 13,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "数据的表示·补码与无符号数",
    "type": "choice",
    "question": "已知带符号整数用补码表示，变量 $x$、$y$、$z$ 的机器数分别为 FFFDH、FFDFH、7FFCH，下列结论中，正确的是",
    "options": [
     "A. 若 $x$、$y$ 和 $z$ 为无符号整数，则 $z<x<y$",
     "B. 若 $x$、$y$ 和 $z$ 为无符号整数，则 $x<y<z$",
     "C. 若 $x$、$y$ 和 $z$ 为带符号整数，则 $x<y<z$",
     "D. 若 $x$、$y$ 和 $z$ 为带符号整数，则 $y<x<z$"
    ],
    "correctAnswer": "D",
    "explanation": "作无符号数：x=FFFDH=65533，y=FFDFH=65503，z=7FFCH=32764，有 z<y<x，A、B 都错。作补码带符号数：x=−3，y=−33，z=32764，有 y<x<z。故选 D。",
    "keyPoints": [
     "补码真值",
     "无符号数比较"
    ],
    "difficulty": "简单",
    "tags": [
     "2021真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2021-14",
    "paperQuestionNumber": 14,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "数据的表示·IEEE 754 浮点数",
    "type": "choice",
    "question": "下列数值中，不能用 IEEE 754 浮点格式精确表示的是",
    "options": [
     "A. 1.2",
     "B. 1.25",
     "C. 2.0",
     "D. 2.5"
    ],
    "correctAnswer": "A",
    "explanation": "1.25=1.01B，2.0=1.0B×2，2.5=1.01B×2，都能用有限位尾数精确表示。1.2 的小数部分 0.2 转成二进制是无限循环小数 0.001100110011…，有限位的 IEEE 754 尾数无法精确表示。故选 A。",
    "keyPoints": [
     "十进制小数转二进制",
     "浮点数精度"
    ],
    "difficulty": "简单",
    "tags": [
     "2021真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2021-15",
    "paperQuestionNumber": 15,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "存储器·主存容量扩展",
    "type": "choice",
    "question": "某计算机的存储器总线中有24位地址线和32位数据线，按字编址，字长为32位。若00 0000H～3F FFFFH为 RAM 区，则需要 $512\\text{K} \\times 8$ 位的 RAM 芯片数为",
    "options": [
     "A. 8",
     "B. 16",
     "C. 32",
     "D. 64"
    ],
    "correctAnswer": "C",
    "explanation": "按字编址、字长 32 位，地址 00 0000H～3F FFFFH 共 $2^{22}$ 个字，即 RAM 容量为 $2^{22}\\times32$ 位。芯片为 $2^{19}\\times8$ 位，需要的数量为 $(2^{22}/2^{19})\\times(32/8)=8\\times4=32$。故选 C。（若误按字节编址只会得到 8。）",
    "keyPoints": [
     "按字编址",
     "字位同时扩展的芯片数"
    ],
    "difficulty": "中等",
    "tags": [
     "2021真题",
     "408",
     "计算机组成原理"
    ],
    "answerNote": "题干录入差异：DzmingLi 官方大纲录入稿此处为“按字节编址”，而 neville-studio 重制卷及 csgraduates.com（已打开核对）等来源均为“按字编址”；官方答案 C（32 片）只与“按字编址”一致（按字节编址会得 8 片），故按“按字编址”录入。"
   },
   {
    "id": "408-2021-16",
    "paperQuestionNumber": 16,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "存储器·Cache",
    "type": "choice",
    "question": "若计算机主存地址为32位，按字节编址，Cache 数据区大小为32 KB，主存块大小为32 B，采用直接映射方式和回写（Write Back）策略，则 Cache 行的位数至少是",
    "options": [
     "A. 275",
     "B. 274",
     "C. 258",
     "D. 257"
    ],
    "correctAnswer": "A",
    "explanation": "Cache 行数 32 KB/32 B=1024，行号 10 位，块内地址 5 位，标记位数 32−10−5=17。回写策略需要 1 位修改（脏）位，另有 1 位有效位，数据 32 B=256 位。每行至少 256+17+1+1=275 位。故选 A。",
    "keyPoints": [
     "直接映射地址划分",
     "Cache 行的组成（有效位、脏位、标记、数据）"
    ],
    "difficulty": "中等",
    "tags": [
     "2021真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2021-17",
    "paperQuestionNumber": 17,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "指令系统·程序员可见寄存器",
    "type": "choice",
    "question": "下列寄存器中，汇编语言程序员可见的是\n\nⅠ．指令寄存器\nⅡ．微指令寄存器\nⅢ．基址寄存器\nⅣ．标志/状态寄存器",
    "options": [
     "A. 仅Ⅰ、Ⅱ",
     "B. 仅Ⅰ、Ⅳ",
     "C. 仅Ⅱ、Ⅳ",
     "D. 仅Ⅲ、Ⅳ"
    ],
    "correctAnswer": "D",
    "explanation": "汇编程序员能在指令中直接或间接使用的寄存器才算可见：基址寄存器可在寻址中使用，标志/状态寄存器可被条件转移等指令读取。指令寄存器 IR 与微指令寄存器属于控制器内部，对程序员透明。故选 D。",
    "keyPoints": [
     "ISA 可见寄存器"
    ],
    "difficulty": "简单",
    "tags": [
     "2021真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2021-18",
    "paperQuestionNumber": 18,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "中央处理器·数据通路",
    "type": "choice",
    "question": "下列关于数据通路的叙述中，**错误**的是",
    "options": [
     "A. 数据通路包含 ALU 等组合逻辑（操作）元件",
     "B. 数据通路包含寄存器等时序逻辑（状态）元件",
     "C. 数据通路不包含用于异常事件检测及响应的电路",
     "D. 数据通路中的数据流动路径由控制信号进行控制"
    ],
    "correctAnswer": "C",
    "explanation": "数据通路由操作元件（ALU 等组合逻辑）和状态元件（寄存器等时序逻辑）组成，数据在其中的流向由控制信号决定，A、B、D 均正确。像溢出、除零等异常需要在运算过程中检测，相关检测与响应电路也在数据通路中，C 的说法错误。故选 C。",
    "keyPoints": [
     "数据通路的组成",
     "异常检测电路"
    ],
    "difficulty": "简单",
    "tags": [
     "2021真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2021-19",
    "paperQuestionNumber": 19,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "总线·总线定时与传送方式",
    "type": "choice",
    "question": "下列关于总线的叙述中，**错误**的是",
    "options": [
     "A. 总线是在两个或多个部件之间进行数据交换的传输介质",
     "B. 同步总线由时钟信号定时，时钟频率不一定等于工作频率",
     "C. 异步总线由握手信号定时，一次握手过程完成一位数据交换",
     "D. 突发（Burst）传送总线事务可以在总线上连续传送多个数据"
    ],
    "correctAnswer": "C",
    "explanation": "异步总线采用握手（应答）方式定时，一次握手完成一次数据传送，传送的是一个数据（一个字或若干字节），而不是“一位”，C 错误。同步总线的工作频率可以是时钟频率的若干倍或分频；突发传送可在一次总线事务中连续传多个数据。故选 C。",
    "keyPoints": [
     "同步/异步总线",
     "突发传送"
    ],
    "difficulty": "简单",
    "tags": [
     "2021真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2021-20",
    "paperQuestionNumber": 20,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "输入输出系统·I/O 接口",
    "type": "choice",
    "question": "下列选项中，不属于 I/O 接口的是",
    "options": [
     "A. 磁盘驱动器",
     "B. 打印机适配器",
     "C. 网络控制器",
     "D. 可编程中断控制器"
    ],
    "correctAnswer": "A",
    "explanation": "打印机适配器、网络控制器（网卡）、可编程中断控制器都是连接主机与外设、在两者之间缓冲和转换信息的接口部件。磁盘驱动器是外部设备本身（存储介质及其驱动机构），不是 I/O 接口。故选 A。",
    "keyPoints": [
     "I/O 接口（设备控制器）与外设的区别"
    ],
    "difficulty": "简单",
    "tags": [
     "2021真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2021-21",
    "paperQuestionNumber": 21,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "输入输出系统·异常与中断",
    "type": "choice",
    "question": "异常事件在当前指令执行过程中进行检测，中断请求则在当前指令执行后进行检测。下列事件中，相应处理程序执行后，必须回到当前指令重新执行的是",
    "options": [
     "A. 系统调用",
     "B. 页缺失",
     "C. DMA 传送结束",
     "D. 打印机缺纸"
    ],
    "correctAnswer": "B",
    "explanation": "页缺失属于故障（fault），处理程序把页调入后必须回到引起缺页的那条指令重新执行。系统调用是陷阱，返回到下一条指令；DMA 传送结束和打印机缺纸是外部中断，在当前指令执行完后才响应，返回下一条指令。故选 B。",
    "keyPoints": [
     "故障类异常的返回点",
     "陷阱与中断的返回点"
    ],
    "difficulty": "中等",
    "tags": [
     "2021真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2021-22",
    "paperQuestionNumber": 22,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "输入输出系统·中断响应",
    "type": "choice",
    "question": "下列是关于多重中断系统中 CPU 响应中断的叙述，其中**错误**的是",
    "options": [
     "A. 仅在用户态（执行用户程序）下，CPU 才能检测和响应中断",
     "B. CPU 只有在检测到中断请求信号后，才会进入中断响应周期",
     "C. 进入中断响应周期时，CPU 一定处于中断允许（开中断）状态",
     "D. 若 CPU 检测到中断请求信号，则一定存在未被屏蔽的中断源请求信号"
    ],
    "correctAnswer": "A",
    "explanation": "CPU 在内核态执行时同样可以检测并响应（更高优先级的）中断，多重中断就是在执行中断服务程序时又响应新的中断，所以“仅在用户态”错误。进入中断响应周期的前提是检测到中断请求且处于开中断状态；能被 CPU 检测到的请求必定是未被屏蔽的。故选 A。",
    "keyPoints": [
     "中断响应条件",
     "中断屏蔽"
    ],
    "difficulty": "中等",
    "tags": [
     "2021真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2021-23",
    "paperQuestionNumber": 23,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "操作系统概述·特权指令",
    "type": "choice",
    "question": "下列指令中，只能在内核态执行的是",
    "options": [
     "A. trap 指令",
     "B. I/O 指令",
     "C. 数据传送指令",
     "D. 设置断点指令"
    ],
    "correctAnswer": "B",
    "explanation": "I/O 指令直接操作外设，必须由内核执行，是特权指令。trap 指令正是用户程序进入内核的手段，数据传送指令和设置断点指令在用户态都能执行。故选 B。",
    "keyPoints": [
     "特权指令",
     "用户态与内核态"
    ],
    "difficulty": "简单",
    "tags": [
     "2021真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2021-24",
    "paperQuestionNumber": 24,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "进程管理·进程创建",
    "type": "choice",
    "question": "下列操作中，操作系统在创建新进程时，必须完成的是\n\nⅠ．申请空白的进程控制块\nⅡ．初始化进程控制块\nⅢ．设置进程状态为执行态",
    "options": [
     "A. 仅Ⅰ",
     "B. 仅Ⅰ、Ⅱ",
     "C. 仅Ⅰ、Ⅲ",
     "D. 仅Ⅱ、Ⅲ"
    ],
    "correctAnswer": "B",
    "explanation": "创建进程要申请空白 PCB、为其分配资源、初始化 PCB，并把新进程插入就绪队列。新进程创建完成后处于就绪态，是否立即执行由调度决定，不必设为执行态。故选 B。",
    "keyPoints": [
     "进程创建步骤",
     "PCB"
    ],
    "difficulty": "简单",
    "tags": [
     "2021真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2021-25",
    "paperQuestionNumber": 25,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "进程管理·时间片轮转调度",
    "type": "choice",
    "question": "下列内核的数据结构或程序中，分时系统实现时间片轮转调度需要使用的是\n\nⅠ．进程控制块\nⅡ．时钟中断处理程序\nⅢ．进程就绪队列\nⅣ．进程阻塞队列",
    "options": [
     "A. 仅Ⅱ、Ⅲ",
     "B. 仅Ⅰ、Ⅳ",
     "C. 仅Ⅰ、Ⅱ、Ⅲ",
     "D. 仅Ⅰ、Ⅱ、Ⅳ"
    ],
    "correctAnswer": "C",
    "explanation": "时间片计数依靠时钟中断处理程序完成；时间片用完时要把当前进程的现场保存到其 PCB 并放回就绪队列尾，再从就绪队列选取下一个进程。阻塞队列与时间片轮转无直接关系。故需要 Ⅰ、Ⅱ、Ⅲ，选 C。",
    "keyPoints": [
     "RR 调度实现",
     "时钟中断"
    ],
    "difficulty": "简单",
    "tags": [
     "2021真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2021-26",
    "paperQuestionNumber": 26,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "输入输出管理·磁盘调度",
    "type": "choice",
    "question": "某系统中磁盘的磁道数为200（0～199），磁头当前在184号磁道上。用户进程提出的磁盘访问请求对应的磁道号依次为184、187、176、182、199。若采用最短寻道时间优先调度算法（SSTF）完成磁盘访问，则磁头移动的距离（磁道数）是",
    "options": [
     "A. 37",
     "B. 38",
     "C. 41",
     "D. 42"
    ],
    "correctAnswer": "C",
    "explanation": "从 184 出发，每次选最近的请求：184（0）→182（2）→187（5）→176（11）→199（23），总移动距离 0+2+5+11+23=41。故选 C。",
    "keyPoints": [
     "SSTF 算法"
    ],
    "difficulty": "简单",
    "tags": [
     "2021真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2021-27",
    "paperQuestionNumber": 27,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "进程管理·调度时机",
    "type": "choice",
    "question": "下列事件中，可能引起进程调度程序执行的是\n\nⅠ．中断处理结束\nⅡ．进程阻塞\nⅢ．进程执行结束\nⅣ．进程的时间片用完",
    "options": [
     "A. 仅Ⅰ、Ⅲ",
     "B. 仅Ⅱ、Ⅳ",
     "C. 仅Ⅲ、Ⅳ",
     "D. Ⅰ、Ⅱ、Ⅲ和Ⅳ"
    ],
    "correctAnswer": "D",
    "explanation": "中断处理结束返回时可能检查是否需要重新调度（如有更高优先级进程就绪）；进程阻塞或结束会让出 CPU；时间片用完要切换进程。四种事件都可能引起调度程序执行，选 D。",
    "keyPoints": [
     "引起进程调度的事件"
    ],
    "difficulty": "简单",
    "tags": [
     "2021真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2021-28",
    "paperQuestionNumber": 28,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "内存管理·页面置换（改进型 Clock）",
    "type": "choice",
    "question": "某请求分页存储系统的页大小为4 KB，按字节编址。系统给进程 P 分配2个固定的页框，并采用改进型 Clock 置换算法，进程 P 页表的部分内容如下表所示。\n\n| 页号 | 页框号 | 存在位（1：存在，0：不存在） | 访问位（1：访问，0：未访问） | 修改位（1：修改，0：未修改） |\n|---|---|---|---|---|\n| … | … | … | … | … |\n| 2 | 20H | 0 | 0 | 0 |\n| 3 | 60H | 1 | 1 | 0 |\n| 4 | 80H | 1 | 1 | 1 |\n| … | … | … | … | … |\n\n若 P 访问虚拟地址为02A01H的存储单元，则经地址转换后得到的物理地址是",
    "options": [
     "A. 00A01H",
     "B. 20A01H",
     "C. 60A01H",
     "D. 80A01H"
    ],
    "correctAnswer": "C",
    "explanation": "页大小 4 KB，虚拟地址 02A01H 的页号为 2、页内偏移为 A01H。页 2 不在内存，产生缺页，需要在页 3（访问位1、修改位0）和页 4（访问位1、修改位1）中选一页淘汰。改进型 Clock 第一轮找 (0,0) 未果，第二轮找 (0,1) 同时把访问位清 0，仍未果；第三轮再找 (0,0)，找到页 3。页 2 装入页框 60H，物理地址为 60A01H，选 C。",
    "keyPoints": [
     "地址转换",
     "改进型 Clock 置换算法"
    ],
    "difficulty": "中等",
    "tags": [
     "2021真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2021-29",
    "paperQuestionNumber": 29,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "内存管理·多级页表",
    "type": "choice",
    "question": "在采用二级页表的分页系统中，CPU 页表基址寄存器中的内容是",
    "options": [
     "A. 当前进程的一级页表的起始虚拟地址",
     "B. 当前进程的一级页表的起始物理地址",
     "C. 当前进程的二级页表的起始虚拟地址",
     "D. 当前进程的二级页表的起始物理地址"
    ],
    "correctAnswer": "B",
    "explanation": "地址转换由硬件（MMU）完成，硬件访问页表时必须用物理地址，否则还需再做一次地址转换。二级页表结构中顶层是一级页表（页目录），所以页表基址寄存器存放当前进程一级页表的起始物理地址。故选 B。",
    "keyPoints": [
     "页表基址寄存器",
     "二级页表"
    ],
    "difficulty": "简单",
    "tags": [
     "2021真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2021-30",
    "paperQuestionNumber": 30,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "文件管理·文件删除",
    "type": "choice",
    "question": "若目录 dir 下有文件 file1，则为删除该文件内核**不必**完成的工作是",
    "options": [
     "A. 删除 file1 的快捷方式",
     "B. 释放 file1 的文件控制块",
     "C. 释放 file1 占用的磁盘空间",
     "D. 删除目录 dir 中与 file1 对应的目录项"
    ],
    "correctAnswer": "A",
    "explanation": "删除文件时内核要删除目录中对应的目录项、释放其文件控制块（索引节点）以及占用的磁盘空间（无其他硬链接时）。快捷方式（类似符号链接）是另一个独立的文件，删除原文件时内核不会去寻找并删除它。故选 A。",
    "keyPoints": [
     "目录项与 FCB",
     "快捷方式（软链接）"
    ],
    "difficulty": "简单",
    "tags": [
     "2021真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2021-31",
    "paperQuestionNumber": 31,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "进程管理·死锁",
    "type": "choice",
    "question": "若系统中有 $n$（$n\\ge 2$）个进程，每个进程均需要使用某类临界资源2个，则系统不会发生死锁所需的该类资源总数至少是",
    "options": [
     "A. 2",
     "B. $n$",
     "C. $n+1$",
     "D. $2n$"
    ],
    "correctAnswer": "C",
    "explanation": "最坏情况是每个进程都已占有 1 个资源并等待第 2 个，此时只要再多 1 个资源，就有一个进程能运行完成并释放资源。所以资源总数至少为 $n\\times(2-1)+1=n+1$。选 C。",
    "keyPoints": [
     "死锁避免的资源数下界"
    ],
    "difficulty": "简单",
    "tags": [
     "2021真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2021-32",
    "paperQuestionNumber": 32,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "操作系统概述·系统调用",
    "type": "choice",
    "question": "下列选项中，通过系统调用完成的操作是",
    "options": [
     "A. 页置换",
     "B. 进程调度",
     "C. 创建新进程",
     "D. 生成随机整数"
    ],
    "correctAnswer": "C",
    "explanation": "创建新进程需要分配 PCB、内存等内核资源，用户程序必须通过 fork 之类的系统调用请求内核完成。页置换和进程调度由内核在缺页或调度时机时自动执行，不是用户发起的系统调用；生成随机整数可由用户态库函数完成。故选 C。",
    "keyPoints": [
     "系统调用的作用"
    ],
    "difficulty": "简单",
    "tags": [
     "2021真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2021-33",
    "paperQuestionNumber": 33,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "体系结构·TCP/IP 模型",
    "type": "choice",
    "question": "在 TCP/IP 参考模型中，由传输层相邻的下一层实现的主要功能是",
    "options": [
     "A. 对话管理",
     "B. 路由选择",
     "C. 端到端报文段传输",
     "D. 结点到结点流量控制"
    ],
    "correctAnswer": "B",
    "explanation": "TCP/IP 模型中传输层的下一层是网际层（IP 层），其主要功能是分组的路由选择与转发。对话管理属会话层（OSI），端到端报文段传输是传输层功能，结点到结点流量控制属数据链路层。故选 B。",
    "keyPoints": [
     "TCP/IP 分层功能"
    ],
    "difficulty": "简单",
    "tags": [
     "2021真题",
     "408",
     "计算机网络"
    ]
   },
   {
    "id": "408-2021-34",
    "paperQuestionNumber": 34,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "物理层·编码与调制",
    "type": "choice",
    "question": "若下图为一段差分曼彻斯特编码信号波形，则其编码的二进制位串是\n\n【图】差分曼彻斯特编码波形，共 8 个比特周期（虚线为比特周期边界）。各周期内电平依次为：第1位 高→低；第2位 周期起点跳变为高，中间跳变为低；第3位 起点无跳变（保持低），中间跳变为高；第4位 起点无跳变（保持高），中间跳变为低；第5位 起点无跳变（保持低），中间跳变为高；第6位 起点跳变为低，中间跳变为高；第7位 起点跳变为低，中间跳变为高；第8位 起点无跳变（保持高），中间跳变为低。",
    "options": [
     "A. 1011 1001",
     "B. 1101 0001",
     "C. 0010 1110",
     "D. 1011 0110"
    ],
    "correctAnswer": "A",
    "explanation": "差分曼彻斯特编码每个比特中间都有跳变，用比特周期起始处是否跳变区分数值：常用约定为起点有跳变表示 0、无跳变表示 1。按图从第 2 位起，起点跳变情况依次为：有、无、无、无、有、有、无，对应 0111001；只有 A（1011 1001）的后 7 位与之一致，选 A。",
    "keyPoints": [
     "差分曼彻斯特编码"
    ],
    "difficulty": "中等",
    "tags": [
     "2021真题",
     "408",
     "计算机网络"
    ],
    "hasFigure": true
   },
   {
    "id": "408-2021-35",
    "paperQuestionNumber": 35,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "网络层·子网划分",
    "type": "choice",
    "question": "现将一个 IP 网络划分为3个子网，若其中一个子网是192.168.9.128/26，则下列网络中，不可能是另外两个子网之一的是",
    "options": [
     "A. 192.168.9.0/25",
     "B. 192.168.9.0/26",
     "C. 192.168.9.192/26",
     "D. 192.168.9.192/27"
    ],
    "correctAnswer": "B",
    "explanation": "3 个子网要恰好分完一个原网络。若原网络为 192.168.9.0/24，可划分为 0/25、128/26、192/26（A、C 可能）；若原网络为 192.168.9.128/25，可划分为 128/26、192/27、224/27（D 可能）。若选 192.168.9.0/26，则剩下的 64～127 和 192～255 两段不连续，至少还需 2 个子网，总数超过 3 个，故不可能，选 B。",
    "keyPoints": [
     "子网划分与地址块不重叠",
     "CIDR"
    ],
    "difficulty": "中等",
    "tags": [
     "2021真题",
     "408",
     "计算机网络"
    ]
   },
   {
    "id": "408-2021-36",
    "paperQuestionNumber": 36,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "网络层·IP 分片",
    "type": "choice",
    "question": "若路由器向 MTU = 800 B 的链路转发一个总长度为1580 B的 IP 数据报（首部长度为20 B）时，进行了分片，且每个分片尽可能大，则第2个分片的总长度字段和 MF 标志位的值分别是",
    "options": [
     "A. 796，0",
     "B. 796，1",
     "C. 800，0",
     "D. 800，1"
    ],
    "correctAnswer": "B",
    "explanation": "数据部分共 1580−20=1560 B。每片数据最多 800−20=780 B，且必须是 8 的倍数，取 776 B。三片的数据长度为 776、776、8，第 2 片总长度 776+20=796 B；它后面还有分片，所以 MF=1。选 B。",
    "keyPoints": [
     "IP 分片",
     "片偏移以 8 字节为单位",
     "MF 标志"
    ],
    "difficulty": "中等",
    "tags": [
     "2021真题",
     "408",
     "计算机网络"
    ]
   },
   {
    "id": "408-2021-37",
    "paperQuestionNumber": 37,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "网络层·距离向量路由",
    "type": "choice",
    "question": "某网络中的所有路由器均采用距离向量路由算法计算路由。若路由器 E 与邻居路由器 A、B、C 和 D 之间的直接链路距离分别是8、10、12和6，且 E 收到邻居路由器的距离向量如下表所示，则路由器 E 更新后的到达目的网络 Net1～Net4 的距离分别是\n\n| 目的网络 | A 的距离向量 | B 的距离向量 | C 的距离向量 | D 的距离向量 |\n|---|---|---|---|---|\n| Net1 | 1 | 23 | 20 | 22 |\n| Net2 | 12 | 35 | 30 | 28 |\n| Net3 | 24 | 18 | 16 | 36 |\n| Net4 | 36 | 30 | 8 | 24 |",
    "options": [
     "A. 9，10，12，6",
     "B. 9，10，28，20",
     "C. 9，20，12，20",
     "D. 9，20，28，20"
    ],
    "correctAnswer": "D",
    "explanation": "E 到各网络的距离取 min（到邻居链路距离 + 邻居通告距离）。Net1：A 8+1=9；Net2：A 8+12=20（B 45、C 42、D 34）；Net3：B 10+18=28、C 12+16=28，为 28；Net4：C 12+8=20。结果为 9,20,28,20，选 D。",
    "keyPoints": [
     "距离向量算法（Bellman-Ford）"
    ],
    "difficulty": "中等",
    "tags": [
     "2021真题",
     "408",
     "计算机网络"
    ]
   },
   {
    "id": "408-2021-38",
    "paperQuestionNumber": 38,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "传输层·TCP 连接释放",
    "type": "choice",
    "question": "若客户首先向服务器发送 FIN 段请求断开 TCP 连接，则当客户收到服务器发送的 FIN 段并向服务器发送了 ACK 段后，客户的 TCP 状态转换为",
    "options": [
     "A. CLOSE_WAIT",
     "B. TIME_WAIT",
     "C. FIN_WAIT_1",
     "D. FIN_WAIT_2"
    ],
    "correctAnswer": "B",
    "explanation": "主动关闭方发送 FIN 后进入 FIN_WAIT_1，收到 ACK 后进入 FIN_WAIT_2，再收到对方的 FIN 并回送 ACK 后进入 TIME_WAIT，等待 2MSL 后才关闭。故选 B。",
    "keyPoints": [
     "TCP 四次挥手状态转换"
    ],
    "difficulty": "简单",
    "tags": [
     "2021真题",
     "408",
     "计算机网络"
    ]
   },
   {
    "id": "408-2021-39",
    "paperQuestionNumber": 39,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "传输层·UDP 与 TCP 首部",
    "type": "choice",
    "question": "若大小为12 B的应用层数据分别通过1个 UDP 数据报和1个 TCP 段传输，则该 UDP 数据报和 TCP 段实现的有效载荷（应用层数据）最大传输效率分别是",
    "options": [
     "A. 37.5%，16.7%",
     "B. 37.5%，37.5%",
     "C. 60.0%，16.7%",
     "D. 60.0%，37.5%"
    ],
    "correctAnswer": "D",
    "explanation": "只算传输层的效率。UDP 首部固定 8 B，效率为 12/(12+8)=60%；TCP 首部最短 20 B，最大效率为 12/(12+20)=37.5%。选 D。",
    "keyPoints": [
     "UDP 首部 8 B",
     "TCP 首部最短 20 B"
    ],
    "difficulty": "简单",
    "tags": [
     "2021真题",
     "408",
     "计算机网络"
    ]
   },
   {
    "id": "408-2021-40",
    "paperQuestionNumber": 40,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "传输层·TCP 滑动窗口",
    "type": "choice",
    "question": "假设主机甲通过 TCP 向主机乙发送数据，部分过程如下图所示。甲在 $t_0$ 时刻发送了一个序号 seq = 501、封装200 B数据的段，在 $t_1$ 时刻收到乙发送的序号 seq = 601、确认序号 ack_seq = 501、接收窗口 rcwnd = 500 B的段，则甲在未收到新的确认段之前可以继续向乙发送的数据序号范围是\n\n【图】时序图：左侧为主机甲、右侧为主机乙，时间向下。甲在 $t_0$ 时刻发出“seq=501，200 B数据”的段；乙随后发出“seq=601，ack_seq=501，rcwnd=500 B”的段，甲在 $t_1$ 时刻收到。",
    "options": [
     "A. 501～1000",
     "B. 601～1100",
     "C. 701～1000",
     "D. 801～1100"
    ],
    "correctAnswer": "C",
    "explanation": "ack_seq=501 表示乙期待序号 501 起的数据，rcwnd=500 B 表示甲可发送 501～1000。甲在 $t_0$ 已发出 501～700，在没有新确认之前还能发送的是 701～1000。选 C。",
    "keyPoints": [
     "确认号含义",
     "接收窗口与发送窗口"
    ],
    "difficulty": "中等",
    "tags": [
     "2021真题",
     "408",
     "计算机网络"
    ],
    "hasFigure": true
   },
   {
    "id": "408-2021-41",
    "paperQuestionNumber": 41,
    "score": 15,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "图·图的存储与度（欧拉路径）",
    "type": "analysis",
    "question": "（15分）已知无向连通图 $G$ 由顶点集 $V$ 和边集 $E$ 组成，$|E|>0$，当 $G$ 中度为奇数的顶点个数为不大于2的偶数时，$G$ 存在包含所有边且长度为 $|E|$ 的路径（称为 EL 路径）。设图 $G$ 采用邻接矩阵存储，类型定义如下：\n\n```c\ntypedef struct {                  // 图的定义\n    int numVertices, numEdges;    // 图中实际的顶点数和边数\n    char VerticesList[MAXV];      // 顶点表。MAXV为已定义常量\n    int Edge[MAXV][MAXV];         // 邻接矩阵\n} MGraph;\n```\n\n请设计算法：int IsExistEL(MGraph G)，判断 $G$ 是否存在 EL 路径，若存在，则返回1，否则，返回0。要求：\n\n（1）给出算法的基本设计思想。\n（2）根据设计思想，采用 C 或 C++ 语言描述算法，关键之处给出注释。\n（3）说明你所设计算法的时间复杂度和空间复杂度。",
    "correctAnswer": "统计各顶点的度（邻接矩阵每行之和），度为奇数的顶点个数为 0 或 2 时返回 1，否则返回 0；时间复杂度 $O(n^2)$，空间复杂度 $O(1)$。",
    "explanation": "题干已给出判定条件：连通图中奇度顶点个数为 0 或 2 时存在 EL 路径（即欧拉路径）。无向图邻接矩阵第 $i$ 行的元素之和就是顶点 $i$ 的度，所以只需扫描整个矩阵，统计度为奇数的顶点数即可。",
    "steps": [
     "（1）设计思想：对每个顶点 $i$，把邻接矩阵第 $i$ 行的元素相加得到它的度；若度为奇数则计数器加 1。扫描结束后，若计数器为 0 或 2 返回 1，否则返回 0。",
     "（2）算法实现：\n```c\nint IsExistEL(MGraph G)\n{\n    int i, j, degree, oddCnt = 0;\n    for (i = 0; i < G.numVertices; i++) {\n        degree = 0;\n        for (j = 0; j < G.numVertices; j++)   // 第 i 行之和 = 顶点 i 的度\n            degree += G.Edge[i][j];\n        if (degree % 2 == 1)                  // 统计奇度顶点\n            oddCnt++;\n    }\n    return (oddCnt == 0 || oddCnt == 2) ? 1 : 0;\n}\n```",
     "（3）复杂度：两重循环扫描 $n\\times n$ 的邻接矩阵，时间复杂度 $O(n^2)$（$n$ 为顶点数）；只用了常数个辅助变量，空间复杂度 $O(1)$。"
    ],
    "keyPoints": [
     "邻接矩阵求顶点的度",
     "欧拉路径存在条件"
    ],
    "difficulty": "简单",
    "tags": [
     "2021真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2021-42",
    "paperQuestionNumber": 42,
    "score": 8,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "排序·计数排序（比较计数）",
    "type": "analysis",
    "question": "（8分）已知某排序算法如下：\n\n```c\nvoid cmpCountSort(int a[], int b[], int n)\n{\n    int i, j, *count;\n    count = (int *)malloc(sizeof(int) * n);\n                                  // C++语言：count = new int[n];\n    for (i = 0; i < n; i++) count[i] = 0;\n    for (i = 0; i < n-1; i++)\n        for (j = i+1; j < n; j++)\n            if (a[i] < a[j]) count[j]++;\n            else            count[i]++;\n    for (i = 0; i < n; i++) b[count[i]] = a[i];\n    free(count);                  // C++语言：delete count;\n}\n```\n\n请回答下列问题。\n\n（1）若有 int a[] = {25，−10，25，10，11，19}，b[6]；，则调用 cmpCountSort(a，b，6) 后数组 b 中的内容是什么？\n（2）若 a 中含有 $n$ 个元素，则算法执行过程中，元素之间的比较次数是多少？\n（3）该算法是稳定的吗？若是，则阐述理由；否则，修改为稳定排序算法。",
    "correctAnswer": "（1）b={−10,10,11,19,25,25}；（2）比较次数为 $n(n-1)/2$；（3）不稳定，把条件改为 if (a[i] <= a[j]) count[j]++; else count[i]++; 即可稳定。",
    "explanation": "count[i] 记录的是“排在 a[i] 前面的元素个数”，即 a[i] 在结果中的下标。两两比较时较大者（相等时由 else 分支决定的一方）计数加 1，最后按 count 把元素放到 b 中。相等元素的计数归属决定了稳定性。",
    "steps": [
     "（1）对 a={25,−10,25,10,11,19} 两两比较后，count={5,0,4,1,2,3}（两个 25 比较时走 else，使前一个 25 的 count 加 1），于是 b[5]=25、b[0]=−10、b[4]=25、b[1]=10、b[2]=11、b[3]=19，即 b={−10,10,11,19,25,25}。",
     "（2）外层 $i$ 从 0 到 $n-2$，内层与其后所有元素各比较一次，比较次数为 $(n-1)+(n-2)+\\cdots+1=n(n-1)/2$。",
     "（3）不稳定。当 a[i]==a[j]（$i<j$）时执行 else，使靠前的 a[i] 计数加 1，结果中前面的相等元素被放到后面，相对次序颠倒（上例中两个 25 就交换了位置）。把判断改为 `if (a[i] <= a[j]) count[j]++; else count[i]++;`，相等时让靠后的 a[j] 计数加 1，即可保证稳定。"
    ],
    "keyPoints": [
     "比较计数排序",
     "比较次数分析",
     "排序稳定性"
    ],
    "difficulty": "中等",
    "tags": [
     "2021真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2021-43",
    "paperQuestionNumber": 43,
    "score": 15,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "指令系统·指令格式与操作码",
    "type": "analysis",
    "question": "（15分）假定计算机 M 字长为16位，按字节编址，连接 CPU 和主存的系统总线中地址线为20位、数据线为8位，采用16位定长指令字，指令格式及其说明如下：\n\n| 格式 | 6位 | 2位 | 2位 | 2位 | 4位 | 指令功能或指令类型说明 |\n|---|---|---|---|---|---|---|\n| R 型 | 000000 | rs | rt | rd | op1 | R[rd] ← R[rs] op1 R[rt] |\n| I 型 | op2 | rs | rt | imm（占后两栏，共6位） | ← | 含 ALU 运算、条件转移和访存操作3类指令 |\n| J 型 | op3 | target（占后四栏，共10位） | ← | ← | ← | PC 的低10位 ← target |\n\n其中，op1～op3 为操作码，rs、rt 和 rd 为通用寄存器编号，R[r] 表示寄存器 r 的内容，imm 为立即数，target 为转移目标的形式地址。请回答下列问题。\n\n（1）ALU 的宽度是多少位？可寻址主存空间大小为多少字节？指令寄存器、主存地址寄存器（MAR）和主存数据寄存器（MDR）分别应有多少位？\n（2）R 型格式最多可定义多少种操作？I 型和 J 型格式总共最多可定义多少种操作？通用寄存器最多有多少个？\n（3）假定 op1 为0010和0011时，分别表示带符号整数减法和带符号整数乘法指令，则指令01B2H的功能是什么（参考上述指令功能说明的格式进行描述）？若1、2、3号通用寄存器当前内容分别为 B052H、0008H、0020H，则分别执行指令01B2H和01B3H后，3号通用寄存器内容各是什么？各自结果是否溢出？\n（4）若采用 I 型格式的访存指令中 imm（偏移量）为带符号整数，则地址计算时应对 imm 进行零扩展还是符号扩展？\n（5）无条件转移指令可以采用上述哪种指令格式？",
    "correctAnswer": "（1）ALU 16 位；主存空间 $2^{20}$ B=1 MB；IR 16 位、MAR 20 位、MDR 8 位。（2）R 型 16 种；I 型和 J 型共 63 种；通用寄存器最多 4 个。（3）01B2H：R[3]←R[1]−R[2]，结果 R[3]=B04AH，不溢出；01B3H：R[3]←R[1]×R[2]，结果 R[3]=8290H，溢出。（4）符号扩展。（5）J 型。",
    "explanation": "机器字长决定 ALU 和通用寄存器宽度；地址线位数决定可寻址空间和 MAR 位数；数据线位数决定 MDR 位数；指令长度决定 IR 位数。操作码数量按各字段位数计算，注意 R 型已占用 op=000000 这一编码。",
    "steps": [
     "（1）字长 16 位，ALU 宽 16 位；地址线 20 位，按字节编址，可寻址 $2^{20}$ B=1 MB；指令字 16 位故 IR 为 16 位，MAR 与地址线一致为 20 位，MDR 与数据线一致为 8 位。",
     "（2）R 型由 4 位 op1 区分，最多 $2^4=16$ 种操作；I 型和 J 型共用 6 位操作码，但 000000 已被 R 型使用，故最多 $2^6-1=63$ 种；寄存器编号 2 位，通用寄存器最多 $2^2=4$ 个。",
     "（3）01B2H=000000 01 10 11 0010B：rs=1、rt=2、rd=3、op1=0010（减法），功能为 R[3]←R[1]−R[2]。B052H−0008H=B04AH，被减数为负、减数为正，结果仍为负，没有溢出。01B3H 的 op1=0011（乘法），功能为 R[3]←R[1]×R[2]，B052H 对应 −20398，乘以 8 得 −163184，超出 16 位补码范围 $[-32768,32767]$，取低 16 位为 8290H，结果溢出。",
     "（4）imm 为带符号偏移量，扩展成 16 位参与地址计算时必须保持数值不变，应做符号扩展。",
     "（5）无条件转移只需给出目标地址，不需要寄存器操作数，采用 J 型格式（PC 低 10 位 ← target）。"
    ],
    "keyPoints": [
     "机器字长与寄存器位数",
     "操作码数量计算",
     "补码运算溢出判断",
     "符号扩展",
     "转移指令格式"
    ],
    "difficulty": "中等",
    "tags": [
     "2021真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2021-44",
    "paperQuestionNumber": 44,
    "score": 8,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "存储器·虚拟存储器与 TLB",
    "type": "analysis",
    "question": "（8分）假设计算机 M 的主存地址为24位，按字节编址，采用分页存储管理方式，虚拟地址为30位，页大小为4 KB；TLB 采用2路组相联方式和 LRU 替换策略，共8组。请回答下列问题。\n\n（1）虚拟地址中哪几位表示虚页号？哪几位表示页内地址？\n（2）已知访问 TLB 时虚页号高位部分用作 TLB 标记，低位部分用作 TLB 组号，M 的虚拟地址中哪几位是 TLB 标记？哪几位是 TLB 组号？\n（3）假设 TLB 初始时为空，访问的虚页号依次为10、12、16、7、26、4、12和20，在此过程中，哪一个虚页号对应的 TLB 表项被替换？说明理由。\n（4）若将 M 中的虚拟地址位数增加到32位，则 TLB 表项的位数增加几位？",
    "correctAnswer": "（1）高 18 位（A29～A12）为虚页号，低 12 位（A11～A0）为页内地址；（2）A29～A15 共 15 位为 TLB 标记，A14～A12 共 3 位为组号；（3）虚页号 4 的表项被替换；（4）增加 2 位。",
    "explanation": "页大小 4 KB 决定页内地址 12 位，其余为虚页号；TLB 共 8 组，组号取虚页号低 3 位，其余为标记。替换只在某组的 2 路都满后再有新页映射进来时发生。",
    "steps": [
     "（1）$4\\text{ KB}=2^{12}$ B，页内地址为低 12 位（A11～A0），虚页号为 30−12=18 位（A29～A12）。",
     "（2）$8=2^3$ 组，组号取虚页号的低 3 位，即 A14～A12；标记为虚页号其余高 15 位，即 A29～A15。",
     "（3）组号 = 虚页号 mod 8：10→2，12→4，16→0，7→7，26→2，4→4，12→4（命中），20→4。只有第 4 组被映射超过 2 次：先装入 12、4，之后访问 12 使 4 成为最久未用，访问 20 时该组已满，按 LRU 替换虚页号 4 的表项。",
     "（4）虚拟地址增为 32 位后虚页号增加 2 位，组号位数不变，因此 TLB 标记增加 2 位，每个 TLB 表项增加 2 位。"
    ],
    "keyPoints": [
     "虚拟地址划分",
     "组相联 TLB 的标记与组号",
     "LRU 替换"
    ],
    "difficulty": "中等",
    "tags": [
     "2021真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2021-45",
    "paperQuestionNumber": 45,
    "score": 7,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "进程管理·信号量与互斥实现",
    "type": "analysis",
    "question": "（7分）下表给出了整型信号量 S 的 wait() 和 signal() 操作的功能描述，以及采用开/关中断指令实现信号量操作互斥的两种方法。\n\n功能描述：\n```text\nSemaphore S;\nwait(S) {\n    while(S <= 0);\n    S = S-1;\n}\nsignal(S) {\n    S = S+1;\n}\n```\n方法1：\n```text\nSemaphore S;\nwait(S) {\n    关中断;\n    while(S <= 0);\n    S = S-1;\n    开中断;\n}\nsignal(S) {\n    关中断;\n    S = S+1;\n    开中断;\n}\n```\n方法2：\n```text\nSemaphore S;\nwait(S) {\n    关中断;\n    while(S <= 0) {\n        开中断;\n        关中断;\n    }\n    S = S-1;\n    开中断;\n}\nsignal(S) {\n    关中断;\n    S = S+1;\n    开中断;\n}\n```\n\n请回答下列问题。\n\n（1）为什么在 wait() 和 signal() 操作中对信号量 S 的访问必须互斥执行？\n（2）分别说明方法1和方法2是否正确。若不正确，请说明理由。\n（3）用户程序能否使用开/关中断指令实现临界区互斥？为什么？",
    "correctAnswer": "（1）S 是多个进程共享的变量，wait/signal 对它的读改写必须互斥，否则会出现竞争导致 S 值错误；（2）方法1错误：S≤0 时关中断后忙等，其他进程无法运行和修改 S，系统陷入死循环；方法2正确；（3）不能，开/关中断是特权指令，用户程序不能执行。",
    "explanation": "信号量本身就是共享数据，对它的“判断—修改”必须作为一个整体执行。单处理机上可用关中断防止在操作中途被切换，但关中断期间不能长时间忙等。",
    "steps": [
     "（1）多个进程都可能对同一信号量 S 执行 wait() 和 signal()，这些操作都要读取并修改 S。若不互斥，两个进程交错执行“读 S—判断—写回”时会得到错误的 S 值（例如两个进程都通过检查而同时进入临界区），所以对 S 的访问必须互斥。",
     "（2）方法1不正确：wait() 在关中断后执行 while(S<=0) 忙等，若此时 S≤0，由于中断被关闭，时钟中断不能引起进程切换，其他进程无法执行 signal() 增加 S，当前进程永远循环，系统“卡死”。方法2正确：循环体中先开中断再关中断，给其他进程运行并修改 S 的机会，而对 S 的检查与减 1 仍在关中断下完成。",
     "（3）不能。开中断、关中断指令都是特权指令，只能在内核态执行；若允许用户程序关中断，也会危及系统的可靠运行。"
    ],
    "keyPoints": [
     "信号量操作的原子性",
     "关中断实现互斥",
     "特权指令"
    ],
    "difficulty": "中等",
    "tags": [
     "2021真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2021-46",
    "paperQuestionNumber": 46,
    "score": 8,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "文件管理·磁盘初始化与系统引导",
    "type": "analysis",
    "question": "（8分）某计算机用硬盘作为启动盘，硬盘第一个扇区存放主引导记录，其中包含磁盘引导程序和分区表。磁盘引导程序用于选择要引导哪个分区的操作系统，分区表记录硬盘上各分区的位置等描述信息。硬盘被划分成若干个分区，每个分区的第一个扇区存放分区引导程序，用于引导该分区中的操作系统。系统采用多阶段引导方式，除了执行磁盘引导程序和分区引导程序外，还需要执行 ROM 中的引导程序。请回答下列问题。\n\n（1）系统启动过程中操作系统的初始化程序、分区引导程序、ROM 中的引导程序、磁盘引导程序的执行顺序是什么？\n（2）把硬盘制作为启动盘时，需要完成操作系统的安装、磁盘的物理格式化、逻辑格式化、对磁盘进行分区，执行这4个操作的正确顺序是什么？\n（3）磁盘扇区的划分和文件系统根目录的建立分别是在第（2）问的哪个操作中完成的？",
    "correctAnswer": "（1）ROM 中的引导程序 → 磁盘引导程序 → 分区引导程序 → 操作系统的初始化程序；（2）物理格式化 → 分区 → 逻辑格式化 → 安装操作系统；（3）扇区划分在物理格式化中完成，根目录在逻辑格式化中建立。",
    "explanation": "开机时 CPU 首先执行固化在 ROM 中的程序，它读取硬盘主引导记录并执行磁盘引导程序；磁盘引导程序根据分区表找到活动分区，执行该分区首扇区的分区引导程序；分区引导程序再把操作系统装入并执行其初始化程序。制作启动盘的顺序与之对应：先有扇区，再有分区，再在分区上建文件系统，最后安装系统。",
    "steps": [
     "（1）执行顺序：ROM 中的引导程序 → 磁盘引导程序（MBR 中）→ 分区引导程序 → 操作系统的初始化程序。",
     "（2）操作顺序：磁盘的物理格式化（低级格式化）→ 对磁盘进行分区 → 逻辑格式化（高级格式化，建立文件系统）→ 操作系统的安装。",
     "（3）把磁道划分为扇区是物理格式化的工作；在分区上建立文件系统（包括根目录、空闲空间管理结构等）是逻辑格式化的工作。"
    ],
    "keyPoints": [
     "多阶段引导过程",
     "物理格式化与逻辑格式化",
     "磁盘分区"
    ],
    "difficulty": "简单",
    "tags": [
     "2021真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2021-47",
    "paperQuestionNumber": 47,
    "score": 9,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "网络综合·DNS/ARP/交换机自学习",
    "type": "analysis",
    "question": "（9分）某网络拓扑如题47图所示，以太网交换机 S 通过路由器 R 与 Internet 互联。路由器部分接口、本地域名服务器、H1、H2 的 IP 地址和 MAC 地址如图中所示。在 $t_0$ 时刻 H1 的 ARP 表和 S 的交换表均为空，H1 在此刻利用浏览器通过域名 www.abc.com 请求访问 Web 服务器，在 $t_1$ 时刻（$t_1>t_0$）S 第一次收到了封装 HTTP 请求报文的以太网帧，假设从 $t_0$ 到 $t_1$ 期间网络未发生任何与此次 Web 访问无关的网络通信。\n\n【图】题47图：Web 服务器（www.abc.com）位于 Internet 中；路由器 R 一侧连 Internet，另一侧接口 IP 为 192.168.1.1/25、MAC 为 00-11-22-33-44-aa，连接交换机 S 的 2 号端口。S 的 1 号端口连接本地域名服务器（192.168.1.126/25，00-11-22-33-44-bb），3 号端口连接 H2（192.168.1.3/25，00-11-22-33-44-dd），4 号端口连接 H1（192.168.1.2/25，00-11-22-33-44-cc）。\n\n请回答下列问题。\n\n（1）从 $t_0$ 到 $t_1$ 期间，H1 除了 HTTP 之外还运行了哪个应用层协议？从应用层到数据链路层，该应用层协议报文是通过哪些协议进行逐层封装的？\n（2）若 S 的交换表结构为：〈MAC 地址，端口〉，则 $t_1$ 时刻 S 交换表的内容是什么？\n（3）从 $t_0$ 到 $t_1$ 期间，H2 至少会接收到几个与此次 Web 访问相关的帧？接收到的是什么帧？帧的目的 MAC 地址是什么？",
    "correctAnswer": "（1）DNS；封装次序为 DNS 报文→UDP 数据报→IP 数据报→以太网帧（CSMA/CD 帧）。（2）〈00-11-22-33-44-cc，4〉、〈00-11-22-33-44-bb，1〉、〈00-11-22-33-44-aa，2〉。（3）至少 2 个，都是封装 ARP 请求的广播帧，目的 MAC 为 FF-FF-FF-FF-FF-FF。",
    "explanation": "H1 只知道域名，必须先用 DNS 解析出 Web 服务器 IP；DNS 服务器与 H1 在同一网段，H1 需先 ARP 解析其 MAC。拿到 IP 后，因为 Web 服务器在外网，HTTP 请求要发给默认网关 R，H1 又要 ARP 解析 R 的 MAC。交换机根据收到帧的源 MAC 学习端口，广播帧会泛洪到所有其他端口。",
    "steps": [
     "（1）除 HTTP 外 H1 还运行了 DNS 协议。DNS 使用 UDP，逐层封装为：DNS 报文 → UDP 数据报 → IP 数据报 → 以太网（CSMA/CD）帧。",
     "（2）$t_0$～$t_1$ 期间 S 依次收到：H1 的 ARP 请求（端口 4，学习 cc）；DNS 服务器的 ARP 响应（端口 1，学习 bb）；H1 发给 DNS 服务器的查询与其响应；H1 对网关的 ARP 请求；R 的 ARP 响应（端口 2，学习 aa）。所以 $t_1$ 时刻交换表为：00-11-22-33-44-cc→4；00-11-22-33-44-bb→1；00-11-22-33-44-aa→2。",
     "（3）H2 只会收到广播或交换表中查不到目的地址而泛洪的帧。最少情况下（DNS 服务器无需再向外查询），H2 收到 2 个帧：H1 查询 DNS 服务器 MAC 的 ARP 请求帧和 H1 查询网关 R 的 MAC 的 ARP 请求帧，目的 MAC 都是广播地址 FF-FF-FF-FF-FF-FF。其余单播帧的目的 MAC 已在交换表中，不会转发到 H2。"
    ],
    "keyPoints": [
     "DNS 报文封装",
     "交换机自学习",
     "ARP 广播",
     "以太网帧"
    ],
    "difficulty": "中等",
    "tags": [
     "2021真题",
     "408",
     "计算机网络"
    ],
    "hasFigure": true
   }
  ]
 },
 {
  "id": "paper-408-2020",
  "year": 2020,
  "domain": "cs_408",
  "category": "408",
  "paperType": "real",
  "badgeLabel": "2020 全国统考",
  "title": "2020 年全国硕士研究生招生考试 · 408 计算机学科专业基础真题",
  "subtitle": "全国统考 · 代码 408 · 满分 150 分 · 180 分钟",
  "totalScore": 150,
  "durationMinutes": 180,
  "description": "2020 年408全国统考真题整卷，共 47 题，含答案与逐题解析。",
  "isRecalled": false,
  "sources": [
   "https://raw.githubusercontent.com/DzmingLi/408-official-resources/master/历年真题+参考解答/2020/2020.typ",
   "https://raw.githubusercontent.com/DzmingLi/408-official-resources/master/历年真题+参考解答/2020/2020-答案.typ",
   "https://raw.githubusercontent.com/DzmingLi/408-official-resources/master/真题订正.org",
   "https://raw.githubusercontent.com/neville-studio/408-exam-paper/main/papers-rebuild/2020.pdf",
   "https://raw.githubusercontent.com/neville-studio/408-exam-paper/main/answers/2020-answer.pdf"
  ],
  "questions": [
   {
    "id": "408-2020-01",
    "paperQuestionNumber": 1,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "数组与特殊矩阵",
    "type": "choice",
    "question": "将一个 $10 \\times 10$ 对称矩阵 $M$ 的上三角部分的元素 $m_{i,j}$（$1 \\leq i \\leq j \\leq 10$）按列优先存入 C 语言的一维数组 N 中，元素 $m_{7,2}$ 在 N 中的下标是",
    "options": [
     "A. 15",
     "B. 16",
     "C. 22",
     "D. 23"
    ],
    "correctAnswer": "C",
    "explanation": "对称矩阵中 $m_{7,2}=m_{2,7}$，位于上三角。按列优先存上三角，第 $j$ 列有 $j$ 个元素。第 1～6 列共 $1+2+\\cdots+6=21$ 个元素，$m_{2,7}$ 是第 7 列的第 2 个元素，下标从 0 开始，为 $21+1=22$。",
    "keyPoints": [
     "对称矩阵压缩存储",
     "按列优先",
     "下标计算"
    ],
    "difficulty": "中等",
    "tags": [
     "2020真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2020-02",
    "paperQuestionNumber": 2,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "栈",
    "type": "choice",
    "question": "对空栈 $S$ 进行 Push 和 Pop 操作，入栈序列为 a，b，c，d，e，经过 Push，Push，Pop，Push，Pop，Push，Push，Pop 操作后，得到的出栈序列是",
    "options": [
     "A. b，a，c",
     "B. b，a，e",
     "C. b，c，a",
     "D. b，c，e"
    ],
    "correctAnswer": "D",
    "explanation": "Push a、Push b、Pop 得 b；Push c、Pop 得 c；Push d、Push e、Pop 得 e。出栈序列为 b，c，e。",
    "keyPoints": [
     "入栈出栈操作"
    ],
    "difficulty": "简单",
    "tags": [
     "2020真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2020-03",
    "paperQuestionNumber": 3,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "二叉树的存储结构",
    "type": "choice",
    "question": "对于任意一棵高度为5且有10个结点的二叉树，若采用顺序存储结构保存，每个结点占1个存储单元（仅存放结点的数据信息），则存放该二叉树需要的存储单元的数量至少是",
    "options": [
     "A. 31",
     "B. 16",
     "C. 15",
     "D. 10"
    ],
    "correctAnswer": "A",
    "explanation": "顺序存储按完全二叉树编号分配单元，结点编号最大可达 $2^5-1=31$（如单支树最后一个结点在第 5 层最右端）。要能存放“任意”高度为 5 的二叉树，至少需要 31 个单元。",
    "keyPoints": [
     "顺序存储",
     "完全二叉树编号"
    ],
    "difficulty": "中等",
    "tags": [
     "2020真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2020-04",
    "paperQuestionNumber": 4,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "树、森林与二叉树",
    "type": "choice",
    "question": "已知森林 $F$ 及与之对应的二叉树 $T$，若 $F$ 的先根遍历序列是 a，b，c，d，e，f，后根遍历序列是 b，a，d，f，e，c，则 $T$ 的后序遍历序列是",
    "options": [
     "A. b，a，d，f，e，c",
     "B. b，d，f，e，c，a",
     "C. b，f，e，d，c，a",
     "D. f，e，d，c，b，a"
    ],
    "correctAnswer": "C",
    "explanation": "森林的先根序列等于对应二叉树的先序序列，后根序列等于二叉树的中序序列。由先序 a,b,c,d,e,f 和中序 b,a,d,f,e,c 还原：a 为根，b 为左孩子；c 为 a 的右孩子且无右子树，d 为 c 的左孩子，e 为 d 的右孩子，f 为 e 的左孩子。后序为 b,f,e,d,c,a。",
    "keyPoints": [
     "森林遍历",
     "二叉树遍历对应关系"
    ],
    "difficulty": "中等",
    "tags": [
     "2020真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2020-05",
    "paperQuestionNumber": 5,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "二叉排序树",
    "type": "choice",
    "question": "下列给定的关键字输入序列中，不能生成如下二叉排序树的是\n\n【图】二叉排序树：根为 4；4 的左孩子为 2，右孩子为 5；2 的左孩子为 1，右孩子为 3。",
    "options": [
     "A. 4，5，2，1，3",
     "B. 4，5，1，2，3",
     "C. 4，2，5，3，1",
     "D. 4，2，1，3，5"
    ],
    "correctAnswer": "B",
    "explanation": "B 中插入 4、5 后插入 1，1 成为 4 的左孩子；再插入 2，2 会成为 1 的右孩子，而图中 2 是 4 的左孩子、1 是 2 的左孩子，不符。其余序列都满足每个结点先于其子孙插入。",
    "keyPoints": [
     "BST插入",
     "插入序列"
    ],
    "difficulty": "简单",
    "tags": [
     "2020真题",
     "408",
     "数据结构"
    ],
    "hasFigure": true
   },
   {
    "id": "408-2020-06",
    "paperQuestionNumber": 6,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "图的遍历与拓扑排序",
    "type": "choice",
    "question": "修改递归方式实现的图的深度优先搜索（DFS）算法，将输出（访问）顶点信息的语句移到退出递归前（即执行输出语句后立即退出递归）。采用修改后的算法遍历有向无环图 $G$，若输出结果中包含 $G$ 中的全部顶点，则输出的顶点序列是 $G$ 的",
    "options": [
     "A. 拓扑有序序列",
     "B. 逆拓扑有序序列",
     "C. 广度优先搜索序列",
     "D. 深度优先搜索序列"
    ],
    "correctAnswer": "B",
    "explanation": "在 DFS 退出递归前输出顶点，相当于“后序”输出：一个顶点总是在它可达的所有后继都输出之后才输出。对有向无环图，这样得到的序列是逆拓扑有序序列。",
    "keyPoints": [
     "DFS",
     "逆拓扑序列"
    ],
    "difficulty": "中等",
    "tags": [
     "2020真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2020-07",
    "paperQuestionNumber": 7,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "最小生成树",
    "type": "choice",
    "question": "已知无向图 $G$ 如下所示，使用克鲁斯卡尔（Kruskal）算法求图 $G$ 的最小生成树，加入到最小生成树中的边依次是\n\n【图】无向带权图 $G$，顶点 a、b、c、d、e、f，边及权值：(a,b)=20，(a,c)=12，(a,e)=9，(c,e)=10，(c,d)=18，(b,e)=11，(d,e)=14，(b,d)=6，(b,f)=5，(d,f)=7。",
    "options": [
     "A. (b，f)，(b，d)，(a，e)，(c，e)，(b，e)",
     "B. (b，f)，(b，d)，(b，e)，(a，e)，(c，e)",
     "C. (a，e)，(b，e)，(c，e)，(b，d)，(b，f)",
     "D. (a，e)，(c，e)，(b，e)，(b，f)，(b，d)"
    ],
    "correctAnswer": "A",
    "explanation": "Kruskal 按权值从小到大选边，跳过成环的边：(b,f)=5，(b,d)=6，(d,f)=7 成环舍去，(a,e)=9，(c,e)=10，(b,e)=11，此时 6 个顶点已连通。顺序为 A。",
    "keyPoints": [
     "Kruskal算法"
    ],
    "difficulty": "简单",
    "tags": [
     "2020真题",
     "408",
     "数据结构"
    ],
    "hasFigure": true
   },
   {
    "id": "408-2020-08",
    "paperQuestionNumber": 8,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "关键路径",
    "type": "choice",
    "question": "若使用 AOE 网估算工程进度，则下列叙述中正确的是",
    "options": [
     "A. 关键路径是从源点到汇点边数最多的一条路径",
     "B. 关键路径是从源点到汇点路径长度最长的路径",
     "C. 增加任一关键活动的时间不会延长工程的工期",
     "D. 缩短任一关键活动的时间将会缩短工程的工期"
    ],
    "correctAnswer": "B",
    "explanation": "关键路径是源点到汇点带权路径长度最长的路径（不是边数最多）。增加关键活动的时间一定延长工期；若存在多条关键路径，缩短其中一条上的某个活动不一定缩短工期，故只有 B 正确。",
    "keyPoints": [
     "关键路径",
     "关键活动"
    ],
    "difficulty": "简单",
    "tags": [
     "2020真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2020-09",
    "paperQuestionNumber": 9,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "堆",
    "type": "choice",
    "question": "下列关于大根堆（至少含2个元素）的叙述中，正确的是\n\nⅠ．可以将堆看成一棵完全二叉树\nⅡ．可以采用顺序存储方式保存堆\nⅢ．可以将堆看成一棵二叉排序树\nⅣ．堆中的次大值一定在根的下一层",
    "options": [
     "A. 仅Ⅰ、Ⅱ",
     "B. 仅Ⅰ、Ⅲ",
     "C. 仅Ⅰ、Ⅱ、Ⅳ",
     "D. 仅Ⅰ、Ⅲ、Ⅳ"
    ],
    "correctAnswer": "C",
    "explanation": "堆是一棵完全二叉树，适合顺序存储。堆只要求父结点不小于孩子，左右孩子无大小关系，不是二叉排序树。次大值一定是根的某个孩子，在根的下一层。",
    "keyPoints": [
     "大根堆性质"
    ],
    "difficulty": "简单",
    "tags": [
     "2020真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2020-10",
    "paperQuestionNumber": 10,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "B树",
    "type": "choice",
    "question": "依次将关键字5，6，9，13，8，2，12，15插入初始为空的4阶 B 树后，根结点中包含的关键字是",
    "options": [
     "A. 8",
     "B. 6，9",
     "C. 8，13",
     "D. 9，12"
    ],
    "correctAnswer": "B",
    "explanation": "4 阶 B 树每个结点最多 3 个关键字。插入 5,6,9 后再插入 13 溢出，结点 [5,6,9,13] 分裂，6 上移为根；继续插入 8、2，再插入 12 使 [8,9,12,13] 溢出，9 上移，根为 [6,9]；最后插入 15 进入 [12,13,15]，不再分裂。",
    "keyPoints": [
     "B树插入",
     "结点分裂"
    ],
    "difficulty": "中等",
    "tags": [
     "2020真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2020-11",
    "paperQuestionNumber": 11,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "插入排序与选择排序",
    "type": "choice",
    "question": "对大部分元素已有序的数组进行排序时，直接插入排序比简单选择排序效率更高，其原因是\n\nⅠ．直接插入排序过程中元素之间的比较次数更少\nⅡ．直接插入排序过程中所需要的辅助空间更少\nⅢ．直接插入排序过程中元素的移动次数更少",
    "options": [
     "A. 仅Ⅰ",
     "B. 仅Ⅲ",
     "C. 仅Ⅰ、Ⅱ",
     "D. Ⅰ、Ⅱ和Ⅲ"
    ],
    "correctAnswer": "A",
    "explanation": "基本有序时，直接插入排序每个元素只需比较少数几次，接近 $O(n)$；而简单选择排序每趟都要比较到底，始终 $O(n^2)$。两者辅助空间都是 $O(1)$；移动次数方面选择排序最多 $n-1$ 次交换，并不比插入排序多。只有Ⅰ。",
    "keyPoints": [
     "直接插入排序",
     "简单选择排序",
     "比较次数"
    ],
    "difficulty": "简单",
    "tags": [
     "2020真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2020-12",
    "paperQuestionNumber": 12,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "计算机系统概述",
    "type": "choice",
    "question": "下列给出的部件中，其位数（宽度）一定与机器字长相同的是\n\nⅠ．ALU\nⅡ．指令寄存器\nⅢ．通用寄存器\nⅣ．浮点寄存器",
    "options": [
     "A. 仅Ⅰ、Ⅱ",
     "B. 仅Ⅰ、Ⅲ",
     "C. 仅Ⅱ、Ⅲ",
     "D. 仅Ⅱ、Ⅲ、Ⅳ"
    ],
    "correctAnswer": "B",
    "explanation": "机器字长指 CPU 一次能处理的二进制位数，ALU 和通用寄存器的位数一定与之相同。指令寄存器宽度取决于指令长度，浮点寄存器宽度取决于浮点格式，不一定等于字长。",
    "keyPoints": [
     "机器字长",
     "ALU",
     "通用寄存器"
    ],
    "difficulty": "简单",
    "tags": [
     "2020真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2020-13",
    "paperQuestionNumber": 13,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "数据的表示",
    "type": "choice",
    "question": "已知带符号整数用补码表示，float 型数据用 IEEE 754 标准表示。假定变量 $x$ 的类型只可能是 int 或 float，当 $x$ 的机器数为 C800 0000H 时，$x$ 的值可能是",
    "options": [
     "A. $-7 \\times 2^{27}$",
     "B. $-2^{16}$",
     "C. $2^{17}$",
     "D. $25 \\times 2^{27}$"
    ],
    "correctAnswer": "A",
    "explanation": "若 x 为 int：C800 0000H 为负数，其绝对值为 3800 0000H = $7\\times2^{27}$，故 $x=-7\\times2^{27}$。若为 float：符号 1，阶码 1001 0000B=144，指数 17，尾数 0，值为 $-2^{17}$。只有 A 在选项中。",
    "keyPoints": [
     "补码",
     "IEEE 754"
    ],
    "difficulty": "中等",
    "tags": [
     "2020真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2020-14",
    "paperQuestionNumber": 14,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "数据的存储与排列",
    "type": "choice",
    "question": "在按字节编址、采用小端方式的32位计算机中，按边界对齐方式为以下 C 语言结构型变量 a 分配存储空间。\n\n```c\nstruct record {\n    short x1;\n    int   x2;\n} a;\n```\n\n若 a 的首地址为2020 FE00H，a 的成员变量 x2 的机器数为1234 0000H，则其中34H所在存储单元的地址是",
    "options": [
     "A. 2020 FE03H",
     "B. 2020 FE04H",
     "C. 2020 FE05H",
     "D. 2020 FE06H"
    ],
    "correctAnswer": "D",
    "explanation": "x1 为 short 占 FE00H～FE01H；x2 为 int 需 4 字节对齐，放在 2020 FE04H～FE07H。小端方式下 1234 0000H 的字节依次为 00、00、34、12，故 34H 在 2020 FE06H。",
    "keyPoints": [
     "边界对齐",
     "小端方式"
    ],
    "difficulty": "简单",
    "tags": [
     "2020真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2020-15",
    "paperQuestionNumber": 15,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "存储器层次结构",
    "type": "choice",
    "question": "下列关于 TLB 和 Cache 的叙述中，错误的是",
    "options": [
     "A. 命中率都与程序局部性有关",
     "B. 缺失后都需要去访问主存",
     "C. 缺失处理都可以由硬件实现",
     "D. 都由 DRAM 存储器组成"
    ],
    "correctAnswer": "D",
    "explanation": "TLB 与 Cache 都依赖局部性，缺失后都需访问主存，缺失处理可由硬件完成。但它们都用高速 SRAM 实现，不是 DRAM，D 错误。",
    "keyPoints": [
     "TLB",
     "Cache",
     "SRAM"
    ],
    "difficulty": "简单",
    "tags": [
     "2020真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2020-16",
    "paperQuestionNumber": 16,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "指令格式",
    "type": "choice",
    "question": "某计算机采用16位定长指令字格式，操作码位数和寻址方式位数固定，指令系统有48条指令，支持直接、间接、立即、相对4种寻址方式。单地址指令中，直接寻址方式的可寻址范围是",
    "options": [
     "A. 0～255",
     "B. 0～1023",
     "C. −128～127",
     "D. −512～511"
    ],
    "correctAnswer": "A",
    "explanation": "48 条指令需 6 位操作码，4 种寻址方式需 2 位，16 位指令剩余 8 位作地址码。直接寻址的地址为无符号数，可寻址范围为 0～255。",
    "keyPoints": [
     "操作码位数",
     "寻址方式字段",
     "直接寻址范围"
    ],
    "difficulty": "简单",
    "tags": [
     "2020真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2020-17",
    "paperQuestionNumber": 17,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "CPU 结构",
    "type": "choice",
    "question": "下列给出的处理器类型中，理想情况下，CPI 为1的是\n\nⅠ．单周期 CPU\nⅡ．多周期 CPU\nⅢ．基本流水线 CPU\nⅣ．超标量流水线 CPU",
    "options": [
     "A. 仅Ⅰ、Ⅱ",
     "B. 仅Ⅰ、Ⅲ",
     "C. 仅Ⅱ、Ⅳ",
     "D. 仅Ⅲ、Ⅳ"
    ],
    "correctAnswer": "B",
    "explanation": "单周期 CPU 每条指令一个时钟周期，CPI=1；理想的基本流水线每个周期完成一条指令，CPI=1。多周期 CPU 的 CPI 大于 1，超标量流水线每周期可完成多条指令，CPI 小于 1。",
    "keyPoints": [
     "CPI",
     "单周期",
     "流水线"
    ],
    "difficulty": "简单",
    "tags": [
     "2020真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2020-18",
    "paperQuestionNumber": 18,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "异常与中断",
    "type": "choice",
    "question": "下列关于“自陷”（Trap，也称陷阱）的叙述中，错误的是",
    "options": [
     "A. 自陷是通过陷阱指令预先设定的一类外部中断事件",
     "B. 自陷可用于实现程序调试时的断点设置和单步跟踪",
     "C. 自陷发生后 CPU 将转去执行操作系统内核相应程序",
     "D. 自陷处理完成后将返回到陷阱指令的下一条指令执行"
    ],
    "correctAnswer": "A",
    "explanation": "自陷是执行陷阱指令时由 CPU 内部产生的异常，属于内部事件，而不是外部中断，A 错误。自陷可用于断点、单步跟踪和系统调用，处理后返回陷阱指令的下一条指令。",
    "keyPoints": [
     "陷阱",
     "内部异常"
    ],
    "difficulty": "简单",
    "tags": [
     "2020真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2020-19",
    "paperQuestionNumber": 19,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "总线",
    "type": "choice",
    "question": "QPI 总线是一种点对点全双工同步串行总线，总线上的设备可同时接收和发送信息，每个方向可同时传输20位信息（16位数据+4位校验位），每个 QPI 数据包有80位信息，分2个时钟周期传送，每个时钟周期传送2次。因此，QPI 总线带宽为：每秒传送次数 $\\times\\ 2\\ \\text{B} \\times 2$。若 QPI 时钟频率为2.4 GHz，则总线带宽为",
    "options": [
     "A. 4.8 GB/s",
     "B. 9.6 GB/s",
     "C. 19.2 GB/s",
     "D. 38.4 GB/s"
    ],
    "correctAnswer": "C",
    "explanation": "时钟 2.4 GHz、每周期传送 2 次，每秒传送 $4.8\\times10^9$ 次；每次每方向 2 B 数据，双向，带宽 $4.8\\text{ G}\\times2\\text{ B}\\times2=19.2$ GB/s。",
    "keyPoints": [
     "QPI",
     "总线带宽"
    ],
    "difficulty": "简单",
    "tags": [
     "2020真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2020-20",
    "paperQuestionNumber": 20,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "异常与中断",
    "type": "choice",
    "question": "下列事件中，属于外部中断事件的是\n\nⅠ．访存时缺页\nⅡ．定时器到时\nⅢ．网络数据包到达",
    "options": [
     "A. 仅Ⅰ、Ⅱ",
     "B. 仅Ⅰ、Ⅲ",
     "C. 仅Ⅱ、Ⅲ",
     "D. Ⅰ、Ⅱ和Ⅲ"
    ],
    "correctAnswer": "C",
    "explanation": "定时器到时、网络数据包到达都来自 CPU 外部设备，属于外部中断；缺页是访存时 CPU 内部检测到的异常（故障）。",
    "keyPoints": [
     "外部中断",
     "缺页异常"
    ],
    "difficulty": "简单",
    "tags": [
     "2020真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2020-21",
    "paperQuestionNumber": 21,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "中断系统",
    "type": "choice",
    "question": "外部中断包括不可屏蔽中断（NMI）和可屏蔽中断。下列关于外部中断的叙述中，错误的是",
    "options": [
     "A. CPU 处于关中断状态时，也能响应 NMI 请求",
     "B. 一旦可屏蔽中断请求信号有效，CPU 将立即响应",
     "C. 不可屏蔽中断的优先级比可屏蔽中断的优先级高",
     "D. 可通过中断屏蔽字改变可屏蔽中断的处理优先级"
    ],
    "correctAnswer": "B",
    "explanation": "可屏蔽中断请求有效后，CPU 还要处于开中断状态且当前指令执行结束、未被屏蔽时才响应，并非立即响应，B 错误。",
    "keyPoints": [
     "不可屏蔽中断",
     "可屏蔽中断",
     "屏蔽字"
    ],
    "difficulty": "简单",
    "tags": [
     "2020真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2020-22",
    "paperQuestionNumber": 22,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "DMA 方式",
    "type": "choice",
    "question": "若设备采用周期挪用 DMA 方式进行输入输出，每次 DMA 传送的数据块大小为512字节，相应的 I/O 接口中有一个32位数据缓冲寄存器。对于数据输入过程，下列叙述中，错误的是",
    "options": [
     "A. 每准备好32位数据，DMA 控制器就发出一次总线请求",
     "B. 相对于 CPU，DMA 控制器的总线使用权的优先级更高",
     "C. 在整个数据块的传送过程中，CPU 不可以访问主存储器",
     "D. 数据块传送结束时，会产生“DMA 传送结束”中断请求"
    ],
    "correctAnswer": "C",
    "explanation": "周期挪用方式下 DMA 每次只“挪用”一个存储周期传送一个字，其余时间 CPU 仍可访问主存，并不是整个数据块传送期间 CPU 都不能访存，C 错误。",
    "keyPoints": [
     "周期挪用",
     "总线优先级"
    ],
    "difficulty": "中等",
    "tags": [
     "2020真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2020-23",
    "paperQuestionNumber": 23,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "文件的打开与共享",
    "type": "choice",
    "question": "若多个进程共享同一个文件 F，则下列叙述中，正确的是",
    "options": [
     "A. 各进程只能用“读”方式打开文件 F",
     "B. 在系统打开文件表中仅有一个表项包含 F 的属性",
     "C. 各进程的用户打开文件表中关于 F 的表项内容相同",
     "D. 进程关闭 F 时，系统删除 F 在系统打开文件表中的表项"
    ],
    "correctAnswer": "B",
    "explanation": "同一文件被多个进程打开时，系统打开文件表中只有一个表项保存 F 的属性（FCB 副本）并计数；各进程的用户打开文件表项中读写指针等各不相同；关闭时只有计数降为 0 才删除系统表项。共享时也可用写方式打开。",
    "keyPoints": [
     "系统打开文件表",
     "用户打开文件表"
    ],
    "difficulty": "中等",
    "tags": [
     "2020真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2020-24",
    "paperQuestionNumber": 24,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "文件物理结构",
    "type": "choice",
    "question": "下列选项中，支持文件长度可变、随机访问的磁盘存储空间分配方式是",
    "options": [
     "A. 索引分配",
     "B. 链接分配",
     "C. 连续分配",
     "D. 动态分区分配"
    ],
    "correctAnswer": "A",
    "explanation": "索引分配通过索引表可以直接找到任一逻辑块，支持随机访问，文件增长时只需在索引表中增加表项，长度可变。链接分配不便随机访问，连续分配不便增长，动态分区分配是内存管理方法。",
    "keyPoints": [
     "索引分配",
     "随机访问"
    ],
    "difficulty": "简单",
    "tags": [
     "2020真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2020-25",
    "paperQuestionNumber": 25,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "中断处理",
    "type": "choice",
    "question": "下列与中断相关的操作中，由操作系统完成的是\n\nⅠ．保存被中断程序的断点\nⅡ．提供中断服务\nⅢ．初始化中断向量表\nⅣ．保存中断屏蔽字",
    "options": [
     "A. 仅Ⅰ、Ⅱ",
     "B. 仅Ⅰ、Ⅱ、Ⅳ",
     "C. 仅Ⅲ、Ⅳ",
     "D. 仅Ⅱ、Ⅲ、Ⅳ"
    ],
    "correctAnswer": "D",
    "explanation": "保存断点（PC）由硬件中断隐指令完成。中断服务程序、初始化中断向量表、保存中断屏蔽字等都由操作系统完成。",
    "keyPoints": [
     "中断隐指令",
     "中断服务",
     "中断向量表"
    ],
    "difficulty": "中等",
    "tags": [
     "2020真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2020-26",
    "paperQuestionNumber": 26,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "处理机调度",
    "type": "choice",
    "question": "下列与进程调度有关的因素中，在设计多级反馈队列调度算法时需要考虑的是\n\nⅠ．就绪队列的数量\nⅡ．就绪队列的优先级\nⅢ．各就绪队列的调度算法\nⅣ．进程在就绪队列间的迁移条件",
    "options": [
     "A. 仅Ⅰ、Ⅱ",
     "B. 仅Ⅲ、Ⅳ",
     "C. 仅Ⅱ、Ⅲ、Ⅳ",
     "D. Ⅰ、Ⅱ、Ⅲ和Ⅳ"
    ],
    "correctAnswer": "D",
    "explanation": "设计多级反馈队列需决定队列个数、各队列优先级、每个队列采用的调度算法（及时间片）以及进程在队列间升降的条件，四项都要考虑。",
    "keyPoints": [
     "多级反馈队列"
    ],
    "difficulty": "简单",
    "tags": [
     "2020真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2020-27",
    "paperQuestionNumber": 27,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "死锁",
    "type": "choice",
    "question": "某系统中有 A、B 两类资源各6个，$t$ 时刻资源分配及需求情况如下表所示。\n\n| 进程 | A 已分配数量 | B 已分配数量 | A 需求总量 | B 需求总量 |\n|---|---|---|---|---|\n| P1 | 2 | 3 | 4 | 4 |\n| P2 | 2 | 1 | 3 | 1 |\n| P3 | 1 | 2 | 3 | 4 |\n\n$t$ 时刻安全性检测结果是",
    "options": [
     "A. 存在安全序列 P1、P2、P3",
     "B. 存在安全序列 P2、P1、P3",
     "C. 存在安全序列 P2、P3、P1",
     "D. 不存在安全序列"
    ],
    "correctAnswer": "B",
    "explanation": "可用资源 A=6−5=1，B=6−6=0。尚需：P1(2,1)，P2(1,0)，P3(2,2)。只有 P2 可满足，完成后可用变为 (3,1)；再满足 P1，完成后为 (5,4)；最后满足 P3。安全序列为 P2、P1、P3。",
    "keyPoints": [
     "银行家算法",
     "安全序列"
    ],
    "difficulty": "中等",
    "tags": [
     "2020真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2020-28",
    "paperQuestionNumber": 28,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "虚拟内存管理",
    "type": "choice",
    "question": "下列因素中，影响请求分页系统有效（平均）访存时间的是\n\nⅠ．缺页率\nⅡ．磁盘读写时间\nⅢ．内存访问时间\nⅣ．执行缺页处理程序的 CPU 时间",
    "options": [
     "A. 仅Ⅱ、Ⅲ",
     "B. 仅Ⅰ、Ⅳ",
     "C. 仅Ⅰ、Ⅲ、Ⅳ",
     "D. Ⅰ、Ⅱ、Ⅲ和Ⅳ"
    ],
    "correctAnswer": "D",
    "explanation": "有效访存时间 = (1−缺页率)×内存访问时间 + 缺页率×缺页处理时间，后者包括缺页处理程序的 CPU 时间和磁盘读写时间。四项都会影响。",
    "keyPoints": [
     "有效访存时间",
     "缺页处理"
    ],
    "difficulty": "简单",
    "tags": [
     "2020真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2020-29",
    "paperQuestionNumber": 29,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "进程控制",
    "type": "choice",
    "question": "下列关于父进程与子进程的叙述中，错误的是",
    "options": [
     "A. 父进程与子进程可以并发执行",
     "B. 父进程与子进程共享虚拟地址空间",
     "C. 父进程与子进程有不同的进程控制块",
     "D. 父进程与子进程不能同时使用同一临界资源"
    ],
    "correctAnswer": "B",
    "explanation": "子进程有自己的 PCB 和独立的虚拟地址空间（如 fork 复制父进程地址空间），不与父进程共享，B 错误。父子进程可并发，对临界资源也需互斥使用。",
    "keyPoints": [
     "父子进程",
     "地址空间"
    ],
    "difficulty": "简单",
    "tags": [
     "2020真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2020-30",
    "paperQuestionNumber": 30,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "设备独立性",
    "type": "choice",
    "question": "对于具备设备独立性的系统，下列叙述中，错误的是",
    "options": [
     "A. 可以使用文件名访问物理设备",
     "B. 用户程序使用逻辑设备名访问物理设备",
     "C. 需要建立逻辑设备与物理设备之间的映射关系",
     "D. 更换物理设备后必须修改访问该设备的应用程序"
    ],
    "correctAnswer": "D",
    "explanation": "设备独立性就是让应用程序使用逻辑设备名，由系统建立逻辑设备到物理设备的映射；更换物理设备时只需修改映射，不需修改应用程序，D 错误。",
    "keyPoints": [
     "逻辑设备",
     "设备独立性"
    ],
    "difficulty": "简单",
    "tags": [
     "2020真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2020-31",
    "paperQuestionNumber": 31,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "文件目录",
    "type": "choice",
    "question": "某文件系统的目录项由文件名和索引节点号构成。若每个目录项长度为64字节，其中4个字节存放索引节点号，60个字节存放文件名，文件名由小写英文字母构成，则该文件系统能创建的文件数量的上限为",
    "options": [
     "A. $2^{26}$",
     "B. $2^{32}$",
     "C. $2^{60}$",
     "D. $2^{64}$"
    ],
    "correctAnswer": "B",
    "explanation": "每个文件对应一个索引节点，索引节点号占 4 字节即 32 位，最多编号 $2^{32}$ 个索引节点，因此可创建的文件数上限为 $2^{32}$；文件名长度只影响命名空间，不是瓶颈。",
    "keyPoints": [
     "索引节点号",
     "文件数量上限"
    ],
    "difficulty": "简单",
    "tags": [
     "2020真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2020-32",
    "paperQuestionNumber": 32,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "临界区互斥",
    "type": "choice",
    "question": "下列准则中，实现临界区互斥机制必须遵循的是\n\nⅠ．两个进程不能同时进入临界区\nⅡ．允许进程访问空闲的临界资源\nⅢ．进程等待进入临界区的时间是有限的\nⅣ．不能进入临界区的执行态进程立即放弃 CPU",
    "options": [
     "A. 仅Ⅰ、Ⅳ",
     "B. 仅Ⅱ、Ⅲ",
     "C. 仅Ⅰ、Ⅱ、Ⅲ",
     "D. 仅Ⅰ、Ⅲ、Ⅳ"
    ],
    "correctAnswer": "C",
    "explanation": "互斥机制必须遵循空闲让进、忙则等待、有限等待；让权等待是最好遵循的原则，但不是必须的（如 Peterson 算法就是忙等）。故选Ⅰ、Ⅱ、Ⅲ。",
    "keyPoints": [
     "空闲让进",
     "忙则等待",
     "有限等待",
     "让权等待"
    ],
    "difficulty": "简单",
    "tags": [
     "2020真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2020-33",
    "paperQuestionNumber": 33,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "网络协议",
    "type": "choice",
    "question": "下图描述的协议要素是\n\nⅠ．语法\nⅡ．语义\nⅢ．时序\n\n【图】发送方与接收方两条向下的时间轴：发送方先向接收方发出一个报文，接收方随后向发送方发回一个报文，发送方之后再发出下一个报文（图中只表示报文交互的先后顺序）。",
    "options": [
     "A. 仅Ⅰ",
     "B. 仅Ⅱ",
     "C. 仅Ⅲ",
     "D. Ⅰ、Ⅱ和Ⅲ"
    ],
    "correctAnswer": "C",
    "explanation": "协议三要素中，语法规定数据格式，语义规定控制信息的含义和动作，时序（同步）规定事件发生的先后顺序。图中只描述了收发双方报文交互的先后次序，属于时序。",
    "keyPoints": [
     "协议三要素",
     "时序"
    ],
    "difficulty": "简单",
    "tags": [
     "2020真题",
     "408",
     "计算机网络"
    ],
    "hasFigure": true
   },
   {
    "id": "408-2020-34",
    "paperQuestionNumber": 34,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "网络层",
    "type": "choice",
    "question": "下列关于虚电路网络的叙述中，错误的是",
    "options": [
     "A. 可以确保数据分组传输顺序",
     "B. 需要为每条虚电路预分配带宽",
     "C. 建立虚电路时需要进行路由选择",
     "D. 依据虚电路号（VCID）进行数据分组转发"
    ],
    "correctAnswer": "B",
    "explanation": "虚电路建立时要选路，此后按虚电路号转发，分组按序到达。但虚电路是逻辑连接，仍是分组交换，不需要为每条虚电路预先分配固定带宽，B 错误。",
    "keyPoints": [
     "虚电路",
     "分组交换"
    ],
    "difficulty": "简单",
    "tags": [
     "2020真题",
     "408",
     "计算机网络"
    ]
   },
   {
    "id": "408-2020-35",
    "paperQuestionNumber": 35,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "网络设备",
    "type": "choice",
    "question": "下图所示的网络中，冲突域和广播域的个数分别是\n\n【图】一台路由器的两个接口各连接一台以太网交换机；每台交换机又各连接两台 100BaseT 集线器；每台集线器下连接两台主机（一台台式机、一台笔记本）。",
    "options": [
     "A. 2，2",
     "B. 2，4",
     "C. 4，2",
     "D. 4，4"
    ],
    "correctAnswer": "C",
    "explanation": "集线器不隔离冲突域，交换机每个端口是一个冲突域，路由器每个接口是一个广播域。4 台集线器各自构成一个冲突域，共 4 个；路由器两侧各一个广播域，共 2 个。",
    "keyPoints": [
     "冲突域",
     "广播域",
     "集线器",
     "交换机",
     "路由器"
    ],
    "difficulty": "简单",
    "tags": [
     "2020真题",
     "408",
     "计算机网络"
    ],
    "hasFigure": true
   },
   {
    "id": "408-2020-36",
    "paperQuestionNumber": 36,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "数据链路层",
    "type": "choice",
    "question": "假设主机甲采用停—等协议向主机乙发送数据帧，数据帧长与确认帧长均为1000 B，数据传输速率是10 kbps，单向传播时延是200 ms，则甲的最大信道利用率为",
    "options": [
     "A. 80%",
     "B. 66.7%",
     "C. 44.4%",
     "D. 40%"
    ],
    "correctAnswer": "D",
    "explanation": "数据帧发送时间 $8000/10000=0.8$ s，确认帧也需 0.8 s，往返传播 0.4 s，一个周期 2.0 s。最大信道利用率 $0.8/2.0=40\\%$。",
    "keyPoints": [
     "停-等协议",
     "信道利用率"
    ],
    "difficulty": "中等",
    "tags": [
     "2020真题",
     "408",
     "计算机网络"
    ]
   },
   {
    "id": "408-2020-37",
    "paperQuestionNumber": 37,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "无线局域网",
    "type": "choice",
    "question": "某 IEEE 802.11 无线局域网中，主机 H 与 AP 之间发送或接收 CSMA/CA 帧的过程如下图所示。在 H 或 AP 发送帧前所等待的帧间间隔时间（IFS）中，最长的是\n\n【图】H 与 AP 的时序图：H 等待 IFS1 后发送 RTS；AP 等待 IFS2 后回送 CTS；H 等待 IFS3 后发送 DATA；AP 等待 IFS4 后回送 ACK。",
    "options": [
     "A. IFS1",
     "B. IFS2",
     "C. IFS3",
     "D. IFS4"
    ],
    "correctAnswer": "A",
    "explanation": "RTS 是新一轮发送的开始，发送前需等待较长的 DIFS（IFS1）；CTS、DATA、ACK 都属于本次交互中的应答或后续帧，只需等待最短的 SIFS。最长的是 IFS1。",
    "keyPoints": [
     "DIFS",
     "SIFS",
     "帧间间隔"
    ],
    "difficulty": "简单",
    "tags": [
     "2020真题",
     "408",
     "计算机网络"
    ],
    "hasFigure": true
   },
   {
    "id": "408-2020-38",
    "paperQuestionNumber": 38,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "TCP 拥塞控制",
    "type": "choice",
    "question": "若主机甲与主机乙已建立一条 TCP 连接，最大段长（MSS）为1 KB，往返时间（RTT）为2 ms，则在不出现拥塞的前提下，拥塞窗口从8 KB增长到32 KB所需的最长时间是",
    "options": [
     "A. 4 ms",
     "B. 8 ms",
     "C. 24 ms",
     "D. 48 ms"
    ],
    "correctAnswer": "D",
    "explanation": "求“最长”时间，应假设一直处于拥塞避免阶段，每个 RTT 拥塞窗口只增加 1 个 MSS。从 8 KB 增到 32 KB 需 24 个 RTT，即 $24\\times2=48$ ms。",
    "keyPoints": [
     "拥塞避免",
     "加法增大"
    ],
    "difficulty": "中等",
    "tags": [
     "2020真题",
     "408",
     "计算机网络"
    ]
   },
   {
    "id": "408-2020-39",
    "paperQuestionNumber": 39,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "TCP 连接管理",
    "type": "choice",
    "question": "若主机甲与主机乙建立 TCP 连接时，发送的 SYN 段中的序号为1000，在断开连接时，甲发送给乙的 FIN 段中的序号为5001，则在无任何重传的情况下，甲向乙已经发送的应用层数据的字节数为",
    "options": [
     "A. 4002",
     "B. 4001",
     "C. 4000",
     "D. 3999"
    ],
    "correctAnswer": "C",
    "explanation": "SYN 段消耗一个序号 1000，数据从序号 1001 开始；FIN 的序号 5001 表示数据最后一个字节的序号为 5000。已发送数据为 1001～5000，共 4000 字节。",
    "keyPoints": [
     "序号",
     "SYN",
     "FIN"
    ],
    "difficulty": "简单",
    "tags": [
     "2020真题",
     "408",
     "计算机网络"
    ]
   },
   {
    "id": "408-2020-40",
    "paperQuestionNumber": 40,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "DNS 与 HTTP",
    "type": "choice",
    "question": "假设下图所示网络中的本地域名服务器只提供递归查询服务，其他域名服务器均只提供迭代查询服务；局域网内主机访问 Internet 上各服务器的往返时间（RTT）均为10 ms，忽略其他各种时延。若主机 H 通过超链接 http://www.abc.com/index.html 请求浏览纯文本 Web 页 index.html，则从点击超链接开始到浏览器接收到 index.html 页面为止，所需的最短时间与最长时间分别是\n\n【图】主机 H 与本地域名服务器位于同一局域网，局域网经路由器接入 Internet；Internet 上有根域名服务器、com 顶级域名服务器、abc.com 域名服务器和 Web 服务器 www.abc.com。",
    "options": [
     "A. 10 ms，40 ms",
     "B. 10 ms，50 ms",
     "C. 20 ms，40 ms",
     "D. 20 ms，50 ms"
    ],
    "correctAnswer": "D",
    "explanation": "最短：本地域名服务器已缓存 www.abc.com 的地址（局域网内查询时延忽略），只需 1 个 RTT 建 TCP 连接、1 个 RTT 请求并接收页面，共 20 ms。最长：本地域名服务器需依次迭代查询根、com、abc.com 三个服务器，各 10 ms，共 30 ms，再加 20 ms，合计 50 ms。",
    "keyPoints": [
     "递归查询",
     "迭代查询",
     "TCP连接",
     "RTT"
    ],
    "difficulty": "中等",
    "tags": [
     "2020真题",
     "408",
     "计算机网络"
    ],
    "hasFigure": true
   },
   {
    "id": "408-2020-41",
    "paperQuestionNumber": 41,
    "score": 13,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "线性表的顺序存储",
    "type": "analysis",
    "question": "（13分）定义三元组 $(a,b,c)$（$a$，$b$，$c$ 均为整数）的距离 $D=|a-b|+|b-c|+|c-a|$。给定3个非空整数集合 S1、S2 和 S3，按升序分别存储在3个数组中。请设计一个尽可能高效的算法，计算并输出所有可能的三元组 $(a,b,c)$（$a \\in \\text{S1}$，$b \\in \\text{S2}$，$c \\in \\text{S3}$）中的最小距离。例如，S1 = {−1，0，9}，S2 = {−25，−10，10，11}，S3 = {2，9，17，30，41}，则最小距离为2，相应的三元组为(9，10，9)。要求：\n\n(1) 给出算法的基本设计思想。\n(2) 根据设计思想，采用 C 或 C++ 语言描述算法，关键之处给出注释。\n(3) 说明你所设计算法的时间复杂度和空间复杂度。",
    "correctAnswer": "D=2(max−min)。用三个下标 i、j、k 分别扫描 A、B、C，每次计算当前三元组距离并更新最小值，然后把三者中最小元素的下标后移，直到某个数组扫描完。时间复杂度 O(|S1|+|S2|+|S3|)，空间复杂度 O(1)。",
    "explanation": "三个数在数轴上，$|a-b|+|b-c|+|c-a|$ 恰好等于最大值与最小值之差的 2 倍。固定当前三元组后，最大值不变或增大的移动都无法让距离变小，唯一可能缩小距离的是把最小元素换成它所在数组中的下一个更大的元素。所以每步只需将最小元素的下标加 1，三个数组合计最多扫描一遍。",
    "steps": [
     "基本思想：$D=2(\\max-\\min)$。令 i=j=k=0，min 初值为 INT_MAX。当三个下标都未越界时：计算 (A[i],B[j],C[k]) 的距离，若更小则更新 min；然后把三者中最小值所在数组的下标加 1。循环结束后 min 即为所求（min 为 0 时可提前结束）。",
     "算法实现：\n```c\n#include <limits.h>\n#include <stdlib.h>\n\nint findMinTrip(int A[], int n, int B[], int m, int C[], int p)\n{\n    int i = 0, j = 0, k = 0, min = INT_MAX, d;\n    while (i < n && j < m && k < p && min > 0) {\n        d = abs(A[i] - B[j]) + abs(B[j] - C[k]) + abs(C[k] - A[i]);\n        if (d < min) min = d;                     // 更新最小距离\n        if (A[i] <= B[j] && A[i] <= C[k]) i++;    // A[i] 最小，后移 i\n        else if (B[j] <= A[i] && B[j] <= C[k]) j++; // B[j] 最小，后移 j\n        else k++;                                 // C[k] 最小，后移 k\n    }\n    return min;\n}\n```",
     "示例验证：S1={−1,0,9}，S2={−25,−10,10,11}，S3={2,9,17,30,41}，扫描到 (9,10,9) 时 $D=1+1+0=2$ 为最小。",
     "复杂度：每次循环至少一个下标加 1，总循环次数不超过 $|S1|+|S2|+|S3|=n$，时间复杂度 $O(n)$；只用常数个变量，空间复杂度 $O(1)$。"
    ],
    "keyPoints": [
     "多指针扫描",
     "有序数组",
     "贪心",
     "最小距离"
    ],
    "difficulty": "困难",
    "tags": [
     "2020真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2020-42",
    "paperQuestionNumber": 42,
    "score": 10,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "哈夫曼编码与二叉树",
    "type": "analysis",
    "question": "（10分）若任一个字符的编码都不是其他字符编码的前缀，则称这种编码具有前缀特性。现有某字符集（字符个数≥2）的不等长编码，每个字符的编码均为二进制的0、1序列，最长为 $L$ 位，且具有前缀特性。请回答下列问题。\n\n(1) 哪种数据结构适宜保存上述具有前缀特性的不等长编码？\n(2) 基于你所设计的数据结构，简述从0/1串到字符串的译码过程。\n(3) 简述判定某字符集的不等长编码是否具有前缀特性的过程。",
    "correctAnswer": "(1) 用二叉树保存：左分支表示 0、右分支表示 1，每个字符的编码对应从根到某叶结点的路径，叶结点存字符；(2) 从根出发按 0/1 逐位向左/右走，到达叶结点输出字符并回到根，直到串结束；(3) 依次把每个编码插入初始只有根的二叉树：途中遇到叶结点，或整条编码都没有创建新结点（落在已有结点上），则不具有前缀特性；所有编码都在最后一位创建新叶结点则具有前缀特性。",
    "explanation": "前缀特性等价于：在编码二叉树中每个字符都对应叶结点，没有字符的编码路径经过另一个字符的叶结点。这样一来，译码时一走到叶结点就能确定一个字符；判定时也只需在建树过程中检查路径是否“撞上”已有叶结点或停在已有结点上。树高不超过 $L$。",
    "steps": [
     "(1) 选用二叉树（0/1 字典树）：从根开始，编码中的 0 对应左分支、1 对应右分支，一个编码对应一条从根到叶的路径，叶结点保存对应字符。",
     "(2) 译码：指针从根开始，从左到右读 0/1 串，读到 0 走左孩子、读到 1 走右孩子；到达叶结点时输出其字符，指针回到根，继续读下一位，直到串读完。",
     "(3) 判定：初始树只含根。对每个编码，从根开始按位下移，遇到空指针就新建结点。若途中到达一个已有的叶结点（某字符编码是当前编码的前缀），或处理完全部位都没有新建结点（当前编码是已有编码的前缀或与之相同），则不具有前缀特性；否则（最后一位新建了叶结点）继续下一个编码。所有编码都通过则具有前缀特性。"
    ],
    "keyPoints": [
     "前缀编码",
     "二叉树（字典树）",
     "译码"
    ],
    "difficulty": "中等",
    "tags": [
     "2020真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2020-43",
    "paperQuestionNumber": 43,
    "score": 13,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "定点数运算与运算器",
    "type": "analysis",
    "question": "（13分）有实现 $x \\times y$ 的两个 C 语言函数如下：\n\n```c\nunsigned umul(unsigned x, unsigned y) { return x * y; }\nint imul(int x, int y) { return x * y; }\n```\n\n假定某计算机 M 中 ALU 只能进行加减运算和逻辑运算。请回答下列问题。\n\n(1) 若 M 的指令系统中没有乘法指令，但有加法、减法和移位等指令，则在 M 上也能实现上述两个函数中的乘法运算，为什么？\n(2) 若 M 的指令系统中有乘法指令，则基于 ALU、移位器、寄存器以及相应控制逻辑实现乘法指令时，控制逻辑的作用是什么？\n(3) 针对以下三种情况：a）没有乘法指令；b）有使用 ALU 和移位器实现的乘法指令；c）有使用阵列乘法器实现的乘法指令，函数 umul() 在哪种情况下执行时间最长？哪种情况下执行时间最短？说明理由。\n(4) $n$ 位整数乘法指令可保存 $2n$ 位乘积，当仅取低 $n$ 位为乘积时，其结果可能会发生溢出。当 $n=32$、$x=2^{31}-1$、$y=2$ 时，带符号整数乘法指令和无符号整数乘法指令得到的 $x \\times y$ 的 $2n$ 位乘积分别是什么（用十六进制表示）？此时函数 umul() 和 imul() 的返回结果是否溢出？对于无符号整数乘法运算，当仅取乘积的低 $n$ 位作为乘法结果时，如何用 $2n$ 位乘积进行溢出判断？",
    "correctAnswer": "(1) 乘法可以分解为若干次加法和移位，编译器可用比较、加法、移位等指令组成循环实现；(2) 控制逻辑控制循环次数，并根据乘数当前位控制是否做加法以及移位操作；(3) a）最长，c）最短；(4) 两种乘法的 64 位乘积都是 0000 0000 FFFF FFFEH；imul 结果溢出，umul 不溢出；无符号乘法当 2n 位乘积高 n 位全为 0 时不溢出，否则溢出。",
    "explanation": "二进制乘法按乘数的每一位决定是否把被乘数（左移相应位数）加到部分积上，所以加法 + 移位即可完成。用软件循环实现时每一步都要取指、译码、执行多条指令；硬件乘法指令中，ALU+移位器方案需要多个时钟周期迭代，阵列乘法器用组合逻辑一次算出乘积。",
    "steps": [
     "(1) 乘法可以通过“判断乘数当前位—累加被乘数—移位”的循环实现，编译器把乘法翻译成由比较、加法、移位、条件转移等指令构成的循环代码段即可。",
     "(2) 控制逻辑的作用：控制迭代次数（n 次）；在每一步根据乘数的当前位控制 ALU 是否做加法；控制部分积和乘数的移位。",
     "(3) a）每完成一次乘法要执行一个循环，包含大量指令，每条指令都要取指、译码、执行，时间最长；b）一条乘法指令，但需多个时钟周期逐位迭代；c）阵列乘法器一个时钟周期内即可得出乘积，时间最短。",
     "(4) $x=2^{31}-1=7FFF\\,FFFFH$，$x\\times2=2^{32}-2$。带符号与无符号乘法得到的 64 位乘积都是 0000 0000 FFFF FFFEH。imul 取低 32 位 FFFF FFFEH 解释为 −2，而真值 $2^{32}-2$ 超出 int 范围，溢出（高 32 位不是低 32 位符号位的扩展）；umul 取低 32 位为 $2^{32}-2$，在 unsigned 范围内，不溢出。无符号乘法判断：若 2n 位乘积的高 n 位全为 0 则不溢出，否则溢出。"
    ],
    "keyPoints": [
     "乘法实现",
     "移位加法",
     "阵列乘法器",
     "乘法溢出判断"
    ],
    "difficulty": "中等",
    "tags": [
     "2020真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2020-44",
    "paperQuestionNumber": 44,
    "score": 10,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "Cache",
    "type": "analysis",
    "question": "（10分）假定主存地址为32位，按字节编址，指令 Cache 和数据 Cache 与主存之间均采用8路组相联映射方式、直写（Write Through）写策略和 LRU 替换算法，主存块大小为64 B，数据区容量各为32 KB，开始时 Cache 均为空。请回答下列问题。\n\n(1) Cache 每一行中标记（Tag）、LRU 位各占几位？是否有修改位？\n(2) 有如下 C 语言程序段：\n\n```c\nfor (k = 0; k < 1024; k++)\n    s[k] = 2 * s[k];\n```\n\n若数组 s 及变量 k 均为 int 型，int 型数据占4 B，变量 k 分配在寄存器中，数组 s 在主存中的起始地址为0080 00C0H，则该程序段执行过程中，访问数组 s 的数据 Cache 缺失次数为多少？\n(3) 若 CPU 最先开始的访问操作是读取主存单元0001 0003H中的指令，简要说明从 Cache 中访问该指令的过程，包括 Cache 缺失处理过程。",
    "correctAnswer": "(1) Tag 占 20 位，LRU 位占 3 位，直写方式无修改位；(2) 缺失 64 次；(3) 地址 0001 0003H 映射到指令 Cache 第 0 组，开始时 Cache 为空必然缺失；从主存读出该块装入第 0 组任意空行，填写 Tag=00010H、置有效位并更新 LRU 位，再按块内地址 000011B 取出指令送 CPU。",
    "explanation": "块 64 B → 块内地址 6 位；每个 Cache 32 KB、8 路组相联：组数 $32\\text{ KB}/(64\\text{ B}\\times8)=64$，组号 6 位；Tag $=32-6-6=20$ 位。8 路 LRU 需要能表示 8 行的使用次序，每行 3 位计数。直写时主存总是最新，不需要修改位。",
    "steps": [
     "(1) 主存地址划分：Tag 20 位 | 组号 6 位 | 块内地址 6 位。8 路组相联，LRU 位每行 3 位（$\\log_2 8$）。采用直写，不需要修改位。",
     "(2) s 起始地址 0080 00C0H 低 6 位为 0，恰在块边界。数组共 $1024\\times4=4096$ B = 64 个主存块，每块含 16 个元素。按顺序访问时每块第一次读 s[k] 缺失并调入整块，其后的读和写都命中（直写时写命中照常写 Cache 并写主存）。数组 s 共缺失 64 次。",
     "(3) 0001 0003H 的低 6 位为 000011B（块内地址），第 6～11 位为 000000B（组号 0），高 20 位为 00010H（Tag）。指令 Cache 初始为空，第 0 组各行有效位均为 0，访问缺失；于是从主存读出该块，放入第 0 组的任一空行，写入 Tag 00010H、置有效位为 1、更新 LRU 位，最后按块内地址 000011B 从该行取出指令送 CPU。"
    ],
    "keyPoints": [
     "组相联映射",
     "地址划分",
     "LRU位",
     "直写",
     "Cache缺失次数"
    ],
    "difficulty": "中等",
    "tags": [
     "2020真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2020-45",
    "paperQuestionNumber": 45,
    "score": 7,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "进程同步",
    "type": "analysis",
    "question": "（7分）现有5个操作 A、B、C、D 和 E，操作 C 必须在 A 和 B 完成后执行，操作 E 必须在 C 和 D 完成后执行。请使用信号量的 wait()、signal() 操作（P、V 操作）描述上述操作之间的同步关系，并说明所用信号量及其初值。",
    "correctAnswer": "设 SAC、SBC、SCE、SDE 四个同步信号量，初值均为 0：A 完成后 V(SAC)，B 完成后 V(SBC)，C 执行前 P(SAC)、P(SBC)，完成后 V(SCE)；D 完成后 V(SDE)；E 执行前 P(SCE)、P(SDE)。",
    "explanation": "这是前驱图同步问题：对每一条“X 必须在 Y 之前”的前驱关系设置一个初值为 0 的信号量，X 完成后对其执行 V，Y 开始前对其执行 P。题中前驱关系为 A→C、B→C、C→E、D→E 共四条。",
    "steps": [
     "信号量（初值均为 0）：SAC 表示 A 是否完成（控制 A→C），SBC 控制 B→C，SCE 控制 C→E，SDE 控制 D→E。",
     "同步描述：\n```c\nsemaphore SAC = 0, SBC = 0, SCE = 0, SDE = 0;\nCoBegin\n    { 操作A; signal(SAC); }\n    { 操作B; signal(SBC); }\n    { wait(SAC); wait(SBC); 操作C; signal(SCE); }\n    { 操作D; signal(SDE); }\n    { wait(SCE); wait(SDE); 操作E; }\nCoEnd\n```"
    ],
    "keyPoints": [
     "信号量",
     "前驱关系",
     "同步"
    ],
    "difficulty": "简单",
    "tags": [
     "2020真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2020-46",
    "paperQuestionNumber": 46,
    "score": 8,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "虚拟内存管理",
    "type": "analysis",
    "question": "（8分）某32位系统采用基于二级页表的请求分页存储管理方式，按字节编址，页目录项和页表项长度均为4字节，虚拟地址结构如下所示。\n\n| 页目录号（10位） | 页号（10位） | 页内偏移量（12位） |\n|---|---|---|\n\n某 C 程序中数组 a[1024][1024] 的起始虚拟地址为1080 0000H，数组元素占4字节。该程序运行时，其进程的页目录起始物理地址为0020 1000H，请回答下列问题。\n(1) 数组元素 a[1][2] 的虚拟地址是什么？对应的页目录号和页号分别是什么？对应的页目录项的物理地址是什么？若该页目录项中存放的页框号为00301H，则 a[1][2] 所在页对应的页表项的物理地址是什么？\n(2) 数组 a 在虚拟地址空间中所占区域是否必须连续？在物理地址空间中所占区域是否必须连续？\n(3) 已知数组 a 按行优先方式存放，若对数组 a 分别按行遍历和按列遍历，则哪一种遍历方式的局部性更好？",
    "correctAnswer": "(1) a[1][2] 虚拟地址 1080 1008H，页目录号 042H，页号 001H；页目录项物理地址 0020 1108H；页表项物理地址 0030 1004H；(2) 虚拟地址空间中必须连续，物理地址空间中不必连续；(3) 按行遍历局部性更好。",
    "explanation": "数组按行优先连续存放，元素地址 = 起始地址 + (行号×1024 + 列号)×4。页目录项地址 = 页目录起始物理地址 + 页目录号×4；页表项地址 = 页表所在页框起始物理地址 + 页号×4。",
    "steps": [
     "(1) a[1][2] 的虚拟地址 = 1080 0000H + (1×1024+2)×4 = 1080 0000H + 1008H = 1080 1008H = 0001 0000 10 | 00 0000 0001 | 0000 0000 1000B，页目录号 = 00 0100 0010B = 042H，页号 = 001H。",
     "页目录项物理地址 = 0020 1000H + 042H×4 = 0020 1000H + 108H = 0020 1108H。页表所在页框号为 00301H，页表起始物理地址为 0030 1000H，页表项物理地址 = 0030 1000H + 001H×4 = 0030 1004H。",
     "(2) C 语言数组在程序的虚拟地址空间中必须连续存放；分页管理下各虚拟页可映射到任意物理页框，物理地址空间中不必连续。",
     "(3) 数组按行存放，按行遍历时访问的地址连续，空间局部性好（缺页/缺失少）；按列遍历每次跨越 4 KB（恰好一页），局部性差。所以按行遍历更好。"
    ],
    "keyPoints": [
     "二级页表",
     "页目录项地址",
     "页表项地址",
     "局部性"
    ],
    "difficulty": "中等",
    "tags": [
     "2020真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2020-47",
    "paperQuestionNumber": 47,
    "score": 9,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "网络层",
    "type": "analysis",
    "question": "（9分）某校园网有两个局域网，通过路由器 R1、R2 和 R3 互联后接入 Internet，S1 和 S2 为以太网交换机。局域网采用静态 IP 地址配置，路由器部分接口以及各主机的 IP 地址如题47图所示。\n\n【图】题47图：R1 连接 Internet，并通过两条链路分别连接 R2 和 R3：R1–R2 链路上 R1 接口为 203.10.2.1/30、R2 接口为 203.10.2.2/30；R1–R3 链路上 R1 接口为 203.10.2.5/30、R3 接口为 203.10.2.6/30。R2、R3 均启用 NAT。R2 的局域网接口 192.168.1.1 连接交换机 S1，S1 下接 Web 服务器（192.168.1.2）和 H1（192.168.1.3）；R3 的局域网接口 192.168.1.1 连接交换机 S2，S2 下接 H2（192.168.1.2）和 H3（192.168.1.3）。\n\n假设 NAT 转换表结构为：\n\n| 外网 IP 地址 | 外网端口号 | 内网 IP 地址 | 内网端口号 |\n|---|---|---|---|\n| | | | |\n\n请回答下列问题。\n(1) 为使 H2 和 H3 能够访问 Web 服务器（使用默认端口号），需要进行什么配置？给出具体配置。\n(2) 若 H2 主动访问 Web 服务器时，将 HTTP 请求报文封装到 IP 数据报 P 中发送，则 H2 发送的 P 的源 IP 地址和目的 IP 地址分别是什么？经过 R3 转发后，P 的源 IP 地址和目的 IP 地址分别是什么？经过 R2 转发后，P 的源 IP 地址和目的 IP 地址分别是什么？",
    "correctAnswer": "(1) 在 R2 上配置静态 NAT 映射：外网 203.10.2.2:80 ↔ 内网 192.168.1.2:80；(2) H2 发出时：源 192.168.1.2，目的 203.10.2.2；经 R3 转发后：源 203.10.2.6，目的 203.10.2.2；经 R2 转发后：源 203.10.2.6，目的 192.168.1.2。",
    "explanation": "两个局域网都使用私有地址 192.168.1.0/24（甚至地址相同），外部主机无法直接访问 Web 服务器的私有地址。需要在 Web 服务器所在网络的 NAT 路由器 R2 上建立一条静态映射，把 R2 的公网地址和 80 端口映射到 Web 服务器的私有地址和 80 端口。H2 访问时以 R2 的公网地址为目的地址，两端的 NAT 分别改写源地址和目的地址。",
    "steps": [
     "(1) 在 R2 的 NAT 表中静态配置一项：外网 IP 203.10.2.2、外网端口 80，内网 IP 192.168.1.2、内网端口 80。这样外部访问 203.10.2.2:80 的请求会被转发给 Web 服务器。",
     "(2) H2 发出的 P：源 IP 192.168.1.2（H2 私有地址），目的 IP 203.10.2.2（Web 服务器对外地址）。",
     "R3 做 NAT 时把源地址改为自己的外网地址：源 IP 203.10.2.6，目的 IP 203.10.2.2。",
     "R2 按静态映射把目的地址改为内网地址：源 IP 203.10.2.6，目的 IP 192.168.1.2。"
    ],
    "keyPoints": [
     "NAT",
     "静态NAT映射",
     "内网服务器发布",
     "IP地址转换"
    ],
    "difficulty": "中等",
    "tags": [
     "2020真题",
     "408",
     "计算机网络"
    ],
    "answerNote": "图中路由器名称为依据官方答案推定（见 notes），不影响答案。",
    "hasFigure": true
   }
  ]
 },
 {
  "id": "paper-408-2019",
  "year": 2019,
  "domain": "cs_408",
  "category": "408",
  "paperType": "real",
  "badgeLabel": "2019 全国统考",
  "title": "2019 年全国硕士研究生招生考试 · 408 计算机学科专业基础真题",
  "subtitle": "全国统考 · 代码 408 · 满分 150 分 · 180 分钟",
  "totalScore": 150,
  "durationMinutes": 180,
  "description": "2019 年408全国统考真题整卷，共 47 题，含答案与逐题解析。",
  "isRecalled": false,
  "sources": [
   "https://raw.githubusercontent.com/DzmingLi/408-official-resources/master/历年真题+参考解答/2019/2019.typ",
   "https://raw.githubusercontent.com/DzmingLi/408-official-resources/master/历年真题+参考解答/2019/2019-答案.typ",
   "https://raw.githubusercontent.com/DzmingLi/408-official-resources/master/真题订正.org",
   "https://raw.githubusercontent.com/neville-studio/408-exam-paper/main/papers-rebuild/2019.pdf",
   "https://raw.githubusercontent.com/neville-studio/408-exam-paper/main/answers/2019-answer.pdf"
  ],
  "questions": [
   {
    "id": "408-2019-01",
    "paperQuestionNumber": 1,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "时间复杂度",
    "type": "choice",
    "question": "设 $n$ 是描述问题规模的非负整数，下列程序段的时间复杂度是\n\n```c\nx = 0;\nwhile (n >= (x+1)*(x+1))\n    x = x+1;\n```",
    "options": [
     "A. $O(\\log n)$",
     "B. $O(n^{1/2})$",
     "C. $O(n)$",
     "D. $O(n^2)$"
    ],
    "correctAnswer": "B",
    "explanation": "循环条件是 $(x+1)^2\\le n$，每次 $x$ 加 1。循环结束时 $x$ 约为 $\\sqrt n$，所以循环执行约 $\\sqrt n$ 次，时间复杂度为 $O(n^{1/2})$。",
    "keyPoints": [
     "循环次数分析"
    ],
    "difficulty": "简单",
    "tags": [
     "2019真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2019-02",
    "paperQuestionNumber": 2,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "树与二叉树的转换",
    "type": "choice",
    "question": "若将一棵树 $T$ 转化为对应的二叉树 BT，则下列对 BT 的遍历中，其遍历序列与 $T$ 的后根遍历序列相同的是",
    "options": [
     "A. 先序遍历",
     "B. 中序遍历",
     "C. 后序遍历",
     "D. 按层遍历"
    ],
    "correctAnswer": "B",
    "explanation": "树转二叉树后，结点的第一个孩子成为左孩子，右兄弟成为右孩子。树的后根遍历是“先依次遍历各子树，再访问根”，对应二叉树中“先左子树（孩子们），再根，再右子树（兄弟们）”，即中序遍历。",
    "keyPoints": [
     "孩子兄弟表示法",
     "后根遍历",
     "中序遍历"
    ],
    "difficulty": "简单",
    "tags": [
     "2019真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2019-03",
    "paperQuestionNumber": 3,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "哈夫曼树",
    "type": "choice",
    "question": "对 $n$ 个互不相同的符号进行哈夫曼编码。若生成的哈夫曼树共有115个结点，则 $n$ 的值是",
    "options": [
     "A. 56",
     "B. 57",
     "C. 58",
     "D. 60"
    ],
    "correctAnswer": "C",
    "explanation": "哈夫曼树中没有度为 1 的结点，$n$ 个叶结点对应 $n-1$ 个度为 2 的结点，共 $2n-1$ 个结点。$2n-1=115$，得 $n=58$。",
    "keyPoints": [
     "哈夫曼树结点数"
    ],
    "difficulty": "简单",
    "tags": [
     "2019真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2019-04",
    "paperQuestionNumber": 4,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "平衡二叉树",
    "type": "choice",
    "question": "在任意一棵非空平衡二叉树（AVL 树）$T_1$ 中，删除某结点 $v$ 之后形成平衡二叉树 $T_2$，再将 $v$ 插入 $T_2$ 形成平衡二叉树 $T_3$。下列关于 $T_1$ 与 $T_3$ 的叙述中，正确的是\n\nⅠ．若 $v$ 是 $T_1$ 的叶结点，则 $T_1$ 与 $T_3$ 可能不相同\nⅡ．若 $v$ 不是 $T_1$ 的叶结点，则 $T_1$ 与 $T_3$ 一定不相同\nⅢ．若 $v$ 不是 $T_1$ 的叶结点，则 $T_1$ 与 $T_3$ 一定相同",
    "options": [
     "A. 仅Ⅰ",
     "B. 仅Ⅱ",
     "C. 仅Ⅰ、Ⅱ",
     "D. 仅Ⅰ、Ⅲ"
    ],
    "correctAnswer": "A",
    "explanation": "若 $v$ 是叶结点，删除后可能引起旋转调整，再插入时不一定恢复原形状，所以可能不同（Ⅰ对）；若删除时没有失衡，插入同一叶位置后又相同。若 $v$ 不是叶结点，删除时需用前驱/后继顶替，插入后 $v$ 一定成为叶结点，但旋转后结果可能相同也可能不同，Ⅱ、Ⅲ这种“一定”的说法都可举出反例。",
    "keyPoints": [
     "AVL插入",
     "AVL删除",
     "旋转"
    ],
    "difficulty": "中等",
    "tags": [
     "2019真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2019-05",
    "paperQuestionNumber": 5,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "关键路径",
    "type": "choice",
    "question": "下图所示的 AOE 网表示一项包含8个活动的工程。活动 $d$ 的最早开始时间和最迟开始时间分别是\n\n【图】AOE 网顶点（事件）为 1～6，有向边（活动及持续时间）：1→2 为 $a=3$，1→3 为 $c=8$，3→2 为 $b=4$，2→4 为 $d=7$，2→5 为 $e=6$，3→5 为 $f=10$，4→6 为 $g=6$，5→6 为 $h=9$。",
    "options": [
     "A. 3和7",
     "B. 12和12",
     "C. 12和14",
     "D. 15和15"
    ],
    "correctAnswer": "C",
    "explanation": "求事件最早发生时间：$v_1=0$，$v_3=8$，$v_2=\\max(3,8+4)=12$，$v_4=19$，$v_5=\\max(12+6,8+10)=18$，$v_6=\\max(19+6,18+9)=27$。逆推最迟时间：$l_6=27$，$l_4=27-6=21$。活动 $d$（2→4）最早开始 $=v_2=12$，最迟开始 $=l_4-7=14$。",
    "keyPoints": [
     "AOE网",
     "最早开始时间",
     "最迟开始时间"
    ],
    "difficulty": "中等",
    "tags": [
     "2019真题",
     "408",
     "数据结构"
    ],
    "hasFigure": true
   },
   {
    "id": "408-2019-06",
    "paperQuestionNumber": 6,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "有向无环图",
    "type": "choice",
    "question": "用有向无环图描述表达式 $(x+y) \\ast ((x+y) / x)$，需要的顶点个数至少是",
    "options": [
     "A. 5",
     "B. 6",
     "C. 8",
     "D. 9"
    ],
    "correctAnswer": "A",
    "explanation": "相同的子表达式只需一个顶点。所需顶点：操作数 $x$、$y$，运算符 $+$（$x+y$ 共享一次）、$/$、$\\ast$，共 5 个。",
    "keyPoints": [
     "DAG表示表达式",
     "公共子表达式"
    ],
    "difficulty": "简单",
    "tags": [
     "2019真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2019-07",
    "paperQuestionNumber": 7,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "内部排序比较",
    "type": "choice",
    "question": "选择一个排序算法时，除算法的时空效率外，下列因素中，还需要考虑的是\n\nⅠ．数据的规模\nⅡ．数据的存储方式\nⅢ．算法的稳定性\nⅣ．数据的初始状态",
    "options": [
     "A. 仅Ⅲ",
     "B. 仅Ⅰ、Ⅱ",
     "C. 仅Ⅱ、Ⅲ、Ⅳ",
     "D. Ⅰ、Ⅱ、Ⅲ、Ⅳ"
    ],
    "correctAnswer": "D",
    "explanation": "选择排序算法时，数据规模决定简单排序还是高效排序；存储方式（顺序/链式）影响算法能否使用；是否要求稳定性；初始状态（基本有序时插入排序很快、快排退化）都需要考虑。",
    "keyPoints": [
     "排序算法选择"
    ],
    "difficulty": "简单",
    "tags": [
     "2019真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2019-08",
    "paperQuestionNumber": 8,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "散列表",
    "type": "choice",
    "question": "现有长度为11且初始为空的散列表 HT，散列函数是 H(key) = key % 7，采用线性探查（线性探测再散列）法解决冲突。将关键字序列87，40，30，6，11，22，98，20依次插入到 HT 后，HT 查找失败的平均查找长度是",
    "options": [
     "A. 4",
     "B. 5.25",
     "C. 6",
     "D. 6.29"
    ],
    "correctAnswer": "C",
    "explanation": "插入后：87→3，40→5，30→2，6→6，11→4，22→1，98→0，20 在 6 冲突后放 7。0～7 号单元满，8 号为空。查找失败时散列地址只可能是 0～6，从地址 $i$ 探测到 8 号空位的比较次数为 $9-i$，即 9,8,7,6,5,4,3，平均 $42/7=6$。",
    "keyPoints": [
     "线性探测",
     "查找失败ASL"
    ],
    "difficulty": "中等",
    "tags": [
     "2019真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2019-09",
    "paperQuestionNumber": 9,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "串的模式匹配",
    "type": "choice",
    "question": "设主串 T = \"abaabaabcabaabc\"，模式串 S = \"abaabc\"，采用 KMP 算法进行模式匹配，到匹配成功时为止，在匹配过程中进行的单个字符间的比较次数是",
    "options": [
     "A. 9",
     "B. 10",
     "C. 12",
     "D. 15"
    ],
    "correctAnswer": "B",
    "explanation": "从 T[0] 开始，前 5 个字符 abaab 匹配，第 6 次比较 T[5]=a 与 c 失配（共 6 次）。S 中 abaab 的最长相等前后缀为 ab，模式右移使 S[2] 对准 T[5]，主串指针不回退；接着比较 T[5..8] 与 S[2..5] 均匹配，再比较 4 次。合计 10 次。",
    "keyPoints": [
     "KMP算法",
     "next数组"
    ],
    "difficulty": "中等",
    "tags": [
     "2019真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2019-10",
    "paperQuestionNumber": 10,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "快速排序",
    "type": "choice",
    "question": "排序过程中，对尚未确定最终位置的所有元素进行一遍处理称为一“趟”。下列序列中，不可能是快速排序第二趟结果的是",
    "options": [
     "A. 5，2，16，12，28，60，32，72",
     "B. 2，16，5，28，12，60，32，72",
     "C. 2，12，16，5，28，32，72，60",
     "D. 5，2，12，28，16，32，72，60"
    ],
    "correctAnswer": "D",
    "explanation": "有序结果为 2,5,12,16,28,32,60,72。若第一趟枢轴落在端点，第二趟后至少 2 个元素到位；若第一趟枢轴落在中间，第二趟需对左右两部分各做一次划分，至少 3 个元素到位。D 中只有 12 和 32 在最终位置，且都不在端点，不论哪个先作枢轴，另一侧都没有元素到位，矛盾。",
    "keyPoints": [
     "快速排序趟数",
     "枢轴最终位置"
    ],
    "difficulty": "中等",
    "tags": [
     "2019真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2019-11",
    "paperQuestionNumber": 11,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "外部排序",
    "type": "choice",
    "question": "设外存上有120个初始归并段，进行12路归并时，为实现最佳归并，需要补充的虚段个数是",
    "options": [
     "A. 1",
     "B. 2",
     "C. 3",
     "D. 4"
    ],
    "correctAnswer": "B",
    "explanation": "$k$ 路最佳归并树要求 $(n-1)\\%(k-1)=0$。$(120-1)\\%(12-1)=119\\%11=9\\neq0$，需补充 $11-9=2$ 个虚段。",
    "keyPoints": [
     "最佳归并树",
     "虚段"
    ],
    "difficulty": "简单",
    "tags": [
     "2019真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2019-12",
    "paperQuestionNumber": 12,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "计算机系统概述",
    "type": "choice",
    "question": "下列关于冯·诺依曼结构计算机基本思想的叙述中，错误的是",
    "options": [
     "A. 程序的功能都通过中央处理器执行指令实现",
     "B. 指令和数据都用二进制表示，形式上无差别",
     "C. 指令按地址访问，数据都在指令中直接给出",
     "D. 程序执行前，指令和数据需预先存放在存储器中"
    ],
    "correctAnswer": "C",
    "explanation": "冯·诺依曼机中指令和数据都存于存储器，按地址访问；数据既可在指令中直接给出（立即数），更多是通过地址从存储器或寄存器中取得，C 说“数据都在指令中直接给出”是错误的。",
    "keyPoints": [
     "冯·诺依曼结构",
     "存储程序"
    ],
    "difficulty": "简单",
    "tags": [
     "2019真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2019-13",
    "paperQuestionNumber": 13,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "数据的表示",
    "type": "choice",
    "question": "考虑以下 C 语言代码：\n\n```c\nunsigned short usi = 65535;\nshort si = usi;\n```\n\n执行上述程序段后，si 的值是",
    "options": [
     "A. $-1$",
     "B. $-32767$",
     "C. $-32768$",
     "D. $-65535$"
    ],
    "correctAnswer": "A",
    "explanation": "65535 的 16 位机器数为 FFFFH，赋给 short 时机器数不变，按补码解释为 −1。",
    "keyPoints": [
     "无符号数与带符号数转换",
     "补码"
    ],
    "difficulty": "简单",
    "tags": [
     "2019真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2019-14",
    "paperQuestionNumber": 14,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "缺页异常",
    "type": "choice",
    "question": "下列关于缺页处理的叙述中，错误的是",
    "options": [
     "A. 缺页是在地址转换时 CPU 检测到的一种异常",
     "B. 缺页处理由操作系统提供的缺页处理程序来完成",
     "C. 缺页处理程序根据页故障地址从外存读入所缺失的页",
     "D. 缺页处理完成后回到发生缺页的指令的下一条指令执行"
    ],
    "correctAnswer": "D",
    "explanation": "缺页属于故障（fault）类异常，处理完成后要重新执行引起缺页的那条指令，而不是执行下一条，所以 D 错误。",
    "keyPoints": [
     "缺页处理",
     "故障返回"
    ],
    "difficulty": "简单",
    "tags": [
     "2019真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2019-15",
    "paperQuestionNumber": 15,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "寻址方式",
    "type": "choice",
    "question": "某计算机采用大端方式，按字节编址。某指令中操作数的机器数为 1234 FF00H，该操作数采用基址寻址方式，形式地址（用补码表示）为 FF12H，基址寄存器内容为 F000 0000H，则该操作数的 LSB（最低有效字节）所在的地址是",
    "options": [
     "A. F000 FF12H",
     "B. F000 FF15H",
     "C. EFFF FF12H",
     "D. EFFF FF15H"
    ],
    "correctAnswer": "D",
    "explanation": "形式地址 FF12H 为补码负数，扩展为 FFFF FF12H。有效地址 = F000 0000H + FFFF FF12H = EFFF FF12H。大端方式下最高有效字节 12H 在最低地址，最低有效字节 00H 在 EFFF FF12H+3 = EFFF FF15H。",
    "keyPoints": [
     "基址寻址",
     "大端方式",
     "符号扩展"
    ],
    "difficulty": "中等",
    "tags": [
     "2019真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2019-16",
    "paperQuestionNumber": 16,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "CPU 的功能和组成",
    "type": "choice",
    "question": "下列有关处理器时钟脉冲信号的叙述中，错误的是",
    "options": [
     "A. 时钟脉冲信号由机器脉冲源发出的脉冲信号经整形和分频后形成",
     "B. 时钟脉冲信号的宽度称为时钟周期，时钟周期的倒数为机器主频",
     "C. 时钟周期以相邻状态单元间组合逻辑电路的最大延迟为基准确定",
     "D. 处理器总是在每来一个时钟脉冲信号时就开始执行一条新的指令"
    ],
    "correctAnswer": "D",
    "explanation": "一条指令通常需要多个时钟周期完成，不是每个时钟脉冲都开始执行一条新指令（即使流水线也会因冒险停顿），所以 D 错误。",
    "keyPoints": [
     "时钟周期",
     "指令周期"
    ],
    "difficulty": "简单",
    "tags": [
     "2019真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2019-17",
    "paperQuestionNumber": 17,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "数据通路",
    "type": "choice",
    "question": "某指令功能为 R[r2] ← R[r1] + M[R[r0]]，其两个源操作数分别采用寄存器、寄存器间接寻址方式。对于下列给定部件，该指令在取数及执行过程中需要用到的是\n\nⅠ．通用寄存器组（GPRs）\nⅡ．算术逻辑单元（ALU）\nⅢ．存储器（Memory）\nⅣ．指令译码器（ID）",
    "options": [
     "A. 仅Ⅰ、Ⅱ",
     "B. 仅Ⅰ、Ⅱ、Ⅲ",
     "C. 仅Ⅱ、Ⅲ、Ⅳ",
     "D. 仅Ⅰ、Ⅲ、Ⅳ"
    ],
    "correctAnswer": "B",
    "explanation": "取数时要从通用寄存器读 R[r1]、R[r0]，并用 R[r0] 作地址访问存储器取操作数；执行时用 ALU 做加法，结果写回通用寄存器。指令译码器在译码阶段工作，不属于题中所说的取数和执行过程，故选Ⅰ、Ⅱ、Ⅲ。",
    "keyPoints": [
     "寄存器间接寻址",
     "数据通路部件"
    ],
    "difficulty": "中等",
    "tags": [
     "2019真题",
     "408",
     "计算机组成原理"
    ],
    "answerNote": "大纲官方答案为 B（仅Ⅰ、Ⅱ、Ⅲ）：题目问“取数及执行过程”，指令译码器属于译码阶段，不在此列；neville 答案同为 B。"
   },
   {
    "id": "408-2019-18",
    "paperQuestionNumber": 18,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "指令流水线",
    "type": "choice",
    "question": "在采用“取指、译码/取数、执行、访存、写回”5段流水线的处理器中，执行如下指令序列，其中 s0、s1、s2、s3 和 t2 表示寄存器编号。\n\n```asm\nI1: add s2, s1, s0    // R[s2]←R[s1]+R[s0]\nI2: load s3, 0(t2)    // R[s3]←M[R[t2]+0]\nI3: add s2, s2, s3    // R[s2]←R[s2]+R[s3]\nI4: store s2, 0(t2)   // M[R[t2]+0]←R[s2]\n```\n\n下列指令对中，不存在数据冒险的是",
    "options": [
     "A. I1 和 I3",
     "B. I2 和 I3",
     "C. I2 和 I4",
     "D. I3 和 I4"
    ],
    "correctAnswer": "C",
    "explanation": "I3 读 s2（I1 写）和 s3（I2 写），I1–I3、I2–I3 存在 RAW 冒险；I4 读 s2（I3 写），I3–I4 存在冒险。I2 写 s3，而 I4 只读 s2 和 t2，两者无数据相关。",
    "keyPoints": [
     "数据冒险",
     "RAW相关"
    ],
    "difficulty": "中等",
    "tags": [
     "2019真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2019-19",
    "paperQuestionNumber": 19,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "总线性能指标",
    "type": "choice",
    "question": "假定一台计算机采用3通道存储器总线，配套的内存条型号为 DDR3-1333，即内存条所接插的存储器总线的工作频率为 1333 MHz，总线宽度为64位，则存储器总线的总带宽大约是",
    "options": [
     "A. 10.66 GB/s",
     "B. 32 GB/s",
     "C. 64 GB/s",
     "D. 96 GB/s"
    ],
    "correctAnswer": "B",
    "explanation": "单通道带宽 = 1333 MHz × 64 bit / 8 ≈ 10.66 GB/s，3 通道约为 32 GB/s。",
    "keyPoints": [
     "总线带宽",
     "DDR"
    ],
    "difficulty": "简单",
    "tags": [
     "2019真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2019-20",
    "paperQuestionNumber": 20,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "磁盘存储器",
    "type": "choice",
    "question": "下列关于磁盘存储器的叙述中，错误的是",
    "options": [
     "A. 磁盘的格式化容量比非格式化容量小",
     "B. 扇区中包含数据、地址和校验等信息",
     "C. 磁盘存储器的最小读写单位为一个字节",
     "D. 磁盘存储器由磁盘控制器、磁盘驱动器和盘片组成"
    ],
    "correctAnswer": "C",
    "explanation": "磁盘以扇区为最小读写单位，而不是字节，故 C 错误。格式化后要写入地址、校验等信息，格式化容量小于非格式化容量。",
    "keyPoints": [
     "扇区",
     "格式化容量"
    ],
    "difficulty": "简单",
    "tags": [
     "2019真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2019-21",
    "paperQuestionNumber": 21,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "中断 I/O 方式",
    "type": "choice",
    "question": "某设备以中断方式与 CPU 进行数据交换，CPU 主频为1 GHz，设备接口中的数据缓冲寄存器为32位，设备的数据传输率为50 kB/s。若每次中断开销（包括中断响应和中断处理）为1000个时钟周期，则 CPU 用于该设备输入/输出的时间占整个 CPU 时间的百分比最多是",
    "options": [
     "A. 1.25%",
     "B. 2.5%",
     "C. 5%",
     "D. 12.5%"
    ],
    "correctAnswer": "A",
    "explanation": "每 4 B 中断一次，每秒中断 $50\\text{ kB}/4\\text{ B}=12.5\\times10^3$ 次，消耗 $12.5\\times10^3\\times1000=1.25\\times10^7$ 个周期，占 1 GHz 的 1.25%。",
    "keyPoints": [
     "中断开销",
     "CPU时间占比"
    ],
    "difficulty": "中等",
    "tags": [
     "2019真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2019-22",
    "paperQuestionNumber": 22,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "DMA 方式",
    "type": "choice",
    "question": "下列关于 DMA 方式的叙述中，正确的是\n\nⅠ．DMA 传送前由设备驱动程序设置传送参数\nⅡ．数据传送前由 DMA 控制器请求总线使用权\nⅢ．数据传送由 DMA 控制器直接控制总线完成\nⅣ．DMA 传送结束后的处理由中断服务程序完成",
    "options": [
     "A. 仅Ⅰ、Ⅱ",
     "B. 仅Ⅰ、Ⅲ、Ⅳ",
     "C. 仅Ⅱ、Ⅲ、Ⅳ",
     "D. Ⅰ、Ⅱ、Ⅲ、Ⅳ"
    ],
    "correctAnswer": "D",
    "explanation": "DMA 传送前由驱动程序设置主存地址、计数等参数；传送时 DMA 控制器申请总线使用权，获得后直接控制总线在设备和主存之间传送数据；结束时发中断，由中断服务程序做后处理。四项都正确。",
    "keyPoints": [
     "DMA传送过程"
    ],
    "difficulty": "简单",
    "tags": [
     "2019真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2019-23",
    "paperQuestionNumber": 23,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "线程",
    "type": "choice",
    "question": "下列关于线程的描述中，错误的是",
    "options": [
     "A. 内核级线程的调度由操作系统完成",
     "B. 操作系统为每个用户级线程建立一个线程控制块",
     "C. 用户级线程间的切换比内核级线程间的切换效率高",
     "D. 用户级线程可以在不支持内核级线程的操作系统上实现"
    ],
    "correctAnswer": "B",
    "explanation": "用户级线程由用户空间的线程库管理，内核感知不到，操作系统不会为其建立线程控制块，B 错误。",
    "keyPoints": [
     "用户级线程",
     "内核级线程",
     "TCB"
    ],
    "difficulty": "简单",
    "tags": [
     "2019真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2019-24",
    "paperQuestionNumber": 24,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "进程状态",
    "type": "choice",
    "question": "下列选项中，可能将进程唤醒的事件是\n\nⅠ．I/O 结束\nⅡ．某进程退出临界区\nⅢ．当前进程的时间片用完",
    "options": [
     "A. 仅Ⅰ",
     "B. 仅Ⅲ",
     "C. 仅Ⅰ、Ⅱ",
     "D. Ⅰ、Ⅱ、Ⅲ"
    ],
    "correctAnswer": "C",
    "explanation": "I/O 结束会唤醒等待该 I/O 的进程；进程退出临界区执行 V 操作，可能唤醒等待该临界资源的进程。时间片用完只是让当前进程变为就绪，不会唤醒阻塞进程。",
    "keyPoints": [
     "唤醒",
     "阻塞"
    ],
    "difficulty": "简单",
    "tags": [
     "2019真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2019-25",
    "paperQuestionNumber": 25,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "系统调用",
    "type": "choice",
    "question": "下列关于系统调用的叙述中，正确的是\n\nⅠ．在执行系统调用服务程序的过程中，CPU 处于内核态\nⅡ．操作系统通过提供系统调用避免用户程序直接访问外设\nⅢ．不同的操作系统为应用程序提供了统一的系统调用接口\nⅣ．系统调用是操作系统内核为应用程序提供服务的接口",
    "options": [
     "A. 仅Ⅰ、Ⅳ",
     "B. 仅Ⅱ、Ⅲ",
     "C. 仅Ⅰ、Ⅱ、Ⅳ",
     "D. 仅Ⅰ、Ⅲ、Ⅳ"
    ],
    "correctAnswer": "C",
    "explanation": "系统调用服务程序在内核态执行；系统调用是内核向应用程序提供服务的接口，用户程序通过它间接使用外设等资源。不同操作系统的系统调用接口各不相同，Ⅲ错。",
    "keyPoints": [
     "系统调用",
     "内核态"
    ],
    "difficulty": "简单",
    "tags": [
     "2019真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2019-26",
    "paperQuestionNumber": 26,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "文件存储空间管理",
    "type": "choice",
    "question": "下列选项中，可用于文件系统管理空闲磁盘块的数据结构是\n\nⅠ．位图\nⅡ．索引节点\nⅢ．空闲磁盘块链\nⅣ．文件分配表（FAT）",
    "options": [
     "A. 仅Ⅰ、Ⅱ",
     "B. 仅Ⅰ、Ⅲ、Ⅳ",
     "C. 仅Ⅰ、Ⅲ",
     "D. 仅Ⅱ、Ⅲ、Ⅳ"
    ],
    "correctAnswer": "B",
    "explanation": "位图、空闲块链都是常用的空闲块管理方法；FAT 中用特殊值标记空闲簇，也能管理空闲块。索引节点用于描述文件的属性和地址，不管理空闲块。",
    "keyPoints": [
     "位示图",
     "空闲链表",
     "FAT"
    ],
    "difficulty": "简单",
    "tags": [
     "2019真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2019-27",
    "paperQuestionNumber": 27,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "处理机调度",
    "type": "choice",
    "question": "系统采用二级反馈队列调度算法进行进程调度。就绪队列 Q1 采用时间片轮转调度算法，时间片为10 ms；就绪队列 Q2 采用短进程优先调度算法；系统优先调度 Q1 队列中的进程，当 Q1 为空时系统才会调度 Q2 中的进程；新创建的进程首先进入 Q1；Q1 中的进程执行一个时间片后，若未结束，则转入 Q2。若当前 Q1、Q2 为空，系统依次创建进程 P1、P2 后即开始进程调度，P1、P2 需要的 CPU 时间分别为30 ms 和20 ms，则进程 P1、P2 在系统中的平均等待时间为",
    "options": [
     "A. 25 ms",
     "B. 20 ms",
     "C. 15 ms",
     "D. 10 ms"
    ],
    "correctAnswer": "C",
    "explanation": "P1 在 0～10 ms 运行、P2 在 10～20 ms 运行，然后都转入 Q2，剩余时间分别为 20 和 10。Q2 采用短进程优先，P2 在 20～30 ms 运行完成，P1 在 30～50 ms 运行完成。等待时间 P1 = 50−30 = 20，P2 = 30−20 = 10，平均 15 ms。",
    "keyPoints": [
     "多级反馈队列",
     "等待时间"
    ],
    "difficulty": "中等",
    "tags": [
     "2019真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2019-28",
    "paperQuestionNumber": 28,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "分段存储管理",
    "type": "choice",
    "question": "在分段存储管理系统中，用共享段表描述所有被共享的段。若进程 P1 和 P2 共享段 S，下列叙述中，错误的是",
    "options": [
     "A. 在物理内存中仅保存一份段 S 的内容",
     "B. 段 S 在 P1 和 P2 中应该具有相同的段号",
     "C. P1 和 P2 共享段 S 在共享段表中的段表项",
     "D. P1 和 P2 都不再使用段 S 时才回收段 S 所占的内存空间"
    ],
    "correctAnswer": "B",
    "explanation": "共享段在内存中只保存一份，由共享段表统一记录，所有进程都不用时才回收。但各进程对共享段的段号可以不同，各自段表中的段号由进程自己决定，B 错误。",
    "keyPoints": [
     "共享段",
     "段号"
    ],
    "difficulty": "简单",
    "tags": [
     "2019真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2019-29",
    "paperQuestionNumber": 29,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "页面置换算法",
    "type": "choice",
    "question": "某系统采用 LRU 页置换算法和局部置换策略，若系统为进程 P 预分配了4个页框，进程 P 访问页号的序列为0，1，2，7，0，5，3，5，0，2，7，6，则进程访问上述页的过程中，产生页置换的总次数是",
    "options": [
     "A. 3",
     "B. 4",
     "C. 5",
     "D. 6"
    ],
    "correctAnswer": "C",
    "explanation": "前 4 个页 0,1,2,7 装入空页框不算置换。访问 5 置换 1，访问 3 置换 2，5、0 命中，访问 2 置换 7，访问 7 置换 3，访问 6 置换 5，共置换 5 次。",
    "keyPoints": [
     "LRU",
     "局部置换"
    ],
    "difficulty": "中等",
    "tags": [
     "2019真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2019-30",
    "paperQuestionNumber": 30,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "死锁",
    "type": "choice",
    "question": "下列关于死锁的叙述中，正确的是\n\nⅠ．可以通过剥夺进程资源解除死锁\nⅡ．死锁的预防方法能确保系统不发生死锁\nⅢ．银行家算法可以判断系统是否处于死锁状态\nⅣ．当系统出现死锁时，必然有两个或两个以上的进程处于阻塞态",
    "options": [
     "A. 仅Ⅱ、Ⅲ",
     "B. 仅Ⅰ、Ⅱ、Ⅳ",
     "C. 仅Ⅰ、Ⅱ、Ⅲ",
     "D. 仅Ⅰ、Ⅲ、Ⅳ"
    ],
    "correctAnswer": "B",
    "explanation": "剥夺资源是解除死锁的方法之一；死锁预防破坏必要条件，能保证不发生死锁；发生死锁至少涉及两个阻塞进程。银行家算法是死锁避免算法，判断的是系统是否安全，不是检测死锁，Ⅲ错。",
    "keyPoints": [
     "死锁解除",
     "死锁预防",
     "银行家算法"
    ],
    "difficulty": "简单",
    "tags": [
     "2019真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2019-31",
    "paperQuestionNumber": 31,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "虚拟内存管理",
    "type": "choice",
    "question": "某计算机主存按字节编址，采用二级分页存储管理，地址结构如下所示\n\n| 页目录号（10位） | 页号（10位） | 页内偏移（12位） |\n|---|---|---|\n\n虚拟地址 2050 1225H 对应的页目录号、页号分别是",
    "options": [
     "A. 081H、101H",
     "B. 081H、401H",
     "C. 201H、101H",
     "D. 201H、401H"
    ],
    "correctAnswer": "A",
    "explanation": "2050 1225H = 0010 0000 0101 0000 0001 0010 0010 0101B。高 10 位 00 1000 0001B = 081H 为页目录号，中间 10 位 01 0000 0001B = 101H 为页号。",
    "keyPoints": [
     "二级页表",
     "地址划分"
    ],
    "difficulty": "简单",
    "tags": [
     "2019真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2019-32",
    "paperQuestionNumber": 32,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "连续分配管理方式",
    "type": "choice",
    "question": "在下列动态分区分配算法中，最容易产生内存碎片的是",
    "options": [
     "A. 首次适应算法",
     "B. 最坏适应算法",
     "C. 最佳适应算法",
     "D. 循环首次适应算法"
    ],
    "correctAnswer": "C",
    "explanation": "最佳适应每次选择恰好能满足要求的最小空闲区，分割后剩下的部分往往很小、难以再利用，最容易产生大量外部碎片。",
    "keyPoints": [
     "最佳适应",
     "外部碎片"
    ],
    "difficulty": "简单",
    "tags": [
     "2019真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2019-33",
    "paperQuestionNumber": 33,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "OSI 参考模型",
    "type": "choice",
    "question": "OSI 参考模型的第5层（自下而上）完成的主要功能是",
    "options": [
     "A. 差错控制",
     "B. 路由选择",
     "C. 会话管理",
     "D. 数据表示转换"
    ],
    "correctAnswer": "C",
    "explanation": "OSI 自下而上依次为物理层、数据链路层、网络层、传输层、会话层。第 5 层是会话层，负责会话管理（建立、维护、同步）。",
    "keyPoints": [
     "会话层"
    ],
    "difficulty": "简单",
    "tags": [
     "2019真题",
     "408",
     "计算机网络"
    ]
   },
   {
    "id": "408-2019-34",
    "paperQuestionNumber": 34,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "物理层",
    "type": "choice",
    "question": "100BaseT 快速以太网使用的导向传输介质是",
    "options": [
     "A. 双绞线",
     "B. 单模光纤",
     "C. 多模光纤",
     "D. 同轴电缆"
    ],
    "correctAnswer": "A",
    "explanation": "100BaseT 中 T 表示双绞线（Twisted pair），速率 100 Mbps，基带传输。",
    "keyPoints": [
     "传输介质",
     "100BaseT"
    ],
    "difficulty": "简单",
    "tags": [
     "2019真题",
     "408",
     "计算机网络"
    ]
   },
   {
    "id": "408-2019-35",
    "paperQuestionNumber": 35,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "滑动窗口",
    "type": "choice",
    "question": "对于滑动窗口协议，如果分组序号采用3比特编号，发送窗口大小为5，则接收窗口最大是",
    "options": [
     "A. 2",
     "B. 3",
     "C. 4",
     "D. 5"
    ],
    "correctAnswer": "B",
    "explanation": "序号空间为 $2^3=8$，要求发送窗口 + 接收窗口 ≤ 8，发送窗口为 5，接收窗口最大为 3。",
    "keyPoints": [
     "窗口大小约束"
    ],
    "difficulty": "简单",
    "tags": [
     "2019真题",
     "408",
     "计算机网络"
    ]
   },
   {
    "id": "408-2019-36",
    "paperQuestionNumber": 36,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "介质访问控制",
    "type": "choice",
    "question": "假设一个采用 CSMA/CD 协议的100 Mbps 局域网，最小帧长是128 B，则在一个冲突域内两个站点之间的单向传播延时最多是",
    "options": [
     "A. 2.56 μs",
     "B. 5.12 μs",
     "C. 10.24 μs",
     "D. 20.48 μs"
    ],
    "correctAnswer": "B",
    "explanation": "最小帧发送时间须不小于争用期（2 倍单向传播时延）：$128\\times8/(100\\times10^6)=10.24$ μs，单向传播时延最多 5.12 μs。",
    "keyPoints": [
     "CSMA/CD",
     "最小帧长"
    ],
    "difficulty": "简单",
    "tags": [
     "2019真题",
     "408",
     "计算机网络"
    ]
   },
   {
    "id": "408-2019-37",
    "paperQuestionNumber": 37,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "子网划分",
    "type": "choice",
    "question": "若将101.200.16.0/20划分为5个子网，则可能的最小子网的可分配 IP 地址数是",
    "options": [
     "A. 126",
     "B. 254",
     "C. 510",
     "D. 1022"
    ],
    "correctAnswer": "B",
    "explanation": "/20 共 4096 个地址。要分成 5 个子网，且让最小子网尽可能大：可划为 /21、/22、/23、/24、/24（2048+1024+512+256+256=4096）。最小子网 /24 可分配地址 254 个。",
    "keyPoints": [
     "变长子网划分",
     "可分配地址数"
    ],
    "difficulty": "中等",
    "tags": [
     "2019真题",
     "408",
     "计算机网络"
    ]
   },
   {
    "id": "408-2019-38",
    "paperQuestionNumber": 38,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "TCP 可靠传输",
    "type": "choice",
    "question": "某客户通过一个 TCP 连接向服务器发送数据的部分过程如题38图所示。客户在 $t_0$ 时刻第一次收到确认序列号 ack_seq = 100 的段，并发送序列号 seq = 100 的段，但发生丢失。若 TCP 支持快速重传，则客户重新发送 seq = 100 段的时刻是\n\n【图】题38图（客户—服务器时序图）：服务器发来 ack_seq=100，客户在 $t_0$ 时刻收到后发送 seq=100 的段（途中丢失）；客户接着依次发送 seq=200、seq=300、seq=400 的段；服务器每收到其中一个段就回一个 ack_seq=100，客户分别在 $t_1$、$t_2$、$t_3$ 时刻收到这三个 ack_seq=100；$t_4$ 时刻 seq=100 段超时。",
    "options": [
     "A. $t_1$",
     "B. $t_2$",
     "C. $t_3$",
     "D. $t_4$"
    ],
    "correctAnswer": "C",
    "explanation": "快速重传在收到 3 个重复确认时立即重传。$t_0$ 收到的是第一个 ack_seq=100，之后 $t_1$、$t_2$、$t_3$ 依次收到第 1、2、3 个重复确认，所以在 $t_3$ 时刻重传 seq=100，不必等到 $t_4$ 超时。",
    "keyPoints": [
     "快速重传",
     "冗余ACK"
    ],
    "difficulty": "简单",
    "tags": [
     "2019真题",
     "408",
     "计算机网络"
    ],
    "hasFigure": true
   },
   {
    "id": "408-2019-39",
    "paperQuestionNumber": 39,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "TCP 连接管理",
    "type": "choice",
    "question": "若主机甲主动发起一个与主机乙的 TCP 连接，甲、乙选择的初始序列号分别为2018和2046，则第三次握手 TCP 段的确认序列号是",
    "options": [
     "A. 2018",
     "B. 2019",
     "C. 2046",
     "D. 2047"
    ],
    "correctAnswer": "D",
    "explanation": "第二次握手时乙发送 SYN，序号 2046；第三次握手甲确认乙的 SYN，确认号为 2046+1=2047。",
    "keyPoints": [
     "三次握手",
     "确认号"
    ],
    "difficulty": "简单",
    "tags": [
     "2019真题",
     "408",
     "计算机网络"
    ]
   },
   {
    "id": "408-2019-40",
    "paperQuestionNumber": 40,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "网络应用模型",
    "type": "choice",
    "question": "下列关于网络应用模型的叙述中，错误的是",
    "options": [
     "A. 在 P2P 模型中，结点之间具有对等关系",
     "B. 在客户/服务器（C/S）模型中，客户与客户之间可以直接通信",
     "C. 在 C/S 模型中，主动发起通信的是客户，被动通信的是服务器",
     "D. 在向多用户分发一个文件时，P2P 模型通常比 C/S 模型所需时间短"
    ],
    "correctAnswer": "B",
    "explanation": "在 C/S 模型中，客户只与服务器通信，客户之间不直接通信，B 错误。P2P 中各结点对等，可同时作为客户和服务器，分发文件时上传能力随结点数增长，通常比 C/S 更快。",
    "keyPoints": [
     "C/S模型",
     "P2P模型"
    ],
    "difficulty": "简单",
    "tags": [
     "2019真题",
     "408",
     "计算机网络"
    ]
   },
   {
    "id": "408-2019-41",
    "paperQuestionNumber": 41,
    "score": 13,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "线性表的链式存储",
    "type": "analysis",
    "question": "（13分）设线性表 $L=(a_1,a_2,a_3,\\cdots,a_{n-2},a_{n-1},a_n)$ 采用带头结点的单链表保存，链表中结点定义如下：\n\n```c\ntypedef struct node\n{\n    int data;\n    struct node *next;\n} NODE;\n```\n\n请设计一个空间复杂度为 $O(1)$ 且在时间上尽可能高效的算法，重新排列 $L$ 中的各结点，得到线性表 $L'=(a_1,a_n,a_2,a_{n-1},a_3,a_{n-2},\\cdots)$。要求：\n\n(1) 给出算法的基本设计思想。\n(2) 根据设计思想，采用 C 或 C++ 语言描述算法，关键之处给出注释。\n(3) 说明你所设计算法的时间复杂度。",
    "correctAnswer": "三步：快慢指针找中点；原地逆置后半段；把后半段结点逐个交替插入前半段。时间复杂度 O(n)，空间复杂度 O(1)。",
    "explanation": "$L'$ 依次取前半段的第一个和后半段的最后一个，相当于把后半段逆序后与前半段交替合并。空间限制为 $O(1)$，因此不能借助数组，只能在链表上原地操作：用快慢指针一次扫描找到中间结点，再用头插法原地逆置后半段，最后交替合并。",
    "steps": [
     "找中点：p、q 同时从头结点出发，p 每次走一步，q 每次走两步，q 到达表尾时 p 指向前半段的最后一个结点（中间结点）。",
     "逆置后半段：把 p 之后的结点逐个用头插法插到 p 之后，实现后半段原地逆置。",
     "交替合并：s 指向前半段第一个结点，q 指向逆置后后半段第一个结点，把 p->next 置空（断开），然后依次把 q 所指结点插到 s 之后，s 再移到下一个前半段结点。",
     "算法实现：\n```c\nvoid change_list(NODE *h)\n{\n    NODE *p, *q, *r, *s;\n    if (h->next == NULL) return;\n    p = q = h;\n    while (q->next != NULL) {        // 快慢指针找中间结点\n        p = p->next;                 // p 走一步\n        q = q->next;\n        if (q->next != NULL) q = q->next;  // q 走两步\n    }\n    q = p->next;                     // q 为后半段首结点\n    p->next = NULL;\n    while (q != NULL) {              // 头插法逆置后半段，插到 p 之后\n        r = q->next;\n        q->next = p->next;\n        p->next = q;\n        q = r;\n    }\n    s = h->next;                     // 前半段插入点\n    q = p->next;                     // 逆置后的后半段首结点\n    p->next = NULL;                  // p 成为新表的尾结点\n    while (q != NULL) {              // 交替插入\n        r = q->next;\n        q->next = s->next;\n        s->next = q;\n        s = q->next;                 // 下一个前半段结点\n        q = r;\n    }\n}\n```",
     "复杂度：找中点、逆置、合并各扫描约 $n/2$ 个结点，时间复杂度 $O(n)$；只使用常数个指针，空间复杂度 $O(1)$。"
    ],
    "keyPoints": [
     "快慢指针",
     "链表逆置",
     "链表合并",
     "原地操作"
    ],
    "difficulty": "中等",
    "tags": [
     "2019真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2019-42",
    "paperQuestionNumber": 42,
    "score": 10,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "队列",
    "type": "analysis",
    "question": "（10分）请设计一个队列，要求满足：① 初始时队列为空；② 入队时，允许增加队列占用空间；③ 出队后，出队元素所占用的空间可重复使用，即整个队列所占用的空间只增不减；④ 入队操作和出队操作的时间复杂度始终保持为 $O(1)$。请回答下列问题：\n\n(1) 该队列应该选择链式存储结构，还是顺序存储结构？\n(2) 画出队列的初始状态，并给出判断队空和队满的条件。\n(3) 画出第一个元素入队后的队列状态。\n(4) 给出入队操作和出队操作的基本过程。",
    "correctAnswer": "(1) 链式存储；(2) 初始为只含一个空闲结点的单向循环链表，front、rear 都指向它；队空：front==rear，队满：front==rear->next；(3) 入队 1 个元素后，元素存放在原空闲结点中，rear 后移到新插入的空闲结点，两结点构成循环；(4) 入队：若队满则在 rear 后插入一个新空闲结点，再将元素存入 rear 所指结点并 rear=rear->next；出队：若队空则失败，否则取 front 所指结点元素并 front=front->next。",
    "explanation": "空间只增不减、出队后空间复用，说明结点要循环使用；入队时允许申请新空间，顺序存储的扩容做不到每次 $O(1)$，所以选循环单链表。约定 rear 指向“下一个可用的空闲结点”，front 指向队头元素所在结点，队列中始终保留至少一个空闲结点用来区分队空与队满。",
    "steps": [
     "(1) 采用链式存储结构：单向循环链表，队头指针 front，队尾指针 rear。",
     "(2) 初始状态：创建只有一个空闲结点的循环链表（该结点的 next 指向自己），front 和 rear 都指向它。队空条件：front == rear；队满条件：front == rear->next（再没有可复用的空闲结点）。",
     "(3) 第一个元素入队时，原来的唯一结点已“满”，先在 rear 之后插入一个新空闲结点，再把元素存入 rear 所指结点，rear 后移。结果：front 指向存放元素 1 的结点，rear 指向新空闲结点，两结点互相链接成环。",
     "(4) 入队：若 front == rear->next（队满），则申请新结点插到 rear 之后；把元素存入 rear 所指结点；rear = rear->next。出队：若 front == rear（队空）则失败；否则取出 front 所指结点中的元素，front = front->next，原结点留在环中成为空闲结点被复用。两种操作都是 $O(1)$。"
    ],
    "keyPoints": [
     "循环链表",
     "队列设计",
     "空间复用",
     "O(1)入队出队"
    ],
    "difficulty": "中等",
    "tags": [
     "2019真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2019-43",
    "paperQuestionNumber": 43,
    "score": 8,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "进程同步与互斥",
    "type": "analysis",
    "question": "（8分）有 $n(n \\geq 3)$ 位哲学家围坐在一张圆桌边，每位哲学家交替地就餐和思考。在圆桌中心有 $m(m \\geq 1)$ 个碗，每两位哲学家之间有1根筷子。每位哲学家必须取到一个碗和两侧的筷子之后，才能就餐，进餐完毕，将碗和筷子放回原位，并继续思考。为使尽可能多的哲学家同时就餐，且防止出现死锁现象，请使用信号量的 P、V 操作（wait()、signal() 操作）描述上述过程中的互斥与同步，并说明所用信号量及初值的含义。",
    "correctAnswer": "设 bowl 初值为 min(n−1, m)，限制同时竞争筷子的哲学家数；chopsticks[i] 初值为 1。哲学家 i：P(bowl)；P(chopsticks[i])；P(chopsticks[(i+1)%n])；就餐；V 两根筷子；V(bowl)。",
    "explanation": "碗是可同时被 m 个人使用的资源，筷子各为互斥资源。经典哲学家问题中，若 n 人同时拿起左筷会死锁；只要同时去拿筷子的人数不超过 n−1，就至少有一人能拿到两根筷子，不会死锁。用碗的信号量顺便实现这一限制，同时又不能超过碗数 m，所以初值取 $\\min(n-1,m)$，这样既无死锁又能让尽可能多的人同时就餐。",
    "steps": [
     "信号量：bowl 表示可用于就餐的名额，初值 $\\min(n-1,m)$，既不超过碗的数量又保证不超过 $n-1$ 人同时取筷子；chopsticks[i]（i=0..n−1）表示第 i 根筷子，初值均为 1。",
     "代码：\n```c\nsemaphore bowl = min(n - 1, m);\nsemaphore chopsticks[n];          // 每个初值为 1\n\nPhilosopher_i() {                 // i = 0, 1, ..., n-1\n    while (1) {\n        思考;\n        P(bowl);                  // 取碗\n        P(chopsticks[i]);         // 取左边筷子\n        P(chopsticks[(i + 1) % n]); // 取右边筷子\n        就餐;\n        V(chopsticks[i]);\n        V(chopsticks[(i + 1) % n]);\n        V(bowl);                  // 放回碗\n    }\n}\n```",
     "正确性：任意时刻最多 $n-1$ 人在竞争 $n$ 根筷子，必有一人能拿到两根筷子就餐并随后释放，不会出现循环等待；碗的数量由同一信号量控制。"
    ],
    "keyPoints": [
     "哲学家进餐问题",
     "信号量",
     "死锁预防"
    ],
    "difficulty": "中等",
    "tags": [
     "2019真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2019-44",
    "paperQuestionNumber": 44,
    "score": 7,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "磁盘",
    "type": "analysis",
    "question": "（7分）某计算机系统中的磁盘有300个柱面，每个柱面有10个磁道，每个磁道有200个扇区，扇区大小为512 B。文件系统的每个簇包含2个扇区。请回答下列问题：\n\n(1) 磁盘的容量是多少？\n(2) 假设磁头在85号柱面上，此时有4个磁盘访问请求，簇号分别为：100 260、60 005、101 660和110 560。若采用最短寻道时间优先（SSTF）调度算法，则系统访问簇的先后次序是什么？\n(3) 第100 530簇在磁盘上的物理地址是什么？将簇号转换成磁盘物理地址的过程是由 I/O 系统的什么程序完成的？",
    "correctAnswer": "(1) 3×10^5 KB；(2) 访问次序为 100 260、101 660、110 560、60 005；(3) 柱面号 100、磁头号 5、扇区号 60；由磁盘驱动程序完成转换。",
    "explanation": "每个磁道 200 个扇区即 100 个簇，每个柱面 10 个磁道即 1000 个簇。簇号除以 1000 得柱面号，余数除以 100 得磁头（磁道）号，再余下的簇号乘 2 得扇区号。SSTF 每次选离当前磁头最近的柱面。",
    "steps": [
     "(1) 容量 $=300\\times10\\times200\\times512\\text{ B}=3.072\\times10^8\\text{ B}=3\\times10^5$ KB。",
     "(2) 四个簇所在柱面：100260→100，60005→60，101660→101，110560→110。磁头在 85，SSTF 依次选 100（距 15）、101、110、60，即访问次序 100 260、101 660、110 560、60 005。",
     "(3) 柱面号 $=\\lfloor100530/1000\\rfloor=100$，余 530；磁头号 $=\\lfloor530/100\\rfloor=5$，余 30；扇区号 $=30\\times2=60$。物理地址为（柱面 100，磁头 5，扇区 60）。簇号到物理地址的转换由设备驱动程序（磁盘驱动程序）完成。"
    ],
    "keyPoints": [
     "磁盘容量",
     "簇号换算",
     "SSTF",
     "磁盘驱动程序"
    ],
    "difficulty": "中等",
    "tags": [
     "2019真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2019-45",
    "paperQuestionNumber": 45,
    "score": 16,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "指令系统",
    "type": "analysis",
    "question": "（16分）已知 $f(n)=n! = n \\times (n-1) \\times (n-2) \\times \\cdots \\times 2 \\times 1$，计算 $f(n)$ 的 C 语言函数 f1 的源程序（阴影部分）及其在32位计算机 M 上的部分机器级代码如下：\n\n| 行号 | 虚拟地址 | 机器指令 | 汇编指令 |\n|---|---|---|---|\n| | | | **源程序：`int f1(int n) {`** |\n| 1 | 00401000 | 55 | `push ebp` |\n| | …… | …… | …… |\n| | | | **源程序：`if (n > 1)`** |\n| 11 | 00401018 | 83 7D 08 01 | `cmp dword ptr [ebp+8], 1` |\n| 12 | 0040101C | 7E 17 | `jle f1+35h (00401035)` |\n| | | | **源程序：`return n * f1(n-1);`** |\n| 13 | 0040101E | 8B 45 08 | `mov eax, dword ptr [ebp+8]` |\n| 14 | 00401021 | 83 E8 01 | `sub eax, 1` |\n| 15 | 00401024 | 50 | `push eax` |\n| 16 | 00401025 | E8 D6 FF FF FF | `call f1 (00401000)` |\n| | …… | …… | …… |\n| 19 | 00401030 | 0F AF C1 | `imul eax, ecx` |\n| 20 | 00401033 | EB 05 | `jmp f1+3Ah (0040103a)` |\n| | | | **源程序：`else return 1;`** |\n| 21 | 00401035 | B8 01 00 00 00 | `mov eax, 1` |\n| | | | **源程序：`}`** |\n| | …… | …… | …… |\n| 26 | 00401040 | 3B EC | `cmp ebp, esp` |\n| | …… | …… | …… |\n| 30 | 0040104A | C3 | `ret` |\n\n其中，机器级代码行包括行号、虚拟地址、机器指令和汇编指令，计算机 M 按字节编址，int 型数据占32位。请回答下列问题：\n(1) 计算 $f(10)$ 需要调用函数 f1 多少次？执行哪条指令会递归调用 f1？\n(2) 上述代码中，哪条指令是条件转移指令？哪几条指令一定会使程序跳转执行？\n(3) 根据第16行 call 指令，第17行指令的虚拟地址应是多少？已知第16行 call 指令采用相对寻址方式，该指令中的偏移量应是多少（给出计算过程）？已知第16行 call 指令的后4字节为偏移量，M 采用大端还是小端方式？\n(4) $f(13)$ = 6 227 020 800，但 f1(13) 的返回值为1 932 053 504，为什么两者不相等？要使 f1(13) 能返回正确的结果，应如何修改 f1 源程序？\n(5) 第19行 imul 指令（带符号整数乘）的功能是 R[eax] ← R[eax] × R[ecx]，当乘法器输出的高、低32位乘积之间满足什么条件时，溢出标志 OF = 1？要使 CPU 在发生溢出时转异常处理，编译器应在 imul 指令后加一条什么指令？",
    "correctAnswer": "(1) 10 次，第16行 call 指令递归调用；(2) 第12行 jle 是条件转移；第16行 call、第20行 jmp、第30行 ret 一定跳转；(3) 第17行地址 0040 102AH，偏移量 FFFF FFD6H，小端方式；(4) f(13) 超出 int 表示范围发生溢出，可把返回值（及相关运算）改为 long long、double 等更宽类型；(5) 乘积高 32 位不全等于低 32 位的符号位（即高 33 位不是全 0 或全 1）时 OF=1；编译器应在 imul 后加溢出自陷（如 jo/into 类）指令。",
    "explanation": "相对寻址的目标地址 = 下一条指令地址（PC）+ 偏移量，所以偏移量 = 目标地址 − 下一条指令地址。观察偏移量在机器码中的字节顺序（低字节 D6 在前）即可判断小端。带符号乘法只取低 32 位时，若真实乘积不能用 32 位补码表示就溢出，此时高 32 位不是低 32 位符号位的扩展。",
    "steps": [
     "(1) f1(10) 调用 f1(9)，…，直到 f1(1)，共调用 10 次；第16行 call f1 实现递归调用。",
     "(2) 第12行 jle 根据比较结果决定是否转移，是条件转移指令。无条件改变执行顺序的有：第16行 call、第20行 jmp、第30行 ret。",
     "(3) call 指令在 0040 1025H，长 5 字节，第17行指令地址为 0040 1025H+5 = 0040 102AH。偏移量 = 0040 1000H − 0040 102AH = −2AH = FFFF FFD6H。机器码中偏移量按 D6 FF FF FF 存放，低字节在低地址，是小端方式。",
     "(4) 13! = 6 227 020 800 > $2^{31}-1$，int 乘法结果溢出，只保留低 32 位得 1 932 053 504。将 f1 的返回值类型和乘法运算改用 64 位整数（long long）或 double 即可得到正确结果。",
     "(5) 带符号乘法的 64 位乘积中，若高 32 位每一位都等于低 32 位的最高位（即高 33 位全 0 或全 1），结果可用 32 位表示，否则 OF=1。编译器应在 imul 后加一条溢出自陷指令（检测 OF=1 时转溢出异常处理程序）。"
    ],
    "keyPoints": [
     "递归调用",
     "条件转移",
     "相对寻址",
     "小端方式",
     "整数溢出",
     "imul溢出判断"
    ],
    "difficulty": "困难",
    "tags": [
     "2019真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2019-46",
    "paperQuestionNumber": 46,
    "score": 7,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "存储器层次结构",
    "type": "analysis",
    "question": "（7分）对于题45，若计算机 M 的主存地址为32位，采用分页存储管理方式，页大小为4 KB，则第1行 push 指令和第30行 ret 指令是否在同一页中（说明理由）？若指令 Cache 有64行，采用4路组相联映射方式，主存块大小为64 B，则32位主存地址中，哪几位表示块内地址？哪几位表示 Cache 组号？哪几位表示标记（tag）信息？读取第16行 call 指令时，只可能在指令 Cache 的哪一组中命中（说明理由）？",
    "correctAnswer": "在同一页（两地址高 20 位都是 00401H）；主存地址低 6 位为块内地址，中间 4 位（第6～9位）为组号，高 22 位为标记；call 指令只可能在指令 Cache 第 0 组命中。",
    "explanation": "页大小 4 KB，页内偏移 12 位，虚拟页号为高 20 位。Cache 64 行、4 路组相联，共 16 组，组号 4 位；块 64 B，块内地址 6 位。页内偏移的低 12 位在虚实转换中不变，因此可以直接由虚拟地址低 12 位算出 Cache 组号。",
    "steps": [
     "push 指令地址 0040 1000H，ret 指令地址 0040 104AH，高 20 位都是 00401H，属于同一页。",
     "Cache 组数 = 64/4 = 16 = $2^4$；块大小 64 B = $2^6$。32 位主存地址中：第 0～5 位为块内地址，第 6～9 位为组号，第 10～31 位（22 位）为标记。",
     "call 指令虚拟地址 0040 1025H 的低 12 位为 025H = 0000 0010 0101B，与物理地址低 12 位相同。其中第 6～9 位为 0000，故只可能在指令 Cache 的第 0 组命中。"
    ],
    "keyPoints": [
     "分页",
     "组相联映射",
     "地址划分",
     "Cache组号"
    ],
    "difficulty": "中等",
    "tags": [
     "2019真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2019-47",
    "paperQuestionNumber": 47,
    "score": 9,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "网络层",
    "type": "analysis",
    "question": "（9分）某网络拓扑如题47图所示，其中 R 为路由器，主机 H1～H4 的 IP 地址配置以及 R 的各接口 IP 地址配置如图中所示。现有若干台以太网交换机（无 VLAN 功能）和路由器两类网络互连设备可供选择。\n\n【图】题47图：路由器 R 一侧接口 101.1.2.10 连接 Internet，另一侧接口 192.168.1.253/30 连接“设备1”的 IF1 接口；设备1 的 IF2 接口连接“设备2”的 IF1 接口，设备1 的 IF3 接口连接“设备3”的 IF1 接口。设备2 的 IF2、IF3 分别连接 H1（IP 地址 192.168.1.2/26，默认网关 192.168.1.1）和 H2（IP 地址 192.168.1.3/26，默认网关 192.168.1.1）；设备3 的 IF2、IF3 分别连接 H3（IP 地址 192.168.1.66/26，默认网关 192.168.1.65）和 H4（IP 地址 192.168.1.67/26，默认网关 192.168.1.65）。\n\n请回答下列问题。\n(1) 设备1、设备2和设备3分别应选择什么类型网络设备？\n(2) 设备1、设备2和设备3中，哪几个设备的接口需要配置 IP 地址？并为对应的接口配置正确的 IP 地址。\n(3) 为确保主机 H1～H4 能够访问 Internet，R 需要提供什么服务？\n(4) 若主机 H3 发送一个目的地址为192.168.1.127的 IP 数据报，网络中哪几个主机会接收该数据报？",
    "correctAnswer": "(1) 设备1 为路由器，设备2、设备3 为以太网交换机；(2) 只有设备1 的接口需配置 IP：IF1 为 192.168.1.254，IF2 为 192.168.1.1，IF3 为 192.168.1.65；(3) R 需提供 NAT 服务；(4) 只有 H4 会接收。",
    "explanation": "H1、H2 属于 192.168.1.0/26，H3、H4 属于 192.168.1.64/26，是两个不同子网，连接它们的设备1 必须是路由器，设备2、3 只需交换机。路由器接口地址要与各子网的网关、R 的 /30 链路地址对应。192.168.1.127 是 192.168.1.64/26 子网的广播地址，路由器不转发广播。",
    "steps": [
     "(1) 两组主机分属不同子网，设备1 必须是路由器；设备2、设备3 只在子网内连接主机，选以太网交换机。",
     "(2) 交换机接口不需 IP 地址，只有设备1 需要配置：IF1 与 R 的 192.168.1.253/30 同一子网，配置 192.168.1.254；IF2 是 H1、H2 的默认网关 192.168.1.1；IF3 是 H3、H4 的默认网关 192.168.1.65。",
     "(3) 主机使用私有地址 192.168.1.0/24，访问 Internet 时 R 需要提供 NAT（网络地址转换）服务，将私有地址转换为公网地址 101.1.2.10。",
     "(4) 192.168.1.127 是 H3 所在子网 192.168.1.64/26 的广播地址，该广播帧经设备3 交换机转发给同一子网所有主机，路由器设备1 不转发，所以只有 H4 接收（H3 是发送者）。"
    ],
    "keyPoints": [
     "网络互连设备",
     "子网划分",
     "默认网关",
     "NAT",
     "定向广播"
    ],
    "difficulty": "中等",
    "tags": [
     "2019真题",
     "408",
     "计算机网络"
    ],
    "hasFigure": true
   }
  ]
 },
 {
  "id": "paper-408-2018",
  "year": 2018,
  "domain": "cs_408",
  "category": "408",
  "paperType": "real",
  "badgeLabel": "2018 全国统考",
  "title": "2018 年全国硕士研究生招生考试 · 408 计算机学科专业基础真题",
  "subtitle": "全国统考 · 代码 408 · 满分 150 分 · 180 分钟",
  "totalScore": 150,
  "durationMinutes": 180,
  "description": "2018 年408全国统考真题整卷，共 47 题，含答案与逐题解析。",
  "isRecalled": false,
  "sources": [
   "https://raw.githubusercontent.com/DzmingLi/408-official-resources/master/历年真题+参考解答/2018/2018.typ",
   "https://raw.githubusercontent.com/DzmingLi/408-official-resources/master/历年真题+参考解答/2018/2018-答案.typ",
   "https://raw.githubusercontent.com/DzmingLi/408-official-resources/master/真题订正.org",
   "https://raw.githubusercontent.com/neville-studio/408-exam-paper/main/papers-rebuild/2018.pdf",
   "https://raw.githubusercontent.com/neville-studio/408-exam-paper/main/answers/2018-answer.pdf"
  ],
  "questions": [
   {
    "id": "408-2018-01",
    "paperQuestionNumber": 1,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "栈",
    "type": "choice",
    "question": "若栈 $S_1$ 中保存整数，栈 $S_2$ 中保存运算符，函数 F() 依次执行下述各步操作：\n\n(1) 从 $S_1$ 中依次弹出两个操作数 $a$ 和 $b$；\n(2) 从 $S_2$ 中弹出一个运算符 op；\n(3) 执行相应的运算 $b$ op $a$；\n(4) 将运算结果压入 $S_1$ 中。\n\n假定 $S_1$ 中的操作数依次是5，8，3，2（2在栈顶），$S_2$ 中的运算符依次是 $\\ast$，$-$，$+$（$+$ 在栈顶）。调用3次 F() 后，$S_1$ 栈顶保存的值是",
    "options": [
     "A. $-15$",
     "B. 15",
     "C. $-20$",
     "D. 20"
    ],
    "correctAnswer": "B",
    "explanation": "第1次：弹出 a=2、b=3、op=+，计算 3+2=5 压栈，S1 为 5,8,5。第2次：a=5、b=8、op=−，8−5=3，S1 为 5,3。第3次：a=3、b=5、op=*，5*3=15，栈顶为 15。",
    "keyPoints": [
     "栈的操作",
     "表达式求值"
    ],
    "difficulty": "简单",
    "tags": [
     "2018真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2018-02",
    "paperQuestionNumber": 2,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "栈与队列",
    "type": "choice",
    "question": "现有队列 Q 与栈 S，初始时 Q 中的元素依次是1，2，3，4，5，6（1在队头），S 为空。若仅允许下列3种操作：① 出队并输出出队元素；② 出队并将出队元素入栈；③ 出栈并输出出栈元素，则不能得到的输出序列是",
    "options": [
     "A. 1, 2, 5, 6, 4, 3",
     "B. 2, 3, 4, 5, 6, 1",
     "C. 3, 4, 5, 6, 1, 2",
     "D. 6, 5, 4, 3, 2, 1"
    ],
    "correctAnswer": "C",
    "explanation": "元素只能按 1～6 的顺序出队，要么直接输出，要么入栈稍后输出。C 中 3 最先输出，则 1、2 必须先入栈且 1 在 2 之下，之后 2 一定先于 1 出栈，不可能得到 “1, 2” 的顺序。其余选项都可构造出操作序列。",
    "keyPoints": [
     "队列",
     "栈",
     "输出序列"
    ],
    "difficulty": "中等",
    "tags": [
     "2018真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2018-03",
    "paperQuestionNumber": 3,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "数组与特殊矩阵",
    "type": "choice",
    "question": "设有一个 $12 \\times 12$ 的对称矩阵 $M$，将其上三角部分的元素 $m_{i,j}$（$1 \\leq i \\leq j \\leq 12$）按行优先存入 C 语言的一维数组 N 中，元素 $m_{6,6}$ 在 N 中的下标是",
    "options": [
     "A. 50",
     "B. 51",
     "C. 55",
     "D. 66"
    ],
    "correctAnswer": "A",
    "explanation": "按行优先存上三角，第 $i$ 行有 $12-i+1$ 个元素。$m_{6,6}$ 之前有第1～5行共 $12+11+10+9+8=50$ 个元素，且 $m_{6,6}$ 是第6行的第一个元素，C 数组下标从 0 开始，故下标为 50。",
    "keyPoints": [
     "对称矩阵压缩存储",
     "下标计算"
    ],
    "difficulty": "简单",
    "tags": [
     "2018真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2018-04",
    "paperQuestionNumber": 4,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "二叉树的性质",
    "type": "choice",
    "question": "设一棵非空完全二叉树 $T$ 的所有叶结点均位于同一层，且每个非叶结点都有2个子结点。若 $T$ 有 $k$ 个叶结点，则 $T$ 的结点总数是",
    "options": [
     "A. $2k-1$",
     "B. $2k$",
     "C. $k^2$",
     "D. $2^k-1$"
    ],
    "correctAnswer": "A",
    "explanation": "叶结点都在同一层、非叶结点都有两个孩子，说明 $T$ 是满二叉树，没有度为1的结点。由 $n_0=n_2+1$ 得 $n_2=k-1$，结点总数为 $2k-1$。",
    "keyPoints": [
     "满二叉树",
     "结点数与叶结点数"
    ],
    "difficulty": "简单",
    "tags": [
     "2018真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2018-05",
    "paperQuestionNumber": 5,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "哈夫曼编码",
    "type": "choice",
    "question": "已知字符集 $\\{a,b,c,d,e,f\\}$，若各字符出现的次数分别为6，3，8，2，10，4，则对应字符集中各字符的哈夫曼编码可能是",
    "options": [
     "A. 00, 1011, 01, 1010, 11, 100",
     "B. 00, 100, 110, 000, 0010, 01",
     "C. 10, 1011, 11, 0011, 00, 010",
     "D. 0011, 10, 11, 0010, 01, 000"
    ],
    "correctAnswer": "A",
    "explanation": "按频次构造哈夫曼树：2+3=5，4+5=9，6+8=14，9+10=19，14+19=33。得编码长度 a=2、b=4、c=2、d=4、e=2、f=3。A 的长度依次为 2,4,2,4,2,3，且是前缀码，符合；B、C、D 的码长与之不符或存在前缀冲突。",
    "keyPoints": [
     "哈夫曼树构造",
     "编码长度"
    ],
    "difficulty": "中等",
    "tags": [
     "2018真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2018-06",
    "paperQuestionNumber": 6,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "二叉排序树",
    "type": "choice",
    "question": "已知二叉排序树如下图所示，元素之间应满足的大小关系是\n\n【图】二叉排序树为一条“之”字形单支链：$x_1$ 为根；$x_2$ 是 $x_1$ 的右孩子；$x_3$ 是 $x_2$ 的左孩子；$x_4$ 是 $x_3$ 的右孩子；$x_5$ 是 $x_4$ 的左孩子。",
    "options": [
     "A. $x_1 < x_2 < x_5$",
     "B. $x_1 < x_4 < x_5$",
     "C. $x_3 < x_5 < x_4$",
     "D. $x_4 < x_3 < x_5$"
    ],
    "correctAnswer": "C",
    "explanation": "根据左小右大：$x_2$ 在 $x_1$ 右侧，$x_3$ 在 $x_2$ 左子树，$x_4$ 在 $x_3$ 右子树，$x_5$ 在 $x_4$ 左子树。中序序列为 $x_1,x_3,x_5,x_4,x_2$，所以 $x_1<x_3<x_5<x_4<x_2$，C 正确。",
    "keyPoints": [
     "二叉排序树性质",
     "中序有序"
    ],
    "difficulty": "简单",
    "tags": [
     "2018真题",
     "408",
     "数据结构"
    ],
    "hasFigure": true
   },
   {
    "id": "408-2018-07",
    "paperQuestionNumber": 7,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "拓扑排序",
    "type": "choice",
    "question": "下列选项中，不是如下有向图的拓扑序列的是\n\n【图】有向图含顶点 1～6，有向边为：1→2，1→3，5→2，5→4，2→3，2→6，3→4，6→4。",
    "options": [
     "A. 1, 5, 2, 3, 6, 4",
     "B. 5, 1, 2, 6, 3, 4",
     "C. 5, 1, 2, 3, 6, 4",
     "D. 5, 2, 1, 6, 3, 4"
    ],
    "correctAnswer": "D",
    "explanation": "存在边 1→2，故 1 必须排在 2 之前。D 中 2 排在 1 之前，不是拓扑序列。A、B、C 均满足所有边的先后约束。",
    "keyPoints": [
     "拓扑序列判定"
    ],
    "difficulty": "简单",
    "tags": [
     "2018真题",
     "408",
     "数据结构"
    ],
    "hasFigure": true
   },
   {
    "id": "408-2018-08",
    "paperQuestionNumber": 8,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "B树",
    "type": "choice",
    "question": "高度为5的3阶 B 树含有的关键字个数至少是",
    "options": [
     "A. 15",
     "B. 31",
     "C. 62",
     "D. 242"
    ],
    "correctAnswer": "B",
    "explanation": "3 阶 B 树中，根至少 1 个关键字，其余结点至少 $\\lceil3/2\\rceil-1=1$ 个关键字，最少情况下每个结点 1 个关键字、2 个孩子，即一棵满二叉树。高度为 5 时结点数为 $2^5-1=31$，关键字至少 31 个。",
    "keyPoints": [
     "B树高度",
     "最少关键字数"
    ],
    "difficulty": "中等",
    "tags": [
     "2018真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2018-09",
    "paperQuestionNumber": 9,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "散列表",
    "type": "choice",
    "question": "现有长度为7、初始为空的散列表 HT，散列函数 $H(k) = k \\% 7$，用线性探测再散列法解决冲突。将关键字22，43，15依次插入到 HT 后，查找成功的平均查找长度是",
    "options": [
     "A. 1.5",
     "B. 1.6",
     "C. 2",
     "D. 3"
    ],
    "correctAnswer": "C",
    "explanation": "22%7=1，放 1 号单元；43%7=1 冲突，放 2 号；15%7=1，依次探测 1、2，放 3 号。三者查找次数分别为 1、2、3，ASL=6/3=2。",
    "keyPoints": [
     "线性探测",
     "平均查找长度"
    ],
    "difficulty": "简单",
    "tags": [
     "2018真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2018-10",
    "paperQuestionNumber": 10,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "希尔排序",
    "type": "choice",
    "question": "对初始数据序列（8，3，9，11，2，1，4，7，5，10，6）进行希尔排序。若第一趟排序结果为（1，3，7，5，2，6，4，9，11，10，8），第二趟排序结果为（1，2，6，4，3，7，5，8，11，10，9），则两趟排序采用的增量（间隔）依次是",
    "options": [
     "A. 3，1",
     "B. 3，2",
     "C. 5，2",
     "D. 5，3"
    ],
    "correctAnswer": "D",
    "explanation": "验证增量 5：下标 0、5、10 的元素 8、1、6 排序为 1、6、8，与第一趟结果一致；其余组也吻合。第二趟验证增量 3：下标 0、3、6、9 的 1、5、4、10 排为 1、4、5、10，与结果一致。故增量依次为 5、3。",
    "keyPoints": [
     "希尔排序",
     "增量"
    ],
    "difficulty": "中等",
    "tags": [
     "2018真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2018-11",
    "paperQuestionNumber": 11,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "堆排序",
    "type": "choice",
    "question": "在将数据序列（6，1，5，9，8，4，7）建成大根堆时，正确的序列变化过程是",
    "options": [
     "A. 6, 1, 7, 9, 8, 4, 5 → 6, 9, 7, 1, 8, 4, 5 → 9, 6, 7, 1, 8, 4, 5 → 9, 8, 7, 1, 6, 4, 5",
     "B. 6, 9, 5, 1, 8, 4, 7 → 6, 9, 7, 1, 8, 4, 5 → 9, 6, 7, 1, 8, 4, 5 → 9, 8, 7, 1, 6, 4, 5",
     "C. 6, 9, 5, 1, 8, 4, 7 → 9, 6, 5, 1, 8, 4, 7 → 9, 6, 7, 1, 8, 4, 5 → 9, 8, 7, 1, 6, 4, 5",
     "D. 6, 1, 7, 9, 8, 4, 5 → 7, 1, 6, 9, 8, 4, 5 → 7, 9, 6, 1, 8, 4, 5 → 9, 7, 6, 1, 8, 4, 5 → 9, 8, 6, 1, 7, 4, 5"
    ],
    "correctAnswer": "A",
    "explanation": "建堆从最后一个非叶结点（第3个）开始向前调整：5 与较大孩子 7 交换得 6,1,7,9,8,4,5；1 与 9 交换得 6,9,7,1,8,4,5；6 与 9 交换后继续下沉与 8 交换，得 9,6,7,1,8,4,5 → 9,8,7,1,6,4,5，与 A 一致。",
    "keyPoints": [
     "建堆",
     "筛选调整"
    ],
    "difficulty": "中等",
    "tags": [
     "2018真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2018-12",
    "paperQuestionNumber": 12,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "计算机系统概述",
    "type": "choice",
    "question": "冯·诺依曼结构计算机中数据采用二进制编码表示，其主要原因是\n\nⅠ．二进制的运算规则简单\nⅡ．制造两个稳态的物理器件较容易\nⅢ．便于用逻辑门电路实现算术运算",
    "options": [
     "A. 仅Ⅰ、Ⅱ",
     "B. 仅Ⅰ、Ⅲ",
     "C. 仅Ⅱ、Ⅲ",
     "D. Ⅰ、Ⅱ和Ⅲ"
    ],
    "correctAnswer": "D",
    "explanation": "采用二进制的原因：只有两种状态，物理器件容易实现且可靠；二进制运算规则简单；与逻辑代数对应，易用逻辑门电路实现运算。三项都是原因。",
    "keyPoints": [
     "二进制编码",
     "冯·诺依曼结构"
    ],
    "difficulty": "简单",
    "tags": [
     "2018真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2018-13",
    "paperQuestionNumber": 13,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "定点数表示与运算",
    "type": "choice",
    "question": "假定带符号整数采用补码表示，若 int 型变量 $x$ 和 $y$ 的机器数分别是 FFFF FFDFH 和 0000 0041H，则 $x$、$y$ 的值以及 $x-y$ 的机器数分别是",
    "options": [
     "A. $x=-65$，$y=41$，$x-y$ 的机器数溢出",
     "B. $x=-33$，$y=65$，$x-y$ 的机器数为 FFFF FF9DH",
     "C. $x=-33$，$y=65$，$x-y$ 的机器数为 FFFF FF9EH",
     "D. $x=-65$，$y=41$，$x-y$ 的机器数为 FFFF FF96H"
    ],
    "correctAnswer": "C",
    "explanation": "FFFF FFDFH 是负数，取反加 1 得 0000 0021H=33，故 $x=-33$；0000 0041H=65。$x-y=-98$，补码为 FFFF FF9EH，在 int 范围内不溢出。",
    "keyPoints": [
     "补码",
     "减法"
    ],
    "difficulty": "中等",
    "tags": [
     "2018真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2018-14",
    "paperQuestionNumber": 14,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "浮点数表示",
    "type": "choice",
    "question": "IEEE 754 单精度浮点格式表示的数中，最小的规格化正数是",
    "options": [
     "A. $1.0 \\times 2^{-126}$",
     "B. $1.0 \\times 2^{-127}$",
     "C. $1.0 \\times 2^{-128}$",
     "D. $1.0 \\times 2^{-149}$"
    ],
    "correctAnswer": "A",
    "explanation": "单精度规格化数阶码最小为 1（全 0 用于非规格化数），对应真值指数 $1-127=-126$，尾数最小为 1.0，所以最小规格化正数是 $1.0\\times2^{-126}$。",
    "keyPoints": [
     "IEEE 754",
     "规格化数"
    ],
    "difficulty": "简单",
    "tags": [
     "2018真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2018-15",
    "paperQuestionNumber": 15,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "数据的存储与排列",
    "type": "choice",
    "question": "某32位计算机按字节编址，采用小端（Little Endian）方式。若语句“`int i = 0;`”对应指令的机器代码为“C7 45 FC 00 00 00 00”，则语句“`int i = -64;`”对应指令的机器代码是",
    "options": [
     "A. C7 45 FC C0 FF FF FF",
     "B. C7 45 FC 0C FF FF FF",
     "C. C7 45 FC FF FF FF C0",
     "D. C7 45 FC FF FF FF 0C"
    ],
    "correctAnswer": "A",
    "explanation": "$-64$ 的补码为 FFFF FFC0H。小端方式下低字节存在低地址，立即数部分依次为 C0 FF FF FF，指令为 C7 45 FC C0 FF FF FF。",
    "keyPoints": [
     "小端方式",
     "补码"
    ],
    "difficulty": "简单",
    "tags": [
     "2018真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2018-16",
    "paperQuestionNumber": 16,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "移位运算",
    "type": "choice",
    "question": "整数 $x$ 的机器数为1101 1000，分别对 $x$ 进行逻辑右移1位和算术右移1位操作，得到的机器数各是",
    "options": [
     "A. 1110 1100，1110 1100",
     "B. 0110 1100，1110 1100",
     "C. 1110 1100，0110 1100",
     "D. 0110 1100，0110 1100"
    ],
    "correctAnswer": "B",
    "explanation": "逻辑右移高位补 0：0110 1100；算术右移高位补符号位 1：1110 1100。",
    "keyPoints": [
     "逻辑右移",
     "算术右移"
    ],
    "difficulty": "简单",
    "tags": [
     "2018真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2018-17",
    "paperQuestionNumber": 17,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "DRAM",
    "type": "choice",
    "question": "假定 DRAM 芯片中存储阵列的行数为 $r$、列数为 $c$，对于一个 $2 \\text{K} \\times 1$ 位的 DRAM 芯片，为保证其地址引脚数最少，并尽量减少刷新开销，则 $r$、$c$ 的取值分别是",
    "options": [
     "A. 2048，1",
     "B. 64，32",
     "C. 32，64",
     "D. 1，2048"
    ],
    "correctAnswer": "C",
    "explanation": "DRAM 行、列地址复用，2K=$2^{11}$ 个单元，行列位数取 5 和 6 时地址引脚最少（6 根）。DRAM 按行刷新，行数越少刷新开销越小，因此取 $r=32$、$c=64$。",
    "keyPoints": [
     "行列地址复用",
     "刷新"
    ],
    "difficulty": "中等",
    "tags": [
     "2018真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2018-18",
    "paperQuestionNumber": 18,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "寻址方式",
    "type": "choice",
    "question": "按字节编址的计算机中，某 double 型数组 A 的首地址为2000H，使用变址寻址和循环结构访问数组 A，保存数组下标的变址寄存器初值为0，每次循环取一个数组元素，其偏移地址为变址值乘以 sizeof(double)，取完后变址寄存器内容自动加1。若某次循环所取元素的地址为2100H，则进入该次循环时变址寄存器的内容是",
    "options": [
     "A. 25",
     "B. 32",
     "C. 64",
     "D. 100"
    ],
    "correctAnswer": "B",
    "explanation": "元素地址 = 2000H + 变址值 × 8。2100H−2000H=100H=256，256/8=32，所以进入该次循环时变址寄存器内容为 32。",
    "keyPoints": [
     "变址寻址",
     "有效地址"
    ],
    "difficulty": "简单",
    "tags": [
     "2018真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2018-19",
    "paperQuestionNumber": 19,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "定点数运算",
    "type": "choice",
    "question": "减法指令“`sub R1, R2, R3`”的功能为“（R1）-（R2）→R3”，该指令执行后将生成进位/借位标志 CF 和溢出标志 OF。若（R1）=FFFF FFFFH，（R2）=FFFF FFF0H，则该减法指令执行后，CF 与 OF 分别为",
    "options": [
     "A. CF=0，OF=0",
     "B. CF=1，OF=0",
     "C. CF=0，OF=1",
     "D. CF=1，OF=1"
    ],
    "correctAnswer": "A",
    "explanation": "无符号看：FFFF FFFFH − FFFF FFF0H = 0000 000FH，被减数大于减数，没有借位，CF=0。带符号看：$(-1)-(-16)=15$，结果正确，不溢出，OF=0。",
    "keyPoints": [
     "借位标志CF",
     "溢出标志OF"
    ],
    "difficulty": "中等",
    "tags": [
     "2018真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2018-20",
    "paperQuestionNumber": 20,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "指令流水线",
    "type": "choice",
    "question": "若某计算机最复杂指令的执行需要完成5个子功能，分别由功能部件 A～E 实现，各功能部件所需时间分别为80 ps、50 ps、50 ps、70 ps 和50 ps，采用流水线方式执行指令，流水段寄存器延时为20 ps，则 CPU 时钟周期至少为",
    "options": [
     "A. 60 ps",
     "B. 70 ps",
     "C. 80 ps",
     "D. 100 ps"
    ],
    "correctAnswer": "D",
    "explanation": "流水线时钟周期取最慢功能段时间加流水段寄存器延时：80+20=100 ps。",
    "keyPoints": [
     "流水线时钟周期"
    ],
    "difficulty": "简单",
    "tags": [
     "2018真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2018-21",
    "paperQuestionNumber": 21,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "总线",
    "type": "choice",
    "question": "下列选项中，可提高同步总线数据传输率的是\n\nⅠ．增加总线宽度\nⅡ．提高总线工作频率\nⅢ．支持突发传输\nⅣ．采用地址/数据线复用",
    "options": [
     "A. 仅Ⅰ、Ⅱ",
     "B. 仅Ⅰ、Ⅱ、Ⅲ",
     "C. 仅Ⅲ、Ⅳ",
     "D. Ⅰ、Ⅱ、Ⅲ和Ⅳ"
    ],
    "correctAnswer": "B",
    "explanation": "总线宽度、工作频率越大，数据传输率越高；突发传输一次地址可连续传送多个数据，也能提高传输率。地址/数据线复用会减少引脚，但分时传送反而降低传输率，故选Ⅰ、Ⅱ、Ⅲ。",
    "keyPoints": [
     "总线带宽",
     "突发传输"
    ],
    "difficulty": "简单",
    "tags": [
     "2018真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2018-22",
    "paperQuestionNumber": 22,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "中断系统",
    "type": "choice",
    "question": "下列关于外部 I/O 中断的叙述中，正确的是",
    "options": [
     "A. 中断控制器按所接收中断请求的先后次序进行中断优先级排队",
     "B. CPU 响应中断时，通过执行中断隐指令完成通用寄存器的保护",
     "C. CPU 只有在处于中断允许状态时，才能响应外部设备的中断请求",
     "D. 有中断请求时，CPU 立即暂停当前指令执行，转去执行中断服务程序"
    ],
    "correctAnswer": "C",
    "explanation": "中断优先级由硬件排队或屏蔽字决定，与请求先后无关；中断隐指令只保存断点（PC）和程序状态等，通用寄存器由中断服务程序保护；CPU 要在当前指令执行结束后才响应中断。只有 C 正确：可屏蔽外部中断要在开中断状态下才响应。",
    "keyPoints": [
     "中断响应条件",
     "中断隐指令"
    ],
    "difficulty": "简单",
    "tags": [
     "2018真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2018-23",
    "paperQuestionNumber": 23,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "操作系统的基本特征",
    "type": "choice",
    "question": "下列关于多任务操作系统的叙述中，正确的是\n\nⅠ．具有并发和并行的特点\nⅡ．需要实现对共享资源的保护\nⅢ．需要运行在多 CPU 的硬件平台上",
    "options": [
     "A. 仅Ⅰ",
     "B. 仅Ⅱ",
     "C. 仅Ⅰ、Ⅱ",
     "D. Ⅰ、Ⅱ、Ⅲ"
    ],
    "correctAnswer": "C",
    "explanation": "多任务操作系统允许多个任务并发执行，且 CPU 与 I/O 设备之间可并行工作；多任务共享资源，必须实现保护。多任务在单 CPU 上也能实现，不需要多 CPU。",
    "keyPoints": [
     "并发",
     "并行",
     "资源共享"
    ],
    "difficulty": "简单",
    "tags": [
     "2018真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2018-24",
    "paperQuestionNumber": 24,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "处理机调度",
    "type": "choice",
    "question": "某系统采用基于优先权的非抢占式进程调度策略，完成一次进程调度和进程切换的系统时间开销为1 μs。在 $T$ 时刻就绪队列中有3个进程 $P_1$、$P_2$ 和 $P_3$，其在就绪队列中的等待时间、需要的 CPU 时间和优先权如下表所示。\n\n| 进程 | 等待时间 | 需要的 CPU 时间 | 优先权 |\n|---|---|---|---|\n| $P_1$ | 30 μs | 12 μs | 10 |\n| $P_2$ | 15 μs | 24 μs | 30 |\n| $P_3$ | 18 μs | 36 μs | 20 |\n\n若优先权值大的进程优先获得 CPU，从 $T$ 时刻起系统开始进程调度，则系统的平均周转时间为",
    "options": [
     "A. 54 μs",
     "B. 73 μs",
     "C. 74 μs",
     "D. 75 μs"
    ],
    "correctAnswer": "D",
    "explanation": "按优先权依次运行 P2、P3、P1，每次调度开销 1 μs。P2 在 1～25 μs 运行，周转 15+25=40；P3 在 26～62 运行，周转 18+62=80；P1 在 63～75 运行，周转 30+75=105。平均周转时间 (40+80+105)/3=75 μs。",
    "keyPoints": [
     "非抢占优先级调度",
     "周转时间"
    ],
    "difficulty": "中等",
    "tags": [
     "2018真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2018-25",
    "paperQuestionNumber": 25,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "进程同步与互斥",
    "type": "choice",
    "question": "属于同一进程的两个线程 thread1 和 thread2 并发执行，共享初值为0的全局变量 $x$。thread1 和 thread2 实现对全局变量 $x$ 加1的机器级代码描述如下。\n\nthread1：\n```asm\nmov R1, x    // (x)→R1\ninc R1       // (R1)+1→R1\nmov x, R1    // (R1)→x\n```\nthread2：\n```asm\nmov R2, x    // (x)→R2\ninc R2       // (R2)+1→R2\nmov x, R2    // (R2)→x\n```\n\n在所有可能的指令执行序列中，使 $x$ 的值为2的序列个数是",
    "options": [
     "A. 1",
     "B. 2",
     "C. 3",
     "D. 4"
    ],
    "correctAnswer": "B",
    "explanation": "只有当一个线程的三条指令完整执行完后另一个线程才读 x，结果才为 2；任何交错都会使两个线程读到相同的旧值，结果为 1。满足条件的只有“thread1 全部→thread2 全部”和“thread2 全部→thread1 全部”两种序列。",
    "keyPoints": [
     "临界区",
     "指令交错"
    ],
    "difficulty": "中等",
    "tags": [
     "2018真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2018-26",
    "paperQuestionNumber": 26,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "死锁",
    "type": "choice",
    "question": "假设系统中有4个同类资源，进程 $P_1$、$P_2$ 和 $P_3$ 需要的资源数分别为4、3和1，$P_1$、$P_2$ 和 $P_3$ 已申请到的资源数分别为2、1和0，则执行安全性检测算法的结果是",
    "options": [
     "A. 不存在安全序列，系统处于不安全状态",
     "B. 存在多个安全序列，系统处于安全状态",
     "C. 存在唯一安全序列 $P_3$、$P_1$、$P_2$，系统处于安全状态",
     "D. 存在唯一安全序列 $P_3$、$P_2$、$P_1$，系统处于安全状态"
    ],
    "correctAnswer": "A",
    "explanation": "剩余资源 4−3=1。P1、P2、P3 仍需 2、2、1。先满足 P3，其完成后释放 1 个，可用资源仍为 1，无法满足 P1 或 P2 的 2 个需求，因此不存在安全序列，系统处于不安全状态。",
    "keyPoints": [
     "安全性算法",
     "安全状态"
    ],
    "difficulty": "中等",
    "tags": [
     "2018真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2018-27",
    "paperQuestionNumber": 27,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "进程状态",
    "type": "choice",
    "question": "下列选项中，可能导致当前进程 P 阻塞的事件是\n\nⅠ．进程 P 申请临界资源\nⅡ．进程 P 从磁盘读数据\nⅢ．系统将 CPU 分配给高优先权的进程",
    "options": [
     "A. 仅Ⅰ",
     "B. 仅Ⅱ",
     "C. 仅Ⅰ、Ⅱ",
     "D. Ⅰ、Ⅱ、Ⅲ"
    ],
    "correctAnswer": "C",
    "explanation": "申请临界资源可能因资源被占而阻塞；读磁盘需要等待 I/O 完成而阻塞。CPU 被分配给高优先权进程时，当前进程被剥夺，转为就绪态而非阻塞态。",
    "keyPoints": [
     "阻塞事件"
    ],
    "difficulty": "简单",
    "tags": [
     "2018真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2018-28",
    "paperQuestionNumber": 28,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "管程",
    "type": "choice",
    "question": "若 $x$ 是管程内的条件变量，则当进程执行 x.wait() 时所做的工作是",
    "options": [
     "A. 实现对变量 $x$ 的互斥访问",
     "B. 唤醒一个在 $x$ 上阻塞的进程",
     "C. 根据 $x$ 的值判断该进程是否进入阻塞状态",
     "D. 阻塞该进程，并将之插入 $x$ 的阻塞队列中"
    ],
    "correctAnswer": "D",
    "explanation": "条件变量没有“值”，x.wait() 的作用就是让调用进程阻塞，并把它挂到 x 的等待队列上，同时释放管程使用权；唤醒是 x.signal() 的工作。",
    "keyPoints": [
     "条件变量",
     "wait操作"
    ],
    "difficulty": "简单",
    "tags": [
     "2018真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2018-29",
    "paperQuestionNumber": 29,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "时钟中断",
    "type": "choice",
    "question": "当定时器产生时钟中断后，由时钟中断服务程序更新的部分内容是\n\nⅠ．内核中时钟变量的值\nⅡ．当前进程占用 CPU 的时间\nⅢ．当前进程在时间片内的剩余执行时间",
    "options": [
     "A. 仅Ⅰ、Ⅱ",
     "B. 仅Ⅱ、Ⅲ",
     "C. 仅Ⅰ、Ⅲ",
     "D. Ⅰ、Ⅱ、Ⅲ"
    ],
    "correctAnswer": "D",
    "explanation": "时钟中断服务程序要更新系统时钟（时间变量），统计当前进程已占用的 CPU 时间，并减少当前进程在时间片内的剩余时间以判断是否需要调度，三项都要做。",
    "keyPoints": [
     "时钟中断服务",
     "时间片"
    ],
    "difficulty": "简单",
    "tags": [
     "2018真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2018-30",
    "paperQuestionNumber": 30,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "磁盘调度",
    "type": "choice",
    "question": "系统总是访问磁盘的某个磁道而不响应对其他磁道的访问请求，这种现象称为磁臂黏着。下列磁盘调度算法中，不会导致磁臂黏着的是",
    "options": [
     "A. 先来先服务（FCFS）",
     "B. 最短寻道时间优先（SSTF）",
     "C. 扫描算法（SCAN）",
     "D. 循环扫描算法（CSCAN）"
    ],
    "correctAnswer": "A",
    "explanation": "SSTF、SCAN、CSCAN 都会优先处理离磁头最近或扫描方向上的请求，若不断有对当前磁道的请求就会一直停留在该磁道。FCFS 严格按到达顺序服务，不会出现磁臂黏着。",
    "keyPoints": [
     "磁臂黏着",
     "调度算法"
    ],
    "difficulty": "简单",
    "tags": [
     "2018真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2018-31",
    "paperQuestionNumber": 31,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "文件系统性能",
    "type": "choice",
    "question": "下列优化方法中，可以提高文件访问速度的是\n\nⅠ．提前读\nⅡ．为文件分配连续的簇\nⅢ．延迟写\nⅣ．采用磁盘高速缓存",
    "options": [
     "A. 仅Ⅰ、Ⅱ",
     "B. 仅Ⅱ、Ⅲ",
     "C. 仅Ⅰ、Ⅲ、Ⅳ",
     "D. Ⅰ、Ⅱ、Ⅲ、Ⅳ"
    ],
    "correctAnswer": "D",
    "explanation": "提前读、延迟写都减少了进程等待磁盘的时间；分配连续簇可减少寻道和旋转延迟；磁盘高速缓存让很多访问在内存中完成。四种方法都能提高文件访问速度。",
    "keyPoints": [
     "提前读",
     "延迟写",
     "磁盘高速缓存"
    ],
    "difficulty": "简单",
    "tags": [
     "2018真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2018-32",
    "paperQuestionNumber": 32,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "进程同步机制",
    "type": "choice",
    "question": "在下列同步机制中，可以实现让权等待的是",
    "options": [
     "A. Peterson 方法",
     "B. swap 指令",
     "C. 信号量方法",
     "D. TestAndSet 指令"
    ],
    "correctAnswer": "C",
    "explanation": "Peterson 算法、swap 和 TestAndSet 实现互斥时都是循环检测的“忙等”。记录型信号量在资源不可用时将进程阻塞并让出 CPU，实现了让权等待。",
    "keyPoints": [
     "让权等待",
     "信号量"
    ],
    "difficulty": "简单",
    "tags": [
     "2018真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2018-33",
    "paperQuestionNumber": 33,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "应用层协议",
    "type": "choice",
    "question": "下列 TCP/IP 应用层协议中，可以使用传输层无连接服务的是",
    "options": [
     "A. FTP",
     "B. DNS",
     "C. SMTP",
     "D. HTTP"
    ],
    "correctAnswer": "B",
    "explanation": "DNS 查询通常使用 UDP（端口 53），即无连接服务；FTP、SMTP、HTTP 都基于 TCP。",
    "keyPoints": [
     "DNS",
     "UDP"
    ],
    "difficulty": "简单",
    "tags": [
     "2018真题",
     "408",
     "计算机网络"
    ]
   },
   {
    "id": "408-2018-34",
    "paperQuestionNumber": 34,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "物理层",
    "type": "choice",
    "question": "下列选项中，不属于物理层接口规范定义范畴的是",
    "options": [
     "A. 接口形状",
     "B. 引脚功能",
     "C. 物理地址",
     "D. 信号电平"
    ],
    "correctAnswer": "C",
    "explanation": "物理层接口规范定义机械特性（接口形状）、电气特性（信号电平）、功能特性（引脚功能）、过程特性；物理地址（MAC 地址）属于数据链路层概念。",
    "keyPoints": [
     "物理层接口特性"
    ],
    "difficulty": "简单",
    "tags": [
     "2018真题",
     "408",
     "计算机网络"
    ]
   },
   {
    "id": "408-2018-35",
    "paperQuestionNumber": 35,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "无线局域网",
    "type": "choice",
    "question": "IEEE 802.11 无线局域网的 MAC 协议 CSMA/CA 进行信道预约的方法是",
    "options": [
     "A. 发送确认帧",
     "B. 采用二进制指数退避",
     "C. 使用多个 MAC 地址",
     "D. 交换 RTS 与 CTS 帧"
    ],
    "correctAnswer": "D",
    "explanation": "CSMA/CA 用 RTS/CTS 帧对信道进行预约：发送方先发 RTS，接收方回 CTS，其他站点据此设置 NAV 暂不发送。",
    "keyPoints": [
     "CSMA/CA",
     "RTS/CTS"
    ],
    "difficulty": "简单",
    "tags": [
     "2018真题",
     "408",
     "计算机网络"
    ]
   },
   {
    "id": "408-2018-36",
    "paperQuestionNumber": 36,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "数据链路层",
    "type": "choice",
    "question": "主机甲采用停-等协议向主机乙发送数据，数据传输速率是3 kbps，单向传播延时是200 ms，忽略确认帧的传输延时。当信道利用率等于40%时，数据帧的长度为",
    "options": [
     "A. 240比特",
     "B. 400比特",
     "C. 480比特",
     "D. 800比特"
    ],
    "correctAnswer": "D",
    "explanation": "设帧长 $L$，发送时间 $t=L/3000$。利用率 $t/(t+2\\times0.2)=0.4$，解得 $t=0.267$ s，$L=0.267\\times3000=800$ bit。",
    "keyPoints": [
     "停-等协议",
     "信道利用率"
    ],
    "difficulty": "中等",
    "tags": [
     "2018真题",
     "408",
     "计算机网络"
    ]
   },
   {
    "id": "408-2018-37",
    "paperQuestionNumber": 37,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "网络层",
    "type": "choice",
    "question": "路由器 R 通过以太网交换机 S1 和 S2 连接两个网络，R 的接口、主机 H1 和 H2 的 IP 地址与 MAC 地址如下图所示。若 H1 向 H2 发送1个 IP 分组 P，则 H1 发出的封装 P 的以太网帧的目的 MAC 地址、H2 收到的封装 P 的以太网帧的源 MAC 地址分别是\n\n【图】H1（IP 192.168.3.2，MAC 00-1a-2b-3c-4d-52）经交换机 S1 连接路由器 R 的左接口（IP 192.168.3.1，MAC 00-1a-2b-3c-4d-51）；R 的右接口（IP 192.168.4.1，MAC 00-a1-b2-c3-d4-61）经交换机 S2 连接 H2（IP 192.168.4.2，MAC 00-a1-b2-c3-d4-62）。",
    "options": [
     "A. 00-a1-b2-c3-d4-62，00-1a-2b-3c-4d-52",
     "B. 00-a1-b2-c3-d4-62，00-a1-b2-c3-d4-61",
     "C. 00-1a-2b-3c-4d-51，00-1a-2b-3c-4d-52",
     "D. 00-1a-2b-3c-4d-51，00-a1-b2-c3-d4-61"
    ],
    "correctAnswer": "D",
    "explanation": "H2 不在 H1 的网段，H1 把帧发给默认网关，目的 MAC 是 R 左接口 00-1a-2b-3c-4d-51。R 转发时重新封装帧，源 MAC 是 R 右接口 00-a1-b2-c3-d4-61。",
    "keyPoints": [
     "ARP",
     "MAC地址",
     "跨网段转发"
    ],
    "difficulty": "中等",
    "tags": [
     "2018真题",
     "408",
     "计算机网络"
    ],
    "hasFigure": true
   },
   {
    "id": "408-2018-38",
    "paperQuestionNumber": 38,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "CIDR",
    "type": "choice",
    "question": "某路由表中有转发接口相同的4条路由表项，其目的网络地址分别为35.230.32.0/21、35.230.40.0/21、35.230.48.0/21和35.230.56.0/21，将该4条路由聚合后的目的网络地址为",
    "options": [
     "A. 35.230.0.0/19",
     "B. 35.230.0.0/20",
     "C. 35.230.32.0/19",
     "D. 35.230.32.0/20"
    ],
    "correctAnswer": "C",
    "explanation": "第三字节 32、40、48、56 的二进制为 001 00000、001 01000、001 10000、001 11000，前 3 位相同，共同前缀长度为 16+3=19，聚合后为 35.230.32.0/19。",
    "keyPoints": [
     "路由聚合"
    ],
    "difficulty": "简单",
    "tags": [
     "2018真题",
     "408",
     "计算机网络"
    ]
   },
   {
    "id": "408-2018-39",
    "paperQuestionNumber": 39,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "传输层",
    "type": "choice",
    "question": "UDP 协议实现分用（demultiplexing）时所依据的头部字段是",
    "options": [
     "A. 源端口号",
     "B. 目的端口号",
     "C. 长度",
     "D. 校验和"
    ],
    "correctAnswer": "B",
    "explanation": "分用是把收到的报文交给正确的应用进程，UDP 依据头部中的目的端口号来分用。",
    "keyPoints": [
     "UDP分用",
     "端口号"
    ],
    "difficulty": "简单",
    "tags": [
     "2018真题",
     "408",
     "计算机网络"
    ]
   },
   {
    "id": "408-2018-40",
    "paperQuestionNumber": 40,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "电子邮件",
    "type": "choice",
    "question": "无须转换即可由 SMTP 协议直接传输的内容是",
    "options": [
     "A. JPEG 图像",
     "B. MPEG 视频",
     "C. EXE 文件",
     "D. ASCII 文本"
    ],
    "correctAnswer": "D",
    "explanation": "SMTP 只能传送 7 位 ASCII 码文本，图像、视频、可执行文件等二进制内容需经 MIME 编码转换后才能传输。",
    "keyPoints": [
     "SMTP",
     "7位ASCII",
     "MIME"
    ],
    "difficulty": "简单",
    "tags": [
     "2018真题",
     "408",
     "计算机网络"
    ]
   },
   {
    "id": "408-2018-41",
    "paperQuestionNumber": 41,
    "score": 13,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "线性表的顺序存储",
    "type": "analysis",
    "question": "（13分）给定一个含 $n (n \\geq 1)$ 个整数的数组，请设计一个在时间上尽可能高效的算法，找出数组中未出现的最小正整数。例如，数组 $\\{-5,3,2,3\\}$ 中未出现的最小正整数是1；数组 $\\{1,2,3\\}$ 中未出现的最小正整数是4。要求：\n\n(1) 给出算法的基本设计思想。\n(2) 根据设计思想，采用 C 或 C++ 语言描述算法，关键之处给出注释。\n(3) 说明你所设计算法的时间复杂度和空间复杂度。",
    "correctAnswer": "用大小为 n 的标记数组 B 记录 1～n 中出现过的数，再找第一个未被标记的位置 i，答案为 i+1；若都被标记则为 n+1。时间复杂度 O(n)，空间复杂度 O(n)。",
    "explanation": "n 个整数最多覆盖 1～n 这 n 个正整数，所以答案一定在 $[1,n+1]$ 内。超出该范围的数（非正或大于 n）与答案无关，可以直接忽略。用一个长度为 n 的辅助数组记录 1～n 中哪些值出现过，再从小到大找第一个没出现的即可。",
    "steps": [
     "基本思想：申请长度为 n、初值全 0 的数组 B。扫描 A，若 $1\\le A[i]\\le n$，令 B[A[i]−1]=1。然后从 0 开始扫描 B，第一个 B[i]==0 的位置对应答案 i+1；若全为 1，答案为 n+1。",
     "算法实现：\n```c\n#include <stdlib.h>\n#include <string.h>\n\nint findMissMin(int A[], int n)\n{\n    int i, ans;\n    int *B = (int *)malloc(sizeof(int) * n);  // 标记数组\n    memset(B, 0, sizeof(int) * n);\n    for (i = 0; i < n; i++)\n        if (A[i] >= 1 && A[i] <= n)           // 只关心 1~n 的值\n            B[A[i] - 1] = 1;\n    for (i = 0; i < n; i++)\n        if (B[i] == 0) break;                 // 第一个未出现的正整数\n    ans = i + 1;                              // 若全部出现，i==n，答案为 n+1\n    free(B);\n    return ans;\n}\n```",
     "复杂度：两次线性扫描，时间复杂度 $O(n)$；辅助数组 B 占用 $O(n)$ 空间。"
    ],
    "keyPoints": [
     "计数标记",
     "空间换时间",
     "最小未出现正整数"
    ],
    "difficulty": "中等",
    "tags": [
     "2018真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2018-42",
    "paperQuestionNumber": 42,
    "score": 12,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "最小生成树",
    "type": "analysis",
    "question": "（12分）拟建设一个光通信骨干网连接 BJ、CS、XA、QD、JN、NJ、TL 和 WH 等8个城市，题42图中无向边上的权值表示两个城市间备选光缆的铺设费用。\n\n【图】题42图：无向带权图，8 个顶点排成 3 行（上行 XA、BJ、TL；中行 WH、JN；下行 CS、QD、NJ）。边及权值：XA–BJ 2，BJ–TL 3，XA–WH 2，TL–JN 2，WH–CS 4，JN–NJ 3，CS–QD 3，QD–NJ 2，WH–BJ 3，BJ–JN 4，WH–QD 3，QD–JN 2。\n\n请回答下列问题：\n(1) 仅从铺设费用角度出发，给出所有可能的最经济的光缆铺设方案（用带权图表示），并计算相应方案的总费用。\n(2) 题42图可采用图的哪一种存储结构？给出求解问题（1）所使用的算法名称。\n(3) 假设每个城市采用一个路由器按（1）中得到的最经济方案组网，主机 H1 直接连接在 TL 的路由器上，主机 H2 直接连接在 BJ 的路由器上。若 H1 向 H2 发送一个 TTL=5 的 IP 分组，则 H2 是否可以收到该 IP 分组？",
    "correctAnswer": "(1) 两种方案，总费用均为 16：公共边 XA–BJ、XA–WH、TL–JN、QD–JN、QD–NJ（均为 2）与 CS–QD（3），再加 BJ–TL（3）或 WH–QD（3）之一；(2) 邻接矩阵（或邻接表）存储，用 Prim（或 Kruskal）算法；(3) 选 WH–QD 的方案 H2 收不到，选 BJ–TL 的方案 H2 可以收到。",
    "explanation": "最经济的铺设方案即图的最小生成树。用 Kruskal 思想：先加入全部权为 2 的边，它们不成环，把城市分为 {XA,BJ,WH}、{TL,JN,QD,NJ}、{CS} 三块；再从权为 3 的边中选两条把三块连通，其中 CS–QD 必选，连接前两块的 BJ–TL 和 WH–QD 二选一，因此有两棵最小生成树。",
    "steps": [
     "(1) 权为 2 的 5 条边 XA–BJ、XA–WH、TL–JN、QD–JN、QD–NJ 全部入选。再加 CS–QD（3）连通 CS。最后在 BJ–TL（3）和 WH–QD（3）中任选一条连通两大块。方案1：加 WH–QD；方案2：加 BJ–TL。两方案总费用均为 $2\\times5+3+3=16$。",
     "(2) 图的顶点少、需按边权查询，可采用邻接矩阵存储（邻接表亦可）；求解最小生成树可用 Prim 算法（或 Kruskal 算法）。",
     "(3) TTL 每经过一个路由器减 1，减到 0 时分组被丢弃。方案1 中 TL 到 BJ 的路径为 TL→JN→QD→WH→XA→BJ，共 6 个路由器，前 5 个路由器转发后 TTL 已减为 0，分组在 XA 被丢弃，H2 收不到。方案2 中路径为 TL→BJ，只经过 2 个路由器，H2 能收到。"
    ],
    "keyPoints": [
     "最小生成树",
     "Kruskal",
     "Prim",
     "邻接矩阵",
     "TTL"
    ],
    "difficulty": "中等",
    "tags": [
     "2018真题",
     "408",
     "数据结构"
    ],
    "hasFigure": true
   },
   {
    "id": "408-2018-43",
    "paperQuestionNumber": 43,
    "score": 8,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "I/O 方式",
    "type": "analysis",
    "question": "（8分）假定计算机的主频为500 MHz，CPI 为4。现有设备 A 和 B，其数据传输率分别为2 MB/s 和40 MB/s，对应 I/O 接口中各有一个32位数据缓冲寄存器。请回答下列问题，要求给出计算过程。\n\n(1) 若设备 A 采用定时查询 I/O 方式，每次输入/输出都至少执行10条指令。设备 A 最多间隔多长时间查询一次才能不丢失数据？CPU 用于设备 A 输入/输出的时间占 CPU 总时间的百分比至少是多少？\n(2) 在中断 I/O 方式下，若每次中断响应和中断处理的总时钟周期数至少为400，则设备 B 能否采用中断 I/O 方式？为什么？\n(3) 若设备 B 采用 DMA 方式，每次 DMA 传送的数据块大小为1000 B，CPU 用于 DMA 预处理和后处理的总时钟周期数为500，则 CPU 用于设备 B 输入/输出的时间占 CPU 总时间的百分比最多是多少？",
    "correctAnswer": "(1) 最多每 2 μs 查询一次；CPU 时间占比至少 4%；(2) 不能，中断开销 0.8 μs 大于设备准备 32 位数据的 0.1 μs，会丢失数据；(3) 最多 4%。",
    "explanation": "时钟周期为 $1/500\\text{ MHz}=2$ ns。接口缓冲寄存器为 32 位，即每 4 B 必须被 CPU（或 DMA）取走一次，否则会被下一批数据覆盖。按“每秒需要处理的次数 × 每次开销 / 每秒时钟周期数”计算 CPU 时间占比。",
    "steps": [
     "(1) 设备 A 准备 4 B 需 $4\\text{ B}/2\\text{ MB/s}=2$ μs，因此查询间隔不能超过 2 μs。每秒至少查询 $5\\times10^5$ 次，每次 10 条指令、每条 4 个周期，共 $5\\times10^5\\times40=2\\times10^7$ 个周期，占 $2\\times10^7/(500\\times10^6)=4\\%$。",
     "(2) 设备 B 准备 4 B 只需 $4\\text{ B}/40\\text{ MB/s}=0.1$ μs，而一次中断响应和处理至少 $400\\times2\\text{ ns}=0.8$ μs，CPU 来不及在下一个数据到来前取走数据，会丢数据，所以不能采用中断方式。",
     "(3) DMA 每秒最多传送 $40\\text{ MB}/1000\\text{ B}=4\\times10^4$ 次，每次 CPU 需 500 个周期，共 $2\\times10^7$ 个周期，占 CPU 时间最多 4%。"
    ],
    "keyPoints": [
     "程序查询",
     "中断I/O",
     "DMA",
     "CPU时间占比"
    ],
    "difficulty": "中等",
    "tags": [
     "2018真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2018-44",
    "paperQuestionNumber": 44,
    "score": 15,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "虚拟存储器与 Cache",
    "type": "analysis",
    "question": "（15分）某计算机采用页式虚拟存储管理方式，按字节编址。CPU 进行存储访问的过程如题44图所示。\n\n【图】题44图：\n- CPU 给出 32 位虚拟地址：虚页号（20位）+ 页内地址（12位）。\n- 虚页号送入 TLB（虚线框），TLB 每一表项各配一个比较器（“=”），表项字段为 Tag、有效位、实页号，所列表项为：Tag=00324H，有效位1，实页号F800H；Tag=0008CH，有效位1，实页号0040H；Tag=8C040H，有效位1，实页号0160H；⋮；Tag=04320H，有效位0，实页号0E80H。\n- TLB 缺失时，虚页号拆为两个 10 位字段，从寄存器 PDBR 指向的页目录查到页表，再由页表得到实页号。\n- 实页号与页内地址拼成物理地址；物理地址送 Cache（虚线框）时划分为 20位 | 3位 | 5位 三段。\n- Cache 有左右两个存储体，每体各行字段为有效位、Tag、Data，中间 3 位选中两体中同号的行（行号 0、1、2、…），各配一个比较器，比较结果控制“多路选择”器把数据送回 CPU。左体：第0行 有效位1、Tag F8000H；第1行 有效位1、Tag 008C0H；第2行 有效位0、Tag 00400H；…。右体：第0行 有效位1、Tag F2840H；第1行 有效位0、Tag 23000H；第2行 有效位1、Tag 01600H；…。\n\n根据题44图回答下列问题。\n(1) 主存物理地址占多少位？\n(2) TLB 采用什么映射方式？TLB 用 SRAM 还是 DRAM 实现？\n(3) Cache 采用什么映射方式？若 Cache 采用 LRU 替换算法和回写（Write Back）策略，则 Cache 每行中除数据（Data）、Tag 和有效位外，还应有哪些附加位？Cache 总容量是多少？Cache 中有效位的作用是什么？\n(4) 若 CPU 给出的虚拟地址为0008 C040H，则对应的物理地址是多少？是否在 Cache 中命中？说明理由。若 CPU 给出的虚拟地址为0007 C260H，则该地址所在主存块映射到的 Cache 组号是多少？",
    "correctAnswer": "(1) 28 位；(2) TLB 全相联，用 SRAM 实现；(3) 2 路组相联；每行还需 1 位 LRU 位和 1 位修改位（脏位）；Cache 总容量 8×2×(20+1+1+1+256)=4464 位=558 B（若 LRU 位按组设置则为 4456 位=557 B）；有效位表示该行内容是否有效；(4) 物理地址 004 0040H，Cache 不命中；0007 C260H 映射到 Cache 第 3 组。",
    "explanation": "从图中可读出：实页号 16 位（如 F800H）+ 页内地址 12 位 = 28 位物理地址，与 Cache 的 20+3+5 划分一致。TLB 每个表项都配一个比较器，说明虚页号与所有表项并行比较，是全相联；TLB 需要高速，用 SRAM。Cache 每组两行、各配一个比较器，是 2 路组相联：3 位组号 → 8 组，5 位块内地址 → 块大小 32 B。",
    "steps": [
     "(1) 物理地址 = 实页号 16 位 + 页内地址 12 位 = 28 位（也可由 Cache 地址划分 20+3+5=28 得到）。",
     "(2) 每个 TLB 表项都有比较器，可与任一表项比较，属于全相联映射；TLB 要求速度快、容量小，用 SRAM 实现。",
     "(3) 中间 3 位同时选中两个存储体的同号行，两行各一比较器，是 2 路组相联映射。采用 LRU 需 1 位 LRU 位（2 路只需区分哪一行最近用过），采用回写需 1 位修改位（脏位）。Cache 共 $2^3=8$ 组 × 2 行，每行 $20(\\text{Tag})+1(\\text{有效})+1(\\text{脏})+1(\\text{LRU})+32\\times8(\\text{数据})=279$ 位，总计 $16\\times279=4464$ 位=558 B。有效位用来指示该 Cache 行中的数据是否有效（是否装入过主存块）。",
     "(4) 虚拟地址 0008 C040H 的虚页号为 0008CH，在 TLB 中命中且有效位为 1，实页号为 0040H，物理地址为 0040H 拼接 040H = 004 0040H。其 Tag=高 20 位 00400H，组号=中间 3 位 010B=2，块内地址 00000B。第 2 组中左体那一行 Tag 为 00400H 但有效位为 0，右体那一行 Tag 为 01600H 不相等，故 Cache 不命中。",
     "虚拟地址 0007 C260H 的低 12 位就是物理地址的低 12 位：260H = 0010 0110 0000B，低 5 位为块内地址，其上 3 位 011B 为组号，故映射到 Cache 第 3 组。"
    ],
    "keyPoints": [
     "TLB",
     "组相联Cache",
     "LRU",
     "回写",
     "物理地址划分"
    ],
    "difficulty": "困难",
    "tags": [
     "2018真题",
     "408",
     "计算机组成原理"
    ],
    "hasFigure": true
   },
   {
    "id": "408-2018-45",
    "paperQuestionNumber": 45,
    "score": 8,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "虚拟内存管理",
    "type": "analysis",
    "question": "（8分）请根据题44图给出的虚拟存储管理方式，回答下列问题：\n\n(1) 某虚拟地址对应的页目录号为6，在相应的页表中对应的页号为6，页内偏移量为8，该虚拟地址的十六进制表示是什么？\n(2) 寄存器 PDBR 用于保存当前进程的页目录起始地址，该地址是物理地址还是虚拟地址？进程切换时，PDBR 的内容是否会变化？说明理由。同一进程的线程切换时，PDBR 的内容是否会变化？说明理由。\n(3) 为了支持改进型 CLOCK 置换算法，需要在页表项中设置哪些字段？",
    "correctAnswer": "(1) 0180 6008H；(2) PDBR 中是物理地址；进程切换时 PDBR 会变，同一进程的线程切换时不变；(3) 页表项中需设置访问位（使用位）和修改位（脏位）。",
    "explanation": "题44图中虚页号 20 位被拆成 10 位页目录号和 10 位页表索引，再加 12 位页内偏移。页目录是地址转换的起点，若其地址本身还需要转换就会陷入循环，所以 PDBR 必须保存物理地址。地址空间属于进程，线程共享所属进程的地址空间。",
    "steps": [
     "(1) 页目录号 6 = 00 0000 0110B，页号 6 = 00 0000 0110B，偏移 8 = 0000 0000 1000B，拼接得 0000 0001 1000 0000 0110 0000 0000 1000B = 0180 6008H。",
     "(2) PDBR 中存放的是物理地址。每个进程有自己的地址空间和页目录，进程切换时须把 PDBR 换成新进程的页目录起始地址，PDBR 内容会变化。同一进程的线程共享地址空间和页目录，线程切换时 PDBR 不变。",
     "(3) 改进型 CLOCK 算法根据（访问位 A，修改位 M）选择淘汰页，所以页表项中需要设置访问位（引用位）和修改位（脏位）。"
    ],
    "keyPoints": [
     "二级页表",
     "PDBR",
     "进程切换",
     "改进型CLOCK"
    ],
    "difficulty": "中等",
    "tags": [
     "2018真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2018-46",
    "paperQuestionNumber": 46,
    "score": 7,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "文件系统",
    "type": "analysis",
    "question": "（7分）某文件系统采用索引节点存放文件的属性和地址信息，簇大小为4 KB。每个文件索引节点占64 B，有11个地址项，其中直接地址项8个，一级、二级和三级间接地址项各1个，每个地址项长度为4 B。请回答下列问题：\n\n(1) 该文件系统能支持的最大文件长度是多少？（给出计算表达式即可）\n(2) 文件系统用1M（$1 \\text{M}=2^{20}$）个簇存放文件索引节点，用512M个簇存放文件数据。若一个图像文件的大小为5600 B，则该文件系统最多能存放多少个这样的图像文件？\n(3) 若文件 F1 的大小为6 KB，文件 F2 的大小为40 KB，则该文件系统获取 F1 和 F2 最后一个簇的簇号需要的时间是否相同？为什么？",
    "correctAnswer": "(1) 最大文件长度 = 8×4 KB + 1K×4 KB + 1K²×4 KB + 1K³×4 KB = 32 KB + 4 MB + 4 GB + 4 TB；(2) 最多 64M 个；(3) 不同，F1 只需直接地址项，F2 需要再读一次一级索引表。",
    "explanation": "每个簇 4 KB、地址项 4 B，一个索引簇可放 $4\\text{ KB}/4\\text{ B}=1024$ 个地址项。8 个直接地址项可以覆盖文件的前 8 个簇（32 KB）。文件个数上限同时受索引节点数量和数据簇数量限制，取较小者。",
    "steps": [
     "(1) 直接：$8\\times4\\text{ KB}$；一级间接：$1024\\times4\\text{ KB}$；二级间接：$1024^2\\times4\\text{ KB}$；三级间接：$1024^3\\times4\\text{ KB}$。最大长度 $=32\\text{ KB}+4\\text{ MB}+4\\text{ GB}+4\\text{ TB}$。",
     "(2) 索引节点数：$1\\text{M}\\times4\\text{ KB}/64\\text{ B}=64\\text{M}$ 个。每个 5600 B 的文件占 2 个簇，数据区可放 $512\\text{M}/2=256\\text{M}$ 个文件。取较小者，最多存放 64M 个这样的图像文件。",
     "(3) F1 大小 6 KB，占 2 个簇，最后一个簇号在直接地址项中，读索引节点即可得到；F2 大小 40 KB，占 10 个簇，第 9、10 个簇要通过一级间接地址项，需要再读一次一级索引块（多一次磁盘访问）。所以时间不同，F2 更慢。"
    ],
    "keyPoints": [
     "索引节点",
     "多级索引",
     "最大文件长度",
     "簇"
    ],
    "difficulty": "中等",
    "tags": [
     "2018真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2018-47",
    "paperQuestionNumber": 47,
    "score": 7,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "网络层",
    "type": "analysis",
    "question": "（7分）某公司网络如题47图所示。IP 地址空间192.168.1.0/24被均分给销售部和技术部两个子网，并已分别为部分主机和路由器接口分配了 IP 地址，销售部子网的 MTU=1500 B，技术部子网的 MTU=800 B。\n\n【图】题47图：路由器接口 F0（IP 192.168.1.126，MTU=1500B）连接销售部子网，该子网已分配地址 192.168.1.1～192.168.1.20；路由器接口 F1（IP 192.168.1.254，MTU=800B）连接技术部子网，该子网已分配地址 192.168.1.129～192.168.1.208。\n\n请回答下列问题：\n(1) 销售部子网的广播地址是什么？技术部子网的子网地址是什么？若每个主机仅分配一个 IP 地址，则技术部子网还可以连接多少台主机？\n(2) 假设主机192.168.1.1向主机192.168.1.208发送一个总长度为1500 B 的 IP 分组，IP 分组的头部长度为20 B，路由器在通过接口 F1 转发该 IP 分组时进行了分片。若分片时尽可能分为最大片，则一个最大 IP 分片封装数据的字节数是多少？至少需要分为几个分片？每个分片的片偏移量是多少？",
    "correctAnswer": "(1) 销售部广播地址 192.168.1.127；技术部子网地址 192.168.1.128；技术部还可连接 45 台主机；(2) 最大分片数据 776 B，至少 2 个分片，片偏移分别为 0 和 97。",
    "explanation": "/24 均分为两个 /25：销售部 192.168.1.0/25（含 .126 接口），技术部 192.168.1.128/25（含 .254 接口）。分片时每片数据长度（最后一片除外）必须是 8 字节的整数倍，片偏移以 8 字节为单位。",
    "steps": [
     "(1) 销售部子网 192.168.1.0/25，广播地址 192.168.1.127。技术部子网地址 192.168.1.128/25，可分配地址 .129～.254 共 126 个；已分配给主机 .129～.208 共 80 个，路由器接口 .254 占 1 个，剩余 $126-80-1=45$ 个，还可连接 45 台主机。",
     "(2) F1 的 MTU 为 800 B，去掉 20 B 首部后最多 780 B 数据，取 8 的倍数为 776 B。原分组数据 1500−20=1480 B，需 $\\lceil1480/776\\rceil=2$ 片：第1片 776 B，片偏移 0；第2片 704 B，片偏移 $776/8=97$。"
    ],
    "keyPoints": [
     "子网划分",
     "广播地址",
     "IP分片",
     "片偏移"
    ],
    "difficulty": "中等",
    "tags": [
     "2018真题",
     "408",
     "计算机网络"
    ],
    "hasFigure": true
   }
  ]
 },
 {
  "id": "paper-408-2017",
  "year": 2017,
  "domain": "cs_408",
  "category": "408",
  "paperType": "real",
  "badgeLabel": "2017 全国统考",
  "title": "2017 年全国硕士研究生招生考试 · 408 计算机学科专业基础真题",
  "subtitle": "全国统考 · 代码 408 · 满分 150 分 · 180 分钟",
  "totalScore": 150,
  "durationMinutes": 180,
  "description": "2017 年408全国统考真题整卷，共 47 题，含答案与逐题解析。",
  "isRecalled": false,
  "sources": [
   "https://raw.githubusercontent.com/DzmingLi/408-official-resources/master/历年真题+参考解答/2017/2017.typ",
   "https://raw.githubusercontent.com/DzmingLi/408-official-resources/master/历年真题+参考解答/2017/2017-答案.typ",
   "https://raw.githubusercontent.com/DzmingLi/408-official-resources/master/真题订正.org",
   "https://raw.githubusercontent.com/neville-studio/408-exam-paper/main/papers-rebuild/2017.pdf",
   "https://raw.githubusercontent.com/neville-studio/408-exam-paper/main/answers/2017-answer.pdf"
  ],
  "questions": [
   {
    "id": "408-2017-01",
    "paperQuestionNumber": 1,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "时间复杂度",
    "type": "choice",
    "question": "下列函数的时间复杂度是\n```c\nint func(int n)\n{\n    int i=0, sum=0;\n    while(sum<n) sum += ++i;\n    return i;\n}\n```",
    "options": [
     "A. $O(\\log n)$",
     "B. $O(n^{1/2})$",
     "C. $O(n)$",
     "D. $O(n \\log n)$"
    ],
    "correctAnswer": "B",
    "explanation": "第 $k$ 次循环后 $sum=1+2+\\cdots+k=k(k+1)/2$。循环在 $k(k+1)/2\\ge n$ 时结束，故循环次数约为 $\\sqrt{2n}$，时间复杂度为 $O(n^{1/2})$。",
    "keyPoints": [
     "循环次数分析",
     "等差数列求和"
    ],
    "difficulty": "简单",
    "tags": [
     "2017真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2017-02",
    "paperQuestionNumber": 2,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "栈",
    "type": "choice",
    "question": "下列关于栈的叙述中，错误的是\n\nⅠ．采用非递归方式重写递归程序时必须使用栈\nⅡ．函数调用时，系统要用栈保存必要的信息\nⅢ．只要确定了入栈次序，即可确定出栈次序\nⅣ．栈是一种受限的线性表，允许在其两端进行操作",
    "options": [
     "A. 仅Ⅰ",
     "B. 仅Ⅰ、Ⅱ、Ⅲ",
     "C. 仅Ⅰ、Ⅲ、Ⅳ",
     "D. 仅Ⅱ、Ⅲ、Ⅳ"
    ],
    "correctAnswer": "C",
    "explanation": "Ⅰ错：很多递归（如尾递归、斐波那契数列）可直接改写为循环，不一定要用栈。Ⅲ错：入栈次序相同，进出栈的交替方式不同，出栈次序就不同。Ⅳ错：栈只允许在栈顶一端操作。只有Ⅱ正确，故错误的是Ⅰ、Ⅲ、Ⅳ。",
    "keyPoints": [
     "栈的应用",
     "递归与栈",
     "出栈序列"
    ],
    "difficulty": "简单",
    "tags": [
     "2017真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2017-03",
    "paperQuestionNumber": 3,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "数组与特殊矩阵",
    "type": "choice",
    "question": "适用于压缩存储稀疏矩阵的两种存储结构是",
    "options": [
     "A. 三元组表和十字链表",
     "B. 三元组表和邻接矩阵",
     "C. 十字链表和二叉链表",
     "D. 邻接矩阵和十字链表"
    ],
    "correctAnswer": "A",
    "explanation": "稀疏矩阵压缩存储只保存非零元：三元组表按（行，列，值）顺序存放非零元，十字链表用行、列两组链表连接非零元。邻接矩阵是图的存储结构且不压缩，二叉链表用于树，故选 A。",
    "keyPoints": [
     "稀疏矩阵",
     "三元组表",
     "十字链表"
    ],
    "difficulty": "简单",
    "tags": [
     "2017真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2017-04",
    "paperQuestionNumber": 4,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "二叉树遍历",
    "type": "choice",
    "question": "要使一棵非空二叉树的先序序列与中序序列相同，其所有非叶结点须满足的条件是",
    "options": [
     "A. 只有左子树",
     "B. 只有右子树",
     "C. 结点的度均为1",
     "D. 结点的度均为2"
    ],
    "correctAnswer": "B",
    "explanation": "先序为“根 左 右”，中序为“左 根 右”。要使两者相同，每个结点都不能有左子树（否则中序中左子树会排在根之前），即所有非叶结点只有右子树。",
    "keyPoints": [
     "先序遍历",
     "中序遍历"
    ],
    "difficulty": "简单",
    "tags": [
     "2017真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2017-05",
    "paperQuestionNumber": 5,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "二叉树遍历",
    "type": "choice",
    "question": "已知一棵二叉树的树形如下图所示，其后序序列为 e，a，c，b，d，g，f，树中与结点 a 同层的结点是\n\n【图】一棵 7 个结点的二叉树（结点未标字母）：根结点有左、右两个孩子；根的左孩子只有一个右孩子，该右孩子又只有一个左孩子（叶）；根的右孩子只有一个左孩子，该左孩子又只有一个右孩子（叶）。共 4 层。",
    "options": [
     "A. c",
     "B. d",
     "C. f",
     "D. g"
    ],
    "correctAnswer": "B",
    "explanation": "按图中树形写出后序访问顺序：先左子树（最深的叶 → 其父 → 根的左孩子），再右子树（最深的叶 → 其父 → 根的右孩子），最后根。与 e,a,c,b,d,g,f 对应：根左孩子的右孩子为 a，与之同处第 3 层的是根右孩子的左孩子，对应序列第 5 个元素 d。",
    "keyPoints": [
     "后序遍历",
     "树形与序列对应"
    ],
    "difficulty": "中等",
    "tags": [
     "2017真题",
     "408",
     "数据结构"
    ],
    "hasFigure": true
   },
   {
    "id": "408-2017-06",
    "paperQuestionNumber": 6,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "哈夫曼编码",
    "type": "choice",
    "question": "已知字符集 $\\{a,b,c,d,e,f,g,h\\}$，若各字符的哈夫曼编码依次是0100，10，0000，0101，001，011，11，0001，则编码序列010011001001011110101的译码结果是",
    "options": [
     "A. a c g a b f h",
     "B. a d b a g b b",
     "C. a f b e a g d",
     "D. a f e e f g d"
    ],
    "correctAnswer": "D",
    "explanation": "哈夫曼编码是前缀码，可从左到右逐段匹配：0100→a，011→f，001→e，001→e，011→f，11→g，0101→d，得到 a f e e f g d。",
    "keyPoints": [
     "前缀编码",
     "译码"
    ],
    "difficulty": "简单",
    "tags": [
     "2017真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2017-07",
    "paperQuestionNumber": 7,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "图的基本概念",
    "type": "choice",
    "question": "已知无向图 $G$ 含有16条边，其中度为4的顶点个数为3，度为3的顶点个数为4，其他顶点的度均小于3。图 $G$ 所含的顶点个数至少是",
    "options": [
     "A. 10",
     "B. 11",
     "C. 13",
     "D. 15"
    ],
    "correctAnswer": "B",
    "explanation": "各顶点度数之和等于边数的2倍，即 32。度为4和度为3的顶点共贡献 $3\\times4+4\\times3=24$，剩余 8 由度不超过2的顶点提供，要使顶点最少，令它们度均为2，需 4 个。总数至少 $3+4+4=11$。",
    "keyPoints": [
     "握手定理",
     "度与边数"
    ],
    "difficulty": "简单",
    "tags": [
     "2017真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2017-08",
    "paperQuestionNumber": 8,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "折半查找",
    "type": "choice",
    "question": "下列二叉树中，可能成为折半查找判定树（不含外部结点）的是",
    "options": [
     "A. 【图】前三层为满二叉树（7 个结点），第 4 层另有 3 个结点：第 3 层从左数第 1、2、3 个结点各有一个左孩子（共 10 个结点）",
     "B. 【图】前三层为满二叉树（7 个结点），第 4 层另有 4 个结点：第 3 层从左数第 1、2 个结点各有一个左孩子，第 3、4 个结点各有一个右孩子（共 11 个结点）",
     "C. 【图】前三层为满二叉树（7 个结点），第 4 层另有 2 个结点：第 3 层从左数第 2 个结点有一个左孩子，第 3 个结点有一个右孩子（共 9 个结点）",
     "D. 【图】前三层为满二叉树（7 个结点），第 4 层另有 3 个结点：第 3 层从左数第 1 个结点有一个左孩子，第 3、4 个结点各有一个左孩子（共 10 个结点）"
    ],
    "correctAnswer": "A",
    "explanation": "折半查找判定树中，每个结点的左右子树结点数之差不超过1，且由于每次 mid 的取整方式固定（统一向下或统一向上取整），“多出来”的结点必须始终偏向同一侧。A 中所有结点多出的元素都落在左侧，对应统一向上取整，可行；B、C、D 中都存在一处偏左、另一处偏右（或左右子树结点数差超过1）的矛盾，不可能是判定树。",
    "keyPoints": [
     "折半查找判定树",
     "取整方式一致性"
    ],
    "difficulty": "中等",
    "tags": [
     "2017真题",
     "408",
     "数据结构"
    ],
    "hasFigure": true
   },
   {
    "id": "408-2017-09",
    "paperQuestionNumber": 9,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "B树与B+树",
    "type": "choice",
    "question": "下列应用中，适合使用 $B^+$ 树的是",
    "options": [
     "A. 编译器中的词法分析",
     "B. 关系数据库系统中的索引",
     "C. 网络中的路由表快速查找",
     "D. 操作系统的磁盘空闲块管理"
    ],
    "correctAnswer": "B",
    "explanation": "B+ 树所有关键字都在叶结点且叶结点链成有序链表，适合磁盘上的大规模数据的随机与范围查找，典型应用是数据库与文件系统的索引。词法分析用有限自动机，路由查找用前缀树/硬件查表，空闲块管理用位图或链表。",
    "keyPoints": [
     "B+树应用",
     "数据库索引"
    ],
    "difficulty": "简单",
    "tags": [
     "2017真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2017-10",
    "paperQuestionNumber": 10,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "内部排序比较",
    "type": "choice",
    "question": "在内部排序时，若选择了归并排序而没有选择插入排序，则可能的理由是\n\nⅠ．归并排序的程序代码更短\nⅡ．归并排序的占用空间更少\nⅢ．归并排序的运行效率更高",
    "options": [
     "A. 仅Ⅱ",
     "B. 仅Ⅲ",
     "C. 仅Ⅰ、Ⅱ",
     "D. 仅Ⅰ、Ⅲ"
    ],
    "correctAnswer": "B",
    "explanation": "归并排序时间复杂度为 $O(n\\log n)$，优于插入排序的 $O(n^2)$；但归并排序代码更长，且需 $O(n)$ 辅助空间，而插入排序只需 $O(1)$。所以合理理由只有Ⅲ。",
    "keyPoints": [
     "归并排序",
     "插入排序",
     "复杂度"
    ],
    "difficulty": "简单",
    "tags": [
     "2017真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2017-11",
    "paperQuestionNumber": 11,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "内部排序比较",
    "type": "choice",
    "question": "下列排序方法中，若将顺序存储更换为链式存储，则算法的时间效率会降低的是\n\nⅠ．插入排序\nⅡ．选择排序\nⅢ．起泡排序\nⅣ．希尔排序\nⅤ．堆排序",
    "options": [
     "A. 仅Ⅰ、Ⅱ",
     "B. 仅Ⅱ、Ⅲ",
     "C. 仅Ⅲ、Ⅳ",
     "D. 仅Ⅳ、Ⅴ"
    ],
    "correctAnswer": "D",
    "explanation": "插入、选择、冒泡排序都只需顺序访问相邻元素，改用链表后时间复杂度仍为 $O(n^2)$。希尔排序需按增量跳跃访问元素，堆排序需按下标 $i$ 计算孩子 $2i,2i+1$，都依赖顺序存储的随机访问，改为链式存储后效率会下降。",
    "keyPoints": [
     "随机访问",
     "希尔排序",
     "堆排序"
    ],
    "difficulty": "中等",
    "tags": [
     "2017真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2017-12",
    "paperQuestionNumber": 12,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "计算机性能指标",
    "type": "choice",
    "question": "假定计算机 M1 和 M2 具有相同的指令集体系结构（ISA），主频分别为1.5 GHz和1.2 GHz。在 M1 和 M2 上运行某基准程序 P，平均 CPI 分别为2和1，则程序 P 在 M1 和 M2 上运行时间的比值是",
    "options": [
     "A. 0.4",
     "B. 0.625",
     "C. 1.6",
     "D. 2.5"
    ],
    "correctAnswer": "C",
    "explanation": "CPU 时间 = 指令数 × CPI / 主频。两机 ISA 相同，指令数相同，比值为 $(2/1.5)/(1/1.2)=1.333/0.833=1.6$。",
    "keyPoints": [
     "CPU执行时间",
     "CPI",
     "主频"
    ],
    "difficulty": "简单",
    "tags": [
     "2017真题",
     "408",
     "计算机组成原理"
    ],
    "answerNote": "原卷措辞为“运行时间的比值”；大纲汇编本改为“CPU执行时间的比值”，不影响答案。"
   },
   {
    "id": "408-2017-13",
    "paperQuestionNumber": 13,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "多模块存储器",
    "type": "choice",
    "question": "某计算机主存按字节编址，由4个 $64\\text{M} \\times 8$ 位的 DRAM 芯片采用交叉编址方式构成，并与宽度为32位的存储器总线相连，主存每次最多读写32位数据。若 double 型变量 $x$ 的主存地址为804001AH，则读取 $x$ 需要的存储周期数是",
    "options": [
     "A. 1",
     "B. 2",
     "C. 3",
     "D. 4"
    ],
    "correctAnswer": "C",
    "explanation": "4 体交叉、总线 32 位，每个存储周期可读出地址对齐的 4 个字节。804001AH 的低两位为 10，即在某个 4 字节字中的偏移 2；8 字节的 double 占据 804001AH～8040021H，跨越 8040018H、804001CH、8040020H 三个对齐字，需要 3 个存储周期。",
    "keyPoints": [
     "交叉编址",
     "边界对齐",
     "存储周期"
    ],
    "difficulty": "中等",
    "tags": [
     "2017真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2017-14",
    "paperQuestionNumber": 14,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "程序访问局部性",
    "type": "choice",
    "question": "某 C 语言程序段如下：\n```c\nfor(i=0; i<=9; i++)\n{\n    temp=1;\n    for(j=0; j<=i; j++) temp *= a[j];\n    sum += temp;\n}\n```\n下列关于数组 a 的访问局部性的描述中，正确的是",
    "options": [
     "A. 时间局部性和空间局部性皆有",
     "B. 无时间局部性，有空间局部性",
     "C. 有时间局部性，无空间局部性",
     "D. 时间局部性和空间局部性皆无"
    ],
    "correctAnswer": "A",
    "explanation": "内层循环每次都从 a[0] 访问到 a[i]，同一元素被多次重复访问，具有时间局部性；a[j] 按下标顺序访问相邻单元，具有空间局部性。",
    "keyPoints": [
     "时间局部性",
     "空间局部性"
    ],
    "difficulty": "简单",
    "tags": [
     "2017真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2017-15",
    "paperQuestionNumber": 15,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "寻址方式",
    "type": "choice",
    "question": "下列寻址方式中，最适合按下标顺序访问一维数组元素的是",
    "options": [
     "A. 相对寻址",
     "B. 寄存器寻址",
     "C. 直接寻址",
     "D. 变址寻址"
    ],
    "correctAnswer": "D",
    "explanation": "变址寻址的有效地址 = 形式地址 + 变址寄存器内容。把数组首地址作为形式地址、下标放在变址寄存器中，每次修改变址寄存器即可顺序访问数组元素，最适合此场景。",
    "keyPoints": [
     "变址寻址",
     "数组访问"
    ],
    "difficulty": "简单",
    "tags": [
     "2017真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2017-16",
    "paperQuestionNumber": 16,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "指令格式",
    "type": "choice",
    "question": "某计算机按字节编址，指令字长固定且只有两种指令格式，其中三地址指令29条，二地址指令107条，每个地址字段为6位，则指令字长至少应该是",
    "options": [
     "A. 24位",
     "B. 26位",
     "C. 28位",
     "D. 32位"
    ],
    "correctAnswer": "A",
    "explanation": "三地址指令的地址字段共 18 位，设操作码 $k$ 位。三地址指令用去 29 个编码，剩下 $2^k-29$ 个编码再扩展 6 位给二地址指令，需 $(2^k-29)\\times2^6\\ge107$，最小 $k=5$（$3\\times64=192$）。指令长至少 $5+18=23$ 位，按字节编址取字节整数倍，为 24 位。",
    "keyPoints": [
     "扩展操作码",
     "指令字长"
    ],
    "difficulty": "中等",
    "tags": [
     "2017真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2017-17",
    "paperQuestionNumber": 17,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "指令流水线",
    "type": "choice",
    "question": "下列关于超标量流水线特性的叙述中，正确的是\n\nⅠ．能缩短流水线功能段的处理时间\nⅡ．能在一个时钟周期内同时发射多条指令\nⅢ．能结合动态调度技术提高指令执行并行性",
    "options": [
     "A. 仅Ⅱ",
     "B. 仅Ⅰ、Ⅲ",
     "C. 仅Ⅱ、Ⅲ",
     "D. Ⅰ、Ⅱ和Ⅲ"
    ],
    "correctAnswer": "C",
    "explanation": "超标量是在一个时钟周期内同时发射多条指令，并常与乱序/动态调度配合提高指令级并行度；它并不缩短每个功能段本身的处理时间，故Ⅰ错，Ⅱ、Ⅲ对。",
    "keyPoints": [
     "超标量",
     "动态调度"
    ],
    "difficulty": "简单",
    "tags": [
     "2017真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2017-18",
    "paperQuestionNumber": 18,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "微程序控制器",
    "type": "choice",
    "question": "下列关于主存储器（MM）和控制存储器（CS）的叙述中，错误的是",
    "options": [
     "A. MM 在 CPU 外，CS 在 CPU 内",
     "B. MM 按地址访问，CS 按内容访问",
     "C. MM 存储指令和数据，CS 存储微指令",
     "D. MM 用 RAM 和 ROM 实现，CS 用 ROM 实现"
    ],
    "correctAnswer": "B",
    "explanation": "控制存储器 CS 位于 CPU 内部，存放微程序，通常用 ROM 实现，访问时由微地址（按地址）读取微指令，并不是按内容访问的相联存储器。故 B 错误。",
    "keyPoints": [
     "控制存储器",
     "主存储器"
    ],
    "difficulty": "简单",
    "tags": [
     "2017真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2017-19",
    "paperQuestionNumber": 19,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "数据通路",
    "type": "choice",
    "question": "下列关于指令流水线数据通路的叙述中，错误的是",
    "options": [
     "A. 包含生成控制信号的控制部件",
     "B. 包含算术逻辑运算部件（ALU）",
     "C. 包含通用寄存器组和取指部件",
     "D. 由组合逻辑电路和时序逻辑电路组合而成"
    ],
    "correctAnswer": "A",
    "explanation": "数据通路是指令执行时数据流经的部件集合，包括 ALU、通用寄存器、取指部件、流水段寄存器等，由组合逻辑与时序逻辑元件组成。产生控制信号的控制部件不属于数据通路，故 A 错误。",
    "keyPoints": [
     "数据通路",
     "控制部件"
    ],
    "difficulty": "简单",
    "tags": [
     "2017真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2017-20",
    "paperQuestionNumber": 20,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "总线",
    "type": "choice",
    "question": "下列关于多总线结构的叙述中，错误的是",
    "options": [
     "A. 靠近 CPU 的总线速度较快",
     "B. 存储器总线可支持突发传送方式",
     "C. 总线之间须通过桥接器相连",
     "D. PCI-Express×16采用并行传输方式"
    ],
    "correctAnswer": "D",
    "explanation": "多总线结构中，越靠近 CPU 的总线速度越快，存储器总线支持突发传送，不同总线之间通过桥接器连接。PCI-Express 是串行总线，×16 表示 16 条串行通道（lane），并非并行传输，故 D 错误。",
    "keyPoints": [
     "多总线结构",
     "PCIe",
     "突发传送"
    ],
    "difficulty": "简单",
    "tags": [
     "2017真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2017-21",
    "paperQuestionNumber": 21,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "I/O 方式",
    "type": "choice",
    "question": "I/O 指令实现的数据传送通常发生在",
    "options": [
     "A. I/O 设备和 I/O 端口之间",
     "B. 通用寄存器和 I/O 设备之间",
     "C. I/O 端口和 I/O 端口之间",
     "D. 通用寄存器和 I/O 端口之间"
    ],
    "correctAnswer": "D",
    "explanation": "I/O 指令（如 IN/OUT）在 CPU 的通用寄存器与 I/O 接口中的端口（数据/状态/控制寄存器）之间传送数据，端口与外设之间的传送由接口电路完成。",
    "keyPoints": [
     "I/O指令",
     "I/O端口"
    ],
    "difficulty": "简单",
    "tags": [
     "2017真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2017-22",
    "paperQuestionNumber": 22,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "中断系统",
    "type": "choice",
    "question": "下列关于多重中断系统的叙述中，错误的是",
    "options": [
     "A. 在一条指令执行结束时响应中断",
     "B. 中断处理期间 CPU 处于关中断状态",
     "C. 中断请求的产生与当前指令的执行无关",
     "D. CPU 通过采样中断请求信号检测中断请求"
    ],
    "correctAnswer": "B",
    "explanation": "多重中断允许中断嵌套，CPU 在保护现场后要开中断，以便响应更高优先级的请求，因此中断处理期间并非始终关中断，B 错误。其他三项都是中断响应的正确描述。",
    "keyPoints": [
     "多重中断",
     "开中断",
     "中断响应时机"
    ],
    "difficulty": "中等",
    "tags": [
     "2017真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2017-23",
    "paperQuestionNumber": 23,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "作业调度",
    "type": "choice",
    "question": "假设4个作业到达系统的时刻和运行时间如下表所示。\n\n| 作业 | 到达时刻 $t$ | 运行时间 |\n|---|---|---|\n| J1 | 0 | 3 |\n| J2 | 1 | 3 |\n| J3 | 1 | 2 |\n| J4 | 3 | 1 |\n\n系统在 $t=2$ 时开始作业调度。若分别采用先来先服务和短作业优先调度算法，则选中的作业分别是",
    "options": [
     "A. J2、J3",
     "B. J1、J4",
     "C. J2、J4",
     "D. J1、J3"
    ],
    "correctAnswer": "D",
    "explanation": "$t=2$ 时已到达的作业为 J1、J2、J3（J4 在 $t=3$ 才到）。FCFS 选最早到达的 J1；SJF 在已到达作业中选运行时间最短的 J3（2）。",
    "keyPoints": [
     "先来先服务",
     "短作业优先"
    ],
    "difficulty": "简单",
    "tags": [
     "2017真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2017-24",
    "paperQuestionNumber": 24,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "系统调用",
    "type": "choice",
    "question": "执行系统调用的过程包括如下主要操作：\n\n① 返回用户态\n② 执行陷入（trap）指令\n③ 传递系统调用参数\n④ 执行相应的服务程序\n\n正确的执行顺序是",
    "options": [
     "A. ②→③→①→④",
     "B. ②→④→③→①",
     "C. ③→②→④→①",
     "D. ③→④→②→①"
    ],
    "correctAnswer": "C",
    "explanation": "系统调用时先在用户态准备并传递参数，再执行 trap 指令陷入内核，由内核执行相应服务程序，最后返回用户态，顺序为③→②→④→①。",
    "keyPoints": [
     "系统调用过程",
     "陷入指令"
    ],
    "difficulty": "简单",
    "tags": [
     "2017真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2017-25",
    "paperQuestionNumber": 25,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "连续分配管理方式",
    "type": "choice",
    "question": "某计算机按字节编址，其动态分区内存管理采用最佳适应算法，每次分配和回收内存后都对空闲分区链重新排序。当前空闲分区信息如下表所示。\n\n| 分区起始地址 | 20 K | 500 K | 1000 K | 200 K |\n|---|---|---|---|---|\n| 分区大小 | 40 KB | 80 KB | 100 KB | 200 KB |\n\n回收起始地址为60 K、大小为140 KB的分区后，系统中空闲分区的数量、空闲分区链第一个分区的起始地址和大小分别是",
    "options": [
     "A. 3、20 K、380 KB",
     "B. 3、500 K、80 KB",
     "C. 4、20 K、180 KB",
     "D. 4、500 K、80 KB"
    ],
    "correctAnswer": "B",
    "explanation": "回收区 60K～200K 与前面 20K～60K（40 KB）及后面 200K～400K（200 KB）都相邻，三者合并为起始 20K、大小 380 KB 的分区。空闲区剩 3 个：80 KB、100 KB、380 KB。最佳适应按容量从小到大排序，链首为 500K、80 KB。",
    "keyPoints": [
     "最佳适应",
     "分区回收合并"
    ],
    "difficulty": "中等",
    "tags": [
     "2017真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2017-26",
    "paperQuestionNumber": 26,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "文件存储空间",
    "type": "choice",
    "question": "某文件系统的簇和磁盘扇区大小分别为1 KB和512 B。若一个文件的大小为1026 B，则系统分配给该文件的磁盘空间大小是",
    "options": [
     "A. 1026 B",
     "B. 1536 B",
     "C. 1538 B",
     "D. 2048 B"
    ],
    "correctAnswer": "D",
    "explanation": "文件系统按簇分配空间，1026 B 超过 1 个簇（1 KB），需要分配 2 个簇，即 2048 B。",
    "keyPoints": [
     "簇",
     "磁盘空间分配"
    ],
    "difficulty": "简单",
    "tags": [
     "2017真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2017-27",
    "paperQuestionNumber": 27,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "进程调度",
    "type": "choice",
    "question": "下列有关基于时间片的进程调度的叙述中，错误的是",
    "options": [
     "A. 时间片越短，进程切换的次数越多，系统开销越大",
     "B. 当前进程的时间片用完后，该进程状态由执行态变为阻塞态",
     "C. 时钟中断发生后，系统会修改当前进程在时间片内的剩余时间",
     "D. 影响时间片大小的主要因素包括响应时间、系统开销和进程数量等"
    ],
    "correctAnswer": "B",
    "explanation": "时间片用完的进程并未等待任何事件，只是被剥夺 CPU，应从执行态转为就绪态，而不是阻塞态，故 B 错误。",
    "keyPoints": [
     "时间片轮转",
     "进程状态转换"
    ],
    "difficulty": "简单",
    "tags": [
     "2017真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2017-28",
    "paperQuestionNumber": 28,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "操作系统基本概念",
    "type": "choice",
    "question": "与单道程序系统相比，多道程序系统的优点是\n\nⅠ．CPU 利用率高\nⅡ．系统开销小\nⅢ．系统吞吐量大\nⅣ．I/O 设备利用率高",
    "options": [
     "A. 仅Ⅰ、Ⅲ",
     "B. 仅Ⅰ、Ⅳ",
     "C. 仅Ⅱ、Ⅲ",
     "D. 仅Ⅰ、Ⅲ、Ⅳ"
    ],
    "correctAnswer": "D",
    "explanation": "多道程序使 CPU 与 I/O 设备并行工作，提高了 CPU 利用率、I/O 设备利用率和系统吞吐量；但需要进程切换和管理，系统开销反而增大，故Ⅱ不对。",
    "keyPoints": [
     "多道程序设计",
     "资源利用率"
    ],
    "difficulty": "简单",
    "tags": [
     "2017真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2017-29",
    "paperQuestionNumber": 29,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "磁盘",
    "type": "choice",
    "question": "下列选项中，磁盘逻辑格式化程序所做的工作是\n\nⅠ．对磁盘进行分区\nⅡ．建立文件系统的根目录\nⅢ．确定磁盘扇区校验码所占位数\nⅣ．对保存空闲磁盘块信息的数据结构进行初始化",
    "options": [
     "A. 仅Ⅱ",
     "B. 仅Ⅱ、Ⅳ",
     "C. 仅Ⅲ、Ⅳ",
     "D. 仅Ⅰ、Ⅱ、Ⅳ"
    ],
    "correctAnswer": "B",
    "explanation": "磁盘的扇区格式和校验码位数在低级（物理）格式化时确定；分区在逻辑格式化之前进行。逻辑格式化即建立文件系统：创建根目录、初始化空闲块管理结构（位图/FAT 等），故为Ⅱ、Ⅳ。",
    "keyPoints": [
     "低级格式化",
     "逻辑格式化",
     "分区"
    ],
    "difficulty": "中等",
    "tags": [
     "2017真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2017-30",
    "paperQuestionNumber": 30,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "文件保护",
    "type": "choice",
    "question": "某文件系统中，针对每个文件，用户类别分为4类：安全管理员、文件主、文件主的伙伴、其他用户；访问权限分为5种：完全控制、执行、修改、读取、写入。若文件控制块中用二进制位串表示文件权限，为表示不同类别用户对一个文件的访问权限，则描述文件权限的位数至少应为",
    "options": [
     "A. 5",
     "B. 9",
     "C. 12",
     "D. 20"
    ],
    "correctAnswer": "D",
    "explanation": "每类用户对每种权限都需要独立的一个二进制位表示“有/无”，4 类用户 × 5 种权限 = 20 位。",
    "keyPoints": [
     "访问控制",
     "权限位"
    ],
    "difficulty": "简单",
    "tags": [
     "2017真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2017-31",
    "paperQuestionNumber": 31,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "文件共享",
    "type": "choice",
    "question": "若文件 f1 的硬链接为 f2，两个进程分别打开 f1 和 f2，获得对应的文件描述符为 fd1 和 fd2，则下列叙述中，正确的是\n\nⅠ．f1 和 f2 的读写指针位置保持相同\nⅡ．f1 和 f2 共享同一个内存索引结点\nⅢ．fd1 和 fd2 分别指向各自的用户打开文件表中的一项",
    "options": [
     "A. 仅Ⅲ",
     "B. 仅Ⅱ、Ⅲ",
     "C. 仅Ⅰ、Ⅱ",
     "D. Ⅰ、Ⅱ和Ⅲ"
    ],
    "correctAnswer": "B",
    "explanation": "硬链接 f1、f2 指向同一索引结点，因此打开后共享同一内存索引结点（Ⅱ对）。两个进程各自 open，得到各自打开文件表项，读写指针各自独立（Ⅰ错），fd1 和 fd2 分别对应各自进程的用户打开文件表项（Ⅲ对）。",
    "keyPoints": [
     "硬链接",
     "索引结点",
     "打开文件表"
    ],
    "difficulty": "中等",
    "tags": [
     "2017真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2017-32",
    "paperQuestionNumber": 32,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "I/O 控制方式",
    "type": "choice",
    "question": "系统将数据从磁盘读到内存的过程包括以下操作：\n\n① DMA 控制器发出中断请求\n② 初始化 DMA 控制器并启动磁盘\n③ 从磁盘传输一块数据到内存缓冲区\n④ 执行“DMA 结束”中断服务程序\n\n正确的执行顺序是",
    "options": [
     "A. ③→①→②→④",
     "B. ②→③→①→④",
     "C. ②→①→③→④",
     "D. ①→②→④→③"
    ],
    "correctAnswer": "B",
    "explanation": "DMA 读盘过程：先由 CPU 初始化 DMA 控制器并启动磁盘，然后 DMA 控制器把一块数据传到内存缓冲区，传完后发出中断请求，CPU 执行“DMA 结束”中断服务程序，即②→③→①→④。",
    "keyPoints": [
     "DMA",
     "中断"
    ],
    "difficulty": "简单",
    "tags": [
     "2017真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2017-33",
    "paperQuestionNumber": 33,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "OSI 参考模型",
    "type": "choice",
    "question": "假设 OSI 参考模型的应用层欲发送400 B的数据（无拆分），除物理层和应用层之外，其他各层在封装 PDU 时均引入20 B的额外开销，则应用层数据传输效率约为",
    "options": [
     "A. 80%",
     "B. 83%",
     "C. 87%",
     "D. 91%"
    ],
    "correctAnswer": "A",
    "explanation": "OSI 共 7 层，除应用层与物理层外还有表示层、会话层、传输层、网络层、数据链路层共 5 层，各加 20 B，开销 100 B。传输效率为 $400/(400+100)=80\\%$。",
    "keyPoints": [
     "协议数据单元",
     "封装开销"
    ],
    "difficulty": "简单",
    "tags": [
     "2017真题",
     "408",
     "计算机网络"
    ]
   },
   {
    "id": "408-2017-34",
    "paperQuestionNumber": 34,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "物理层",
    "type": "choice",
    "question": "若信道在无噪声情况下的极限数据传输速率不小于信噪比为30 dB条件下的极限数据传输速率，则信号状态数至少是",
    "options": [
     "A. 4",
     "B. 8",
     "C. 16",
     "D. 32"
    ],
    "correctAnswer": "D",
    "explanation": "30 dB 对应 $S/N=1000$，香农极限 $C=W\\log_2(1+1000)\\approx 9.97W$。无噪声时奈氏极限为 $2W\\log_2 V$，要求 $2W\\log_2 V\\ge 9.97W$，即 $\\log_2 V\\ge 4.98$，$V$ 至少为 32。",
    "keyPoints": [
     "奈奎斯特定理",
     "香农定理",
     "信噪比"
    ],
    "difficulty": "中等",
    "tags": [
     "2017真题",
     "408",
     "计算机网络"
    ]
   },
   {
    "id": "408-2017-35",
    "paperQuestionNumber": 35,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "无线局域网",
    "type": "choice",
    "question": "在下图所示的网络中，若主机 H 发送一个封装访问 Internet 的 IP 分组的 IEEE 802.11 数据帧 F，则帧 F 的地址1、地址2和地址3分别是\n\n【图】笔记本主机 H（MAC 地址 00-12-34-56-78-9a）以无线方式向接入点 AP（MAC 地址 00-12-34-56-78-9b）发送帧 F；AP 通过有线链路连接路由器 R，R 在该链路上接口的 MAC 地址为 00-12-34-56-78-9c；R 再连接 Internet。",
    "options": [
     "A. 00-12-34-56-78-9a，00-12-34-56-78-9b，00-12-34-56-78-9c",
     "B. 00-12-34-56-78-9b，00-12-34-56-78-9a，00-12-34-56-78-9c",
     "C. 00-12-34-56-78-9b，00-12-34-56-78-9c，00-12-34-56-78-9a",
     "D. 00-12-34-56-78-9a，00-12-34-56-78-9c，00-12-34-56-78-9b"
    ],
    "correctAnswer": "B",
    "explanation": "主机经 AP 发往有线网络时，帧的 To DS=1、From DS=0：地址1为接收方 AP（BSSID）00-12-34-56-78-9b，地址2为发送方 H 的 00-12-34-56-78-9a，地址3为最终目的 MAC，即默认网关 R 的接口 00-12-34-56-78-9c。",
    "keyPoints": [
     "802.11帧地址",
     "To DS"
    ],
    "difficulty": "中等",
    "tags": [
     "2017真题",
     "408",
     "计算机网络"
    ],
    "hasFigure": true
   },
   {
    "id": "408-2017-36",
    "paperQuestionNumber": 36,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "IPv4 地址",
    "type": "choice",
    "question": "下列 IP 地址中，只能作为 IP 分组的源 IP 地址但不能作为目的 IP 地址的是",
    "options": [
     "A. 0.0.0.0",
     "B. 127.0.0.1",
     "C. 200.10.10.3",
     "D. 255.255.255.255"
    ],
    "correctAnswer": "A",
    "explanation": "0.0.0.0 表示“本网络上的本主机”，主机尚未获得地址（如 DHCP 发现阶段）时用作源地址，不能作目的地址。127.0.0.1 与普通单播地址可作源和目的，255.255.255.255 只能作目的地址。",
    "keyPoints": [
     "特殊IP地址"
    ],
    "difficulty": "简单",
    "tags": [
     "2017真题",
     "408",
     "计算机网络"
    ]
   },
   {
    "id": "408-2017-37",
    "paperQuestionNumber": 37,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "路由协议",
    "type": "choice",
    "question": "直接封装 RIP、OSPF、BGP 报文的协议分别是",
    "options": [
     "A. TCP、UDP、IP",
     "B. TCP、IP、UDP",
     "C. UDP、TCP、IP",
     "D. UDP、IP、TCP"
    ],
    "correctAnswer": "D",
    "explanation": "RIP 报文用 UDP（端口 520）传送；OSPF 直接封装在 IP 数据报中（协议号 89）；BGP 使用 TCP（端口 179）连接。",
    "keyPoints": [
     "RIP",
     "OSPF",
     "BGP"
    ],
    "difficulty": "简单",
    "tags": [
     "2017真题",
     "408",
     "计算机网络"
    ]
   },
   {
    "id": "408-2017-38",
    "paperQuestionNumber": 38,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "子网划分",
    "type": "choice",
    "question": "若将网络21.3.0.0/16划分为128个规模相同的子网，则每个子网可分配的最大 IP 地址个数是",
    "options": [
     "A. 254",
     "B. 256",
     "C. 510",
     "D. 512"
    ],
    "correctAnswer": "C",
    "explanation": "128 = $2^7$，子网前缀变为 /23，主机号 9 位，每个子网可分配地址数为 $2^9-2=510$。",
    "keyPoints": [
     "子网划分",
     "可分配地址数"
    ],
    "difficulty": "简单",
    "tags": [
     "2017真题",
     "408",
     "计算机网络"
    ]
   },
   {
    "id": "408-2017-39",
    "paperQuestionNumber": 39,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "TCP 拥塞控制",
    "type": "choice",
    "question": "若甲向乙发起一个 TCP 连接，最大段长 MSS=1 KB，RTT=5 ms，乙开辟的接收缓存为64 KB，则甲从连接建立成功至发送窗口达到32 KB，需经过的时间至少是",
    "options": [
     "A. 25 ms",
     "B. 30 ms",
     "C. 160 ms",
     "D. 165 ms"
    ],
    "correctAnswer": "A",
    "explanation": "连接建立后拥塞窗口从 1 个 MSS 开始慢开始，每个 RTT 翻倍：1→2→4→8→16→32 KB，经历 5 个 RTT。接收窗口 64 KB 不构成限制，所需时间至少为 $5\\times5=25$ ms。",
    "keyPoints": [
     "慢开始",
     "发送窗口"
    ],
    "difficulty": "中等",
    "tags": [
     "2017真题",
     "408",
     "计算机网络"
    ]
   },
   {
    "id": "408-2017-40",
    "paperQuestionNumber": 40,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "应用层协议",
    "type": "choice",
    "question": "下列关于 FTP 协议的叙述中，错误的是",
    "options": [
     "A. 数据连接在每次数据传输完毕后就关闭",
     "B. 控制连接在整个会话期间保持打开状态",
     "C. 服务器与客户端的 TCP 20端口建立数据连接",
     "D. 客户端与服务器的 TCP 21端口建立控制连接"
    ],
    "correctAnswer": "C",
    "explanation": "FTP 的控制连接由客户端连接服务器 21 端口，整个会话保持；主动模式下的数据连接由服务器从自己的 20 端口连向客户端的某个临时端口，每次传输完即关闭。C 说成“客户端的 TCP 20 端口”是错误的。",
    "keyPoints": [
     "FTP",
     "控制连接",
     "数据连接"
    ],
    "difficulty": "简单",
    "tags": [
     "2017真题",
     "408",
     "计算机网络"
    ]
   },
   {
    "id": "408-2017-41",
    "paperQuestionNumber": 41,
    "score": 15,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "二叉树遍历",
    "type": "analysis",
    "question": "（15分）请设计一个算法，将给定的表达式树（二叉树）转换为等价的中缀表达式（通过括号反映操作符的计算次序）并输出。例如，当下列两棵表达式树作为算法的输入时：\n\n【图】左树：根为 `*`，左孩子为 `+`（其左、右孩子为 a、b），右孩子为 `*`（其左孩子为 c，右孩子为 `-`，该 `-` 只有右孩子 d）。右树：根为 `+`，左孩子为 `*`（其左、右孩子为 a、b），右孩子为 `-`（该 `-` 只有右孩子，为另一个 `-`，其左、右孩子为 c、d）。\n\n输出的等价中缀表达式分别为 `(a+b)*(c*(-d))` 和 `(a*b)+(-(c-d))`。\n\n二叉树结点定义如下：\n```c\ntypedef struct node\n{\n    char data[10];       // 存储操作数或操作符\n    struct node *left, *right;\n} BTree;\n```\n要求：\n(1) 给出算法的基本设计思想。\n(2) 根据设计思想，采用 C 或 C++语言描述算法，关键之处给出注释。",
    "correctAnswer": "基于中序遍历输出：叶结点直接输出操作数；分支结点若不是根，则在其子表达式两侧加括号。时间复杂度 O(n)，空间复杂度 O(h)。",
    "explanation": "表达式树的中序序列就是去掉括号的中缀表达式，只需在合适位置补括号。每个分支结点对应一个子表达式，它的计算要先于父结点，所以除了整棵树的根（最外层表达式）以外，每个分支结点的子表达式都应用一对括号括起来；叶结点是操作数，不需要括号。用一个深度参数区分根与非根即可。",
    "steps": [
     "基本思想：对表达式树做中序遍历。遇到叶结点直接输出操作数；遇到分支结点，若它不是根结点（深度 > 1），先输出“(”，再递归输出左子树、输出运算符、递归输出右子树，最后输出“)”；根结点不加括号。",
     "对于只有右子树的单目运算符（如负号），左子树为空，递归直接返回，输出效果为“(-d)”，正好符合要求。",
     "算法实现：\n```c\nvoid toInfix(BTree *t, int depth)\n{\n    if (t == NULL) return;\n    if (t->left == NULL && t->right == NULL) {  // 叶结点：操作数\n        printf(\"%s\", t->data);\n        return;\n    }\n    if (depth > 1) printf(\"(\");      // 非根的子表达式需要括号\n    toInfix(t->left, depth + 1);      // 左子表达式\n    printf(\"%s\", t->data);           // 运算符\n    toInfix(t->right, depth + 1);     // 右子表达式\n    if (depth > 1) printf(\")\");\n}\n\nvoid BTreeToExp(BTree *root)\n{\n    toInfix(root, 1);                 // 根的深度为 1\n}\n```",
     "复杂度：每个结点访问一次，时间复杂度 $O(n)$；递归栈深度为树高 $h$，空间复杂度 $O(h)$。"
    ],
    "keyPoints": [
     "中序遍历",
     "表达式树",
     "递归",
     "括号层次"
    ],
    "difficulty": "中等",
    "tags": [
     "2017真题",
     "408",
     "数据结构"
    ],
    "hasFigure": true
   },
   {
    "id": "408-2017-42",
    "paperQuestionNumber": 42,
    "score": 8,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "最小生成树",
    "type": "analysis",
    "question": "（8分）使用 Prim（普里姆）算法求带权连通图的最小（代价）生成树（MST）。请回答下列问题。\n(1) 对下列图 $G$，从顶点 A 开始求 $G$ 的 MST，依次给出按算法选出的边。\n(2) 图 $G$ 的 MST 是唯一的吗？\n(3) 对任意的带权连通图，满足什么条件时，其 MST 是唯一的？\n\n【图】无向带权图 $G$，顶点 A、B、C、D、E，边及权值：(A,B)=6，(A,E)=5，(A,D)=4，(B,C)=4，(C,D)=6，(D,E)=4，(C,E)=5。",
    "correctAnswer": "(1) 依次选出 (A,D)、(D,E)、(C,E)、(B,C)；(2) 唯一；(3) 当带权连通图中任意环上的边权互不相同时（例如所有边权都不相等），MST 唯一。",
    "explanation": "Prim 算法每次从“已选顶点集”到“未选顶点集”的所有边中挑权值最小的一条。从 A 出发，候选边逐步更新，权值为 4 的三条边与一条权为 5 的边被依次选中，总代价 17。验证唯一性：所有可替换的边（AE=5、AB=6、CD=6）加入后形成的环中都存在严格更小的树边，因此不存在等代价的另一棵生成树。",
    "steps": [
     "从 A 开始：与 A 相关的边 AB=6、AE=5、AD=4，选最小的 (A,D)=4。",
     "已选 {A,D}：候选 AB=6、AE=5、DC=6、DE=4，选 (D,E)=4。",
     "已选 {A,D,E}：候选 AB=6、DC=6、EC=5，选 (C,E)=5。",
     "已选 {A,C,D,E}：候选 AB=6、CB=4，选 (B,C)=4。MST 总权值 4+4+5+4=17。",
     "唯一性：非树边 AE=5 构成环 A-D-E-A，环上其余边权 4 均小于 5；AB=6 构成环 A-D-E-C-B-A，环上树边最大为 5<6；CD=6 构成环 C-D-E-C，树边 4、5 均小于 6。因此每条非树边都严格大于其环上所有树边，MST 唯一。",
     "一般结论：若图中每个环上各边权值均互不相同（充分条件之一是所有边权互不相等），则 MST 唯一。"
    ],
    "keyPoints": [
     "Prim算法",
     "最小生成树唯一性"
    ],
    "difficulty": "简单",
    "tags": [
     "2017真题",
     "408",
     "数据结构"
    ],
    "hasFigure": true
   },
   {
    "id": "408-2017-43",
    "paperQuestionNumber": 43,
    "score": 13,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "数据的表示和运算",
    "type": "analysis",
    "question": "（13分）已知 $f(n)=\\sum_{i=0}^{n} 2^i=2^{n+1}-1=\\underbrace{11\\cdots1}_{n+1\\text{位}}\\text{B}$，计算 $f(n)$ 的 C 语言函数 f1 如下：\n```c\n1  int f1(unsigned n)\n2  {    int sum=1, power=1;\n3       for(unsigned i=0; i<=n-1; i++)\n4       {    power *= 2;\n5            sum += power;\n6       }\n7       return sum;\n8  }\n```\n将 f1 中的 int 都改为 float，可得到计算 $f(n)$ 的另一个函数 f2。假设 unsigned 和 int 型数据都占32位，float 采用 IEEE 754 单精度标准。请回答下列问题。\n(1) 当 $n=0$ 时，f1 会出现死循环，为什么？若将 f1 中的变量 $i$ 和 $n$ 都定义为 int 型，则 f1 是否还会出现死循环？为什么？\n(2) f1(23)和 f2(23)的返回值是否相等？机器数各是什么（用十六进制表示）？\n(3) f1(24)和 f2(24)的返回值分别为33554431和33554432.0，为什么不相等？\n(4) $f(31)=2^{32}-1$，而 f1(31)的返回值却为−1，为什么？若使 f1($n$)的返回值与 $f(n)$ 相等，则最大的 $n$ 是多少？\n(5) f2(127)的机器数为7F80 0000H，对应的值是什么？若使 f2($n$)的结果不溢出，则最大的 $n$ 是多少？若使 f2($n$)的结果精确（无舍入），则最大的 $n$ 是多少？",
    "correctAnswer": "(1) n−1 按无符号数为 2^32−1，i<=n−1 恒真，死循环；改为 int 后 n−1=−1，不会死循环。(2) 相等；f1(23)=00FF FFFFH，f2(23)=4B7F FFFFH。(3) f(24) 有 25 位有效 1，float 只有 24 位有效位，舍入后变大 1。(4) 32 个 1 按 int 解释为 −1；最大 n=30。(5) +∞；不溢出最大 n=126；精确的最大 n=23。",
    "explanation": "本题核心是同一机器数在不同类型下的解释：unsigned 比较中 0−1 变成最大值；int 只有 31 位数值位；float 只有 24 位有效数字（含隐藏位），阶码最大为 254。逐问按“位数是否够用”来判断即可。",
    "steps": [
     "(1) i、n 为 unsigned，n=0 时 n−1 的机器数为 FFFF FFFFH，按无符号数是 $2^{32}-1$，任何 unsigned 的 i 都满足 i<=n−1，循环永不结束。若 i、n 改为 int，n−1=−1，按带符号比较 0<=−1 不成立，循环不执行，不会死循环。",
     "(2) $f(23)=2^{24}-1$，即 24 个 1。f1(23) 的机器数为 0000 0000 1111…1（24 个 1）= 00FF FFFFH。float 有 24 位有效位，可精确表示：$1.\\underbrace{1\\cdots1}_{23}\\times2^{23}$，阶码 127+23=150=1001 0110B，尾数 23 个 1，机器数为 0 10010110 111…1 = 4B7F FFFFH。两者值相等。",
     "(3) $f(24)=2^{25}-1$ 有 25 位 1，超过 float 的 24 位有效位，需要舍入，就近舍入后进位得到 $2^{25}=33554432.0$，比精确值大 1。",
     "(4) $f(31)=2^{32}-1$ 需要 32 位 1，int 中最高位是符号位，32 个 1 的补码表示 −1。int 最大值为 $2^{31}-1=f(30)$，故使 f1(n)=f(n) 的最大 n 为 30。",
     "(5) 7F80 0000H 的阶码全 1、尾数全 0，表示 $+\\infty$。$f(126)=2^{127}-1$ 舍入后为 $2^{127}$，阶码 127+127=254，仍是最大正常阶码，不溢出；$f(127)=2^{128}-1$ 舍入为 $2^{128}$ 溢出为 ∞，故不溢出的最大 n=126。结果精确要求有效位不超过 24 位，最大 n=23。"
    ],
    "keyPoints": [
     "无符号数比较",
     "整数溢出",
     "IEEE 754",
     "舍入",
     "无穷大"
    ],
    "difficulty": "困难",
    "tags": [
     "2017真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2017-44",
    "paperQuestionNumber": 44,
    "score": 10,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "指令系统",
    "type": "analysis",
    "question": "（10分）在按字节编址的计算机 M 上，题43中 f1 的部分源程序（阴影部分）与对应的机器级代码（包括指令的虚拟地址）如下：\n\n| 行号 | 虚拟地址 | 机器指令 | 汇编指令 |\n|---|---|---|---|\n| | | | **源程序：`int f1(unsigned n)`** |\n| 1 | 00401020 | 55 | `push ebp` |\n| | …… | …… | …… |\n| | | | **源程序：`for(unsigned i=0; i<=n-1; i++)`** |\n| | …… | …… | …… |\n| 20 | 0040105E | 39 4D F4 | `cmp dword ptr [ebp-0Ch], ecx` |\n| | …… | …… | …… |\n| | | | **源程序：`{    power *= 2;`** |\n| | …… | …… | …… |\n| 23 | 00401066 | D1 E2 | `shl edx, 1` |\n| | …… | …… | …… |\n| | | | **源程序：`return sum;`** |\n| | …… | …… | …… |\n| 35 | 0040107F | C3 | `ret` |\n\n其中，机器级代码行包括行号、虚拟地址、机器指令和汇编指令。请回答下列问题。\n(1) 计算机 M 是 RISC 还是 CISC？为什么？\n(2) f1 的机器指令代码共占多少字节？要求给出计算过程。\n(3) 第20条指令 cmp 通过 $i$ 减 $n-1$ 实现对 $i$ 和 $n-1$ 的比较。执行 f1(0)过程中，当 $i=0$ 时，cmp 指令执行后，进/借位标志 CF 的内容是什么？要求给出计算过程。\n(4) 第23条指令 shl 通过左移操作实现了 power*2运算，在 f2 中能否也用 shl 指令实现 power*2？为什么？",
    "correctAnswer": "(1) CISC，指令长度不固定（1、2、3 字节等）；(2) 0040107FH−00401020H+1=60H=96 字节；(3) CF=1；(4) 不能，float 的机器数含阶码和隐藏位，整体左移不等于乘 2。",
    "explanation": "RISC 指令一般定长，而表中指令有 1 字节（55、C3）、2 字节（D1 E2）、3 字节（39 4D F4）等，说明是变长指令的 CISC。代码长度用首末指令地址差加末指令长度计算。减法 cmp 在补码加法器中按“被减数 + 减数取反 + 1”完成，借位 CF 为加法器进位的取反。",
    "steps": [
     "(1) 机器指令长度为 1、2、3 字节不等，属于变长指令，M 是 CISC。",
     "(2) 首条指令 push ebp 地址 0040 1020H，最后一条指令 ret 地址 0040 107FH 且长 1 字节，代码长度 = 0040 107FH − 0040 1020H + 1 = 60H = 96 字节。",
     "(3) f1(0) 中 n−1 = FFFF FFFFH，i = 0000 0000H。cmp 计算 i−(n−1)：0000 0000H + (FFFF FFFFH 取反 = 0000 0000H) + 1 = 0000 0001H，加法器最高位进位 C=0。减法时借位标志 CF = C ⊕ 1 = 1，说明作为无符号数 0 < FFFF FFFFH。",
     "(4) 不能。shl 将整个 32 位机器数左移，对整数等于乘 2；而 float 由符号、阶码、尾数构成，乘 2 应使阶码加 1，整体左移会把尾数最高位移进阶码、符号位丢失，结果完全错误。"
    ],
    "keyPoints": [
     "CISC与RISC",
     "指令长度",
     "CF标志",
     "移位与浮点数"
    ],
    "difficulty": "中等",
    "tags": [
     "2017真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2017-45",
    "paperQuestionNumber": 45,
    "score": 7,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "虚拟内存管理",
    "type": "analysis",
    "question": "（7分）假定题44给出的计算机 M 采用二级分页虚拟存储管理方式，虚拟地址格式如下：\n\n| 页目录号（10位） | 页表索引（10位） | 页内偏移量（12位） |\n|---|---|---|\n\n请针对题43的函数 f1 和题44中的机器指令代码，回答下列问题。\n(1) 函数 f1 的机器指令代码占多少页？\n(2) 取第1条指令（push ebp）时，若在进行地址转换的过程中需要访问内存中的页目录和页表，则会分别访问它们各自的第几个表项（编号从0开始）？\n(3) M 的 I/O 采用中断控制方式。若进程 P 在调用 f1 之前通过 scanf()获取 $n$ 的值，则在执行 scanf()的过程中，进程 P 的状态会如何变化？CPU 是否会进入内核态？",
    "correctAnswer": "(1) 1 页；(2) 页目录第 1 项、页表第 1 项；(3) 运行→阻塞（等待输入）→就绪（输入完成被唤醒）→运行；会进入内核态。",
    "explanation": "虚拟地址高 20 位为页号（10 位页目录号 + 10 位页表索引），低 12 位为页内偏移。f1 代码地址 0040 1020H～0040 107FH 的高 20 位相同，所以在同一页。scanf 需要等待键盘输入，通过系统调用进入内核，进程在等待期间被阻塞，由 I/O 中断处理程序唤醒。",
    "steps": [
     "(1) 0040 1020H 与 0040 107FH 的高 20 位都是 00401H，属于同一虚拟页，f1 代码只占 1 页。",
     "(2) 0040 1020H = 0000 0000 01 | 00 0000 0001 | 0000 0010 0000B：页目录号 = 0000000001B = 1，页表索引 = 0000000001B = 1，因此访问页目录第 1 个表项和对应页表的第 1 个表项。",
     "(3) 执行 scanf() 时进程 P 通过系统调用请求输入，因数据未就绪由运行态变为阻塞态；输入完成后中断处理程序将其唤醒，变为就绪态；再被调度后变为运行态。系统调用和中断处理都在内核态执行，CPU 会从用户态进入内核态。"
    ],
    "keyPoints": [
     "二级页表",
     "地址划分",
     "进程状态",
     "内核态"
    ],
    "difficulty": "中等",
    "tags": [
     "2017真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2017-46",
    "paperQuestionNumber": 46,
    "score": 8,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "进程同步与互斥",
    "type": "analysis",
    "question": "（8分）某进程中有3个并发执行的线程 thread1、thread2 和 thread3，其伪代码如下所示。\n\n```c\n//复数的结构类型定义\ntypedef struct\n{\n    float a;\n    float b;\n} cnum;\ncnum x, y, z; // 全局变量\n\n//计算两个复数之和\ncnum add(cnum p, cnum q)\n{\n    cnum s;\n    s.a=p.a+q.a;\n    s.b=p.b+q.b;\n    return s;\n}\n```\n\n```\nthread1\n{\n    cnum w;\n    w=add(x,y);\n    ……\n}\n\nthread2\n{\n    cnum w;\n    w=add(y,z);\n    ……\n}\n\nthread3\n{\n    cnum w;\n    w.a=1;\n    w.b=1;\n    z=add(z,w);\n    y=add(y,w);\n    ……\n}\n```\n请添加必要的信号量和 P、V（或 wait()、signal()）操作，要求确保线程互斥访问临界资源，并且最大程度地并发执行。",
    "correctAnswer": "设 mutex_y1=1（thread1 与 thread3 互斥访问 y）、mutex_y2=1（thread2 与 thread3 互斥访问 y）、mutex_z=1（thread2 与 thread3 互斥访问 z）；thread1、thread2 只读 y，彼此可并发。",
    "explanation": "共享变量为 x、y、z。x 只被读，不需保护；y 被 thread1、thread2 读、被 thread3 写；z 被 thread2 读、被 thread3 写。只读线程之间不冲突，所以不应让 thread1 与 thread2 共用同一把 y 锁，而是分别与 thread3 设置互斥信号量，从而在保证互斥的前提下让 thread1 与 thread2 并发。",
    "steps": [
     "信号量：`semaphore mutex_y1 = 1; // thread1 与 thread3 对 y 互斥`，`semaphore mutex_y2 = 1; // thread2 与 thread3 对 y 互斥`，`semaphore mutex_z = 1; // thread2 与 thread3 对 z 互斥`。",
     "代码：\n```c\nthread1 {\n    cnum w;\n    wait(mutex_y1);\n    w = add(x, y);\n    signal(mutex_y1);\n    ……\n}\nthread2 {\n    cnum w;\n    wait(mutex_y2);\n    wait(mutex_z);\n    w = add(y, z);\n    signal(mutex_z);\n    signal(mutex_y2);\n    ……\n}\nthread3 {\n    cnum w;\n    w.a = 1; w.b = 1;\n    wait(mutex_z);\n    z = add(z, w);\n    signal(mutex_z);\n    wait(mutex_y1);\n    wait(mutex_y2);\n    y = add(y, w);\n    signal(mutex_y1);\n    signal(mutex_y2);\n    ……\n}\n```",
     "说明：thread3 写 y 时同时持有 mutex_y1 和 mutex_y2，排斥两个读线程；thread1 与 thread2 使用不同信号量，可同时读 y。thread2 与 thread3 申请 mutex_y2、mutex_z 的次序不构成环路等待（thread3 不会同时持有两者），不会死锁。"
    ],
    "keyPoints": [
     "信号量",
     "互斥",
     "读读并发",
     "最大并发"
    ],
    "difficulty": "中等",
    "tags": [
     "2017真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2017-47",
    "paperQuestionNumber": 47,
    "score": 9,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "数据链路层",
    "type": "analysis",
    "question": "（9分）甲乙双方均采用后退 N 帧协议（GBN）进行持续的双向数据传输，且双方始终采用捎带确认，帧长均为1000 B。Sx,y 和 Rx,y 分别表示甲方和乙方发送的数据帧，其中：$x$ 是发送序号；$y$ 是确认序号（表示希望接收对方的下一帧序号）；数据帧的发送序号和确认序号字段均为3比特。信道传输速率为100 Mbps，RTT=0.96 ms。下图给出了甲方发送数据帧和接收数据帧的两种场景，其中 $t_0$ 为初始时刻，此时甲方的发送和确认序号均为0，$t_1$ 时刻甲方有足够多的数据待发送。\n\n【图】（a）甲方时间轴自 $t_0$ 起依次：发出 S0,0、S1,0、S2,0、S3,0；收到 R0,1；发出 S4,1；收到 R1,3；收到 R3,3；随后为 $t_1$ 时刻，从 $t_1$ 起甲方继续发送的帧以“?”表示（中间省略若干帧）。\n（b）甲方时间轴自 $t_0$ 起依次：发出 S0,0、S1,0、S2,0；收到 R0,1；收到 R1,2；发出 S3,2、S4,2；收到 R2,2；之后 $t_1$ 时刻 S2,0 超时，从 $t_1$ 起甲方发送的帧以“?”表示（中间省略若干帧）。\n\n请回答下列问题。\n(1) 对于图（a），$t_0$ 时刻到 $t_1$ 时刻期间，甲方可以断定乙方已正确接收的数据帧数是多少？正确接收的是哪几个帧（请用 Sx,y 形式给出）？\n(2) 对于图（a），从 $t_1$ 时刻起，甲方在不出现超时且未收到乙方新的数据帧之前，最多还可以发送多少个数据帧？其中第一个帧和最后一个帧分别是哪个（请用 Sx,y 形式给出）？\n(3) 对于图（b），从 $t_1$ 时刻起，甲方在不出现新的超时且未收到乙方新的数据帧之前，需要重发多少个数据帧？重发的第一个帧是哪个（请用 Sx,y 形式给出）？\n(4) 甲方可以达到的最大信道利用率是多少？",
    "correctAnswer": "(1) 3 个：S0,0、S1,0、S2,0；(2) 最多 5 个，第一个 S5,2，最后一个 S1,2；(3) 重发 3 个，第一个为 S2,3；(4) 最大信道利用率 50%。",
    "explanation": "3 位序号，GBN 发送窗口最大为 $2^3-1=7$。确认号 y 表示期望对方下一帧序号，即累计确认 y 之前的所有帧。甲方填写的确认号取决于自己按序正确收到的乙方帧：GBN 接收方只接收按序到达的帧。",
    "steps": [
     "(1) 图(a)中甲方收到乙方帧的最大确认号为 3（R1,3、R3,3），表示乙方已按序正确收到 S0～S2，即 S0,0、S1,0、S2,0 共 3 帧。",
     "(2) 甲方已发送 S3、S4 尚未确认，窗口为 7，还可发送 7−2=5 帧，序号为 5、6、7、0、1。甲方已按序收到 R0、R1，R3 为失序帧被丢弃，因此期望乙方下一帧序号为 2，确认号为 2。第一个帧为 S5,2，最后一个帧为 S1,2。",
     "(3) 图(b)中乙方确认到 2（已收 S0、S1），S2 超时，GBN 需重发 S2、S3、S4 共 3 帧。甲方已按序收到 R0、R1、R2，确认号为 3，重发的第一个帧为 S2,3。",
     "(4) 发送一帧时间 $8000\\text{ bit}/100\\text{ Mbps}=0.08$ ms。窗口 7 帧连续发送用时 0.56 ms；最坏情况下第一帧的确认要等对方一个数据帧捎带，周期为 $0.08+0.96+0.08=1.12$ ms。最大信道利用率为 $0.56/1.12=50\\%$。"
    ],
    "keyPoints": [
     "后退N帧协议",
     "捎带确认",
     "发送窗口",
     "信道利用率"
    ],
    "difficulty": "困难",
    "tags": [
     "2017真题",
     "408",
     "计算机网络"
    ],
    "hasFigure": true
   }
  ]
 },
 {
  "id": "paper-408-2016",
  "year": 2016,
  "domain": "cs_408",
  "category": "408",
  "paperType": "real",
  "badgeLabel": "2016 全国统考",
  "title": "2016 年全国硕士研究生招生考试 · 408 计算机学科专业基础真题",
  "subtitle": "全国统考 · 代码 408 · 满分 150 分 · 180 分钟",
  "totalScore": 150,
  "durationMinutes": 180,
  "description": "2016 年408全国统考真题整卷，共 47 题，含答案与逐题解析。",
  "isRecalled": false,
  "sources": [
   "https://raw.githubusercontent.com/DzmingLi/408-official-resources/master/历年真题+参考解答/2016/2016.typ",
   "https://raw.githubusercontent.com/DzmingLi/408-official-resources/master/历年真题+参考解答/2016/2016-答案.typ",
   "https://raw.githubusercontent.com/neville-studio/408-exam-paper/main/papers-rebuild/2016.pdf",
   "https://raw.githubusercontent.com/neville-studio/408-exam-paper/main/answers/2016-answer.pdf"
  ],
  "questions": [
   {
    "id": "408-2016-01",
    "paperQuestionNumber": 1,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "线性表-链表",
    "type": "choice",
    "question": "已知表头元素为 c 的单链表在内存中的存储状态如下表所示。\n\n| 地址 | 元素 | 链接地址 |\n|---|---|---|\n| 1000H | a | 1010H |\n| 1004H | b | 100CH |\n| 1008H | c | 1000H |\n| 100CH | d | NULL |\n| 1010H | e | 1004H |\n| 1014H |  |  |\n\n现将 f 存放于1014H处并插入到单链表中，若 f 在逻辑上位于 a 和 e 之间，则 a，e，f 的“链接地址”依次是",
    "options": [
     "A. 1010H,1014H,1004H",
     "B. 1010H,1004H,1014H",
     "C. 1014H,1010H,1004H",
     "D. 1014H,1004H,1010H"
    ],
    "correctAnswer": "D",
    "explanation": "按链接地址可得链表为 c(1008H)→a(1000H)→e(1010H)→b(1004H)→d(100CH)。把 f(1014H) 插在 a、e 之间：a 的链接改为 f 的地址 1014H，f 的链接指向 e 即 1010H，e 的链接不变仍为 1004H。依次为 1014H、1004H、1010H。",
    "keyPoints": [
     "单链表插入",
     "静态存储状态"
    ],
    "difficulty": "简单",
    "tags": [
     "2016真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2016-02",
    "paperQuestionNumber": 2,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "线性表-双向链表",
    "type": "choice",
    "question": "已知一个带有表头结点的双向循环链表 $L$，结点结构为 `[prev | data | next]`，其中，prev 和 next 分别是指向其直接前驱和直接后继结点的指针。现要删除指针 $p$ 所指的结点，正确的语句序列是",
    "options": [
     "A. `p->next->prev=p->prev; p->prev->next=p->prev; free(p);`",
     "B. `p->next->prev=p->next; p->prev->next=p->next; free(p);`",
     "C. `p->next->prev=p->next; p->prev->next=p->prev; free(p);`",
     "D. `p->next->prev=p->prev; p->prev->next=p->next; free(p);`"
    ],
    "correctAnswer": "D",
    "explanation": "删除 p 时要让 p 的后继的 prev 指向 p 的前驱：`p->next->prev=p->prev`；让 p 的前驱的 next 指向 p 的后继：`p->prev->next=p->next`；最后释放 p。D 正确。",
    "keyPoints": [
     "双向循环链表",
     "结点删除"
    ],
    "difficulty": "简单",
    "tags": [
     "2016真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2016-03",
    "paperQuestionNumber": 3,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "栈与队列-队列的应用",
    "type": "choice",
    "question": "设有如下图所示的火车车轨，入口到出口之间有 $n$ 条轨道，列车的行进方向均为从左至右，列车可驶入任意一条轨道。现有编号为1～9的9列列车，驶入的次序依次是8，4，2，5，3，9，1，6，7。若期望驶出的次序依次为1～9，则 $n$ 至少是\n\n【图】火车车轨示意：入口与出口之间并列有 n 条轨道（图中画出上、中、下三条，其间以省略号表示还有若干条），列车从左边入口驶入任一条轨道，再从右边出口驶出。入口处列车自右向左排成 8,4,2,5,3,9,1,6,7（8 最先驶入），出口处期望自右向左为 1,2,…,9（1 最先驶出）。",
    "options": [
     "A. 2",
     "B. 3",
     "C. 4",
     "D. 5"
    ],
    "correctAnswer": "C",
    "explanation": "每条轨道相当于一个队列，先进先出，所以同一轨道上的列车必须按编号递增驶入。贪心地把每列车放到“末尾编号小于它且最大”的轨道上：8→①；4→②；2→③；5 接在 4 后；3 接在 2 后；9 接在 8 后；1 只能开第④条；6、7 接在 5 后。至少需要 4 条（序列中最长递减子序列 8,4,2,1 长度为 4，这是下界）。",
    "keyPoints": [
     "多队列调度",
     "递减子序列"
    ],
    "difficulty": "中等",
    "tags": [
     "2016真题",
     "408",
     "数据结构"
    ],
    "hasFigure": true
   },
   {
    "id": "408-2016-04",
    "paperQuestionNumber": 4,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "数组-特殊矩阵压缩存储",
    "type": "choice",
    "question": "有一个100阶的三对角矩阵 $M$，其元素 $m_{i,j}$（$1 \\le i \\le 100, 1 \\le j \\le 100$）按行优先次序压缩存入下标从0开始的一维数组 $N$ 中。元素 $m_{30,30}$ 在 $N$ 中的下标是",
    "options": [
     "A. 86",
     "B. 87",
     "C. 88",
     "D. 89"
    ],
    "correctAnswer": "B",
    "explanation": "三对角矩阵按行存储，第 1 行 2 个元素，其余每行（末行除外）3 个。$m_{i,j}$ 之前有 $3(i-1)-1$ 个元素，在本行中是第 $j-i+2$ 个，下标为 $3(i-1)-1+(j-i+1)=2i+j-3$。代入 $i=j=30$ 得 87。",
    "keyPoints": [
     "三对角矩阵",
     "压缩存储下标"
    ],
    "difficulty": "中等",
    "tags": [
     "2016真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2016-05",
    "paperQuestionNumber": 5,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "树与森林",
    "type": "choice",
    "question": "若森林 $F$ 有15条边、25个结点，则 $F$ 包含树的个数是",
    "options": [
     "A. 8",
     "B. 9",
     "C. 10",
     "D. 11"
    ],
    "correctAnswer": "C",
    "explanation": "一棵有 $n_i$ 个结点的树有 $n_i-1$ 条边，森林中每棵树都少一条边，所以树的个数 = 结点数 − 边数 = 25 − 15 = 10。",
    "keyPoints": [
     "森林结点数与边数"
    ],
    "difficulty": "简单",
    "tags": [
     "2016真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2016-06",
    "paperQuestionNumber": 6,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "图-深度优先遍历",
    "type": "choice",
    "question": "下列选项中，不是下图深度优先搜索序列的是\n\n【图】有向图，顶点 V1～V5，弧为：V1→V2、V1→V3、V1→V5、V3→V2、V2→V5、V5→V4、V4→V3。",
    "options": [
     "A. $V_1,V_5,V_4,V_3,V_2$",
     "B. $V_1,V_3,V_2,V_5,V_4$",
     "C. $V_1,V_2,V_5,V_4,V_3$",
     "D. $V_1,V_2,V_3,V_4,V_5$"
    ],
    "correctAnswer": "D",
    "explanation": "V2 的唯一出边是 V2→V5。D 中访问 V1、V2 后接着访问 V3，但 V2 到 V3 没有弧，按 DFS 应先访问 V5，所以 D 不是 DFS 序列。A（V1→V5→V4→V3→V2）、B、C 都能沿弧依次深入并正确回溯。",
    "keyPoints": [
     "DFS序列判定",
     "有向图"
    ],
    "difficulty": "简单",
    "tags": [
     "2016真题",
     "408",
     "数据结构"
    ],
    "hasFigure": true
   },
   {
    "id": "408-2016-07",
    "paperQuestionNumber": 7,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "图-拓扑排序",
    "type": "choice",
    "question": "若将 $n$ 个顶点 $e$ 条弧的有向图采用邻接表存储，则拓扑排序算法的时间复杂度是",
    "options": [
     "A. $O(n)$",
     "B. $O(n+e)$",
     "C. $O(n^2)$",
     "D. $O(n \\times e)$"
    ],
    "correctAnswer": "B",
    "explanation": "用邻接表实现拓扑排序时，每个顶点入栈（队）、出栈各一次，每条弧在删除时被检查一次（修改入度），总时间为 $O(n+e)$。",
    "keyPoints": [
     "拓扑排序复杂度",
     "邻接表"
    ],
    "difficulty": "简单",
    "tags": [
     "2016真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2016-08",
    "paperQuestionNumber": 8,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "图-最短路径",
    "type": "choice",
    "question": "使用迪杰斯特拉（Dijkstra）算法求下图中从顶点1到其他各顶点的最短路径，依次得到的各最短路径的目标顶点是\n\n【图】带权有向图，顶点 1～6，弧及权值：1→2（5）、1→5（4）、2→3（2）、2→4（9）、3→5（6）、4→1（2）、5→2（6）、5→4（7）、5→6（5）、6→3（2）。",
    "options": [
     "A. 5,2,3,4,6",
     "B. 5,2,3,6,4",
     "C. 5,2,4,3,6",
     "D. 5,2,6,3,4"
    ],
    "correctAnswer": "B",
    "explanation": "初始 dist(2)=5、dist(5)=4。选 5（4）：dist(4)=11，dist(6)=9，dist(2) 不变。选 2（5）：dist(3)=7，dist(4) 仍为 11。选 3（7），再选 6（9），最后选 4（11）。依次得到 5,2,3,6,4。",
    "keyPoints": [
     "Dijkstra算法"
    ],
    "difficulty": "中等",
    "tags": [
     "2016真题",
     "408",
     "数据结构"
    ],
    "hasFigure": true
   },
   {
    "id": "408-2016-09",
    "paperQuestionNumber": 9,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "查找-分块/跳跃查找",
    "type": "choice",
    "question": "在有 $n$（$n > 1000$）个元素的升序数组 A 中查找关键字 $x$，查找算法的伪代码如下所示。\n\n```text\nk = 0;\nwhile(k<n 且 A[k]<x) k=k+3;\nif(k<n 且 A[k]==x) 查找成功;\nelse if(k-1<n 且 A[k-1]==x) 查找成功;\n     else if(k-2<n 且 A[k-2]==x) 查找成功;\n          else 查找失败;\n```\n\n本算法与折半查找算法相比，有可能具有更少比较次数的情形是",
    "options": [
     "A. 当 $x$ 不在数组中",
     "B. 当 $x$ 接近数组开始处",
     "C. 当 $x$ 接近数组结尾处",
     "D. 当 $x$ 位于数组中间位置"
    ],
    "correctAnswer": "B",
    "explanation": "该算法每次跳 3 个元素顺序前进，比较次数与 x 所在位置成正比；折半查找对 n>1000 个元素约需 10 次比较。x 接近数组开头时，跳跃查找只需几次比较，可能比折半查找更少；在中间、结尾或不存在时都要比较约 n/3 次，远多于折半查找。",
    "keyPoints": [
     "查找比较次数",
     "折半查找"
    ],
    "difficulty": "中等",
    "tags": [
     "2016真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2016-10",
    "paperQuestionNumber": 10,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "B树与B+树",
    "type": "choice",
    "question": "$B^+$树不同于B树的特点之一是",
    "options": [
     "A. 能支持顺序查找",
     "B. 结点中含有关键字",
     "C. 根结点至少有两个分支",
     "D. 所有叶结点都在同一层上"
    ],
    "correctAnswer": "A",
    "explanation": "B+ 树的所有关键字都出现在叶结点中，且叶结点按关键字大小链接成链表，可以从最小关键字开始顺序查找；B 树没有这一链表，不支持高效的顺序查找。B、C、D 是两者共有的特点。",
    "keyPoints": [
     "B+树特点"
    ],
    "difficulty": "简单",
    "tags": [
     "2016真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2016-11",
    "paperQuestionNumber": 11,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "排序-外部排序",
    "type": "choice",
    "question": "对10 TB的数据文件进行排序，应使用的方法是",
    "options": [
     "A. 希尔排序",
     "B. 堆排序",
     "C. 快速排序",
     "D. 归并排序"
    ],
    "correctAnswer": "D",
    "explanation": "10 TB 的数据无法一次装入内存，只能采用外部排序：先把数据分段读入内存排序得到若干归并段，再进行多路归并。外部排序的基本方法是归并排序，希尔、堆、快速排序都是内部排序。",
    "keyPoints": [
     "外部排序",
     "归并排序"
    ],
    "difficulty": "简单",
    "tags": [
     "2016真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2016-12",
    "paperQuestionNumber": 12,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "计算机系统概述-程序转换",
    "type": "choice",
    "question": "将高级语言源程序转换为机器级目标代码文件的程序是",
    "options": [
     "A. 汇编程序",
     "B. 链接程序",
     "C. 编译程序",
     "D. 解释程序"
    ],
    "correctAnswer": "C",
    "explanation": "把高级语言源程序翻译成机器级目标代码（目标文件）的是编译程序（广义的编译过程包括编译、汇编）。汇编程序只处理汇编语言，链接程序把多个目标文件合成可执行文件，解释程序逐句解释执行而不生成目标代码。",
    "keyPoints": [
     "编译程序",
     "汇编程序"
    ],
    "difficulty": "简单",
    "tags": [
     "2016真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2016-13",
    "paperQuestionNumber": 13,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "数据表示-整数类型转换",
    "type": "choice",
    "question": "有如下C语言程序段：\n\n```c\nshort si=-32767;\nunsigned short usi=si;\n```\n\n执行上述两条语句后，usi 的值为",
    "options": [
     "A. -32767",
     "B. 32767",
     "C. 32768",
     "D. 32769"
    ],
    "correctAnswer": "D",
    "explanation": "short 为 16 位，−32767 的补码为 1000 0000 0000 0001B（8001H）。赋给 unsigned short 时位模式不变，按无符号数解释为 $2^{15}+1=32769$。",
    "keyPoints": [
     "有符号数与无符号数转换",
     "补码"
    ],
    "difficulty": "简单",
    "tags": [
     "2016真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2016-14",
    "paperQuestionNumber": 14,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "数据存储-大小端",
    "type": "choice",
    "question": "某计算机字长为32位，按字节编址，采用小端（Little Endian）方式存放数据。假定有一个 double 型变量，其机器数表示为1122 3344 5566 7788H，存放在0000 8040H开始的连续存储单元中，则存储单元0000 8046H中存放的是",
    "options": [
     "A. 22H",
     "B. 33H",
     "C. 66H",
     "D. 77H"
    ],
    "correctAnswer": "A",
    "explanation": "小端方式把最低有效字节存放在最低地址。1122 3344 5566 7788H 从 0000 8040H 起依次存放 88H、77H、66H、55H、44H、33H、22H、11H，所以 0000 8046H 中是 22H。",
    "keyPoints": [
     "小端方式",
     "字节编址"
    ],
    "difficulty": "简单",
    "tags": [
     "2016真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2016-15",
    "paperQuestionNumber": 15,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "Cache-命中率",
    "type": "choice",
    "question": "有如下C语言程序段：\n\n```c\nfor(k=0;k<1000;k++)\n    a[k]=a[k]+32;\n```\n\n若数组 a 及变量 k 均为 int 型，int 型数据占4 B，数据 Cache 采用直接映射方式、数据区大小为1 KB、块大小为16 B，该程序段执行前 Cache 为空，则该程序段执行过程中访问数组 a 的 Cache 缺失率约为",
    "options": [
     "A. 1.25%",
     "B. 2.5%",
     "C. 12.5%",
     "D. 25%"
    ],
    "correctAnswer": "C",
    "explanation": "每块 16B 含 4 个 int 元素。每个 a[k] 先读后写共 2 次访问，一块对应 8 次访问；只有读该块第一个元素时缺失，之后读写都命中（写时块已在 Cache 中）。缺失率 $=1/8=12.5\\%$。",
    "keyPoints": [
     "Cache缺失率",
     "空间局部性"
    ],
    "difficulty": "中等",
    "tags": [
     "2016真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2016-16",
    "paperQuestionNumber": 16,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "存储器-主存扩展",
    "type": "choice",
    "question": "某存储器容量为64 KB，按字节编址，地址4000H～5FFFH为ROM区，其余为RAM区。若采用 $8 \\text{K} \\times 4$ 位的SRAM芯片进行设计，则需要该芯片的数量是",
    "options": [
     "A. 7",
     "B. 8",
     "C. 14",
     "D. 16"
    ],
    "correctAnswer": "C",
    "explanation": "4000H～5FFFH 共 8KB 为 ROM，用 ROM 芯片实现，不用题中 SRAM；RAM 区为 $64-8=56$KB。每片 SRAM 为 8K×4 位，需 $\\frac{56\\text{K}\\times8}{8\\text{K}\\times4}=14$ 片。",
    "keyPoints": [
     "芯片数量计算",
     "字位扩展"
    ],
    "difficulty": "简单",
    "tags": [
     "2016真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2016-17",
    "paperQuestionNumber": 17,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "指令系统-寻址方式",
    "type": "choice",
    "question": "某指令格式如下所示。\n\n| OP | M | I | D |\n|---|---|---|---|\n\n其中 M 为寻址方式，I 为变址寄存器编号，D 为形式地址。若采用先变址后间址的寻址方式，则操作数的有效地址是",
    "options": [
     "A. I+D",
     "B. (I)+D",
     "C. ((I)+D)",
     "D. ((I))+D"
    ],
    "correctAnswer": "C",
    "explanation": "先变址：$(I)+D$ 得到一个地址；后间址：以该地址访问主存取出的内容才是有效地址，即 $EA=((I)+D)$。",
    "keyPoints": [
     "变址寻址",
     "间接寻址"
    ],
    "difficulty": "简单",
    "tags": [
     "2016真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2016-18",
    "paperQuestionNumber": 18,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "CPU-寄存器位数",
    "type": "choice",
    "question": "某计算机主存空间为4 GB，字长为32位，按字节编址，采用32位定长指令字格式。若指令按字边界对齐存放，则程序计数器（PC）和指令寄存器（IR）的位数至少分别是",
    "options": [
     "A. 30,30",
     "B. 30,32",
     "C. 32,30",
     "D. 32,32"
    ],
    "correctAnswer": "B",
    "explanation": "4GB 按字节编址需 32 位地址；指令按 4 字节边界对齐，指令地址最低两位恒为 0，PC 只需 30 位。IR 要存放整条 32 位指令，需 32 位。",
    "keyPoints": [
     "PC位数",
     "IR位数",
     "按字边界对齐"
    ],
    "difficulty": "中等",
    "tags": [
     "2016真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2016-19",
    "paperQuestionNumber": 19,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "指令流水线-数据冒险",
    "type": "choice",
    "question": "在无转发机制的五段基本流水线（取指、译码/读寄存器、运算、访存、写回寄存器）中，下列指令序列存在数据冒险的指令对是\n\n```text\nI1: add R1, R2, R3 ; (R2)+(R3)→R1\nI2: add R5, R2, R4 ; (R2)+(R4)→R5\nI3: add R4, R5, R3 ; (R5)+(R3)→R4\nI4: add R5, R2, R6 ; (R2)+(R6)→R5\n```",
    "options": [
     "A. I1和I2",
     "B. I2和I3",
     "C. I2和I4",
     "D. I3和I4"
    ],
    "correctAnswer": "B",
    "explanation": "I2 把结果写入 R5，紧接着 I3 要读 R5，无转发时 I3 在 I2 写回前就读寄存器，构成写后读（RAW）数据冒险。I1 与 I2、I2 与 I4（只是都写 R5）、I3 与 I4 之间在五段按序流水线中都不会引起数据冒险。",
    "keyPoints": [
     "RAW相关",
     "数据冒险"
    ],
    "difficulty": "简单",
    "tags": [
     "2016真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2016-20",
    "paperQuestionNumber": 20,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "CPU-单周期处理器",
    "type": "choice",
    "question": "单周期处理器中所有指令的指令周期为一个时钟周期。下列关于单周期处理器的叙述中，**错误**的是",
    "options": [
     "A. 可以采用单总线结构数据通路",
     "B. 处理器时钟频率较低",
     "C. 在指令执行过程中控制信号不变",
     "D. 每条指令的CPI为1"
    ],
    "correctAnswer": "A",
    "explanation": "单周期处理器要在一个时钟周期内完成取指、读寄存器、运算、访存、写回等全部操作，多个数据要同时传送，不能用一次只能传一个数据的单总线数据通路，A 错误。其时钟周期由最慢的指令决定，频率较低；一个周期内控制信号保持不变；CPI 为 1。",
    "keyPoints": [
     "单周期处理器",
     "数据通路"
    ],
    "difficulty": "中等",
    "tags": [
     "2016真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2016-21",
    "paperQuestionNumber": 21,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "总线",
    "type": "choice",
    "question": "下列关于总线设计的叙述中，**错误**的是",
    "options": [
     "A. 并行总线传输比串行总线传输速度快",
     "B. 采用信号线复用技术可减少信号线数量",
     "C. 采用突发传输方式可提高总线数据传输率",
     "D. 采用分离事务通信方式可提高总线利用率"
    ],
    "correctAnswer": "A",
    "explanation": "并行总线虽然一次传多位，但线间串扰和时钟偏移限制了其时钟频率，高频下串行总线（如 PCIe、SATA）反而更快，所以 A 的说法不成立。信号线复用减少线数、突发传输提高传输率、分离事务提高总线利用率都正确。",
    "keyPoints": [
     "并行总线",
     "串行总线"
    ],
    "difficulty": "简单",
    "tags": [
     "2016真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2016-22",
    "paperQuestionNumber": 22,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "中断与异常",
    "type": "choice",
    "question": "异常是指令执行过程中在处理器内部发生的特殊事件，中断是来自处理器外部的请求事件。下列关于中断或异常情况的叙述中，**错误**的是",
    "options": [
     "A. “访存时缺页”属于中断",
     "B. “整数除以0”属于异常",
     "C. “DMA传送结束”属于中断",
     "D. “存储保护错”属于异常"
    ],
    "correctAnswer": "A",
    "explanation": "缺页是在执行访存指令时由 CPU 内部（MMU）检测到的，属于异常（故障），A 错误。整数除以 0、存储保护错也是异常；DMA 传送结束是来自外部设备的请求，属于中断。",
    "keyPoints": [
     "异常",
     "中断",
     "缺页"
    ],
    "difficulty": "简单",
    "tags": [
     "2016真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2016-23",
    "paperQuestionNumber": 23,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "操作系统概述-批处理系统",
    "type": "choice",
    "question": "下列关于批处理系统的叙述中，正确的是\n\nⅠ. 批处理系统允许多个用户与计算机直接交互\n\nⅡ. 批处理系统分为单道批处理系统和多道批处理系统\n\nⅢ. 中断技术使得多道批处理系统的I/O设备可与CPU并行工作",
    "options": [
     "A. 仅Ⅱ、Ⅲ",
     "B. 仅Ⅱ",
     "C. 仅Ⅰ、Ⅱ",
     "D. 仅Ⅰ、Ⅲ"
    ],
    "correctAnswer": "A",
    "explanation": "批处理系统中用户不能直接与计算机交互，允许交互的是分时系统（Ⅰ错）。批处理系统分为单道和多道（Ⅱ对）；中断和通道技术使得 CPU 与 I/O 设备能够并行工作（Ⅲ对）。",
    "keyPoints": [
     "批处理系统",
     "多道程序"
    ],
    "difficulty": "简单",
    "tags": [
     "2016真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2016-24",
    "paperQuestionNumber": 24,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "进程调度-并发执行时间",
    "type": "choice",
    "question": "某单CPU系统中有输入和输出设备各1台，现有3个并发执行的作业，每个作业的输入、计算和输出时间均分别为2 ms、3 ms和4 ms，且都按输入、计算和输出的顺序执行，则执行完3个作业需要的时间最少是",
    "options": [
     "A. 15 ms",
     "B. 17 ms",
     "C. 22 ms",
     "D. 27 ms"
    ],
    "correctAnswer": "B",
    "explanation": "输入设备、CPU、输出设备各只有 1 台，按流水方式安排：输入 J1 0～2、J2 2～4、J3 4～6；计算 J1 2～5、J2 5～8、J3 8～11；输出 J1 5～9、J2 9～13、J3 13～17。输出成为瓶颈，最少需要 17 ms。",
    "keyPoints": [
     "作业并发",
     "甘特图"
    ],
    "difficulty": "中等",
    "tags": [
     "2016真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2016-25",
    "paperQuestionNumber": 25,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "死锁",
    "type": "choice",
    "question": "系统中有3个不同的临界资源R1、R2和R3，被4个进程p1、p2、p3及p4共享。各进程对资源的需求为：p1申请R1和R2，p2申请R2和R3，p3申请R1和R3，p4申请R2。若系统出现死锁，则处于死锁状态的进程数至少是",
    "options": [
     "A. 1",
     "B. 2",
     "C. 3",
     "D. 4"
    ],
    "correctAnswer": "C",
    "explanation": "p4 只申请 R2 一个资源，不会参与循环等待。死锁需要形成环：p1 占 R1 等 R2、p2 占 R2 等 R3、p3 占 R3 等 R1，构成一个环，任何两个进程之间都无法单独成环。所以出现死锁时至少有 3 个进程处于死锁状态。",
    "keyPoints": [
     "循环等待",
     "死锁进程数"
    ],
    "difficulty": "中等",
    "tags": [
     "2016真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2016-26",
    "paperQuestionNumber": 26,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "虚拟内存-改进型CLOCK",
    "type": "choice",
    "question": "某系统采用改进型CLOCK置换算法，页表项中字段A为访问位，M为修改位。A=0表示页最近没有被访问，A=1表示页最近被访问过。M=0表示页没有被修改过，M=1表示页被修改过。按（A，M）所有可能的取值，将页分为四类：（0，0）、（1，0）、（0，1）和（1，1），则该算法淘汰页的次序为",
    "options": [
     "A. (0,0),(0,1),(1,0),(1,1)",
     "B. (0,0),(1,0),(0,1),(1,1)",
     "C. (0,0),(0,1),(1,1),(1,0)",
     "D. (0,0),(1,1),(0,1),(1,0)"
    ],
    "correctAnswer": "A",
    "explanation": "改进型 CLOCK 优先淘汰既未被访问又未被修改的页 (0,0)；其次是未被访问但已修改的页 (0,1)（淘汰需写回）；再次是最近访问过但未修改的 (1,0)，最后是 (1,1)。",
    "keyPoints": [
     "改进型CLOCK算法",
     "访问位与修改位"
    ],
    "difficulty": "简单",
    "tags": [
     "2016真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2016-27",
    "paperQuestionNumber": 27,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "进程同步-硬件实现方法",
    "type": "choice",
    "question": "使用TSL（Test and Set Lock）指令实现进程互斥的伪代码如下所示。\n\n```text\ndo {\n    ……\n    while(TSL(&lock));\n    critical section;\n    lock=FALSE;\n    ……\n} while(TRUE);\n```\n\n下列与该实现机制相关的叙述中，正确的是",
    "options": [
     "A. 退出临界区的进程负责唤醒阻塞态进程",
     "B. 等待进入临界区的进程不会主动放弃CPU",
     "C. 上述伪代码满足“让权等待”的同步准则",
     "D. `while(TSL(&lock))`语句应在关中断状态下执行"
    ],
    "correctAnswer": "B",
    "explanation": "TSL 实现的是忙等待：等待进入临界区的进程一直在 while 循环中测试 lock，不会阻塞，也不会主动放弃 CPU（B 对），因此不满足“让权等待”（C 错），也就不存在“唤醒阻塞进程”（A 错）。TSL 本身是原子指令，不需要关中断（D 错）。",
    "keyPoints": [
     "TSL指令",
     "忙等待",
     "让权等待"
    ],
    "difficulty": "中等",
    "tags": [
     "2016真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2016-28",
    "paperQuestionNumber": 28,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "内存管理-分段",
    "type": "choice",
    "question": "某进程的段表内容如下所示。\n\n| 段号 | 段长 | 内存起始地址 | 权限 | 状态 |\n|---|---|---|---|---|\n| 0 | 100 | 6000 | 只读 | 在内存 |\n| 1 | 200 | — | 读写 | 不在内存 |\n| 2 | 300 | 4000 | 读写 | 在内存 |\n\n当访问段号为2、段内地址为400的逻辑地址时，进行地址转换的结果是",
    "options": [
     "A. 段缺失异常",
     "B. 得到内存地址4400",
     "C. 越权异常",
     "D. 越界异常"
    ],
    "correctAnswer": "D",
    "explanation": "段号 2 在内存，段长 300，段内地址 400 ≥ 300，超出段长，地址转换时先检查越界，产生越界异常。",
    "keyPoints": [
     "段表",
     "越界检查"
    ],
    "difficulty": "简单",
    "tags": [
     "2016真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2016-29",
    "paperQuestionNumber": 29,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "虚拟内存-工作集",
    "type": "choice",
    "question": "某进程访问页面的序列如下所示。\n\n页面访问序列（自左向右为时间先后）：\n\n…，1，3，4，5，6，0，3，2，3，2，↑t，0，4，0，3，2，9，2，1，…\n\n（箭头 t 指在“…，3，2，3，2”中最后一个 2 与其后的 0 之间。）\n\n若工作集的窗口大小为6，则在 $t$ 时刻的工作集为",
    "options": [
     "A. $\\{6,0,3,2\\}$",
     "B. $\\{2,3,0,4\\}$",
     "C. $\\{0,4,3,2,9\\}$",
     "D. $\\{4,5,6,0,3,2\\}$"
    ],
    "correctAnswer": "A",
    "explanation": "工作集是 t 时刻之前窗口内（最近 6 次）访问过的页面集合。t 之前最近 6 次访问为 6,0,3,2,3,2，去重后工作集为 {6,0,3,2}。",
    "keyPoints": [
     "工作集",
     "窗口大小"
    ],
    "difficulty": "简单",
    "tags": [
     "2016真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2016-30",
    "paperQuestionNumber": 30,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "进程同步-临界资源",
    "type": "choice",
    "question": "进程P1和P2均包含并发执行的线程，部分伪代码描述如下所示。\n\n```text\n//进程 P1\nint x=0;\nThread1()\n{   int a;\n    a=1; x+=1;\n}\nThread2()\n{   int a;\n    a=2; x+=2;\n}\n```\n\n```text\n//进程 P2\nint x=0;\nThread3()\n{   int a;\n    a=x; x+=3;\n}\nThread4()\n{   int b;\n    b=x; x+=4;\n}\n```\n\n下列选项中，需要互斥执行的操作是",
    "options": [
     "A. `a=1`与`a=2`",
     "B. `a=x`与`b=x`",
     "C. `x+=1`与`x+=2`",
     "D. `x+=1`与`x+=3`"
    ],
    "correctAnswer": "C",
    "explanation": "同一进程内的线程共享该进程的全局变量，不同进程的变量互相独立。x+=1 与 x+=2 操作的都是进程 P1 的全局变量 x，需互斥；a 是各线程的局部变量；P1 与 P2 中的 x 是两个不同的变量；a=x 与 b=x 都只读，不必互斥。",
    "keyPoints": [
     "临界区",
     "线程共享变量"
    ],
    "difficulty": "简单",
    "tags": [
     "2016真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2016-31",
    "paperQuestionNumber": 31,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "I/O管理-SPOOLing",
    "type": "choice",
    "question": "下列关于SPOOLing技术的叙述中，**错误**的是",
    "options": [
     "A. 需要外存的支持",
     "B. 需要多道程序设计技术的支持",
     "C. 可以让多个作业共享一台独占设备",
     "D. 由用户作业控制设备与输入/输出井之间的数据传送"
    ],
    "correctAnswer": "D",
    "explanation": "SPOOLing 用磁盘上的输入井、输出井模拟脱机输入输出，需要外存和多道程序设计技术的支持，能把独占设备改造成可共享的虚拟设备。设备与输入/输出井之间的数据传送由系统的预输入、缓输出进程控制，而不是由用户作业控制，D 错误。",
    "keyPoints": [
     "SPOOLing",
     "虚拟设备"
    ],
    "difficulty": "简单",
    "tags": [
     "2016真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2016-32",
    "paperQuestionNumber": 32,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "进程同步-管程",
    "type": "choice",
    "question": "下列关于管程的叙述中，**错误**的是",
    "options": [
     "A. 管程只能用于实现进程的互斥",
     "B. 管程是由编程语言支持的进程同步机制",
     "C. 任何时候只能有一个进程在管程中执行",
     "D. 管程中定义的变量只能被管程内的过程访问"
    ],
    "correctAnswer": "A",
    "explanation": "管程把共享变量及对它的操作封装起来，任一时刻只允许一个进程在管程内执行，从而实现互斥；同时管程中的条件变量和 wait/signal 操作还能实现进程同步。所以“只能用于互斥”是错误的。",
    "keyPoints": [
     "管程"
    ],
    "difficulty": "简单",
    "tags": [
     "2016真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2016-33",
    "paperQuestionNumber": 33,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "体系结构-网络设备层次",
    "type": "choice",
    "question": "【图】题33～41图（题33～41均依据此图回答）：路由器 R1 一侧连接 Internet，Internet 中有 Web 服务器 S（IP 地址 130.18.10.1）；R1 与 R2、R1 与 R3、R2 与 R3 之间分别通过点对点链路相连，R1–R2 链路上 R1 一侧标注 201.1.3.9。R2 标注为 NAT，其接口为：L0（连 R1）、E0（连网络 201.1.1.0/24）、L1（连 R3，R2–R3 链路靠近 R3 一侧标注 201.1.3.1）、E1（连交换机 Switch，IP 地址 192.168.3.254）。网络 201.1.1.0/24 中有 DNS 服务器（201.1.1.1）；R3 连接网络 201.1.2.0/25。Switch 连接主机 H1（192.168.3.2）、H2（192.168.3.3）和集线器 Hub；Hub 连接主机 H3（192.168.3.251）和 H4（192.168.3.252）。图注：R1～R3 为路由器；Switch 为 100Base-T 交换机；Hub 为 100Base-T 集线器；主机 H1～H4 的默认域名服务器均配置为 201.1.1.1。\n\n在OSI参考模型中，R1、Switch、Hub实现的最高功能层分别是",
    "options": [
     "A. 2,2,1",
     "B. 2,2,2",
     "C. 3,2,1",
     "D. 3,2,2"
    ],
    "correctAnswer": "C",
    "explanation": "路由器工作在网络层（第 3 层），交换机工作在数据链路层（第 2 层），集线器只在物理层再生、转发比特流（第 1 层）。",
    "keyPoints": [
     "路由器",
     "交换机",
     "集线器"
    ],
    "difficulty": "简单",
    "tags": [
     "2016真题",
     "408",
     "计算机网络"
    ],
    "hasFigure": true
   },
   {
    "id": "408-2016-34",
    "paperQuestionNumber": 34,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "物理层-香农定理",
    "type": "choice",
    "question": "（本题依据题33～41图回答）\n\n【图】题33～41图（题33～41均依据此图回答）：路由器 R1 一侧连接 Internet，Internet 中有 Web 服务器 S（IP 地址 130.18.10.1）；R1 与 R2、R1 与 R3、R2 与 R3 之间分别通过点对点链路相连，R1–R2 链路上 R1 一侧标注 201.1.3.9。R2 标注为 NAT，其接口为：L0（连 R1）、E0（连网络 201.1.1.0/24）、L1（连 R3，R2–R3 链路靠近 R3 一侧标注 201.1.3.1）、E1（连交换机 Switch，IP 地址 192.168.3.254）。网络 201.1.1.0/24 中有 DNS 服务器（201.1.1.1）；R3 连接网络 201.1.2.0/25。Switch 连接主机 H1（192.168.3.2）、H2（192.168.3.3）和集线器 Hub；Hub 连接主机 H3（192.168.3.251）和 H4（192.168.3.252）。图注：R1～R3 为路由器；Switch 为 100Base-T 交换机；Hub 为 100Base-T 集线器；主机 H1～H4 的默认域名服务器均配置为 201.1.1.1。\n\n若连接R2和R3链路的频率带宽为8 kHz，信噪比为30 dB，该链路实际数据传输速率约为理论最大数据传输速率的50%，则该链路的实际数据传输速率约是",
    "options": [
     "A. 8 kbps",
     "B. 20 kbps",
     "C. 40 kbps",
     "D. 80 kbps"
    ],
    "correctAnswer": "C",
    "explanation": "30 dB 对应 $S/N=10^{3}=1000$。理论最大速率 $C=8\\text{kHz}\\times\\log_2(1+1000)\\approx8\\times10=80$ kbps，实际约为一半，即 40 kbps。",
    "keyPoints": [
     "香农定理",
     "信噪比dB换算"
    ],
    "difficulty": "简单",
    "tags": [
     "2016真题",
     "408",
     "计算机网络"
    ],
    "hasFigure": true
   },
   {
    "id": "408-2016-35",
    "paperQuestionNumber": 35,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "数据链路层-交换机与集线器",
    "type": "choice",
    "question": "（本题依据题33～41图回答）\n\n【图】题33～41图（题33～41均依据此图回答）：路由器 R1 一侧连接 Internet，Internet 中有 Web 服务器 S（IP 地址 130.18.10.1）；R1 与 R2、R1 与 R3、R2 与 R3 之间分别通过点对点链路相连，R1–R2 链路上 R1 一侧标注 201.1.3.9。R2 标注为 NAT，其接口为：L0（连 R1）、E0（连网络 201.1.1.0/24）、L1（连 R3，R2–R3 链路靠近 R3 一侧标注 201.1.3.1）、E1（连交换机 Switch，IP 地址 192.168.3.254）。网络 201.1.1.0/24 中有 DNS 服务器（201.1.1.1）；R3 连接网络 201.1.2.0/25。Switch 连接主机 H1（192.168.3.2）、H2（192.168.3.3）和集线器 Hub；Hub 连接主机 H3（192.168.3.251）和 H4（192.168.3.252）。图注：R1～R3 为路由器；Switch 为 100Base-T 交换机；Hub 为 100Base-T 集线器；主机 H1～H4 的默认域名服务器均配置为 201.1.1.1。\n\n若主机H2向主机H4发送1个数据帧，主机H4向主机H2立即发送一个确认帧，则除H4外，从物理层上能够收到该确认帧的主机还有",
    "options": [
     "A. 仅H2",
     "B. 仅H3",
     "C. 仅H1、H2",
     "D. 仅H2、H3"
    ],
    "correctAnswer": "D",
    "explanation": "H4 与 H3 连在同一个集线器上，集线器把信号从所有其他端口发出，H3 一定能在物理层收到；确认帧到达交换机后，交换机已在 H2 发帧时学到 H2 所在端口，只向 H2 转发，H1 收不到。故为 H2 和 H3。",
    "keyPoints": [
     "集线器广播",
     "交换机转发"
    ],
    "difficulty": "中等",
    "tags": [
     "2016真题",
     "408",
     "计算机网络"
    ],
    "hasFigure": true
   },
   {
    "id": "408-2016-36",
    "paperQuestionNumber": 36,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "数据链路层-CSMA/CD",
    "type": "choice",
    "question": "（本题依据题33～41图回答）\n\n【图】题33～41图（题33～41均依据此图回答）：路由器 R1 一侧连接 Internet，Internet 中有 Web 服务器 S（IP 地址 130.18.10.1）；R1 与 R2、R1 与 R3、R2 与 R3 之间分别通过点对点链路相连，R1–R2 链路上 R1 一侧标注 201.1.3.9。R2 标注为 NAT，其接口为：L0（连 R1）、E0（连网络 201.1.1.0/24）、L1（连 R3，R2–R3 链路靠近 R3 一侧标注 201.1.3.1）、E1（连交换机 Switch，IP 地址 192.168.3.254）。网络 201.1.1.0/24 中有 DNS 服务器（201.1.1.1）；R3 连接网络 201.1.2.0/25。Switch 连接主机 H1（192.168.3.2）、H2（192.168.3.3）和集线器 Hub；Hub 连接主机 H3（192.168.3.251）和 H4（192.168.3.252）。图注：R1～R3 为路由器；Switch 为 100Base-T 交换机；Hub 为 100Base-T 集线器；主机 H1～H4 的默认域名服务器均配置为 201.1.1.1。\n\n若Hub再生比特流过程中，会产生1.535 μs延时，信号传播速率为200 m/μs，不考虑以太网帧的前导码，则H3与H4之间理论上可以相距的最远距离是",
    "options": [
     "A. 200 m",
     "B. 205 m",
     "C. 359 m",
     "D. 512 m"
    ],
    "correctAnswer": "B",
    "explanation": "100Base-T 最短帧 64B=512 bit，发送时间 5.12 μs。要能检测冲突，往返时间不能超过 5.12 μs：$2\\times(\\frac{d}{200\\,\\text{m}/\\mu s}+1.535\\,\\mu s)\\le5.12\\,\\mu s$，得 $d\\le205$ m。",
    "keyPoints": [
     "最短帧长",
     "冲突检测",
     "最大距离"
    ],
    "difficulty": "中等",
    "tags": [
     "2016真题",
     "408",
     "计算机网络"
    ],
    "hasFigure": true
   },
   {
    "id": "408-2016-37",
    "paperQuestionNumber": 37,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "网络层-RIP",
    "type": "choice",
    "question": "（本题依据题33～41图回答）\n\n【图】题33～41图（题33～41均依据此图回答）：路由器 R1 一侧连接 Internet，Internet 中有 Web 服务器 S（IP 地址 130.18.10.1）；R1 与 R2、R1 与 R3、R2 与 R3 之间分别通过点对点链路相连，R1–R2 链路上 R1 一侧标注 201.1.3.9。R2 标注为 NAT，其接口为：L0（连 R1）、E0（连网络 201.1.1.0/24）、L1（连 R3，R2–R3 链路靠近 R3 一侧标注 201.1.3.1）、E1（连交换机 Switch，IP 地址 192.168.3.254）。网络 201.1.1.0/24 中有 DNS 服务器（201.1.1.1）；R3 连接网络 201.1.2.0/25。Switch 连接主机 H1（192.168.3.2）、H2（192.168.3.3）和集线器 Hub；Hub 连接主机 H3（192.168.3.251）和 H4（192.168.3.252）。图注：R1～R3 为路由器；Switch 为 100Base-T 交换机；Hub 为 100Base-T 集线器；主机 H1～H4 的默认域名服务器均配置为 201.1.1.1。\n\n假设R1、R2、R3采用RIP协议交换路由信息，且均已收敛。若R3检测到网络201.1.2.0/25不可达，并向R2通告一次新的距离向量，则R2更新后，其到达该网络的距离是",
    "options": [
     "A. 2",
     "B. 3",
     "C. 16",
     "D. 17"
    ],
    "correctAnswer": "B",
    "explanation": "收敛时 R1、R2 到 201.1.2.0/25 的距离都是 2（经 R3）。R3 通告该网络不可达（16）后，R2 把经 R3 的路由置为 16，但 R1 之前通告的距离仍为 2，R2 便选择经 R1 到达，距离为 2+1=3。这正是距离向量算法“坏消息传得慢”的表现。",
    "keyPoints": [
     "RIP",
     "距离向量",
     "坏消息传得慢"
    ],
    "difficulty": "中等",
    "tags": [
     "2016真题",
     "408",
     "计算机网络"
    ],
    "hasFigure": true
   },
   {
    "id": "408-2016-38",
    "paperQuestionNumber": 38,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "网络层-NAT",
    "type": "choice",
    "question": "（本题依据题33～41图回答）\n\n【图】题33～41图（题33～41均依据此图回答）：路由器 R1 一侧连接 Internet，Internet 中有 Web 服务器 S（IP 地址 130.18.10.1）；R1 与 R2、R1 与 R3、R2 与 R3 之间分别通过点对点链路相连，R1–R2 链路上 R1 一侧标注 201.1.3.9。R2 标注为 NAT，其接口为：L0（连 R1）、E0（连网络 201.1.1.0/24）、L1（连 R3，R2–R3 链路靠近 R3 一侧标注 201.1.3.1）、E1（连交换机 Switch，IP 地址 192.168.3.254）。网络 201.1.1.0/24 中有 DNS 服务器（201.1.1.1）；R3 连接网络 201.1.2.0/25。Switch 连接主机 H1（192.168.3.2）、H2（192.168.3.3）和集线器 Hub；Hub 连接主机 H3（192.168.3.251）和 H4（192.168.3.252）。图注：R1～R3 为路由器；Switch 为 100Base-T 交换机；Hub 为 100Base-T 集线器；主机 H1～H4 的默认域名服务器均配置为 201.1.1.1。\n\n假设连接R1、R2和R3之间的点对点链路使用201.1.3.x/30地址，当H3访问Web服务器S时，R2转发出去的封装HTTP请求报文的IP分组的源IP地址和目的IP地址分别是",
    "options": [
     "A. 192.168.3.251,130.18.10.1",
     "B. 192.168.3.251,201.1.3.9",
     "C. 201.1.3.8,130.18.10.1",
     "D. 201.1.3.10,130.18.10.1"
    ],
    "correctAnswer": "D",
    "explanation": "H3 的私有地址 192.168.3.251 经 R2 的 NAT 转换为 R2 外部接口的公网地址。R1–R2 链路为 /30，R1 侧为 201.1.3.9，则 R2 的 L0 为 201.1.3.10（201.1.3.8 是网络地址，不能作为源地址）。目的地址仍为 Web 服务器 130.18.10.1。",
    "keyPoints": [
     "NAT地址转换",
     "/30点对点链路"
    ],
    "difficulty": "中等",
    "tags": [
     "2016真题",
     "408",
     "计算机网络"
    ],
    "hasFigure": true
   },
   {
    "id": "408-2016-39",
    "paperQuestionNumber": 39,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "网络层-子网划分与默认网关",
    "type": "choice",
    "question": "（本题依据题33～41图回答）\n\n【图】题33～41图（题33～41均依据此图回答）：路由器 R1 一侧连接 Internet，Internet 中有 Web 服务器 S（IP 地址 130.18.10.1）；R1 与 R2、R1 与 R3、R2 与 R3 之间分别通过点对点链路相连，R1–R2 链路上 R1 一侧标注 201.1.3.9。R2 标注为 NAT，其接口为：L0（连 R1）、E0（连网络 201.1.1.0/24）、L1（连 R3，R2–R3 链路靠近 R3 一侧标注 201.1.3.1）、E1（连交换机 Switch，IP 地址 192.168.3.254）。网络 201.1.1.0/24 中有 DNS 服务器（201.1.1.1）；R3 连接网络 201.1.2.0/25。Switch 连接主机 H1（192.168.3.2）、H2（192.168.3.3）和集线器 Hub；Hub 连接主机 H3（192.168.3.251）和 H4（192.168.3.252）。图注：R1～R3 为路由器；Switch 为 100Base-T 交换机；Hub 为 100Base-T 集线器；主机 H1～H4 的默认域名服务器均配置为 201.1.1.1。\n\n假设H1与H2的默认网关和子网掩码均分别配置为192.168.3.1和255.255.255.128，H3与H4的默认网关和子网掩码均分别配置为192.168.3.254和255.255.255.128，则下列现象中可能发生的是",
    "options": [
     "A. H1不能与H2进行正常IP通信",
     "B. H2与H4均不能访问Internet",
     "C. H1不能与H3进行正常IP通信",
     "D. H3不能与H4进行正常IP通信"
    ],
    "correctAnswer": "C",
    "explanation": "掩码 /25 把 192.168.3.0/24 划成 .0～.127 和 .128～.255 两个子网。H1、H2 在前一子网可直接通信；H3、H4 在后一子网且网关 .254 正确，可正常通信并访问 Internet。H1 与 H3 不在同一子网，H1 必须经默认网关 192.168.3.1 转发，但该地址并非路由器接口，所以 H1 不能与 H3 正常通信。",
    "keyPoints": [
     "子网掩码",
     "默认网关",
     "IP通信"
    ],
    "difficulty": "中等",
    "tags": [
     "2016真题",
     "408",
     "计算机网络"
    ],
    "hasFigure": true
   },
   {
    "id": "408-2016-40",
    "paperQuestionNumber": 40,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "应用层-DNS",
    "type": "choice",
    "question": "（本题依据题33～41图回答）\n\n【图】题33～41图（题33～41均依据此图回答）：路由器 R1 一侧连接 Internet，Internet 中有 Web 服务器 S（IP 地址 130.18.10.1）；R1 与 R2、R1 与 R3、R2 与 R3 之间分别通过点对点链路相连，R1–R2 链路上 R1 一侧标注 201.1.3.9。R2 标注为 NAT，其接口为：L0（连 R1）、E0（连网络 201.1.1.0/24）、L1（连 R3，R2–R3 链路靠近 R3 一侧标注 201.1.3.1）、E1（连交换机 Switch，IP 地址 192.168.3.254）。网络 201.1.1.0/24 中有 DNS 服务器（201.1.1.1）；R3 连接网络 201.1.2.0/25。Switch 连接主机 H1（192.168.3.2）、H2（192.168.3.3）和集线器 Hub；Hub 连接主机 H3（192.168.3.251）和 H4（192.168.3.252）。图注：R1～R3 为路由器；Switch 为 100Base-T 交换机；Hub 为 100Base-T 集线器；主机 H1～H4 的默认域名服务器均配置为 201.1.1.1。\n\n假设所有域名服务器均采用迭代查询方式进行域名解析。当H4访问规范域名为www.abc.xyz.com的网站时，域名服务器201.1.1.1在完成该域名解析过程中，可能发出DNS查询的最少和最多次数分别是",
    "options": [
     "A. 0,3",
     "B. 1,3",
     "C. 0,4",
     "D. 1,4"
    ],
    "correctAnswer": "C",
    "explanation": "最少：201.1.1.1 的缓存中已有 www.abc.xyz.com 的记录，直接回答，发出 0 次查询。最多：缓存中什么都没有，需依次向根域名服务器、com 顶级域名服务器、xyz.com 权限服务器、abc.xyz.com 权限服务器各查询 1 次，共 4 次。",
    "keyPoints": [
     "DNS迭代查询",
     "查询次数"
    ],
    "difficulty": "中等",
    "tags": [
     "2016真题",
     "408",
     "计算机网络"
    ],
    "hasFigure": true
   },
   {
    "id": "408-2016-41",
    "paperQuestionNumber": 41,
    "score": 9,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "传输层-TCP连接与拥塞控制",
    "type": "analysis",
    "question": "（本题依据题33～41图回答）\n\n【图】题33～41图（题33～41均依据此图回答）：路由器 R1 一侧连接 Internet，Internet 中有 Web 服务器 S（IP 地址 130.18.10.1）；R1 与 R2、R1 与 R3、R2 与 R3 之间分别通过点对点链路相连，R1–R2 链路上 R1 一侧标注 201.1.3.9。R2 标注为 NAT，其接口为：L0（连 R1）、E0（连网络 201.1.1.0/24）、L1（连 R3，R2–R3 链路靠近 R3 一侧标注 201.1.3.1）、E1（连交换机 Switch，IP 地址 192.168.3.254）。网络 201.1.1.0/24 中有 DNS 服务器（201.1.1.1）；R3 连接网络 201.1.2.0/25。Switch 连接主机 H1（192.168.3.2）、H2（192.168.3.3）和集线器 Hub；Hub 连接主机 H3（192.168.3.251）和 H4（192.168.3.252）。图注：R1～R3 为路由器；Switch 为 100Base-T 交换机；Hub 为 100Base-T 集线器；主机 H1～H4 的默认域名服务器均配置为 201.1.1.1。\n\n（9分）假设题33～41图中的H3访问Web服务器S时，S为新建的TCP连接分配了20 KB（K=1024）的接收缓存，最大段长MSS=1 KB，平均往返时间RTT=200 ms。H3建立连接时的初始序号为100，且持续以MSS大小的段向S发送数据，拥塞窗口初始阈值为32 KB；S对收到的每个段进行确认，并通告新的接收窗口。假定TCP连接建立完成后，S端的TCP接收缓存仅有数据存入而无数据取出。请回答下列问题。\n\n（1）在TCP连接建立过程中，H3收到的S发送过来的第二次握手TCP段的SYN和ACK标志位的值分别是多少？确认序号是多少？\n\n（2）H3收到的第8个确认段所通告的接收窗口是多少？此时H3的拥塞窗口变为多少？H3的发送窗口变为多少？\n\n（3）当H3的发送窗口等于0时，下一个待发送的数据段序号是多少？H3从发送第1个数据段到发送窗口等于0时刻为止，平均数据传输速率是多少（忽略段的传输延时）？\n\n（4）若H3与S之间通信已经结束，在 $t$ 时刻H3请求断开该连接，则从 $t$ 时刻起，S释放该连接的最短时间是多少？",
    "correctAnswer": "（1）SYN=1，ACK=1，确认序号为 101。（2）接收窗口 12 KB，拥塞窗口 9 KB，发送窗口 9 KB。（3）下一个待发送数据段序号为 20581；平均数据传输速率为 20 KB/s。（4）最短 300 ms。",
    "explanation": "慢开始阶段每收到一个确认 cwnd 增加 1 个 MSS；S 的缓存只进不出，接收窗口 = 20 KB − 已收数据。发送窗口取二者较小值。",
    "steps": [
     "（1）第二次握手是 S 对 H3 的 SYN 的确认，同时也是 S 的连接请求，故 SYN=1、ACK=1；H3 的初始序号为 100，SYN 占一个序号，确认序号为 101。",
     "（2）连接建立后 cwnd=1 KB，处于慢开始阶段，每收到一个确认增加 1 KB，收到第 8 个确认时 cwnd=1+8=9 KB。S 已收到 8 个段共 8 KB 且未被取走，通告的接收窗口为 20−8=12 KB。发送窗口 = min(9,12)=9 KB。",
     "（3）S 的 20 KB 缓存被填满时接收窗口为 0，H3 的发送窗口也变为 0。数据从序号 101 开始，已发送 $20\\times1024=20480$ 字节，下一个待发送的序号为 $101+20480=20581$。",
     "发送过程：第 1～4 个 RTT 依次发 1、2、4、8 个段（共 15 KB），第 5 个 RTT 时 cwnd=16 KB 但接收窗口只剩 5 KB，发 5 个段；第 5 个 RTT 结束收到确认时接收窗口为 0。共用 $5\\times200=1000$ ms，平均速率 $=20\\text{KB}/1\\text{s}=20$ KB/s（约 163.84 kb/s）。",
     "（4）t 时刻 H3 发 FIN；0.5 RTT 后 S 收到，S 的数据已发完，可把 ACK 与 FIN 合在一个报文段中立即发回；再过 0.5 RTT H3 收到并发出最后的 ACK；再 0.5 RTT 后 S 收到 ACK 即释放连接。最短时间 $1.5\\times200=300$ ms。"
    ],
    "keyPoints": [
     "三次握手",
     "慢开始",
     "接收窗口",
     "四次挥手"
    ],
    "difficulty": "中等",
    "tags": [
     "2016真题",
     "408",
     "计算机网络"
    ],
    "answerNote": "官方参考答案在“20 KB/s”后写“=20.48 kbps”，单位换算有误；按 1 KB=1024 B，20 KB/s=163.84 kb/s。本题答案取 20 KB/s。",
    "hasFigure": true
   },
   {
    "id": "408-2016-42",
    "paperQuestionNumber": 42,
    "score": 8,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "树-树的性质",
    "type": "analysis",
    "question": "（8分）如果一棵非空 $k$（$k \\ge 2$）叉树 $T$ 中每个非叶结点都有 $k$ 个孩子，则称 $T$ 为正则 $k$ 叉树。请回答下列问题并给出推导过程。\n\n（1）若 $T$ 有 $m$ 个非叶结点，则 $T$ 中的叶结点有多少个？\n\n（2）若 $T$ 的高度为 $h$（单结点的树 $h=1$），则 $T$ 的结点数最多为多少个？最少为多少个？",
    "correctAnswer": "（1）叶结点数 $n_0=(k-1)m+1$。（2）结点数最多为 $\\dfrac{k^h-1}{k-1}$，最少为 $1+(h-1)k$。",
    "explanation": "树的边数 = 结点数 − 1；而在正则 k 叉树中边都由 m 个度为 k 的分支结点发出，共 mk 条。高度固定时，“满”树结点最多；每层只有一个分支结点时结点最少。",
    "steps": [
     "（1）正则 k 叉树只有叶结点（$n_0$ 个）和度为 k 的分支结点（m 个），结点总数 $n=n_0+m$。边数 $e=n-1$，又 $e=km$，所以 $n_0+m-1=km$，得 $n_0=(k-1)m+1$。",
     "（2）最多：第 1～h−1 层全是度为 k 的分支结点，第 h 层全是叶结点，第 j 层有 $k^{j-1}$ 个结点，总数 $\\sum_{j=1}^{h}k^{j-1}=\\dfrac{k^h-1}{k-1}$。",
     "最少：第 1 层只有根；第 2～h 层每层恰好 1 个结点是分支结点（第 h 层没有分支结点），由于上一层只有 1 个分支结点，每层恰有 k 个结点。总数 $1+(h-1)k$。"
    ],
    "keyPoints": [
     "正则k叉树",
     "结点数与边数关系",
     "等比数列"
    ],
    "difficulty": "中等",
    "tags": [
     "2016真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2016-43",
    "paperQuestionNumber": 43,
    "score": 15,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "排序-快速排序划分应用",
    "type": "analysis",
    "question": "（15分）已知由 $n$（$n \\ge 2$）个正整数构成的集合 $A=\\{a_k | 0 \\le k < n\\}$，将其划分为两个不相交的子集 $A_1$ 和 $A_2$，元素个数分别是 $n_1$ 和 $n_2$，$A_1$ 和 $A_2$ 中元素之和分别为 $S_1$ 和 $S_2$。设计一个尽可能高效的划分算法，满足 $|n_1-n_2|$ 最小且 $|S_1-S_2|$ 最大。要求：\n\n（1）给出算法的基本设计思想。\n\n（2）根据设计思想，采用C或C++语言描述算法，关键之处给出注释。\n\n（3）说明你所设计算法的平均时间复杂度和空间复杂度。",
    "correctAnswer": "把最小的 $\\lfloor n/2\\rfloor$ 个元素放入 $A_1$、其余放入 $A_2$ 即满足要求。用快速排序的划分思想求出第 $\\lfloor n/2\\rfloor$ 小的位置（只在包含该位置的一侧继续划分），无需全排序；平均时间复杂度 $O(n)$，空间复杂度 $O(1)$。",
    "explanation": "要使 $|n_1-n_2|$ 最小，两个子集的元素个数应为 $\\lfloor n/2\\rfloor$ 和 $\\lceil n/2\\rceil$；在此前提下要使 $|S_1-S_2|$ 最大，应把较小的一半元素分到一组、较大的一半分到另一组。问题转化为找第 $\\lfloor n/2\\rfloor$ 小的元素的划分点。",
    "steps": [
     "（1）基本设计思想：令 $k=\\lfloor n/2\\rfloor$。仿照快速排序，以 low 处元素为枢轴进行一次划分，设枢轴最终位置为 i（下标从 0 开始）：若 $i=k-1$，则前 k 个元素恰好是最小的 k 个，划分完成；若 $i<k-1$，枢轴及其左边的元素都属于 $A_1$，只需在 i 右侧继续划分；若 $i>k-1$，枢轴及其右边都属于 $A_2$，只需在 i 左侧继续划分。最后 a[0..k−1] 为 $A_1$，a[k..n−1] 为 $A_2$。每次只处理一侧，平均总工作量为 $n+n/2+n/4+\\cdots=O(n)$。",
     "（2）算法实现：\n```c\n// 划分后 a[0..n/2-1] 为 A1, a[n/2..n-1] 为 A2, 返回 S2-S1\nint setPartition(int a[], int n) {\n    int k = n / 2;                      // A1 的元素个数\n    int low = 0, high = n - 1;\n    while (low < high) {\n        int pivot = a[low], i = low, j = high;\n        while (i < j) {                 // 一趟快速排序划分\n            while (i < j && a[j] >= pivot) j--;\n            a[i] = a[j];\n            while (i < j && a[i] <= pivot) i++;\n            a[j] = a[i];\n        }\n        a[i] = pivot;                   // 枢轴落在最终位置 i\n        if (i == k - 1) break;          // 前 k 个即最小的 k 个\n        else if (i < k - 1) low = i + 1;// 只需处理右侧\n        else high = i - 1;              // 只需处理左侧\n    }\n    int s1 = 0, s2 = 0;\n    for (int t = 0; t < k; t++) s1 += a[t];\n    for (int t = k; t < n; t++) s2 += a[t];\n    return s2 - s1;                     // |S1-S2| 的最大值\n}\n```",
     "说明：当循环因 low≥high 结束时，该位置的元素也已在最终位置，前 k 个元素同样是最小的 k 个，结果正确。",
     "（3）复杂度：平均时间复杂度 $O(n)$（最坏情况每次划分极不均衡时为 $O(n^2)$）；只用了常数个辅助变量，空间复杂度 $O(1)$。若先整体排序再划分，时间复杂度为 $O(n\\log_2 n)$，效率较低。"
    ],
    "keyPoints": [
     "快速选择",
     "划分",
     "O(n)平均时间"
    ],
    "difficulty": "困难",
    "tags": [
     "2016真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2016-44",
    "paperQuestionNumber": 44,
    "score": 9,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "I/O方式-中断方式",
    "type": "analysis",
    "question": "（9分）假定CPU主频为50 MHz，CPI为4。设备D采用异步串行通信方式向主机传送7位ASCII字符，通信规程中有1位奇校验位和1位停止位，从D接收启动命令到字符送入I/O端口需要0.5 ms。请回答下列问题，要求说明理由。\n\n（1）每传送一个字符，在异步串行通信线上共需传输多少位？在设备D持续工作过程中，每秒钟最多可向I/O端口送入多少个字符？\n\n（2）设备D采用中断方式进行输入/输出，示意图如下：\n\n【图】中断方式示意图：CPU 启动外设 D 后，D“工作”一段时间，完成时向 CPU 发出中断“请求”；CPU 经过一段时间后“响应”，转去执行中断服务程序，在中断服务程序执行期间再次“启动”D 开始下一次工作，中断服务结束后“返回”原程序；如此反复。\n\nI/O端口每收到一个字符申请一次中断，中断响应需10个时钟周期，中断服务程序共有20条指令，其中第15条指令启动D工作。若CPU需从D读取1000个字符，则完成这一任务所需时间大约是多少个时钟周期？CPU用于完成这任务的时间大约是多少个时钟周期？在中断响应阶段CPU进行了哪些操作？",
    "correctAnswer": "（1）每个字符传输 10 位；每秒最多向 I/O 端口送入 2000 个字符。（2）完成任务约需 $1000\\times25070=2.507\\times10^7$ 个时钟周期；CPU 用于该任务约 $1000\\times(10+20\\times4)=9\\times10^4$ 个时钟周期；中断响应阶段 CPU 关中断、保护断点（PC）和程序状态、识别中断源（形成中断服务程序入口地址）。",
    "explanation": "异步串行通信每个字符要加起始位、校验位和停止位。由于第 15 条指令就启动下一次输入，每个字符的周期 = 设备准备时间 + 中断响应 + 前 15 条指令，而 CPU 实际花费的是中断响应 + 全部 20 条指令。",
    "steps": [
     "（1）一个字符 = 1 位起始位 + 7 位数据位 + 1 位奇校验位 + 1 位停止位 = 10 位。D 从启动到把一个字符送入端口需 0.5 ms，每秒最多 $1\\text{s}/0.5\\text{ms}=2000$ 个字符。",
     "（2）时钟周期 $=1/50\\text{MHz}=20$ ns，0.5 ms 相当于 $0.5\\text{ms}/20\\text{ns}=25000$ 个时钟周期。一个字符从启动 D 到下一次启动 D 的间隔 = D 准备字符 25000 + 中断响应 10 + 中断服务程序前 15 条指令 $15\\times4=60$ = 25070 个时钟周期。读 1000 个字符约需 $1000\\times25070=25\\,070\\,000$ 个时钟周期。",
     "CPU 真正用于该任务的是每次的中断响应和执行整个中断服务程序：$1000\\times(10+20\\times4)=90\\,000$ 个时钟周期，其余时间 CPU 可执行其他程序。",
     "中断响应阶段（由硬件中断隐指令完成）：关中断，保存断点（PC）和程序状态字，识别中断源并取得中断服务程序入口地址送 PC。"
    ],
    "keyPoints": [
     "异步串行通信",
     "中断响应",
     "时钟周期计算"
    ],
    "difficulty": "中等",
    "tags": [
     "2016真题",
     "408",
     "计算机组成原理"
    ],
    "hasFigure": true
   },
   {
    "id": "408-2016-45",
    "paperQuestionNumber": 45,
    "score": 14,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "存储器层次-TLB、Cache与虚拟存储",
    "type": "analysis",
    "question": "（14分）某计算机采用页式虚拟存储管理方式，按字节编址，虚拟地址为32位，物理地址为24位，页大小为8 KB；TLB采用全相联映射；Cache数据区大小为64 KB，按2路组相联方式组织，主存块大小为64 B。存储访问过程的示意图如下。\n\n【图】存储访问过程示意：虚拟地址由字段 A（虚页号）和页内地址组成。A 同时送往 TLB 的各个比较器（TLB 每项含“标记”B 和“页框号”）和页表（页表每项含“存在位”和“页框号”）；由 TLB 命中项或页表项得到的页框号作为物理地址的字段 C，虚拟地址的页内地址直接作为物理地址的字段 D。访问 Cache 时物理地址被划分为 E、F、G 三个字段：F 用于选择 Cache 的组，E 分别送入两个比较器与所选组中两路的“标记”比较；Cache 为 2 路组相联，每路每行含“标记”和“数据”，图中 H 表示 Cache 某行的“标记”字段。\n\n请回答下列问题。\n\n（1）图中字段A～G的位数各是多少？TLB标记字段B中存放的是什么信息？\n\n（2）将块号为4099的主存块装入到Cache中时，所映射的Cache组号是多少？对应的H字段内容是什么？\n\n（3）Cache缺失处理的时间开销大还是缺页处理的时间开销大？为什么？\n\n（4）为什么Cache可以采用直写（Write Through）策略，而修改页面内容时总是采用回写（Write Back）策略？",
    "correctAnswer": "（1）A=19，B=19，C=11，D=13，E=9，F=9，G=6；TLB 标记字段 B 存放虚页号。（2）组号 3，H 字段为 0 0000 1000B（=8）。（3）缺页处理开销大，因为需要访问磁盘，而 Cache 缺失只需访问主存。（4）磁盘比主存慢得多，若在主存—磁盘层次采用直写，每次写都要写磁盘，代价太大，所以页面修改总是回写；而 Cache—主存层次写主存代价可以接受，故可用直写。",
    "explanation": "虚拟地址 = 虚页号 + 页内偏移，物理地址 = 页框号 + 页内偏移；Cache 访问时物理地址 = 标记 + 组号 + 块内地址。组号 = 主存块号 mod 组数，标记 = 主存块号 / 组数。",
    "steps": [
     "（1）页大小 8KB，页内偏移 13 位：D=13；虚页号 A=32−13=19；全相联 TLB 的标记就是虚页号，B=19；页框号 C=24−13=11。块大小 64B，块内地址 G=6；Cache 共 64KB/(2×64B)=512 组，组号 F=9；标记 E=24−9−6=9。",
     "（2）4099=4096+3，Cache 组号 = 4099 mod 512 = 3；标记 = ⌊4099/512⌋ = 8，H 字段（9 位）为 0 0000 1000B。",
     "（3）缺页处理需要从磁盘调入页面（毫秒级），还要执行操作系统的缺页处理程序；Cache 缺失只需从主存读一块（几十至上百纳秒），由硬件完成。所以缺页处理的时间开销大得多。",
     "（4）直写要求每次写操作同时写入下一级存储器。主存的写入速度尚可，Cache 用直写代价可以接受；磁盘访问比主存慢几个数量级，若每次修改页面都写磁盘，代价无法承受，因此页面修改采用回写，只在页面被换出时才写回磁盘。"
    ],
    "keyPoints": [
     "地址字段划分",
     "2路组相联映射",
     "直写与回写"
    ],
    "difficulty": "中等",
    "tags": [
     "2016真题",
     "408",
     "计算机组成原理"
    ],
    "hasFigure": true
   },
   {
    "id": "408-2016-46",
    "paperQuestionNumber": 46,
    "score": 6,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "处理机调度-优先级调度",
    "type": "analysis",
    "question": "（6分）某进程调度程序采用基于优先数（priority）的调度策略，即选择优先数最小的进程运行，进程创建时由用户指定一个 nice 作为静态优先数。为了动态调整优先数，引入运行时间 cpuTime 和等待时间 waitTime，初值均为0。进程处于执行态时，cpuTime 定时加1，且 waitTime 置0；进程处于就绪态时，cpuTime 置0，waitTime 定时加1。请回答下列问题。\n\n（1）若调度程序只将 nice 的值作为进程的优先数，即 priority=nice，则可能会出现饥饿现象，为什么？\n\n（2）使用 nice、cpuTime 和 waitTime 设计一种动态优先数计算方法，以避免产生饥饿现象，并说明 waitTime 的作用。",
    "correctAnswer": "（1）静态优先数下，若不断有优先数更小的进程进入就绪队列，优先数大的进程可能一直得不到 CPU，出现饥饿。（2）例如 $\\text{priority}=\\text{nice}+k_1\\cdot\\text{cpuTime}-k_2\\cdot\\text{waitTime}$（$k_1,k_2>0$）；waitTime 越大优先数越小，长时间等待的进程优先级不断提高，最终必能被调度，从而避免饥饿。",
    "explanation": "避免饥饿的关键是“老化”：让等待时间越长的进程优先级越高；同时让运行时间长的进程优先级降低，防止其长期占用 CPU。注意本题优先数越小优先级越高。",
    "steps": [
     "（1）priority=nice 是静态的，运行中不会改变。当就绪队列中总有 nice 更小的进程时，调度程序总是选它们，nice 较大的进程可能无限期等待，即发生饥饿。",
     "（2）设计动态优先数：$\\text{priority}=\\text{nice}+k_1\\times\\text{cpuTime}-k_2\\times\\text{waitTime}$，其中 $k_1>0$、$k_2>0$ 为调节两项比重的系数。",
     "进程就绪等待时 waitTime 不断增大，优先数随之减小（优先级升高），等得足够久后一定会被选中运行，因此不会饥饿；进程运行时 cpuTime 增大、waitTime 清零，优先数增大，防止一个进程长期霸占 CPU。"
    ],
    "keyPoints": [
     "静态优先级",
     "饥饿",
     "动态优先数"
    ],
    "difficulty": "简单",
    "tags": [
     "2016真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2016-47",
    "paperQuestionNumber": 47,
    "score": 9,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "文件管理-FAT与目录",
    "type": "analysis",
    "question": "（9分）某磁盘文件系统使用链接分配方式组织文件，簇大小为4 KB。目录文件的每个目录项包括文件名和文件的第一个簇号，其他簇号存放在文件分配表FAT中。\n\n（1）假定目录树如下图所示，各文件占用的簇号及顺序如下表所示，其中 dir、dir1 是目录，file1、file2 是用户文件。请给出所有目录文件的内容。\n\n【图】目录树：根目录 dir 下有子目录 dir1；dir1 下有文件 file1 和 file2。各文件占用的簇号及顺序：\n\n| 文件名 | 簇号 |\n|---|---|\n| dir | 1 |\n| dir1 | 48 |\n| file1 | 100, 106, 108 |\n| file2 | 200, 201, 202 |\n\n（2）若FAT的每个表项仅存放簇号，占2个字节，则FAT的最大长度为多少字节？该文件系统支持的文件长度最大是多少？\n\n（3）系统通过目录文件和FAT实现对文件的按名存取，说明 file1 的106、108两个簇号分别存放在FAT的哪个表项中。\n\n（4）假设仅FAT和dir目录文件已读入内存，若需将文件dir/dir1/file1的第5000个字节读入内存，则要访问哪几个簇？",
    "correctAnswer": "（1）dir 目录文件内容：(dir1, 48)；dir1 目录文件内容：(file1, 100)、(file2, 200)。（2）FAT 最大长度 $2^{16}\\times2\\text{B}=128\\text{KB}$；文件最大长度 $2^{16}\\times4\\text{KB}=256\\text{MB}$。（3）簇号 106 存放在 FAT 的第 100 号表项中，簇号 108 存放在第 106 号表项中。（4）需访问 48 号簇（dir1 目录文件）和 106 号簇（file1 的第 2 个簇）。",
    "explanation": "FAT 中第 i 项存放的是文件中簇 i 的下一个簇号；表项 2 字节决定簇号 16 位，最多 $2^{16}$ 个簇。目录项只记录文件的首簇号。",
    "steps": [
     "（1）目录文件的每个目录项为（文件名，首簇号）。dir 中只有子目录 dir1：(dir1, 48)。dir1 中有 file1、file2：(file1, 100)、(file2, 200)。",
     "（2）表项占 2 字节，簇号为 16 位，最多 $2^{16}$ 个簇，FAT 最多 $2^{16}$ 项，最大长度 $2^{16}\\times2\\text{B}=128$KB。一个文件最多占用全部 $2^{16}$ 个簇，最大长度 $2^{16}\\times4\\text{KB}=256$MB。",
     "（3）file1 的簇链为 100→106→108。FAT 第 100 项存放 100 的后继簇号 106，第 106 项存放 108（第 108 项存放文件结束标志）。",
     "（4）dir 已在内存，查 dir 得 dir1 的首簇 48，读 48 号簇得到 file1 的首簇 100。第 5000 个字节位于 file1 的第 2 个簇（4096～8191 字节），由内存中的 FAT 第 100 项得到其簇号 106。所以需访问 48 号簇和 106 号簇。"
    ],
    "keyPoints": [
     "FAT",
     "目录项",
     "链接分配"
    ],
    "difficulty": "中等",
    "tags": [
     "2016真题",
     "408",
     "操作系统"
    ],
    "hasFigure": true
   }
  ]
 },
 {
  "id": "paper-408-2015",
  "year": 2015,
  "domain": "cs_408",
  "category": "408",
  "paperType": "real",
  "badgeLabel": "2015 全国统考",
  "title": "2015 年全国硕士研究生招生考试 · 408 计算机学科专业基础真题",
  "subtitle": "全国统考 · 代码 408 · 满分 150 分 · 180 分钟",
  "totalScore": 150,
  "durationMinutes": 180,
  "description": "2015 年408全国统考真题整卷，共 47 题，含答案与逐题解析。",
  "isRecalled": false,
  "sources": [
   "https://raw.githubusercontent.com/DzmingLi/408-official-resources/master/历年真题+参考解答/2015/2015.typ",
   "https://raw.githubusercontent.com/DzmingLi/408-official-resources/master/历年真题+参考解答/2015/2015-答案.typ",
   "https://raw.githubusercontent.com/neville-studio/408-exam-paper/main/papers-rebuild/2015.pdf",
   "https://raw.githubusercontent.com/neville-studio/408-exam-paper/main/answers/2015-answer.pdf"
  ],
  "questions": [
   {
    "id": "408-2015-01",
    "paperQuestionNumber": 1,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "栈与队列-栈与递归",
    "type": "choice",
    "question": "已知程序如下：\n\n```c\nint S(int n)\n{\n    return (n <= 0) ? 0 : S(n - 1) + n;\n}\nvoid main()\n{\n    cout << S(1);\n}\n```\n\n程序运行时使用栈来保存调用过程的信息，自栈底到栈顶保存的信息依次对应的是",
    "options": [
     "A. main() $\\rightarrow$ S(1) $\\rightarrow$ S(0)",
     "B. S(0) $\\rightarrow$ S(1) $\\rightarrow$ main()",
     "C. main() $\\rightarrow$ S(0) $\\rightarrow$ S(1)",
     "D. S(1) $\\rightarrow$ S(0) $\\rightarrow$ main()"
    ],
    "correctAnswer": "A",
    "explanation": "main() 先被调用，在栈底；main 调用 S(1)，S(1) 又调用 S(0)，后调用者的信息压在上面。所以自栈底到栈顶依次为 main()、S(1)、S(0)。",
    "keyPoints": [
     "递归调用栈",
     "函数调用"
    ],
    "difficulty": "简单",
    "tags": [
     "2015真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2015-02",
    "paperQuestionNumber": 2,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "二叉树-遍历",
    "type": "choice",
    "question": "先序序列为 $a,b,c,d$ 的不同二叉树的个数是",
    "options": [
     "A. 13",
     "B. 14",
     "C. 15",
     "D. 16"
    ],
    "correctAnswer": "B",
    "explanation": "先序序列固定时，不同的二叉树对应不同的中序序列，而先序/中序的关系相当于以先序为入栈次序、中序为出栈次序。4 个元素的合法出栈序列数为卡特兰数 $\\frac{1}{n+1}C_{2n}^{n}=\\frac{1}{5}C_8^4=14$。",
    "keyPoints": [
     "先序与中序",
     "卡特兰数"
    ],
    "difficulty": "中等",
    "tags": [
     "2015真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2015-03",
    "paperQuestionNumber": 3,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "哈夫曼树",
    "type": "choice",
    "question": "下列选项给出的是从根分别到达两个叶结点路径上的权值序列，能属于同一棵哈夫曼树的是",
    "options": [
     "A. 24，10，5和24，10，7",
     "B. 24，10，5和24，12，7",
     "C. 24，10，10和24，14，11",
     "D. 24，10，5和24，14，6"
    ],
    "correctAnswer": "D",
    "explanation": "哈夫曼树中每个分支结点的权等于两个孩子权值之和，且不会出现只有一个孩子的结点。D：根 24=10+14，10 的孩子为 5 和 5，14 的孩子为 6 和 8，可以构成。A 中 10 的两个孩子 5、7 之和为 12≠10；B 中根 24≠10+12；C 中 10 的孩子也是 10，另一孩子只能为 0，不符合。",
    "keyPoints": [
     "哈夫曼树性质",
     "结点权值"
    ],
    "difficulty": "中等",
    "tags": [
     "2015真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2015-04",
    "paperQuestionNumber": 4,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "平衡二叉树",
    "type": "choice",
    "question": "现有一棵无重复关键字的平衡二叉树（AVL树），对其进行中序遍历可得到一个降序序列。下列关于该平衡二叉树的叙述中，正确的是",
    "options": [
     "A. 根结点的度一定为2",
     "B. 树中最小元素一定是叶结点",
     "C. 最后插入的元素一定是叶结点",
     "D. 树中最大元素一定无左子树"
    ],
    "correctAnswer": "D",
    "explanation": "中序遍历得降序，说明左子树的值大于根、右子树的值小于根。最大元素是“最左”的结点，它一定没有左子树（D 对）。只有两个结点时根的度为 1（A 错）；最小元素在最右，可能还有左子树而非叶结点（B 错）；插入后可能发生旋转，最后插入的元素不一定是叶结点（C 错）。",
    "keyPoints": [
     "AVL树",
     "中序序列"
    ],
    "difficulty": "中等",
    "tags": [
     "2015真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2015-05",
    "paperQuestionNumber": 5,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "图-深度优先遍历",
    "type": "choice",
    "question": "设有向图 $G = (V, E)$，顶点集 $V = \\{v_0, v_1, v_2, v_3\\}$，边集 $E = \\{⟨v_0, v_1⟩, ⟨v_0, v_2⟩, ⟨v_0, v_3⟩, ⟨v_1, v_3⟩\\}$。若从顶点 $v_0$ 开始对图进行深度优先遍历，则可能得到的不同遍历序列个数是",
    "options": [
     "A. 2",
     "B. 3",
     "C. 4",
     "D. 5"
    ],
    "correctAnswer": "D",
    "explanation": "从 $v_0$ 出发，三个邻接点 $v_1,v_2,v_3$ 的访问顺序可以不同，且 $v_1$ 之后会先访问 $v_3$。可能序列：$v_0v_1v_3v_2$、$v_0v_2v_1v_3$、$v_0v_2v_3v_1$、$v_0v_3v_1v_2$、$v_0v_3v_2v_1$，共 5 种。",
    "keyPoints": [
     "DFS序列个数"
    ],
    "difficulty": "简单",
    "tags": [
     "2015真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2015-06",
    "paperQuestionNumber": 6,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "图-最小生成树",
    "type": "choice",
    "question": "求下面带权图的最小（代价）生成树时，可能是克鲁斯卡尔（Kruskal）算法第2次选中但不是普里姆（Prim）算法（从 $v_4$ 开始）第2次选中的边是\n\n【图】带权无向图，4 个顶点：v1（左上）、v2（右上）、v3（左下）、v4（右下）。边及权值：(v1,v2)=10，(v1,v3)=8，(v2,v4)=11，(v3,v4)=8，对角线 (v1,v4)=5，对角线 (v2,v3)=8。",
    "options": [
     "A. $(v_1, v_3)$",
     "B. $(v_1, v_4)$",
     "C. $(v_2, v_3)$",
     "D. $(v_3, v_4)$"
    ],
    "correctAnswer": "C",
    "explanation": "Kruskal 第 1 次选权最小的 $(v_1,v_4)=5$，第 2 次可在三条权为 8 的边 $(v_1,v_3)$、$(v_3,v_4)$、$(v_2,v_3)$ 中任选。Prim 从 $v_4$ 出发，第 1 次选 $(v_4,v_1)$，第 2 次只能选与 $\\{v_1,v_4\\}$ 相连的最小边，即 $(v_1,v_3)$ 或 $(v_3,v_4)$。因此只有 $(v_2,v_3)$ 满足题意。",
    "keyPoints": [
     "Kruskal算法",
     "Prim算法"
    ],
    "difficulty": "中等",
    "tags": [
     "2015真题",
     "408",
     "数据结构"
    ],
    "hasFigure": true
   },
   {
    "id": "408-2015-07",
    "paperQuestionNumber": 7,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "查找-折半查找",
    "type": "choice",
    "question": "下列选项中，不能构成折半查找中关键字比较序列的是",
    "options": [
     "A. 500, 200, 450, 180",
     "B. 500, 450, 200, 180",
     "C. 180, 500, 200, 450",
     "D. 180, 200, 500, 450"
    ],
    "correctAnswer": "A",
    "explanation": "折半查找的比较序列中，每次比较后待查区间会缩小到某一侧，后续关键字必须落在当前区间内。A：与 500 比较后去左边（<500），与 200 比较后去右边（200～500），与 450 比较后去左边（200～450），而 180 不在该区间内，矛盾。其余选项都能找到对应的判定树路径。",
    "keyPoints": [
     "折半查找判定树",
     "比较序列"
    ],
    "difficulty": "中等",
    "tags": [
     "2015真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2015-08",
    "paperQuestionNumber": 8,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "串-KMP算法",
    "type": "choice",
    "question": "已知字符串 $s$ 为“abaabaabacacaabaabcc”，模式串 $t$ 为“abaabc”。采用KMP算法进行匹配，第一次出现“失配”（$s[i] \\ne t[j]$）时，$i = j = 5$，则下次开始匹配时，$i$ 和 $j$ 的值分别是",
    "options": [
     "A. $i = 1, j = 0$",
     "B. $i = 5, j = 0$",
     "C. $i = 5, j = 2$",
     "D. $i = 6, j = 2$"
    ],
    "correctAnswer": "C",
    "explanation": "KMP 失配时主串指针 i 不回溯，模式串指针 j 回退到 next[j]。模式 abaabc 中 t[0..4]=abaab 的最长相等前后缀为 ab，长度 2，所以 next[5]=2，下次从 i=5、j=2 开始比较。",
    "keyPoints": [
     "KMP",
     "next数组"
    ],
    "difficulty": "中等",
    "tags": [
     "2015真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2015-09",
    "paperQuestionNumber": 9,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "排序-基数排序",
    "type": "choice",
    "question": "下列排序算法中，元素的移动次数与关键字的初始排列次序无关的是",
    "options": [
     "A. 直接插入排序",
     "B. 起泡排序",
     "C. 基数排序",
     "D. 快速排序"
    ],
    "correctAnswer": "C",
    "explanation": "基数排序每一趟都要把全部元素分配到桶中再收集，元素的移动次数只与元素个数和趟数有关，与初始排列无关。插入、起泡、快速排序的移动次数都随初始序列变化。",
    "keyPoints": [
     "基数排序",
     "移动次数"
    ],
    "difficulty": "简单",
    "tags": [
     "2015真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2015-10",
    "paperQuestionNumber": 10,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "排序-堆排序",
    "type": "choice",
    "question": "已知小根堆为8，15，10，21，34，16，12，删除关键字8之后需重建堆，在此过程中，关键字之间的比较次数是",
    "options": [
     "A. 1",
     "B. 2",
     "C. 3",
     "D. 4"
    ],
    "correctAnswer": "C",
    "explanation": "删去 8 后把最后的 12 移到堆顶：12,15,10,21,34,16。下滤：先比较两孩子 15 与 10（1 次），再将较小的 10 与 12 比较（2 次），交换；12 移到 10 原位置后只有一个孩子 16，比较 12 与 16（3 次），不再交换。共 3 次。",
    "keyPoints": [
     "小根堆",
     "删除堆顶",
     "比较次数"
    ],
    "difficulty": "中等",
    "tags": [
     "2015真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2015-11",
    "paperQuestionNumber": 11,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "排序-希尔排序",
    "type": "choice",
    "question": "希尔排序的组内排序采用的是",
    "options": [
     "A. 直接插入排序",
     "B. 折半插入排序",
     "C. 快速排序",
     "D. 归并排序"
    ],
    "correctAnswer": "A",
    "explanation": "希尔排序按增量把序列分成若干子序列，每个子序列内部用直接插入排序，随着增量减小，序列越来越有序，最后增量为 1 时做一次整体的直接插入排序。",
    "keyPoints": [
     "希尔排序"
    ],
    "difficulty": "简单",
    "tags": [
     "2015真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2015-12",
    "paperQuestionNumber": 12,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "计算机系统概述",
    "type": "choice",
    "question": "计算机硬件能够直接执行的是\n\nⅠ．机器语言程序\n\nⅡ．汇编语言程序\n\nⅢ．硬件描述语言程序",
    "options": [
     "A. 仅Ⅰ",
     "B. 仅Ⅰ、Ⅱ",
     "C. 仅Ⅰ、Ⅲ",
     "D. Ⅰ、Ⅱ、Ⅲ"
    ],
    "correctAnswer": "A",
    "explanation": "硬件只能识别并直接执行机器语言（二进制指令）程序。汇编语言程序要经汇编器翻译成机器语言；硬件描述语言（如 Verilog）用来描述和设计电路，需综合成硬件，不是可执行程序。",
    "keyPoints": [
     "机器语言",
     "汇编语言"
    ],
    "difficulty": "简单",
    "tags": [
     "2015真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2015-13",
    "paperQuestionNumber": 13,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "数据表示-补码",
    "type": "choice",
    "question": "由3个“1”和5个“0”组成的8位二进制补码，能表示的最小整数是",
    "options": [
     "A. $-126$",
     "B. $-125$",
     "C. $-32$",
     "D. $-3$"
    ],
    "correctAnswer": "B",
    "explanation": "补码负数中，数值位中的“1”越靠低位，表示的数越小。符号位为 1，剩下两个 1 放在最低两位：10000011，其真值为 $-128+3=-125$。",
    "keyPoints": [
     "补码",
     "最小值"
    ],
    "difficulty": "简单",
    "tags": [
     "2015真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2015-14",
    "paperQuestionNumber": 14,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "浮点数运算",
    "type": "choice",
    "question": "下列有关浮点数加减运算的叙述中，正确的是\n\nⅠ．对阶操作不会引起阶码上溢或下溢\n\nⅡ．右规和尾数舍入都可能引起阶码上溢\n\nⅢ．左规时可能引起阶码下溢\n\nⅣ．尾数溢出时结果不一定溢出",
    "options": [
     "A. 仅Ⅱ、Ⅲ",
     "B. 仅Ⅰ、Ⅱ、Ⅳ",
     "C. 仅Ⅰ、Ⅲ、Ⅳ",
     "D. Ⅰ、Ⅱ、Ⅲ、Ⅳ"
    ],
    "correctAnswer": "D",
    "explanation": "对阶是小阶向大阶看齐，阶码不会超过原有的大阶，不会溢出（Ⅰ对）；右规和尾数舍入可能使阶码加 1，导致上溢（Ⅱ对）；左规使阶码减小，可能下溢（Ⅲ对）；尾数溢出时可通过右规调整，只有右规后阶码上溢结果才溢出（Ⅳ对）。四项都正确。",
    "keyPoints": [
     "对阶",
     "规格化",
     "阶码溢出"
    ],
    "difficulty": "中等",
    "tags": [
     "2015真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2015-15",
    "paperQuestionNumber": 15,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "Cache-直接映射",
    "type": "choice",
    "question": "假定主存地址为32位，按字节编址，主存和Cache之间采用直接映射方式，主存块大小为4个字，每字32位，采用回写（Write Back）方式，则能存放4K字数据的Cache的总容量的位数至少是",
    "options": [
     "A. 146K",
     "B. 147K",
     "C. 148K",
     "D. 158K"
    ],
    "correctAnswer": "C",
    "explanation": "块大小 4 字×4B=16B，块内地址 4 位；4K 字共 1K 行，行号 10 位；标记 $32-10-4=18$ 位。每行：数据 128 位 + 标记 18 位 + 有效位 1 位 + 回写所需修改位 1 位 = 148 位，总容量 $1\\text{K}\\times148=148\\text{K}$ 位。",
    "keyPoints": [
     "Cache容量计算",
     "标记位",
     "脏位"
    ],
    "difficulty": "中等",
    "tags": [
     "2015真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2015-16",
    "paperQuestionNumber": 16,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "存储层次-Cache与TLB",
    "type": "choice",
    "question": "假定编译器将赋值语句“`x = x + 3;`”转换为指令“`add xaddr, 3`”，其中，xaddr是x对应的存储单元地址。若执行该指令的计算机采用页式虚拟存储管理方式，并配有相应的TLB，且Cache使用直写（Write Through）方式，则完成该指令功能需要访问主存的次数至少是",
    "options": [
     "A. 0",
     "B. 1",
     "C. 2",
     "D. 3"
    ],
    "correctAnswer": "B",
    "explanation": "最好情况：TLB 命中，无须访存查页表；读 x 时 Cache 命中，不访问主存。但 Cache 采用直写方式，写回 x 时必须同时写主存，所以至少访问主存 1 次。",
    "keyPoints": [
     "直写",
     "TLB",
     "访存次数"
    ],
    "difficulty": "中等",
    "tags": [
     "2015真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2015-17",
    "paperQuestionNumber": 17,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "存储器-RAM",
    "type": "choice",
    "question": "下列存储器中，在工作期间需要周期性刷新的是",
    "options": [
     "A. SRAM",
     "B. SDRAM",
     "C. ROM",
     "D. FLASH"
    ],
    "correctAnswer": "B",
    "explanation": "SDRAM（同步动态 RAM）属于 DRAM，靠电容存储电荷，需要周期性刷新。SRAM 用触发器存储，ROM 与 Flash 是非易失存储器，都不需要刷新。",
    "keyPoints": [
     "DRAM刷新"
    ],
    "difficulty": "简单",
    "tags": [
     "2015真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2015-18",
    "paperQuestionNumber": 18,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "存储器-多体交叉",
    "type": "choice",
    "question": "某计算机使用4体交叉编址存储器，假定在存储器总线上出现的主存地址（十进制）序列为8005，8006，8007，8008，8001，8002，8003，8004，8000，则可能发生访存冲突的地址对是",
    "options": [
     "A. 8004和8008",
     "B. 8002和8007",
     "C. 8001和8008",
     "D. 8000和8004"
    ],
    "correctAnswer": "D",
    "explanation": "4 体低位交叉时体号 = 地址 mod 4。同一体在一个存取周期内（相邻的 4 次访问内）被再次访问就会冲突。序列体号依次为 1,2,3,0,1,2,3,0,0，最后 8004 与 8000 相邻且都在 0 号体，会发生冲突；8004 与 8008 相隔 4 次访问则不冲突。",
    "keyPoints": [
     "低位交叉编址",
     "访存冲突"
    ],
    "difficulty": "中等",
    "tags": [
     "2015真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2015-19",
    "paperQuestionNumber": 19,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "总线-总线定时",
    "type": "choice",
    "question": "下列有关总线定时的叙述中，错误的是",
    "options": [
     "A. 异步通信方式中，全互锁协议的速度最慢",
     "B. 异步通信方式中，非互锁协议的可靠性最差",
     "C. 同步通信方式中，同步时钟信号可由各设备提供",
     "D. 半同步通信方式中，握手信号的采样由同步时钟控制"
    ],
    "correctAnswer": "C",
    "explanation": "同步通信方式中，各部件使用由总线控制器统一提供的公共时钟，而不是由各设备各自提供，C 错。全互锁握手次数最多因此最慢、非互锁可靠性最差、半同步方式用时钟采样握手信号，这些都正确。",
    "keyPoints": [
     "同步通信",
     "异步通信"
    ],
    "difficulty": "简单",
    "tags": [
     "2015真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2015-20",
    "paperQuestionNumber": 20,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "外存-磁盘",
    "type": "choice",
    "question": "若磁盘转速为7200转/分，平均寻道时间为8 ms，每个磁道包含1000个扇区，则访问一个扇区的平均存取时间大约是",
    "options": [
     "A. 8.1 ms",
     "B. 12.2 ms",
     "C. 16.3 ms",
     "D. 20.5 ms"
    ],
    "correctAnswer": "B",
    "explanation": "转一圈 $60/7200\\approx8.33$ ms，平均旋转延迟约 4.17 ms；读一个扇区的传输时间 $8.33/1000\\approx0.008$ ms。平均存取时间 $\\approx8+4.17+0.01\\approx12.2$ ms。",
    "keyPoints": [
     "平均存取时间"
    ],
    "difficulty": "简单",
    "tags": [
     "2015真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2015-21",
    "paperQuestionNumber": 21,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "I/O方式-中断",
    "type": "choice",
    "question": "在采用中断I/O方式控制打印输出的情况下，CPU和打印控制接口中的I/O端口之间交换的信息不可能是",
    "options": [
     "A. 打印字符",
     "B. 主存地址",
     "C. 设备状态",
     "D. 控制命令"
    ],
    "correctAnswer": "B",
    "explanation": "中断方式下 CPU 通过 I/O 端口向打印机接口写入要打印的字符和控制命令，并读取设备状态。主存地址是 DMA 方式中 CPU 要预先送给 DMA 控制器的信息，中断方式下不需要交给接口。",
    "keyPoints": [
     "中断I/O",
     "I/O端口"
    ],
    "difficulty": "简单",
    "tags": [
     "2015真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2015-22",
    "paperQuestionNumber": 22,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "中断与异常",
    "type": "choice",
    "question": "内部异常（内中断）可分为故障（fault）、陷阱（trap）和终止（abort）三类。下列有关内部异常的叙述中，错误的是",
    "options": [
     "A. 内部异常的产生与当前执行指令相关",
     "B. 内部异常的检测由CPU内部逻辑实现",
     "C. 内部异常的响应发生在指令执行过程中",
     "D. 内部异常处理后返回到发生异常的指令继续执行"
    ],
    "correctAnswer": "D",
    "explanation": "内部异常由当前指令执行引起，由 CPU 内部检测，并在指令执行过程中响应，A、B、C 正确。处理后的返回点不尽相同：故障（如缺页）返回发生异常的指令重新执行，陷阱返回下一条指令，终止则无法返回。D 说法过于绝对，错误。",
    "keyPoints": [
     "故障",
     "陷阱",
     "终止"
    ],
    "difficulty": "中等",
    "tags": [
     "2015真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2015-23",
    "paperQuestionNumber": 23,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "中断处理",
    "type": "choice",
    "question": "处理外部中断时，应该由操作系统保存的是",
    "options": [
     "A. 程序计数器（PC）的内容",
     "B. 通用寄存器的内容",
     "C. 快表（TLB）中的内容",
     "D. Cache中的内容"
    ],
    "correctAnswer": "B",
    "explanation": "外部中断响应时，PC 和程序状态字等断点信息由硬件（中断隐指令）自动保存；进入中断处理程序后，由操作系统保存通用寄存器等现场。TLB 和 Cache 的内容不需要保存。",
    "keyPoints": [
     "现场保护",
     "通用寄存器"
    ],
    "difficulty": "简单",
    "tags": [
     "2015真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2015-24",
    "paperQuestionNumber": 24,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "中断与用户态",
    "type": "choice",
    "question": "假定下列指令已装入指令寄存器，则执行时不可能导致CPU从用户态变为内核态（系统态）的是",
    "options": [
     "A. DIV R0，R1；（R0）/（R1）→R0",
     "B. INT n；产生软中断",
     "C. NOT R0；寄存器R0的内容取非",
     "D. MOV R0，addr；把地址addr处的内存数据放入寄存器R0中"
    ],
    "correctAnswer": "C",
    "explanation": "DIV 可能因除数为 0 产生异常；INT n 是软中断，主动陷入内核；MOV 访存可能产生缺页等异常。NOT R0 只对寄存器取反，不访存也不会产生异常，不可能引起态的转换。",
    "keyPoints": [
     "用户态到内核态",
     "异常"
    ],
    "difficulty": "简单",
    "tags": [
     "2015真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2015-25",
    "paperQuestionNumber": 25,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "进程管理-进程状态",
    "type": "choice",
    "question": "下列选项中，会导致进程从执行态变为就绪态的事件是",
    "options": [
     "A. 执行P（wait）操作",
     "B. 申请内存失败",
     "C. 启动I/O设备",
     "D. 被高优先级进程抢占"
    ],
    "correctAnswer": "D",
    "explanation": "被更高优先级的进程抢占时，进程仍具备运行条件，只是失去了 CPU，因此从执行态回到就绪态。执行 P 操作申请不到资源、申请内存失败、启动 I/O 后等待，都使进程进入阻塞态。",
    "keyPoints": [
     "执行态到就绪态",
     "抢占"
    ],
    "difficulty": "简单",
    "tags": [
     "2015真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2015-26",
    "paperQuestionNumber": 26,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "死锁-避免与检测",
    "type": "choice",
    "question": "若系统S1采用死锁避免方法，S2采用死锁检测方法。下列叙述中，正确的是\n\nⅠ．S1会限制用户申请资源的顺序，而S2不会\n\nⅡ．S1需要进程运行所需资源总量信息，而S2不需要\n\nⅢ．S1不会给可能导致死锁的进程分配资源，而S2会",
    "options": [
     "A. 仅Ⅰ、Ⅱ",
     "B. 仅Ⅱ、Ⅲ",
     "C. 仅Ⅰ、Ⅲ",
     "D. Ⅰ、Ⅱ、Ⅲ"
    ],
    "correctAnswer": "B",
    "explanation": "限制资源申请顺序是死锁预防中的有序分配法，死锁避免并不限制（Ⅰ错）。银行家算法等避免方法需要预先知道各进程的最大需求（Ⅱ对）；避免方法只在分配后仍安全时才分配，检测方法则照常分配、事后检测（Ⅲ对）。",
    "keyPoints": [
     "死锁避免",
     "死锁检测"
    ],
    "difficulty": "中等",
    "tags": [
     "2015真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2015-27",
    "paperQuestionNumber": 27,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "虚拟内存-LRU",
    "type": "choice",
    "question": "系统为某进程分配了4个页框，该进程已访问的页号序列为2，0，2，9，3，4，2，8，2，4，8，4，5。若进程要访问的下一页的页号为7，依据LRU算法，应淘汰页的页号是",
    "options": [
     "A. 2",
     "B. 3",
     "C. 4",
     "D. 8"
    ],
    "correctAnswer": "A",
    "explanation": "访问序列最后几次为 …2,8,2,4,8,4,5，内存中的 4 页是 2、8、4、5。按最近一次访问时间，5、4、8 都比 2 更近（2 最后一次出现在倒数第 5 个位置），所以 LRU 淘汰页 2。",
    "keyPoints": [
     "LRU置换"
    ],
    "difficulty": "简单",
    "tags": [
     "2015真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2015-28",
    "paperQuestionNumber": 28,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "I/O管理-磁盘缓冲",
    "type": "choice",
    "question": "在系统内存中设置磁盘缓冲区的主要目的是",
    "options": [
     "A. 减少磁盘I/O次数",
     "B. 减少平均寻道时间",
     "C. 提高磁盘数据可靠性",
     "D. 实现设备无关性"
    ],
    "correctAnswer": "A",
    "explanation": "磁盘高速缓存把磁盘中常用的数据保存在内存，再次访问时直接从内存获取，主要目的是减少磁盘 I/O 次数，缓和 CPU 与磁盘速度不匹配的问题。",
    "keyPoints": [
     "磁盘缓冲区"
    ],
    "difficulty": "简单",
    "tags": [
     "2015真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2015-29",
    "paperQuestionNumber": 29,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "文件管理-混合索引",
    "type": "choice",
    "question": "在文件的索引结点中存放直接索引指针10个，一级和二级索引指针各1个。磁盘块大小为1KB，每个索引指针占4个字节。若某文件的索引结点已在内存中，则把该文件偏移量（按字节编址）为1234和307400处所在的磁盘块读入内存，需访问的磁盘块个数分别是",
    "options": [
     "A. 1、2",
     "B. 1、3",
     "C. 2、3",
     "D. 2、4"
    ],
    "correctAnswer": "B",
    "explanation": "每块 1KB，每块可存 256 个指针。偏移 1234 在逻辑块 1，属直接索引，只需读 1 个数据块。偏移 307400 在逻辑块 $\\lfloor307400/1024\\rfloor=300$，直接索引覆盖 0～9，一级索引覆盖 10～265，300 落在二级索引范围，需读两级索引块和 1 个数据块，共 3 个。",
    "keyPoints": [
     "直接索引",
     "二级索引",
     "访问磁盘次数"
    ],
    "difficulty": "中等",
    "tags": [
     "2015真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2015-30",
    "paperQuestionNumber": 30,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "虚拟内存-页面分配策略",
    "type": "choice",
    "question": "在请求分页系统中，页面分配策略与页面置换策略不能组合使用的是",
    "options": [
     "A. 可变分配，全局置换",
     "B. 可变分配，局部置换",
     "C. 固定分配，全局置换",
     "D. 固定分配，局部置换"
    ],
    "correctAnswer": "C",
    "explanation": "固定分配要求进程的页框数保持不变，而全局置换会从其他进程中抢占页框，使页框数改变，二者矛盾，不能组合。其余三种组合都可以使用。",
    "keyPoints": [
     "固定分配",
     "全局置换"
    ],
    "difficulty": "简单",
    "tags": [
     "2015真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2015-31",
    "paperQuestionNumber": 31,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "文件管理-位示图",
    "type": "choice",
    "question": "文件系统用位图法表示磁盘空间的分配情况，位图存于磁盘的32～127号块中，每个盘块占1024个字节，盘块和块内字节均从0开始编号。假设要释放的盘块号为409612，则位图中要修改的位所在的盘块号和块内字节序号分别是",
    "options": [
     "A. 81、1",
     "B. 81、2",
     "C. 82、1",
     "D. 82、2"
    ],
    "correctAnswer": "C",
    "explanation": "盘块 409612 对应位图中的第 409612 位，位于第 $\\lfloor409612/8\\rfloor=51201$ 个字节；每块 1024 字节，$51201=50\\times1024+1$，即位图第 50 块的第 1 号字节。位图从 32 号块开始，所以盘块号 $32+50=82$，块内字节序号 1。",
    "keyPoints": [
     "位示图",
     "盘块号计算"
    ],
    "difficulty": "中等",
    "tags": [
     "2015真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2015-32",
    "paperQuestionNumber": 32,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "I/O管理-磁盘调度",
    "type": "choice",
    "question": "某硬盘有200个磁道（最外侧磁道号为0），磁道访问请求序列为：130，42，180，15，199，当前磁头位于第58号磁道并从外侧向内侧移动。按照SCAN调度方法处理完上述请求后，磁头移过的磁道数是",
    "options": [
     "A. 208",
     "B. 287",
     "C. 325",
     "D. 382"
    ],
    "correctAnswer": "C",
    "explanation": "SCAN 由 58 向内（磁道号增大）移动，依次服务 130、180、199，到达最内侧后反向服务 42、15。移动距离 $(199-58)+(199-15)=141+184=325$。",
    "keyPoints": [
     "SCAN算法",
     "寻道距离"
    ],
    "difficulty": "中等",
    "tags": [
     "2015真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2015-33",
    "paperQuestionNumber": 33,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "应用层-电子邮件",
    "type": "choice",
    "question": "通过POP3协议接收邮件时，使用的传输层服务类型是",
    "options": [
     "A. 无连接不可靠的数据传输服务",
     "B. 无连接可靠的数据传输服务",
     "C. 有连接不可靠的数据传输服务",
     "D. 有连接可靠的数据传输服务"
    ],
    "correctAnswer": "D",
    "explanation": "POP3 基于 TCP（端口 110），而 TCP 提供面向连接的可靠数据传输服务。",
    "keyPoints": [
     "POP3",
     "TCP"
    ],
    "difficulty": "简单",
    "tags": [
     "2015真题",
     "408",
     "计算机网络"
    ]
   },
   {
    "id": "408-2015-34",
    "paperQuestionNumber": 34,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "物理层-编码",
    "type": "choice",
    "question": "使用两种编码方案对比特流01100111进行编码的结果如下图所示，编码1和编码2分别是\n\n【图】比特流为 0 1 1 0 0 1 1 1（8 个比特周期）。编码1在每个比特周期内电平不变，依次为：低、高、高、低、低、高、高、高。编码2在每个比特周期中间都有跳变，各比特周期（前半/后半）电平依次为：低/高、高/低、高/低、低/高、低/高、高/低、高/低、高/低。",
    "options": [
     "A. NRZ和曼彻斯特编码",
     "B. NRZ和差分曼彻斯特编码",
     "C. NRZI和曼彻斯特编码",
     "D. NRZI和差分曼彻斯特编码"
    ],
    "correctAnswer": "A",
    "explanation": "编码1每个比特周期内电平不变，高电平表示 1、低电平表示 0，是不归零编码 NRZ（NRZI 是遇 1 或遇 0 翻转，并非按电平表示）。编码2每位中间都跳变，且每个比特都由固定的跳变方向表示（前高后低为 1、前低后高为 0），与前一位无关，是曼彻斯特编码。",
    "keyPoints": [
     "NRZ",
     "曼彻斯特编码"
    ],
    "difficulty": "简单",
    "tags": [
     "2015真题",
     "408",
     "计算机网络"
    ],
    "hasFigure": true
   },
   {
    "id": "408-2015-35",
    "paperQuestionNumber": 35,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "数据链路层-滑动窗口",
    "type": "choice",
    "question": "主机甲通过128 kbps卫星链路，采用滑动窗口协议向主机乙发送数据，链路单向传播延迟为250 ms，帧长为1000字节。不考虑确认帧的开销，为使链路利用率不小于80%，帧序号的比特数至少是",
    "options": [
     "A. 3",
     "B. 4",
     "C. 7",
     "D. 8"
    ],
    "correctAnswer": "B",
    "explanation": "发送一帧需 $8000\\text{b}/128\\text{kbps}=62.5$ ms，一个发送周期为 $62.5+2\\times250=562.5$ ms。要使利用率 ≥80%，需 $W\\times62.5\\ge0.8\\times562.5$，得 $W\\ge7.2$，即窗口至少 8 帧。按 GBN 需 $2^n-1\\ge8$，或按 SR 需 $2^{n-1}\\ge8$，n 至少都为 4。",
    "keyPoints": [
     "信道利用率",
     "帧序号位数"
    ],
    "difficulty": "中等",
    "tags": [
     "2015真题",
     "408",
     "计算机网络"
    ]
   },
   {
    "id": "408-2015-36",
    "paperQuestionNumber": 36,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "数据链路层-CSMA/CD",
    "type": "choice",
    "question": "下列关于CSMA/CD协议的叙述中，错误的是",
    "options": [
     "A. 边发送数据帧，边检测是否发生冲突",
     "B. 适用于无线网络，以实现无线链路共享",
     "C. 需要根据网络跨距和数据传输速率限定最小帧长",
     "D. 当信号传播延迟趋近0时，信道利用率趋近100%"
    ],
    "correctAnswer": "B",
    "explanation": "无线环境中站点难以边发送边检测冲突（还有隐蔽站问题），无线局域网使用的是 CSMA/CA，B 错误。CSMA/CD 边发边检测、需按跨距和速率规定最小帧长，传播时延趋于 0 时冲突几乎不发生，利用率趋于 100%。",
    "keyPoints": [
     "CSMA/CD",
     "最小帧长"
    ],
    "difficulty": "简单",
    "tags": [
     "2015真题",
     "408",
     "计算机网络"
    ]
   },
   {
    "id": "408-2015-37",
    "paperQuestionNumber": 37,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "数据链路层-交换机",
    "type": "choice",
    "question": "下列关于交换机的叙述中，正确的是",
    "options": [
     "A. 以太网交换机本质上是一种多端口网桥",
     "B. 通过交换机互连的一组工作站构成一个冲突域",
     "C. 交换机每个端口所连网络构成一个独立的广播域",
     "D. 以太网交换机可实现采用不同网络层协议的网络互联"
    ],
    "correctAnswer": "A",
    "explanation": "以太网交换机工作在数据链路层，本质是多端口网桥（A 对）。交换机每个端口是一个独立的冲突域（B 错），但所有端口默认同属一个广播域（C 错）；它不能互连使用不同网络层协议的网络，那需要路由器（D 错）。",
    "keyPoints": [
     "交换机",
     "冲突域",
     "广播域"
    ],
    "difficulty": "简单",
    "tags": [
     "2015真题",
     "408",
     "计算机网络"
    ]
   },
   {
    "id": "408-2015-38",
    "paperQuestionNumber": 38,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "网络层-路由表查找",
    "type": "choice",
    "question": "某路由器的路由表如下表所示：\n\n| 目的网络 | 下一跳 | 接口 |\n|---|---|---|\n| 169.96.40.0/23 | 176.1.1.1 | S1 |\n| 169.96.40.0/25 | 176.2.2.2 | S2 |\n| 169.96.40.0/27 | 176.3.3.3 | S3 |\n| 0.0.0.0/0 | 176.4.4.4 | S4 |\n\n若路由器收到一个目的地址为169.96.40.5的IP分组，则转发该IP分组的接口是",
    "options": [
     "A. S1",
     "B. S2",
     "C. S3",
     "D. S4"
    ],
    "correctAnswer": "C",
    "explanation": "169.96.40.5 同时匹配 /23（40.0～41.255）、/25（40.0～40.127）、/27（40.0～40.31）以及默认路由，按最长前缀匹配选 /27，从 S3 转发。",
    "keyPoints": [
     "最长前缀匹配"
    ],
    "difficulty": "简单",
    "tags": [
     "2015真题",
     "408",
     "计算机网络"
    ]
   },
   {
    "id": "408-2015-39",
    "paperQuestionNumber": 39,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "传输层-TCP流量与拥塞控制",
    "type": "choice",
    "question": "主机甲和主机乙新建一个TCP连接，甲的拥塞控制初始阈值为32KB，甲向乙始终以MSS=1KB大小的段发送数据，并一直有数据发送；乙为该连接分配16KB接收缓存，并对每个数据段进行确认，忽略段传输延迟。若乙收到的数据全部存入缓存，不被取走，则甲从连接建立成功时刻起，未发生超时的情况下，经过4个RTT后，甲的发送窗口是",
    "options": [
     "A. 1KB",
     "B. 8KB",
     "C. 16KB",
     "D. 32KB"
    ],
    "correctAnswer": "A",
    "explanation": "慢开始阶段 cwnd 每个 RTT 翻倍：1,2,4,8，第 4 个 RTT 后 cwnd=16KB（未超门限 32KB）。4 个 RTT 内乙共收到 $1+2+4+8=15$KB，全部留在缓存中，接收窗口只剩 $16-15=1$KB。发送窗口 = min(16,1)=1KB。",
    "keyPoints": [
     "慢开始",
     "接收窗口",
     "发送窗口"
    ],
    "difficulty": "中等",
    "tags": [
     "2015真题",
     "408",
     "计算机网络"
    ]
   },
   {
    "id": "408-2015-40",
    "paperQuestionNumber": 40,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "应用层-HTTP",
    "type": "choice",
    "question": "某浏览器发出的HTTP请求报文如下：\n\n```http\nGET /index.html HTTP/1.1\nHost: www.test.edu.cn\nConnection: Close\nCookie: 123456\n```\n\n下列叙述中，错误的是",
    "options": [
     "A. 该浏览器请求浏览index.html",
     "B. index.html存放在www.test.edu.cn上",
     "C. 该浏览器请求使用持续连接",
     "D. 该浏览器曾经浏览过www.test.edu.cn"
    ],
    "correctAnswer": "C",
    "explanation": "首部 Connection: Close 表示请求结束后关闭连接，即使用非持续连接，C 错。请求行表明请求 index.html，Host 指出服务器为 www.test.edu.cn；带有 Cookie 说明浏览器以前访问过该网站并获得了 Cookie。",
    "keyPoints": [
     "HTTP请求报文",
     "持续连接",
     "Cookie"
    ],
    "difficulty": "简单",
    "tags": [
     "2015真题",
     "408",
     "计算机网络"
    ]
   },
   {
    "id": "408-2015-41",
    "paperQuestionNumber": 41,
    "score": 15,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "线性表-链表算法",
    "type": "analysis",
    "question": "（15分）用单链表保存 $m$ 个整数，结点的结构为：`[data | link]`，且 $|\\text{data}| \\le n$（$n$ 为正整数）。现要求设计一个时间复杂度尽可能高效的算法，对于链表中data的绝对值相等的结点，仅保留第一次出现的结点而删除其余绝对值相等的结点。例如，若给定的单链表head如下：\n\nhead → 头结点 → 21 → −15 → −15 → −7 → 15 → ∧\n\n则删除结点后的head为：\n\nhead → 头结点 → 21 → −15 → −7 → ∧\n\n要求：\n\n（1）给出算法的基本设计思想。\n\n（2）使用C或C++语言，给出单链表结点的数据类型定义。\n\n（3）根据设计思想，采用C或C++语言描述算法，关键之处给出注释。\n\n（4）说明你所设计算法的时间复杂度和空间复杂度。",
    "correctAnswer": "开一个大小为 n+1 的标记数组 q（初值全 0），一趟扫描链表：若 q[|data|]=0 则保留结点并置 1，否则删除该结点。时间复杂度 $O(m)$，空间复杂度 $O(n)$。",
    "explanation": "由于 $|data|\\le n$，可以用数组下标直接记录某个绝对值是否出现过，用 $O(n)$ 的辅助空间把判重降到 $O(1)$，从而一趟扫描完成删除。",
    "steps": [
     "（1）基本设计思想：申请长度为 n+1 的辅助数组 q，元素初值为 0。用指针 p 指向当前结点的前驱（从头结点开始），依次检查 p 的后继结点：令 $m=|p\\to link\\to data|$，若 q[m]==0，说明该绝对值首次出现，置 q[m]=1 并让 p 后移；否则说明重复，删除 p 的后继结点并释放，p 不动。扫描到表尾结束。",
     "（2）结点类型定义：\n```c\ntypedef struct node {\n    int data;\n    struct node *link;\n} NODE, *PNODE;\n```",
     "（3）算法实现：\n```c\n#include <stdlib.h>\nvoid DeleteDupAbs(PNODE head, int n) {\n    int *q = (int *)calloc(n + 1, sizeof(int)); // 标记数组, 初值全0\n    PNODE p = head, r;                          // p 指向待检结点的前驱\n    while (p->link != NULL) {\n        int m = p->link->data;\n        if (m < 0) m = -m;                      // 取绝对值\n        if (q[m] == 0) {                        // 首次出现: 标记并保留\n            q[m] = 1;\n            p = p->link;\n        } else {                                // 重复出现: 删除该结点\n            r = p->link;\n            p->link = r->link;\n            free(r);\n        }\n    }\n    free(q);\n}\n```",
     "（4）复杂度：链表只扫描一趟，每个结点的判重和删除都是 $O(1)$，时间复杂度 $O(m)$；辅助数组长度 n+1，空间复杂度 $O(n)$。"
    ],
    "keyPoints": [
     "单链表删除",
     "空间换时间",
     "辅助标记数组"
    ],
    "difficulty": "中等",
    "tags": [
     "2015真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2015-42",
    "paperQuestionNumber": 42,
    "score": 8,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "图-邻接矩阵",
    "type": "analysis",
    "question": "（8分）已知含有5个顶点的图 $G$ 如下图所示。\n\n【图】无向图，5 个顶点 0～4，边为：0–1、0–2、0–4、1–3、1–4、2–3、3–4。\n\n请回答下列问题。\n\n（1）写出图 $G$ 的邻接矩阵 $A$（行、列下标均从0开始）。\n\n（2）求 $A^2$，矩阵 $A^2$ 中位于0行3列元素值的含义是什么？\n\n（3）若已知具有 $n$（$n \\ge 2$）个顶点的图的邻接矩阵为 $B$，则 $B^m$（$2 \\le m \\le n$）中非零元素的含义是什么？",
    "correctAnswer": "（1）$A=\\begin{bmatrix}0&1&1&0&1\\\\1&0&0&1&1\\\\1&0&0&1&0\\\\0&1&1&0&1\\\\1&1&0&1&0\\end{bmatrix}$。（2）$A^2=\\begin{bmatrix}3&1&0&3&1\\\\1&3&2&1&2\\\\0&2&2&0&2\\\\3&1&0&3&1\\\\1&2&2&1&3\\end{bmatrix}$，0 行 3 列的 3 表示从顶点 0 到顶点 3 长度为 2 的路径有 3 条。（3）$B^m$ 中第 i 行第 j 列的非零元素表示从顶点 i 到顶点 j 长度为 m 的路径条数。",
    "explanation": "$A^2$ 的 $(i,j)$ 元素 $=\\sum_k a_{ik}a_{kj}$，每个非零项对应一个中间顶点 k 使 i–k–j 成为一条长为 2 的路径，所以它统计的是长为 2 的路径条数；归纳可推广到 $B^m$。",
    "steps": [
     "（1）由边 0–1、0–2、0–4、1–3、1–4、2–3、3–4 写出对称的邻接矩阵 $A=\\begin{bmatrix}0&1&1&0&1\\\\1&0&0&1&1\\\\1&0&0&1&0\\\\0&1&1&0&1\\\\1&1&0&1&0\\end{bmatrix}$。",
     "（2）按矩阵乘法计算 $A^2=\\begin{bmatrix}3&1&0&3&1\\\\1&3&2&1&2\\\\0&2&2&0&2\\\\3&1&0&3&1\\\\1&2&2&1&3\\end{bmatrix}$。例如 $(A^2)_{03}=a_{00}a_{03}+a_{01}a_{13}+a_{02}a_{23}+a_{03}a_{33}+a_{04}a_{43}=0+1+1+0+1=3$，对应路径 0–1–3、0–2–3、0–4–3，即从 0 到 3 长度为 2 的路径共 3 条。",
     "（3）由数学归纳，$(B^m)_{ij}=\\sum_k (B^{m-1})_{ik}B_{kj}$ 等于从顶点 i 到顶点 j 长度为 m 的路径条数，所以 $B^m$ 中的非零元素表示 i 到 j 存在长度为 m 的路径，其值为这类路径的条数。"
    ],
    "keyPoints": [
     "邻接矩阵",
     "矩阵乘方",
     "路径条数"
    ],
    "difficulty": "中等",
    "tags": [
     "2015真题",
     "408",
     "数据结构"
    ],
    "hasFigure": true
   },
   {
    "id": "408-2015-43",
    "paperQuestionNumber": 43,
    "score": 13,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "CPU-单总线数据通路",
    "type": "analysis",
    "question": "（13分）某16位计算机的主存按字节编址，存取单位为16位；采用16位定长指令字格式；CPU采用单总线结构，主要部分如下图所示。图中R0～R3为通用寄存器；T为暂存器；SR为移位寄存器，可实现直送（mov）、左移一位（left）和右移一位（right）3种操作，控制信号为SRop，SR的输出由信号SRout控制；ALU可实现直送A（mova）、A加B（add）、A减B（sub）、A与B（and）、A或B（or）、非A（not）、A加1（inc）7种操作，控制信号为ALUop。请回答下列问题。\n\n（1）图中哪些寄存器是程序员可见的？为何要设置暂存器T？\n\n（2）控制信号ALUop和SRop的位数至少各是多少？\n\n【图】单总线 CPU 数据通路：通用寄存器 R0～R3、MDR、PC 与 CPU 内总线双向相连，内总线数据可送入 MAR 和 IR，IR 的输出送控制部件（控制部件发出若干控制信号，图中以省略号表示），MAR、MDR 经主存总线与主存相连。内总线经一条连线送到暂存器 T 的输入端，该连线上有端点⑥；T 的输入控制信号 Tin 引出端点⑤；T 的输出接 ALU 的 A 输入端；ALU 的 B 输入端引出端点④（尚未连接）；ALU 的操作控制信号 ALUop 引出端点③；ALU 的输出送入移位寄存器 SR，SR 的操作控制信号 SRop 引出端点②；SR 的输出经过一个由 SRout 控制的部件（虚线框）送到内总线，SRout 引出端点①。二路选择器 MUX 的 0 号输入端接常数 2，1 号输入端引出端点⑨（尚未连接），输出端引出端点⑦（尚未连接），选择控制信号 MUXop 引出端点⑧。\n\n（3）控制信号SRout所控制部件的名称或作用是什么？\n\n（4）端点①～⑨中，哪些端点须连接到控制部件的输出端？\n\n（5）为完善单总线数据通路，需要在端点①～⑨中相应的端点之间添加必要的连线。写出连线的起点和终点，以正确表示数据的流动方向。\n\n（6）为什么二路选择器MUX的一个输入端是2？",
    "correctAnswer": "（1）可见寄存器为 R0～R3 和 PC；单总线一次只能传一个数据，设 T 暂存 ALU 的 A 端输入，否则 A、B 两端会同时得到总线上的同一个数据。（2）ALUop 至少 3 位，SRop 至少 2 位。（3）SRout 控制的是三态门，控制 SR 输出与总线的连通/断开。（4）①、②、③、⑤、⑧。（5）⑥→⑨，⑦→④。（6）指令长 16 位、按字节编址，顺序执行时 PC+2，MUX 的输入 2 用于实现 (PC)+2。",
    "explanation": "单总线结构下，同一时刻总线上只能有一个数据，所以双操作数运算要先把一个操作数存进暂存器；控制部件输出的必须是控制信号端点（虚线连接的端点）。",
    "steps": [
     "（1）程序员可以通过指令访问的寄存器是通用寄存器 R0～R3 和程序计数器 PC。由于是单总线，ALU 的 A、B 两端若都直接接总线，只能得到同一个数据，无法完成两个操作数的运算；设置 T 暂存一个操作数（A 端），另一个操作数再经总线送 B 端。",
     "（2）ALU 有 7 种操作，$2^2<7\\le2^3$，ALUop 至少 3 位；SR 有 3 种操作，SRop 至少 2 位。",
     "（3）SRout 控制的是 SR 与总线之间的三态门（总线缓冲器），SRout=1 时把 SR 的内容送上总线，否则断开，避免多个部件同时驱动总线。",
     "（4）需接控制部件输出端的是控制信号端点：①（SRout）、②（SRop）、③（ALUop）、⑤（Tin）、⑧（MUXop）；④、⑥、⑦、⑨是数据通路端点。",
     "（5）总线数据要能送到 ALU 的 B 端，需经 MUX：连线⑥→⑨（内总线送入 MUX 的 1 号输入端），连线⑦→④（MUX 输出接 ALU 的 B 端）。",
     "（6）指令字长 16 位，主存按字节编址，每条指令占 2 个单元，顺序执行时下条指令地址为 (PC)+2。取指时 PC 经总线进入 T，MUX 选择常数 2 送 B 端，ALU 做加法即可算出 (PC)+2。"
    ],
    "keyPoints": [
     "程序员可见寄存器",
     "控制信号位数",
     "三态门",
     "数据通路连线"
    ],
    "difficulty": "中等",
    "tags": [
     "2015真题",
     "408",
     "计算机组成原理"
    ],
    "hasFigure": true
   },
   {
    "id": "408-2015-44",
    "paperQuestionNumber": 44,
    "score": 10,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "指令格式与控制信号",
    "type": "analysis",
    "question": "（10分）题43中描述的计算机，其部分指令执行过程的控制信号如题44图a所示。\n\n题44图a　部分指令的控制信号（取指阶段为公共部分，之后分别进入两条指令的执行阶段）\n\n取指阶段：\n1. PCout=1, MARin=1, Tin=1, MEMop=read\n2. MUXop=①, ALUop=add, SRop=②\n3. SRout=1, PCin=1\n4. MDRout=1, IRin=1\n\n执行阶段（shl R2, R1）：\n1. R1out=1, Tin=1, ALUop=③, SRop=④\n2. SRout=1, R2in=1\n\n执行阶段（sub R0, R2, (R1)）：\n1. R1out=1, MARin=1, MEMop=⑤\n2. R2out=1, Tin=1\n3. MDRout=1, MUXop=1, ALUop=⑥, SRop=⑦\n4. ⑧=1, R0in=1\n\n注：值为0的寄存器输入/输出控制信号以及值为任意的其他控制信号均未在图中标出。\n\n该机指令格式如题44图b所示，支持寄存器直接和寄存器间接两种寻址方式，寻址方式位分别为0和1，通用寄存器R0～R3的编号分别为0、1、2和3。\n\n题44图b　指令格式\n\n| 指令操作码 | 目的操作数 |  | 源操作数1 |  | 源操作数2 |  |\n|---|---|---|---|---|---|---|\n| OP | Md | Rd | Ms1 | Rs1 | Ms2 | Rs2 |\n\n其中：Md、Ms1、Ms2 为寻址方式位，Rd、Rs1、Rs2 为寄存器编号。\n\n- 三地址指令：源操作数1　OP 源操作数2→目的操作数地址\n- 二地址指令（末3位均为0）：OP 源操作数1→目的操作数地址\n- 单地址指令（末6位均为0）：OP 目的操作数→目的操作数地址\n\n请回答下列问题。\n\n（1）该机的指令系统最多可定义多少条指令？\n\n（2）假定inc、shl和sub指令的操作码分别为01H、02H和03H，则以下指令对应的机器代码各是什么？\n\n① `inc R1`；（R1）+1→R1\n\n② `shl R2, R1`；（R1）＜＜1→R2\n\n③ `sub R3, (R1), R2`；（（R1））-（R2）→R3\n\n（3）假设寄存器X的输入和输出控制信号分别记为Xin和Xout，其值为1表示有效，为0表示无效（例如，PCout=1表示PC内容送总线）；存储器控制信号为MEMop，用于控制存储器的读（read）和写（write）操作。写出题44图a中标号①～⑧处的控制信号或控制信号取值。\n\n（4）指令“`sub R1, R3, (R2)`”和“`inc R1`”的执行阶段至少各需要多少个时钟周期？",
    "correctAnswer": "（1）最多 128 条。（2）① inc R1：0240H；② shl R2,R1：0488H；③ sub R3,(R1),R2：06EAH。（3）① 0；② mov；③ mova；④ left；⑤ read；⑥ sub；⑦ mov；⑧ SRout。（4）sub R1,R3,(R2) 执行阶段至少 4 个时钟周期，inc R1 至少 2 个时钟周期。",
    "explanation": "16 位指令中三个操作数各占 1 位寻址方式 + 2 位寄存器号，共 9 位，操作码占 7 位。控制信号的取值依据数据通路逐拍分析：数据从哪个寄存器出、经 ALU/SR 做什么操作、送到哪里。",
    "steps": [
     "（1）每个操作数字段 = 1 位寻址方式 + 2 位寄存器编号（4 个寄存器）= 3 位，三个共 9 位，操作码 $16-9=7$ 位，最多 $2^7=128$ 条指令。",
     "（2）① inc R1：OP=0000001，Md=0、Rd=01，其余 6 位为 0：0000001 0 01 0 00 0 00 = 0240H。② shl R2,R1：0000010 0 10 0 01 0 00 = 0488H。③ sub R3,(R1),R2：0000011 0 11 1 01 0 10 = 06EAH（源操作数1为寄存器间接，Ms1=1）。",
     "（3）取指第 2 拍要算 (PC)+2，MUX 选常数 2，①=0，SR 直送，②=mov。shl 第 1 拍 R1 进 T，ALU 直送 A 端，③=mova，SR 左移一位，④=left。sub 第 1 拍按 R1 地址读存储器，⑤=read；第 3 拍 (R2) 在 T（A 端）、((R1)) 经 MDR、MUX 送 B 端，做减法 ⑥=sub，SR 直送 ⑦=mov；第 4 拍结果由 SR 送总线，⑧=SRout，并写入 R0。",
     "（4）sub R1,R3,(R2)：①R2out, MARin, MEMop=read；②R3out, Tin；③MDRout, MUXop=1, ALUop=sub, SRop=mov；④SRout, R1in，至少 4 个周期。inc R1：①R1out, Tin, ALUop=inc, SRop=mov；②SRout, R1in，至少 2 个周期。"
    ],
    "keyPoints": [
     "指令格式",
     "机器代码",
     "控制信号",
     "时钟周期数"
    ],
    "difficulty": "中等",
    "tags": [
     "2015真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2015-45",
    "paperQuestionNumber": 45,
    "score": 9,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "进程同步-信号量",
    "type": "analysis",
    "question": "（9分）有A、B两人通过信箱进行辩论，每个人都从自己的信箱中取得对方的问题，将答案和向对方提出的新问题组成一个邮件放入对方的信箱中。假设A的信箱最多放 $M$ 个邮件，B的信箱最多放 $N$ 个邮件。初始时A的信箱中有 $x$ 个邮件（$0 < x < M$），B的信箱中有 $y$ 个邮件（$0 < y < N$）。辩论者每取出一个邮件，邮件数减1。A和B两人的操作过程描述如下：\n\nCoBegin\n\n```c\nA {\n    while (TRUE) {\n        从A的信箱中取出一个邮件;\n        回答问题并提出一个新问题;\n        将新邮件放入B的信箱;\n    }\n}\n```\n\n```c\nB {\n    while (TRUE) {\n        从B的信箱中取出一个邮件;\n        回答问题并提出一个新问题;\n        将新邮件放入A的信箱;\n    }\n}\n```\n\nCoEnd\n\n当信箱不为空时，辩论者才能从信箱中取邮件，否则等待。当信箱不满时，辩论者才能将新邮件放入信箱，否则等待。请添加必要的信号量和P、V（或wait、signal）操作，以实现上述过程的同步。要求写出完整的过程，并说明信号量的含义和初值。",
    "correctAnswer": "信号量：Full_A=x，Empty_A=M−x，Full_B=y，Empty_B=N−y，mutex_A=1，mutex_B=1。A：P(Full_A)，P(mutex_A)，取邮件，V(mutex_A)，V(Empty_A)；回答并提问；P(Empty_B)，P(mutex_B)，放邮件，V(mutex_B)，V(Full_B)。B 对称。",
    "explanation": "每个信箱是一个有界缓冲区：用“满”信号量计邮件数、“空”信号量计剩余容量，再用一个互斥信号量保护信箱本身。A 是 A 信箱的消费者、B 信箱的生产者，B 反之。",
    "steps": [
     "信号量及初值：Full_A=x（A 信箱中的邮件数），Empty_A=M−x（A 信箱还能放的邮件数），Full_B=y，Empty_B=N−y，mutex_A=1、mutex_B=1（分别用于互斥访问 A、B 的信箱）。",
     "过程：\n```c\nCoBegin\nA {\n    while (TRUE) {\n        P(Full_A);            // A的信箱非空才能取\n        P(mutex_A);\n        从A的信箱中取出一个邮件;\n        V(mutex_A);\n        V(Empty_A);           // A的信箱空位加1\n        回答问题并提出一个新问题;\n        P(Empty_B);           // B的信箱不满才能放\n        P(mutex_B);\n        将新邮件放入B的信箱;\n        V(mutex_B);\n        V(Full_B);            // B的信箱邮件数加1\n    }\n}\nB {\n    while (TRUE) {\n        P(Full_B);\n        P(mutex_B);\n        从B的信箱中取出一个邮件;\n        V(mutex_B);\n        V(Empty_B);\n        回答问题并提出一个新问题;\n        P(Empty_A);\n        P(mutex_A);\n        将新邮件放入A的信箱;\n        V(mutex_A);\n        V(Full_A);\n    }\n}\nCoEnd\n```",
     "取完邮件后立即释放信箱的互斥量，再去另一方信箱放邮件，避免同时持有两个信箱的互斥量而产生死锁。"
    ],
    "keyPoints": [
     "信号量",
     "有界缓冲",
     "同步与互斥"
    ],
    "difficulty": "中等",
    "tags": [
     "2015真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2015-46",
    "paperQuestionNumber": 46,
    "score": 6,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "内存管理-二级页表",
    "type": "analysis",
    "question": "（6分）某计算机系统按字节编址，采用二级页表的分页存储管理方式，虚拟地址格式如下所示：\n\n| 10位 | 10位 | 12位 |\n|---|---|---|\n| 页目录号 | 页表索引 | 页内偏移量 |\n\n请回答下列问题。\n\n（1）页和页框的大小各为多少字节？进程的虚拟地址空间大小为多少页？\n\n（2）假定页目录项和页表项均占4个字节，则进程的页目录和页表共占多少页？要求写出计算过程。\n\n（3）若某指令周期内访问的虚拟地址为0100 0000H和0111 2048H，则进行地址转换时共访问多少个二级页表？要求说明理由。",
    "correctAnswer": "（1）页和页框大小均为 4KB；虚拟地址空间 $2^{20}$ 页。（2）页目录 1 页 + 页表 1024 页 = 1025 页。（3）只访问 1 个二级页表，因为两个虚拟地址的高 10 位（页目录号）都是 4。",
    "explanation": "页内偏移 12 位确定页大小；页目录有 $2^{10}$ 项，页表共 $2^{20}$ 项；判断访问几个二级页表只需比较页目录号。",
    "steps": [
     "（1）页内偏移 12 位，页大小 $2^{12}$B=4KB，页框与页等大，也是 4KB。虚拟地址 32 位，虚拟地址空间共 $2^{32}/2^{12}=2^{20}$ 页。",
     "（2）页目录有 $2^{10}$ 项，每项 4B，占 $2^{10}\\times4/2^{12}=1$ 页；所有二级页表共 $2^{20}$ 项，占 $2^{20}\\times4/2^{12}=1024$ 页。合计 $1+1024=1025$ 页。",
     "（3）0100 0000H 的高 10 位为 0000 0001 00B=4，0111 2048H 的高 10 位也为 0000 0001 00B=4，页目录号相同，指向同一个二级页表，所以地址转换时只访问 1 个二级页表。"
    ],
    "keyPoints": [
     "页大小",
     "页表占用",
     "二级页表"
    ],
    "difficulty": "中等",
    "tags": [
     "2015真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2015-47",
    "paperQuestionNumber": 47,
    "score": 9,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "网络层-DHCP与ARP",
    "type": "analysis",
    "question": "（9分）某网络拓扑如题47图所示，其中路由器内网接口、DHCP服务器、WWW服务器与主机1均采用静态IP地址配置，相关地址信息见图中标注；主机2～主机N通过DHCP服务器动态获取IP地址等配置信息。\n\n【图】题47图：WWW 服务器（111.123.15.3/24）、DHCP 服务器（111.123.15.2/24，MAC 地址 00-b1-b1-b1-b1-b1）、主机1（111.123.15.4/24）以及主机2～主机N 都连接在一台以太网交换机上；交换机连接路由器的内网接口（111.123.15.1/24，MAC 地址 00-a1-a1-a1-a1-a1），路由器的另一侧连接 Internet。\n\n请回答下列问题。\n\n（1）DHCP服务器可为主机2～主机N动态分配IP地址的最大范围是什么？主机2使用DHCP协议获取IP地址的过程中，发送的封装DHCP Discover报文的IP分组的源IP地址和目的IP地址分别是什么？\n\n（2）若主机2的ARP表为空，则该主机访问Internet时，发出的第一个以太网帧的目的MAC地址是什么？封装主机2发往Internet的IP分组的以太网帧的目的MAC地址是什么？\n\n（3）若主机1的子网掩码和默认网关分别配置为255.255.255.0和111.123.15.2，则该主机是否能访问WWW服务器？是否能访问Internet？请说明理由。",
    "correctAnswer": "（1）可分配范围为 111.123.15.5～111.123.15.254；Discover 报文所在 IP 分组的源地址 0.0.0.0、目的地址 255.255.255.255。（2）第一个帧（ARP 请求）的目的 MAC 为 ff-ff-ff-ff-ff-ff；封装发往 Internet 的 IP 分组的帧目的 MAC 为 00-a1-a1-a1-a1-a1。（3）主机1 能访问 WWW 服务器，不能访问 Internet。",
    "explanation": "DHCP 客户端在获得地址前用 0.0.0.0 作源地址、以受限广播发送 Discover；访问外网的帧要发给默认网关（路由器内网接口）的 MAC 地址，第一次需先用广播 ARP 请求获得该 MAC。",
    "steps": [
     "（1）子网 111.123.15.0/24 的可用地址为 .1～.254，其中 .1（路由器）、.2（DHCP 服务器）、.3（WWW 服务器）、.4（主机1）已静态占用，DHCP 最大可分配范围为 111.123.15.5～111.123.15.254。主机2 发送 Discover 时还没有 IP 地址，源 IP 为 0.0.0.0，用受限广播地址 255.255.255.255 作目的 IP。",
     "（2）主机2 ARP 表为空，访问 Internet 前须先解析默认网关 111.123.15.1 的 MAC，发出的第一个帧是 ARP 请求广播帧，目的 MAC 为 ff-ff-ff-ff-ff-ff。之后发往 Internet 的 IP 分组都交给默认网关转发，帧的目的 MAC 为路由器内网接口地址 00-a1-a1-a1-a1-a1。",
     "（3）主机1 掩码正确，判断 WWW 服务器（111.123.15.3）与自己在同一子网，可直接交付，能访问。访问 Internet 时分组要交给默认网关，但网关被误配为 111.123.15.2（DHCP 服务器，不是路由器），分组无法被转发出去，所以不能访问 Internet。"
    ],
    "keyPoints": [
     "DHCP",
     "ARP",
     "默认网关"
    ],
    "difficulty": "中等",
    "tags": [
     "2015真题",
     "408",
     "计算机网络"
    ],
    "hasFigure": true
   }
  ]
 },
 {
  "id": "paper-408-2014",
  "year": 2014,
  "domain": "cs_408",
  "category": "408",
  "paperType": "real",
  "badgeLabel": "2014 全国统考",
  "title": "2014 年全国硕士研究生招生考试 · 408 计算机学科专业基础真题",
  "subtitle": "全国统考 · 代码 408 · 满分 150 分 · 180 分钟",
  "totalScore": 150,
  "durationMinutes": 180,
  "description": "2014 年408全国统考真题整卷，共 47 题，含答案与逐题解析。",
  "isRecalled": false,
  "sources": [
   "https://raw.githubusercontent.com/DzmingLi/408-official-resources/master/历年真题+参考解答/2014/2014.typ",
   "https://raw.githubusercontent.com/DzmingLi/408-official-resources/master/历年真题+参考解答/2014/2014-答案.typ",
   "https://raw.githubusercontent.com/neville-studio/408-exam-paper/main/papers-rebuild/2014.pdf",
   "https://raw.githubusercontent.com/neville-studio/408-exam-paper/main/answers/2014-answer.pdf"
  ],
  "questions": [
   {
    "id": "408-2014-01",
    "paperQuestionNumber": 1,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "绪论-时间复杂度",
    "type": "choice",
    "question": "下列程序段的时间复杂度是\n\n```c\ncount = 0;\nfor (k = 1; k <= n; k *= 2)\n    for (j = 1; j <= n; j++)\n        count++;\n```",
    "options": [
     "A. $O(\\log_2 n)$",
     "B. $O(n)$",
     "C. $O(n \\log_2 n)$",
     "D. $O(n^2)$"
    ],
    "correctAnswer": "C",
    "explanation": "外层循环 k 依次取 1,2,4,…，满足 $2^i\\le n$，共执行约 $\\log_2 n$ 次；内层循环每次固定执行 n 次，与 k 无关。总执行次数约为 $n\\log_2 n$，时间复杂度 $O(n\\log_2 n)$。",
    "keyPoints": [
     "嵌套循环",
     "时间复杂度"
    ],
    "difficulty": "简单",
    "tags": [
     "2014真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2014-02",
    "paperQuestionNumber": 2,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "栈与队列-栈的应用",
    "type": "choice",
    "question": "假设栈初始为空，将中缀表达式$a / b + (c * d - e * f) / g$ 转换为等价的后缀表达式的过程中，当扫描到 $f$ 时，栈中的元素依次是",
    "options": [
     "A. $+ ( * -$",
     "B. $+ ( - *$",
     "C. $/ + ( * - *$",
     "D. $/ + - *$"
    ],
    "correctAnswer": "B",
    "explanation": "逐个扫描：a 输出；“/”入栈；b 输出；遇“+”，栈顶“/”优先级不低于它，弹出“/”后“+”入栈；“(”入栈；c 输出；“*”入栈；d 输出；遇“-”，弹出“*”，“-”入栈；e 输出；“*”优先级高于“-”，入栈；扫描到 f 时栈底到栈顶为 + ( - *。",
    "keyPoints": [
     "中缀转后缀",
     "运算符栈"
    ],
    "difficulty": "中等",
    "tags": [
     "2014真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2014-03",
    "paperQuestionNumber": 3,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "栈与队列-循环队列",
    "type": "choice",
    "question": "循环队列存放在一维数组 $A[0 \\ldots M - 1]$ 中，$\\mathit{end1}$ 指向队头元素，$\\mathit{end2}$ 指向队尾元素的后一个位置。假设队列两端均可进行入队和出队操作，队列中最多能容纳 $M - 1$ 个元素，初始时为空。下列判断队空和队满的条件中，正确的是",
    "options": [
     "A. 队空：$\\mathit{end1} == \\mathit{end2}$；队满：$\\mathit{end1} == (\\mathit{end2} + 1) \\bmod M$",
     "B. 队空：$\\mathit{end1} == \\mathit{end2}$；队满：$\\mathit{end2} == (\\mathit{end1} + 1) \\bmod (M - 1)$",
     "C. 队空：$\\mathit{end2} == (\\mathit{end1} + 1) \\bmod M$；队满：$\\mathit{end1} == (\\mathit{end2} + 1) \\bmod M$",
     "D. 队空：$\\mathit{end1} == (\\mathit{end2} + 1) \\bmod M$；队满：$\\mathit{end2} == (\\mathit{end1} + 1) \\bmod (M - 1)$"
    ],
    "correctAnswer": "A",
    "explanation": "end1 指向队头、end2 指向队尾后一位置，且最多存 M−1 个元素（牺牲一个单元）。队空时两指针相等：end1==end2；队满时队尾的下一位置就是队头：end1==(end2+1) mod M。取模必须用数组长度 M，B、D 用 M−1 错误。",
    "keyPoints": [
     "循环队列判空判满",
     "牺牲一个单元"
    ],
    "difficulty": "简单",
    "tags": [
     "2014真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2014-04",
    "paperQuestionNumber": 4,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "线索二叉树",
    "type": "choice",
    "question": "若对如下的二叉树进行中序线索化，则结点 $x$ 的左、右线索指向的结点分别是\n\n【图】二叉树：a 为根，左孩子 b、右孩子 c；b 的左孩子为 d、右孩子为 x；d 没有左孩子，右孩子为 e；c、x、e 为叶结点。",
    "options": [
     "A. e、c",
     "B. e、a",
     "C. d、c",
     "D. b、a"
    ],
    "correctAnswer": "D",
    "explanation": "该树的中序序列为 d, e, b, x, a, c。x 是叶结点，左右指针都成为线索：左线索指向中序前驱 b，右线索指向中序后继 a。",
    "keyPoints": [
     "中序线索化",
     "前驱与后继"
    ],
    "difficulty": "简单",
    "tags": [
     "2014真题",
     "408",
     "数据结构"
    ],
    "hasFigure": true
   },
   {
    "id": "408-2014-05",
    "paperQuestionNumber": 5,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "树与森林-森林与二叉树转换",
    "type": "choice",
    "question": "将森林 $F$ 转换为对应的二叉树 $T$，$F$ 中叶结点的个数等于",
    "options": [
     "A. $T$ 中叶结点的个数",
     "B. $T$ 中度为1的结点个数",
     "C. $T$ 中左孩子指针为空的结点个数",
     "D. $T$ 中右孩子指针为空的结点个数"
    ],
    "correctAnswer": "C",
    "explanation": "按“左孩子右兄弟”规则转换，森林中某结点的第一个孩子成为二叉树中它的左孩子。森林中的叶结点没有孩子，对应二叉树中左指针为空的结点；反之左指针为空的结点在森林中也没有孩子。因此二者个数相等。",
    "keyPoints": [
     "孩子兄弟表示法",
     "叶结点"
    ],
    "difficulty": "中等",
    "tags": [
     "2014真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2014-06",
    "paperQuestionNumber": 6,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "哈夫曼编码-前缀编码",
    "type": "choice",
    "question": "5个字符有如下4种编码方案，不是前缀编码的是",
    "options": [
     "A. 01,0000,0001,001,1",
     "B. 011,000,001,010,1",
     "C. 000,001,010,011,100",
     "D. 0,100,110,1110,1100"
    ],
    "correctAnswer": "D",
    "explanation": "前缀编码要求任一编码都不是另一编码的前缀。D 中 110 是 1100 的前缀，不是前缀编码；A、B、C 逐一检查都不存在前缀关系。",
    "keyPoints": [
     "前缀编码"
    ],
    "difficulty": "简单",
    "tags": [
     "2014真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2014-07",
    "paperQuestionNumber": 7,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "图-拓扑排序",
    "type": "choice",
    "question": "对如下所示的有向图进行拓扑排序，得到的拓扑序列可能是\n\n【图】有向图，顶点 1～6，弧为：3→1、1→2、1→4、4→2、2→5、3→6、4→6、6→5。",
    "options": [
     "A. 3,1,2,4,5,6",
     "B. 3,1,2,4,6,5",
     "C. 3,1,4,2,5,6",
     "D. 3,1,4,2,6,5"
    ],
    "correctAnswer": "D",
    "explanation": "入度为 0 的只有 3，先输出 3；删去 3 后 1 入度为 0；删去 1 后只有 4 入度为 0（2 还依赖 4），输出 4；此后 2 和 6 入度都为 0，5 依赖 2 和 6 必须最后。因此可能序列为 3,1,4,2,6,5 或 3,1,4,6,2,5，选 D。",
    "keyPoints": [
     "拓扑排序"
    ],
    "difficulty": "简单",
    "tags": [
     "2014真题",
     "408",
     "数据结构"
    ],
    "hasFigure": true
   },
   {
    "id": "408-2014-08",
    "paperQuestionNumber": 8,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "查找-散列表",
    "type": "choice",
    "question": "用哈希（散列）方法处理冲突（碰撞）时可能出现堆积（聚集）现象。下列选项中，会受堆积现象直接影响的是",
    "options": [
     "A. 存储效率",
     "B. 散列函数",
     "C. 装填（装载）因子",
     "D. 平均查找长度"
    ],
    "correctAnswer": "D",
    "explanation": "堆积是指不同地址的关键字争夺同一后继地址，使探测序列变长。它直接增加查找时的比较次数，即影响平均查找长度；存储效率、散列函数和装填因子都不受堆积影响。",
    "keyPoints": [
     "聚集（堆积）",
     "平均查找长度"
    ],
    "difficulty": "简单",
    "tags": [
     "2014真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2014-09",
    "paperQuestionNumber": 9,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "B树",
    "type": "choice",
    "question": "在一棵具有15个关键字的4阶B树中，含关键字的结点个数最多是",
    "options": [
     "A. 5",
     "B. 6",
     "C. 10",
     "D. 15"
    ],
    "correctAnswer": "D",
    "explanation": "4 阶 B 树每个结点至少 1 个关键字（根至少 1 个，非根至少 $\\lceil4/2\\rceil-1=1$ 个）。要使结点数最多，让每个结点只含 1 个关键字，此时每个分支结点有 2 个孩子，满足最少 2 棵子树的要求；15 个关键字恰好构成一棵 4 层的满二叉形态，结点数最多为 15。",
    "keyPoints": [
     "B树结点数",
     "关键字个数"
    ],
    "difficulty": "中等",
    "tags": [
     "2014真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2014-10",
    "paperQuestionNumber": 10,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "排序-希尔排序",
    "type": "choice",
    "question": "用希尔排序方法对一个数据序列进行排序时，若第1趟排序结果为9，1，4，13，7，8，20，23，15，则该趟排序采用的增量（间隔）可能是",
    "options": [
     "A. 2",
     "B. 3",
     "C. 4",
     "D. 5"
    ],
    "correctAnswer": "B",
    "explanation": "一趟希尔排序后，间隔为 d 的各子序列各自有序。取 d=3，子序列 (9,13,20)、(1,7,23)、(4,8,15) 都有序；d=2 时 9,4 逆序，d=4 时 9,7 逆序，d=5 时 9,8 逆序，均不满足。",
    "keyPoints": [
     "希尔排序增量"
    ],
    "difficulty": "简单",
    "tags": [
     "2014真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2014-11",
    "paperQuestionNumber": 11,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "排序-快速排序",
    "type": "choice",
    "question": "下列选项中，不可能是快速排序第2趟排序结果的是",
    "options": [
     "A. 2,3,5,4,6,7,9",
     "B. 2,7,5,6,4,3,9",
     "C. 3,2,5,4,7,6,9",
     "D. 4,2,3,5,7,6,9"
    ],
    "correctAnswer": "C",
    "explanation": "每趟快排至少把一个枢轴放到最终位置。若第 1 趟枢轴落在一端，第 2 趟至少再定位 1 个；若落在中间，第 2 趟两个子表各定位 1 个，共 3 个。最终有序为 2,3,4,5,6,7,9。C 中只有 9 在最终位置，第 2 趟后至少应有 2 个元素到位，所以 C 不可能。",
    "keyPoints": [
     "快速排序性质",
     "枢轴最终位置"
    ],
    "difficulty": "中等",
    "tags": [
     "2014真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2014-12",
    "paperQuestionNumber": 12,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "计算机性能指标",
    "type": "choice",
    "question": "程序 $P$ 在机器 $M$ 上的执行时间是20秒，编译优化后，$P$ 执行的指令数减少到原来的70%，而 CPI 增加到原来的1.2倍，则 $P$ 在 $M$ 上的执行时间是",
    "options": [
     "A. 8.4秒",
     "B. 11.7秒",
     "C. 14.0秒",
     "D. 16.8秒"
    ],
    "correctAnswer": "D",
    "explanation": "CPU 执行时间 = 指令数 × CPI × 时钟周期，时钟周期不变。优化后为 $20\\times0.7\\times1.2=16.8$ 秒。",
    "keyPoints": [
     "CPU执行时间",
     "CPI",
     "指令数"
    ],
    "difficulty": "简单",
    "tags": [
     "2014真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2014-13",
    "paperQuestionNumber": 13,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "定点数运算-溢出",
    "type": "choice",
    "question": "若 $x = 103$，$y = -25$，则下列表达式采用8位定点补码运算实现时，会发生溢出的是",
    "options": [
     "A. $x + y$",
     "B. $-x + y$",
     "C. $x - y$",
     "D. $-x - y$"
    ],
    "correctAnswer": "C",
    "explanation": "8 位补码表示范围为 −128～127。$x+y=78$，$-x+y=-128$，$-x-y=-78$ 都在范围内；$x-y=128$ 超出上限，发生溢出。",
    "keyPoints": [
     "补码表示范围",
     "溢出判断"
    ],
    "difficulty": "简单",
    "tags": [
     "2014真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2014-14",
    "paperQuestionNumber": 14,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "浮点数表示-IEEE754",
    "type": "choice",
    "question": "float 型数据通常用 IEEE 754 单精度浮点格式表示。假定两个 float 型变量 $x$ 和 $y$ 分别存放在32位寄存器 f1 和 f2 中，若（f1）= CC90 0000H，（f2）= B0C0 0000H，则 $x$ 和 $y$ 之间的关系为",
    "options": [
     "A. $x < y$ 且符号相同",
     "B. $x < y$ 且符号不同",
     "C. $x > y$ 且符号相同",
     "D. $x > y$ 且符号不同"
    ],
    "correctAnswer": "A",
    "explanation": "f1=CC90 0000H：符号 1，阶码 1001 1001=153，指数 26，尾数 1.001B，$x=-1.125\\times2^{26}$。f2=B0C0 0000H：符号 1，阶码 0110 0001=97，指数 −30，尾数 1.1B，$y=-1.5\\times2^{-30}$。两数都为负，x 的绝对值远大于 y，所以 x<y 且符号相同。",
    "keyPoints": [
     "IEEE 754",
     "浮点数比较"
    ],
    "difficulty": "中等",
    "tags": [
     "2014真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2014-15",
    "paperQuestionNumber": 15,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "存储器-DRAM",
    "type": "choice",
    "question": "某容量为256 MB的存储器由若干$4 \\text{M} \\times 8$位的DRAM芯片构成，该DRAM芯片的地址引脚和数据引脚总数是",
    "options": [
     "A. 19",
     "B. 22",
     "C. 30",
     "D. 36"
    ],
    "correctAnswer": "A",
    "explanation": "4M×8 位芯片有 $4\\text{M}=2^{22}$ 个存储单元，DRAM 采用行、列地址分时复用，地址引脚只需 22/2=11 根；数据引脚 8 根。共 11+8=19 根。（256MB 容量只用来干扰，与单片引脚无关。）",
    "keyPoints": [
     "DRAM地址复用",
     "芯片引脚"
    ],
    "difficulty": "中等",
    "tags": [
     "2014真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2014-16",
    "paperQuestionNumber": 16,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "Cache-分离Cache",
    "type": "choice",
    "question": "采用指令 Cache 与数据 Cache 分离的主要目的是",
    "options": [
     "A. 降低 Cache 的缺失损失",
     "B. 提高 Cache 的命中率",
     "C. 降低CPU平均访存时间",
     "D. 减少指令流水线资源冲突"
    ],
    "correctAnswer": "D",
    "explanation": "流水线中取指阶段要访问指令，访存阶段要访问数据，若共用一个 Cache 会争用同一资源产生结构冒险。把指令 Cache 和数据 Cache 分开，两者可同时访问，主要目的是减少流水线的资源冲突。",
    "keyPoints": [
     "哈佛结构",
     "结构冒险"
    ],
    "difficulty": "简单",
    "tags": [
     "2014真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2014-17",
    "paperQuestionNumber": 17,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "指令格式与寻址方式",
    "type": "choice",
    "question": "某计算机有16个通用寄存器，采用32位定长指令字，操作码字段（含寻址方式位）为8位，Store指令的源操作数和目的操作数分别采用寄存器直接寻址和基址寻址方式。若基址寄存器可使用任一通用寄存器，且偏移量用补码表示，则Store指令中偏移量的取值范围是",
    "options": [
     "A. $-32768 \\sim +32767$",
     "B. $-32767 \\sim +32768$",
     "C. $-65536 \\sim +65535$",
     "D. $-65535 \\sim +65536$"
    ],
    "correctAnswer": "A",
    "explanation": "32 位指令中，操作码占 8 位，源操作数寄存器编号 4 位（16 个寄存器），基址寄存器编号 4 位，剩下 $32-8-4-4=16$ 位为偏移量。16 位补码范围为 −32768～+32767。",
    "keyPoints": [
     "基址寻址",
     "偏移量范围"
    ],
    "difficulty": "简单",
    "tags": [
     "2014真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2014-18",
    "paperQuestionNumber": 18,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "控制器-微程序控制器",
    "type": "choice",
    "question": "某计算机采用微程序控制器，共有32条指令，公共的取指令微程序包含2条微指令，各指令对应的微程序平均由4条微指令组成，采用断定法（下址字段法）确定下条微指令地址，则微指令中下址字段的位数至少是",
    "options": [
     "A. 5",
     "B. 6",
     "C. 8",
     "D. 9"
    ],
    "correctAnswer": "C",
    "explanation": "微指令总数 = 公共取指微程序 2 条 + 32 条指令 × 平均 4 条 = 130 条。下址字段要能区分 130 个控存地址，$2^7=128<130\\le2^8$，至少 8 位。",
    "keyPoints": [
     "下址字段法",
     "控制存储器容量"
    ],
    "difficulty": "中等",
    "tags": [
     "2014真题",
     "408",
     "计算机组成原理"
    ],
    "answerNote": "底本因推断该考点超出现行考纲而加删除线，此处按原卷保留。"
   },
   {
    "id": "408-2014-19",
    "paperQuestionNumber": 19,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "总线-总线带宽",
    "type": "choice",
    "question": "某同步总线采用数据线和地址线复用方式，其中地址/数据线有32根，总线时钟频率为66 MHz，每个时钟周期传送两次数据（上升沿和下降沿各传送一次数据），该总线的最大数据传输率（总线带宽）是",
    "options": [
     "A. 132 MB/s",
     "B. 264 MB/s",
     "C. 528 MB/s",
     "D. 1056 MB/s"
    ],
    "correctAnswer": "C",
    "explanation": "32 根地址/数据复用线一次传 4 字节，每个时钟周期传两次，带宽 $=4\\text{B}\\times2\\times66\\text{MHz}=528$ MB/s。",
    "keyPoints": [
     "总线带宽",
     "双沿传输"
    ],
    "difficulty": "简单",
    "tags": [
     "2014真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2014-20",
    "paperQuestionNumber": 20,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "总线-总线事务",
    "type": "choice",
    "question": "一次总线事务中，主设备只需给出一个首地址，从设备就能从首地址开始的若干连续单元读出或写入多个数据。这种总线事务方式称为",
    "options": [
     "A. 并行传输",
     "B. 串行传输",
     "C. 突发传输",
     "D. 同步传输"
    ],
    "correctAnswer": "C",
    "explanation": "只给一个首地址就连续传送多个相邻单元的数据，这是突发（猝发）传输方式，可省去每个数据都送地址的开销，提高总线利用率。",
    "keyPoints": [
     "突发传输"
    ],
    "difficulty": "简单",
    "tags": [
     "2014真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2014-21",
    "paperQuestionNumber": 21,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "I/O接口-编址方式",
    "type": "choice",
    "question": "下列有关 I/O接口的叙述中，错误的是",
    "options": [
     "A. 状态端口和控制端口可以合用同一个寄存器",
     "B. I/O接口中CPU可访问的寄存器称为I/O端口",
     "C. 采用独立编址方式时，I/O端口地址和主存地址可能相同",
     "D. 采用统一编址方式时，CPU不能用访存指令访问I/O端口"
    ],
    "correctAnswer": "D",
    "explanation": "统一编址时 I/O 端口占用主存地址空间的一部分，CPU 正是用访存指令（如 load/store）来访问 I/O 端口，所以 D 错误。状态端口和控制端口可以合用一个寄存器；独立编址时端口地址与主存地址是两套空间，数值可能相同。",
    "keyPoints": [
     "I/O端口",
     "统一编址",
     "独立编址"
    ],
    "difficulty": "简单",
    "tags": [
     "2014真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2014-22",
    "paperQuestionNumber": 22,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "I/O方式-中断",
    "type": "choice",
    "question": "若某设备中断请求的响应和处理时间为100 ns，每400 ns发出一次中断请求，中断响应所允许的最长延迟时间为50 ns，则在该设备持续工作过程中，CPU用于该设备的I/O时间占整个CPU时间的百分比至少是",
    "options": [
     "A. 12.5%",
     "B. 25%",
     "C. 37.5%",
     "D. 50%"
    ],
    "correctAnswer": "B",
    "explanation": "设备每 400 ns 请求一次中断，每次响应和处理占用 CPU 100 ns，CPU 用于该设备的时间比例为 $100/400=25\\%$。“允许的最长延迟 50 ns”只说明必须及时响应，并不改变 CPU 花在该设备上的时间。",
    "keyPoints": [
     "中断开销",
     "CPU占用率"
    ],
    "difficulty": "简单",
    "tags": [
     "2014真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2014-23",
    "paperQuestionNumber": 23,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "处理机调度-调度算法",
    "type": "choice",
    "question": "下列调度算法中，不可能导致饥饿现象的是",
    "options": [
     "A. 时间片轮转",
     "B. 静态优先数调度",
     "C. 非抢占式短作业优先",
     "D. 抢占式短作业优先"
    ],
    "correctAnswer": "A",
    "explanation": "时间片轮转让就绪队列中的进程轮流执行，每个进程等待时间有上界，不会饥饿。静态优先数调度中低优先级进程、短作业优先（无论是否抢占）中的长作业，都可能因不断有更优先的进程到来而长期得不到运行。",
    "keyPoints": [
     "饥饿",
     "时间片轮转"
    ],
    "difficulty": "简单",
    "tags": [
     "2014真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2014-24",
    "paperQuestionNumber": 24,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "死锁-死锁预防",
    "type": "choice",
    "question": "某系统有 $n$ 台互斥使用的同类设备，三个并发进程分别需要3、4、5台设备。可确保系统不发生死锁的设备数 $n$ 最小为",
    "options": [
     "A. 9",
     "B. 10",
     "C. 11",
     "D. 12"
    ],
    "correctAnswer": "B",
    "explanation": "最坏情况是每个进程都只差 1 台：分别占有 2、3、4 台，共 9 台，此时再有 1 台就能让某个进程运行完毕并释放资源。所以至少需要 $2+3+4+1=10$ 台才能确保不死锁。",
    "keyPoints": [
     "资源分配",
     "不死锁的最少资源数"
    ],
    "difficulty": "简单",
    "tags": [
     "2014真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2014-25",
    "paperQuestionNumber": 25,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "操作系统基本概念-特权指令",
    "type": "choice",
    "question": "下列指令中，不能在用户态执行的是",
    "options": [
     "A. trap指令",
     "B. 跳转指令",
     "C. 压栈指令",
     "D. 关中断指令"
    ],
    "correctAnswer": "D",
    "explanation": "关中断会影响整个系统的中断响应，属于特权指令，只能在内核态执行。trap（陷入）指令正是用户态程序请求系统服务的手段，跳转、压栈都是普通指令，均可在用户态执行。",
    "keyPoints": [
     "特权指令",
     "用户态"
    ],
    "difficulty": "简单",
    "tags": [
     "2014真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2014-26",
    "paperQuestionNumber": 26,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "进程管理-进程状态",
    "type": "choice",
    "question": "一个进程的读磁盘操作完成后，操作系统针对该进程必做的是",
    "options": [
     "A. 修改进程状态为就绪态",
     "B. 降低进程优先级",
     "C. 为进程分配用户内存空间",
     "D. 增加进程的时间片大小"
    ],
    "correctAnswer": "A",
    "explanation": "进程发出读磁盘请求后进入阻塞态等待 I/O。I/O 完成时，操作系统必须将它唤醒，从阻塞态改为就绪态。降低优先级、分配内存、增大时间片都不是必做的操作。",
    "keyPoints": [
     "阻塞态",
     "就绪态"
    ],
    "difficulty": "简单",
    "tags": [
     "2014真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2014-27",
    "paperQuestionNumber": 27,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "文件管理-空闲空间管理",
    "type": "choice",
    "question": "现有一个容量为10GB的磁盘分区，磁盘空间以簇（Cluster）为单位进行分配，簇的大小为4KB，若采用位图法管理该分区的空闲空间，即用一位（bit）标识一个簇是否被分配，则存放该位图所需簇的个数为",
    "options": [
     "A. 80",
     "B. 320",
     "C. 80K",
     "D. 320K"
    ],
    "correctAnswer": "A",
    "explanation": "簇数 $=10\\text{GB}/4\\text{KB}=2.5\\times2^{20}$ 个，位图需同样多的位，即 $2.5\\times2^{20}/8\\text{B}=320\\text{KB}$，占用 $320\\text{KB}/4\\text{KB}=80$ 个簇。",
    "keyPoints": [
     "位图法",
     "簇"
    ],
    "difficulty": "中等",
    "tags": [
     "2014真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2014-28",
    "paperQuestionNumber": 28,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "内存管理-快表",
    "type": "choice",
    "question": "下列措施中，能加快虚实地址转换的是\n\nI. 增大快表（TLB）容量\n\nII. 让页表常驻内存\n\nIII. 增大交换区（swap）",
    "options": [
     "A. 仅Ⅰ",
     "B. 仅Ⅱ",
     "C. 仅Ⅰ、Ⅱ",
     "D. 仅Ⅱ、Ⅲ"
    ],
    "correctAnswer": "C",
    "explanation": "增大 TLB 容量能提高快表命中率，减少访问内存页表的次数；页表常驻内存可避免查页表时还要从外存调入页表。增大交换区只影响能换出的页面数量，与地址变换速度无关。故选Ⅰ、Ⅱ。",
    "keyPoints": [
     "TLB",
     "地址变换"
    ],
    "difficulty": "简单",
    "tags": [
     "2014真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2014-29",
    "paperQuestionNumber": 29,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "文件管理-文件打开",
    "type": "choice",
    "question": "在一个文件被用户进程首次打开的过程中，操作系统需做的是",
    "options": [
     "A. 将文件内容读到内存中",
     "B. 将文件控制块读到内存中",
     "C. 修改文件控制块中的读写权限",
     "D. 将文件的数据缓冲区首指针返回给用户进程"
    ],
    "correctAnswer": "B",
    "explanation": "打开文件时，系统按文件名查找目录，把该文件的 FCB（或 inode）读入内存的打开文件表，并返回文件描述符。打开时并不读入文件内容、不修改权限，也不返回数据缓冲区指针。",
    "keyPoints": [
     "open操作",
     "FCB"
    ],
    "difficulty": "简单",
    "tags": [
     "2014真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2014-30",
    "paperQuestionNumber": 30,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "虚拟内存-页面置换",
    "type": "choice",
    "question": "在页式虚拟存储管理系统中，采用某些页面置换算法，会出现Belady异常现象，即进程的缺页次数会随着分配给该进程的页框个数的增加而增加。下列算法中，可能出现Belady异常现象的是\n\nI. LRU算法 II. FIFO算法 III. OPT算法",
    "options": [
     "A. 仅Ⅱ",
     "B. 仅Ⅰ、Ⅱ",
     "C. 仅Ⅰ、Ⅲ",
     "D. 仅Ⅱ、Ⅲ"
    ],
    "correctAnswer": "A",
    "explanation": "LRU 和 OPT 都属于栈式算法，分配的页框多时内存中的页面集合总包含页框少时的集合，缺页次数不会增加；FIFO 不具备这一性质，可能出现 Belady 异常。",
    "keyPoints": [
     "Belady异常",
     "FIFO"
    ],
    "difficulty": "简单",
    "tags": [
     "2014真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2014-31",
    "paperQuestionNumber": 31,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "进程通信-管道",
    "type": "choice",
    "question": "下列关于管道（Pipe）通信的叙述中，正确的是",
    "options": [
     "A. 一个管道可实现双向数据传输",
     "B. 管道的容量仅受磁盘容量大小限制",
     "C. 进程对管道进行读操作和写操作都可能被阻塞",
     "D. 一个管道只能有一个读进程或一个写进程对其操作"
    ],
    "correctAnswer": "C",
    "explanation": "普通管道是半双工的，一个管道只能单向传输（A 错）；管道是内存中固定大小的缓冲区，与磁盘容量无关（B 错）。管道满时写进程阻塞，空时读进程阻塞（C 对）；一个管道可以被多个进程读或写，只是要互斥（D 错）。",
    "keyPoints": [
     "管道",
     "阻塞读写"
    ],
    "difficulty": "简单",
    "tags": [
     "2014真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2014-32",
    "paperQuestionNumber": 32,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "内存管理-多级页表",
    "type": "choice",
    "question": "下列选项中，属于多级页表优点的是",
    "options": [
     "A. 加快地址变换速度",
     "B. 减少缺页中断次数",
     "C. 减少页表项所占字节数",
     "D. 减少页表所占的连续内存空间"
    ],
    "correctAnswer": "D",
    "explanation": "多级页表把一张大页表分成若干页大小的块，可离散存放，且不用的部分可以不调入内存，减少了页表对连续内存空间的需求。代价是地址变换要多次访存，速度反而变慢；缺页次数和页表项大小都不变。",
    "keyPoints": [
     "多级页表",
     "离散存放页表"
    ],
    "difficulty": "简单",
    "tags": [
     "2014真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2014-33",
    "paperQuestionNumber": 33,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "体系结构-OSI模型",
    "type": "choice",
    "question": "在OSI参考模型中，直接为会话层提供服务的是",
    "options": [
     "A. 应用层",
     "B. 表示层",
     "C. 传输层",
     "D. 网络层"
    ],
    "correctAnswer": "C",
    "explanation": "OSI 参考模型中每一层由其下一层提供服务。会话层位于传输层之上，所以直接为会话层提供服务的是传输层。",
    "keyPoints": [
     "OSI层次",
     "相邻层服务"
    ],
    "difficulty": "简单",
    "tags": [
     "2014真题",
     "408",
     "计算机网络"
    ]
   },
   {
    "id": "408-2014-34",
    "paperQuestionNumber": 34,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "数据链路层-以太网交换机",
    "type": "choice",
    "question": "某以太网拓扑及交换机当前转发表如下图所示。主机00-e1-d5-00-23-a1向主机00-e1-d5-00-23-c1发送1个数据帧，主机00-e1-d5-00-23-c1收到该帧后，向主机00-e1-d5-00-23-a1发送1个确认帧，交换机对这两个帧的转发端口分别是\n\n【图】交换机有端口 1、2、3，分别连接主机 00-e1-d5-00-23-a1、00-e1-d5-00-23-b1、00-e1-d5-00-23-c1。交换机当前转发表：\n\n| 目的地址 | 端口 |\n|---|---|\n| 00-e1-d5-00-23-b1 | 2 |",
    "options": [
     "A. {3}和{1}",
     "B. {2,3}和{1}",
     "C. {2,3}和{1,2}",
     "D. {1,2,3}和{1}"
    ],
    "correctAnswer": "B",
    "explanation": "第一帧目的地址 c1 不在转发表中，交换机从除入端口 1 以外的所有端口泛洪，即 {2,3}，同时学习到 a1 位于端口 1。确认帧发往 a1，此时转发表中已有 a1→端口 1，只从端口 1 转发。",
    "keyPoints": [
     "交换机自学习",
     "转发表",
     "泛洪"
    ],
    "difficulty": "简单",
    "tags": [
     "2014真题",
     "408",
     "计算机网络"
    ],
    "hasFigure": true
   },
   {
    "id": "408-2014-35",
    "paperQuestionNumber": 35,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "物理层-信道极限容量",
    "type": "choice",
    "question": "下列因素中，不会影响信道数据传输速率的是",
    "options": [
     "A. 信噪比",
     "B. 频率带宽",
     "C. 调制速率",
     "D. 信号传播速度"
    ],
    "correctAnswer": "D",
    "explanation": "由奈氏准则和香农定理，信道数据传输速率取决于带宽、信噪比、调制速率（每码元携带的比特数）等。信号传播速度只影响传播时延，不影响单位时间内能发出多少比特。",
    "keyPoints": [
     "香农定理",
     "奈氏准则"
    ],
    "difficulty": "简单",
    "tags": [
     "2014真题",
     "408",
     "计算机网络"
    ]
   },
   {
    "id": "408-2014-36",
    "paperQuestionNumber": 36,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "数据链路层-后退N帧协议",
    "type": "choice",
    "question": "主机甲与主机乙之间使用后退N帧协议（GBN）传输数据，甲的发送窗口尺寸为1000，数据帧长为1000字节，信道带宽为100 Mbps，乙每收到一个数据帧立即利用一个短帧（忽略其传输延迟）进行确认。若甲乙之间的单向传播延迟是50 ms，则甲可以达到的最大平均数据传输速率约为",
    "options": [
     "A. 10 Mbps",
     "B. 20 Mbps",
     "C. 80 Mbps",
     "D. 100 Mbps"
    ],
    "correctAnswer": "C",
    "explanation": "一帧发送时间 $8000\\text{b}/100\\text{Mbps}=0.08$ ms，1000 帧连续发送需 80 ms。第一帧的确认在 $0.08+2\\times50\\approx100$ ms 后才返回，即每约 100 ms 最多发出 1000 帧 = 8 Mb，平均速率约 $8\\text{Mb}/100\\text{ms}=80$ Mbps。",
    "keyPoints": [
     "GBN",
     "信道利用率"
    ],
    "difficulty": "中等",
    "tags": [
     "2014真题",
     "408",
     "计算机网络"
    ]
   },
   {
    "id": "408-2014-37",
    "paperQuestionNumber": 37,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "数据链路层-CDMA",
    "type": "choice",
    "question": "站点A、B、C通过CDMA共享链路，A、B、C的码片序列（chipping sequence）分别是 $(1,1,1,1)$、$(1,-1,1,-1)$ 和 $(1,1,-1,-1)$。若C从链路上收到的序列是 $(2,0,2,0,0,-2,0,-2,0,2,0,2)$，则C收到A发送的数据是",
    "options": [
     "A. 000",
     "B. 101",
     "C. 110",
     "D. 111"
    ],
    "correctAnswer": "B",
    "explanation": "每 4 个码片对应一位。将收到的序列每 4 个一组与 A 的码片 (1,1,1,1) 求规格化内积：(2,0,2,0)→1；(0,−2,0,−2)→−1；(0,2,0,2)→1。+1 表示 1、−1 表示 0，A 发送的数据为 101。",
    "keyPoints": [
     "码分多址",
     "码片序列内积"
    ],
    "difficulty": "中等",
    "tags": [
     "2014真题",
     "408",
     "计算机网络"
    ]
   },
   {
    "id": "408-2014-38",
    "paperQuestionNumber": 38,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "传输层-TCP拥塞控制",
    "type": "choice",
    "question": "主机甲和主机乙已建立了TCP连接，甲始终以MSS = 1 KB 大小的段发送数据，并一直有数据发送；乙每收到一个数据段都会发出一个接收窗口为10 KB的确认段。若甲在 $t$ 时刻发生超时时拥塞窗口为8 KB，则从 $t$ 时刻起，不再发生超时的情况下，经过10个 RTT 后，甲的发送窗口是",
    "options": [
     "A. 10KB",
     "B. 12KB",
     "C. 14KB",
     "D. 15KB"
    ],
    "correctAnswer": "A",
    "explanation": "超时后门限设为 8/2=4 KB，cwnd 重置为 1 KB。慢开始：1→2→4（2 个 RTT），之后拥塞避免每个 RTT 加 1：5,6,…，第 10 个 RTT 后 cwnd=12 KB。发送窗口取 min(cwnd, rwnd)=min(12,10)=10 KB。",
    "keyPoints": [
     "慢开始",
     "拥塞避免",
     "发送窗口"
    ],
    "difficulty": "中等",
    "tags": [
     "2014真题",
     "408",
     "计算机网络"
    ]
   },
   {
    "id": "408-2014-39",
    "paperQuestionNumber": 39,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "传输层-UDP",
    "type": "choice",
    "question": "下列关于 UDP 协议的叙述中，正确的是\n\nI. 提供无连接服务\n\nⅡ. 提供复用/分用服务\n\nⅢ. 通过差错校验，保障可靠数据传输",
    "options": [
     "A. 仅Ⅰ",
     "B. 仅Ⅰ、Ⅱ",
     "C. 仅Ⅱ、Ⅲ",
     "D. I、Ⅱ、Ⅲ"
    ],
    "correctAnswer": "B",
    "explanation": "UDP 无连接（Ⅰ对），用端口号实现复用与分用（Ⅱ对）；UDP 校验和只能发现差错并丢弃出错报文，不重传、不确认，不能保证可靠传输（Ⅲ错）。",
    "keyPoints": [
     "UDP特点"
    ],
    "difficulty": "简单",
    "tags": [
     "2014真题",
     "408",
     "计算机网络"
    ]
   },
   {
    "id": "408-2014-40",
    "paperQuestionNumber": 40,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "应用层-协议综合",
    "type": "choice",
    "question": "使用浏览器访问某大学Web网站主页时，不可能使用到的协议是",
    "options": [
     "A. PPP",
     "B. ARP",
     "C. UDP",
     "D. SMTP"
    ],
    "correctAnswer": "D",
    "explanation": "访问网页时可能用到 DNS（基于 UDP）解析域名，用 ARP 解析网关 MAC，主机若经拨号上网会用 PPP，还有 TCP/HTTP 等。SMTP 用于发送电子邮件，浏览网页不会用到。",
    "keyPoints": [
     "Web访问过程",
     "SMTP"
    ],
    "difficulty": "简单",
    "tags": [
     "2014真题",
     "408",
     "计算机网络"
    ]
   },
   {
    "id": "408-2014-41",
    "paperQuestionNumber": 41,
    "score": 13,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "二叉树-遍历算法",
    "type": "analysis",
    "question": "（13分）二叉树的带权路径长度（WPL）是二叉树中所有叶结点的带权路径长度之和。给定一棵二叉树 $T$，采用二叉链表存储，结点结构为：`[left | weight | right]`，其中叶结点的 weight 域保存该结点的非负权值。设 root 为指向 $T$ 的根结点的指针，请设计求 $T$ 的 WPL 的算法。要求：\n\n（1）给出算法的基本设计思想；\n\n（2）使用C或C++语言，给出二叉树结点的数据类型定义；\n\n（3）根据设计思想，采用C或C++语言描述算法，关键之处给出注释。",
    "correctAnswer": "递归（先序）遍历二叉树并传递当前深度，遇到叶结点累加 weight×深度，所得总和即 WPL；结点类型含 left、weight、right 三个域。",
    "explanation": "叶结点的带权路径长度 = 权值 × 该叶结点的深度（根深度为 0），所以只需在遍历时把深度带下去，在叶结点处累加即可。",
    "steps": [
     "（1）基本设计思想：WPL = 左子树中所有叶结点的带权路径长度之和 + 右子树中的和。设根深度为 0，递归函数带一个参数 d 表示当前结点深度：若当前结点是叶结点（左右孩子均空），返回 weight×d；否则返回左子树（深度 d+1）与右子树（深度 d+1）结果之和。对根调用一次即得 WPL。",
     "（2）结点类型定义：\n```c\ntypedef struct BiTNode {\n    int weight;                       // 叶结点存放非负权值\n    struct BiTNode *left, *right;     // 左、右孩子指针\n} BiTNode, *BiTree;\n```",
     "（3）算法实现：\n```c\nint WPL_rec(BiTree t, int d) {         // d: 当前结点深度\n    if (t == NULL) return 0;          // 空子树贡献为0(防御性判断)\n    if (t->left == NULL && t->right == NULL)\n        return t->weight * d;         // 叶结点: 权值 x 路径长度\n    return WPL_rec(t->left, d + 1) + WPL_rec(t->right, d + 1);\n}\nint WPL(BiTree root) {\n    return WPL_rec(root, 0);          // 根的深度为0\n}\n```",
     "复杂度说明：每个结点访问一次，时间 $O(n)$；递归栈深度为树高 h，空间 $O(h)$。也可以用层次遍历记录每层深度，非递归求解。"
    ],
    "keyPoints": [
     "WPL",
     "递归遍历",
     "二叉链表"
    ],
    "difficulty": "中等",
    "tags": [
     "2014真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2014-42",
    "paperQuestionNumber": 42,
    "score": 10,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "图-存储结构与最短路径",
    "type": "analysis",
    "question": "（10分）某网络中的路由器运行OSPF路由协议，题42表是路由器R1维护的主要链路状态信息（LSI），题42图是根据题42表及R1的接口名构造出来的网络拓扑。\n\n题42表　R1所维护的LSI\n\n|  |  | R1的LSI | R2的LSI | R3的LSI | R4的LSI | 备注 |\n|---|---|---|---|---|---|---|\n| Router ID |  | 10.1.1.1 | 10.1.1.2 | 10.1.1.5 | 10.1.1.6 | 标识路由器的IP地址 |\n| Link1 | ID | 10.1.1.2 | 10.1.1.1 | 10.1.1.6 | 10.1.1.5 | 所连路由器的Router ID |\n| Link1 | IP | 10.1.1.1 | 10.1.1.2 | 10.1.1.5 | 10.1.1.6 | Link1的本地IP地址 |\n| Link1 | Metric | 3 | 3 | 6 | 6 | Link1的费用 |\n| Link2 | ID | 10.1.1.5 | 10.1.1.6 | 10.1.1.1 | 10.1.1.2 | 所连路由器的Router ID |\n| Link2 | IP | 10.1.1.9 | 10.1.1.13 | 10.1.1.10 | 10.1.1.14 | Link2的本地IP地址 |\n| Link2 | Metric | 2 | 4 | 2 | 4 | Link2的费用 |\n| Net1 | Prefix | 192.1.1.0/24 | 192.1.6.0/24 | 192.1.5.0/24 | 192.1.7.0/24 | 直连网络Net1的网络前缀 |\n| Net1 | Metric | 1 | 1 | 1 | 1 | 到达直连网络Net1的费用 |\n\n【图】题42图　R1构造的网络拓扑：R1 的 E0 接口连接网络 192.1.1.0/24（费用 1）；R1 的 L0 接口（IP 10.1.1.1）与 R2（IP 10.1.1.2）相连，费用 3；R1 的 L1 接口（IP 10.1.1.9）与 R3（IP 10.1.1.10）相连，费用 2；R2 连接网络 192.1.6.0/24（费用 1）；R2（IP 10.1.1.13）与 R4（IP 10.1.1.14）相连，费用 4；R3 连接网络 192.1.5.0/24（费用 1）；R3（IP 10.1.1.5）与 R4（IP 10.1.1.6）相连，费用 6；R4 连接网络 192.1.7.0/24（费用 1）。\n\n请回答下列问题。\n\n（1）本题中的网络可抽象为数据结构中的哪种逻辑结构？\n\n（2）针对题42表中的内容，设计合理的链式存储结构，以保存题42表中的链路状态信息（LSI）。要求给出链式存储结构的数据类型定义，并画出对应题42表的链式存储结构示意图（示意图中可仅以ID标识结点）。\n\n（3）按照迪杰斯特拉（Dijkstra）算法的策略，依次给出R1到达题42图中子网192.1.x.x的最短路径及费用。",
    "correctAnswer": "（1）图（网状结构）。（2）以路由器为表头结点、链路/直连网络为弧结点的邻接表式链式结构（见步骤）。（3）R1 到 192.1.1.0/24：直接到达，费用 1；到 192.1.5.0/24：R1→R3，费用 3；到 192.1.6.0/24：R1→R2，费用 4；到 192.1.7.0/24：R1→R2→R4，费用 8。",
    "explanation": "OSPF 的链路状态信息本质上是一个带权图：路由器是顶点，链路是带费用的边，直连网络可看作挂在路由器上的末端结点。Dijkstra 按费用从小到大依次确定到各网络的最短路径。",
    "steps": [
     "（1）路由器之间以链路相互连接、形成多对多的关系，可抽象为图（带权图）结构。",
     "（2）数据类型定义（每个路由器一个表头结点，其后链接 Link 与 Net 两类弧结点）：\n```c\ntypedef struct {            // 链路信息\n    unsigned int ID;        // 所连路由器的Router ID\n    unsigned int IP;        // 本端接口IP\n} LinkInfo;\ntypedef struct {            // 直连网络信息\n    unsigned int Prefix;    // 网络前缀\n    unsigned int Mask;      // 掩码(或前缀长度)\n} NetInfo;\ntypedef struct ArcNode {    // 弧结点\n    int Flag;               // 1: Link, 2: Net\n    union { LinkInfo L; NetInfo N; } info;\n    unsigned int Metric;    // 费用\n    struct ArcNode *next;\n} ArcNode;\ntypedef struct HNode {      // 表头结点(路由器)\n    unsigned int RouterID;\n    ArcNode *firstArc;      // 指向该路由器的LSI链\n    struct HNode *next;     // 指向下一个路由器\n} HNode;\n```",
     "示意图（仅列 ID）：\n- 10.1.1.1 → [Link: 10.1.1.2, 10.1.1.1, 3] → [Link: 10.1.1.5, 10.1.1.9, 2] → [Net: 192.1.1.0/24, 1]\n- 10.1.1.2 → [Link: 10.1.1.1, 10.1.1.2, 3] → [Link: 10.1.1.6, 10.1.1.13, 4] → [Net: 192.1.6.0/24, 1]\n- 10.1.1.5 → [Link: 10.1.1.6, 10.1.1.5, 6] → [Link: 10.1.1.1, 10.1.1.10, 2] → [Net: 192.1.5.0/24, 1]\n- 10.1.1.6 → [Link: 10.1.1.5, 10.1.1.6, 6] → [Link: 10.1.1.2, 10.1.1.14, 4] → [Net: 192.1.7.0/24, 1]\n\n4 个表头结点也可存放在一维数组中（即邻接表形式）。",
     "（3）Dijkstra 过程：初始 R1 直连 192.1.1.0/24（1）、R2（3）、R3（2）。依次确定：192.1.1.0/24，费用 1；R3 费用 2，经 R3 得 192.1.5.0/24 费用 3、R4 费用 8；R2 费用 3，经 R2 得 192.1.6.0/24 费用 4、R4 费用 $3+4=7<8$，更新；再确定 192.1.5.0/24（3）、192.1.6.0/24（4）、R4（7），最后 192.1.7.0/24 费用 $7+1=8$。",
     "结果：\n\n| 步骤 | 目的网络 | 最短路径 | 费用 |\n|---|---|---|---|\n| 1 | 192.1.1.0/24 | 直接到达 | 1 |\n| 2 | 192.1.5.0/24 | R1→R3→192.1.5.0/24 | 3 |\n| 3 | 192.1.6.0/24 | R1→R2→192.1.6.0/24 | 4 |\n| 4 | 192.1.7.0/24 | R1→R2→R4→192.1.7.0/24 | 8 |"
    ],
    "keyPoints": [
     "图的逻辑结构",
     "邻接表",
     "Dijkstra算法"
    ],
    "difficulty": "中等",
    "tags": [
     "2014真题",
     "408",
     "数据结构"
    ],
    "hasFigure": true
   },
   {
    "id": "408-2014-43",
    "paperQuestionNumber": 43,
    "score": 9,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "网络层-路由表与OSPF",
    "type": "analysis",
    "question": "（9分）请根据题42描述的网络，继续回答下列问题。\n\n（1）假设路由表结构如下表所示，请给出题42图中R1的路由表，要求包括到达题42图中子网192.1.x.x的路由，且路由表中的路由项尽可能少。\n\n| 目的网络 | 下一跳 | 接口 |\n|---|---|---|\n|  |  |  |\n\n（2）当主机192.1.1.130向主机192.1.7.211发送一个TTL=64的IP分组时，R1通过哪个接口转发该IP分组？主机192.1.7.211收到的IP分组的TTL是多少？\n\n（3）若R1增加一条Metric为10的链路连接Internet，则题42表中R1的LSI需要增加哪些信息？",
    "correctAnswer": "（1）R1 路由表：192.1.1.0/24，直接，E0；192.1.6.0/23，下一跳 10.1.1.2，L0；192.1.5.0/24，下一跳 10.1.1.10，L1。（2）从 L0 转发，主机收到的 TTL=61。（3）增加一条特殊的直连网络：前缀 0.0.0.0/0，Metric 为 10。",
    "explanation": "192.1.6.0/24 与 192.1.7.0/24 的最短路径都经 R2，且两者恰好构成一个 /23 块，可以聚合。TTL 每经过一个路由器减 1。",
    "steps": [
     "（1）192.1.6.0/24 和 192.1.7.0/24 都经下一跳 R2（10.1.1.2）到达，可聚合为 192.1.6.0/23：\n\n| 目的网络 | 下一跳 | 接口 |\n|---|---|---|\n| 192.1.1.0/24 | —（直接交付） | E0 |\n| 192.1.6.0/23 | 10.1.1.2 | L0 |\n| 192.1.5.0/24 | 10.1.1.10 | L1 |",
     "（2）192.1.7.211 属于 192.1.6.0/23，R1 从 L0 接口转发给 R2。分组依次经过 R1、R2、R4 三个路由器，TTL 减 3，主机收到时 $TTL=64-3=61$。",
     "（3）连接 Internet 相当于一条默认路由。R1 的 LSI 需要增加一条直连网络信息：Prefix 为 0.0.0.0/0，Metric 为 10。"
    ],
    "keyPoints": [
     "路由聚合",
     "TTL",
     "默认路由"
    ],
    "difficulty": "中等",
    "tags": [
     "2014真题",
     "408",
     "计算机网络"
    ]
   },
   {
    "id": "408-2014-44",
    "paperQuestionNumber": 44,
    "score": 12,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "指令系统与流水线",
    "type": "analysis",
    "question": "（12分）某程序中有如下循环代码段 $P$：\n\n```c\nfor (i = 0; i < N; i++)\n    sum += A[i];\n```\n\n假设编译时变量 `sum` 和 $i$ 分别分配在寄存器 R1 和 R2 中，常量 $N$ 在寄存器 R6 中，数组 $A$ 的首地址在寄存器 R3 中。程序段 $P$ 起始地址为08048100H，对应的汇编代码和机器代码如题44表所示。\n\n题44表\n\n| 编号 | 地址 | 机器代码 | 汇编代码 | 注释 |\n|---|---|---|---|---|\n| 1 | 08048100H | 00022080H | loop: sll R4,R2,2 | (R2)<<2→R4 |\n| 2 | 08048104H | 00832020H | add R4,R4,R3 | (R4)+(R3)→R4 |\n| 3 | 08048108H | 8C850000H | load R5,0(R4) | ((R4)+0)→R5 |\n| 4 | 0804810CH | 00250820H | add R1,R1,R5 | (R1)+(R5)→R1 |\n| 5 | 08048110H | 20420001H | addi R2,R2,1 | (R2)+1→R2 |\n| 6 | 08048114H | 1446FFFAH | bne R2,R6,loop | if (R2)!=(R6) goto loop |\n\n执行上述代码的计算机M采用32位定长指令字，其中分支指令bne采用如下格式：\n\n| 31～26 | 25～21 | 20～16 | 15～0 |\n|---|---|---|---|\n| OP | Rs | Rd | OFFSET |\n\nOP为操作码；Rs和Rd为寄存器编号；OFFSET为偏移量，用补码表示。请回答下列问题，并说明理由。\n\n（1）M的存储器编址单位是什么？\n\n（2）已知sll指令实现左移功能，数组A中每个元素占多少位？\n\n（3）题44表中bne指令的OFFSET字段的值是多少？已知bne指令采用相对寻址方式，当前PC内容为bne指令地址，通过分析题44表中指令地址和bne指令内容，推断出bne指令的转移目标地址计算公式。\n\n（4）若M采用如下“按序发射、按序完成”的5级指令流水线：IF（取指）、ID（译码及取数）、EXE（执行）、MEM（访存）、WB（写回寄存器），且硬件不采取任何转发措施，分支指令的执行均引起3个时钟周期的阻塞，则P中哪些指令的执行会由于数据相关而发生流水线阻塞？哪条指令的执行会发生控制冒险？为什么指令1的执行不会因为与指令5的数据相关而发生阻塞？",
    "correctAnswer": "（1）字节。（2）32 位。（3）OFFSET=FFFAH，即 −6；转移目标地址 =(PC)+4+OFFSET×4。（4）指令 2、3、4、6 因数据相关而阻塞；指令 6（bne）会发生控制冒险；分支后有 3 个周期阻塞，下一轮指令 1 读 R2 时指令 5 已写回，所以不会阻塞。",
    "explanation": "相邻指令地址相差 4 而指令长 32 位，故按字节编址；sll 左移 2 位即乘 4，说明每个数组元素 4 字节。由 bne 的地址、目标地址和 OFFSET 可反推出相对寻址公式。",
    "steps": [
     "（1）指令长 32 位，相邻指令地址相差 4，说明每个地址单元 8 位，存储器按字节编址。",
     "（2）指令 1 把下标 i 左移 2 位（×4）后与数组首址相加得到元素地址，所以每个元素占 4 字节，即 32 位。",
     "（3）bne 机器码 1446FFFAH，低 16 位 OFFSET=FFFAH，补码值为 −6。bne 地址 08048114H，目标 loop 地址 08048100H，相差 $-14H=-20$。由 $08048100H=08048114H+4+(-6)\\times4$ 得转移目标地址公式：$(PC)+4+\\text{OFFSET}\\times4$。",
     "（4）无转发时，后一条指令要读前一条指令刚写的寄存器就会阻塞：指令 2 读指令 1 写的 R4，指令 3 读指令 2 写的 R4，指令 4 读指令 3 load 的 R5，指令 6 读指令 5 写的 R2，故指令 2、3、4、6 因数据相关而阻塞。指令 6 是条件分支，会发生控制冒险。指令 5 写 R2 与下一轮指令 1 读 R2 之间隔着 bne 及其 3 个周期的阻塞，到指令 1 读 R2 时指令 5 早已写回，因此不会阻塞。"
    ],
    "keyPoints": [
     "按字节编址",
     "相对寻址",
     "数据冒险",
     "控制冒险"
    ],
    "difficulty": "中等",
    "tags": [
     "2014真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2014-45",
    "paperQuestionNumber": 45,
    "score": 11,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "Cache与虚拟存储器综合",
    "type": "analysis",
    "question": "（11分）假设对于题44中的计算机M和程序段P的机器代码，M采用页式虚拟存储管理；P开始执行时，（R1）=（R2）= 0，（R6）= 1000，其机器代码已调入主存但不在Cache中；数组A未调入主存，且所有数组元素在同一页，并存储在磁盘同一个扇区。请回答下列问题，并说明理由。\n\n（1）P执行结束时，R2的内容是多少？\n\n（2）M的指令 Cache和数据 Cache分离。若指令Cache共有16行，Cache和主存交换的块大小为32字节，则其数据区的容量是多少？若仅考虑程序段P的执行，则指令Cache的命中率为多少？\n\n（3）P在执行过程中，哪条指令的执行可能发生溢出异常？哪条指令的执行可能产生缺页异常？对于数组A的访问，需要读磁盘和TLB至少各多少次？",
    "correctAnswer": "（1）R2=1000。（2）指令 Cache 数据区容量 512B；指令 Cache 命中率约 99.98%（5999/6000）。（3）指令 4（add R1,R1,R5）可能溢出；指令 3（load）可能缺页；对数组 A 至少读磁盘 1 次、访问 TLB 1001 次。",
    "explanation": "P 的 6 条指令共 24 字节且起始地址按 32B 对齐，全部落在一个主存块内，只有第一次取指缺失；数组 A 在同一页、同一扇区，只需一次缺页处理。",
    "steps": [
     "（1）循环每次 R2 加 1，直到 (R2)=(R6)=1000 时退出，结束时 R2=1000。",
     "（2）数据区容量 $=16\\times32\\text{B}=512\\text{B}$。P 共 6 条指令 24 字节，起始地址 08048100H 是 32 的倍数，所有指令在同一个主存块中。第一次取指缺失，调入该块后其余取指全部命中。共取指 $6\\times1000=6000$ 次，缺失 1 次，命中率 $=(6000-1)/6000\\approx99.98\\%$。",
     "（3）只有指令 4 做累加 sum+=A[i]，结果可能超出 32 位范围而溢出（指令 1、2、5 是地址/下标运算，不会溢出）。load（指令 3）访问数组 A，而 A 未调入主存，会产生缺页异常。",
     "第一次执行 load 时 TLB 缺失、发生缺页，从磁盘读入 A 所在页（A 在同一扇区，读盘 1 次）；缺页处理后重新执行该 load，此后 TLB 中有该页表项。load 共执行 1000 次，加上重新执行的一次，访问 TLB 共 1001 次（若把最初缺失后更新 TLB 后的再次查找也算上，可计为 1002 次）。"
    ],
    "keyPoints": [
     "Cache命中率",
     "溢出异常",
     "缺页异常",
     "TLB"
    ],
    "difficulty": "中等",
    "tags": [
     "2014真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2014-46",
    "paperQuestionNumber": 46,
    "score": 7,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "文件管理-文件分配方式",
    "type": "analysis",
    "question": "（7分）文件F由200条记录组成，记录从1开始编号。用户打开文件后，欲将内存中的一条记录插入到文件F中，作为其第30条记录。请回答下列问题，并说明理由。\n\n（1）若文件系统采用连续分配方式，每个磁盘块存放一条记录，文件F存储区域前后均有足够的空闲磁盘空间，则完成上述插入操作最少需要访问多少次磁盘块？F的文件控制块内容会发生哪些改变？\n\n（2）若文件系统采用链接分配方式，每个磁盘块存放一条记录和一个链接指针，则完成上述插入操作需要访问多少次磁盘块？若每个磁盘块大小为1KB，其中4个字节存放链接指针，则该文件系统支持的文件最大长度是多少？",
    "correctAnswer": "（1）最少访问磁盘 59 次；FCB 中文件的起始地址和文件长度发生改变。（2）访问磁盘 31 次；文件最大长度为 $(1024-4)\\times2^{32}\\text{B}=4080\\text{GB}$。",
    "explanation": "连续分配下插入记录必须移动数据；前面有空闲空间时，把前 29 条记录各前移一块代价最小。链接分配只需找到第 29 块并修改指针。",
    "steps": [
     "（1）把前 29 条记录依次向前移动一个盘块（每条读 1 次、写 1 次），空出位置后写入新记录作为第 30 条：$29\\times2+1=59$ 次。文件起始块号前移了一块、长度增加一块，所以 FCB 中的文件起始地址和文件大小改变。",
     "（2）从头读前 29 块以找到第 29 块中的链接指针（读 29 次）；把新记录与原第 29 块中的指针写入一个空闲块（写 1 次）；修改第 29 块的指针指向新块并写回（写 1 次）。共 $29+2=31$ 次。",
     "指针 4 字节=32 位，最多可寻址 $2^{32}$ 个盘块；每块存放数据 $1024-4=1020$ 字节。最大文件长度 $=1020\\times2^{32}\\text{B}=4080\\text{GB}$。"
    ],
    "keyPoints": [
     "连续分配",
     "链接分配",
     "最大文件长度"
    ],
    "difficulty": "中等",
    "tags": [
     "2014真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2014-47",
    "paperQuestionNumber": 47,
    "score": 8,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "进程同步-生产者消费者",
    "type": "analysis",
    "question": "（8分）系统中有多个生产者进程和多个消费者进程，共享一个能存放1000件产品的环形缓冲区（初始为空）。当缓冲区未满时，生产者进程可以放入其生产的一件产品，否则等待；当缓冲区未空时，消费者进程可以从缓冲区取走一件产品，否则等待。要求一个消费者进程从缓冲区连续取走10件产品后，其他消费者进程才可以取产品。请使用信号量的P、V（wait（）、signal（））操作实现进程间的互斥与同步，要求写出完整的过程，并说明所用信号量的含义和初值。",
    "correctAnswer": "信号量：empty=1000（空位数），full=0（产品数），mutex1=1（生产者互斥），mutex2=1（消费者互斥，保证一个消费者连续取 10 件）。消费者在 P(mutex2) 与 V(mutex2) 之间循环 10 次 P(full)…取产品…V(empty)。",
    "explanation": "在经典多生产者多消费者模型基础上，让消费者在取 10 件产品的整个过程中一直持有消费者互斥信号量，其他消费者就无法插入。",
    "steps": [
     "信号量：`semaphore empty = 1000;` 空缓冲区数；`semaphore full = 0;` 已有产品数；`semaphore mutex1 = 1;` 生产者之间互斥访问缓冲区；`semaphore mutex2 = 1;` 消费者之间互斥，并保证一次连续取 10 件。另设 `int in = 0, out = 0;` 为环形缓冲区指针。",
     "生产者进程：\n```text\nwhile (TRUE) {\n    生产一件产品;\n    P(empty);              // 等待空位\n    P(mutex1);\n    buf[in] = 产品; in = (in + 1) % 1000;\n    V(mutex1);\n    V(full);               // 产品数加1\n}\n```",
     "消费者进程：\n```text\nwhile (TRUE) {\n    P(mutex2);             // 独占取货权\n    for (int i = 0; i < 10; i++) {\n        P(full);           // 等待产品\n        取出 buf[out]; out = (out + 1) % 1000;\n        V(empty);          // 空位加1\n    }\n    V(mutex2);             // 取满10件后才释放\n    消费产品;\n}\n```",
     "生产者只用 mutex1、消费者只用 mutex2，由于 in 与 out 指向不同单元（由 empty/full 保证），生产者与消费者可以并发操作缓冲区。消费者持有 mutex2 时若 P(full) 阻塞，只会阻塞其他消费者，生产者仍可生产，不会死锁。"
    ],
    "keyPoints": [
     "生产者-消费者",
     "互斥信号量",
     "连续取10件"
    ],
    "difficulty": "中等",
    "tags": [
     "2014真题",
     "408",
     "操作系统"
    ]
   }
  ]
 },
 {
  "id": "paper-408-2013",
  "year": 2013,
  "domain": "cs_408",
  "category": "408",
  "paperType": "real",
  "badgeLabel": "2013 全国统考",
  "title": "2013 年全国硕士研究生招生考试 · 408 计算机学科专业基础真题",
  "subtitle": "全国统考 · 代码 408 · 满分 150 分 · 180 分钟",
  "totalScore": 150,
  "durationMinutes": 180,
  "description": "2013 年408全国统考真题整卷，共 47 题，含答案与逐题解析。",
  "isRecalled": false,
  "sources": [
   "https://raw.githubusercontent.com/DzmingLi/408-official-resources/master/历年真题+参考解答/2013/2013.typ",
   "https://raw.githubusercontent.com/DzmingLi/408-official-resources/master/历年真题+参考解答/2013/2013-答案.typ",
   "https://raw.githubusercontent.com/neville-studio/408-exam-paper/main/papers-rebuild/2013.pdf",
   "https://raw.githubusercontent.com/neville-studio/408-exam-paper/main/answers/2013-answer.pdf"
  ],
  "questions": [
   {
    "id": "408-2013-01",
    "paperQuestionNumber": 1,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "线性表-链表",
    "type": "choice",
    "question": "已知两个长度分别为 m和n的升序链表，若将它们合并为一个长度为m+n的降序链表，则最坏情况下的时间复杂度是",
    "options": [
     "A. $O(n)$",
     "B. $O(m \\times n)$",
     "C. $O(\\min(m, n))$",
     "D. $O(\\max(m, n))$"
    ],
    "correctAnswer": "D",
    "explanation": "合并两个升序链表时每比较一次就确定一个结点的位置（用头插法即可得到降序）。最坏情况是两表元素交替出现，直到两表都扫描到尾才结束，共需约 $m+n$ 次比较，因此时间复杂度为 $O(m+n)=O(\\max(m,n))$。",
    "keyPoints": [
     "有序链表合并",
     "时间复杂度"
    ],
    "difficulty": "简单",
    "tags": [
     "2013真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2013-02",
    "paperQuestionNumber": 2,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "栈与队列",
    "type": "choice",
    "question": "一个栈的入栈序列为1，2，3，…，n，其出栈序列是$p_1 , p_2 , p_3 , \\ldots , p_n$ 。若 $p_2 = 3$ ，则$p_3$可能取值的个数是",
    "options": [
     "A. n-3",
     "B. n-2",
     "C. n-1",
     "D. 无法确定"
    ],
    "correctAnswer": "C",
    "explanation": "$p_2=3$ 说明 3 是第二个出栈的元素，此前 1、2 都已入栈，第一个出栈的只能是 1 或 2（或在 3 入栈前就出栈的那个）。若 $p_1=1$，则此时栈顶是 2，$p_3$ 可以是 2，也可以先压入 4…k 再弹出 k；若 $p_1=2$，$p_3$ 可以是 1 或 4～n 中任一。综合起来 $p_3$ 可取除 3 以外的所有值，共 $n-1$ 个。",
    "keyPoints": [
     "出栈序列",
     "栈的合法性"
    ],
    "difficulty": "中等",
    "tags": [
     "2013真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2013-03",
    "paperQuestionNumber": 3,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "平衡二叉树",
    "type": "choice",
    "question": "若将关键字1,2,3,4,5,6,7依次插入到初始为空的平衡二叉树 T中，则T中平衡因子为0的分支结点的个数是",
    "options": [
     "A. 0",
     "B. 1",
     "C. 2",
     "D. 3"
    ],
    "correctAnswer": "D",
    "explanation": "依次插入 1～7 会多次触发 RR 旋转：插 3 后以 2 为根；插 5 后调整为 2(1,4(3,5))；插 6 后根变为 4；插 7 后 6 成为 5、7 的父结点。最终得到完全平衡的树 4(2(1,3),6(5,7))，三个分支结点 4、2、6 的平衡因子都为 0，共 3 个。",
    "keyPoints": [
     "AVL插入与旋转",
     "平衡因子"
    ],
    "difficulty": "中等",
    "tags": [
     "2013真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2013-04",
    "paperQuestionNumber": 4,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "哈夫曼树",
    "type": "choice",
    "question": "已知三叉树T中6个叶结点的权分别是2，3，4，5，6，7，T的带权（外部）路径长度最小是",
    "options": [
     "A. 27",
     "B. 46",
     "C. 54",
     "D. 56"
    ],
    "correctAnswer": "B",
    "explanation": "构造严格三叉哈夫曼树需满足 $(n_0-1)\\bmod 2=0$，6 个叶结点不满足，应补 1 个权为 0 的虚叶结点。依次合并最小的三个：{0,2,3}→5，{4,5,5}→14，{6,7,14}→27。WPL 等于所有新建内部结点权值之和 $5+14+27=46$（虚结点权为 0 不影响）。",
    "keyPoints": [
     "三叉哈夫曼树",
     "带权路径长度"
    ],
    "difficulty": "中等",
    "tags": [
     "2013真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2013-05",
    "paperQuestionNumber": 5,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "线索二叉树",
    "type": "choice",
    "question": "若 X是后序线索二叉树中的叶结点，且X存在左兄弟结点 Y，则 X的右线索指向的是",
    "options": [
     "A. X的父结点",
     "B. 以 Y为根的子树的最左下结点",
     "C. X的左兄弟结点 Y",
     "D. 以 Y为根的子树的最右下结点"
    ],
    "correctAnswer": "A",
    "explanation": "X 是叶结点且有左兄弟 Y，说明 X 是其父结点的右孩子。后序遍历中，右孩子访问完之后紧接着访问父结点，所以 X 的后序后继就是父结点；X 为叶结点，右指针为线索，指向这个后继，即 X 的父结点。",
    "keyPoints": [
     "后序线索化",
     "后序后继"
    ],
    "difficulty": "简单",
    "tags": [
     "2013真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2013-06",
    "paperQuestionNumber": 6,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "二叉排序树",
    "type": "choice",
    "question": "在任意一棵非空二叉排序树 $T_1$中，删除某结点v之后形成二叉排序树 $T_2$，再将 v插入 $T_2$形成二叉排序树$T_3$。下列关于 $T_1$与 $T_3$的叙述中，正确的是\n\nI. 若 v是 $T_1$的叶结点，则 $T_1$与 $T_3$不同\n\nⅡ. 若 v是 $T_1$的叶结点，则 $T_1$与 $T_3$相同\n\nⅢ. 若 v不是 $T_1$的叶结点，则 $T_1$与 $T_3$不同\n\nⅣ. 若 v不是 $T_1$的叶结点，则 $T_1$与 $T_3$相同",
    "options": [
     "A. 仅Ⅰ、Ⅲ",
     "B. 仅Ⅰ、Ⅳ",
     "C. 仅Ⅱ、Ⅲ",
     "D. 仅Ⅱ、Ⅳ"
    ],
    "correctAnswer": "C",
    "explanation": "新插入的结点总是作为叶结点挂到树上。若 v 原来就是叶结点，删除后再插入，它会沿相同的比较路径回到原位置，$T_1$ 与 $T_3$ 相同（Ⅱ对）；若 v 原来不是叶结点，删除时需用前驱或后继顶替它，再插入的 v 成为叶结点，树形必然改变（Ⅲ对）。",
    "keyPoints": [
     "BST删除",
     "BST插入"
    ],
    "difficulty": "中等",
    "tags": [
     "2013真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2013-07",
    "paperQuestionNumber": 7,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "图的存储",
    "type": "choice",
    "question": "设图的邻接矩阵 A 如下所示。各顶点的度依次是\n\n$$\\mathbf{A} = \\begin{bmatrix}0 & 1 & 0 & 1 \\\\ 0 & 0 & 1 & 1 \\\\ 0 & 1 & 0 & 0 \\\\ 1 & 0 & 0 & 0\\end{bmatrix}$$",
    "options": [
     "A. 1,2,1,2",
     "B. 2,2,1,1",
     "C. 3,4,2,3",
     "D. 4,4,2,2"
    ],
    "correctAnswer": "C",
    "explanation": "矩阵不对称，故为有向图，顶点的度=出度+入度。各行非零元素个数（出度）为 2、2、1、1，各列非零元素个数（入度）为 1、2、1、2，相加得 3、4、2、3。",
    "keyPoints": [
     "邻接矩阵",
     "有向图的度"
    ],
    "difficulty": "简单",
    "tags": [
     "2013真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2013-08",
    "paperQuestionNumber": 8,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "图的遍历",
    "type": "choice",
    "question": "若对如下无向图进行遍历，则下列选项中，不是广度优先遍历序列的是\n\n【图】无向图，8 个顶点 a～h，边为：a–b、a–e、a–h、b–c、b–d、c–d、c–h、e–f、e–g。",
    "options": [
     "A. h,c,a,b,d,e,g,f",
     "B. e,a,f,g,b,h,c,d",
     "C. d,b,c,a,h,e,f,g",
     "D. a,b,c,d,h,e,f,g"
    ],
    "correctAnswer": "D",
    "explanation": "BFS 访问某顶点后，要先把它的所有未访问邻接点访问完。选项 D 从 a 出发，a 的邻接点是 b、e、h，但序列在 b 之后立即出现了 c（c 不与 a 相邻），而 e、h 还没被访问，因此 D 不是广度优先序列（它实际上是一个深度优先序列）。其余三项逐层检查都满足 BFS 规则。",
    "keyPoints": [
     "广度优先遍历",
     "BFS序列判定"
    ],
    "difficulty": "简单",
    "tags": [
     "2013真题",
     "408",
     "数据结构"
    ],
    "hasFigure": true
   },
   {
    "id": "408-2013-09",
    "paperQuestionNumber": 9,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "关键路径",
    "type": "choice",
    "question": "下列 AOE网表示一项包含8个活动的工程。通过同时加快若干活动的进度可以缩短整个工程的工期。下列选项中，加快其进度就可以缩短工程工期的是\n\n【图】AOE 网，事件（顶点）1～6，1 为源点、6 为汇点；活动（有向边，权为持续时间）：a：1→2，3；b：1→3，8；d：3→2，4；c：2→4，9；e：2→5，6；f：3→5，10；g：4→6，6；h：5→6，9。",
    "options": [
     "A. c和e",
     "B. d和c",
     "C. f和d",
     "D. f和h"
    ],
    "correctAnswer": "C",
    "explanation": "求事件最早发生时间：$ve(1)=0,ve(3)=8,ve(2)=\\max(3,8+4)=12,ve(4)=21,ve(5)=\\max(18,18)=18,ve(6)=27$。总工期 27，关键路径有三条：b-d-c-g、b-d-e-h、b-f-h。要缩短工期必须同时缩短所有关键路径，只有“f 和 d”能覆盖全部三条路径，故选 C。",
    "keyPoints": [
     "AOE网",
     "关键路径",
     "缩短工期"
    ],
    "difficulty": "中等",
    "tags": [
     "2013真题",
     "408",
     "数据结构"
    ],
    "hasFigure": true
   },
   {
    "id": "408-2013-10",
    "paperQuestionNumber": 10,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "B树",
    "type": "choice",
    "question": "在一棵高度为2的5阶B树中，所含关键字的个数最少是",
    "options": [
     "A. 5",
     "B. 7",
     "C. 8",
     "D. 14"
    ],
    "correctAnswer": "A",
    "explanation": "5 阶 B 树中根结点至少 1 个关键字，其余非根结点至少 $\\lceil 5/2\\rceil-1=2$ 个关键字。高度为 2 时关键字最少的情形是：根有 1 个关键字、2 个孩子，每个孩子 2 个关键字，共 $1+2\\times2=5$ 个。",
    "keyPoints": [
     "B树结点关键字数",
     "最少关键字"
    ],
    "difficulty": "简单",
    "tags": [
     "2013真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2013-11",
    "paperQuestionNumber": 11,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "排序-基数排序",
    "type": "choice",
    "question": "对给定的关键字序列110，119，007，911，114，120，122进行基数排序，则第2趟分配收集后得到的关键字序列是",
    "options": [
     "A. 007，110，119，114，911，120，122",
     "B. 007，110，119，114，911，122，120",
     "C. 007，110，911，114，119，120，122",
     "D. 110，120，911，122，114，007，119"
    ],
    "correctAnswer": "C",
    "explanation": "第 1 趟按个位分配收集：110,120,911,122,114,007,119。第 2 趟按十位分配（同一桶内保持上一趟的相对次序）：十位 0：007；十位 1：110,911,114,119；十位 2：120,122。收集得 007,110,911,114,119,120,122。",
    "keyPoints": [
     "LSD基数排序",
     "分配与收集"
    ],
    "difficulty": "简单",
    "tags": [
     "2013真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2013-12",
    "paperQuestionNumber": 12,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "计算机性能指标",
    "type": "choice",
    "question": "某计算机主频为1.2GHz，其指令分为4类，它们在基准程序中所占比例及CPI如下表所示。\n\n| 指令类型 | 所占比例 | CPI |\n|---|---|---|\n| A | 50% | 2 |\n| B | 20% | 3 |\n| C | 10% | 4 |\n| D | 20% | 5 |\n\n该机的 MIPS 数是",
    "options": [
     "A. 100",
     "B. 200",
     "C. 400",
     "D. 600"
    ],
    "correctAnswer": "C",
    "explanation": "平均 $\\mathrm{CPI}=0.5\\times2+0.2\\times3+0.1\\times4+0.2\\times5=3$。$\\mathrm{MIPS}=\\dfrac{\\text{主频}}{\\mathrm{CPI}\\times10^6}=\\dfrac{1.2\\times10^9}{3\\times10^6}=400$。",
    "keyPoints": [
     "CPI",
     "MIPS"
    ],
    "difficulty": "简单",
    "tags": [
     "2013真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2013-13",
    "paperQuestionNumber": 13,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "浮点数表示-IEEE754",
    "type": "choice",
    "question": "某数采用IEEE754单精度浮点数格式表示为C6400000H，则该数的值是",
    "options": [
     "A. $- 1.5 \\times 2^{13}$",
     "B. $- 1.5 \\times 2^{12}$",
     "C. $- 0.5 \\times 2^{13}$",
     "D. $- 0.5 \\times 2^{12}$"
    ],
    "correctAnswer": "A",
    "explanation": "C6400000H = 1100 0110 0100 0000 …：符号位 1 为负；阶码 1000 1100 = 140，真实指数 $140-127=13$；尾数 .100…0，加隐藏位得 1.1B = 1.5。故值为 $-1.5\\times2^{13}$。",
    "keyPoints": [
     "IEEE 754单精度",
     "阶码偏置127"
    ],
    "difficulty": "简单",
    "tags": [
     "2013真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2013-14",
    "paperQuestionNumber": 14,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "定点数运算",
    "type": "choice",
    "question": "某字长为8位的计算机中，已知整型变量x、y的机器数分别为 $[x]_{\\text{补}} = 11110100$、$[y]_{\\text{补}} = 10110000$。若整型变量 $z = 2 * x + y / 2$，则 z的机器数为",
    "options": [
     "A. 11000000",
     "B. 00100100",
     "C. 10101010",
     "D. 溢出"
    ],
    "correctAnswer": "A",
    "explanation": "$[x]_补=11110100$ 即 $x=-12$，$[y]_补=10110000$ 即 $y=-80$。$2x=-24$（左移一位 11101000，未溢出），$y/2=-40$（算术右移 11011000），$z=-64$，补码为 11000000，没有溢出。",
    "keyPoints": [
     "补码运算",
     "算术移位"
    ],
    "difficulty": "中等",
    "tags": [
     "2013真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2013-15",
    "paperQuestionNumber": 15,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "校验码-海明码",
    "type": "choice",
    "question": "用海明码对长度为8位的数据进行检/纠错时，若能纠正一位错，则校验位数至少为",
    "options": [
     "A. 2",
     "B. 3",
     "C. 4",
     "D. 5"
    ],
    "correctAnswer": "C",
    "explanation": "纠一位错的海明码需满足 $2^k\\ge n+k+1$。$n=8$ 时，$k=3$ 得 $8<12$ 不满足，$k=4$ 得 $16\\ge13$ 满足，所以至少 4 位校验位。",
    "keyPoints": [
     "海明码校验位数"
    ],
    "difficulty": "简单",
    "tags": [
     "2013真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2013-16",
    "paperQuestionNumber": 16,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "虚拟存储器-TLB",
    "type": "choice",
    "question": "某计算机主存地址空间大小为256MB，按字节编址。虚拟地址空间大小为4GB，采用页式存储管理，页面大小为4KB，TLB（快表）采用全相联映射，有4个页表项，内容如下表所示。\n\n| 有效位 | 标记 | 页框号 | … |\n|---|---|---|---|\n| 0 | FF180H | 0002H | … |\n| 1 | 3FFF1H | 0035H | … |\n| 0 | 02FF3H | 0351H | … |\n| 1 | 03FFFH | 0153H | … |\n\n则对虚拟地址03FF F180H进行虚实地址变换的结果是",
    "options": [
     "A. 0153180H",
     "B. 0035180H",
     "C. TLB缺失",
     "D. 缺页"
    ],
    "correctAnswer": "A",
    "explanation": "页大小 4KB，页内偏移 12 位，虚拟地址 03FF F180H 的虚页号为高 20 位 03FFFH、页内偏移 180H。全相联 TLB 中标记 03FFFH 的项有效位为 1，命中，页框号 0153H。物理地址=页框号拼接偏移=0153180H（28 位，对应 256MB 主存）。",
    "keyPoints": [
     "页式地址变换",
     "TLB全相联"
    ],
    "difficulty": "中等",
    "tags": [
     "2013真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2013-17",
    "paperQuestionNumber": 17,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "寻址方式",
    "type": "choice",
    "question": "假设变址寄存器R的内容为1000H，指令中的形式地址为2000H；地址1000H中的内容为2000H，地址2000H中的内容为3000H，地址3000H中的内容为4000H，则变址寻址方式下访问到的操作数是",
    "options": [
     "A. 1000H",
     "B. 2000H",
     "C. 3000H",
     "D. 4000H"
    ],
    "correctAnswer": "D",
    "explanation": "变址寻址的有效地址 $EA=(R)+A=1000H+2000H=3000H$，按此地址访存取得操作数 4000H。",
    "keyPoints": [
     "变址寻址",
     "有效地址"
    ],
    "difficulty": "简单",
    "tags": [
     "2013真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2013-18",
    "paperQuestionNumber": 18,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "指令流水线",
    "type": "choice",
    "question": "某CPU主频为1.03GHz，采用4级指令流水线，每个流水段的执行需要1个时钟周期。假定CPU执行了100条指令，在其执行过程中，没有发生任何流水线阻塞，此时流水线的吞吐率为",
    "options": [
     "A. $0.25 \\times 10^9$条指令/秒",
     "B. $0.97 \\times 10^9$条指令/秒",
     "C. $1.0 \\times 10^9$条指令/秒",
     "D. $1.03 \\times 10^9$条指令/秒"
    ],
    "correctAnswer": "C",
    "explanation": "4 级流水线执行 100 条指令无阻塞，需 $4+(100-1)=103$ 个时钟周期，时钟周期为 $1/1.03\\,\\mathrm{GHz}$，总时间 $103/(1.03\\times10^9)=10^{-7}$ s。吞吐率 $=100/10^{-7}=1.0\\times10^9$ 条/秒。",
    "keyPoints": [
     "流水线吞吐率"
    ],
    "difficulty": "中等",
    "tags": [
     "2013真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2013-19",
    "paperQuestionNumber": 19,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "I/O接口与总线标准",
    "type": "choice",
    "question": "下列选项中，用于设备和设备控制器（I/O接口）之间互连的接口标准是",
    "options": [
     "A. PCI",
     "B. USB",
     "C. AGP",
     "D. PCI-Express"
    ],
    "correctAnswer": "B",
    "explanation": "PCI、AGP、PCI-Express 都是连接主板上各部件或扩展卡的系统级总线标准；USB 是连接外部设备与其 I/O 接口（主机控制器）的串行接口标准，所以选 USB。",
    "keyPoints": [
     "总线标准",
     "USB"
    ],
    "difficulty": "简单",
    "tags": [
     "2013真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2013-20",
    "paperQuestionNumber": 20,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "外存-RAID",
    "type": "choice",
    "question": "下列选项中，用于提高RAID可靠性的措施有\n\nⅠ. 磁盘镜像　Ⅱ. 条带化　Ⅲ. 奇偶校验　Ⅳ. 增加Cache机制",
    "options": [
     "A. 仅Ⅰ、Ⅱ",
     "B. 仅Ⅰ、Ⅲ",
     "C. 仅Ⅰ、Ⅲ和Ⅳ",
     "D. 仅Ⅱ、Ⅲ和Ⅳ"
    ],
    "correctAnswer": "B",
    "explanation": "磁盘镜像（RAID1）通过冗余副本、奇偶校验（RAID3/5 等）通过冗余校验信息来恢复故障盘数据，都能提高可靠性；条带化只提高并行读写速度，增加 Cache 只提高访问速度，都不提高可靠性。",
    "keyPoints": [
     "RAID",
     "磁盘镜像",
     "奇偶校验"
    ],
    "difficulty": "简单",
    "tags": [
     "2013真题",
     "408",
     "计算机组成原理"
    ],
    "answerNote": "此题在来源整理稿中因 RAID 已移出现行考纲而加删除线，此处按原卷保留。"
   },
   {
    "id": "408-2013-21",
    "paperQuestionNumber": 21,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "外存-磁盘",
    "type": "choice",
    "question": "某磁盘的转速为10000转/分，平均寻道时间是6 ms，磁盘传输速率是20 MB/s，磁盘控制器延迟为0.2 ms，读取一个4KB的扇区所需的平均时间约为",
    "options": [
     "A. 9 ms",
     "B. 9.4 ms",
     "C. 12 ms",
     "D. 12.4 ms"
    ],
    "correctAnswer": "B",
    "explanation": "转速 10000 转/分，转一圈 6 ms，平均旋转延迟 3 ms；传输 4KB 约需 $4\\text{KB}/20\\text{MB/s}\\approx0.2$ ms。总时间 $\\approx6+3+0.2+0.2=9.4$ ms（寻道+旋转延迟+传输+控制器延迟）。",
    "keyPoints": [
     "磁盘访问时间",
     "旋转延迟"
    ],
    "difficulty": "简单",
    "tags": [
     "2013真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2013-22",
    "paperQuestionNumber": 22,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "I/O方式-中断与DMA",
    "type": "choice",
    "question": "下列关于中断 I/O 方式和 DMA方式比较的叙述中，错误的是",
    "options": [
     "A. 中断 I/O 方式请求的是 CPU 处理时间，DMA 方式请求的是总线使用权",
     "B. 中断响应发生在一条指令执行结束后，DMA 响应发生在一个总线事务完成后",
     "C. 中断 I/O 方式下数据传送通过软件完成，DMA 方式下数据传送由硬件完成",
     "D. 中断 I/O 方式适用于所有外部设备，DMA 方式仅适用于快速外部设备"
    ],
    "correctAnswer": "D",
    "explanation": "A、B、C 都是二者的正确区别。D 错误：中断方式每传送一个数据都要 CPU 执行中断服务程序，对高速设备开销过大、可能丢数据，并不适用于所有外设；DMA 主要用于高速、成批传送的设备。",
    "keyPoints": [
     "中断I/O",
     "DMA"
    ],
    "difficulty": "中等",
    "tags": [
     "2013真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2013-23",
    "paperQuestionNumber": 23,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "文件管理-文件操作",
    "type": "choice",
    "question": "用户在删除某文件的过程中，操作系统不可能执行的操作是",
    "options": [
     "A. 删除此文件所在的目录",
     "B. 删除与此文件关联的目录项",
     "C. 删除与此文件对应的文件控制块",
     "D. 释放与此文件关联的内存缓冲区"
    ],
    "correctAnswer": "A",
    "explanation": "删除文件时要删除其目录项、回收其 FCB/索引结点和所占磁盘块，并释放与之关联的内存缓冲区等；但文件所在的目录是包含其他文件的独立对象，删除一个文件不会删除其所在目录。",
    "keyPoints": [
     "文件删除",
     "目录项与FCB"
    ],
    "difficulty": "简单",
    "tags": [
     "2013真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2013-24",
    "paperQuestionNumber": 24,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "文件管理-物理结构",
    "type": "choice",
    "question": "为支持CD-ROM中视频文件的快速随机播放，播放性能最好的文件数据块组织方式是",
    "options": [
     "A. 连续结构",
     "B. 链式结构",
     "C. 直接索引结构",
     "D. 多级索引结构"
    ],
    "correctAnswer": "A",
    "explanation": "CD-ROM 只读，文件不会增长或修改，没有连续分配的缺点；连续结构可以直接按偏移计算出盘块位置，不需要读链指针或索引块，随机定位最快，播放性能最好。",
    "keyPoints": [
     "连续分配",
     "随机访问"
    ],
    "difficulty": "简单",
    "tags": [
     "2013真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2013-25",
    "paperQuestionNumber": 25,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "I/O管理-I/O软件层次",
    "type": "choice",
    "question": "用户程序发出磁盘 I/O请求后，系统的处理流程是：用户程序 $\\rightarrow$系统调用处理程序$\\rightarrow$设备驱动程序$\\rightarrow$中断处理程序。其中，计算数据所在磁盘的柱面号、磁头号、扇区号的程序是",
    "options": [
     "A. 用户程序",
     "B. 系统调用处理程序",
     "C. 设备驱动程序",
     "D. 中断处理程序"
    ],
    "correctAnswer": "C",
    "explanation": "把逻辑块号转换为磁盘的柱面号、磁头号、扇区号属于与具体设备相关的操作，由设备驱动程序完成；系统调用处理程序只做与设备无关的检查和转交，中断处理程序负责 I/O 完成后的善后。",
    "keyPoints": [
     "设备驱动程序",
     "I/O软件层次"
    ],
    "difficulty": "简单",
    "tags": [
     "2013真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2013-26",
    "paperQuestionNumber": 26,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "文件管理-索引结点",
    "type": "choice",
    "question": "若某文件系统索引结点（inode）中有直接地址项和间接地址项，则下列选项中，与单个文件长度**无关**的因素是",
    "options": [
     "A. 索引结点的总数",
     "B. 间接地址索引的级数",
     "C. 地址项的个数",
     "D. 文件块大小"
    ],
    "correctAnswer": "A",
    "explanation": "单个文件的最大长度取决于 inode 中地址项的个数、间接索引的级数以及盘块大小（决定每个索引块能放多少地址）。索引结点的总数只决定系统能容纳多少个文件，与单个文件长度无关。",
    "keyPoints": [
     "inode",
     "最大文件长度"
    ],
    "difficulty": "简单",
    "tags": [
     "2013真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2013-27",
    "paperQuestionNumber": 27,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "I/O管理-缓冲区",
    "type": "choice",
    "question": "设系统缓冲区和用户工作区均采用单缓冲，从外设读入1个数据块到系统缓冲区的时间为100，从系统缓冲区读入1个数据块到用户工作区的时间为5，对用户工作区中的1个数据块进行分析的时间为90（如下图所示）。进程从外设读入并分析2个数据块的最短时间是\n\n【图】自下而上三个方框：外设 →（箭头标 100）→ 系统缓冲区 →（箭头标 5）→ 用户工作区；用户工作区上方有一个自环箭头，标 90（表示分析）。",
    "options": [
     "A. 200",
     "B. 295",
     "C. 300",
     "D. 390"
    ],
    "correctAnswer": "C",
    "explanation": "第 1 块：0～100 读入系统缓冲区，100～105 送入用户区，105～195 分析。系统缓冲区在 105 时空出，第 2 块在 105～205 读入，205～210 送用户区（此时用户区已空闲），210～300 分析。最短总时间为 300。",
    "keyPoints": [
     "单缓冲",
     "时间计算"
    ],
    "difficulty": "中等",
    "tags": [
     "2013真题",
     "408",
     "操作系统"
    ],
    "hasFigure": true
   },
   {
    "id": "408-2013-28",
    "paperQuestionNumber": 28,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "操作系统基本概念-中断与系统调用",
    "type": "choice",
    "question": "下列选项中，会导致用户进程从用户态切换到内核态的操作是\n\nI. 整数除以零 II. sin()函数调用 III. read系统调用",
    "options": [
     "A. 仅Ⅰ、Ⅱ",
     "B. 仅Ⅰ、Ⅲ",
     "C. 仅Ⅱ、Ⅲ",
     "D. I、Ⅱ和Ⅲ"
    ],
    "correctAnswer": "B",
    "explanation": "整数除以零产生异常，CPU 转入内核态执行异常处理；read 是系统调用，通过陷入指令进入内核态。sin() 是普通库函数，在用户态完成计算，不需要切换。故选Ⅰ、Ⅲ。",
    "keyPoints": [
     "用户态与内核态",
     "异常",
     "系统调用"
    ],
    "difficulty": "简单",
    "tags": [
     "2013真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2013-29",
    "paperQuestionNumber": 29,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "操作系统引导",
    "type": "choice",
    "question": "计算机开机后，操作系统最终被加载到",
    "options": [
     "A. BIOS",
     "B. ROM",
     "C. EPROM",
     "D. RAM"
    ],
    "correctAnswer": "D",
    "explanation": "开机时 CPU 先执行 ROM 中的 BIOS 程序，BIOS 再通过引导程序把操作系统从磁盘装入内存（RAM），操作系统最终在 RAM 中运行。",
    "keyPoints": [
     "系统引导",
     "内存"
    ],
    "difficulty": "简单",
    "tags": [
     "2013真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2013-30",
    "paperQuestionNumber": 30,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "虚拟内存-缺页处理",
    "type": "choice",
    "question": "若用户进程访问内存时产生缺页，则下列选项中，操作系统可能执行的操作是\n\nI. 处理越界错 II. 置换页 III. 分配内存",
    "options": [
     "A. 仅Ⅰ、Ⅱ",
     "B. 仅Ⅱ、Ⅲ",
     "C. 仅Ⅰ、Ⅲ",
     "D. I、Ⅱ和Ⅲ"
    ],
    "correctAnswer": "B",
    "explanation": "缺页说明所访问的页合法但不在内存。若有空闲页框则为其分配内存（Ⅲ），否则按置换算法置换一页（Ⅱ）。越界错误是在地址检查阶段由越界中断处理的，不是缺页处理会执行的操作。",
    "keyPoints": [
     "缺页中断",
     "页面置换"
    ],
    "difficulty": "中等",
    "tags": [
     "2013真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2013-31",
    "paperQuestionNumber": 31,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "处理机调度",
    "type": "choice",
    "question": "某系统正在执行三个进程P1、P2和P3，各进程的计算（CPU）时间和I/O时间比例如下表所示。\n\n| 进程 | 计算时间 | I/O时间 |\n|---|---|---|\n| P1 | 90% | 10% |\n| P2 | 50% | 50% |\n| P3 | 15% | 85% |\n\n为提高系统资源利用率，合理的进程优先级设置应为",
    "options": [
     "A. P1 > P2 > P3",
     "B. P3 > P2 > P1",
     "C. P2 > P1 = P3",
     "D. P1 > P2 = P3"
    ],
    "correctAnswer": "B",
    "explanation": "I/O 时间占比越大的进程，每次占用 CPU 的时间越短，让它优先运行可以尽快发出 I/O 请求，使 CPU 与 I/O 设备并行工作，提高资源利用率。因此 I/O 繁忙的 P3 优先级最高，计算繁忙的 P1 最低：P3>P2>P1。",
    "keyPoints": [
     "I/O型进程",
     "优先级设置"
    ],
    "difficulty": "简单",
    "tags": [
     "2013真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2013-32",
    "paperQuestionNumber": 32,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "死锁-银行家算法",
    "type": "choice",
    "question": "下列关于银行家算法的叙述中，正确的是",
    "options": [
     "A. 银行家算法可以预防死锁",
     "B. 当系统处于安全状态时，系统中一定无死锁进程",
     "C. 当系统处于不安全状态时，系统中一定会出现死锁进程",
     "D. 银行家算法破坏了死锁必要条件中的“请求和保持”条件"
    ],
    "correctAnswer": "B",
    "explanation": "银行家算法属于死锁避免而不是预防，它不破坏任何必要条件（A、D 错）。系统处于安全状态时一定存在安全序列，不会有死锁（B 对）；不安全状态只是可能导致死锁，并不一定已经死锁（C 错）。",
    "keyPoints": [
     "银行家算法",
     "安全状态"
    ],
    "difficulty": "简单",
    "tags": [
     "2013真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2013-33",
    "paperQuestionNumber": 33,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "体系结构-OSI模型",
    "type": "choice",
    "question": "在OSI参考模型中，下列功能需由应用层的相邻层实现的是",
    "options": [
     "A. 对话管理",
     "B. 数据格式转换",
     "C. 路由选择",
     "D. 可靠数据传输"
    ],
    "correctAnswer": "B",
    "explanation": "与应用层相邻的是表示层，其功能是数据格式转换、加密解密、压缩等。对话管理属于会话层，路由选择属于网络层，可靠数据传输主要由传输层（及数据链路层）完成。",
    "keyPoints": [
     "OSI七层",
     "表示层"
    ],
    "difficulty": "简单",
    "tags": [
     "2013真题",
     "408",
     "计算机网络"
    ]
   },
   {
    "id": "408-2013-34",
    "paperQuestionNumber": 34,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "物理层-编码",
    "type": "choice",
    "question": "若下图为10BaseT网卡接收到的信号波形，则该网卡收到的比特串是\n\n【图】曼彻斯特编码信号波形，共 8 个比特周期（虚线为比特边界）。各比特周期内电平依次为（前半周期/后半周期）：低/高、低/高、高/低、高/低、低/高、高/低、高/低、低/高。",
    "options": [
     "A. 00110110",
     "B. 10101101",
     "C. 01010010",
     "D. 11000101"
    ],
    "correctAnswer": "A",
    "explanation": "10BaseT 以太网采用曼彻斯特编码，每个比特中间都有一次跳变。题中约定前高后低表示 1、前低后高表示 0：按图中 8 个比特的跳变方向依次为 低高、低高、高低、高低、低高、高低、高低、低高，得到 00110110。",
    "keyPoints": [
     "曼彻斯特编码",
     "10BaseT"
    ],
    "difficulty": "简单",
    "tags": [
     "2013真题",
     "408",
     "计算机网络"
    ],
    "hasFigure": true
   },
   {
    "id": "408-2013-35",
    "paperQuestionNumber": 35,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "物理层-交换方式",
    "type": "choice",
    "question": "主机甲通过1个路由器（存储转发方式）与主机乙互联，两段链路的数据传输速率均为10 Mbps，主机甲分别采用报文交换和分组大小为10kb的分组交换向主机乙发送1个大小为$8 \\text{Mb} \\ (1 \\text{M} = 10^6)$的报文。若忽略链路传播延迟、分组头开销和分组拆装时间，则两种交换方式完成该报文传输所需的总时间分别为",
    "options": [
     "A. 800 ms、1600 ms",
     "B. 801 ms、1600 ms",
     "C. 1600 ms、800 ms",
     "D. 1600 ms、801 ms"
    ],
    "correctAnswer": "D",
    "explanation": "报文交换：每段链路发送 8Mb 需 $8\\text{Mb}/10\\text{Mbps}=800$ ms，存储转发经 2 段，共 1600 ms。分组交换：分成 800 个 10kb 分组，每个发送 1 ms；甲连续发完需 800 ms，最后一个分组再经路由器转发 1 ms，共 801 ms。",
    "keyPoints": [
     "报文交换",
     "分组交换",
     "存储转发时延"
    ],
    "difficulty": "中等",
    "tags": [
     "2013真题",
     "408",
     "计算机网络"
    ]
   },
   {
    "id": "408-2013-36",
    "paperQuestionNumber": 36,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "数据链路层-介质访问控制",
    "type": "choice",
    "question": "下列介质访问控制方法中，可能发生冲突的是",
    "options": [
     "A. CDMA",
     "B. CSMA",
     "C. TDMA",
     "D. FDMA"
    ],
    "correctAnswer": "B",
    "explanation": "CDMA、TDMA、FDMA 都是信道划分方式，各站使用正交码片、不同时隙或不同频段，不会冲突。CSMA 属于随机访问协议，多个站可能几乎同时检测到信道空闲而同时发送，从而发生冲突。",
    "keyPoints": [
     "随机访问",
     "CSMA"
    ],
    "difficulty": "简单",
    "tags": [
     "2013真题",
     "408",
     "计算机网络"
    ]
   },
   {
    "id": "408-2013-37",
    "paperQuestionNumber": 37,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "数据链路层-HDLC",
    "type": "choice",
    "question": "HDLC协议对01111100 01111110组帧后对应的比特串为",
    "options": [
     "A. 01111100 00111110 10",
     "B. 01111100 01111101 01111110",
     "C. 01111100 01111101 0",
     "D. 01111100 01111110 01111101"
    ],
    "correctAnswer": "A",
    "explanation": "HDLC 采用零比特填充：在连续 5 个 1 之后插入一个 0。原串 01111100 01111110 中，开头的 5 个 1 后插 0，后面 6 个 1 中前 5 个 1 后插 0，得 011111000 0111110 10，即 01111100 00111110 10。",
    "keyPoints": [
     "零比特填充",
     "HDLC组帧"
    ],
    "difficulty": "简单",
    "tags": [
     "2013真题",
     "408",
     "计算机网络"
    ],
    "answerNote": "此题在来源整理稿中因 HDLC 已移出现行考纲而加删除线，此处按原卷保留。"
   },
   {
    "id": "408-2013-38",
    "paperQuestionNumber": 38,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "数据链路层-交换机",
    "type": "choice",
    "question": "对于100 Mbps的以太网交换机，当输出端口无排队，以直通交换（cut-through switching）方式转发一个以太网帧（不包括前导码）时，引入的转发延迟至少是",
    "options": [
     "A. 0 $\\mu s$",
     "B. 0.48 $\\mu s$",
     "C. 5.12 $\\mu s$",
     "D. 121.44 $\\mu s$"
    ],
    "correctAnswer": "B",
    "explanation": "直通交换只需收到帧首部的目的 MAC 地址（6 字节）就开始转发。接收 48 位在 100 Mbps 下需 $48/(100\\times10^6)=0.48\\,\\mu s$，这就是至少引入的转发延迟。",
    "keyPoints": [
     "直通交换",
     "转发时延"
    ],
    "difficulty": "简单",
    "tags": [
     "2013真题",
     "408",
     "计算机网络"
    ]
   },
   {
    "id": "408-2013-39",
    "paperQuestionNumber": 39,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "传输层-TCP",
    "type": "choice",
    "question": "主机甲与主机乙之间已建立一个TCP连接，双方持续有数据传输，且数据无差错与丢失。若甲收到1个来自乙的TCP段，该段的序号为1913、确认序号为2046、有效载荷为100字节，则甲立即发送给乙的TCP段的序号和确认序号分别是",
    "options": [
     "A. 2046、2012",
     "B. 2046、2013",
     "C. 2047、2012",
     "D. 2047、2013"
    ],
    "correctAnswer": "B",
    "explanation": "乙发来的段确认号为 2046，说明乙期望甲下一个发送序号为 2046 的字节，所以甲发送段的序号为 2046；乙这一段序号 1913、载荷 100 字节，甲期望收到的下一个字节是 2013，确认号为 2013。",
    "keyPoints": [
     "TCP序号",
     "确认号"
    ],
    "difficulty": "简单",
    "tags": [
     "2013真题",
     "408",
     "计算机网络"
    ]
   },
   {
    "id": "408-2013-40",
    "paperQuestionNumber": 40,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "应用层-电子邮件",
    "type": "choice",
    "question": "下列关于 SMTP 协议的叙述中，正确的是\n\nI. 只支持传输7比特 ASCII码内容\n\nⅡ. 支持在邮件服务器之间发送邮件\n\nⅢ. 支持从用户代理向邮件服务器发送邮件\n\nⅣ. 支持从邮件服务器向用户代理发送邮件",
    "options": [
     "A. 仅Ⅰ、Ⅱ和Ⅲ",
     "B. 仅Ⅰ、Ⅱ和Ⅳ",
     "C. 仅Ⅰ、Ⅲ和Ⅳ",
     "D. 仅Ⅱ、Ⅲ和Ⅳ"
    ],
    "correctAnswer": "A",
    "explanation": "SMTP 只能传送 7 位 ASCII 文本（非 ASCII 内容要靠 MIME 编码），用于用户代理向邮件服务器发送邮件以及邮件服务器之间转发邮件，是“推”协议。从邮件服务器向用户代理取邮件要用 POP3 或 IMAP，故Ⅳ错。",
    "keyPoints": [
     "SMTP",
     "POP3"
    ],
    "difficulty": "简单",
    "tags": [
     "2013真题",
     "408",
     "计算机网络"
    ]
   },
   {
    "id": "408-2013-41",
    "paperQuestionNumber": 41,
    "score": 13,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "线性表-顺序表算法",
    "type": "analysis",
    "question": "（13分）已知一个整数序列$A=(a_0,a_1,\\cdots,a_{n-1})$，其中 $0 \\le a_i < n$（ $0 \\le i < n$ ）。若存在$a_{p_1}=a_{p_2}=\\cdots=a_{p_m}=x$ 且 $m>n/2$（$0\\le p_k<n,\\ 1\\le k\\le m$），则称 x为 A的主元素。例如$A=(0,5,5,3,5,7,5,5)$，则5为主元素；又如$A=(0,5,5,3,5,1,5,7)$，则A中没有主元素。假设 A中的n个元素保存在一个一维数组中，请设计一个尽可能高效的算法，找出A的主元素。若存在主元素，则输出该元素；否则输出-1。要求：\n\n（1）给出算法的基本设计思想。\n\n（2）根据设计思想，采用C或C++或Java语言描述算法，关键之处给出注释。\n\n（3）说明你所设计算法的时间复杂度和空间复杂度。",
    "correctAnswer": "用“候选+计数”（摩尔投票）法一趟选出候选主元素，再扫描一趟统计其出现次数验证；时间复杂度 $O(n)$，空间复杂度 $O(1)$。",
    "explanation": "主元素出现次数超过一半，若每次把两个不同的元素“互相抵消”，最后剩下的只可能是主元素。据此第一趟扫描维护一个候选值和计数，第二趟验证候选值的出现次数是否大于 $n/2$。",
    "steps": [
     "（1）基本设计思想：第一趟扫描选候选。令 c=A[0]、count=1；对后续每个元素，若等于 c 则 count+1；若不等且 count>0 则 count-1；若 count 已为 0，则把当前元素设为新的候选 c 并令 count=1。由于主元素出现次数超过其余元素之和，它不可能被完全抵消，所以若存在主元素，最后的 c 一定是它。第二趟扫描统计 c 的实际出现次数，若大于 n/2 则输出 c，否则输出 -1。",
     "（2）算法实现（C语言）：\n```c\nint Majority(int A[], int n) {\n    int c = A[0], count = 1;          // c: 候选主元素, count: 净计数\n    for (int i = 1; i < n; i++) {\n        if (A[i] == c) count++;        // 与候选相同, 计数加1\n        else if (count > 0) count--;   // 不同则抵消一次\n        else { c = A[i]; count = 1; }  // 计数为0, 更换候选\n    }\n    count = 0;\n    for (int i = 0; i < n; i++)        // 第二趟: 统计候选的真实次数\n        if (A[i] == c) count++;\n    return (count > n / 2) ? c : -1;   // 超过一半才是主元素\n}\n```",
     "（3）复杂度：两趟线性扫描，时间复杂度 $O(n)$；只用了常数个辅助变量，空间复杂度 $O(1)$。（另一种可行解法是利用 $0\\le a_i<n$ 开一个长度为 n 的计数数组，时间 $O(n)$、空间 $O(n)$。）"
    ],
    "keyPoints": [
     "主元素",
     "摩尔投票法",
     "O(n)时间O(1)空间"
    ],
    "difficulty": "中等",
    "tags": [
     "2013真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2013-42",
    "paperQuestionNumber": 42,
    "score": 10,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "查找-顺序查找与折半查找",
    "type": "analysis",
    "question": "（10分）设包含4个数据元素的集合$S$ = {“do”，“for”，“repeat”，“while”}，各元素的查找概率依次为：$p_1 = 0.35$，$p_2 = 0.15$，$p_3 = 0.15$，$p_4 = 0.35$。将S保存在一个长度为4的顺序表中，采用折半查找法，查找成功时的平均查找长度为2.2。请回答：\n\n（1）若采用顺序存储结构保存S，且要求平均查找长度更短，则元素应如何排列？应使用何种查找方法？查找成功时的平均查找长度是多少？\n\n（2）若采用链式存储结构保存S，且要求平均查找长度更短，则元素应如何排列？应使用何种查找方法？查找成功时的平均查找长度是多少？",
    "correctAnswer": "（1）顺序存储，按查找概率从大到小排列（如 do, while, for, repeat），用顺序查找，$ASL=2.1$。（2）链式存储，同样按概率降序构成单链表并顺序查找，$ASL=2.1$；或用二叉链表构造以 for/repeat 为根的二叉排序树，$ASL=2.0$。",
    "explanation": "各元素查找概率不等时，把高概率元素放在前面能缩短平均查找长度；链式存储还可以利用二叉排序树使高概率元素处于较浅的层次。",
    "steps": [
     "（1）顺序存储：把元素按查找概率降序排列，如 do(0.35)、while(0.35)、for(0.15)、repeat(0.15)，采用顺序查找。$ASL=0.35\\times1+0.35\\times2+0.15\\times3+0.15\\times4=2.1<2.2$。",
     "（2）链式存储方案一：同样按概率降序构成单链表，顺序查找，$ASL=2.1$。",
     "（2）链式存储方案二：用二叉链表构造二叉排序树，让 do、while 都在第 2 层，例如根为 for，其左孩子 do、右孩子 while，repeat 为 while 的左孩子（或根为 repeat，左孩子 do、右孩子 while，for 为 do 的右孩子）。采用二叉排序树查找，$ASL=0.15\\times1+0.35\\times2+0.35\\times2+0.15\\times3=2.0$。"
    ],
    "keyPoints": [
     "平均查找长度",
     "按概率排序",
     "二叉排序树"
    ],
    "difficulty": "中等",
    "tags": [
     "2013真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2013-43",
    "paperQuestionNumber": 43,
    "score": 9,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "存储器-多体交叉与Cache",
    "type": "analysis",
    "question": "（9分）某32位计算机，CPU主频为800MHz，Cache命中时的CPI为4，Cache块大小为32字节；主存采用8体交叉存储方式，每个体的存储字长为32位、存储周期为40ns；存储器总线宽度为32位，总线时钟频率为200MHz，支持突发传送总线事务。每次读突发传送总线事务的过程包括：送首地址和命令、存储器准备数据、传送数据。每次突发传送32字节，传送地址或32位数据均需要一个总线时钟周期。请回答下列问题，要求给出理由或计算过程。\n\n（1）CPU和总线的时钟周期各为多少？总线的带宽（即最大数据传输率）为多少？\n\n（2）Cache缺失时，需要用几个读突发传送总线事务来完成一个主存块的读取？\n\n（3）存储器总线完成一次读突发传送总线事务所需的时间是多少？\n\n（4）若程序BP执行过程中，共执行了100条指令，平均每条指令需进行1.2次访存，Cache缺失率为 5% ，不考虑替换等开销，则BP的CPU执行时间是多少？",
    "correctAnswer": "（1）CPU 时钟周期 1.25 ns，总线时钟周期 5 ns，总线带宽 800 MB/s；（2）1 个；（3）85 ns；（4）1010 ns。",
    "explanation": "关键是理解突发传送：地址只送一次，8 个存储体每隔 5 ns 依次启动，第一个数据 40 ns 后就绪，此后每个总线周期传一个 32 位字。",
    "steps": [
     "（1）CPU 时钟周期 $=1/800\\text{MHz}=1.25$ ns；总线时钟周期 $=1/200\\text{MHz}=5$ ns；总线宽 32 位=4B，每个总线周期传 4B，带宽 $=4\\text{B}\\times200\\text{MHz}=800$ MB/s。",
     "（2）一次突发传送 32 字节，正好等于 Cache 块大小，所以 Cache 缺失时只需 1 个读突发传送总线事务。",
     "（3）送首地址和命令 1 个总线周期（5 ns）；8 体交叉，第一个体读出数据需 40 ns（其余各体每隔 5 ns 依次启动，存取与传送重叠）；传送 8 个 32 位数据需 8 个总线周期（40 ns）。合计 $5+40+40=85$ ns。",
     "（4）命中时的执行时间：$100\\times4\\times1.25\\text{ns}=500$ ns。缺失带来的额外开销：访存次数 $100\\times1.2=120$，缺失 $120\\times5\\%=6$ 次，每次 85 ns，共 510 ns。BP 的 CPU 执行时间 $=500+510=1010$ ns。"
    ],
    "keyPoints": [
     "总线带宽",
     "突发传送",
     "多体交叉存储器",
     "CPU执行时间"
    ],
    "difficulty": "中等",
    "tags": [
     "2013真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2013-44",
    "paperQuestionNumber": 44,
    "score": 14,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "指令系统与数据通路",
    "type": "analysis",
    "question": "（14分）某计算机采用16位定长指令字格式，其CPU中有一个标志寄存器，其中包含进位/借位标志CF、零标志ZF和符号标志NF。假定为该机设计了条件转移指令，其格式如下：\n\n| 15～11 | 10 | 9 | 8 | 7～0 |\n|---|---|---|---|---|\n| 00000 | C | Z | N | OFFSET |\n\n其中，00000为操作码OP；C、Z和N分别为CF、ZF和NF的对应检测位，某检测位为1时表示需检测对应标志，需检测的标志位中只要有一个为1就转移，否则不转移，例如，若$\\text{C} = 1, \\quad \\text{Z} = 0, \\quad \\text{N} = 1$，则需检测CF和NF的值，当CF=1或NF=1时发生转移；OFFSET是相对偏移量，用补码表示。转移执行时，转移目标地址为（PC）+2+2×OFFSET；顺序执行时，下条指令地址为（PC）+2。请回答下列问题。\n\n（1）该计算机存储器按字节编址还是按字编址？该条件转移指令向后（反向）最多可跳转多少条指令？\n\n（2）某条件转移指令的地址为200CH，指令内容如下图所示，若该指令执行时$\\text{CF} = 0$、$\\text{ZF} = 0$、$\\text{NF} = 1$，则该指令执行后PC的值是多少？若该指令执行时 $\\text{CF} = 1$、$\\text{ZF} = 0$、$\\text{NF} = 0$，则该指令执行后PC的值又是多少？请给出计算过程。\n\n| 15～11 | 10 | 9 | 8 | 7～0 |\n|---|---|---|---|---|\n| 00000 | 0 | 1 | 1 | 11100011 |\n\n（3）实现“无符号数比较小于等于时转移”功能的指令中，C、Z和N应各是什么？\n\n（4）以下是该指令对应的数据通路示意图，要求给出图中部件①～③的名称或功能说明。\n\n【图】数据通路示意：标志寄存器输出的 CF、ZF、NF 分别与部件①（存放指令，字段为 OP、C、Z、N、OFFSET）中的 C、Z、N 位两两送入三个与门，三个与门的输出再送入一个或门，或门输出作为多路选择器的选择控制信号；部件①的 OFFSET 字段经“符号扩展器”后送入部件②，②的输出送入部件③；PC 的内容与常数 2 送入“加法器”，加法器的输出一路送入部件③、一路直接送入多路选择器；部件③的输出也送入多路选择器；多路选择器的输出写回 PC。",
    "correctAnswer": "（1）按字节编址；向后最多跳 127 条指令。（2）CF=0、ZF=0、NF=1 时转移，PC=1FD4H；CF=1、ZF=0、NF=0 时不转移，PC=200EH。（3）C=1，Z=1，N=0。（4）①指令寄存器；②移位寄存器（左移一位，即×2）；③加法器（计算转移目标地址）。",
    "explanation": "指令 16 位、顺序执行 PC+2，说明一条指令占 2 个编址单位，即按字节编址；OFFSET 是 8 位补码，目标地址 = PC+2+2×OFFSET。",
    "steps": [
     "（1）指令长 16 位，顺序执行时 PC+2，故存储器按字节编址。OFFSET 为 8 位补码，取值 −128～127；转移目标 $=(PC)+2+2\\times\\text{OFFSET}$，当 OFFSET=−128 时目标为 $(PC)-254$，即回到当前指令之前第 127 条指令处，所以向后最多跳 127 条指令。",
     "（2）该指令 C=0、Z=1、N=1，只检测 ZF 和 NF。第一种情况 NF=1，满足转移条件。OFFSET=11100011B=E3H，即 −29，$2\\times(-29)=-58=-3AH$，目标地址 $=200CH+2-3AH=1FD4H$，执行后 PC=1FD4H。第二种情况 ZF=0、NF=0（CF 不检测），不转移，PC=200CH+2=200EH。",
     "（3）无符号数比较 A≤B 时，执行 A−B：A<B 时产生借位 CF=1，A=B 时 ZF=1，与符号位 NF 无关，所以 C=1、Z=1、N=0。",
     "（4）部件①存放当前指令的各字段，是指令寄存器 IR；部件②把符号扩展后的 OFFSET 乘 2，是左移一位的移位器；部件③把 (PC)+2 与 2×OFFSET 相加得到转移目标地址，是加法器。多路选择器依据或门输出在 (PC)+2 与目标地址间选择写回 PC。"
    ],
    "keyPoints": [
     "相对寻址",
     "条件转移",
     "标志位",
     "数据通路"
    ],
    "difficulty": "中等",
    "tags": [
     "2013真题",
     "408",
     "计算机组成原理"
    ],
    "hasFigure": true
   },
   {
    "id": "408-2013-45",
    "paperQuestionNumber": 45,
    "score": 7,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "进程同步-信号量",
    "type": "analysis",
    "question": "（7分）某博物馆最多可容纳500人同时参观，有一个出入口，该出入口一次仅允许一个人通过。参观者的活动描述如下：\n\n```text\ncobegin\n参观者进程 i：\n    ...\n    进门；\n    ...\n    参观；\n    ...\n    出门；\n    ...\ncoend\n```\n\n请添加必要的信号量和P、V（或wait（）、signal（））操作，以实现上述过程中的互斥与同步。要求写出完整的过程，说明信号量的含义并赋初值。",
    "correctAnswer": "设 empty=500（馆内剩余容量）、mutex=1（出入口互斥）。参观者：P(empty)；P(mutex)；进门；V(mutex)；参观；P(mutex)；出门；V(mutex)；V(empty)。",
    "explanation": "两个约束：馆内人数不超过 500，用计数信号量控制；出入口一次只能通过一人，进门和出门共用一个互斥信号量。",
    "steps": [
     "信号量定义：`semaphore empty = 500;` 表示博物馆还能容纳的人数；`semaphore mutex = 1;` 表示出入口这一互斥资源。",
     "参观者进程：\n```text\ncobegin\n参观者进程 i:\n{\n    ...\n    P(empty);   // 申请一个参观名额, 满500人时等待\n    P(mutex);   // 占用出入口\n    进门;\n    V(mutex);   // 释放出入口\n    参观;\n    P(mutex);   // 再次占用出入口\n    出门;\n    V(mutex);\n    V(empty);   // 归还名额\n    ...\n}\ncoend\n```",
     "注意 P(empty) 必须放在 P(mutex) 之前：若先占出入口再等名额，馆满时会占着门不放，里面的人出不去，导致死锁。"
    ],
    "keyPoints": [
     "信号量",
     "互斥",
     "资源计数"
    ],
    "difficulty": "简单",
    "tags": [
     "2013真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2013-46",
    "paperQuestionNumber": 46,
    "score": 8,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "内存管理-分页存储",
    "type": "analysis",
    "question": "（8分）某计算机主存按字节编址，逻辑地址和物理地址都是32位，页表项大小为4字节。请回答下列问题。\n\n（1）若使用一级页表的分页存储管理方式，逻辑地址结构为：\n\n| 页号(20位) | 页内偏移量(12位) |\n|---|---|\n\n则页的大小是多少字节？页表最大占用多少字节？\n\n（2）若使用二级页表的分页存储管理方式，逻辑地址结构为：\n\n| 页目录号(10位) | 页表索引(10位) | 页内偏移量(12位) |\n|---|---|---|\n\n设逻辑地址为LA，请分别给出其对应的页目录号和页表索引的表达式。\n\n（3）采用（1）中的分页存储管理方式，一个代码段起始逻辑地址为00008000H，其长度为8KB，被装载到从物理地址00900000H开始的连续主存空间中。页表从主存00200000H开始的物理地址处连续存放，如下图所示（地址大小自下向上递增）。请计算出该代码段对应的两个页表项的物理地址，这两个页表项中的页框号以及代码页面2的起始物理地址。\n\n【图】左侧为页表，起始于物理地址 0020 0000H（地址自下向上递增），其中相邻两个页表项自下而上分别存放“页框号 1”（该页表项的物理地址记为物理地址 1）和“页框号 2”（物理地址 2）；右侧为主存中连续的两个页面：“代码页面 1”起始于 0090 0000H，“代码页面 2”起始于物理地址 3。页框号 1 指向代码页面 1，页框号 2 指向代码页面 2。",
    "correctAnswer": "（1）页大小 4KB（4096 字节），页表最大 4MB；（2）页目录号 $=((\\text{unsigned})LA\\gg22)\\&0x3FF$，页表索引 $=((\\text{unsigned})LA\\gg12)\\&0x3FF$；（3）物理地址1=00200020H，物理地址2=00200024H，页框号1=00900H，页框号2=00901H，代码页面2起始物理地址=00901000H。",
    "explanation": "页内偏移位数决定页大小；页表项数 = 虚拟地址空间/页大小；页表项物理地址 = 页表起始地址 + 页号×页表项大小。",
    "steps": [
     "（1）页内偏移 12 位，页大小 $2^{12}=4$KB。页号 20 位，页表最多 $2^{20}$ 项，每项 4B，页表最大 $2^{20}\\times4\\text{B}=4$MB。",
     "（2）页目录号是逻辑地址的高 10 位：$((\\text{unsigned int})LA \\gg 22)\\ \\&\\ 0x3FF$（右移 22 位后也可不再与）；页表索引是中间 10 位：$((\\text{unsigned int})LA \\gg 12)\\ \\&\\ 0x3FF$。",
     "（3）代码段起始逻辑地址 00008000H，页号为 8，长度 8KB 占第 8、9 两页。页表项地址：$00200000H+8\\times4=00200020H$（物理地址1），$00200000H+9\\times4=00200024H$（物理地址2）。",
     "代码装入从 00900000H 开始的连续主存，页框号为物理地址高 20 位：页框号1=00900H，页框号2=00901H。代码页面 2 的起始物理地址 = 00901H 拼接 000H = 00901000H（物理地址3）。"
    ],
    "keyPoints": [
     "页表大小",
     "二级页表地址划分",
     "页表项地址计算"
    ],
    "difficulty": "中等",
    "tags": [
     "2013真题",
     "408",
     "操作系统"
    ],
    "hasFigure": true
   },
   {
    "id": "408-2013-47",
    "paperQuestionNumber": 47,
    "score": 9,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "网络层-路由聚合与路由协议",
    "type": "analysis",
    "question": "（9分）假设Internet的两个自治系统构成的网络如题47图所示，自治系统AS1由路由器R1连接两个子网构成；自治系统AS2由路由器R2、R3互联并连接3个子网构成。各子网地址、R2的接口名、R1与R3的部分接口IP地址如题47图所示。\n\n【图】题47图 网络拓扑结构：AS1 中，路由器 R1 连接子网 153.14.5.0/25 和 153.14.5.128/25；R1 与 AS2 的路由器 R2 之间有一条链路，R1 在该链路上的接口 IP 地址为 153.14.3.2，R2 的对应接口为 S0；R2 的 E0 接口直连子网 194.17.20.128/25；R2 的 S1 接口与路由器 R3 相连，R3 在该链路上的接口 IP 地址为 194.17.24.2；R3 连接子网 194.17.20.0/25 和 194.17.21.0/24。\n\n请回答下列问题。\n\n（1）假设路由表结构如下表所示。请利用路由聚合技术，给出R2的路由表，要求包括到达题47图中所有子网的路由，且路由表中的路由项尽可能少。\n\n| 目的网络 | 下一跳 | 接口 |\n|---|---|---|\n|  |  |  |\n\n（2）若R2收到一个目的IP地址为194.17.20.200的IP分组，R2会通过哪个接口转发该IP分组？\n\n（3）R1与R2之间利用哪个路由协议交换路由信息？该路由协议的报文被封装到哪个协议的分组中进行传输？",
    "correctAnswer": "（1）R2 路由表：153.14.5.0/24，下一跳 153.14.3.2，接口 S0；194.17.20.0/23，下一跳 194.17.24.2，接口 S1；194.17.20.128/25，直接交付，接口 E0。（2）从 E0 转发。（3）BGP（BGP4），报文封装在 TCP 报文段中传输。",
    "explanation": "聚合时把经同一下一跳可达的连续地址块合并；聚合块中“缺”的那部分由更长前缀的路由项覆盖，转发时按最长前缀匹配。",
    "steps": [
     "（1）AS1 的 153.14.5.0/25 与 153.14.5.128/25 合起来就是 153.14.5.0/24，都经 R1 到达。AS2 中 194.17.20.0/25 与 194.17.21.0/24 都经 R3 到达，可聚合进 194.17.20.0/23；该块中的 194.17.20.128/25 实际直连在 R2 的 E0 上，单独列出一条更长前缀的路由即可。",
     "R2 的路由表：\n\n| 目的网络 | 下一跳 | 接口 |\n|---|---|---|\n| 153.14.5.0/24 | 153.14.3.2 | S0 |\n| 194.17.20.0/23 | 194.17.24.2 | S1 |\n| 194.17.20.128/25 | —（直接交付） | E0 |",
     "（2）194.17.20.200 同时匹配 194.17.20.0/23 和 194.17.20.128/25（200 的二进制为 1100 1000，最高位为 1），按最长前缀匹配选 /25，从 E0 接口转发。",
     "（3）R1 与 R2 分属不同自治系统，应使用外部网关协议 BGP（BGP-4）交换路由信息；BGP 报文封装在 TCP 报文段中传送（端口 179）。"
    ],
    "keyPoints": [
     "路由聚合",
     "最长前缀匹配",
     "BGP"
    ],
    "difficulty": "中等",
    "tags": [
     "2013真题",
     "408",
     "计算机网络"
    ],
    "hasFigure": true
   }
  ]
 },
 {
  "id": "paper-408-2012",
  "year": 2012,
  "domain": "cs_408",
  "category": "408",
  "paperType": "real",
  "badgeLabel": "2012 全国统考",
  "title": "2012 年全国硕士研究生招生考试 · 408 计算机学科专业基础真题",
  "subtitle": "全国统考 · 代码 408 · 满分 150 分 · 180 分钟",
  "totalScore": 150,
  "durationMinutes": 180,
  "description": "2012 年408全国统考真题整卷，共 47 题，含答案与逐题解析。",
  "isRecalled": false,
  "sources": [
   "https://raw.githubusercontent.com/DzmingLi/408-official-resources/master/历年真题+参考解答/2012/2012.typ",
   "https://raw.githubusercontent.com/DzmingLi/408-official-resources/master/历年真题+参考解答/2012/2012-答案.typ",
   "https://raw.githubusercontent.com/neville-studio/408-exam-paper/main/papers-rebuild/2012.pdf",
   "https://raw.githubusercontent.com/neville-studio/408-exam-paper/main/answers/2012-answer.pdf",
   "https://raw.githubusercontent.com/DzmingLi/408-official-resources/master/历年真题+参考解答/真题订正.org"
  ],
  "questions": [
   {
    "id": "408-2012-01",
    "paperQuestionNumber": 1,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "时间复杂度",
    "type": "choice",
    "question": "求整数 $n$（$n \\ge 0$）阶乘的算法如下，其时间复杂度是\n\n```c\nint fact(int n) {\n    if (n <= 1) return 1;\n    return n * fact(n - 1);\n}\n```",
    "options": [
     "A. $O(\\log_2 n)$",
     "B. $O(n)$",
     "C. $O(n\\log_2 n)$",
     "D. $O(n^2)$"
    ],
    "correctAnswer": "B",
    "explanation": "fact(n) 递归调用 fact(n-1)、fact(n-2)…直到 fact(1)，共调用 n 次，每次只做常数次运算，时间复杂度为 $O(n)$，选 B。",
    "keyPoints": [
     "递归",
     "时间复杂度"
    ],
    "difficulty": "简单",
    "tags": [
     "2012真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2012-02",
    "paperQuestionNumber": 2,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "栈的应用",
    "type": "choice",
    "question": "已知操作符包括“+”、“-”、“*”、“/”、“（”和“）”。将中缀表达式$a + b - a * ((c + d) / e - f) + g$转换为等价的后缀表达式$a b + a c d + e / f - * - g +$时，用栈来存放暂时还不能确定运算次序的操作符。若栈初始时为空，则转换过程中同时保存在栈中的操作符的最大个数是",
    "options": [
     "A. 5",
     "B. 7",
     "C. 8",
     "D. 11"
    ],
    "correctAnswer": "A",
    "explanation": "扫描 a+b-a*((c+d)/e-f)+g：遇 + 入栈；遇 - 时先弹出同级的 +，- 入栈；遇 * 优先级高，入栈；两个“(”入栈；再遇 + 入栈，此时栈中为 -、*、(、(、+ 共 5 个，此后栈中元素不再超过 5 个（遇“)”会弹出）。最大个数为 5，选 A。",
    "keyPoints": [
     "中缀转后缀",
     "运算符栈"
    ],
    "difficulty": "中等",
    "tags": [
     "2012真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2012-03",
    "paperQuestionNumber": 3,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "二叉树的遍历",
    "type": "choice",
    "question": "若一棵二叉树的前序遍历序列为a,e,b,d,c，后序遍历序列为 b,c,d,e,a，则根结点的孩子结点",
    "options": [
     "A. 只有e",
     "B. 有e、b",
     "C. 有e、c",
     "D. 无法确定"
    ],
    "correctAnswer": "A",
    "explanation": "前序第一个、后序最后一个都是根 a。前序中 a 之后紧接 e，后序中 a 之前紧接 e：若 a 有两个孩子，前序 a 后应为左孩子、后序 a 前应为右孩子，二者不同；现在相同，说明 a 只有一个孩子 e。选 A。",
    "keyPoints": [
     "前序与后序",
     "确定根的孩子"
    ],
    "difficulty": "简单",
    "tags": [
     "2012真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2012-04",
    "paperQuestionNumber": 4,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "平衡二叉树",
    "type": "choice",
    "question": "若平衡二叉树的高度为6，且所有非叶结点的平衡因子均为1，则该平衡二叉树的结点总数为",
    "options": [
     "A. 12",
     "B. 20",
     "C. 32",
     "D. 33"
    ],
    "correctAnswer": "B",
    "explanation": "所有非叶结点平衡因子均为 1，意味着每个结点左子树比右子树高 1，正是高度为 h 的结点最少的平衡二叉树：$N_h=N_{h-1}+N_{h-2}+1$。$N_1=1,N_2=2,N_3=4,N_4=7,N_5=12,N_6=20$，选 B。",
    "keyPoints": [
     "最少结点平衡树",
     "递推公式"
    ],
    "difficulty": "中等",
    "tags": [
     "2012真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2012-05",
    "paperQuestionNumber": 5,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "图的遍历",
    "type": "choice",
    "question": "对有n个顶点、e条边且使用邻接表存储的有向图进行广度优先遍历，其算法的时间复杂度是",
    "options": [
     "A. O(n)",
     "B. O(e)",
     "C. O(n+e)",
     "D. O(n×e)"
    ],
    "correctAnswer": "C",
    "explanation": "用邻接表做广度优先遍历，每个顶点入队、出队各一次，共 $O(n)$；扫描每个顶点的邻接表，有向图所有边各被访问一次，共 $O(e)$。总时间 $O(n+e)$，选 C。",
    "keyPoints": [
     "BFS",
     "邻接表"
    ],
    "difficulty": "简单",
    "tags": [
     "2012真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2012-06",
    "paperQuestionNumber": 6,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "拓扑排序",
    "type": "choice",
    "question": "若用邻接矩阵存储有向图，矩阵中主对角线以下的元素均为零，则关于该图拓扑序列的结论是",
    "options": [
     "A. 存在，且唯一",
     "B. 存在，且不唯一",
     "C. 存在，可能不唯一",
     "D. 无法确定是否存在"
    ],
    "correctAnswer": "C",
    "explanation": "主对角线以下全为 0，说明只存在从编号小的顶点指向编号大的顶点的弧，图中不可能有环，所以拓扑序列一定存在（如 1,2,…,n）。但若某些顶点间没有弧，它们的先后可以交换，拓扑序列可能不唯一，选 C。",
    "keyPoints": [
     "邻接矩阵",
     "有向无环图"
    ],
    "difficulty": "中等",
    "tags": [
     "2012真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2012-07",
    "paperQuestionNumber": 7,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "最短路径",
    "type": "choice",
    "question": "对如下有向带权图，若采用迪杰斯特拉（Dijkstra）算法求从源点 a到其他各顶点的最短路径，则得到的第一条最短路径的目标顶点是b，第二条最短路径的目标顶点是c，后续得到的其余各最短路径的目标顶点依次是\n\n【图】有向带权图，顶点 a、b、c、d、e、f，有向边及权值：a→b 2，a→c 5，b→c 1，b→d 3，c→d 3，c→e 4，c→f 1，d→e 1，d→f 4，e→f 1。",
    "options": [
     "A. d,e,f",
     "B. e,d,f",
     "C. f,d,e",
     "D. f,e,d"
    ],
    "correctAnswer": "C",
    "explanation": "初始 dist(b)=2、dist(c)=5。选 b 后更新 c=3、d=5；选 c 后更新 e=7、f=4、d 仍为 5；接着选 f(4)，再选 d(5)，用 d 更新 e=min(7,5+1)=6，最后选 e(6)。后续顺序为 f、d、e，选 C。",
    "keyPoints": [
     "Dijkstra算法"
    ],
    "difficulty": "中等",
    "tags": [
     "2012真题",
     "408",
     "数据结构"
    ],
    "hasFigure": true
   },
   {
    "id": "408-2012-08",
    "paperQuestionNumber": 8,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "最小生成树",
    "type": "choice",
    "question": "下列关于最小生成树的叙述中，正确的是\n\nⅠ. 最小生成树的代价唯一\n\nⅡ. 权值最小的边一定会出现在所有的最小生成树中\n\nⅢ. 使用普里姆（Prim）算法从不同顶点开始得到的最小生成树一定相同\n\nⅣ. 使用普里姆算法和克鲁斯卡尔（Kruskal）算法得到的最小生成树总不相同",
    "options": [
     "A. 仅Ⅰ",
     "B. 仅Ⅱ",
     "C. 仅Ⅰ、Ⅲ",
     "D. 仅Ⅱ、Ⅳ"
    ],
    "correctAnswer": "A",
    "explanation": "最小生成树可能不唯一，但其总代价一定唯一，Ⅰ正确。若有多条相同最小权值的边构成环，未必都出现在每棵最小生成树中，Ⅱ错误。Prim 从不同顶点出发、Prim 与 Kruskal 之间，得到的树可能相同也可能不同，Ⅲ、Ⅳ说“一定相同”“总不相同”都错误。选 A。",
    "keyPoints": [
     "Prim",
     "Kruskal",
     "唯一性"
    ],
    "difficulty": "简单",
    "tags": [
     "2012真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2012-09",
    "paperQuestionNumber": 9,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "B树",
    "type": "choice",
    "question": "设有一棵3阶B树，如下图所示。删除关键字78得到一棵新B树，其最右叶结点所含的关键字是\n\n【图】3 阶 B 树：根结点含关键字 45；根的左孩子含 17、35，右孩子含 55、65。17、35 结点的三个孩子（叶结点）依次为 10、21、37；55、65 结点的三个孩子依次为 47、（60,62）、78。",
    "options": [
     "A. 60",
     "B. 60,62",
     "C. 62,65",
     "D. 65"
    ],
    "correctAnswer": "D",
    "explanation": "3 阶 B 树每个非根结点至少 1 个关键字。删除 78 后该叶结点为空，其左兄弟 (60,62) 有 2 个关键字，可以借：父结点中 65 下移到该叶结点，左兄弟中最大的 62 上移到父结点。最右叶结点变为 65，选 D。",
    "keyPoints": [
     "B树删除",
     "向兄弟借关键字"
    ],
    "difficulty": "中等",
    "tags": [
     "2012真题",
     "408",
     "数据结构"
    ],
    "hasFigure": true
   },
   {
    "id": "408-2012-10",
    "paperQuestionNumber": 10,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "排序",
    "type": "choice",
    "question": "排序过程中，对尚未确定最终位置的所有元素进行一遍处理称为一趟排序。下列排序方法中，每一趟排序结束时都至少能够确定一个元素最终位置的方法是\n\nⅠ. 简单选择排序\n\nⅡ. 希尔排序\n\nⅢ. 快速排序\n\nⅣ. 堆排序\n\nⅤ. 二路归并排序",
    "options": [
     "A. 仅Ⅰ、Ⅲ、Ⅳ",
     "B. 仅Ⅰ、Ⅲ、Ⅴ",
     "C. 仅Ⅱ、Ⅲ、Ⅳ",
     "D. 仅Ⅲ、Ⅳ、Ⅴ"
    ],
    "correctAnswer": "A",
    "explanation": "简单选择排序每趟选出一个最小（大）元素放到最终位置；快速排序每趟划分后枢轴到达最终位置；堆排序每趟把堆顶交换到最终位置。希尔排序和二路归并排序一趟后只是局部有序，不能保证任何元素到达最终位置。选 A。",
    "keyPoints": [
     "每趟确定最终位置",
     "排序算法特征"
    ],
    "difficulty": "中等",
    "tags": [
     "2012真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2012-11",
    "paperQuestionNumber": 11,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "插入排序",
    "type": "choice",
    "question": "对同一待排序列分别进行折半插入排序和直接插入排序，两者之间可能的不同之处是",
    "options": [
     "A. 排序的总趟数",
     "B. 元素的移动次数",
     "C. 使用辅助空间的数量",
     "D. 元素之间的比较次数"
    ],
    "correctAnswer": "D",
    "explanation": "折半插入排序只是用折半查找确定插入位置，减少了关键字比较次数；元素的移动次数、排序趟数和辅助空间与直接插入排序完全相同。两者可能不同的只有比较次数，选 D。",
    "keyPoints": [
     "折半插入",
     "比较次数"
    ],
    "difficulty": "简单",
    "tags": [
     "2012真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2012-12",
    "paperQuestionNumber": 12,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "计算机性能指标",
    "type": "choice",
    "question": "假定基准程序A在某计算机上的运行时间为100秒，其中90秒为CPU时间，其余为I/O时间。若CPU速度提高 50% ，I/O速度不变，则运行基准程序 A所耗费的时间是",
    "options": [
     "A. 55秒",
     "B. 60秒",
     "C. 65秒",
     "D. 70秒"
    ],
    "correctAnswer": "D",
    "explanation": "CPU 速度提高 50% 即变为原来的 1.5 倍，CPU 时间 90/1.5=60 秒；I/O 时间 10 秒不变。总时间 60+10=70 秒，选 D。",
    "keyPoints": [
     "CPU时间",
     "I/O时间"
    ],
    "difficulty": "简单",
    "tags": [
     "2012真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2012-13",
    "paperQuestionNumber": 13,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "数据的表示",
    "type": "choice",
    "question": "假定编译器规定 int 和 short 类型长度分别为 32位和 16 位，执行下列 C 语言语句：\n\n```c\nunsigned short x = 65530;\nunsigned int y = x;\n```\n\n得到 y的机器数为",
    "options": [
     "A. 0000 7FFAH",
     "B. 0000 FFFAH",
     "C. FFFF 7FFAH",
     "D. FFFF FFFAH"
    ],
    "correctAnswer": "B",
    "explanation": "65530=FFFAH。无符号短整数转为无符号整数时做零扩展，高 16 位补 0，得到 0000 FFFAH，选 B。",
    "keyPoints": [
     "无符号数扩展",
     "零扩展"
    ],
    "difficulty": "简单",
    "tags": [
     "2012真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2012-14",
    "paperQuestionNumber": 14,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "IEEE754浮点数",
    "type": "choice",
    "question": "float类型（即IEEE754单精度浮点数格式）能表示的最大正整数是",
    "options": [
     "A. $2^{126} - 2^{103}$",
     "B. $2^{127} - 2^{104}$",
     "C. $2^{127} - 2^{103}$",
     "D. $2^{128} - 2^{104}$"
    ],
    "correctAnswer": "D",
    "explanation": "单精度最大正数：阶码最大有效值 254，即指数 127，尾数全 1 为 $1.11\\cdots1_2=2-2^{-23}$。最大值 $=(2-2^{-23})\\times2^{127}=2^{128}-2^{104}$，它本身是整数，所以也是能表示的最大正整数，选 D。",
    "keyPoints": [
     "单精度最大值"
    ],
    "difficulty": "中等",
    "tags": [
     "2012真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2012-15",
    "paperQuestionNumber": 15,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "数据的存储与对齐",
    "type": "choice",
    "question": "某计算机存储器按字节编址，采用小端方式存放数据。假定编译器规定 int 和short型长度分别为32位和16位，并且数据按边界对齐存储。某C语言程序段如下：\n\n```c\nstruct {\n    int a;\n    char b;\n    short c;\n} record;\nrecord.a = 273;\n```\n\n若 record 变量的首地址为 0xC008，则地址 0xC008 中内容及 record.c的地址分别为",
    "options": [
     "A. 0x00、0xC00D",
     "B. 0x00、0xC00E",
     "C. 0x11、0xC00D",
     "D. 0x11、0xC00E"
    ],
    "correctAnswer": "D",
    "explanation": "273=0x00000111，小端方式最低字节 0x11 存在最低地址 0xC008。a 占 C008～C00B，b（char）占 C00C，c（short）要按 2 字节对齐，跳过 C00D，位于 0xC00E。选 D。",
    "keyPoints": [
     "小端方式",
     "边界对齐"
    ],
    "difficulty": "中等",
    "tags": [
     "2012真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2012-16",
    "paperQuestionNumber": 16,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "半导体存储器",
    "type": "choice",
    "question": "下列关于闪存（Flash Memory）的叙述中，错误的是",
    "options": [
     "A. 信息可读可写，并且读、写速度一样快",
     "B. 存储元由MOS管组成，是一种半导体存储器",
     "C. 掉电后信息不丢失，是一种非易失性存储器",
     "D. 采用随机访问方式，可替代计算机外部存储器"
    ],
    "correctAnswer": "A",
    "explanation": "闪存由 MOS 管构成、非易失、可随机读取，B、C、D 都正确（SSD 就是用闪存替代外存）。但闪存写入前须先擦除，写比读慢得多，A“读写速度一样快”错误。",
    "keyPoints": [
     "闪存"
    ],
    "difficulty": "简单",
    "tags": [
     "2012真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2012-17",
    "paperQuestionNumber": 17,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "Cache映射与替换",
    "type": "choice",
    "question": "假设某计算机按字编址，Cache有4个行，Cache和主存之间交换的块大小为1个字。若Cache的内容初始为空，采用2路组相联映射方式和LRU替换算法，当访问的主存地址依次为0,4,8,2,0,6,8,6,4,8时，命中Cache的次数是",
    "options": [
     "A. 1",
     "B. 2",
     "C. 3",
     "D. 4"
    ],
    "correctAnswer": "C",
    "explanation": "4 行 2 路组相联共 2 组。按本题采用的映射方式，主存地址 0～1、4～5、8～9 映射到第 0 组，2～3、6～7 映射到第 1 组。第 0 组依次访问 0,4,8,0,8,4,8：0、4 缺失，8 缺失替换 0，0 缺失替换 4，8 命中，4 缺失替换 0，8 命中；第 1 组访问 2,6,6：前两次缺失，第三次命中。共命中 3 次，选 C。",
    "keyPoints": [
     "2路组相联",
     "LRU",
     "命中次数"
    ],
    "difficulty": "中等",
    "tags": [
     "2012真题",
     "408",
     "计算机组成原理"
    ],
    "answerNote": "两来源答案均为 C。若按“组号 = 块号 mod 组数”的常见映射，所有地址都是偶数会全部落入第 0 组，只命中 1 次；官方答案采用的是“相邻块成对分组”的映射方式（neville 解析特别说明），此处按官方答案。"
   },
   {
    "id": "408-2012-18",
    "paperQuestionNumber": 18,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "微程序控制器",
    "type": "choice",
    "question": "某计算机的控制器采用微程序控制方式，微指令中的操作控制字段采用字段直接编码法，共有33个微命令，构成5个互斥类，分别包含7、3、12、5和6个微命令，则操作控制字段至少有",
    "options": [
     "A. 5位",
     "B. 6位",
     "C. 15位",
     "D. 33位"
    ],
    "correctAnswer": "C",
    "explanation": "字段直接编码中每个互斥类单独成一个字段，字段还要留一个编码表示“不发出微命令”。5 个字段分别需表示 8、4、13、6、7 种状态，位数为 3、2、4、3、3，合计 15 位，选 C。",
    "keyPoints": [
     "字段直接编码",
     "微命令"
    ],
    "difficulty": "中等",
    "tags": [
     "2012真题",
     "408",
     "计算机组成原理"
    ],
    "answerNote": "DzmingLi 历年原卷对本题加删除线（推断超出现行考纲），但保留原答案 C；neville 答案亦为 C。"
   },
   {
    "id": "408-2012-19",
    "paperQuestionNumber": 19,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "总线传输",
    "type": "choice",
    "question": "某同步总线的时钟频率为100 MHz，宽度为32位，地址/数据线复用，每传输一个地址或数据占用一个时钟周期。若该总线支持突发（猝发）传输方式，则一次“主存写”总线事务传输128位数据所需要的时间至少是",
    "options": [
     "A. 20 ns",
     "B. 40 ns",
     "C. 50 ns",
     "D. 80 ns"
    ],
    "correctAnswer": "C",
    "explanation": "时钟周期 10 ns。地址/数据复用，突发方式只需先传 1 次地址，再连续传 128/32=4 次数据，共 5 个时钟周期，即 50 ns，选 C。",
    "keyPoints": [
     "突发传输",
     "总线周期"
    ],
    "difficulty": "简单",
    "tags": [
     "2012真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2012-20",
    "paperQuestionNumber": 20,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "总线标准",
    "type": "choice",
    "question": "下列关于USB总线特性的描述中，错误的是",
    "options": [
     "A. 可实现外设的即插即用和热插拔",
     "B. 可通过级联方式连接多台外设",
     "C. 是一种通信总线，可连接不同外设",
     "D. 同时可传输2位数据，数据传输率高"
    ],
    "correctAnswer": "D",
    "explanation": "USB 支持即插即用、热插拔，可通过集线器级联连接多台设备，是通用的串行通信总线。串行总线每次只传 1 位，D“同时可传输 2 位数据”错误。",
    "keyPoints": [
     "USB"
    ],
    "difficulty": "简单",
    "tags": [
     "2012真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2012-21",
    "paperQuestionNumber": 21,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "I/O接口",
    "type": "choice",
    "question": "下列选项中，在 I/O 总线的数据线上传输的信息包括\n\nⅠ. I/O接口中的命令字\n\nⅡ. I/O接口中的状态字\n\nⅢ. 中断类型号",
    "options": [
     "A. 仅Ⅰ、Ⅱ",
     "B. 仅Ⅰ、Ⅲ",
     "C. 仅Ⅱ、Ⅲ",
     "D. Ⅰ、Ⅱ、Ⅲ"
    ],
    "correctAnswer": "D",
    "explanation": "CPU 写入 I/O 接口的命令字、从接口读出的状态字，以及中断响应时接口送出的中断类型号，都作为数据在数据线上传送；地址线和控制线只传地址和控制信号。三者都对，选 D。",
    "keyPoints": [
     "I/O总线",
     "命令字",
     "状态字"
    ],
    "difficulty": "简单",
    "tags": [
     "2012真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2012-22",
    "paperQuestionNumber": 22,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "中断响应",
    "type": "choice",
    "question": "响应外部中断的过程中，中断隐指令完成的操作，除保护断点外，还包括\n\nⅠ. 关中断\n\nⅡ. 保存通用寄存器的内容\n\nⅢ. 形成中断服务程序入口地址并送PC",
    "options": [
     "A. 仅Ⅰ、Ⅱ",
     "B. 仅Ⅰ、Ⅲ",
     "C. 仅Ⅱ、Ⅲ",
     "D. Ⅰ、Ⅱ、Ⅲ"
    ],
    "correctAnswer": "B",
    "explanation": "中断隐指令由硬件完成：关中断、保存断点、引出中断服务程序（形成入口地址送 PC）。保存通用寄存器（保护现场）是中断服务程序用软件完成的。选 B。",
    "keyPoints": [
     "中断隐指令"
    ],
    "difficulty": "简单",
    "tags": [
     "2012真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2012-23",
    "paperQuestionNumber": 23,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "用户态与内核态",
    "type": "choice",
    "question": "下列选项中，不可能在用户态发生的事件是",
    "options": [
     "A. 系统调用",
     "B. 外部中断",
     "C. 进程切换",
     "D. 缺页"
    ],
    "correctAnswer": "C",
    "explanation": "系统调用由用户程序发出、外部中断与缺页也都可在用户程序执行时发生；而进程切换由内核的调度程序完成，只能在核心态进行，选 C。",
    "keyPoints": [
     "进程切换"
    ],
    "difficulty": "简单",
    "tags": [
     "2012真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2012-24",
    "paperQuestionNumber": 24,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "中断与子程序调用",
    "type": "choice",
    "question": "中断处理和子程序调用都需要压栈以保护现场，中断处理一定会保存而子程序调用不需要保存其内容的是",
    "options": [
     "A. 程序计数器",
     "B. 程序状态字寄存器",
     "C. 通用数据寄存器",
     "D. 通用地址寄存器"
    ],
    "correctAnswer": "B",
    "explanation": "中断随时可能发生，返回后要恢复被打断程序的条件码、中断允许等状态，因此必须保存 PSW；子程序调用是程序主动发生的，调用前后状态可由程序自行处理，不需要保存 PSW。PC 两者都要保存，通用寄存器视情况。选 B。",
    "keyPoints": [
     "程序状态字",
     "现场保护"
    ],
    "difficulty": "中等",
    "tags": [
     "2012真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2012-25",
    "paperQuestionNumber": 25,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "虚拟存储器",
    "type": "choice",
    "question": "下列关于虚拟存储的叙述中，正确的是",
    "options": [
     "A. 虚拟存储只能基于连续分配技术",
     "B. 虚拟存储只能基于非连续分配技术",
     "C. 虚拟存储容量只受外存容量的限制",
     "D. 虚拟存储容量只受内存容量的限制"
    ],
    "correctAnswer": "B",
    "explanation": "虚拟存储需要把程序分成多次部分调入，只能建立在离散（非连续）分配技术上（分页、分段、段页式），B 正确、A 错误。虚存容量受地址位数和外存容量共同限制，C、D 错误。",
    "keyPoints": [
     "非连续分配",
     "虚存容量"
    ],
    "difficulty": "中等",
    "tags": [
     "2012真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2012-26",
    "paperQuestionNumber": 26,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "I/O软件层次",
    "type": "choice",
    "question": "操作系统的 I/O子系统通常由四个层次组成，每一层明确定义了与邻近层次的接口。其合理的层次组织排列顺序是",
    "options": [
     "A. 用户级 I/O 软件、设备无关软件、设备驱动程序、中断处理程序",
     "B. 用户级 I/O 软件、设备无关软件、中断处理程序、设备驱动程序",
     "C. 用户级 I/O 软件、设备驱动程序、设备无关软件、中断处理程序",
     "D. 用户级 I/O 软件、中断处理程序、设备无关软件、设备驱动程序"
    ],
    "correctAnswer": "A",
    "explanation": "从上到下依次为：用户级 I/O 软件 → 与设备无关的操作系统软件 → 设备驱动程序 → 中断处理程序（紧挨硬件），选 A。",
    "keyPoints": [
     "I/O层次结构"
    ],
    "difficulty": "简单",
    "tags": [
     "2012真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2012-27",
    "paperQuestionNumber": 27,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "银行家算法",
    "type": "choice",
    "question": "假设5个进程P0、P1、P2、P3、P4共享三类资源R1、R2、R3，这些资源总数分别为18、6、22。T0时刻的资源分配情况如下表所示，此时存在的一个安全序列是\n\n| 进程 | 已分配 R1 | 已分配 R2 | 已分配 R3 | 最大需求 R1 | 最大需求 R2 | 最大需求 R3 |\n|---|---|---|---|---|---|---|\n| P0 | 3 | 2 | 3 | 5 | 5 | 10 |\n| P1 | 4 | 0 | 3 | 5 | 3 | 6 |\n| P2 | 4 | 0 | 5 | 4 | 0 | 11 |\n| P3 | 2 | 0 | 4 | 4 | 2 | 5 |\n| P4 | 3 | 1 | 4 | 4 | 2 | 4 |",
    "options": [
     "A. P0,P2,P4,P1,P3",
     "B. P1,P0,P3,P4,P2",
     "C. P2,P1,P0,P3,P4",
     "D. P3,P4,P2,P1,P0"
    ],
    "correctAnswer": "D",
    "explanation": "已分配合计 (16,3,19)，可用 (2,3,3)。尚需：P0(2,3,7)、P1(1,3,3)、P2(0,0,6)、P3(2,2,1)、P4(1,1,0)。D：P3 可满足，释放后 (4,3,7)；P4 后 (7,4,11)；P2 后 (11,4,16)；P1 后 (15,4,19)；P0 需 (2,3,7) 可满足。D 可行。A 第一步 P0 需 R3=7>3，B 第一步 P1 需 R3 3 可但之后 P0 不行，C 第一步 P2 需 R3 6>3，均不行。选 D。",
    "keyPoints": [
     "安全序列"
    ],
    "difficulty": "中等",
    "tags": [
     "2012真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2012-28",
    "paperQuestionNumber": 28,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "系统调用与文件操作",
    "type": "choice",
    "question": "若一个用户进程通过 read系统调用读取一个磁盘文件中的数据，则下列关于此过程的叙述中，正确的是\n\nⅠ. 若该文件的数据不在内存，则该进程进入睡眠等待状态\n\nⅡ. 请求 read 系统调用会导致 CPU 从用户态切换到核心态\n\nⅢ. read 系统调用的参数应包含文件的名称",
    "options": [
     "A. 仅Ⅰ、Ⅱ",
     "B. 仅Ⅰ、Ⅲ",
     "C. 仅Ⅱ、Ⅲ",
     "D. Ⅰ、Ⅱ和Ⅲ"
    ],
    "correctAnswer": "A",
    "explanation": "数据不在内存时需启动磁盘，进程阻塞等待，Ⅰ正确；系统调用通过陷入指令从用户态转入核心态，Ⅱ正确。read 的参数是 open 返回的文件描述符而不是文件名，Ⅲ错误。选 A。",
    "keyPoints": [
     "read系统调用",
     "文件描述符"
    ],
    "difficulty": "简单",
    "tags": [
     "2012真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2012-29",
    "paperQuestionNumber": 29,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "作业调度与并行",
    "type": "choice",
    "question": "一个多道批处理系统中仅有P1和P2两个作业，P2比P1晚5ms到达。它们的计算和I/O操作顺序如下：\n\nP1：计算60ms，I/O80ms，计算20ms\n\nP2：计算120ms，I/O40ms，计算40ms\n\n若不考虑调度和切换时间，则完成两个作业需要的时间最少是",
    "options": [
     "A. 240ms",
     "B. 260ms",
     "C. 340ms",
     "D. 360ms"
    ],
    "correctAnswer": "B",
    "explanation": "P1 在 0～60 计算，随后 I/O 60～140；P2 于 5ms 到达，在 60～180 计算。P1 140 结束 I/O 后等 CPU，180～200 计算后结束；P2 在 180～220 做 I/O，220～260 计算。最少需要 260 ms，选 B。",
    "keyPoints": [
     "CPU与I/O并行",
     "甘特图"
    ],
    "difficulty": "中等",
    "tags": [
     "2012真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2012-30",
    "paperQuestionNumber": 30,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "处理机调度时机",
    "type": "choice",
    "question": "若某单处理器多进程系统中有多个就绪态进程，则下列关于处理机调度的叙述中，错误的是",
    "options": [
     "A. 在进程结束时能进行处理机调度",
     "B. 创建新进程后能进行处理机调度",
     "C. 在进程处于临界区时不能进行处理机调度",
     "D. 在系统调用完成并返回用户态时能进行处理机调度"
    ],
    "correctAnswer": "C",
    "explanation": "进程结束、创建新进程后、系统调用返回用户态时都可以进行调度。进程处于临界区时只是不允许其他进程进入同一临界区，并不禁止处理机调度（只有在访问内核临界区等特殊情况才不能调度），所以 C 说法错误。",
    "keyPoints": [
     "调度时机",
     "临界区"
    ],
    "difficulty": "中等",
    "tags": [
     "2012真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2012-31",
    "paperQuestionNumber": 31,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "进程与线程",
    "type": "choice",
    "question": "下列关于进程和线程的叙述中，正确的是",
    "options": [
     "A. 不管系统是否支持线程，进程都是资源分配的基本单位",
     "B. 线程是资源分配的基本单位，进程是调度的基本单位",
     "C. 系统级线程和用户级线程的切换都需要内核的支持",
     "D. 同一进程中的各个线程拥有各自不同的地址空间"
    ],
    "correctAnswer": "A",
    "explanation": "引入线程后，进程仍是资源分配的基本单位，线程是调度的基本单位，A 正确、B 错误。用户级线程的切换在用户空间完成，不需要内核支持，C 错误。同一进程的线程共享进程的地址空间，D 错误。",
    "keyPoints": [
     "资源分配单位",
     "调度单位"
    ],
    "difficulty": "简单",
    "tags": [
     "2012真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2012-32",
    "paperQuestionNumber": 32,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "磁盘性能优化",
    "type": "choice",
    "question": "下列选项中，不能改善磁盘设备 I/O性能的是",
    "options": [
     "A. 重排 I/O 请求次序",
     "B. 在一个磁盘上设置多个分区",
     "C. 预读和滞后写",
     "D. 优化文件物理块的分布"
    ],
    "correctAnswer": "B",
    "explanation": "重排请求次序（磁盘调度）减少寻道；预读和滞后写减少等待；优化物理块分布减少磁头移动，都能改善 I/O 性能。设置多个分区只是逻辑划分，不能提高 I/O 性能，选 B。",
    "keyPoints": [
     "磁盘调度",
     "预读",
     "分区"
    ],
    "difficulty": "简单",
    "tags": [
     "2012真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2012-33",
    "paperQuestionNumber": 33,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "网络层协议",
    "type": "choice",
    "question": "在 TCP/IP 体系结构中，直接为 ICMP提供服务的协议是",
    "options": [
     "A. PPP",
     "B. IP",
     "C. UDP",
     "D. TCP"
    ],
    "correctAnswer": "B",
    "explanation": "ICMP 报文作为 IP 数据报的数据部分封装在 IP 分组中传输，直接为 ICMP 提供服务的是 IP，选 B。",
    "keyPoints": [
     "ICMP",
     "IP"
    ],
    "difficulty": "简单",
    "tags": [
     "2012真题",
     "408",
     "计算机网络"
    ]
   },
   {
    "id": "408-2012-34",
    "paperQuestionNumber": 34,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "物理层接口特性",
    "type": "choice",
    "question": "在物理层接口特性中，用于描述完成每种功能的事件发生顺序的是",
    "options": [
     "A. 机械特性",
     "B. 功能特性",
     "C. 过程特性",
     "D. 电气特性"
    ],
    "correctAnswer": "C",
    "explanation": "机械特性规定接口形状尺寸，电气特性规定电压范围等，功能特性规定各信号线含义，过程（规程）特性规定各种事件出现的顺序。选 C。",
    "keyPoints": [
     "过程特性"
    ],
    "difficulty": "简单",
    "tags": [
     "2012真题",
     "408",
     "计算机网络"
    ]
   },
   {
    "id": "408-2012-35",
    "paperQuestionNumber": 35,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "以太网",
    "type": "choice",
    "question": "以太网的MAC协议提供的是",
    "options": [
     "A. 无连接不可靠服务",
     "B. 无连接可靠服务",
     "C. 有连接不可靠服务",
     "D. 有连接可靠服务"
    ],
    "correctAnswer": "A",
    "explanation": "以太网发送数据前不建立连接，接收方对正确收到的帧不确认，出错帧直接丢弃由上层处理，因此提供的是无连接、不可靠服务，选 A。",
    "keyPoints": [
     "以太网服务",
     "无连接不可靠"
    ],
    "difficulty": "简单",
    "tags": [
     "2012真题",
     "408",
     "计算机网络"
    ]
   },
   {
    "id": "408-2012-36",
    "paperQuestionNumber": 36,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "后退N帧协议",
    "type": "choice",
    "question": "两台主机之间的数据链路层采用后退N帧协议（GBN）传输数据，数据传输速率为16 kbps，单向传播时延为270ms，数据帧长度范围是128～512字节，接收方总是以与数据帧等长的帧进行确认。为使信道利用率达到最高，帧序号的比特数至少为",
    "options": [
     "A. 5",
     "B. 4",
     "C. 3",
     "D. 2"
    ],
    "correctAnswer": "B",
    "explanation": "要让利用率最高，应在第一个帧的确认返回前一直发送。最坏情况按最短帧 128B 计算：发送一帧需 $128\\times8/16000=64$ ms，从开始发送到收到等长确认需 $64+270+64+270=668$ ms，期间可发 $668/64\\approx10.4$，至少 11 帧。GBN 窗口 $\\le2^n-1$，$2^n-1\\ge11$ 得 n=4，选 B。",
    "keyPoints": [
     "GBN",
     "信道利用率",
     "序号位数"
    ],
    "difficulty": "困难",
    "tags": [
     "2012真题",
     "408",
     "计算机网络"
    ]
   },
   {
    "id": "408-2012-37",
    "paperQuestionNumber": 37,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "路由器功能",
    "type": "choice",
    "question": "下列关于 IP 路由器功能的描述中，正确的是\n\nⅠ. 运行路由协议，设置路由表\n\nⅡ. 监测到拥塞时，合理丢弃 IP 分组\n\nⅢ. 对收到的 IP 分组头进行差错校验，确保传输的 IP 分组不丢失\n\nⅣ. 根据收到的 IP 分组的目的 IP 地址，将其转发到合适的输出线路上",
    "options": [
     "A. 仅Ⅲ、Ⅳ",
     "B. 仅Ⅰ、Ⅱ、Ⅲ",
     "C. 仅Ⅰ、Ⅱ、Ⅳ",
     "D. Ⅰ、Ⅱ、Ⅲ、Ⅳ"
    ],
    "correctAnswer": "C",
    "explanation": "路由器运行路由协议生成路由表（Ⅰ），根据目的 IP 地址转发分组（Ⅳ），拥塞时可以丢弃分组（Ⅱ）。路由器只校验 IP 首部，发现错误就丢弃，不能保证分组不丢失（IP 是不可靠的），Ⅲ错误。选 C。",
    "keyPoints": [
     "路由选择",
     "分组转发"
    ],
    "difficulty": "简单",
    "tags": [
     "2012真题",
     "408",
     "计算机网络"
    ]
   },
   {
    "id": "408-2012-38",
    "paperQuestionNumber": 38,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "ARP协议",
    "type": "choice",
    "question": "ARP协议的功能是",
    "options": [
     "A. 根据IP地址查询MAC地址",
     "B. 根据MAC地址查询IP地址",
     "C. 根据域名查询IP地址",
     "D. 根据IP地址查询域名"
    ],
    "correctAnswer": "A",
    "explanation": "ARP 的功能是在同一局域网内根据已知的 IP 地址查询对应的 MAC 地址，选 A。",
    "keyPoints": [
     "地址解析"
    ],
    "difficulty": "简单",
    "tags": [
     "2012真题",
     "408",
     "计算机网络"
    ]
   },
   {
    "id": "408-2012-39",
    "paperQuestionNumber": 39,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "子网划分",
    "type": "choice",
    "question": "某主机的IP地址为180.80.77.55，子网掩码为255.255.252.0。若该主机向其所在子网发送广播分组，则目的地址可以是",
    "options": [
     "A. 180.80.76.0",
     "B. 180.80.76.255",
     "C. 180.80.77.255",
     "D. 180.80.79.255"
    ],
    "correctAnswer": "D",
    "explanation": "掩码 255.255.252.0 即 /22，第三字节有 6 位网络位。77=0100 1101，与 252 相与得 76，网络地址为 180.80.76.0，主机号全 1 得广播地址 180.80.79.255，选 D。",
    "keyPoints": [
     "子网掩码",
     "广播地址"
    ],
    "difficulty": "中等",
    "tags": [
     "2012真题",
     "408",
     "计算机网络"
    ]
   },
   {
    "id": "408-2012-40",
    "paperQuestionNumber": 40,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "电子邮件",
    "type": "choice",
    "question": "若用户1与用户2之间发送和接收电子邮件的过程如下图所示，则图中①、②、③阶段分别使用的应用层协议可以是\n\n【图】用户1 →①→ 用户1的邮件服务器 →②→ 用户2的邮件服务器 →③→ 用户2（箭头均从左指向右，表示邮件由用户1经两台邮件服务器到达用户2）。",
    "options": [
     "A. SMTP、SMTP、SMTP",
     "B. POP3、SMTP、POP3",
     "C. POP3、SMTP、SMTP",
     "D. SMTP、SMTP、POP3"
    ],
    "correctAnswer": "D",
    "explanation": "用户代理向邮件服务器发送邮件、服务器之间转发邮件都用 SMTP（推送）；收件人从自己的邮件服务器读取邮件用 POP3（拉取）。①②③分别为 SMTP、SMTP、POP3，选 D。",
    "keyPoints": [
     "SMTP",
     "POP3"
    ],
    "difficulty": "简单",
    "tags": [
     "2012真题",
     "408",
     "计算机网络"
    ],
    "hasFigure": true
   },
   {
    "id": "408-2012-41",
    "paperQuestionNumber": 41,
    "score": 10,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "归并与哈夫曼树",
    "type": "analysis",
    "question": "（10分）设有6个有序表A、B、C、D、E、F，分别含有10、35、40、50、60和200个数据元素，各表中元素按升序排列。要求通过5次两两合并，将6个表最终合并成1个升序表，并在最坏情况下比较的总次数达到最小。请回答下列问题。\n\n（1）给出完整的合并过程，并求出最坏情况下比较的总次数。\n\n（2）根据你的合并过程，描述 n （ $n \\ge 2$）个不等长升序表的合并策略，并说明理由。",
    "correctAnswer": "（1）A+B→AB(45)，AB+C→ABC(85)，D+E→DE(110)，ABC+DE→ABCDE(195)，ABCDE+F→最终表(395)；最坏情况总比较次数 44+84+109+194+394=825。（2）策略：每次选当前最短的两个表合并（哈夫曼树思想），因为最坏比较次数为各表长与其被合并层数乘积之和减常数，短表应多参与合并、长表少参与。",
    "explanation": "长度为 m、n 的两个有序表合并，最坏比较 m+n-1 次。总比较次数 = 每个原始表长 × 它参与合并的次数（即在合并树中的深度）之和，再减去合并次数 5。这正是带权路径长度，用哈夫曼方法使其最小。",
    "steps": [
     "以 10、35、40、50、60、200 为权构造哈夫曼树：10+35=45；40+45=85；50+60=110；85+110=195；195+200=395。",
     "对应合并过程：第1次 A 与 B 得 AB（45 个元素）；第2次 AB 与 C 得 ABC（85）；第3次 D 与 E 得 DE（110）；第4次 ABC 与 DE（195）；第5次 再与 F 合并得 395 个元素的有序表。",
     "最坏比较次数：(10+35-1)+(45+40-1)+(50+60-1)+(85+110-1)+(195+200-1)=44+84+109+194+394=825。",
     "（2）n 个不等长升序表的合并策略：仿照哈夫曼树，每次从当前所有表中选两个最短的表合并，新表放回，重复 n-1 次。理由：每个元素在每次合并中都可能参与比较，表长乘其被合并的次数决定总代价，让短表处于合并树深层、长表处于浅层，可使最坏情况下的总比较次数最小。"
    ],
    "keyPoints": [
     "最佳归并树",
     "哈夫曼思想",
     "最坏比较次数"
    ],
    "difficulty": "中等",
    "tags": [
     "2012真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2012-42",
    "paperQuestionNumber": 42,
    "score": 13,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "线性表（链表）",
    "type": "analysis",
    "question": "（13分）假定采用带头结点的单链表保存单词，当两个单词有相同的后缀时，则可共享相同的后缀存储空间。例如，“loading”和“being”的存储映像如下图所示。\n\n【图】题42图：str1 指向带头结点的单链表 头→l→o→a→d→i→n→g；str2 指向带头结点的单链表 头→b→e→i→n→g。两链表中 d 结点和 e 结点的 next 都指向同一个结点 i，即 “ing” 三个结点为共享后缀（g 的 next 为空），指针 p 指向结点 i。\n\n设 str1和 str2分别指向两个单词所在单链表的头结点，链表结点结构为：`[data | next]`，请设计一个时间上尽可能高效的算法，找出由 str1和str2所指的两个链表共同后缀的起始位置（如图中字符 i所在结点的位置p）。要求：\n\n（1）给出算法的基本设计思想。\n\n（2）根据设计思想，采用C或C++或Java语言描述算法，关键之处给出注释。\n\n（3）说明你所设计算法的时间复杂度。",
    "correctAnswer": "先求两链表长度 m、n，让较长链表的指针先走 |m-n| 步使两指针到表尾距离相等，再同步后移，第一次指向同一结点处即为共同后缀起点。时间复杂度 $O(m+n)$。",
    "explanation": "共享后缀意味着从某个结点起两链表完全重合，重合部分长度相同，所以把两链表“尾部对齐”后同步前进，第一次相遇的结点就是所求。比较的是结点地址而不是字符值。",
    "steps": [
     "基本思想：①分别遍历求出 str1、str2 的长度 m、n；②p、q 指向两个头结点，若 m>n，p 先后移 m-n 个结点，否则 q 先后移 n-m 个结点；③p、q 同步后移，直到 p->next==q->next，该结点即共同后缀起始位置（若到表尾都不相同则无共同后缀，返回 NULL）。",
     "代码：\n```c\ntypedef struct Node {\n    char data;\n    struct Node *next;\n} SNODE;\n\nint listlen(SNODE *head) {          /* 求带头结点链表的长度 */\n    int len = 0;\n    while (head->next != NULL) {\n        len++;\n        head = head->next;\n    }\n    return len;\n}\n\nSNODE *find_common(SNODE *str1, SNODE *str2) {\n    int m = listlen(str1), n = listlen(str2);\n    SNODE *p = str1, *q = str2;\n    for (; m > n; m--) p = p->next;   /* 较长链表先走 |m-n| 步，使尾部对齐 */\n    for (; n > m; n--) q = q->next;\n    while (p->next != NULL && p->next != q->next) {\n        p = p->next;                  /* 两指针同步后移 */\n        q = q->next;\n    }\n    return p->next;                   /* 共同后缀起点；无共同后缀时为 NULL */\n}\n```",
     "复杂度：求长度 O(m)+O(n)，对齐与同步扫描不超过 O(max(m,n))，总时间 $O(m+n)$；只用常数个指针变量，空间 $O(1)$。"
    ],
    "keyPoints": [
     "单链表",
     "公共后缀",
     "双指针"
    ],
    "difficulty": "中等",
    "tags": [
     "2012真题",
     "408",
     "数据结构"
    ],
    "hasFigure": true
   },
   {
    "id": "408-2012-43",
    "paperQuestionNumber": 43,
    "score": 11,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "存储系统与DMA",
    "type": "analysis",
    "question": "（11分）假定某计算机的CPU主频为80MHz，CPI为4，并且平均每条指令访存1.5次，主存与Cache之间交换的块大小为16B，Cache的命中率为99% ，存储器总线宽度为32位。请回答下列问题。\n\n（1）该计算机的MIPS数是多少？平均每秒Cache缺失的次数是多少？在不考虑DMA传送的情况下，主存带宽至少达到多少才能满足CPU的访存要求？\n\n（2）假定在 Cache 缺失的情况下访问主存时，存在 0.000 5%的缺页率，则 CPU平均每秒产生多少次缺页异常？若页面大小为4KB，每次缺页都需要访问磁盘，访问磁盘时DMA 传送采用周期挪用方式，磁盘 I/O 接口的数据缓冲寄存器为32位，则磁盘I/O 接口平均每秒发出的 DMA 请求次数至少是多少？\n\n（3）CPU和DMA控制器同时要求使用存储器总线时，哪个优先级更高？为什么？\n\n（4）为了提高性能，主存采用4体交叉存储模式，工作时每1/4个存储周期启动一个体。若每个体的存储周期为50 ns，则该主存能提供的最大带宽是多少？",
    "correctAnswer": "（1）MIPS=20；每秒 Cache 缺失 300K 次（30 万次）；主存带宽至少 4.8MB/s。（2）每秒缺页 1.5 次；DMA 请求每秒至少 1536 次。（3）DMA 优先级更高，否则 I/O 数据可能丢失。（4）最大带宽 320MB/s。",
    "explanation": "MIPS = 主频/CPI。缺失次数 = 每秒访存次数 × 缺失率，每次缺失传送一个 16B 的块。周期挪用方式下每传送一个数据缓冲寄存器宽度（4B）就请求一次总线。交叉存储器流水工作时每 1/4 个存储周期可提供一个字。",
    "steps": [
     "（1）每秒指令数 = 80M/4 = 20M，MIPS=20。每秒访存 20M×1.5=30M 次，缺失 30M×1%=0.3M=300000 次。每次缺失从主存调入 16B，带宽至少 16B×300K/s=4.8MB/s。",
     "（2）每秒缺页次数 = 300000×0.0005%=1.5 次。每页 4KB，DMA 每次传 32 位=4B，每页需 1K 次请求，每秒至少 1.5×4KB/4B=1.5K=1536 次。",
     "（3）DMA 请求优先。CPU 暂停访存只是稍慢，而 I/O 设备数据有时效性，若不及时传送，接口缓冲寄存器中的数据会被下一个数据覆盖而丢失。",
     "（4）4 体交叉，每个体存储周期 50ns，每 12.5ns 可送出一个 32 位字，最大带宽 = 4×4B/50ns = 320MB/s。"
    ],
    "keyPoints": [
     "MIPS",
     "Cache缺失",
     "主存带宽",
     "DMA周期挪用",
     "交叉存储器"
    ],
    "difficulty": "中等",
    "tags": [
     "2012真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2012-44",
    "paperQuestionNumber": 44,
    "score": 12,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "指令流水线",
    "type": "analysis",
    "question": "（12分）某16位计算机中，带符号整数用补码表示，数据Cache和指令Cache分离。题44表给出了指令系统中部分指令格式，其中Rs和Rd表示寄存器，mem表示存储单元地址，（x）表示寄存器x或存储单元x的内容。\n\n题44表　指令系统中部分指令格式：\n\n| 名称 | 指令的汇编格式 | 指令功能 |\n|---|---|---|\n| 加法指令 | ADD Rs,Rd | (Rs)+(Rd)→Rd |\n| 算术/逻辑左移 | SHL Rd | 2*(Rd)→Rd |\n| 算术右移 | SHR Rd | (Rd)/2→Rd |\n| 取数指令 | LOAD Rd,mem | (mem)→Rd |\n| 存数指令 | STORE Rs,mem | (Rs)→mem |\n\n该计算机采用5段流水方式执行指令，各流水段分别是取指（IF）、译码/读寄存器（ID）、执行/计算有效地址（EX）、访问存储器（M）和结果写回寄存器（WB），流水线采用“按序发射，按序完成”方式，没有采用转发技术处理数据相关，并且同一个寄存器的读和写操作不能在同一个时钟周期内进行。请回答下列问题。\n\n（1）若 int 型变量 x 的值为-513，存放在寄存器 R1中，则执行指令“SHR R1”后，R1的内容是多少？（用十六进制表示）\n\n（2）若某个时间段中，有连续的4条指令进入流水线，在其执行过程中没有发生任何阻塞，则执行这4条指令所需的时钟周期数为多少？\n\n（3）若高级语言程序中某赋值语句为 $x = a + b$，x、a和b均为int型变量，它们的存储单元地址分别表示为 $[x]$、$[a]$ 和 $[b]$。该语句对应的指令序列及其在指令流水线中的执行过程如题44图所示。\n\n```text\nI1  LOAD  R1, [a]\nI2  LOAD  R2, [b]\nI3  ADD   R1, R2\nI4  STORE R2, [x]\n```\n\n题44图　指令序列及其执行过程示意图（时间单元 1～14）：\n\n| 指令 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 |\n|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|\n| $I_1$ | IF | ID | EX | M | WB | | | | | | | | | |\n| $I_2$ | | IF | ID | EX | M | WB | | | | | | | | |\n| $I_3$ | | | IF | | | | ID | EX | M | WB | | | | |\n| $I_4$ | | | | | | | IF | | | | ID | EX | M | WB |\n\n则这4条指令执行过程中，$I_3$ 的ID段和$I_4$ 的IF段被阻塞的原因各是什么？\n\n（4）若高级语言程序中某赋值语句为$x = 2 * x + a$，x和a均为unsigned int类型变量，它们的存储单元地址分别表示为 $[x]$、$[a]$，则执行这条语句至少需要多少个时钟周期？要求模仿题44图画出这条语句对应的指令序列及其在流水线中的执行过程示意图。",
    "correctAnswer": "（1）R1=FEFFH。（2）至少 8 个时钟周期。（3）$I_3$ 与 $I_1$、$I_2$ 存在数据相关（要读 R1、R2），须等 $I_1$、$I_2$ 写回后才能在 ID 段读寄存器；$I_4$ 的 IF 段被阻塞是因为前一条 $I_3$ 停在 ID 段，IF 段的结果无法向下传递。（4）至少 17 个时钟周期，指令序列为 LOAD R1,[x]；LOAD R2,[a]；SHL R1（或 ADD R1,R1）；ADD R1,R2；STORE R2,[x]。",
    "explanation": "算术右移保持符号位不变。无阻塞时 k 条指令在 5 段流水线中需 5+(k-1) 个周期。没有转发且同一寄存器读写不能在同一周期，所以后继指令的 ID 段最早只能在前驱指令 WB 段的下一个周期进行。",
    "steps": [
     "（1）$-513$ 的 16 位补码：513=0000 0010 0000 0001B，取反加 1 得 1111 1101 1111 1111B=FDFFH。算术右移 1 位，符号位补 1：1111 1110 1111 1111B=FEFFH。",
     "（2）第一条指令需 5 个周期，之后每个周期完成一条：5+(4-1)=8 个时钟周期。",
     "（3）$I_3$（ADD R1,R2）要读的 R1、R2 分别由 $I_1$、$I_2$ 写入，$I_2$ 在第 6 周期写回，所以 $I_3$ 的 ID 推迟到第 7 周期；$I_3$ 占住 IF/ID 之间的位置，$I_4$ 取指也只能推迟到第 7 周期。",
     "（4）x=2*x+a 的指令序列：I1 LOAD R1,[x]；I2 LOAD R2,[a]；I3 SHL R1；I4 ADD R1,R2（结果在 R2）；I5 STORE R2,[x]。",
     "时空图：\n\n| 指令 | IF | ID | EX | M | WB |\n|---|---|---|---|---|---|\n| I1 | 1 | 2 | 3 | 4 | 5 |\n| I2 | 2 | 3 | 4 | 5 | 6 |\n| I3 | 3 | 6 | 7 | 8 | 9 |\n| I4 | 6 | 10 | 11 | 12 | 13 |\n| I5 | 10 | 14 | 15 | 16 | 17 |\n\n（表中数字为该段所在的时钟周期。）I3 等 I1 在第 5 周期写回 R1，第 6 周期 ID；I4 等 I3 第 9 周期写回 R1，第 10 周期 ID；I5 等 I4 第 13 周期写回 R2，第 14 周期 ID。",
     "因此执行该语句至少需要 17 个时钟周期。"
    ],
    "keyPoints": [
     "算术右移",
     "数据相关",
     "流水线阻塞",
     "时空图"
    ],
    "difficulty": "困难",
    "tags": [
     "2012真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2012-45",
    "paperQuestionNumber": 45,
    "score": 7,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "页面置换与驻留集",
    "type": "analysis",
    "question": "（7分）某请求分页系统的局部页面置换策略如下：\n\n系统从0时刻开始扫描，每隔5个时间单位扫描一轮驻留集（扫描时间忽略不计），本轮没有被访问过的页框将被系统回收，并放入到空闲页框链尾，其中内容在下一次被分配之前不被清空。当发生缺页时，如果该页曾被使用过且还在空闲页框链表中，则重新放回进程的驻留集中；否则，从空闲页框链表头部取出一个页框。\n\n假设不考虑其他进程的影响和系统开销，初始时进程驻留集为空。目前系统空闲页框链表中页框号依次为32、15、21、41。进程P依次访问的〈虚拟页号，访问时刻〉是：〈1，1〉、〈3，2〉、〈0，4〉、〈0，6〉、〈1，11〉、〈0，13〉、〈2，14〉。请回答下列问题。\n\n（1）访问〈0，4〉时，对应的页框号是什么？\n\n（2）访问〈1，11〉时，对应的页框号是什么？说明理由。\n\n（3）访问〈2，14〉时，对应的页框号是什么？说明理由。\n\n（4）该策略是否适合于时间局部性好的程序？说明理由。",
    "correctAnswer": "（1）21。（2）32：第 10 时刻扫描时 1 号页在 5～10 内未被访问而被回收到空闲链表，但内容未清空，11 时刻访问时从空闲链表中取回原页框 32。（3）41：2 号页从未被访问过，从空闲链表头取页框，此时链表头为 41。（4）适合：时间局部性好时被回收的页很可能很快又被访问，可直接从空闲链表取回而无需读盘。",
    "explanation": "按时间推进模拟即可：空闲链表初为 32、15、21、41。每 5 个时间单位扫描一次，本轮未访问的页框按回收顺序挂到链尾，若之后缺页且该页仍在链表中，就直接重新使用原页框。",
    "steps": [
     "〈1,1〉缺页，取链表头 32；〈3,2〉缺页，取 15；〈0,4〉缺页，取 21。此时空闲链表只剩 41。所以（1）页框号为 21。",
     "第 5 时刻扫描：1、3、0 号页在本轮都被访问过，均保留。〈0,6〉命中。",
     "第 10 时刻扫描：5～10 之间只访问过 0 号页，1 号页（页框 32）、3 号页（页框 15）被回收，链表变为 41、32、15。",
     "〈1,11〉：1 号页曾使用过且仍在空闲链表中（内容未清空），重新放回驻留集，页框号为 32。（2）答案 32。",
     "〈0,13〉命中。〈2,14〉：2 号页从未访问过，从链表头取出页框 41。（3）答案 41。",
     "（4）适合。时间局部性好的程序刚被访问过的页很快又会被访问，即使被扫描回收，也大概率能从空闲页框链表中直接取回，避免磁盘 I/O。"
    ],
    "keyPoints": [
     "局部置换",
     "空闲页框链表",
     "时间局部性"
    ],
    "difficulty": "中等",
    "tags": [
     "2012真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2012-46",
    "paperQuestionNumber": 46,
    "score": 8,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "文件的物理结构（索引）",
    "type": "analysis",
    "question": "（8分）某文件系统空间的最大容量为$4 \\text{TB} \\ (1 \\text{T} = 2^{40})$，以磁盘块为基本分配单位，磁盘块大小为1KB。文件控制块（FCB）包含一个512B的索引表区。请回答下列问题。\n\n（1）假设索引表区仅采用直接索引结构，索引表区存放文件占用的磁盘块号。索引表项中块号最少占多少字节？可支持的单个文件最大长度是多少字节？\n\n（2）假设索引表区采用如下结构：第0～7字节采用〈起始块号，块数〉格式表示文件创建时预分配的连续存储空间，其中起始块号占6B，块数占2B；剩余504字节采用直接索引结构，一个索引项占6B，则可支持的单个文件最大长度是多少字节？为了使单个文件的长度达到最大，请指出起始块号和块数分别所占字节数的合理值并说明理由。",
    "correctAnswer": "（1）块号至少 4B；最大文件长度 128KB（$2^{17}$B）。（2）最大文件长度 $2^{16}\\times1KB+84\\times1KB=64MB+84KB=65620KB$；起始块号和块数各取 4B 较合理，这样块数字段可表示 $2^{32}$ 块即 4TB，连续区就能覆盖整个文件系统。",
    "explanation": "块号位数由文件系统总块数决定：4TB/1KB=$2^{32}$ 块，需 32 位。直接索引时文件长度 = 索引项个数 × 块大小。混合结构下最大长度 = 连续区块数上限 + 直接索引项数，各乘块大小。",
    "steps": [
     "（1）总块数 $2^{42}/2^{10}=2^{32}$，块号至少 32 位 = 4B。512B 索引表区可存 512/4=128 项，最大文件长度 $128\\times1KB=128KB=2^{17}$B。",
     "（2）块数字段 2B，连续区最多 $2^{16}$ 块 = 64MB；直接索引区 504/6=84 项，84KB。最大文件长度 64MB+84KB=65620KB（67 194 880 B）。",
     "合理值：起始块号需能表示 $2^{32}$ 个块，至少 4B；块数字段若为 4B，可表示 $2^{32}$ 块，即 4TB，已达到文件系统上限。故起始块号、块数各占 4B 较合理。（官方评分对“块数字段不少于 4B 的其他分法”亦给分。）"
    ],
    "keyPoints": [
     "索引表项",
     "最大文件长度",
     "连续+索引混合"
    ],
    "difficulty": "中等",
    "tags": [
     "2012真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2012-47",
    "paperQuestionNumber": 47,
    "score": 9,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "IP与TCP报文分析",
    "type": "analysis",
    "question": "（9分）主机H通过快速以太网连接Internet，IP地址为192.168.0.8，服务器S的IP地址为211.68.71.80。H与S使用TCP通信时，在H上捕获的其中5个IP分组如题47-a表所示。\n\n题47-a表（每个 IP 分组的前 40 字节，十六进制）：\n\n| 编号 | IP分组的前40字节内容 |\n|---|---|\n| 1 | 45 00 00 30 01 9b 40 00 80 06 1d e8 c0 a8 00 08 d3 44 47 50 0b d9 13 88 84 6b 41 c5 00 00 00 00 70 02 43 80 5d b0 00 00 |\n| 2 | 45 00 00 30 00 00 40 00 31 06 6e 83 d3 44 47 50 c0 a8 00 08 13 88 0b d9 e0 59 9f ef 84 6b 41 c6 70 12 16 d0 37 e1 00 00 |\n| 3 | 45 00 00 28 01 9c 40 00 80 06 1d ef c0 a8 00 08 d3 44 47 50 0b d9 13 88 84 6b 41 c6 e0 59 9f f0 50 10 43 80 2b 32 00 00 |\n| 4 | 45 00 00 38 01 9d 40 00 80 06 1d de c0 a8 00 08 d3 44 47 50 0b d9 13 88 84 6b 41 c6 e0 59 9f f0 50 18 43 80 c6 55 00 00 |\n| 5 | 45 00 00 28 68 11 40 00 31 06 06 7a d3 44 47 50 c0 a8 00 08 13 88 0b d9 e0 59 9f f0 84 6b 41 d6 50 10 16 d0 57 d2 00 00 |\n\n请回答下列问题。\n\n（1）题47-a表中的IP分组中，哪几个是由H发送的？哪几个完成了TCP连接建立过程？哪几个在通过快速以太网传输时进行了填充？\n\n（2）根据题47-a表中的IP分组，分析S已经收到的应用层数据字节数是多少？\n\n（3）若题47-a表中的某个IP分组在S发出时的前40字节如题47-b表所示，则该IP分组到达H时经过了多少个路由器？\n\n题47-b表（S 发出的 IP 分组前 40 字节）：\n\n```text\n45000028 68114000 4006ecad d3444750 ca760106\n1388a108 e0599ff0 846b41d6 501016d0 b7d60000\n```\n\n注：IP分组头和TCP段头结构分别如题47-a图、题47-b图所示。\n\n题47-a图　IP分组头结构（每行 32 比特）：\n\n| 比特 0～3 | 4～7 | 8～15 | 16～31 |\n|---|---|---|---|\n| 版本 | 头部长度 | 服务类型 | 总长度 |\n| 标识（0～15） | | 标志（16～18） | 片偏移（19～31） |\n| 生存时间 TTL（0～7） | 协议（8～15） | 头部校验和（16～31） | |\n| 源地址（32位） | | | |\n| 目的地址（32位） | | | |\n\n题47-b图　TCP段头结构（每行 32 比特）：\n\n| 比特 0～15 | 16～31 |\n|---|---|\n| 源端口 | 目的端口 |\n| 序号（seq，32位） | |\n| 确认号（ack，32位） | |\n| 头部长度（4位）、保留（6位）、URG/ACK/PSH/RST/SYN/FIN 标志（各1位） | 窗口 |\n| 校验和 | 紧急指针 |",
    "correctAnswer": "（1）H 发送的是 1、3、4 号；1、2、3 号完成了 TCP 连接建立；3、5 号在快速以太网上传输时进行了填充。（2）S 已收到 16 字节应用层数据。（3）经过了 15 个路由器。",
    "explanation": "IP 首部第 13～16 字节为源地址，c0a80008 即 192.168.0.8。TCP 首部第 14 字节为标志位：02H 为 SYN，12H 为 SYN+ACK，10H 为 ACK。以太网数据部分最短 46 字节，IP 分组总长度小于 46 时需填充。S 发出分组的 TTL 与到达 H 时 TTL 之差即经过的路由器数。",
    "steps": [
     "（1）源 IP 为 c0 a8 00 08（192.168.0.8）的是 1、3、4 号，由 H 发出。1 号标志 02H（SYN），seq=846b41c5H；2 号标志 12H（SYN+ACK），seq=e0599fefH，ack=846b41c6H；3 号标志 10H（ACK），seq=846b41c6H，ack=e0599ff0H，构成三次握手。总长度：1、2 号 30H=48，3、5 号 28H=40，4 号 38H=56；只有 3、5 号小于 46 字节，需要填充。",
     "（2）H 发送数据的起始序号为 846b41c6H（3、4 号的 seq），5 号分组中 S 发回的 ack=846b41d6H，S 已收到 846b41d6H-846b41c6H=10H=16 字节。（4 号总长 56-20-20=16 字节数据，相符。）",
     "（3）题47-b表中分组的标识为 6811H，与 5 号分组相同，是同一个分组。S 发出时 TTL=40H=64，到达 H 时 5 号分组 TTL=31H=49，经过 64-49=15 个路由器。"
    ],
    "keyPoints": [
     "IP首部",
     "TCP三次握手",
     "以太网最短帧",
     "TTL"
    ],
    "difficulty": "困难",
    "tags": [
     "2012真题",
     "408",
     "计算机网络"
    ]
   }
  ]
 },
 {
  "id": "paper-408-2011",
  "year": 2011,
  "domain": "cs_408",
  "category": "408",
  "paperType": "real",
  "badgeLabel": "2011 全国统考",
  "title": "2011 年全国硕士研究生招生考试 · 408 计算机学科专业基础真题",
  "subtitle": "全国统考 · 代码 408 · 满分 150 分 · 180 分钟",
  "totalScore": 150,
  "durationMinutes": 180,
  "description": "2011 年408全国统考真题整卷，共 47 题，含答案与逐题解析。",
  "isRecalled": false,
  "sources": [
   "https://raw.githubusercontent.com/DzmingLi/408-official-resources/master/历年真题+参考解答/2011/2011.typ",
   "https://raw.githubusercontent.com/DzmingLi/408-official-resources/master/历年真题+参考解答/2011/2011-答案.typ",
   "https://raw.githubusercontent.com/neville-studio/408-exam-paper/main/papers-rebuild/2011.pdf",
   "https://raw.githubusercontent.com/neville-studio/408-exam-paper/main/answers/2011-answer.pdf",
   "https://raw.githubusercontent.com/DzmingLi/408-official-resources/master/历年真题+参考解答/真题订正.org"
  ],
  "questions": [
   {
    "id": "408-2011-01",
    "paperQuestionNumber": 1,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "时间复杂度",
    "type": "choice",
    "question": "设 $n$ 是描述问题规模的非负整数，下面程序片段的时间复杂度是\n\n```c\nx = 2;\nwhile (x < n / 2)\n    x = 2 * x;\n```",
    "options": [
     "A. $O(\\log_2 n)$",
     "B. $O(n)$",
     "C. $O(n \\log_2 n)$",
     "D. $O(n^2)$"
    ],
    "correctAnswer": "A",
    "explanation": "x 从 2 开始每次翻倍，设循环执行 t 次后 $x=2^{t+1}\\ge n/2$ 结束，故 $t\\approx\\log_2 n-2$，时间复杂度为 $O(\\log_2 n)$，选 A。",
    "keyPoints": [
     "循环次数分析"
    ],
    "difficulty": "简单",
    "tags": [
     "2011真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2011-02",
    "paperQuestionNumber": 2,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "栈",
    "type": "choice",
    "question": "元素a,b,c,d,e依次进入初始为空的栈中，若元素进栈后可停留、可出栈，直到所有元素都出栈，则在所有可能的出栈序列中，以元素d开头的序列个数是",
    "options": [
     "A. 3",
     "B. 4",
     "C. 5",
     "D. 6"
    ],
    "correctAnswer": "B",
    "explanation": "d 第一个出栈，说明 a,b,c 已依次压在栈中且 d 进后立即出，此后 c,b,a 只能按 c、b、a 的顺序出栈。e 尚未进栈，它可以在 c、b、a 之间的任意位置（4 个空位）进栈并立即出栈，所以共有 4 种序列，选 B。",
    "keyPoints": [
     "出栈序列计数"
    ],
    "difficulty": "中等",
    "tags": [
     "2011真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2011-03",
    "paperQuestionNumber": 3,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "循环队列",
    "type": "choice",
    "question": "已知循环队列存储在一维数组A[0..n-1]中，且队列非空时front和rear分别指向队头元素和队尾元素。若初始时队列为空，且要求第1个进入队列的元素存储在A[0]处，则初始时front和rear的值分别是",
    "options": [
     "A. 0,0",
     "B. 0,n-1",
     "C. n-1,0",
     "D. n-1,n-1"
    ],
    "correctAnswer": "B",
    "explanation": "入队时 rear 先循环加 1 再存放元素。要让第一个元素存放在 A[0]，入队前 rear 应为 n-1；front 指向队头元素，第一个元素在 A[0]，故 front 初值为 0。选 B。",
    "keyPoints": [
     "front/rear 初值"
    ],
    "difficulty": "简单",
    "tags": [
     "2011真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2011-04",
    "paperQuestionNumber": 4,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "二叉树的性质",
    "type": "choice",
    "question": "若一棵完全二叉树有768个结点，则该二叉树中叶结点的个数是",
    "options": [
     "A. 257",
     "B. 258",
     "C. 384",
     "D. 385"
    ],
    "correctAnswer": "C",
    "explanation": "完全二叉树中最后一个分支结点编号为 $\\lfloor n/2\\rfloor=384$，所以编号 385～768 的结点都是叶结点，共 $768-384=384$ 个，选 C。",
    "keyPoints": [
     "完全二叉树",
     "叶结点数"
    ],
    "difficulty": "简单",
    "tags": [
     "2011真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2011-05",
    "paperQuestionNumber": 5,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "二叉树的遍历",
    "type": "choice",
    "question": "若一棵二叉树的前序遍历序列和后序遍历序列分别为1,2,3,4和4,3,2,1，则该二叉树的中序遍历序列不会是",
    "options": [
     "A. 1,2,3,4",
     "B. 2,3,4,1",
     "C. 3,2,4,1",
     "D. 4,3,2,1"
    ],
    "correctAnswer": "C",
    "explanation": "前序 1,2,3,4 与后序 4,3,2,1 恰好相反，说明每个结点只有一个孩子（左或右任意），树是一条单链。逐项验证：A 可由“每个结点只有右孩子”得到；B 可由 1 只有左孩子 2、2 只有右孩子 3、3 只有右孩子 4 得到；D 可由“每个结点只有左孩子”得到。C 中 3 在 2 前、4 在 2 后，要求 2 同时有左孩子 3 和右孩子 4，与单链矛盾，不可能，选 C。",
    "keyPoints": [
     "前序与后序",
     "中序序列"
    ],
    "difficulty": "中等",
    "tags": [
     "2011真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2011-06",
    "paperQuestionNumber": 6,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "树与二叉树的转换",
    "type": "choice",
    "question": "已知一棵有2011个结点的树，其叶结点个数为116，该树对应的二叉树中无右孩子的结点个数是",
    "options": [
     "A. 115",
     "B. 116",
     "C. 1895",
     "D. 1896"
    ],
    "correctAnswer": "D",
    "explanation": "孩子兄弟表示法中，结点的右指针指向其下一个兄弟。每个非叶结点的孩子中恰有最后一个孩子没有右兄弟，再加上根结点没有兄弟，故无右孩子的结点数 = 非叶结点数 + 1 = $(2011-116)+1=1896$，选 D。",
    "keyPoints": [
     "孩子兄弟表示法"
    ],
    "difficulty": "中等",
    "tags": [
     "2011真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2011-07",
    "paperQuestionNumber": 7,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "二叉排序树",
    "type": "choice",
    "question": "对于下列关键字序列，不可能构成某二叉排序树中一条查找路径的序列是",
    "options": [
     "A. 95，22，91，24，94，71",
     "B. 92，20，91，34，88，35",
     "C. 21，89，77，29，36，38",
     "D. 12，25，71，68，33，34"
    ],
    "correctAnswer": "A",
    "explanation": "沿查找路径每走一步就给后续关键字加上一个上界或下界。A 中 95→22（后续 <95）→91（后续 >22 且 <95）→24（后续需 >22 且 <91）→94，但 94 >91，违反刚才得到的上界 91，故不可能。其余三项都满足逐步收紧的区间约束，选 A。",
    "keyPoints": [
     "查找路径",
     "上下界约束"
    ],
    "difficulty": "中等",
    "tags": [
     "2011真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2011-08",
    "paperQuestionNumber": 8,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "图的基本概念",
    "type": "choice",
    "question": "下列关于图的叙述中，正确的是\n\nⅠ. 回路是简单路径\n\nⅡ. 存储稀疏图，用邻接矩阵比邻接表更省空间\n\nⅢ. 若有向图中存在拓扑序列，则该图不存在回路",
    "options": [
     "A. 仅Ⅱ",
     "B. 仅Ⅰ、Ⅱ",
     "C. 仅Ⅲ",
     "D. 仅Ⅰ、Ⅲ"
    ],
    "correctAnswer": "C",
    "explanation": "Ⅰ：回路首尾顶点相同，而简单路径要求顶点不重复，回路不是简单路径，错误。Ⅱ：稀疏图边少，邻接表空间 $O(n+e)$ 比邻接矩阵 $O(n^2)$ 省，错误。Ⅲ：有拓扑序列的有向图一定无环，正确。选 C。",
    "keyPoints": [
     "回路",
     "存储结构",
     "拓扑序列"
    ],
    "difficulty": "简单",
    "tags": [
     "2011真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2011-09",
    "paperQuestionNumber": 9,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "散列表",
    "type": "choice",
    "question": "为提高散列（Hash）表的查找效率，可以采取的正确措施是\n\nⅠ. 增大装填（载）因子\n\nⅡ. 设计冲突（碰撞）少的散列函数\n\nⅢ. 处理冲突（碰撞）时避免产生聚集（堆积）现象",
    "options": [
     "A. 仅Ⅰ",
     "B. 仅Ⅱ",
     "C. 仅Ⅰ、Ⅱ",
     "D. 仅Ⅱ、Ⅲ"
    ],
    "correctAnswer": "D",
    "explanation": "装填因子越大表越满，冲突越多，查找效率反而降低，Ⅰ错误；冲突少的散列函数、避免堆积的冲突处理方法都能减少平均查找长度，Ⅱ、Ⅲ正确。选 D。",
    "keyPoints": [
     "装填因子",
     "聚集"
    ],
    "difficulty": "简单",
    "tags": [
     "2011真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2011-10",
    "paperQuestionNumber": 10,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "快速排序",
    "type": "choice",
    "question": "为实现快速排序算法，待排序序列宜采用的存储方式是",
    "options": [
     "A. 顺序存储",
     "B. 散列存储",
     "C. 链式存储",
     "D. 索引存储"
    ],
    "correctAnswer": "A",
    "explanation": "快速排序划分时需要从两端向中间交替扫描、交换元素，要求能高效地随机访问和双向移动，适合顺序存储（数组）。选 A。",
    "keyPoints": [
     "存储方式"
    ],
    "difficulty": "简单",
    "tags": [
     "2011真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2011-11",
    "paperQuestionNumber": 11,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "堆",
    "type": "choice",
    "question": "已知序列25，13，10，12，9是大根堆，在序列尾部插入新元素18，将其再调整为大根堆，调整过程中元素之间进行的比较次数是",
    "options": [
     "A. 1",
     "B. 2",
     "C. 4",
     "D. 5"
    ],
    "correctAnswer": "B",
    "explanation": "插入后序列为 25,13,10,12,9,18，新元素位于第 6 个位置，父结点为第 3 个元素 10：比较 18>10，交换；再与新的父结点（根）25 比较，18<25，停止。共比较 2 次，选 B。",
    "keyPoints": [
     "堆的插入",
     "向上调整"
    ],
    "difficulty": "简单",
    "tags": [
     "2011真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2011-12",
    "paperQuestionNumber": 12,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "计算机性能指标",
    "type": "choice",
    "question": "下列选项中，描述浮点数操作速度指标的是",
    "options": [
     "A. MIPS",
     "B. CPI",
     "C. IPC",
     "D. MFLOPS"
    ],
    "correctAnswer": "D",
    "explanation": "MFLOPS 表示每秒执行的百万次浮点运算数，是专门衡量浮点运算速度的指标；MIPS 衡量定点指令速度，CPI、IPC 是每条指令周期数及其倒数。选 D。",
    "keyPoints": [
     "MFLOPS"
    ],
    "difficulty": "简单",
    "tags": [
     "2011真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2011-13",
    "paperQuestionNumber": 13,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "IEEE754浮点数",
    "type": "choice",
    "question": "float型数据通常用IEEE754单精度浮点数格式表示。若编译器将float型变量x分配在一个32位浮点寄存器FR1中，且$x = - 8.25$ ，则FR1的内容是",
    "options": [
     "A. C1040000H",
     "B. C2420000H",
     "C. C1840000H",
     "D. C1C20000H"
    ],
    "correctAnswer": "A",
    "explanation": "$-8.25=-1000.01_2=-1.00001_2\\times2^3$。符号位 1，阶码 $3+127=130=10000010_2$，尾数 $00001000\\cdots0$。拼接得 1100 0001 0000 0100 0…0，即 C1040000H，选 A。",
    "keyPoints": [
     "单精度格式",
     "阶码偏置"
    ],
    "difficulty": "简单",
    "tags": [
     "2011真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2011-14",
    "paperQuestionNumber": 14,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "存储器分类",
    "type": "choice",
    "question": "下列各类存储器中，不采用随机存取方式的是",
    "options": [
     "A. EPROM",
     "B. CDROM",
     "C. DRAM",
     "D. SRAM"
    ],
    "correctAnswer": "B",
    "explanation": "EPROM、DRAM、SRAM 都是半导体随机存取存储器；CD-ROM 是光盘，按光道顺序定位读取，属于串行（直接）存取方式，不采用随机存取。选 B。",
    "keyPoints": [
     "存取方式"
    ],
    "difficulty": "简单",
    "tags": [
     "2011真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2011-15",
    "paperQuestionNumber": 15,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "主存储器",
    "type": "choice",
    "question": "某计算机存储器按字节编址，主存地址空间大小为64 MB，现用 $4 \\text{M} \\times 8$位的RAM芯片组成32 MB的主存储器，则存储器地址寄存器MAR的位数至少是",
    "options": [
     "A. 22位",
     "B. 23位",
     "C. 25位",
     "D. 26位"
    ],
    "correctAnswer": "D",
    "explanation": "MAR 的位数由主存地址空间决定，而不是由实际安装的容量决定。按字节编址的 64MB 地址空间需要 $\\log_2 2^{26}=26$ 位，选 D。",
    "keyPoints": [
     "MAR位数"
    ],
    "difficulty": "简单",
    "tags": [
     "2011真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2011-16",
    "paperQuestionNumber": 16,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "寻址方式",
    "type": "choice",
    "question": "偏移寻址通过将某个寄存器内容与一个形式地址相加而生成有效地址。下列寻址方式中，不属于偏移寻址方式的是",
    "options": [
     "A. 间接寻址",
     "B. 基址寻址",
     "C. 相对寻址",
     "D. 变址寻址"
    ],
    "correctAnswer": "A",
    "explanation": "基址、变址、相对寻址都是“某寄存器内容 + 形式地址”得到有效地址，属于偏移寻址。间接寻址是把形式地址所指单元的内容作为有效地址，不涉及寄存器加偏移，选 A。",
    "keyPoints": [
     "偏移寻址"
    ],
    "difficulty": "简单",
    "tags": [
     "2011真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2011-17",
    "paperQuestionNumber": 17,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "条件转移与标志位",
    "type": "choice",
    "question": "某机器有一个标志寄存器，其中有进位/借位标志CF、零标志ZF、符号标志SF和溢出标志OF，条件转移指令bgt（无符号整数比较大于时转移）的转移条件是",
    "options": [
     "A. $\\text{CF} + \\text{OF} = 1$",
     "B. $\\overline{\\text{SF}} + \\text{ZF} = 1$",
     "C. $\\overline{\\text{CF} + \\text{ZF}} = 1$",
     "D. $\\overline{\\text{CF} + \\text{SF}} = 1$"
    ],
    "correctAnswer": "C",
    "explanation": "无符号数比较做 a-b：若 a>b，则不产生借位（CF=0）且结果不为零（ZF=0）。所以条件为 $\\overline{CF}\\cdot\\overline{ZF}=1$，即 $\\overline{CF+ZF}=1$。SF、OF 用于带符号数比较。选 C。",
    "keyPoints": [
     "无符号比较",
     "CF",
     "ZF"
    ],
    "difficulty": "中等",
    "tags": [
     "2011真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2011-18",
    "paperQuestionNumber": 18,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "指令流水线",
    "type": "choice",
    "question": "下列给出的指令系统特点中，有利于实现指令流水线的是\n\nⅠ. 指令格式规整且长度一致\n\nⅡ. 指令和数据按边界对齐存放\n\nⅢ. 只有 Load/Store 指令才能对操作数进行存储访问",
    "options": [
     "A. 仅Ⅰ、Ⅱ",
     "B. 仅Ⅱ、Ⅲ",
     "C. 仅Ⅰ、Ⅲ",
     "D. Ⅰ、Ⅱ、Ⅲ"
    ],
    "correctAnswer": "D",
    "explanation": "指令长度一致、格式规整，便于取指和译码在固定周期完成；指令和数据按边界对齐，一次访存即可取出，避免多周期访存；只有 Load/Store 访存，其他指令只在寄存器间运算，各段时间更均衡。三者都有利于流水线，选 D。",
    "keyPoints": [
     "RISC特征",
     "流水线友好"
    ],
    "difficulty": "简单",
    "tags": [
     "2011真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2011-19",
    "paperQuestionNumber": 19,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "指令周期",
    "type": "choice",
    "question": "假定不采用Cache和指令预取技术，且机器处于“开中断”状态，则在下列有关指令执行的叙述中，错误的是",
    "options": [
     "A. 每个指令周期中 CPU 都至少访问内存一次",
     "B. 每个指令周期一定大于或等于一个 CPU 时钟周期",
     "C. 空操作指令的指令周期中任何寄存器的内容都不会被改变",
     "D. 当前程序在每条指令执行结束时都可能被外部中断打断"
    ],
    "correctAnswer": "C",
    "explanation": "不用 Cache 和预取时每条指令至少要访存取指一次，A 正确；指令周期至少包含一个时钟周期，B 正确；开中断状态下每条指令结束都可能响应中断，D 正确。空操作指令虽然不做运算，但取指后 PC 要自增，PC 内容会改变，C 错误。",
    "keyPoints": [
     "取指",
     "PC更新"
    ],
    "difficulty": "中等",
    "tags": [
     "2011真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2011-20",
    "paperQuestionNumber": 20,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "系统总线",
    "type": "choice",
    "question": "在系统总线的数据线上，不可能传输的是",
    "options": [
     "A. 指令",
     "B. 操作数",
     "C. 握手（应答）信号",
     "D. 中断类型号"
    ],
    "correctAnswer": "C",
    "explanation": "数据线可传送指令、操作数，在中断响应时也用来送中断类型号；握手（应答）信号属于控制信号，在控制线上传输。选 C。",
    "keyPoints": [
     "数据线",
     "控制线"
    ],
    "difficulty": "简单",
    "tags": [
     "2011真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2011-21",
    "paperQuestionNumber": 21,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "中断屏蔽字",
    "type": "choice",
    "question": "某计算机有五级中断$L_4 \\sim L_0$，中断屏蔽字为$M_4 M_3 M_2 M_1 M_0$，$M_i = 1 \\ (0 \\le i \\le 4)$ 表示对$L_i$级中断进行屏蔽。若中断响应优先级从高到低的顺序是$L_0 \\rightarrow L_1 \\rightarrow L_2 \\rightarrow L_3 \\rightarrow L_4$，且要求中断处理优先级从高到低的顺序为$L_4 \\rightarrow L_0 \\rightarrow L_2 \\rightarrow L_1 \\rightarrow L_3$，则 $L_1$的中断处理程序中设置的中断屏蔽字是",
    "options": [
     "A. 11110",
     "B. 01101",
     "C. 00011",
     "D. 01010"
    ],
    "correctAnswer": "D",
    "explanation": "处理优先级 $L_4>L_0>L_2>L_1>L_3$。$L_1$ 处理程序执行时应屏蔽处理优先级不高于自己的中断，即 $L_1$ 本身和 $L_3$，允许 $L_4$、$L_0$、$L_2$ 打断。屏蔽字 $M_4M_3M_2M_1M_0=01010$，选 D。",
    "keyPoints": [
     "多重中断",
     "中断处理优先级"
    ],
    "difficulty": "中等",
    "tags": [
     "2011真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2011-22",
    "paperQuestionNumber": 22,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "程序查询方式",
    "type": "choice",
    "question": "某计算机处理器主频为 50 MHz，采用定时查询方式控制设备 A的I/O，查询程序运行一次所用的时钟周期数至少为500。在设备A工作期间，为保证数据不丢失，每秒需对其查询至少200次，则 CPU 用于设备A的 I/O的时间占整个 CPU时间的百分比至少是",
    "options": [
     "A. 0.02%",
     "B. 0.05%",
     "C. 0.20%",
     "D. 0.50%"
    ],
    "correctAnswer": "C",
    "explanation": "每秒查询占用时钟周期 $200\\times500=10^5$ 个，CPU 每秒共有 $50\\times10^6$ 个时钟周期，占比 $10^5/(5\\times10^7)=0.2\\%$，选 C。",
    "keyPoints": [
     "CPU时间占比"
    ],
    "difficulty": "简单",
    "tags": [
     "2011真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2011-23",
    "paperQuestionNumber": 23,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "处理机调度",
    "type": "choice",
    "question": "下列选项中，满足短任务优先且不会发生饥饿现象的调度算法是",
    "options": [
     "A. 先来先服务",
     "B. 高响应比优先",
     "C. 时间片轮转",
     "D. 非抢占式短任务优先"
    ],
    "correctAnswer": "B",
    "explanation": "高响应比优先的响应比 =（等待时间+要求服务时间）/要求服务时间：服务时间短的作业响应比高，体现短作业优先；长作业等待越久响应比越高，最终必被调度，不会饥饿。非抢占式短作业优先可能让长作业饥饿，选 B。",
    "keyPoints": [
     "高响应比优先",
     "饥饿"
    ],
    "difficulty": "简单",
    "tags": [
     "2011真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2011-24",
    "paperQuestionNumber": 24,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "用户态与内核态",
    "type": "choice",
    "question": "下列选项中，在用户态执行的是",
    "options": [
     "A. 命令解释程序",
     "B. 缺页处理程序",
     "C. 进程调度程序",
     "D. 时钟中断处理程序"
    ],
    "correctAnswer": "A",
    "explanation": "缺页处理、进程调度、时钟中断处理都是内核功能，必须在核心态执行。命令解释程序（shell）是普通用户程序，在用户态运行，通过系统调用请求服务，选 A。",
    "keyPoints": [
     "命令解释程序"
    ],
    "difficulty": "简单",
    "tags": [
     "2011真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2011-25",
    "paperQuestionNumber": 25,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "线程",
    "type": "choice",
    "question": "在支持多线程的系统中，进程P创建的若干个线程不能共享的是",
    "options": [
     "A. 进程P的代码段",
     "B. 进程P中打开的文件",
     "C. 进程P的全局变量",
     "D. 进程P中某线程的栈指针"
    ],
    "correctAnswer": "D",
    "explanation": "同一进程内的线程共享进程的代码段、全局数据和打开的文件等资源，但每个线程有自己独立的栈和寄存器上下文（含栈指针），不能共享，选 D。",
    "keyPoints": [
     "线程共享资源"
    ],
    "difficulty": "简单",
    "tags": [
     "2011真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2011-26",
    "paperQuestionNumber": 26,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "I/O软件层次",
    "type": "choice",
    "question": "用户程序发出磁盘 I/O 请求后，系统的正确处理流程是",
    "options": [
     "A. 用户程序 $\\rightarrow$系统调用处理程序 $\\rightarrow$中断处理程序 $\\rightarrow$设备驱动程序",
     "B. 用户程序 $\\rightarrow$系统调用处理程序 $\\rightarrow$设备驱动程序 $\\rightarrow$中断处理程序",
     "C. 用户程序 $\\rightarrow$设备驱动程序 $\\rightarrow$系统调用处理程序 $\\rightarrow$中断处理程序",
     "D. 用户程序 $\\rightarrow$设备驱动程序 $\\rightarrow$中断处理程序 $\\rightarrow$系统调用处理程序"
    ],
    "correctAnswer": "B",
    "explanation": "用户程序先通过系统调用陷入内核，系统调用处理程序调用设备驱动程序启动磁盘；I/O 完成后由磁盘发中断，再由中断处理程序处理。顺序为 用户程序→系统调用处理程序→设备驱动程序→中断处理程序，选 B。",
    "keyPoints": [
     "系统调用",
     "设备驱动",
     "中断处理"
    ],
    "difficulty": "简单",
    "tags": [
     "2011真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2011-27",
    "paperQuestionNumber": 27,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "银行家算法",
    "type": "choice",
    "question": "某时刻进程的资源使用情况如下表所示。\n\n| 进程 | 已分配 R1 | 已分配 R2 | 已分配 R3 | 尚需 R1 | 尚需 R2 | 尚需 R3 |\n|---|---|---|---|---|---|---|\n| P1 | 2 | 0 | 0 | 0 | 0 | 1 |\n| P2 | 1 | 2 | 0 | 1 | 3 | 2 |\n| P3 | 0 | 1 | 1 | 1 | 3 | 1 |\n| P4 | 0 | 0 | 1 | 2 | 0 | 0 |\n\n可用资源（R1, R2, R3）= (0, 2, 1)\n\n此时的安全序列是",
    "options": [
     "A. P1,P2,P3,P4",
     "B. P1,P3,P2,P4",
     "C. P1,P4,P3,P2",
     "D. 不存在"
    ],
    "correctAnswer": "D",
    "explanation": "可用 (0,2,1)。P1 尚需 (0,0,1) 可满足，完成后可用变为 (2,2,1)；再看 P4 尚需 (2,0,0) 可满足，完成后为 (2,2,2)。此时 P2 需 (1,3,2)、P3 需 (1,3,1)，R2 都需要 3 而只有 2，无法满足，无法让所有进程完成，所以不存在安全序列，选 D。",
    "keyPoints": [
     "安全性检查"
    ],
    "difficulty": "中等",
    "tags": [
     "2011真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2011-28",
    "paperQuestionNumber": 28,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "请求分页",
    "type": "choice",
    "question": "在缺页处理过程中，操作系统执行的操作可能是\n\nⅠ. 修改页表\n\nⅡ. 磁盘I/O\n\nⅢ. 分配页框",
    "options": [
     "A. 仅Ⅰ、Ⅱ",
     "B. 仅Ⅱ",
     "C. 仅Ⅲ",
     "D. Ⅰ、Ⅱ和Ⅲ"
    ],
    "correctAnswer": "D",
    "explanation": "缺页时操作系统要为该页分配页框（必要时还要置换），从磁盘调入页面（磁盘 I/O），并修改页表项（页框号、有效位等），三项都可能执行，选 D。",
    "keyPoints": [
     "缺页处理"
    ],
    "difficulty": "简单",
    "tags": [
     "2011真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2011-29",
    "paperQuestionNumber": 29,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "抖动",
    "type": "choice",
    "question": "当系统发生抖动（thrashing）时，可以采取的有效措施是\n\nⅠ. 撤销部分进程\n\nⅡ. 增加磁盘交换区的容量\n\nⅢ. 提高用户进程的优先级",
    "options": [
     "A. 仅Ⅰ",
     "B. 仅Ⅱ",
     "C. 仅Ⅲ",
     "D. 仅Ⅰ、Ⅱ"
    ],
    "correctAnswer": "A",
    "explanation": "抖动是因为分给各进程的页框太少、缺页频繁。撤销（挂起）部分进程可以腾出页框给其余进程，有效。增大交换区不能减少缺页次数；提高用户进程优先级与页框不足无关。选 A。",
    "keyPoints": [
     "抖动处理"
    ],
    "difficulty": "简单",
    "tags": [
     "2011真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2011-30",
    "paperQuestionNumber": 30,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "程序的链接与装入",
    "type": "choice",
    "question": "在虚拟内存管理中，地址变换机构将逻辑地址变换为物理地址，形成该逻辑地址的阶段是",
    "options": [
     "A. 编辑",
     "B. 编译",
     "C. 链接",
     "D. 装载"
    ],
    "correctAnswer": "C",
    "explanation": "编译只生成各模块从 0 开始的相对地址；链接时把各目标模块合成一个完整的装入模块，并形成统一的逻辑地址空间。虚拟内存中装入时不做地址转换，由地址变换机构在运行时把逻辑地址变为物理地址，因此逻辑地址在链接阶段形成，选 C。",
    "keyPoints": [
     "逻辑地址形成"
    ],
    "difficulty": "中等",
    "tags": [
     "2011真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2011-31",
    "paperQuestionNumber": 31,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "缓冲区",
    "type": "choice",
    "question": "某文件占10个磁盘块，现要把该文件磁盘块逐个读入主存缓冲区，并送用户区进行分析。假设一个缓冲区与一个磁盘块大小相同，把一个磁盘块读入缓冲区的时间为100 $\\mu s$ ，将缓冲区的数据传送到用户区的时间是 50 $\\mu s$，CPU对一块数据进行分析的时间为 50 $\\mu s$。在单缓冲区和双缓冲区结构下，读入并分析完该文件的时间分别是",
    "options": [
     "A. 1 500 $\\mu s$ 、1 000 $\\mu s$",
     "B. 1 550 $\\mu s$ 、1 100 $\\mu s$",
     "C. 1 550 $\\mu s$ 、1 550 $\\mu s$",
     "D. 2 000 $\\mu s$ 、2 000 $\\mu s$"
    ],
    "correctAnswer": "B",
    "explanation": "单缓冲：读盘(100)与“传送+分析”可以重叠，但缓冲区在传送完成前不能装下一块，周期为 max(100,50)+50=150 μs，总时间 $150\\times10+50=1550$ μs。双缓冲：一个缓冲读盘时另一个可传送，瓶颈是读盘 100 μs，总时间 $100\\times10+50+50=1100$ μs。选 B。",
    "keyPoints": [
     "单缓冲",
     "双缓冲",
     "流水时间"
    ],
    "difficulty": "中等",
    "tags": [
     "2011真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2011-32",
    "paperQuestionNumber": 32,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "进程同步",
    "type": "choice",
    "question": "有两个并发执行的进程 P1 和 P2，共享初值为1的变量 $x$。P1 对 $x$ 加1，P2 对 $x$ 减1。加1和减1操作的指令序列分别如下所示。\n\n```text\nP1 // 加1操作                    P2 // 减1操作\nload R1, x // 取x到寄存器R1中    load R2, x\ninc R1                           dec R2\nstore x, R1 // 将R1的内容存入x   store x, R2\n```\n\n两个操作完成后，x的值",
    "options": [
     "A. 可能为-1或3",
     "B. 只能为1",
     "C. 可能为0、1或2",
     "D. 可能为-1、0、1或2"
    ],
    "correctAnswer": "C",
    "explanation": "若两段指令不交叉执行，x 结果为 1。若交叉：两者都先读到 x=1，P1 写 2 后 P2 写 0，结果 0；反之 P2 先写 0 后 P1 写 2，结果 2。不可能出现 -1 或 3，故可能为 0、1、2，选 C。",
    "keyPoints": [
     "并发执行",
     "竞争条件"
    ],
    "difficulty": "中等",
    "tags": [
     "2011真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2011-33",
    "paperQuestionNumber": 33,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "网络层服务",
    "type": "choice",
    "question": "TCP/IP参考模型的网络层提供的是",
    "options": [
     "A. 无连接不可靠的数据报服务",
     "B. 无连接可靠的数据报服务",
     "C. 有连接不可靠的虚电路服务",
     "D. 有连接可靠的虚电路服务"
    ],
    "correctAnswer": "A",
    "explanation": "TCP/IP 网络层的 IP 协议提供无连接、尽最大努力交付的数据报服务，不保证可靠，选 A。",
    "keyPoints": [
     "IP服务特点"
    ],
    "difficulty": "简单",
    "tags": [
     "2011真题",
     "408",
     "计算机网络"
    ]
   },
   {
    "id": "408-2011-34",
    "paperQuestionNumber": 34,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "调制与波特率",
    "type": "choice",
    "question": "若某通信链路的数据传输速率为2400bps，采用4相位调制，则该链路的波特率是",
    "options": [
     "A. 600波特",
     "B. 1200波特",
     "C. 4800波特",
     "D. 9600波特"
    ],
    "correctAnswer": "B",
    "explanation": "4 相位调制每个码元有 4 种状态，携带 $\\log_2 4=2$ 位。波特率 = 比特率 / 2 = 2400/2 = 1200 波特，选 B。",
    "keyPoints": [
     "比特率与波特率"
    ],
    "difficulty": "简单",
    "tags": [
     "2011真题",
     "408",
     "计算机网络"
    ]
   },
   {
    "id": "408-2011-35",
    "paperQuestionNumber": 35,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "选择重传协议",
    "type": "choice",
    "question": "数据链路层采用选择重传协议（SR）传输数据，发送方已发送了0～3号数据帧，现已收到1号帧的确认，而0、2号帧依次超时，则此时需要重传的帧数是",
    "options": [
     "A. 1",
     "B. 2",
     "C. 3",
     "D. 4"
    ],
    "correctAnswer": "B",
    "explanation": "选择重传协议只重传出错或超时的帧。1 号帧已确认，3 号帧尚未超时，只有超时的 0 号和 2 号帧需要重传，共 2 帧，选 B。",
    "keyPoints": [
     "SR",
     "超时重传"
    ],
    "difficulty": "简单",
    "tags": [
     "2011真题",
     "408",
     "计算机网络"
    ]
   },
   {
    "id": "408-2011-36",
    "paperQuestionNumber": 36,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "介质访问控制",
    "type": "choice",
    "question": "下列选项中，对正确接收到的数据帧进行确认的 MAC协议是",
    "options": [
     "A. CSMA",
     "B. CDMA",
     "C. CSMA/CD",
     "D. CSMA/CA"
    ],
    "correctAnswer": "D",
    "explanation": "无线局域网中的 CSMA/CA 无法检测冲突，接收方正确收到数据帧后要回送 ACK，发送方据此判断发送成功；CSMA、CSMA/CD 不确认，CDMA 是码分复用。选 D。",
    "keyPoints": [
     "CSMA/CA",
     "确认机制"
    ],
    "difficulty": "简单",
    "tags": [
     "2011真题",
     "408",
     "计算机网络"
    ]
   },
   {
    "id": "408-2011-37",
    "paperQuestionNumber": 37,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "路由聚合",
    "type": "choice",
    "question": "某网络拓扑如下图所示，路由器R1只有到达子网192.168.1.0/24的路由。为使R1可以将IP分组正确地路由到图中所有子网，则在R1中需要增加的一条路由（目的网络，子网掩码，下一跳）是\n\n【图】路由器 R1 的一个接口 192.168.1.1 连接子网 192.168.1.0/24；路由器 R2 的接口 192.168.1.2 也连在该子网上。R2 另有两个接口：192.168.2.1 连接子网 192.168.2.0/25，192.168.2.130 连接子网 192.168.2.128/25。",
    "options": [
     "A. 192.168.2.0，255.255.255.128，192.168.1.1",
     "B. 192.168.2.0，255.255.255.0，192.168.1.1",
     "C. 192.168.2.0，255.255.255.128，192.168.1.2",
     "D. 192.168.2.0，255.255.255.0，192.168.1.2"
    ],
    "correctAnswer": "D",
    "explanation": "R1 需要到达 192.168.2.0/25 和 192.168.2.128/25 两个子网，二者可聚合为 192.168.2.0/24（掩码 255.255.255.0）。下一跳应为与 R1 同在 192.168.1.0/24 上的 R2 接口 192.168.1.2，选 D。",
    "keyPoints": [
     "路由表",
     "下一跳",
     "超网"
    ],
    "difficulty": "中等",
    "tags": [
     "2011真题",
     "408",
     "计算机网络"
    ],
    "hasFigure": true
   },
   {
    "id": "408-2011-38",
    "paperQuestionNumber": 38,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "IP地址",
    "type": "choice",
    "question": "在子网192.168.4.0/30中，能接收目的地址为192.168.4.3的IP分组的最大主机数是",
    "options": [
     "A. 0",
     "B. 1",
     "C. 2",
     "D. 4"
    ],
    "correctAnswer": "C",
    "explanation": "192.168.4.0/30 共 4 个地址：.0 为网络地址，.3 为广播地址，.1 和 .2 可分配给主机。目的地址 .3 为广播地址，子网内所有主机都能接收，最多 2 台，选 C。",
    "keyPoints": [
     "/30子网",
     "广播地址"
    ],
    "difficulty": "简单",
    "tags": [
     "2011真题",
     "408",
     "计算机网络"
    ]
   },
   {
    "id": "408-2011-39",
    "paperQuestionNumber": 39,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "TCP连接建立",
    "type": "choice",
    "question": "主机甲向主机乙发送一个（$\\text{SYN} = 1$，$\\text{seq} = 11220$）的TCP段，期望与主机乙建立TCP连接，若主机乙接受该连接请求，则主机乙向主机甲发送的正确的TCP段可能是",
    "options": [
     "A. （$\\text{SYN} = 0$，$\\text{ACK} = 0$，$\\text{seq} = 11221$，$\\text{ack} = 11221$）",
     "B. （$\\text{SYN} = 1$，$\\text{ACK} = 1$，$\\text{seq} = 11220$，$\\text{ack} = 11220$）",
     "C. （$\\text{SYN} = 1$，$\\text{ACK} = 1$，$\\text{seq} = 11221$，$\\text{ack} = 11221$）",
     "D. （$\\text{SYN} = 0$，$\\text{ACK} = 0$，$\\text{seq} = 11220$，$\\text{ack} = 11220$）"
    ],
    "correctAnswer": "C",
    "explanation": "第二次握手报文中 SYN=1、ACK=1，确认号 ack = 对方序号 + 1 = 11221，乙自己的初始序号 seq 可任意选择。只有 C 满足 SYN=1、ACK=1、ack=11221，选 C。",
    "keyPoints": [
     "三次握手"
    ],
    "difficulty": "简单",
    "tags": [
     "2011真题",
     "408",
     "计算机网络"
    ]
   },
   {
    "id": "408-2011-40",
    "paperQuestionNumber": 40,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "TCP可靠传输",
    "type": "choice",
    "question": "主机甲与主机乙之间已建立一个TCP连接，主机甲向主机乙发送了3个连续的TCP段，分别包含300字节、400字节和500字节的有效载荷，第3个段的序号为900。若主机乙仅正确接收到第1和第3个段，则主机乙发送给主机甲的确认序号是",
    "options": [
     "A. 300",
     "B. 500",
     "C. 1200",
     "D. 1400"
    ],
    "correctAnswer": "B",
    "explanation": "第 3 段序号 900，前两段共 700 字节，故第 1 段序号为 200（200～499），第 2 段为 500～899。乙收到第 1、3 段但缺第 2 段，TCP 累计确认只能确认到 499，确认号为期望收到的下一字节 500，选 B。",
    "keyPoints": [
     "累计确认",
     "确认号"
    ],
    "difficulty": "简单",
    "tags": [
     "2011真题",
     "408",
     "计算机网络"
    ]
   },
   {
    "id": "408-2011-41",
    "paperQuestionNumber": 41,
    "score": 8,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "图的存储与关键路径",
    "type": "analysis",
    "question": "（8分）已知有6个顶点（顶点编号为0～5）的有向带权图 G，其邻接矩阵A为上三角矩阵，按行为主序（行优先）保存在如下的一维数组中。\n\n| 下标 | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 |\n|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|\n| 值 | 4 | 6 | ∞ | ∞ | ∞ | 5 | ∞ | ∞ | ∞ | 4 | 3 | ∞ | ∞ | 3 | 3 |\n\n要求：\n\n（1）写出图 G的邻接矩阵 A。\n\n（2）画出有向带权图 G。\n\n（3）求图 G的关键路径，并计算该关键路径的长度。",
    "correctAnswer": "（1）邻接矩阵 $A=\\begin{bmatrix}0&4&6&\\infty&\\infty&\\infty\\\\\\infty&0&5&\\infty&\\infty&\\infty\\\\\\infty&\\infty&0&4&3&\\infty\\\\\\infty&\\infty&\\infty&0&\\infty&3\\\\\\infty&\\infty&\\infty&\\infty&0&3\\\\\\infty&\\infty&\\infty&\\infty&\\infty&0\\end{bmatrix}$。（2）有向边：<0,1>4、<0,2>6、<1,2>5、<2,3>4、<2,4>3、<3,5>3、<4,5>3。（3）关键路径 0→1→2→3→5，长度 16。",
    "explanation": "一维数组按行依次保存上三角（不含主对角线）元素：第 0 行 5 个、第 1 行 4 个、第 2 行 3 个、第 3 行 2 个、第 4 行 1 个，共 15 个。还原出各条有向边后，把图看作 AOE 网，求最早/最迟发生时间即可找到关键路径。",
    "steps": [
     "按行拆分数组：行0 (0,1)~(0,5)=4,6,∞,∞,∞；行1 (1,2)~(1,5)=5,∞,∞,∞；行2 (2,3)~(2,5)=4,3,∞；行3 (3,4),(3,5)=∞,3；行4 (4,5)=3。对角线为 0，下三角全为 ∞，得到邻接矩阵 A。",
     "画图：6 个顶点 0～5，7 条有向边 0→1(4)、0→2(6)、1→2(5)、2→3(4)、2→4(3)、3→5(3)、4→5(3)。",
     "事件最早发生时间：ve(0)=0，ve(1)=4，ve(2)=max(6, 4+5)=9，ve(3)=13，ve(4)=12，ve(5)=max(13+3, 12+3)=16。",
     "事件最迟发生时间（从 vl(5)=16 倒推）：vl(3)=13，vl(4)=13，vl(2)=min(13-4, 13-3)=9，vl(1)=4，vl(0)=min(4-4, 9-6)=0。",
     "活动 e=l 的为关键活动：<0,1>、<1,2>、<2,3>、<3,5>，关键路径 0→1→2→3→5，长度 4+5+4+3=16。"
    ],
    "keyPoints": [
     "上三角矩阵压缩存储",
     "AOE网",
     "关键路径"
    ],
    "difficulty": "中等",
    "tags": [
     "2011真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2011-42",
    "paperQuestionNumber": 42,
    "score": 15,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "线性表（顺序表）",
    "type": "analysis",
    "question": "（15分）一个长度为$L (L \\ge 1)$的升序序列S，处在第$\\lceil L/2 \\rceil$个位置的数称为S的中位数。例如，若序列$S_1 = (11, 13, 15, 17, 19)$，则S1的中位数是15。两个序列的中位数是含它们所有元素的升序序列的中位数。例如，若$S_2 = (2, 4, 6, 8, 20)$，则S1和S2的中位数是11。现有两个等长升序序列A和B，试设计一个在时间和空间两方面都尽可能高效的算法，找出两个序列A和B的中位数。要求：\n\n（1）给出算法的基本设计思想。\n\n（2）根据设计思想，采用C或C++或Java语言描述算法，关键之处给出注释。\n\n（3）说明你所设计算法的时间复杂度和空间复杂度。",
    "correctAnswer": "分别取 A、B 当前区间的中位数 a、b：相等则即为所求；若 a<b，舍去 A 中较小的一半和 B 中较大的一半（两边舍去个数相等），反之亦然；直到两区间都只剩一个元素，较小者即为中位数。时间 $O(\\log_2 n)$，空间 $O(1)$。",
    "explanation": "两个等长升序序列合并后的中位数位置为第 n 个。若 A 的中位数 a 小于 B 的中位数 b，则 A 中 a 之前的元素和 B 中 b 之后的元素都不可能是所求的中位数，可同时舍去同样多个元素而不改变中位数。每轮规模减半，因此是对数时间；也可以用二路归并数到第 n 个元素，时间 O(n)，但不是最优。",
    "steps": [
     "基本思想：设 A[s1..e1]、B[s2..e2] 长度相同，取 m1=(s1+e1)/2、m2=(s2+e2)/2。若 A[m1]==B[m2]，直接返回。若 A[m1]<B[m2]，舍去 A 的前半与 B 的后半；否则舍去 A 的后半与 B 的前半。注意区间元素个数为奇数时保留中点，为偶数时较小一侧连中点一起舍去，保证两边舍去个数相等。",
     "代码：\n```c\nint M_Search(int A[], int B[], int n) {\n    int s1 = 0, e1 = n - 1, s2 = 0, e2 = n - 1, m1, m2;\n    while (s1 != e1 || s2 != e2) {\n        m1 = (s1 + e1) / 2;\n        m2 = (s2 + e2) / 2;\n        if (A[m1] == B[m2])\n            return A[m1];               /* 两中位数相等即为所求 */\n        int odd = ((e1 - s1 + 1) % 2 == 1);  /* 当前区间元素个数是否为奇数 */\n        if (A[m1] < B[m2]) {\n            s1 = odd ? m1 : m1 + 1;     /* 舍弃 A 的较小一半 */\n            e2 = m2;                    /* 舍弃 B 的较大一半 */\n        } else {\n            e1 = m1;                    /* 舍弃 A 的较大一半 */\n            s2 = odd ? m2 : m2 + 1;     /* 舍弃 B 的较小一半 */\n        }\n    }\n    return A[s1] < B[s2] ? A[s1] : B[s2];  /* 各剩一个元素，取较小者 */\n}\n```",
     "验证示例：A=(11,13,15,17,19)，B=(2,4,6,8,20)。第 1 轮 15>6，A 留 (11,13,15)，B 留 (6,8,20)；第 2 轮 13>8，A 留 (11,13)，B 留 (8,20)；第 3 轮区间长度为偶数，11>8，A 留 (11)，B 舍去 8 留 (20)；最后取 min(11,20)=11，与题目给出的结果一致。",
     "复杂度：每轮两个区间长度都减半，时间复杂度 $O(\\log_2 n)$；只用了若干个下标变量，空间复杂度 $O(1)$。"
    ],
    "keyPoints": [
     "二分思想",
     "两个有序序列的中位数",
     "O(log n)"
    ],
    "difficulty": "困难",
    "tags": [
     "2011真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2011-43",
    "paperQuestionNumber": 43,
    "score": 11,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "整数的表示与运算",
    "type": "analysis",
    "question": "（11分）假定在一个8位字长的计算机中运行如下类C程序段：\n\n```c\nunsigned int x = 134;\nunsigned int y = 246;\nint m = x;\nint n = y;\nunsigned int z1 = x - y;\nunsigned int z2 = x + y;\nint k1 = m - n;\nint k2 = m + n;\n```\n\n若编译器编译时将8个8位寄存器R1～R8分别分配给变量x、y、m、n、z1、z2、k1和k2。请回答下列问题。（提示：带符号整数用补码表示）\n\n（1）执行上述程序段后，寄存器R1、R5和R6的内容分别是什么？（用十六进制表示）\n\n（2）执行上述程序段后，变量 m和k1的值分别是多少？（用十进制表示）\n\n（3）上述程序段涉及带符号整数加/减、无符号整数加/减运算，这四种运算能否利用同一个加法器及辅助电路实现？简述理由。\n\n（4）计算机内部如何判断带符号整数加/减运算的结果是否发生溢出？上述程序段中，哪些带符号整数运算语句的执行结果会发生溢出？",
    "correctAnswer": "（1）R1=86H，R5=90H，R6=7CH。（2）m=-122，k1=-112。（3）能，n 位加法器做模 $2^n$ 加法，无符号和补码加减都可化为“加数 + 被减数的补数”在同一加法器中完成。（4）两加数符号相同而和的符号不同（或最高位进位与次高位进位不同）即溢出；只有 k2=m+n 溢出。",
    "explanation": "8 位机器中，同一机器数作为无符号数与补码解释，值不同但位模式相同。减法通过“加上减数的补码（按位取反加 1）”完成，所以无符号与带符号运算共用加法器，只是标志位的解释不同。",
    "steps": [
     "x=134=1000 0110B=86H，故 R1=86H；y=246=1111 0110B=F6H。",
     "z1=x-y：86H + (F6H 的补数 0AH) = 90H（无进位），R5=90H；z2=x+y：86H+F6H=(1)7CH，丢掉进位，R6=7CH。",
     "m 的机器数同 x 为 86H，按补码解释：$-(0111\\,1010B)=-122$；k1 的机器数同 z1 为 90H，按补码解释为 $-(0111\\,0000B)=-112$。（n=F6H 解释为 -10，-122-(-10)=-112 正确。）",
     "（3）无符号数 a±b 就是模 $2^n$ 加法；补码满足 $[a\\pm b]_补=[a]_补+[\\pm b]_补 \\pmod{2^n}$，所以都可以用同一个 n 位加法器，加上求补（取反加 1）的电路实现。",
     "（4）溢出判断：参与加法的两数符号相同而结果符号与之不同则溢出，等价于最高位进位与次高位进位异或为 1。k1=m-n 即 86H+0AH，两数符号不同，不溢出；k2=m+n 即 86H+F6H=(1)7CH，两负数相加得正数，溢出（-122+(-10)=-132 超出 -128）。"
    ],
    "keyPoints": [
     "无符号数与补码",
     "加法器",
     "溢出判断"
    ],
    "difficulty": "中等",
    "tags": [
     "2011真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2011-44",
    "paperQuestionNumber": 44,
    "score": 12,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "虚拟存储器与Cache",
    "type": "analysis",
    "question": "（12分）某计算机存储器按字节编址，虚拟（逻辑）地址空间大小为16MB，主存（物理）地址空间大小为1MB，页面大小为4KB；Cache采用直接映射方式，共8行；主存与Cache之间交换的块大小为32B。系统运行到某一时刻时，页表的部分内容和Cache的部分内容分别如题44-a图、题44-b图所示，图中页框号及标记字段的内容为十六进制形式。\n\n题44-a图　页表的部分内容：\n\n| 虚页号 | 有效位 | 页框号 | … |\n|---|---|---|---|\n| 0 | 1 | 06 | … |\n| 1 | 1 | 04 | … |\n| 2 | 1 | 15 | … |\n| 3 | 1 | 02 | … |\n| 4 | 0 | − | … |\n| 5 | 1 | 2B | … |\n| 6 | 0 | − | … |\n| 7 | 1 | 32 | … |\n\n题44-b图　Cache 的部分内容：\n\n| 行号 | 有效位 | 标记 | … |\n|---|---|---|---|\n| 0 | 1 | 020 | … |\n| 1 | 0 | − | … |\n| 2 | 1 | 01D | … |\n| 3 | 1 | 105 | … |\n| 4 | 1 | 064 | … |\n| 5 | 1 | 14D | … |\n| 6 | 0 | − | … |\n| 7 | 1 | 27A | … |\n\n请回答下列问题。\n\n（1）虚拟地址共有几位，哪几位表示虚页号？物理地址共有几位，哪几位表示页框号（物理页号）？\n\n（2）使用物理地址访问Cache时，物理地址应划分成哪几个字段？要求说明每个字段的位数及在物理地址中的位置。\n\n（3）虚拟地址001C60H所在的页面是否在主存中？若在主存中，则该虚拟地址对应的物理地址是什么？访问该地址时是否Cache命中？要求说明理由。\n\n（4）假定为该机配置一个4路组相联的TLB，该TLB共可存放8个页表项，若其当前内容（十六进制）如题44-c图所示，则此时虚拟地址024BACH所在的页面是否在主存中？要求说明理由。\n\n题44-c图　TLB 的部分内容（4 路组相联，每路依次为 有效位/标记/页框号）：\n\n| 组号 | 有效位 | 标记 | 页框号 | 有效位 | 标记 | 页框号 | 有效位 | 标记 | 页框号 | 有效位 | 标记 | 页框号 |\n|---|---|---|---|---|---|---|---|---|---|---|---|---|\n| 0 | 0 | - | - | 1 | 001 | 15 | 0 | - | - | 1 | 012 | 1F |\n| 1 | 1 | 013 | 2D | 0 | - | - | 1 | 008 | 7E | 0 | - | - |",
    "correctAnswer": "（1）虚拟地址 24 位，高 12 位为虚页号；物理地址 20 位，高 8 位为页框号。（2）物理地址：高 12 位标记、中间 3 位行号、低 5 位块内地址。（3）在主存中，物理地址 04C60H，映射到 Cache 第 3 行，标记 105H≠04CH，不命中。（4）在主存中：虚页号 024H 的 TLB 组号为 0、标记为 012H，组 0 中有有效位为 1、标记 012H 的项，TLB 命中。",
    "explanation": "页大小 4KB 决定页内偏移 12 位；虚拟、物理地址位数分别由 16MB、1MB 决定。Cache 块 32B 对应 5 位块内地址，8 行对应 3 位行号，其余为标记。TLB 4 路组相联共 8 项即 2 组，虚页号最低 1 位为组号，其余 11 位为标记。",
    "steps": [
     "（1）$16MB=2^{24}$，虚拟地址 24 位；页内偏移 12 位，虚页号为高 12 位（第 23～12 位）。$1MB=2^{20}$，物理地址 20 位，页框号为高 8 位（第 19～12 位）。",
     "（2）块大小 32B → 块内地址 5 位（第 4～0 位）；8 行 → 行号 3 位（第 7～5 位）；标记 20-3-5=12 位（第 19～8 位）。",
     "（3）001C60H：虚页号 001H，页内偏移 C60H。页表第 1 项有效位为 1，页框号 04H，在主存中，物理地址 = 04H 拼 C60H = 04C60H。",
     "04C60H = 0000 0100 1100 0110 0000B：块内地址 00000，行号 011B=3，标记 0000 0100 1100B=04CH。Cache 第 3 行有效位 1 但标记为 105H，不相等，Cache 不命中。",
     "（4）024BACH：虚页号为高 12 位 024H=0000 0010 0100B。TLB 共 8/4=2 组，组号取虚页号最低位 0，标记为高 11 位 000 0001 0010B=012H。第 0 组中有一项有效位为 1、标记 012H（页框号 1FH），TLB 命中，说明该页在主存中。"
    ],
    "keyPoints": [
     "页表",
     "直接映射Cache",
     "组相联TLB",
     "地址划分"
    ],
    "difficulty": "中等",
    "tags": [
     "2011真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2011-45",
    "paperQuestionNumber": 45,
    "score": 8,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "进程同步与互斥",
    "type": "analysis",
    "question": "（8分）某银行提供1个服务窗口和10个供顾客等待的座位。顾客到达银行时，若有空座位，则到取号机上领取一个号，等待叫号。取号机每次仅允许一位顾客使用。当营业员空闲时，通过叫号选取一位顾客，并为其服务。顾客和营业员的活动过程描述如下：\n\n```text\ncobegin\n{\n    process 顾客 i\n    {\n        从取号机获得一个号码；\n        等待叫号；\n        获得服务；\n    }\n    process 营业员\n    {\n        while (TRUE) {\n            叫号；\n            为顾客服务；\n        }\n    }\n}\ncoend\n```\n\n请添加必要的信号量和 P、V（或wait（）、signal（））操作，实现上述过程中的互斥与同步。要求写出完整的过程，说明信号量的含义并赋初值。",
    "correctAnswer": "设 mutex=1（取号机互斥）、empty=10（空座位数）、full=0（等待服务的顾客数）、service=0（营业员叫号）。顾客：P(empty)→P(mutex)→取号→V(mutex)→V(full)→P(service)→获得服务；营业员：循环 P(full)→V(empty)→V(service)（叫号）→为顾客服务。",
    "explanation": "取号机一次只能一人使用，是互斥问题；座位是有限资源，顾客与营业员之间有“有顾客才服务、叫号后顾客才接受服务”的同步关系，类似有界缓冲区的生产者-消费者问题。营业员叫号时顾客离开座位，所以在叫号处释放空座位。",
    "steps": [
     "信号量定义：semaphore mutex = 1（互斥使用取号机）；empty = 10（空座位数）；full = 0（已就座等待叫号的顾客数）；service = 0（营业员叫号通知）。",
     "代码：\n```text\ncobegin\n{\n    process 顾客 i\n    {\n        P(empty);          // 等待空座位\n        P(mutex);          // 互斥使用取号机\n        从取号机获得一个号码;\n        V(mutex);\n        V(full);           // 通知营业员有顾客在等待\n        P(service);        // 等待叫号\n        获得服务;\n    }\n    process 营业员\n    {\n        while (TRUE) {\n            P(full);       // 没有顾客则休息等待\n            V(empty);      // 被叫到的顾客离开座位\n            V(service);    // 叫号\n            为顾客服务;\n        }\n    }\n}\ncoend\n```",
     "说明：若座位已满，顾客阻塞在 P(empty)（也可按题意理解为离开）；营业员在没有顾客时阻塞在 P(full)，不会空转。"
    ],
    "keyPoints": [
     "信号量",
     "PV操作",
     "生产者-消费者变形"
    ],
    "difficulty": "中等",
    "tags": [
     "2011真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2011-46",
    "paperQuestionNumber": 46,
    "score": 7,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "文件的物理结构与目录",
    "type": "analysis",
    "question": "（7分）某文件系统为一级目录结构，文件的数据一次性写入磁盘，已写入的文件不可修改，但可多次创建新文件。请回答如下问题。\n\n（1）在连续、链式、索引三种文件的数据块组织方式中，哪种更合适？要求说明理由。为定位文件数据块，需在FCB中设计哪些相关描述字段？\n\n（2）为快速找到文件，对于FCB，是集中存储好，还是与对应的文件数据块连续存储好？要求说明理由。",
    "correctAnswer": "（1）连续分配最合适：文件一次写入、不再修改，不会出现增长问题，连续存放寻道少、支持随机访问；FCB 中需记录〈起始块号，块数〉（或〈起始块号，结束块号〉）。（2）FCB 应集中存储：查找文件只需读取集中存放 FCB 的少数磁盘块，减少磁头移动和 I/O 次数，提高检索速度。",
    "explanation": "连续分配的主要缺点是文件难以扩展和容易产生外部碎片，但本题文件一次写成且不可修改，缺点基本不存在，而顺序/随机访问效率高、无需额外指针或索引块的优点更突出。目录检索时只需要比对文件名，把 FCB 集中存放能让一次磁盘读入多个 FCB。",
    "steps": [
     "（1）链式分配只能顺序访问且指针占空间；索引分配需额外索引块。文件一次性写入且不修改，选连续分配：读写时磁头移动少，并可按块号直接计算地址实现随机访问。",
     "FCB 中定位数据所需字段：起始块号与文件占用的块数（或结束块号）。",
     "（2）集中存储：目录检索按文件名查找 FCB，FCB 集中存放在连续磁盘块中时，一次 I/O 可读入多个 FCB，查找过程访问的块少；若与数据块连续存放，FCB 分散在全盘各处，查找要多次移动磁头、多次 I/O。"
    ],
    "keyPoints": [
     "连续分配",
     "FCB",
     "目录检索"
    ],
    "difficulty": "中等",
    "tags": [
     "2011真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2011-47",
    "paperQuestionNumber": 47,
    "score": 9,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "以太网帧与IP分组分析",
    "type": "analysis",
    "question": "（9分）某主机的MAC地址为00-15-C5-C1-5E-28，IP地址为10.2.128.100（私有地址）。题47-a图是网络拓扑，题47-b图是该主机进行Web请求的1个以太网数据帧前80个字节的十六进制及ASCII码内容。\n\n请参考图中的数据回答以下问题。\n\n【图】题47-a图　网络拓扑：主机（IP 10.2.128.100）连到路由器 R 的内网接口（10.2.128.1）；R 的外网接口（101.12.123.15）连接 Internet，该外网链路标注 MTU = 1500 B。\n\n题47-b图　以太网数据帧（前80字节，十六进制及对应 ASCII）：\n\n```text\n0000  00 21 27 21 51 ee 00 15 c5 c1 5e 28 08 00 45 00   .!'!Q.....^(..E.\n0010  01 ef 11 3b 40 00 80 06 ba 9d 0a 02 80 64 40 aa   ...;@........d@.\n0020  62 20 04 ff 00 50 e0 e2 00 fa 7b f9 f8 05 50 18   b ...P....{...P.\n0030  fa f0 1a c4 00 00 47 45 54 20 2f 72 66 63 2e 68   ......GET /rfc.h\n0040  74 6d 6c 20 48 54 54 50 2f 31 2e 31 0d 0a 41 63   tml HTTP/1.1..Ac\n```\n\n（1）Web服务器的IP地址是什么？该主机的默认网关的MAC地址是什么？\n\n（2）该主机在构造题47-b图的数据帧时，使用什么协议确定目的MAC地址？封装该协议请求报文的以太网帧的目的MAC地址是什么？\n\n（3）假设HTTP/1.1协议以持续的非流水线方式工作，一次请求-响应时间为RTT，rfc.html页面引用了5个JPEG小图像，则从发出题47-b图中的Web请求开始到浏览器收到全部内容为止，需要多少个RTT？\n\n（4）该帧所封装的IP分组经过路由器R转发时，需修改IP分组头中的哪些字段？注：以太网数据帧结构和IP分组头结构分别如题47-c图、题47-d图所示。\n\n题47-c图　以太网帧结构：\n\n| 目的MAC地址 | 源MAC地址 | 类型 | 数据 | CRC |\n|---|---|---|---|---|\n| 6 B | 6 B | 2 B | 46～1500 B | 4 B |\n\n题47-d图　IP分组头结构（每行 32 比特）：\n\n| 比特 0～3 | 4～7 | 8～15 | 16～31 |\n|---|---|---|---|\n| 版本 | 头部长度 | 服务类型 | 总长度 |\n| 标识（0～15） | | 标志（16～18） | 片偏移（19～31） |\n| 生存时间 TTL（0～7） | 协议（8～15） | 头部校验和（16～31） | |\n| 源IP地址（32位） | | | |\n| 目的IP地址（32位） | | | |",
    "correctAnswer": "（1）Web 服务器 IP 为 64.170.98.32；默认网关 MAC 为 00-21-27-21-51-ee。（2）用 ARP 确定目的 MAC；ARP 请求帧的目的 MAC 为广播地址 ff-ff-ff-ff-ff-ff。（3）共 6 个 RTT。（4）需修改源 IP 地址（NAT 把私有地址换为 101.12.123.15）、生存时间 TTL、头部校验和。",
    "explanation": "以太网帧前 6 字节为目的 MAC、接着 6 字节源 MAC、2 字节类型（0800H 表示 IP），从第 15 字节起是 IP 分组，其中第 13～16、17～20 字节分别为源、目的 IP。主机发往外网的帧，其目的 MAC 是默认网关的 MAC。HTTP/1.1 持续非流水线方式下，每个对象占用一个 RTT。",
    "steps": [
     "（1）IP 分组从帧偏移 0x0E 开始，目的 IP 位于 IP 头第 17～20 字节，即帧偏移 0x1E～0x21：40 aa 62 20，转换为 64.170.98.32。帧的前 6 字节 00-21-27-21-51-ee 是目的 MAC，即默认网关的 MAC（源 MAC 00-15-c5-c1-5e-28 是本机）。",
     "（2）主机知道网关 IP，用 ARP 协议解析其 MAC；ARP 请求以广播发送，目的 MAC 为 ff-ff-ff-ff-ff-ff。",
     "（3）连接已建立且为持续非流水线方式：请求 rfc.html 用 1 个 RTT，收到后再逐个请求 5 个图像，每个 1 个 RTT，共 1+5=6 个 RTT。",
     "（4）源地址 10.2.128.100 是私有地址，R 需做 NAT，把源 IP 改为 101.12.123.15；每经一个路由器 TTL 减 1；头部变化后需重新计算头部校验和。（该分组总长度 01efH=495B < MTU，无需分片，总长度/标志/片偏移不变。）"
    ],
    "keyPoints": [
     "以太网帧格式",
     "ARP",
     "HTTP持续连接",
     "NAT"
    ],
    "difficulty": "中等",
    "tags": [
     "2011真题",
     "408",
     "计算机网络"
    ],
    "hasFigure": true
   }
  ]
 },
 {
  "id": "paper-408-2010",
  "year": 2010,
  "domain": "cs_408",
  "category": "408",
  "paperType": "real",
  "badgeLabel": "2010 全国统考",
  "title": "2010 年全国硕士研究生招生考试 · 408 计算机学科专业基础真题",
  "subtitle": "全国统考 · 代码 408 · 满分 150 分 · 180 分钟",
  "totalScore": 150,
  "durationMinutes": 180,
  "description": "2010 年408全国统考真题整卷，共 47 题，含答案与逐题解析。",
  "isRecalled": false,
  "sources": [
   "https://raw.githubusercontent.com/DzmingLi/408-official-resources/master/历年真题+参考解答/2010/2010.typ",
   "https://raw.githubusercontent.com/DzmingLi/408-official-resources/master/历年真题+参考解答/2010/2010-答案.typ",
   "https://raw.githubusercontent.com/neville-studio/408-exam-paper/main/papers-rebuild/2010.pdf",
   "https://raw.githubusercontent.com/neville-studio/408-exam-paper/main/answers/2010-answer.pdf",
   "https://raw.githubusercontent.com/DzmingLi/408-official-resources/master/历年真题+参考解答/真题订正.org"
  ],
  "questions": [
   {
    "id": "408-2010-01",
    "paperQuestionNumber": 1,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "栈",
    "type": "choice",
    "question": "若元素a，b，c，d，e，f依次进栈，允许进栈、退栈操作交替进行，但不允许连续三次进行退栈操作，则不可能得到的出栈序列是",
    "options": [
     "A. d，c，e，b，f，a",
     "B. c，b，d，a，e，f",
     "C. b，c，a，e，f，d",
     "D. a，f，e，d，c，b"
    ],
    "correctAnswer": "D",
    "explanation": "逐项模拟：A 为 a,b,c,d 进、d,c 出，e 进出，b 出，f 进出，a 出，连续出栈不超过两次；B、C 同理可行。D 要先输出 a，再输出 f,e,d,c,b，必须先让 b～f 全部进栈后连续出栈 5 次，违反限制。选 D。",
    "keyPoints": [
     "出栈序列",
     "连续出栈限制"
    ],
    "difficulty": "中等",
    "tags": [
     "2010真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2010-02",
    "paperQuestionNumber": 2,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "队列（双端队列）",
    "type": "choice",
    "question": "某队列允许在其两端进行入队操作，但仅允许在一端进行出队操作。若元素a，b，c，d， e依次入此队列后再进行出队操作，则不可能得到的出队序列是",
    "options": [
     "A. b，a，c，d，e",
     "B. d，b，a，c，e",
     "C. d，b，c，a，e",
     "D. e，c，b，a，d"
    ],
    "correctAnswer": "C",
    "explanation": "两端可进、一端出，出队顺序就是队列中从出口端起的排列顺序。设出口在左端：A 可由 a 入、b 左入，c、d、e 右入得到；B 可由 a 入、b 左入、c 右入、d 左入、e 右入得到；D 可由 a 入、b 左入、c 左入、d 右入、e 左入得到。C 要求 d,b,c,a 依次在出口端，b、c 都在 a 同侧且 b 在 c 外侧，与 b 先于 c 入队矛盾。选 C。",
    "keyPoints": [
     "输出受限的双端队列"
    ],
    "difficulty": "中等",
    "tags": [
     "2010真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2010-03",
    "paperQuestionNumber": 3,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "线索二叉树",
    "type": "choice",
    "question": "下列线索二叉树中（用虚线表示线索），符合后序线索树定义的是",
    "options": [
     "A. 【图】二叉树：a 为根，左孩子 b、右孩子 c；b 只有右孩子 d。线索（虚线）：b 的左线索指向 a；c 的左线索指向 b、右线索指向 d；d 的左线索指向 c、右线索为 NULL",
     "B. 【图】同一棵二叉树（a 为根，左孩子 b、右孩子 c；b 只有右孩子 d）。线索：b 的左线索为 NULL；d 的左线索指向 b、右线索指向 a；c 的左线索指向 a、右线索为 NULL",
     "C. 【图】同一棵二叉树。线索：b 的左线索指向 a；d 的左线索指向 b、右线索指向 c；c 的左线索指向 d、右线索为 NULL",
     "D. 【图】同一棵二叉树。线索：b 的左线索指向 d；d 的左线索为 NULL、右线索指向 b；c 的左线索指向 b、右线索指向 a"
    ],
    "correctAnswer": "D",
    "explanation": "该树后序序列为 d,b,c,a。后序线索树中：d 无左孩子，左线索指向前驱（无，为 NULL），右线索指向后继 b；b 无左孩子，左线索指向前驱 d；c 是叶结点，左线索指向前驱 b，右线索指向后继 a。只有 D 完全符合，选 D。",
    "keyPoints": [
     "后序线索化",
     "前驱与后继"
    ],
    "difficulty": "中等",
    "tags": [
     "2010真题",
     "408",
     "数据结构"
    ],
    "hasFigure": true
   },
   {
    "id": "408-2010-04",
    "paperQuestionNumber": 4,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "平衡二叉树",
    "type": "choice",
    "question": "在下图所示的平衡二叉树中，插入关键字48后得到一棵新平衡二叉树。在新平衡二叉树中，关键字37所在结点的左、右子结点中保存的关键字分别是\n\n【图】平衡二叉树：根 24，左孩子 13，右孩子 53；53 的左孩子 37、右孩子 90。",
    "options": [
     "A. 13、48",
     "B. 24、48",
     "C. 24、53",
     "D. 24、90"
    ],
    "correctAnswer": "C",
    "explanation": "48 插在 37 的右孩子位置，此时根 24 的左子树高 1、右子树高 3，失衡，且插入在右孩子 53 的左子树中，属 RL 型。先对 53 右旋再对 24 左旋，37 成为新根，左孩子 24（带 13），右孩子 53（带 48、90）。37 的左右子结点为 24、53，选 C。",
    "keyPoints": [
     "AVL插入",
     "RL旋转"
    ],
    "difficulty": "中等",
    "tags": [
     "2010真题",
     "408",
     "数据结构"
    ],
    "hasFigure": true
   },
   {
    "id": "408-2010-05",
    "paperQuestionNumber": 5,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "树的性质",
    "type": "choice",
    "question": "在一棵度为4的树T中，若有20个度为4的结点，10个度为3的结点，1个度为2的结点，10个度为1的结点，则树T的叶结点个数是",
    "options": [
     "A. 41",
     "B. 82",
     "C. 113",
     "D. 122"
    ],
    "correctAnswer": "B",
    "explanation": "总结点数 = 分支数 + 1。分支数 $=20\\times4+10\\times3+1\\times2+10\\times1=122$，总结点数 123；非叶结点 $20+10+1+10=41$，叶结点 $123-41=82$，选 B。",
    "keyPoints": [
     "结点数与度的关系"
    ],
    "difficulty": "简单",
    "tags": [
     "2010真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2010-06",
    "paperQuestionNumber": 6,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "哈夫曼树",
    "type": "choice",
    "question": "对n（n≥2）个权值均不相同的字符构造哈夫曼树。下列关于该哈夫曼树的叙述中，错误的是",
    "options": [
     "A. 该树一定是一棵完全二叉树",
     "B. 树中一定没有度为1的结点",
     "C. 树中两个权值最小的结点一定是兄弟结点",
     "D. 树中任一非叶结点的权值一定不小于下一层任一结点的权值"
    ],
    "correctAnswer": "A",
    "explanation": "哈夫曼树只有度为 0 和度为 2 的结点，B 正确；两个最小权值的结点最先合并，必为兄弟，C 正确；上层非叶结点权值等于其子树权和，不小于下一层任一结点，D 正确。但哈夫曼树不一定是完全二叉树，A 错误。",
    "keyPoints": [
     "哈夫曼树性质"
    ],
    "difficulty": "简单",
    "tags": [
     "2010真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2010-07",
    "paperQuestionNumber": 7,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "图的基本概念",
    "type": "choice",
    "question": "若无向图 G =（V，E）中含有7个顶点，要保证图G在任何情况下都是连通的，则需要的边数最少是",
    "options": [
     "A. 6",
     "B. 15",
     "C. 16",
     "D. 21"
    ],
    "correctAnswer": "C",
    "explanation": "要“任何情况下都连通”，边数必须多到无法再留出孤立点。6 个顶点的完全图有 $C_6^2=15$ 条边，若 7 个顶点只有 15 条边，可能全部集中在 6 个顶点上而第 7 个顶点孤立；再多 1 条边就必然连到第 7 个顶点。所以至少 16 条，选 C。",
    "keyPoints": [
     "连通性",
     "边数极值"
    ],
    "difficulty": "中等",
    "tags": [
     "2010真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2010-08",
    "paperQuestionNumber": 8,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "拓扑排序",
    "type": "choice",
    "question": "对下图进行拓扑排序，可以得到不同拓扑序列的个数是\n\n【图】有向图，顶点 a、b、c、d、e，有向边：a→b、a→c、a→e、b→c、c→d、e→d。",
    "options": [
     "A. 4",
     "B. 3",
     "C. 2",
     "D. 1"
    ],
    "correctAnswer": "B",
    "explanation": "a 必须第一个，d 必须最后（d 的前驱为 c、e）。中间 b 必须在 c 前，e 可以放在 b 前、b 与 c 之间或 c 后，得到 a,b,c,e,d；a,b,e,c,d；a,e,b,c,d 共 3 个，选 B。",
    "keyPoints": [
     "拓扑序列个数"
    ],
    "difficulty": "简单",
    "tags": [
     "2010真题",
     "408",
     "数据结构"
    ],
    "hasFigure": true
   },
   {
    "id": "408-2010-09",
    "paperQuestionNumber": 9,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "折半查找",
    "type": "choice",
    "question": "已知一个长度为16的顺序表L，其元素按关键字有序排列。若采用折半查找法查找一个L中不存在的元素，则关键字的比较次数最多是",
    "options": [
     "A. 4",
     "B. 5",
     "C. 6",
     "D. 7"
    ],
    "correctAnswer": "B",
    "explanation": "折半查找判定树的高度为 $\\lceil\\log_2(n+1)\\rceil=\\lceil\\log_2 17\\rceil=5$。查找失败时比较次数最多等于树高，为 5 次，选 B。",
    "keyPoints": [
     "判定树高度"
    ],
    "difficulty": "简单",
    "tags": [
     "2010真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2010-10",
    "paperQuestionNumber": 10,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "快速排序",
    "type": "choice",
    "question": "采用递归方式对顺序表进行快速排序。下列关于递归次数的叙述中，正确的是",
    "options": [
     "A. 递归次数与初始数据的排列次序无关",
     "B. 每次划分后，先处理较长的分区可以减少递归次数",
     "C. 每次划分后，先处理较短的分区可以减少递归次数",
     "D. 递归次数与每次划分后得到的分区的处理顺序无关"
    ],
    "correctAnswer": "D",
    "explanation": "递归调用的总次数取决于划分过程形成的递归树，而递归树由每次划分的结果决定，与先处理左分区还是右分区无关（处理顺序只影响栈的最大深度）；初始排列不同则划分结果不同，递归次数会变。选 D。",
    "keyPoints": [
     "递归深度",
     "划分"
    ],
    "difficulty": "中等",
    "tags": [
     "2010真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2010-11",
    "paperQuestionNumber": 11,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "排序",
    "type": "choice",
    "question": "对一组数据（2，12，16，88，5，10）进行排序，若前三趟排序结果如下：\n\n第一趟排序结果：2，12，16，5，10，88\n\n第二趟排序结果：2，12，5，10，16，88\n\n第三趟排序结果：2，5，10，12，16，88\n\n则采用的排序方法可能是",
    "options": [
     "A. 起泡排序",
     "B. 希尔排序",
     "C. 归并排序",
     "D. 基数排序"
    ],
    "correctAnswer": "A",
    "explanation": "每一趟都有一个当前最大元素沉到末尾：第一趟 88 到末尾，第二趟 16 就位，第三趟 12 就位，且其余元素只做相邻交换，符合起泡排序。希尔排序第一趟按增量分组不会这样移动；归并排序第一趟应两两有序；基数排序按位分配结果不符。选 A。",
    "keyPoints": [
     "起泡排序特征"
    ],
    "difficulty": "简单",
    "tags": [
     "2010真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2010-12",
    "paperQuestionNumber": 12,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "计算机性能指标",
    "type": "choice",
    "question": "下列选项中，能缩短程序执行时间的措施是\n\nⅠ. 提高CPU时钟频率\n\nⅡ. 优化数据通路结构\n\nⅢ. 对程序进行编译优化",
    "options": [
     "A. 仅Ⅰ和Ⅱ",
     "B. 仅Ⅰ和Ⅲ",
     "C. 仅Ⅱ和Ⅲ",
     "D. Ⅰ、Ⅱ和Ⅲ"
    ],
    "correctAnswer": "D",
    "explanation": "CPU 执行时间 = 指令数 × CPI × 时钟周期。提高时钟频率缩短时钟周期；优化数据通路可降低 CPI 或提高频率；编译优化可减少指令数或 CPI。三项都能缩短程序执行时间，选 D。",
    "keyPoints": [
     "CPU执行时间",
     "CPI",
     "时钟频率"
    ],
    "difficulty": "简单",
    "tags": [
     "2010真题",
     "408",
     "计算机组成原理"
    ],
    "answerNote": "DzmingLi 源稿将题干改写为“能缩短程序的CPU执行时间”，此处恢复原卷表述，答案不变。"
   },
   {
    "id": "408-2010-13",
    "paperQuestionNumber": 13,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "整数运算与溢出",
    "type": "choice",
    "question": "假定有4个整数用8位补码分别表示为r1 = FEH，r2 = F2H，r3 = 90H，r4 = F8H。若将运算结果存放在一个8位寄存器中，则下列运算中会发生溢出的是",
    "options": [
     "A. r1×r2",
     "B. r2×r3",
     "C. r1×r4",
     "D. r2×r4"
    ],
    "correctAnswer": "B",
    "explanation": "r1=FEH=-2，r2=F2H=-14，r3=90H=-112，r4=F8H=-8。8 位补码范围为 $-128\\sim127$。r1×r2=28，r1×r4=16，r2×r4=112 都在范围内；r2×r3=1568 超出范围，溢出，选 B。",
    "keyPoints": [
     "补码",
     "乘法溢出"
    ],
    "difficulty": "中等",
    "tags": [
     "2010真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2010-14",
    "paperQuestionNumber": 14,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "浮点数与类型转换",
    "type": "choice",
    "question": "假定变量 i、f和 d的数据类型分别为 int、float和double（int用补码表示，float和double分别用IEEE754单精度和双精度浮点数格式表示），已知$i = 785$，$f = 1.5678 \\times 10^3$，$d = 1.5 \\times 10^{100}$。若在32位机器中执行下列关系表达式，则结果为“真”的是\n\nⅠ. `i == (int)(float)i`\n\nⅡ. `f == (float)(int)f`\n\nⅢ. `f == (float)(double)f`\n\nⅣ. `(d + f) - d == f`",
    "options": [
     "A. 仅Ⅰ和Ⅱ",
     "B. 仅Ⅰ和Ⅲ",
     "C. 仅Ⅱ和Ⅲ",
     "D. 仅Ⅲ和Ⅳ"
    ],
    "correctAnswer": "B",
    "explanation": "Ⅰ：785 远小于 $2^{24}$，转成 float 不丢精度，再转回 int 不变，为真。Ⅱ：f=1567.8，转 int 截断小数变 1567，为假。Ⅲ：float 转 double 精确无损，再转回 float 不变，为真。Ⅳ：d 比 f 大得多，d+f 对阶后 f 被舍掉，结果减 d 为 0，不等于 f，为假。选 B。",
    "keyPoints": [
     "IEEE754",
     "类型转换精度",
     "大数吃小数"
    ],
    "difficulty": "中等",
    "tags": [
     "2010真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2010-15",
    "paperQuestionNumber": 15,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "存储器扩展",
    "type": "choice",
    "question": "假定用若干个$2 \\text{K} \\times 4$位的芯片组成一个$8 \\text{K} \\times 8$位的存储器，则地址0B1FH所在芯片的最小地址是",
    "options": [
     "A. 0000H",
     "B. 0600H",
     "C. 0700H",
     "D. 0800H"
    ],
    "correctAnswer": "D",
    "explanation": "2 片 $2K\\times4$ 位位扩展成一组 $2K\\times8$，共 4 组，每组地址范围 2K=0800H：0000H～07FFH、0800H～0FFFH 等。0B1FH 落在第二组，其最小地址为 0800H，选 D。",
    "keyPoints": [
     "字位扩展",
     "地址分配"
    ],
    "difficulty": "简单",
    "tags": [
     "2010真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2010-16",
    "paperQuestionNumber": 16,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "半导体存储器",
    "type": "choice",
    "question": "下列有关 RAM 和 ROM的叙述中，正确的是\n\nⅠ. RAM是易失性存储器，ROM是非易失性存储器\n\nⅡ. RAM和ROM都采用随机存取方式进行信息访问\n\nⅢ. RAM和ROM都可用作 Cache\n\nⅣ. RAM和ROM都需要进行刷新",
    "options": [
     "A. 仅Ⅰ和Ⅱ",
     "B. 仅Ⅱ和Ⅲ",
     "C. 仅Ⅰ、Ⅱ和Ⅳ",
     "D. 仅Ⅱ、Ⅲ和Ⅳ"
    ],
    "correctAnswer": "A",
    "explanation": "RAM 断电丢失信息，ROM 不丢，Ⅰ对；两者都可按地址随机访问，Ⅱ对；Cache 需要频繁写入，ROM 不能用作 Cache，Ⅲ错；只有 DRAM 需要刷新，SRAM 和 ROM 不需要，Ⅳ错。选 A。",
    "keyPoints": [
     "RAM与ROM",
     "随机存取",
     "刷新"
    ],
    "difficulty": "简单",
    "tags": [
     "2010真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2010-17",
    "paperQuestionNumber": 17,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "虚拟存储与TLB",
    "type": "choice",
    "question": "下列命中组合情况中，一次访存过程中不可能发生的是",
    "options": [
     "A. TLB未命中、Cache未命中、Page未命中",
     "B. TLB未命中、Cache命中、Page命中",
     "C. TLB命中、Cache未命中、Page命中",
     "D. TLB命中、Cache命中、Page未命中"
    ],
    "correctAnswer": "D",
    "explanation": "TLB 中只存放已调入主存页面的页表项，TLB 命中则该页一定在主存中，不可能 Page 未命中。其他组合都可能出现，选 D。",
    "keyPoints": [
     "TLB",
     "页表",
     "Cache"
    ],
    "difficulty": "中等",
    "tags": [
     "2010真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2010-18",
    "paperQuestionNumber": 18,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "CPU中的寄存器",
    "type": "choice",
    "question": "下列寄存器中，汇编语言程序员可见的是",
    "options": [
     "A. 存储器地址寄存器（MAR）",
     "B. 程序计数器（PC）",
     "C. 存储器数据寄存器（MDR）",
     "D. 指令寄存器（IR）"
    ],
    "correctAnswer": "B",
    "explanation": "汇编程序员可以通过转移、调用等指令改变或使用 PC，PC 对其可见。MAR、MDR、IR 由硬件自动使用，汇编程序员不能直接访问。选 B。",
    "keyPoints": [
     "程序员可见寄存器"
    ],
    "difficulty": "简单",
    "tags": [
     "2010真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2010-19",
    "paperQuestionNumber": 19,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "指令流水线",
    "type": "choice",
    "question": "下列选项中，不会引起指令流水线阻塞的是",
    "options": [
     "A. 数据旁路（转发）",
     "B. 数据相关",
     "C. 条件转移",
     "D. 资源冲突"
    ],
    "correctAnswer": "A",
    "explanation": "数据相关、条件转移（控制相关）、资源冲突都会造成流水线阻塞；数据旁路（转发）恰恰是用来减少数据相关引起的阻塞的技术，本身不会引起阻塞。选 A。",
    "keyPoints": [
     "流水线冒险",
     "数据旁路"
    ],
    "difficulty": "简单",
    "tags": [
     "2010真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2010-20",
    "paperQuestionNumber": 20,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "总线标准",
    "type": "choice",
    "question": "下列选项中的英文缩写均为总线标准的是",
    "options": [
     "A. PCI、CRT、USB、EISA",
     "B. ISA、CPI、VESA、EISA",
     "C. ISA、SCSI、RAM、MIPS",
     "D. ISA、EISA、PCI、PCI-Express"
    ],
    "correctAnswer": "D",
    "explanation": "ISA、EISA、PCI、PCI-Express 都是总线标准。CRT 是显示器，CPI 是每条指令时钟数，RAM 是存储器，MIPS 是性能指标，均不是总线标准。选 D。",
    "keyPoints": [
     "总线标准名称"
    ],
    "difficulty": "简单",
    "tags": [
     "2010真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2010-21",
    "paperQuestionNumber": 21,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "中断处理过程",
    "type": "choice",
    "question": "单级中断系统中，中断服务程序内的执行顺序是\n\nⅠ. 保护现场\n\nⅡ. 开中断\n\nⅢ. 关中断\n\nⅣ. 保存断点\n\nⅤ. 中断事件处理\n\nVI. 恢复现场\n\nVII. 中断返回",
    "options": [
     "A. $\\text{I} \\rightarrow \\text{V} \\rightarrow \\text{VI} \\rightarrow \\text{II} \\rightarrow \\text{VII}$",
     "B. $\\text{III} \\rightarrow \\text{I} \\rightarrow \\text{V} \\rightarrow \\text{VII}$",
     "C. $\\text{III} \\rightarrow \\text{IV} \\rightarrow \\text{V} \\rightarrow \\text{VI} \\rightarrow \\text{VII}$",
     "D. $\\text{IV} \\rightarrow \\text{I} \\rightarrow \\text{V} \\rightarrow \\text{VI} \\rightarrow \\text{VII}$"
    ],
    "correctAnswer": "A",
    "explanation": "单级中断中，关中断、保存断点由硬件的中断隐指令完成，不属于中断服务程序。服务程序依次执行：保护现场→中断事件处理→恢复现场→开中断→中断返回，即 Ⅰ→Ⅴ→Ⅵ→Ⅱ→Ⅶ，选 A。",
    "keyPoints": [
     "单级中断",
     "中断隐指令",
     "中断服务程序"
    ],
    "difficulty": "中等",
    "tags": [
     "2010真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2010-22",
    "paperQuestionNumber": 22,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "显示存储器带宽",
    "type": "choice",
    "question": "假定一台计算机的显示存储器用DRAM芯片实现，若要求显示分辨率为$1600 \\times 1200$颜色深度为24位，帧频为85Hz，显存总带宽的50%用来刷新屏幕，则需要的显存总带宽至少约为",
    "options": [
     "A. 245 Mbps",
     "B. 979 Mbps",
     "C. 1958 Mbps",
     "D. 7834 Mbps"
    ],
    "correctAnswer": "D",
    "explanation": "刷新所需带宽 $=1600\\times1200\\times24\\times85\\approx3916.8$ Mbps，只占总带宽的 50%，总带宽 $\\approx7833.6$ Mbps，约 7834 Mbps，选 D。",
    "keyPoints": [
     "显存带宽计算"
    ],
    "difficulty": "简单",
    "tags": [
     "2010真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2010-23",
    "paperQuestionNumber": 23,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "操作系统接口",
    "type": "choice",
    "question": "下列选项中，操作系统提供给应用程序的接口是",
    "options": [
     "A. 系统调用",
     "B. 中断",
     "C. 库函数",
     "D. 原语"
    ],
    "correctAnswer": "A",
    "explanation": "操作系统向应用程序提供的程序接口就是系统调用（广义指令）。中断是一种硬件机制，库函数属于语言或应用层，原语是内核内部不可中断的程序段。选 A。",
    "keyPoints": [
     "系统调用"
    ],
    "difficulty": "简单",
    "tags": [
     "2010真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2010-24",
    "paperQuestionNumber": 24,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "进程控制",
    "type": "choice",
    "question": "下列选项中，导致创建新进程的操作是\n\nⅠ. 用户登录成功\n\nⅡ. 设备分配\n\nⅢ. 启动程序执行",
    "options": [
     "A. 仅Ⅰ和Ⅱ",
     "B. 仅Ⅱ和Ⅲ",
     "C. 仅Ⅰ和Ⅲ",
     "D. Ⅰ、Ⅱ和Ⅲ"
    ],
    "correctAnswer": "C",
    "explanation": "用户登录成功后系统要为其创建命令解释进程；启动程序执行要创建新进程。设备分配只是把设备分给已有进程，不会创建进程。选 C。",
    "keyPoints": [
     "进程创建时机"
    ],
    "difficulty": "简单",
    "tags": [
     "2010真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2010-25",
    "paperQuestionNumber": 25,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "信号量",
    "type": "choice",
    "question": "设与某资源关联的信号量初值为3，当前值为1。若$M$表示该资源的可用个数，$N$表示等待该资源的进程数，则 $M$、$N$分别是",
    "options": [
     "A. 0、1",
     "B. 1、0",
     "C. 1、2",
     "D. 2、0"
    ],
    "correctAnswer": "B",
    "explanation": "信号量当前值为 1（大于 0），表示还有 1 个资源可用，没有进程在等待；只有值为负时其绝对值才表示等待进程数。所以 M=1、N=0，选 B。",
    "keyPoints": [
     "信号量值的含义"
    ],
    "difficulty": "简单",
    "tags": [
     "2010真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2010-26",
    "paperQuestionNumber": 26,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "处理机调度",
    "type": "choice",
    "question": "下列选项中，降低进程优先级的合理时机是",
    "options": [
     "A. 进程的时间片用完",
     "B. 进程刚完成 I/O，进入就绪队列",
     "C. 进程长期处于就绪队列中",
     "D. 进程从就绪态转为运行态"
    ],
    "correctAnswer": "A",
    "explanation": "时间片用完的进程可能是 CPU 密集型，适当降低其优先级可让其他进程获得机会。刚完成 I/O 的进程应提高优先级；长期就绪的进程应提高优先级以防饥饿；从就绪转运行时不需要调整。选 A。",
    "keyPoints": [
     "动态优先级"
    ],
    "difficulty": "简单",
    "tags": [
     "2010真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2010-27",
    "paperQuestionNumber": 27,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "进程互斥（软件方法）",
    "type": "choice",
    "question": "进程 P0 和 P1的共享变量定义及其初值为：\n\n```c\nboolean flag[2];\nint turn = 0;\nflag[0] = FALSE; flag[1] = FALSE;\n```\n\n若进程P0和P1访问临界资源的类C伪代码实现如下：\n\n```c\nvoid P0()   // 进程 P0\n{\n    while (TRUE) {\n        flag[0] = TRUE; turn = 1;\n        while (flag[1] && (turn == 1));\n        临界区;\n        flag[0] = FALSE;\n    }\n}\n\nvoid P1()   // 进程 P1\n{\n    while (TRUE) {\n        flag[1] = TRUE; turn = 0;\n        while (flag[0] && (turn == 0));\n        临界区;\n        flag[1] = FALSE;\n    }\n}\n```\n\n则并发执行进程P0和P1时产生的情形是",
    "options": [
     "A. 不能保证进程互斥进入临界区，会出现“饥饿”现象",
     "B. 不能保证进程互斥进入临界区，不会出现“饥饿”现象",
     "C. 能保证进程互斥进入临界区，会出现“饥饿”现象",
     "D. 能保证进程互斥进入临界区，不会出现“饥饿”现象"
    ],
    "correctAnswer": "D",
    "explanation": "这是 Peterson 算法：进入前先置自己的 flag 并把 turn 让给对方，只有对方不想进入或轮到自己时才进入临界区。两个进程同时想进入时 turn 只能取一个值，保证互斥；退出时置 flag 为 FALSE，对方即可进入，不会无限等待，不会饥饿。选 D。",
    "keyPoints": [
     "Peterson算法",
     "互斥",
     "饥饿"
    ],
    "difficulty": "中等",
    "tags": [
     "2010真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2010-28",
    "paperQuestionNumber": 28,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "动态分区分配",
    "type": "choice",
    "question": "某基于动态分区存储管理的计算机，其主存容量为55 MB（初始为空闲），采用最佳适配（Best Fit）算法，分配和释放的顺序为：分配15 MB、分配30 MB、释放15 MB、分配8 MB、分配6 MB，此时主存中最大空闲分区的大小是",
    "options": [
     "A. 7 MB",
     "B. 9 MB",
     "C. 10 MB",
     "D. 15 MB"
    ],
    "correctAnswer": "B",
    "explanation": "分配 15MB（0～15）、30MB（15～45），剩 10MB 空闲；释放 15MB 后空闲区为 15MB 和 10MB。分配 8MB 选最小能容纳的 10MB 区，剩 2MB；分配 6MB 选 15MB 区，剩 9MB。最大空闲分区为 9MB，选 B。",
    "keyPoints": [
     "最佳适配算法"
    ],
    "difficulty": "中等",
    "tags": [
     "2010真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2010-29",
    "paperQuestionNumber": 29,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "多级页表",
    "type": "choice",
    "question": "某计算机采用二级页表的分页存储管理方式，按字节编址，页大小为$2^{10}$字节，页表项大小为2字节，逻辑地址结构为：\n\n| 页目录号 | 页号 | 页内偏移量 |\n|---|---|---|\n\n逻辑地址空间大小为$2^{16}$页，则表示整个逻辑地址空间的页目录表中包含表项的个数至少是",
    "options": [
     "A. 64",
     "B. 128",
     "C. 256",
     "D. 512"
    ],
    "correctAnswer": "B",
    "explanation": "页大小 $2^{10}$B，页表项 2B，一页可放 $2^9$ 个页表项，即页号字段 9 位。逻辑地址空间共 $2^{16}$ 页，页号部分共 16 位，页目录号占 $16-9=7$ 位，页目录表至少 $2^7=128$ 项，选 B。",
    "keyPoints": [
     "二级页表",
     "页目录表项数"
    ],
    "difficulty": "中等",
    "tags": [
     "2010真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2010-30",
    "paperQuestionNumber": 30,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "文件的物理结构（索引）",
    "type": "choice",
    "question": "设文件索引节点中有7个地址项，其中4个地址项是直接地址索引，2个地址项是一级间接地址索引，1个地址项是二级间接地址索引，每个地址项大小为4字节。若磁盘索引块和磁盘数据块大小均为256字节，则可表示的单个文件最大长度是",
    "options": [
     "A. 33KB",
     "B. 519KB",
     "C. 1057KB",
     "D. 16513KB"
    ],
    "correctAnswer": "C",
    "explanation": "每个索引块可存 $256/4=64$ 个地址。直接：$4\\times256$B=1KB；一级间接：$2\\times64\\times256$B=32KB；二级间接：$64\\times64\\times256$B=1024KB。合计 1057KB，选 C。",
    "keyPoints": [
     "混合索引",
     "最大文件长度"
    ],
    "difficulty": "中等",
    "tags": [
     "2010真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2010-31",
    "paperQuestionNumber": 31,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "目录",
    "type": "choice",
    "question": "设置当前工作目录的主要目的是",
    "options": [
     "A. 节省外存空间",
     "B. 节省内存空间",
     "C. 加快文件的检索速度",
     "D. 加快文件的读/写速度"
    ],
    "correctAnswer": "C",
    "explanation": "设置当前目录后，查找文件可从当前目录开始而不必从根目录逐级检索，减少访问磁盘目录的次数，加快文件检索速度。选 C。",
    "keyPoints": [
     "当前工作目录"
    ],
    "difficulty": "简单",
    "tags": [
     "2010真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2010-32",
    "paperQuestionNumber": 32,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "中断与I/O",
    "type": "choice",
    "question": "本地用户通过键盘登录系统时，首先获得键盘输入信息的程序是",
    "options": [
     "A. 命令解释程序",
     "B. 中断处理程序",
     "C. 系统调用服务程序",
     "D. 用户登录程序"
    ],
    "correctAnswer": "B",
    "explanation": "用户按键时键盘控制器向 CPU 发中断请求，最先运行的是键盘中断处理程序，它把输入读入缓冲区，之后才轮到登录程序或命令解释程序读取。选 B。",
    "keyPoints": [
     "键盘中断"
    ],
    "difficulty": "简单",
    "tags": [
     "2010真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2010-33",
    "paperQuestionNumber": 33,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "网络体系结构",
    "type": "choice",
    "question": "下列选项中，不属于网络体系结构所描述的内容是",
    "options": [
     "A. 网络的层次",
     "B. 每一层使用的协议",
     "C. 协议的内部实现细节",
     "D. 每一层必须完成的功能"
    ],
    "correctAnswer": "C",
    "explanation": "网络体系结构是分层结构及各层协议与功能的集合，它只规定“做什么”，不规定协议的具体实现细节。选 C。",
    "keyPoints": [
     "体系结构定义"
    ],
    "difficulty": "简单",
    "tags": [
     "2010真题",
     "408",
     "计算机网络"
    ]
   },
   {
    "id": "408-2010-34",
    "paperQuestionNumber": 34,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "分组交换时延",
    "type": "choice",
    "question": "在下图所示的采用“存储-转发”方式的分组交换网络中，所有链路的数据传输速率为100 Mbps，分组大小为1000B，其中分组头大小为20B。若主机H1向主机H2发送一个大小为980000B的文件，则在不考虑分组拆装时间和传播延迟的情况下，从H1发送开始到H2接收完为止，需要的时间至少是\n\n【图】主机 H1 连接路由器 R1，R1 与路由器 R2 直接相连，R2 连接主机 H2；另有路由器 R3 位于下方，分别与 R1、R2 相连（H1 到 H2 的最短路径经过 R1、R2 两个路由器）。",
    "options": [
     "A. 80 ms",
     "B. 80.08 ms",
     "C. 80.16 ms",
     "D. 80.24 ms"
    ],
    "correctAnswer": "C",
    "explanation": "每个分组数据部分 980B，文件分为 $980000/980=1000$ 个分组。每个分组 1000B 在 100Mbps 链路上的发送时间为 80μs。H1 发完 1000 个分组需 80ms，最后一个分组还需经两个路由器各再转发一次，多 $2\\times80\\mu s=0.16$ms，共 80.16ms，选 C。",
    "keyPoints": [
     "存储转发",
     "发送时延"
    ],
    "difficulty": "中等",
    "tags": [
     "2010真题",
     "408",
     "计算机网络"
    ],
    "hasFigure": true
   },
   {
    "id": "408-2010-35",
    "paperQuestionNumber": 35,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "RIP协议",
    "type": "choice",
    "question": "某自治系统内采用 RIP协议，若该自治系统内的路由器R1收到其邻居路由器 R2的距离矢量，距离矢量中包含信息〈net1，16〉，则能得出的结论是",
    "options": [
     "A. R2可以经过R1到达net1，跳数为17",
     "B. R2可以到达net1，跳数为16",
     "C. R1可以经过R2到达net1，跳数为17",
     "D. R1不能经过R2到达net1"
    ],
    "correctAnswer": "D",
    "explanation": "RIP 中距离 16 表示不可达。R2 告诉 R1 它到 net1 的距离为 16，说明 R2 到不了 net1，因此 R1 不能经过 R2 到达 net1，选 D。",
    "keyPoints": [
     "RIP距离",
     "16表示不可达"
    ],
    "difficulty": "简单",
    "tags": [
     "2010真题",
     "408",
     "计算机网络"
    ]
   },
   {
    "id": "408-2010-36",
    "paperQuestionNumber": 36,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "ICMP",
    "type": "choice",
    "question": "若路由器R因为拥塞丢弃IP分组，则此时R可向发出该IP分组的源主机发送的ICMP报文类型是",
    "options": [
     "A. 路由重定向",
     "B. 目的不可达",
     "C. 源抑制",
     "D. 超时"
    ],
    "correctAnswer": "C",
    "explanation": "路由器因拥塞丢弃分组时，可向源主机发送源点抑制报文，要求其降低发送速率。重定向用于更优路由，目的不可达用于无法交付，超时用于 TTL 为 0 或分片重组超时。选 C。",
    "keyPoints": [
     "ICMP差错报文",
     "源点抑制"
    ],
    "difficulty": "简单",
    "tags": [
     "2010真题",
     "408",
     "计算机网络"
    ]
   },
   {
    "id": "408-2010-37",
    "paperQuestionNumber": 37,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "子网划分",
    "type": "choice",
    "question": "某网络的IP地址空间为192.168.5.0/24，采用定长子网划分，子网掩码为255.255.255.248，则该网络中的最大子网个数、每个子网内的最大可分配地址个数分别是",
    "options": [
     "A. 32、8",
     "B. 32、6",
     "C. 8、32",
     "D. 8、30"
    ],
    "correctAnswer": "B",
    "explanation": "掩码 255.255.255.248 为 /29，在 /24 基础上借 5 位作子网号，最多 $2^5=32$ 个子网；主机号 3 位，可分配地址 $2^3-2=6$ 个。选 B。",
    "keyPoints": [
     "子网掩码",
     "子网数与主机数"
    ],
    "difficulty": "简单",
    "tags": [
     "2010真题",
     "408",
     "计算机网络"
    ]
   },
   {
    "id": "408-2010-38",
    "paperQuestionNumber": 38,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "网络设备",
    "type": "choice",
    "question": "下列网络设备中，能够抑制广播风暴的是\n\nⅠ. 中继器\n\nⅡ. 集线器\n\nⅢ. 网桥\n\nⅣ. 路由器",
    "options": [
     "A. 仅Ⅰ和Ⅱ",
     "B. 仅Ⅲ",
     "C. 仅Ⅲ和Ⅳ",
     "D. 仅Ⅳ"
    ],
    "correctAnswer": "D",
    "explanation": "中继器和集线器工作在物理层，既不隔离冲突域也不隔离广播域；网桥能隔离冲突域但会转发广播帧；只有路由器（网络层设备）能隔离广播域、抑制广播风暴。选 D。",
    "keyPoints": [
     "广播域",
     "路由器"
    ],
    "difficulty": "简单",
    "tags": [
     "2010真题",
     "408",
     "计算机网络"
    ]
   },
   {
    "id": "408-2010-39",
    "paperQuestionNumber": 39,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "TCP流量与拥塞控制",
    "type": "choice",
    "question": "主机甲和主机乙之间已建立了一个TCP连接，TCP最大段长度为1000字节。若主机甲的当前拥塞窗口为4000字节，在主机甲向主机乙连续发送两个最大段后，成功收到主机乙发送的对第一个段的确认段，确认段中通告的接收窗口大小为2000字节，则此时主机甲还可以向主机乙发送的最大字节数是",
    "options": [
     "A. 1000",
     "B. 2000",
     "C. 3000",
     "D. 4000"
    ],
    "correctAnswer": "A",
    "explanation": "发送窗口 = min(拥塞窗口 4000，接收窗口 2000) = 2000 字节。对第一个段的确认到达后，第二个段（1000 字节）仍未被确认、占用窗口，所以还可再发送 $2000-1000=1000$ 字节，选 A。",
    "keyPoints": [
     "发送窗口",
     "接收窗口",
     "拥塞窗口"
    ],
    "difficulty": "中等",
    "tags": [
     "2010真题",
     "408",
     "计算机网络"
    ]
   },
   {
    "id": "408-2010-40",
    "paperQuestionNumber": 40,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "DNS",
    "type": "choice",
    "question": "如果本地域名服务器无缓存，当采用递归方法解析另一网络某主机域名时，用户主机、本地域名服务器发送的域名请求消息数分别为",
    "options": [
     "A. 一条、一条",
     "B. 一条、多条",
     "C. 多条、一条",
     "D. 多条、多条"
    ],
    "correctAnswer": "A",
    "explanation": "递归查询中，用户主机只向本地域名服务器发 1 次请求；本地域名服务器无缓存时向根服务器发 1 次请求，之后由根服务器代为向下递归查询并逐级返回。两者各发 1 条，选 A。",
    "keyPoints": [
     "递归查询"
    ],
    "difficulty": "简单",
    "tags": [
     "2010真题",
     "408",
     "计算机网络"
    ]
   },
   {
    "id": "408-2010-41",
    "paperQuestionNumber": 41,
    "score": 10,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "散列表",
    "type": "analysis",
    "question": "（10分）将关键字序列（7，8，30，11，18，9，14）散列存储到散列表中，散列表的存储空间是一个下标从0开始的一维数组，散列函数为：$H(key) = (key \\times 3)\\ \\mathrm{MOD}\\ 7$，处理冲突采用线性探测再散列法，要求装填（载）因子为0.7。\n\n（1）请画出所构造的散列表。\n\n（2）分别计算等概率情况下查找成功和查找不成功的平均查找长度。",
    "correctAnswer": "（1）表长 10，散列表：下标 0:7，1:14，2:空，3:8，4:空，5:11，6:30，7:18，8:9，9:空。（2）ASL成功 = 12/7；ASL不成功 = 18/7。",
    "explanation": "先由装填因子确定表长：7/0.7=10。再按散列函数与线性探测依次插入；成功 ASL 对 7 个关键字的探测次数求平均，不成功 ASL 对散列函数所有可能取值 0～6 各自探测到空位为止的次数求平均。",
    "steps": [
     "表长 = 7 / 0.7 = 10，下标 0～9。",
     "H(7)=0；H(8)=24 mod 7=3；H(30)=90 mod 7=6；H(11)=33 mod 7=5；H(18)=54 mod 7=5，冲突，6 被占，放 7；H(9)=27 mod 7=6，6、7 被占，放 8；H(14)=42 mod 7=0，冲突，放 1。",
     "散列表：\n\n| 下标 | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |\n|---|---|---|---|---|---|---|---|---|---|---|\n| 关键字 | 7 | 14 | | 8 | | 11 | 30 | 18 | 9 | |",
     "查找成功的比较次数：7,8,30,11 各 1 次，14 为 2 次，18、9 各 3 次，$ASL_{成功}=(1+1+1+1+2+3+3)/7=12/7$。",
     "查找不成功：散列地址 0～6 分别需比较到第一个空位：0→3 次，1→2 次，2→1 次，3→2 次，4→1 次，5→5 次，6→4 次，$ASL_{不成功}=(3+2+1+2+1+5+4)/7=18/7$。"
    ],
    "keyPoints": [
     "线性探测法",
     "装填因子",
     "平均查找长度"
    ],
    "difficulty": "中等",
    "tags": [
     "2010真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2010-42",
    "paperQuestionNumber": 42,
    "score": 13,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "线性表（顺序表）",
    "type": "analysis",
    "question": "（13分）设将 $n$（$n > 1$）个整数存放到一维数组R中。试设计一个在时间和空间两方面都尽可能高效的算法，将R中保存的序列循环左移 $p$（$0 < p < n$）个位置，即将 R中的数据由$(x_0, x_1, \\ldots , x_{n - 1})$变换为$(x_p, x_{p + 1}, \\ldots , x_{n - 1}, x_0, x_1, \\ldots , x_{p - 1})$。要求：\n\n（1）给出算法的基本设计思想。\n\n（2）根据设计思想，采用C或C++或Java语言描述算法，关键之处给出注释。\n\n（3）说明你所设计算法的时间复杂度和空间复杂度。",
    "correctAnswer": "把数组看作 AB（A 为前 p 个元素，B 为后 n-p 个），先整体逆置得 $B^{-1}A^{-1}$，再分别逆置前 n-p 个和后 p 个元素得到 BA。时间复杂度 O(n)，空间复杂度 O(1)。",
    "explanation": "循环左移 p 位就是把 AB 变成 BA。利用 $(A^{-1}B^{-1})^{-1}=BA$，三次原地逆置即可完成，每个元素只被交换常数次，不需要额外数组。",
    "steps": [
     "设计思想：Reverse(0,n-1) 整体逆置；Reverse(0,n-p-1) 逆置前 n-p 个；Reverse(n-p,n-1) 逆置后 p 个，即得结果（也可先分别逆置 A、B 再整体逆置）。",
     "代码：\n```c\nvoid Reverse(int R[], int from, int to) {\n    int tmp;\n    while (from < to) {          /* 首尾对调 */\n        tmp = R[from];\n        R[from] = R[to];\n        R[to] = tmp;\n        from++; to--;\n    }\n}\n\nvoid LeftShift(int R[], int n, int p) {\n    if (p <= 0 || p >= n) return;\n    Reverse(R, 0, n - 1);        /* 整体逆置 */\n    Reverse(R, 0, n - p - 1);    /* 前 n-p 个逆置，得到原来的 B */\n    Reverse(R, n - p, n - 1);    /* 后 p 个逆置，得到原来的 A */\n}\n```",
     "复杂度：三次逆置共交换约 n 次，时间 O(n)；只用常数个辅助变量，空间 O(1)。"
    ],
    "keyPoints": [
     "三次逆置",
     "循环左移",
     "原地算法"
    ],
    "difficulty": "中等",
    "tags": [
     "2010真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2010-43",
    "paperQuestionNumber": 43,
    "score": 11,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "指令系统与寻址方式",
    "type": "analysis",
    "question": "（11分）某计算机字长为16位，主存地址空间大小为128KB，按字编址。采用单字长指令格式，指令各字段定义如下：\n\n| OP（15～12） | Ms（11～9） | Rs（8～6） | Md（5～3） | Rd（2～0） |\n|---|---|---|---|---|\n| 操作码 | 源操作数寻址方式 | 源寄存器 | 目的操作数寻址方式 | 目的寄存器 |\n\n转移指令采用相对寻址方式，相对偏移量用补码表示。寻址方式定义如下：\n\n| Ms/Md | 寻址方式 | 助记符 | 含义 |\n|---|---|---|---|\n| 000B | 寄存器直接 | Rn | 操作数=(Rn) |\n| 001B | 寄存器间接 | (Rn) | 操作数=((Rn)) |\n| 010B | 寄存器间接、自增 | (Rn)+ | 操作数=((Rn))，(Rn)+1→Rn |\n| 011B | 相对 | D(Rn) | 转移目标地址=(PC)+(Rn) |\n\n注：(x)表示存储器地址 x或寄存器 x的内容。\n\n请回答下列问题：\n\n（1）该指令系统最多可有多少条指令？该计算机最多有多少个通用寄存器？存储器地址寄存器（MAR）和存储器数据寄存器（MDR）至少各需要多少位？\n\n（2）转移指令的目标地址范围是多少？\n\n（3）若操作码0010B表示加法操作（助记符为add），寄存器R4和R5的编号分别为100B和101B，R4的内容为1234H，R5的内容为5678H，地址1234H中的内容为5678H，地址5678H中的内容为1234H，则汇编语句“add（R4），（R5）+”（逗号前为源操作数，逗号后为目的操作数）对应的机器码是什么（用十六进制表示）？该指令执行后，哪些寄存器和存储单元中的内容会改变？改变后的内容是什么？",
    "correctAnswer": "（1）最多 16 条指令，8 个通用寄存器，MAR 至少 16 位，MDR 至少 16 位。（2）转移目标地址范围为 0000H～FFFFH（整个主存）。（3）机器码 2315H；执行后 R5 由 5678H 变为 5679H，存储单元 5678H 的内容由 1234H 变为 68ACH。",
    "explanation": "字段位数决定指令数和寄存器数；按字编址时 128KB 主存只有 64K 个字，故 MAR 为 16 位，MDR 与字长一致。相对寻址时偏移量来自 16 位寄存器，可覆盖整个 64K 地址空间。机器码按 OP、Ms、Rs、Md、Rd 的顺序拼出二进制。",
    "steps": [
     "（1）OP 4 位 → 最多 $2^4=16$ 条指令；Rs/Rd 3 位 → 8 个通用寄存器；128KB/2B=64K 字 = $2^{16}$ 个单元，MAR 至少 16 位；字长 16 位，MDR 至少 16 位。",
     "（2）目标地址 = (PC)+(Rn)，PC 和 Rn 都是 16 位，结果对 $2^{16}$ 取模，可覆盖 0000H～FFFFH。",
     "（3）add (R4),(R5)+：OP=0010，Ms=001（寄存器间接），Rs=100，Md=010（间接自增），Rd=101，拼成 0010 0011 0001 0101B = 2315H。",
     "执行：源操作数 = M[(R4)] = M[1234H] = 5678H；目的操作数 = M[(R5)] = M[5678H] = 1234H；和 = 68ACH 写回 M[5678H]；然后 R5 自增为 5679H。R4 与 1234H 单元不变。"
    ],
    "keyPoints": [
     "指令格式",
     "MAR/MDR位数",
     "相对寻址",
     "机器码"
    ],
    "difficulty": "中等",
    "tags": [
     "2010真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2010-44",
    "paperQuestionNumber": 44,
    "score": 12,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "Cache",
    "type": "analysis",
    "question": "（12分）某计算机的主存地址空间大小为256MB，按字节编址。指令Cache和数据Cache分离，均有8个Cache行，每个Cache行大小为64B，数据Cache采用直接映射方式。现有两个功能相同的程序A和B，其伪代码如下所示：\n\n程序 A：\n```c\nint a[256][256];\n...\nint sum_array1()\n{\n    int i, j, sum = 0;\n    for (i = 0; i < 256; i++)\n        for (j = 0; j < 256; j++)\n            sum += a[i][j];\n    return sum;\n}\n```\n\n程序 B：\n```c\nint a[256][256];\n...\nint sum_array2()\n{\n    int i, j, sum = 0;\n    for (j = 0; j < 256; j++)\n        for (i = 0; i < 256; i++)\n            sum += a[i][j];\n    return sum;\n}\n```\n\n假定 int类型数据用32位补码表示，程序编译时i，j，sum均分配在寄存器中，数组a按行优先方式存放，其首地址为320（十进制数）。请回答下列问题，要求说明理由或给出计算过程。\n\n（1）若不考虑用于 Cache一致性维护和替换算法的控制位，则数据 Cache的总容量为多少？\n\n（2）数组元素 a[0][31]和a[1][1]各自所在的主存块对应的 Cache 行号分别是多少 （Cache行号从0开始）？\n\n（3）程序A和B的数据访问命中率各是多少？哪个程序的执行时间更短？",
    "correctAnswer": "（1）4256 位（532 字节）。（2）a[0][31] 映射到第 6 行，a[1][1] 映射到第 5 行。（3）程序 A 命中率 93.75%，程序 B 命中率 0；程序 A 执行时间更短。",
    "explanation": "Cache 总容量要包括数据区和每行的标记、有效位。数组元素地址 = 320 + 4×(行号×256+列号)，块号 = 地址/64，直接映射行号 = 块号 mod 8。A 按行访问，空间局部性好；B 按列访问，相邻两次访问相距 1KB，总是映射到同一行而互相替换。",
    "steps": [
     "（1）主存 256MB → 地址 28 位；块内地址 6 位，行号 3 位，标记 $28-6-3=19$ 位，加 1 位有效位，每行附加 20 位。总容量 $8\\times(64\\times8+20)=4256$ 位 = 532B。",
     "（2）a[0][31] 地址 $320+31\\times4=444$，块号 $\\lfloor444/64\\rfloor=6$，行号 6；a[1][1] 地址 $320+(256+1)\\times4=1348$，块号 21，行号 $21\\bmod8=5$。",
     "（3）程序 A 按行优先顺序访问，每块 64B 存 16 个 int，首次缺失后其余 15 次命中，命中率 $15/16=93.75\\%$。",
     "程序 B 按列访问，相邻访问相隔 $256\\times4=1024$B = 16 块，16 mod 8 = 0，总映射到同一 Cache 行并互相替换，每次都缺失，命中率 0。",
     "因此程序 A 的执行时间更短。"
    ],
    "keyPoints": [
     "直接映射",
     "Cache容量计算",
     "命中率",
     "局部性"
    ],
    "difficulty": "中等",
    "tags": [
     "2010真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2010-45",
    "paperQuestionNumber": 45,
    "score": 7,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "磁盘管理",
    "type": "analysis",
    "question": "（7分）假设计算机系统采用CSCAN（循环扫描）磁盘调度策略，使用2KB的内存空间记录16384个磁盘块的空闲状态。\n\n（1）请说明在上述条件下如何进行磁盘块空闲状态的管理。\n\n（2）设某单面磁盘旋转速度为每分钟6000转，每个磁道有100个扇区，相邻磁道间的平均移动时间为1ms。若在某时刻，磁头位于100号磁道处，并沿着磁道号增大的方向移动（如下图所示），磁道号请求队列为50、90、30、120，对请求队列中的每个磁道需读取1个随机分布的扇区，则读完这4个扇区总共需要多少时间？要求给出计算过程。\n\n【图】单面磁盘示意：同心圆表示磁道，最外圈标为 0 号磁道，磁头当前位于 100 号磁道处，箭头表示磁头当前沿磁道号增大方向运动；盘面上若干阴影小块标注为“随机分布的某扇区”。\n\n（3）如果将磁盘替换为随机访问的Flash半导体存储器（如U盘、SSD等），是否有比CSCAN更高效的磁盘调度策略？若有，给出磁盘调度策略的名称并说明理由；若无，说明理由。",
    "correctAnswer": "（1）用位示图管理：每位表示一个磁盘块的空闲状态，16384 位正好 2KB。（2）总时间 190.4 ms。（3）有，应采用 FCFS（先来先服务），因为 Flash 无寻道和旋转延迟，访问时间与位置无关。",
    "explanation": "2KB=16384 位，正好一块一位。磁盘访问时间由寻道、旋转延迟和传输三部分组成：CSCAN 下先计算移动的磁道总数，再加每次的平均旋转延迟（半圈）和读一个扇区的时间。",
    "steps": [
     "（1）2KB = 2048×8 = 16384 位，用位示图表示 16384 个磁盘块，每位 0/1 表示空闲或占用。",
     "（2）CSCAN 访问顺序：100→120→（回到另一端）30→50→90。按题意计移动磁道数：20+90+20+40 = 170，寻道时间 170 ms。",
     "转速 6000 r/min，转一圈 10 ms，平均旋转延迟 5 ms，4 次共 20 ms；读一个扇区 10/100 = 0.1 ms，4 个共 0.4 ms。",
     "总时间 = 170 + 20 + 0.4 = 190.4 ms。",
     "（3）Flash 为随机访问的半导体存储器，不存在寻道和旋转延迟，访问任何块的时间相同，按请求到达顺序（FCFS）服务即可，最简单且公平。"
    ],
    "keyPoints": [
     "位示图",
     "CSCAN",
     "磁盘访问时间",
     "Flash存储调度"
    ],
    "difficulty": "中等",
    "tags": [
     "2010真题",
     "408",
     "操作系统"
    ],
    "hasFigure": true
   },
   {
    "id": "408-2010-46",
    "paperQuestionNumber": 46,
    "score": 8,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "页面置换算法",
    "type": "analysis",
    "question": "（8分）设某计算机的逻辑地址空间和物理地址空间均为64KB，按字节编址。若某进程最多需要6页（Page）数据存储空间，页的大小为1KB，操作系统采用固定分配局部置换策略为此进程分配4个页框（Page Frame）。在时刻260前的该进程访问情况如下表所示（访问位即使用位）。\n\n| 页号 | 页框号 | 装入时刻 | 访问位 |\n|---|---|---|---|\n| 0 | 7 | 130 | 1 |\n| 1 | 4 | 230 | 1 |\n| 2 | 2 | 200 | 1 |\n| 3 | 9 | 160 | 1 |\n\n当该进程执行到时刻260时，要访问逻辑地址为17CAH的数据。\n\n请回答下列问题：\n\n（1）该逻辑地址对应的页号是多少？\n\n（2）若采用先进先出（FIFO）置换算法，该逻辑地址对应的物理地址是多少？要求给出计算过程。\n\n（3）若采用时钟（CLOCK）置换算法，该逻辑地址对应的物理地址是多少？要求给出计算过程（设搜索下一页的指针沿顺时针方向移动，且当前指向2号页框，示意图如下）。\n\n【图】CLOCK 环形示意：4 个页框按顺时针依次为 2号页框（装 2号页）→ 4号页框（1号页）→ 7号页框（0号页）→ 9号页框（3号页）→ 回到 2号页框；指针当前指向 2号页框。",
    "correctAnswer": "（1）页号为 5。（2）FIFO：替换 0 号页（页框 7），物理地址 1FCAH。（3）CLOCK：替换 2 号页（页框 2），物理地址 0BCAH。",
    "explanation": "页大小 1KB，页内偏移为低 10 位，逻辑地址 64KB 共 16 位，页号为高 6 位。FIFO 淘汰装入时刻最早的页；CLOCK 从指针处开始，访问位为 1 则清 0 并前移，遇到 0 则淘汰。",
    "steps": [
     "（1）17CAH = 0001 0111 1100 1010B，高 6 位 000101 = 5，页内偏移 11 1100 1010B = 3CAH。",
     "（2）FIFO：装入时刻最早的是 0 号页（130），占用页框 7。5 号页装入页框 7，物理地址 = $7\\times1024+3CAH$ = 1C00H+3CAH = 1FCAH。",
     "（3）CLOCK：4 个页的访问位均为 1。指针从 2 号页框起依次清 0：2→4→7→9，回到 2 号页框时访问位已为 0，淘汰其中的 2 号页，5 号页装入页框 2。",
     "物理地址 = 2×1024 + 3CAH = 0800H + 3CAH = 0BCAH。"
    ],
    "keyPoints": [
     "逻辑地址分解",
     "FIFO",
     "CLOCK算法"
    ],
    "difficulty": "中等",
    "tags": [
     "2010真题",
     "408",
     "操作系统"
    ],
    "hasFigure": true
   },
   {
    "id": "408-2010-47",
    "paperQuestionNumber": 47,
    "score": 9,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "CSMA/CD与以太网",
    "type": "analysis",
    "question": "（9分）某局域网采用CSMA/CD协议实现介质访问控制，数据传输速率为10 Mbps，主机甲和主机乙之间的距离为2km，信号传播速度是200000km/s。请回答下列问题，要求说明理由或写出计算过程。\n\n（1）若主机甲和主机乙发送数据时发生冲突，则从开始发送数据时刻起，到两台主机均检测到冲突时刻止，最短需经过多长时间？最长需经过多长时间？（假设主机甲和主机乙发送数据过程中，其他主机不发送数据）\n\n（2）若网络不存在任何冲突与差错，主机甲总是以标准的最长以太网数据帧（1518字节）向主机乙发送数据，主机乙每成功收到一个数据帧后立即向主机甲发送一个64字节的确认帧，主机甲收到确认帧后方可发送下一个数据帧。此时主机甲的有效数据传输速率是多少？（不考虑以太网帧的前导码）",
    "correctAnswer": "（1）最短 10 μs，最长 20 μs。（2）有效数据传输率约为 9.33 Mbps。",
    "explanation": "单程传播时延 = 2km ÷ 200000km/s = 10μs。两机同时发送时冲突信号各传一半距离后再传到对方，均在 10μs 时检测到；一方信号快到另一方时对方才发送，先发者要再等冲突信号传回，最长 2τ。（2）问用“一个数据帧+一个确认帧+两次传播”作为一个发送周期计算。",
    "steps": [
     "单程传播时延 τ = 2 / 200000 s = 10 μs。",
     "（1）最短：甲、乙同时开始发送，信号在中点相遇，冲突信号再传到两端，两机都在 τ = 10 μs 时检测到冲突。",
     "最长：甲先发送，信号即将到达乙时乙开始发送，乙立即检测到冲突，而冲突信号还需 τ 才能传回甲，甲在 2τ = 20 μs 时检测到冲突。",
     "（2）数据帧发送时间 = 1518×8 / 10M = 1214.4 μs；确认帧发送时间 = 64×8 / 10M = 51.2 μs。",
     "一个周期 = 1214.4 + 10 + 51.2 + 10 = 1285.6 μs，其中有效数据 1500B = 12000 bit。",
     "有效数据传输率 = 12000 bit / 1285.6 μs ≈ 9.33 Mbps。"
    ],
    "keyPoints": [
     "冲突检测时间",
     "传播时延",
     "有效数据传输率"
    ],
    "difficulty": "中等",
    "tags": [
     "2010真题",
     "408",
     "计算机网络"
    ]
   }
  ]
 },
 {
  "id": "paper-408-2009",
  "year": 2009,
  "domain": "cs_408",
  "category": "408",
  "paperType": "real",
  "badgeLabel": "2009 全国统考",
  "title": "2009 年全国硕士研究生招生考试 · 408 计算机学科专业基础真题",
  "subtitle": "全国统考 · 代码 408 · 满分 150 分 · 180 分钟",
  "totalScore": 150,
  "durationMinutes": 180,
  "description": "2009 年408全国统考真题整卷，共 47 题，含答案与逐题解析。",
  "isRecalled": false,
  "sources": [
   "https://raw.githubusercontent.com/DzmingLi/408-official-resources/master/历年真题+参考解答/2009/2009.typ",
   "https://raw.githubusercontent.com/DzmingLi/408-official-resources/master/历年真题+参考解答/2009/2009-答案.typ",
   "https://raw.githubusercontent.com/neville-studio/408-exam-paper/main/papers-rebuild/2009.pdf",
   "https://raw.githubusercontent.com/neville-studio/408-exam-paper/main/answers/2009-answer.pdf",
   "https://raw.githubusercontent.com/DzmingLi/408-official-resources/master/历年真题+参考解答/真题订正.org"
  ],
  "questions": [
   {
    "id": "408-2009-01",
    "paperQuestionNumber": 1,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "栈与队列",
    "type": "choice",
    "question": "为解决计算机主机与打印机之间速度不匹配问题，通常设置一个打印数据缓冲区，主机将要输出的数据依次写入该缓冲区，而打印机则依次从该缓冲区中取出数据。该缓冲区的逻辑结构应该是",
    "options": [
     "A. 栈",
     "B. 队列",
     "C. 树",
     "D. 图"
    ],
    "correctAnswer": "B",
    "explanation": "打印缓冲区要求先写入的数据先被打印，数据顺序不能改变，这正是先进先出（FIFO）。栈是后进先出，会颠倒输出顺序；树和图是非线性结构，不适合做顺序缓冲。故选 B。",
    "keyPoints": [
     "队列的先进先出特性",
     "缓冲区"
    ],
    "difficulty": "简单",
    "tags": [
     "2009真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2009-02",
    "paperQuestionNumber": 2,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "栈与队列",
    "type": "choice",
    "question": "设栈 S和队列 Q的初始状态均为空，元素a,b,c,d,e,f,g依次进入栈 S。若每个元素出栈后立即进入队列Q，且7个元素出队的顺序是 b,d,c,f,e,a,g，则栈 S的容量至少是",
    "options": [
     "A. 1",
     "B. 2",
     "C. 3",
     "D. 4"
    ],
    "correctAnswer": "C",
    "explanation": "出栈顺序就是出队顺序 b,d,c,f,e,a,g。模拟：a、b 进栈，b 出；c、d 进栈（栈内 a,c,d，3 个），d、c 出；e、f 进栈（栈内 a,e,f，3 个），f、e、a 出；g 进出。过程中栈内元素最多 3 个，故容量至少为 3，选 C。",
    "keyPoints": [
     "栈的出栈序列",
     "栈容量"
    ],
    "difficulty": "简单",
    "tags": [
     "2009真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2009-03",
    "paperQuestionNumber": 3,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "二叉树的遍历",
    "type": "choice",
    "question": "给定二叉树如右图所示。设N代表二叉树的根，L代表根结点的左子树，R代表根结点的右子树。若遍历后的结点序列为3，1，7，5，6，2，4，则其遍历方式是\n\n【图】二叉树共 7 个结点，编号 1～7：1 为根，1 的左孩子为 2、右孩子为 3；2 的左孩子为 4、右孩子为 5；5 的左孩子为 6、右孩子为 7；3、4、6、7 为叶结点。",
    "options": [
     "A. LRN",
     "B. NRL",
     "C. RLN",
     "D. RNL"
    ],
    "correctAnswer": "D",
    "explanation": "序列中根结点 1 位于第 2 位，其前只有 3（根的右子树），其后是左子树的结点，说明顺序为“右子树→根→左子树”。再检验左子树（根 2）部分 7,5,6,2,4：先右子树 5 的 RNL 序列 7,5,6，再 2，再 4，完全吻合。故遍历方式为 RNL，选 D。",
    "keyPoints": [
     "二叉树遍历",
     "逆中序遍历"
    ],
    "difficulty": "简单",
    "tags": [
     "2009真题",
     "408",
     "数据结构"
    ],
    "hasFigure": true
   },
   {
    "id": "408-2009-04",
    "paperQuestionNumber": 4,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "平衡二叉树",
    "type": "choice",
    "question": "下列二叉排序树中，满足平衡二叉树定义的是",
    "options": [
     "A. 【图】3 个结点：根结点只有左孩子，该左孩子只有右孩子（形成高度为 3 的折线单支）",
     "B. 【图】5 个结点：根结点有左、右两个孩子；左孩子有一个左孩子，右孩子有一个左孩子（高度为 3）",
     "C. 【图】5 个结点：根结点有左、右两个孩子；左孩子为叶结点；右孩子只有右孩子，该结点又只有左孩子（右子树高度为 3，左子树高度为 1）",
     "D. 【图】7 个结点：根结点有左、右两个孩子，右孩子为叶结点；左孩子有左、右两个孩子，其右孩子为叶结点，其左孩子只有右孩子，该结点又只有右孩子（左子树高度为 4，右子树高度为 1）"
    ],
    "correctAnswer": "B",
    "explanation": "平衡二叉树要求每个结点左右子树高度差的绝对值不超过 1。A 中根结点左子树高 2、右子树空，差为 2；C 中根的左子树高 1、右子树高 3；D 中根的左子树高 4、右子树高 1，均不平衡。B 中每个结点高度差都不超过 1，故选 B。",
    "keyPoints": [
     "平衡二叉树定义",
     "平衡因子"
    ],
    "difficulty": "简单",
    "tags": [
     "2009真题",
     "408",
     "数据结构"
    ],
    "hasFigure": true
   },
   {
    "id": "408-2009-05",
    "paperQuestionNumber": 5,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "二叉树的性质",
    "type": "choice",
    "question": "已知一棵完全二叉树的第6层（设根为第1层）有8个叶结点，则该完全二叉树的结点个数最多是",
    "options": [
     "A. 39",
     "B. 52",
     "C. 111",
     "D. 119"
    ],
    "correctAnswer": "C",
    "explanation": "第 6 层有叶结点，完全二叉树高度为 6 或 7；要结点最多应取高度 7，此时第 6 层（满 32 个结点）中有 8 个是叶结点，其余 24 个有孩子。前 6 层共 $2^6-1=63$ 个结点，第 7 层最多 $24\\times2=48$ 个，总数 $63+48=111$，选 C。",
    "keyPoints": [
     "完全二叉树",
     "结点数计算"
    ],
    "difficulty": "中等",
    "tags": [
     "2009真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2009-06",
    "paperQuestionNumber": 6,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "树、森林与二叉树的转换",
    "type": "choice",
    "question": "将森林转换为对应的二叉树，若在二叉树中，结点u是结点 v的父结点的父结点，则在原来的森林中，u和 v可能具有的关系是\n\nⅠ. 父子关系\n\nⅡ. 兄弟关系\n\nⅢ. u的父结点与v的父结点是兄弟关系",
    "options": [
     "A. 只有Ⅱ",
     "B. Ⅰ和Ⅱ",
     "C. Ⅰ和Ⅲ",
     "D. Ⅰ、Ⅱ和Ⅲ"
    ],
    "correctAnswer": "B",
    "explanation": "转换规则是“左孩子、右兄弟”。若 v 是 u 的第二个孩子，则 v 是 u 的第一个孩子的右孩子，u 是 v 父结点的父结点（Ⅰ可能）；若 u、v 是兄弟且中间隔一个兄弟，也满足（Ⅱ可能）。若 u 的父结点与 v 的父结点是兄弟，则 u、v 分处不同分支，二叉树中 u 不可能是 v 的祖父（Ⅲ不可能）。故选 B。",
    "keyPoints": [
     "孩子兄弟表示法",
     "森林转二叉树"
    ],
    "difficulty": "中等",
    "tags": [
     "2009真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2009-07",
    "paperQuestionNumber": 7,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "图的基本概念",
    "type": "choice",
    "question": "下列关于无向连通图特性的叙述中，正确的是\n\nⅠ. 所有顶点的度之和为偶数\n\nⅡ. 边数大于顶点个数减1\n\nⅢ. 至少有一个顶点的度为1",
    "options": [
     "A. 只有Ⅰ",
     "B. 只有Ⅱ",
     "C. Ⅰ和Ⅱ",
     "D. Ⅰ和Ⅲ"
    ],
    "correctAnswer": "A",
    "explanation": "每条边给度数总和贡献 2，所以度数之和必为偶数，Ⅰ正确。连通图边数至少为 $n-1$，树恰好等于 $n-1$，所以“大于 $n-1$”不一定成立，Ⅱ错误。环形图中所有顶点度均为 2，Ⅲ错误。选 A。",
    "keyPoints": [
     "握手定理",
     "连通图性质"
    ],
    "difficulty": "简单",
    "tags": [
     "2009真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2009-08",
    "paperQuestionNumber": 8,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "B树",
    "type": "choice",
    "question": "下列叙述中，不符合 m阶B树定义要求的是",
    "options": [
     "A. 根结点最多有 m棵子树",
     "B. 所有叶结点都在同一层上",
     "C. 各结点内关键字均升序或降序排列",
     "D. 叶结点之间通过指针链接"
    ],
    "correctAnswer": "D",
    "explanation": "m 阶 B 树中根结点最多有 m 棵子树、所有叶结点位于同一层、结点内关键字有序，这些都符合定义。叶结点之间用指针链接是 B+ 树的特点，不是 B 树的要求，故选 D。",
    "keyPoints": [
     "m阶B树定义",
     "B+树与B树区别"
    ],
    "difficulty": "简单",
    "tags": [
     "2009真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2009-09",
    "paperQuestionNumber": 9,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "堆",
    "type": "choice",
    "question": "已知关键字序列5，8，12，19，28，20，15，22是小根堆（最小堆），插入关键字3，调整后得到的小根堆是",
    "options": [
     "A. 3，5，12，8，28，20，15，22，19",
     "B. 3，5，12，19，20，15，22，8，28",
     "C. 3，8，12，5，20，15，22，28，19",
     "D. 3，12，5，8，28，20，15，22，19"
    ],
    "correctAnswer": "A",
    "explanation": "把 3 放在末尾（第 9 个位置），其父结点是第 4 个元素 19，3<19 交换；再与第 2 个元素 8 比较并交换；再与根 5 比较并交换。得到 3,5,12,8,28,20,15,22,19，选 A。",
    "keyPoints": [
     "堆的插入",
     "向上调整"
    ],
    "difficulty": "简单",
    "tags": [
     "2009真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2009-10",
    "paperQuestionNumber": 10,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "排序",
    "type": "choice",
    "question": "若数据元素序列11，12，13，7，8，9，23，4，5是采用下列排序方法之一得到的第二趟排序后的结果，则该排序算法只能是",
    "options": [
     "A. 起泡排序",
     "B. 插入排序",
     "C. 选择排序",
     "D. 二路归并排序"
    ],
    "correctAnswer": "B",
    "explanation": "起泡排序两趟后末尾（或开头）应有两个最大（或最小）元素就位，但 23 不在末尾、4 也不在开头；选择排序两趟后前两个应为最小的 4、5；二路归并两趟后每 4 个元素应有序，11,12,13,7 不满足。直接插入排序两趟后前 3 个元素有序（11,12,13），其余未动，符合，选 B。",
    "keyPoints": [
     "各排序算法的趟特征",
     "直接插入排序"
    ],
    "difficulty": "中等",
    "tags": [
     "2009真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2009-11",
    "paperQuestionNumber": 11,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "冯·诺依曼结构",
    "type": "choice",
    "question": "冯·诺依曼计算机中指令和数据均以二进制形式存放在存储器中，CPU区分它们的依据是",
    "options": [
     "A. 指令操作码的译码结果",
     "B. 指令和数据的寻址方式",
     "C. 指令周期的不同阶段",
     "D. 指令和数据所在的存储单元"
    ],
    "correctAnswer": "C",
    "explanation": "指令和数据在存储器中形式相同，CPU 靠所处的阶段区分：取指周期从存储器取出的是指令，执行周期中按地址取出的是数据。操作码译码是取到指令之后的事；寻址方式与存储单元本身都不能区分两者。故选 C。",
    "keyPoints": [
     "指令与数据的区分",
     "指令周期"
    ],
    "difficulty": "简单",
    "tags": [
     "2009真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2009-12",
    "paperQuestionNumber": 12,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "整数的表示与运算",
    "type": "choice",
    "question": "一个C语言程序在一台32位机器上运行。程序中定义了三个变量x、y和z，其中x和z为int型，y为short型。当 x=127，y=-9时，执行赋值语句z=x+y后，x、y和z的值分别是",
    "options": [
     "A. x=0000007FH，y=FFF9H，z=00000076H",
     "B. x=0000007FH，y=FFF9H，z=FFFF0076H",
     "C. x=0000007FH，y=FFF7H，z=FFFF0076H",
     "D. x=0000007FH，y=FFF7H，z=00000076H"
    ],
    "correctAnswer": "D",
    "explanation": "x=127 的 32 位补码为 0000007FH；y=-9 的 16 位补码为 FFF7H（9 为 0009H，取反加 1）。z=x+y=118=00000076H（y 先符号扩展为 FFFFFFF7H 再相加）。选 D。",
    "keyPoints": [
     "补码表示",
     "符号扩展"
    ],
    "difficulty": "简单",
    "tags": [
     "2009真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2009-13",
    "paperQuestionNumber": 13,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "浮点数运算",
    "type": "choice",
    "question": "浮点数加、减运算过程一般包括对阶、尾数运算、规格化、舍入和判溢出等步骤。设浮点数的阶码和尾数均采用补码表示，且位数分别为5位和7位（均含2位符号位）。若有两个数$X = 2^7 \\times 29 / 32 , Y = 2^5 \\times 5 / 8$ ，则用浮点加法计算X+Y的最终结果是",
    "options": [
     "A. 00111 1100010",
     "B. 00111 0100010",
     "C. 01000 0010001",
     "D. 发生溢出"
    ],
    "correctAnswer": "D",
    "explanation": "Y 的阶码较小，对阶后 $Y=2^7\\times 5/32$。尾数相加 $29/32+5/32=34/32>1$，需右规一位，阶码变为 8。阶码为 5 位补码（含 2 位符号位），表示范围为 $-8\\sim 7$，8 超出范围，发生上溢，选 D。",
    "keyPoints": [
     "对阶",
     "右规",
     "阶码溢出"
    ],
    "difficulty": "中等",
    "tags": [
     "2009真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2009-14",
    "paperQuestionNumber": 14,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "Cache映射方式",
    "type": "choice",
    "question": "某计算机的 Cache共有16块，采用2路组相联映射方式（即每组2块）。每个主存块大小为32字节，按字节编址。主存129号单元所在主存块应装入到的Cache组号是",
    "options": [
     "A. 0",
     "B. 2",
     "C. 4",
     "D. 6"
    ],
    "correctAnswer": "C",
    "explanation": "块大小 32B，129 号单元所在主存块号为 $\\lfloor129/32\\rfloor=4$。Cache 16 块、每组 2 块，共 8 组，组号 $=4 \\bmod 8=4$，选 C。",
    "keyPoints": [
     "组相联映射",
     "组号计算"
    ],
    "difficulty": "简单",
    "tags": [
     "2009真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2009-15",
    "paperQuestionNumber": 15,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "主存容量扩展",
    "type": "choice",
    "question": "某计算机主存容量为64KB，其中ROM区为4KB，其余为RAM区，按字节编址。现要用$2 \\text{K} \\times 8$位的ROM芯片和$4 \\text{K} \\times 4$位的RAM芯片来设计该存储器，则需要上述规格的ROM芯片数和RAM芯片数分别是",
    "options": [
     "A. 1、15",
     "B. 2、15",
     "C. 1、30",
     "D. 2、30"
    ],
    "correctAnswer": "D",
    "explanation": "ROM 区 4KB，用 $2K\\times8$ 位芯片需 $4K/2K=2$ 片。RAM 区 $64-4=60$KB，$4K\\times4$ 位芯片需位扩展 2 片组成 $4K\\times8$，再字扩展 15 组，共 30 片。选 D。",
    "keyPoints": [
     "字位扩展",
     "芯片数量计算"
    ],
    "difficulty": "简单",
    "tags": [
     "2009真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2009-16",
    "paperQuestionNumber": 16,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "寻址方式",
    "type": "choice",
    "question": "某机器字长16位，主存按字节编址，转移指令采用相对寻址，由两个字节组成，第一字节为操作码字段，第二字节为相对位移量字段。假定取指令时，每取一个字节PC自动加1。若某转移指令所在主存地址为2000H，相对位移量字段的内容为06H，则该转移指令成功转移后的目标地址是",
    "options": [
     "A. 2006H",
     "B. 2007H",
     "C. 2008H",
     "D. 2009H"
    ],
    "correctAnswer": "C",
    "explanation": "转移指令占 2 字节，取完后 PC=2000H+2=2002H。相对寻址目标地址 = 当前 PC + 位移量 = 2002H+06H=2008H，选 C。",
    "keyPoints": [
     "相对寻址",
     "PC自增"
    ],
    "difficulty": "简单",
    "tags": [
     "2009真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2009-17",
    "paperQuestionNumber": 17,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "CISC与RISC",
    "type": "choice",
    "question": "下列关于 RISC 的叙述中，错误的是",
    "options": [
     "A. RISC 普遍采用微程序控制器",
     "B. RISC 大多数指令在一个时钟周期内完成",
     "C. RISC 的内部通用寄存器数量相对 CISC 多",
     "D. RISC 的指令数、寻址方式和指令格式种类相对 CISC 少"
    ],
    "correctAnswer": "A",
    "explanation": "RISC 指令简单、格式规整，追求大多数指令单周期完成，通用寄存器多，一般采用组合逻辑（硬布线）控制器而非微程序控制器。A 说法错误，选 A。",
    "keyPoints": [
     "RISC特点",
     "硬布线控制"
    ],
    "difficulty": "简单",
    "tags": [
     "2009真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2009-18",
    "paperQuestionNumber": 18,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "指令流水线",
    "type": "choice",
    "question": "某计算机的指令流水线由四个功能段组成，指令流经各功能段的时间（忽略各功能段之间的缓存时间）分别为90 ns、80 ns、70 ns和60 ns，则该计算机的 CPU 时钟周期至少是",
    "options": [
     "A. 90 ns",
     "B. 80 ns",
     "C. 70 ns",
     "D. 60 ns"
    ],
    "correctAnswer": "A",
    "explanation": "流水线各段必须在一个时钟周期内完成，时钟周期取决于最慢的功能段，即 90 ns，选 A。",
    "keyPoints": [
     "流水线时钟周期"
    ],
    "difficulty": "简单",
    "tags": [
     "2009真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2009-19",
    "paperQuestionNumber": 19,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "控制器",
    "type": "choice",
    "question": "相对于微程序控制器，硬布线控制器的特点是",
    "options": [
     "A. 指令执行速度慢，指令功能的修改和扩展容易",
     "B. 指令执行速度慢，指令功能的修改和扩展难",
     "C. 指令执行速度快，指令功能的修改和扩展容易",
     "D. 指令执行速度快，指令功能的修改和扩展难"
    ],
    "correctAnswer": "D",
    "explanation": "硬布线控制器用组合逻辑直接产生控制信号，速度快；但逻辑固化在电路中，修改或扩展指令功能需要重新设计电路，较困难。微程序控制器则相反。选 D。",
    "keyPoints": [
     "硬布线控制器",
     "微程序控制器"
    ],
    "difficulty": "简单",
    "tags": [
     "2009真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2009-20",
    "paperQuestionNumber": 20,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "总线性能指标",
    "type": "choice",
    "question": "假设某系统总线在一个总线周期中并行传输4字节信息，一个总线周期占用2个时钟周期，总线时钟频率为10 MHz，则总线带宽是",
    "options": [
     "A. 10 MB/s",
     "B. 20 MB/s",
     "C. 40 MB/s",
     "D. 80 MB/s"
    ],
    "correctAnswer": "B",
    "explanation": "时钟 10MHz，周期 0.1μs，一个总线周期 2 个时钟即 0.2μs，传 4B。带宽 $=4B/0.2\\mu s=20$MB/s，选 B。",
    "keyPoints": [
     "总线带宽"
    ],
    "difficulty": "简单",
    "tags": [
     "2009真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2009-21",
    "paperQuestionNumber": 21,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "Cache",
    "type": "choice",
    "question": "假设某计算机的存储系统由 Cache和主存组成。某程序执行过程中访存1000次，其中访问 Cache缺失（未命中）50次，则 Cache 的命中率是",
    "options": [
     "A. 5%",
     "B. 9.5%",
     "C. 50%",
     "D. 95%"
    ],
    "correctAnswer": "D",
    "explanation": "命中次数 $1000-50=950$，命中率 $=950/1000=95\\%$，选 D。",
    "keyPoints": [
     "命中率"
    ],
    "difficulty": "简单",
    "tags": [
     "2009真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2009-22",
    "paperQuestionNumber": 22,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "中断",
    "type": "choice",
    "question": "下列选项中，能引起外部中断的事件是",
    "options": [
     "A. 键盘输入",
     "B. 除数为0",
     "C. 浮点运算下溢",
     "D. 访存缺页"
    ],
    "correctAnswer": "A",
    "explanation": "外部中断来自 CPU 以外的设备，键盘输入属于 I/O 设备请求，是外部中断。除数为 0、浮点下溢、缺页都是执行指令时 CPU 内部检测到的异常（内中断）。选 A。",
    "keyPoints": [
     "外部中断",
     "内部异常"
    ],
    "difficulty": "简单",
    "tags": [
     "2009真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2009-23",
    "paperQuestionNumber": 23,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "操作系统概述",
    "type": "choice",
    "question": "单处理机系统中，可并行的是\n\nⅠ. 进程与进程\n\nⅡ. 处理机与设备\n\nⅢ. 处理机与通道\n\nⅣ. 设备与设备",
    "options": [
     "A. Ⅰ、Ⅱ和Ⅲ",
     "B. Ⅰ、Ⅱ和Ⅳ",
     "C. Ⅰ、Ⅲ和Ⅳ",
     "D. Ⅱ、Ⅲ和Ⅳ"
    ],
    "correctAnswer": "D",
    "explanation": "单处理机同一时刻只能运行一个进程，进程之间只能并发而不能并行。处理机与设备、处理机与通道、设备与设备之间可以同时工作（并行）。选 D。",
    "keyPoints": [
     "并发与并行",
     "通道"
    ],
    "difficulty": "简单",
    "tags": [
     "2009真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2009-24",
    "paperQuestionNumber": 24,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "处理机调度",
    "type": "choice",
    "question": "下列进程调度算法中，综合考虑进程等待时间和执行时间的是",
    "options": [
     "A. 时间片轮转调度算法",
     "B. 短进程优先调度算法",
     "C. 先来先服务调度算法",
     "D. 高响应比优先调度算法"
    ],
    "correctAnswer": "D",
    "explanation": "高响应比优先的响应比 =（等待时间 + 要求服务时间）/ 要求服务时间，同时考虑等待时间和执行时间。时间片轮转、短进程优先、先来先服务都只侧重一个因素。选 D。",
    "keyPoints": [
     "高响应比优先",
     "调度算法比较"
    ],
    "difficulty": "简单",
    "tags": [
     "2009真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2009-25",
    "paperQuestionNumber": 25,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "死锁",
    "type": "choice",
    "question": "某计算机系统中有8台打印机，由K个进程竞争使用，每个进程最多需要3台打印机。该系统可能会发生死锁的K的最小值是",
    "options": [
     "A. 2",
     "B. 3",
     "C. 4",
     "D. 5"
    ],
    "correctAnswer": "C",
    "explanation": "每个进程最多需要 3 台，最坏情况是每个进程都占 2 台再等 1 台。不死锁的条件为 $2K+1\\le 8$，即 $K\\le3$。K=4 时 4 个进程各占 2 台恰好用完 8 台，可能相互等待而死锁，所以最小值为 4，选 C。",
    "keyPoints": [
     "死锁条件",
     "资源数量计算"
    ],
    "difficulty": "中等",
    "tags": [
     "2009真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2009-26",
    "paperQuestionNumber": 26,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "内存管理",
    "type": "choice",
    "question": "分区分配内存管理方式的主要保护措施是",
    "options": [
     "A. 界地址保护",
     "B. 程序代码保护",
     "C. 数据保护",
     "D. 栈保护"
    ],
    "correctAnswer": "A",
    "explanation": "分区分配中每个作业占一段连续区域，主要通过上、下界寄存器（或基址+限长寄存器）检查访问地址是否越界来实现保护，即界地址保护，选 A。",
    "keyPoints": [
     "分区分配",
     "界地址寄存器"
    ],
    "difficulty": "简单",
    "tags": [
     "2009真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2009-27",
    "paperQuestionNumber": 27,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "分段存储管理",
    "type": "choice",
    "question": "一个分段存储管理系统中，地址长度为32位，其中段号占8位，则最大段长是",
    "options": [
     "A. $2^8$字节",
     "B. $2^{16}$字节",
     "C. $2^{24}$字节",
     "D. $2^{32}$字节"
    ],
    "correctAnswer": "C",
    "explanation": "32 位地址中段号占 8 位，剩下 24 位为段内偏移，所以最大段长为 $2^{24}$ 字节，选 C。",
    "keyPoints": [
     "段号与段内偏移"
    ],
    "difficulty": "简单",
    "tags": [
     "2009真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2009-28",
    "paperQuestionNumber": 28,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "文件物理结构",
    "type": "choice",
    "question": "下列文件物理结构中，适合随机访问且易于文件扩展的是",
    "options": [
     "A. 连续结构",
     "B. 索引结构",
     "C. 链式结构且磁盘块定长",
     "D. 链式结构且磁盘块变长"
    ],
    "correctAnswer": "B",
    "explanation": "连续结构支持随机访问但难以扩展；链式结构易扩展但只能顺序访问。索引结构可通过索引表直接定位任一块，同时增加块只需修改索引表，兼顾随机访问和扩展，选 B。",
    "keyPoints": [
     "索引分配",
     "随机访问"
    ],
    "difficulty": "简单",
    "tags": [
     "2009真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2009-29",
    "paperQuestionNumber": 29,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "磁盘调度",
    "type": "choice",
    "question": "假设磁头当前位于第105道，正在向磁道序号增加的方向移动。现有一个磁道访问请求序列为35，45，12，68，110，180，170，195，采用SCAN调度（电梯调度）算法得到的磁道访问序列是",
    "options": [
     "A. 110，170，180，195，68，45，35，12",
     "B. 110，68，45，35，12，170，180，195",
     "C. 110，170，180，195，12，35，45，68",
     "D. 12，35，45，68，110，170，180，195"
    ],
    "correctAnswer": "A",
    "explanation": "SCAN 先沿当前方向（磁道号增大）访问 105 以上的请求：110,170,180,195；再反向访问 68,45,35,12。选 A。",
    "keyPoints": [
     "SCAN算法"
    ],
    "difficulty": "简单",
    "tags": [
     "2009真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2009-30",
    "paperQuestionNumber": 30,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "文件控制块",
    "type": "choice",
    "question": "文件系统中，文件访问控制信息存储的合理位置是",
    "options": [
     "A. 文件控制块",
     "B. 文件分配表",
     "C. 用户口令表",
     "D. 系统注册表"
    ],
    "correctAnswer": "A",
    "explanation": "文件控制块（FCB）保存文件的描述与控制信息，包括存取权限等访问控制信息；文件分配表用于记录块分配，口令表和注册表不是文件系统存放访问控制信息的合理位置。选 A。",
    "keyPoints": [
     "FCB内容",
     "存取控制"
    ],
    "difficulty": "简单",
    "tags": [
     "2009真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2009-31",
    "paperQuestionNumber": 31,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "文件共享",
    "type": "choice",
    "question": "设文件 F1的当前引用计数值为1，先建立F1的符号链接（软链接）文件 F2，再建立 F1的硬链接文件 F3，然后删除F1。此时，F2和F3的引用计数值分别是",
    "options": [
     "A. 0、1",
     "B. 1、1",
     "C. 1、2",
     "D. 2、1"
    ],
    "correctAnswer": "B",
    "explanation": "建立软链接 F2 时系统为其新建一个索引结点，F2 引用计数为 1，不改变 F1 的计数。建立硬链接 F3 与 F1 共享同一索引结点，计数变为 2；删除 F1 后计数减为 1。所以 F2、F3 的引用计数都是 1，选 B。",
    "keyPoints": [
     "软链接",
     "硬链接",
     "引用计数"
    ],
    "difficulty": "中等",
    "tags": [
     "2009真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2009-32",
    "paperQuestionNumber": 32,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "设备独立性",
    "type": "choice",
    "question": "程序员利用系统调用打开 I/O设备时，通常使用的设备标识是",
    "options": [
     "A. 逻辑设备名",
     "B. 物理设备名",
     "C. 主设备号",
     "D. 从设备号"
    ],
    "correctAnswer": "A",
    "explanation": "为了实现设备独立性，用户程序使用逻辑设备名请求设备，由操作系统通过逻辑设备表映射到物理设备。选 A。",
    "keyPoints": [
     "逻辑设备名",
     "设备无关性"
    ],
    "difficulty": "简单",
    "tags": [
     "2009真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2009-33",
    "paperQuestionNumber": 33,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "OSI参考模型",
    "type": "choice",
    "question": "在OSI参考模型中，自下而上第一个提供端到端服务的层次是",
    "options": [
     "A. 数据链路层",
     "B. 传输层",
     "C. 会话层",
     "D. 应用层"
    ],
    "correctAnswer": "B",
    "explanation": "物理层、数据链路层、网络层的通信都在相邻结点间（点到点）进行；从传输层开始在源主机和目的主机的进程之间通信，是自下而上第一个提供端到端服务的层，选 B。",
    "keyPoints": [
     "端到端服务",
     "传输层"
    ],
    "difficulty": "简单",
    "tags": [
     "2009真题",
     "408",
     "计算机网络"
    ]
   },
   {
    "id": "408-2009-34",
    "paperQuestionNumber": 34,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "物理层",
    "type": "choice",
    "question": "在无噪声情况下，若某通信链路的带宽为 3 kHz，采用4个相位、每个相位具有4种振幅的QAM调制技术，则该通信链路的最大数据传输速率是",
    "options": [
     "A. 12 kbps",
     "B. 24 kbps",
     "C. 48 kbps",
     "D. 96 kbps"
    ],
    "correctAnswer": "B",
    "explanation": "4 个相位 × 4 种振幅共 16 种码元，每码元 $\\log_2 16=4$ bit。无噪声时最大码元速率为 $2W=6000$ 波特，最大数据率 $=6000\\times4=24$ kbps，选 B。",
    "keyPoints": [
     "奈奎斯特定理",
     "QAM调制"
    ],
    "difficulty": "简单",
    "tags": [
     "2009真题",
     "408",
     "计算机网络"
    ]
   },
   {
    "id": "408-2009-35",
    "paperQuestionNumber": 35,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "数据链路层流量控制",
    "type": "choice",
    "question": "数据链路层采用后退N帧（GBN）协议，发送方已经发送了编号为0～7的帧。当计时器超时时，若发送方只收到0、2、3号帧的确认，则发送方需要重发的帧数是",
    "options": [
     "A. 2",
     "B. 3",
     "C. 4",
     "D. 5"
    ],
    "correctAnswer": "C",
    "explanation": "GBN 采用累积确认，收到 3 号帧的确认说明 0～3 号帧都已正确接收。超时后需重发 3 号之后已发送的所有帧，即 4、5、6、7 共 4 帧，选 C。",
    "keyPoints": [
     "GBN协议",
     "累积确认"
    ],
    "difficulty": "简单",
    "tags": [
     "2009真题",
     "408",
     "计算机网络"
    ]
   },
   {
    "id": "408-2009-36",
    "paperQuestionNumber": 36,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "以太网交换机",
    "type": "choice",
    "question": "以太网交换机进行转发决策时使用的PDU地址是",
    "options": [
     "A. 目的物理地址",
     "B. 目的IP地址",
     "C. 源物理地址",
     "D. 源IP地址"
    ],
    "correctAnswer": "A",
    "explanation": "交换机工作在数据链路层，依据帧的目的 MAC（物理）地址查转发表决定转发端口；源 MAC 地址只用于自学习，不用于转发决策。选 A。",
    "keyPoints": [
     "交换机转发",
     "MAC地址表"
    ],
    "difficulty": "简单",
    "tags": [
     "2009真题",
     "408",
     "计算机网络"
    ]
   },
   {
    "id": "408-2009-37",
    "paperQuestionNumber": 37,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "CSMA/CD",
    "type": "choice",
    "question": "在一个采用CSMA/CD协议的网络中，传输介质是一根完整的电缆，传输速率为1Gbps，电缆中的信号传播速度是200000km/s。若最小数据帧长度减少800比特，则最远的两个站点之间的距离至少需要",
    "options": [
     "A. 增加160m",
     "B. 增加80m",
     "C. 减少160m",
     "D. 减少80m"
    ],
    "correctAnswer": "D",
    "explanation": "最短帧长需满足发送时间 ≥ 往返传播时延：$L_{min}/R = 2d/v$。帧长减少 800 bit，对应时间减少 $800/10^9=0.8\\mu s$，则单程传播时延减少 0.4μs，距离减少 $0.4\\times10^{-6}\\times2\\times10^8=80$ m。选 D。",
    "keyPoints": [
     "最短帧长",
     "争用期"
    ],
    "difficulty": "中等",
    "tags": [
     "2009真题",
     "408",
     "计算机网络"
    ]
   },
   {
    "id": "408-2009-38",
    "paperQuestionNumber": 38,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "TCP",
    "type": "choice",
    "question": "主机甲与主机乙间已建立一个TCP连接，主机甲向主机乙发送了两个连续的TCP段，分别包含300字节和500字节的有效载荷，第一个段的序列号为200，主机乙正确接收到两个段后，发送给主机甲的确认序列号是",
    "options": [
     "A. 500",
     "B. 700",
     "C. 800",
     "D. 1000"
    ],
    "correctAnswer": "D",
    "explanation": "第一个段序号 200～499，第二个段序号 500～999。乙全部正确收到后，期望收到的下一个字节序号为 1000，确认号为 1000，选 D。",
    "keyPoints": [
     "TCP序号",
     "确认号"
    ],
    "difficulty": "简单",
    "tags": [
     "2009真题",
     "408",
     "计算机网络"
    ]
   },
   {
    "id": "408-2009-39",
    "paperQuestionNumber": 39,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "TCP拥塞控制",
    "type": "choice",
    "question": "一个TCP连接总是以1KB的最大段长发送TCP段，发送方有足够多的数据要发送。当拥塞窗口为16KB时发生了超时，如果接下来的4个RTT（往返时间）时间内的TCP段的传输都是成功的，那么当第4个RTT时间内发送的所有TCP段都得到肯定应答时，拥塞窗口大小是",
    "options": [
     "A. 7KB",
     "B. 8KB",
     "C. 9KB",
     "D. 16KB"
    ],
    "correctAnswer": "C",
    "explanation": "超时后门限值设为 16/2=8KB，拥塞窗口重置为 1KB。慢开始：第 1、2、3 个 RTT 后窗口依次变为 2、4、8KB；达到门限后进入拥塞避免，第 4 个 RTT 结束后窗口加 1 变为 9KB。选 C。",
    "keyPoints": [
     "慢开始",
     "拥塞避免",
     "超时处理"
    ],
    "difficulty": "中等",
    "tags": [
     "2009真题",
     "408",
     "计算机网络"
    ]
   },
   {
    "id": "408-2009-40",
    "paperQuestionNumber": 40,
    "score": 2,
    "sectionName": "一、单项选择题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "应用层",
    "type": "choice",
    "question": "FTP客户和服务器间传递FTP命令时，使用的连接是",
    "options": [
     "A. 建立在TCP之上的控制连接",
     "B. 建立在TCP之上的数据连接",
     "C. 建立在UDP之上的控制连接",
     "D. 建立在UDP之上的数据连接"
    ],
    "correctAnswer": "A",
    "explanation": "FTP 使用 TCP，命令和应答通过控制连接（端口 21）传送，文件数据通过另建的数据连接传送。选 A。",
    "keyPoints": [
     "FTP",
     "控制连接",
     "数据连接"
    ],
    "difficulty": "简单",
    "tags": [
     "2009真题",
     "408",
     "计算机网络"
    ]
   },
   {
    "id": "408-2009-41",
    "paperQuestionNumber": 41,
    "score": 10,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "图的应用（最短路径）",
    "type": "analysis",
    "question": "（10分）带权图（权值非负，表示边连接的两顶点间的距离）的最短路径问题是找出从初始顶点到目标顶点之间的一条最短路径。假设从初始顶点到目标顶点之间存在路径，现有一种解决该问题的方法：\n\n① 设最短路径初始时仅包含初始顶点，令当前顶点 $u$ 为初始顶点；② 选择离 $u$ 最近且尚未在最短路径中的一个顶点 $v$，加入到最短路径中，修改当前顶点 $u = v$；③ 重复步骤②，直到 $u$ 是目标顶点时为止。\n\n请问上述方法能否求得最短路径？若该方法可行，请证明之；否则，请举例说明。",
    "correctAnswer": "该方法不一定能求得最短路径。反例：四个顶点 1–2、2–3、3–4 的边权都为 1，1–4 边权为 2。从 1 到 4 按该方法得到路径 1→2→3→4，长度为 3，而最短路径 1→4 长度为 2；又如只有边 1–2（权 1）和 1–3（权 2）时，求 1 到 3 的路径，该方法先走到 2 后无法继续，甚至找不到路径。",
    "explanation": "该方法每一步只看“离当前顶点最近”的邻点，是局部贪心，没有比较从初始顶点出发的累计距离，因而不能保证全局最优（Dijkstra 算法比较的是到源点的总距离）。只要构造一个反例即可否定。",
    "steps": [
     "判断：方法每步只选离当前顶点最近的未访问顶点，属于局部贪心，不保证整体最短。",
     "反例一：无向图边 (1,2)=1，(2,3)=1，(3,4)=1，(1,4)=2，求 1 到 4。方法依次选 2、3、4，路径长 3；真正最短路径 1→4 长 2。",
     "反例二：边 (1,2)=1，(1,3)=2，求 1 到 3。方法先选 2，此后 2 没有未加入的邻点，无法到达目标 3。",
     "结论：该方法不能保证求得最短路径。"
    ],
    "keyPoints": [
     "贪心策略",
     "最短路径",
     "反例构造"
    ],
    "difficulty": "中等",
    "tags": [
     "2009真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2009-42",
    "paperQuestionNumber": 42,
    "score": 15,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "数据结构",
    "chapter": "线性表（单链表）",
    "type": "analysis",
    "question": "（15分）已知一个带有表头结点的单链表，结点结构为`[data | link]`，假设该链表只给出了头指针list。在不改变链表的前提下，请设计一个尽可能高效的算法，查找链表中倒数第k个位置上的结点（k为正整数）。若查找成功，算法输出该结点的data域的值，并返回1；否则，只返回0。要求：\n\n（1）描述算法的基本设计思想；\n\n（2）描述算法的详细实现步骤；\n\n（3）根据设计思想和实现步骤，采用程序设计语言描述算法（使用C、C++或Java语言实现），关键之处请给出简要注释。",
    "correctAnswer": "用两个指针 p、q 同时从第一个数据结点出发，p 先走 k 步后 p、q 同步前进，p 走到表尾（NULL）时 q 即指向倒数第 k 个结点；若链表长度不足 k 返回 0。时间 O(n)，空间 O(1)。",
    "explanation": "倒数第 k 个结点与表尾相距固定，因此让一个指针先行 k 步，再让两指针保持间距同步移动，只需一趟扫描即可定位，无需先求表长。",
    "steps": [
     "设计思想：p、q 初始指向 list->link；p 先移动 k 个结点，之后 p、q 同步后移；p 变为 NULL 时 q 所指就是倒数第 k 个结点。",
     "实现步骤：①count=0，p=q=list->link；②若 p 为空转⑤；③若 count<k 则 count++，否则 q=q->link；④p=p->link，转②；⑤若 count<k 返回 0，否则输出 q->data 并返回 1。",
     "代码：\n```c\ntypedef struct LNode {\n    int data;\n    struct LNode *link;\n} LNode, *LinkList;\n\nint SearchK(LinkList list, int k) {\n    LNode *p = list->link, *q = list->link;\n    int count = 0;\n    while (p != NULL) {\n        if (count < k) count++;   /* p 先走 k 步 */\n        else q = q->link;         /* 之后 q 与 p 同步移动 */\n        p = p->link;\n    }\n    if (count < k) return 0;      /* 表长不足 k，查找失败 */\n    printf(\"%d\\n\", q->data);\n    return 1;\n}\n```",
     "复杂度：只扫描链表一遍，时间 O(n)，空间 O(1)。"
    ],
    "keyPoints": [
     "双指针",
     "倒数第k个结点",
     "一趟扫描"
    ],
    "difficulty": "中等",
    "tags": [
     "2009真题",
     "408",
     "数据结构"
    ]
   },
   {
    "id": "408-2009-43",
    "paperQuestionNumber": 43,
    "score": 8,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "I/O方式（中断与DMA）",
    "type": "analysis",
    "question": "（8分）某计算机的CPU主频为500MHz，CPI为5（即执行每条指令平均需5个时钟周期）。假定某外设的数据传输率为0.5MB/s，采用中断方式与主机进行数据传送，以32位为传输单位，对应的中断服务程序包含18条指令，中断服务的其他开销相当于2条指令的执行时间。请回答下列问题，要求给出计算过程。\n\n（1）在中断方式下，CPU用于该外设I/O的时间占整个CPU时间的百分比是多少？\n\n（2）当该外设的数据传输率达到5MB/s时，改用DMA方式传送数据。假定每次DMA传送块大小为5000B，且DMA预处理和后处理的总开销为500个时钟周期，则CPU用于该外设I/O的时间占整个CPU时间的百分比是多少？（假设DMA与CPU之间没有访存冲突）",
    "correctAnswer": "（1）2.5%；（2）0.1%。",
    "explanation": "中断方式每传 4B 就要中断一次，开销按“每次中断的时钟数 × 每秒中断次数”计算；DMA 方式每传一整块才需要 CPU 做一次预处理和后处理。",
    "steps": [
     "中断一次的开销：(18+2) 条指令 × CPI 5 = 100 个时钟周期。",
     "每秒中断次数：0.5MB/s ÷ 4B = 125000 次；每秒占用 100×125000 = 12.5M 个时钟周期。",
     "（1）百分比 = 12.5M / 500M = 2.5%。",
     "DMA 方式每秒传送块数：5MB/s ÷ 5000B = 1000 次；每秒开销 1000×500 = 0.5M 个时钟周期。",
     "（2）百分比 = 0.5M / 500M = 0.1%。"
    ],
    "keyPoints": [
     "中断方式开销",
     "DMA方式开销",
     "CPU占用率"
    ],
    "difficulty": "中等",
    "tags": [
     "2009真题",
     "408",
     "计算机组成原理"
    ]
   },
   {
    "id": "408-2009-44",
    "paperQuestionNumber": 44,
    "score": 13,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "计算机组成原理",
    "chapter": "数据通路与指令执行",
    "type": "analysis",
    "question": "（13分）某计算机字长16位，采用16位定长指令字结构，部分数据通路结构如下图所示，图中所有控制信号为1时表示有效、为0时表示无效，例如控制信号MDRinE为1表示允许数据从DB打入MDR，MDRin为1表示允许数据从内总线打入MDR。假设MAR的输出一直处于使能状态。加法指令“ADD（R1），R0”的功能为（R0）+（（R1））$\\rightarrow$（R1），即将R0中的数据与R1的内容所指主存单元的数据相加，并将结果送入R1的内容所指主存单元中保存。\n\n【图】单总线 CPU 部分数据通路：存储器 M 的 MemR、MemW 控制端以及数据端（Data）、地址端（Addr）分别经控制总线 CB、数据总线 DB、地址总线 AB 与 CPU 相连。MAR 由内总线打入（控制信号 MARin），输出到 AB；MDR 可由 DB 打入（MDRinE）或由内总线打入（MDRin），并分别经三态门 MDRoutE 送 DB、经三态门 MDRout 送内总线。R0、R1 分别由 R0in、R1in 从内总线打入，经三态门 R0out、R1out 送内总线；暂存器 A 由内总线打入（Ain），其输出接 ALU 的一个输入端，ALU 的另一输入端直接接内总线；ALU 受 Add 控制，结果送 AC（ACin），AC 经三态门 ACout 送回内总线；PC 由 PCin 打入、经 PCout 送内总线，并有 PC+1 控制；IR 由 IRin 从内总线打入，输出至指令译码部件。图例：三角形为三态门及其控制信号 Xout，箭头线为寄存器输入控制信号 Xin。\n\n下表给出了上述指令取指和译码阶段每个节拍（时钟周期）的功能和有效控制信号，请按表中描述方式用表格列出指令执行阶段每个节拍的功能和有效控制信号。\n\n| 时钟 | 功能 | 有效控制信号 |\n|---|---|---|\n| C1 | MAR←(PC) | PCout，MARin |\n| C2 | MDR←M(MAR)<br>PC←(PC)+1 | MemR，MDRinE<br>PC+1 |\n| C3 | IR←(MDR) | MDRout，IRin |\n| C4 | 指令译码 | 无 |",
    "correctAnswer": "一种答案：C5 MAR←(R1)：R1out，MARin；C6 MDR←M(MAR)，A←(R0)：MemR，MDRinE，R0out，Ain；C7 AC←(MDR)+(A)：MDRout，Add，ACin；C8 MDR←(AC)：ACout，MDRin；C9 M(MAR)←(MDR)：MDRoutE，MemW。（A←(R0) 也可单独占一个节拍；或先把存储器操作数送 A，再与 R0 相加，共 C5～C10 六个节拍。）",
    "explanation": "执行阶段要完成：用 R1 的内容作地址读出存储器操作数，与 R0 相加，再把结果写回同一地址。由于是单内总线，每个节拍内总线上只能传送一个数据，因此要合理安排 R0→A 与读存储器（走 DB，不占内总线）并行。",
    "steps": [
     "C5：R1 的内容经内总线送 MAR——功能 MAR←(R1)，信号 R1out、MARin。",
     "C6：启动读存储器，数据经 DB 打入 MDR；同时内总线空闲，可把 R0 送暂存器 A——功能 MDR←M(MAR)、A←(R0)，信号 MemR、MDRinE、R0out、Ain。",
     "C7：MDR 经内总线送 ALU 另一端，与 A 相加，结果送 AC——功能 AC←(MDR)+(A)，信号 MDRout、Add、ACin。",
     "C8：AC 经内总线写入 MDR——功能 MDR←(AC)，信号 ACout、MDRin。",
     "C9：MDR 经 DB 写入存储器（MAR 仍保存 (R1)）——功能 M(MAR)←(MDR)，信号 MDRoutE、MemW。",
     "另一种可行方案：C6 只读存储器，C7 A←(MDR)，C8 AC←(A)+(R0)（R0out、Add、ACin），C9 MDR←(AC)，C10 写存储器。"
    ],
    "keyPoints": [
     "数据通路",
     "控制信号",
     "指令执行节拍"
    ],
    "difficulty": "困难",
    "tags": [
     "2009真题",
     "408",
     "计算机组成原理"
    ],
    "hasFigure": true
   },
   {
    "id": "408-2009-45",
    "paperQuestionNumber": 45,
    "score": 7,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "进程同步与互斥（信号量）",
    "type": "analysis",
    "question": "（7分）三个进程P1、P2、P3互斥使用一个包含N（N>0）个单元的缓冲区。P1每次用produce()生成一个正整数并用put()送入缓冲区某一空单元中；P2每次用getodd()从该缓冲区中取出一个奇数并用 countodd()统计奇数个数；P3每次用geteven()从该缓冲区中取出一个偶数并用counteven()统计偶数个数。请用信号量机制实现这三个进程的同步与互斥活动，并说明所定义信号量的含义。要求用伪代码描述。",
    "correctAnswer": "设 mutex=1（缓冲区互斥），empty=N（空单元数），odd=0（缓冲区中奇数个数），even=0（偶数个数）。P1：produce；P(empty)；P(mutex)；put；V(mutex)；若为偶数 V(even) 否则 V(odd)。P2：P(odd)；P(mutex)；getodd；V(mutex)；V(empty)；countodd。P3：P(even)；P(mutex)；geteven；V(mutex)；V(empty)；counteven。",
    "explanation": "这是一个生产者对应两类消费者的问题：P1 生产时需要空单元，放入后按数的奇偶分别通知 P2 或 P3；缓冲区整体需互斥访问。",
    "steps": [
     "信号量：mutex=1 实现对缓冲区的互斥；empty=N 表示空单元数；odd=0 表示缓冲区中奇数的个数；even=0 表示偶数的个数。",
     "伪代码：\n```text\nsemaphore mutex = 1, empty = N, odd = 0, even = 0;\nP1: while (true) {\n    x = produce();\n    P(empty);\n    P(mutex);\n    put(x);\n    V(mutex);\n    if (x % 2 == 0) V(even); else V(odd);\n}\nP2: while (true) {\n    P(odd);\n    P(mutex);\n    getodd();\n    V(mutex);\n    V(empty);\n    countodd();\n}\nP3: while (true) {\n    P(even);\n    P(mutex);\n    geteven();\n    V(mutex);\n    V(empty);\n    counteven();\n}\n```",
     "注意 P(empty)/P(odd)/P(even) 要放在 P(mutex) 之前，否则可能死锁。"
    ],
    "keyPoints": [
     "生产者-消费者",
     "多类消费者",
     "信号量"
    ],
    "difficulty": "中等",
    "tags": [
     "2009真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2009-46",
    "paperQuestionNumber": 46,
    "score": 8,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "操作系统",
    "chapter": "请求分页与TLB",
    "type": "analysis",
    "question": "（8分）请求分页管理系统中，假设某进程的页表内容如下表所示：\n\n| 页号 | 页框（Page Frame）号 | 有效位（存在位） |\n|---|---|---|\n| 0 | 101H | 1 |\n| 1 | — | 0 |\n| 2 | 254H | 1 |\n\n页面大小为4 KB，一次内存的访问时间是100 ns，一次快表（TLB）的访问时间是10 ns，处理一次缺页的平均时间为 $10^8 \\text{ns}$（已含更新TLB和页表的时间），进程的驻留集大小固定为2，采用最近最少使用置换算法（LRU）和局部淘汰策略。假设① TLB初始为空；②地址转换时先访问TLB，若TLB未命中，再访问页表（忽略访问页表之后的TLB更新时间）；③有效位为0表示页面不在内存，产生缺页中断，缺页中断处理后，返回到产生缺页中断的指令处重新执行。设有虚地址访问序列2362H、1565H、25A5H，请问：\n\n（1）依次访问上述三个虚地址，各需多少时间？给出计算过程。\n\n（2）基于上述访问序列，虚地址1565H的物理地址是多少？请说明理由。",
    "correctAnswer": "（1）2362H：210 ns；1565H：100000220 ns；25A5H：110 ns。（2）1565H 的物理地址为 101565H。",
    "explanation": "页面 4KB，虚地址低 12 位为页内偏移，最高一位十六进制数为页号。按“TLB→页表→（缺页）→重新执行”逐次累加时间；驻留集固定为 2、局部 LRU，缺页时淘汰最久未用的页。",
    "steps": [
     "2362H：页号 2，有效。TLB 初始为空未命中（10ns），访问页表（100ns）得到页框号，再访问内存（100ns），共 210 ns；同时把页 2 装入 TLB。",
     "1565H：页号 1，TLB 未命中（10ns），查页表（100ns）发现有效位为 0，缺页处理 $10^8$ ns（含更新 TLB 和页表）；返回后重新执行，TLB 命中（10ns），访问内存（100ns），共 $10+100+10^8+10+100=100000220$ ns。",
     "25A5H：页号 2，已在 TLB 中，命中 10ns + 访问内存 100ns = 110 ns。",
     "（2）访问 1565H 时驻留集已有页 0、页 2，且页 2 刚被访问，按 LRU 淘汰页 0，页 1 装入原页 0 的页框 101H；物理地址 = 101H 拼接页内偏移 565H = 101565H。"
    ],
    "keyPoints": [
     "TLB",
     "缺页处理时间",
     "LRU置换"
    ],
    "difficulty": "中等",
    "tags": [
     "2009真题",
     "408",
     "操作系统"
    ]
   },
   {
    "id": "408-2009-47",
    "paperQuestionNumber": 47,
    "score": 9,
    "sectionName": "二、综合应用题",
    "domain": "cs_408",
    "subject": "计算机网络",
    "chapter": "子网划分与路由表",
    "type": "analysis",
    "question": "（9分）某网络拓扑如下页图所示，路由器R1通过接口E1、E2分别连接局域网1、局域网2，通过接口L0连接路由器R2，并通过路由器R2连接域名服务器与互联网。R1的L0接口的IP地址是202.118.2.1；R2的L0接口的IP地址是202.118.2.2，L1接口的IP地址是130.11.120.1，E0接口的IP地址是202.118.3.1；域名服务器的IP地址是202.118.3.2。\n\n【图】网络拓扑：路由器 R1 的接口 E1 连接局域网1、接口 E2 连接局域网2，接口 L0（202.118.2.1）与路由器 R2 的接口 L0（202.118.2.2）相连；R2 的接口 L1（130.11.120.1）连接互联网，接口 E0（202.118.3.1）连接域名服务器（202.118.3.2）。\n\nR1和R2的路由表结构为：\n\n| 目的网络IP地址 | 子网掩码 | 下一跳IP地址 | 接口 |\n|---|---|---|---|\n\n（1）将IP地址空间202.118.1.0/24划分为2个子网，分别分配给局域网1、局域网2，每个局域网需分配的IP地址数不少于120个。请给出子网划分结果，说明理由或给出必要的计算过程。\n\n（2）请给出R1的路由表，使其明确包括到局域网1的路由、局域网2的路由、域名服务器的主机路由和互联网的路由。\n\n（3）请采用路由聚合技术，给出R2到局域网1和局域网2的路由。",
    "correctAnswer": "（1）划分为 202.118.1.0/25 与 202.118.1.128/25 两个子网（每个可分配 126 个地址），分别分配给局域网1、局域网2（也可互换）。（2）R1 路由表：202.118.1.0/255.255.255.128 直接交付 E1；202.118.1.128/255.255.255.128 直接交付 E2；202.118.3.2/255.255.255.255 下一跳 202.118.2.2 接口 L0；0.0.0.0/0.0.0.0 下一跳 202.118.2.2 接口 L0。（3）R2：202.118.1.0/255.255.255.0，下一跳 202.118.2.1，接口 L0。",
    "explanation": "每个局域网需要不少于 120 个地址，主机号至少 7 位（$2^7-2=126$），所以把 /24 均分成两个 /25。R1 需要两条直连路由、一条到 DNS 的 32 位主机路由和一条默认路由；R2 把两个 /25 聚合成一个 /24。",
    "steps": [
     "（1）120 ≤ $2^7-2=126$，主机号取 7 位，子网号 1 位：子网1 202.118.1.0/25（掩码 255.255.255.128），子网2 202.118.1.128/25。",
     "（2）R1 路由表：\n\n| 目的网络IP地址 | 子网掩码 | 下一跳IP地址 | 接口 |\n|---|---|---|---|\n| 202.118.1.0 | 255.255.255.128 | — | E1 |\n| 202.118.1.128 | 255.255.255.128 | — | E2 |\n| 202.118.3.2 | 255.255.255.255 | 202.118.2.2 | L0 |\n| 0.0.0.0 | 0.0.0.0 | 202.118.2.2 | L0 |",
     "（3）两个 /25 子网可聚合为 202.118.1.0/24：R2 中表项为 目的 202.118.1.0，掩码 255.255.255.0，下一跳 202.118.2.1，接口 L0。"
    ],
    "keyPoints": [
     "子网划分",
     "路由表",
     "主机路由",
     "默认路由",
     "路由聚合"
    ],
    "difficulty": "中等",
    "tags": [
     "2009真题",
     "408",
     "计算机网络"
    ],
    "hasFigure": true
   }
  ]
 }
]
